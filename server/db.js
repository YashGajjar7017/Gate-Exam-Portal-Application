import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import {
  ExamAttempt,
  LicenseState,
  Paper,
  PrepProgress,
  Question,
  StudySession,
  SyllabusSection,
} from "./models/schemas.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");
export const DATA_DIR = path.join(ROOT_DIR, "data");
const USER_PROGRESS_FILE = path.join(DATA_DIR, "user_progress.json");

let memServer = null;
let dbMode = "disconnected";
const loadedFields = new Set();

export function getDbStatus() {
  return {
    mode: dbMode,
    readyState: mongoose.connection.readyState,
    name: mongoose.connection.name,
    loadedFields: [...loadedFields],
  };
}

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gate_exam_app";
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    dbMode = "mongodb-local";
    console.log("[DB] Connected to MongoDB:", uri);
  } catch {
    console.log("[DB] Local mongod unavailable -> launching embedded MongoDB (mongodb-memory-server)...");
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    memServer = await MongoMemoryServer.create({
      instance: { launchTimeout: 35000 },
    });
    const memUri = memServer.getUri("gate_exam_app");
    await mongoose.connect(memUri);
    dbMode = "mongodb-embedded";
    console.log("[DB] Connected to embedded MongoDB instance");
  }

  await seedDatabaseFromArtifacts();
  await restoreUserProgress();
}

export async function disconnectDB() {
  await persistUserProgress();
  await mongoose.disconnect();
  if (memServer) {
    await memServer.stop();
    memServer = null;
  }
}

async function readJsonIfExists(filePath) {
  try {
    const txt = await fs.readFile(filePath, "utf-8");
    return JSON.parse(txt);
  } catch {
    return null;
  }
}

export async function ensureFieldLoaded(field = "CS") {
  const f = String(field || "CS").toUpperCase();
  if (loadedFields.has(f)) return;

  const shard = await readJsonIfExists(path.join(DATA_DIR, "classified_by_field", `${f}.json`));
  const qs = shard?.questions || [];

  if (qs.length) {
    const existingCount = await Question.countDocuments({ field: f });
    const paperCounters = new Map();
    const docs = [];
    for (const q of qs) {
      if (!paperCounters.has(q.paperId)) {
        paperCounters.set(q.paperId, { qCount: 0, inSyl: 0, ga: 0, core: 0 });
      }
      const st = paperCounters.get(q.paperId);
      st.qCount += 1;
      if (q.inSyllabus !== false) st.inSyl += 1;
      if (q.sectionGroup === "GA" || q.section === "GA") st.ga += 1;
      else st.core += 1;

      docs.push({
        qid: q.id,
        field: f,
        paperId: q.paperId,
        year: q.year,
        session: q.session,
        section: q.section,
        sectionGroup: q.sectionGroup || (q.section === "GA" ? "GA" : "CORE"),
        qNum: q.qNum,
        qType: q.qType,
        marks: q.marks,
        negativeMarks: q.negativeMarks,
        stem: q.stem,
        options: q.options || {},
        answer: q.answer || null,
        keySource: q.keySource || null,
        syllabusCode: q.syllabusCode,
        syllabusTitle: q.syllabusTitle,
        mlConfidence: q.mlConfidence,
        syllabusSimilarity: q.syllabusSimilarity,
        inSyllabus: q.inSyllabus !== false,
        outOfSyllabusReason: q.outOfSyllabusReason || null,
        difficulty: q.difficulty || "Medium",
      });
    }

    if (existingCount === 0) {
      await Question.insertMany(docs, { ordered: false }).catch(() => {});
    } else {
      const bulkOps = docs.map((d) => ({
        updateOne: { filter: { qid: d.qid }, update: { $set: d }, upsert: true },
      }));
      for (let i = 0; i < bulkOps.length; i += 500) {
        await Question.bulkWrite(bulkOps.slice(i, i + 500), { ordered: false });
      }
    }

    const paperOps = [...paperCounters.entries()].map(([paperId, st]) => ({
      updateOne: {
        filter: { field: f, paperId },
        update: {
          $set: {
            questionCount: st.qCount,
            inSyllabusCount: st.inSyl,
            gaCount: st.ga,
            csCount: st.core,
          },
        },
      },
    }));
    if (paperOps.length) await Paper.bulkWrite(paperOps, { ordered: false });
    console.log(`[DB] Loaded ${docs.length} ML-classified questions for field [${f}]`);
  }
  loadedFields.add(f);
}

export async function seedDatabaseFromArtifacts() {
  loadedFields.clear();
  const syllabi = await readJsonIfExists(path.join(DATA_DIR, "syllabi_by_field.json"));
  if (syllabi) {
    const existingSyl = await SyllabusSection.countDocuments();
    const docs = [];
    for (const [field, syl] of Object.entries(syllabi)) {
      for (const sec of syl.sections || []) {
        docs.push({
          field,
          code: sec.code,
          paper: sec.paper,
          sectionNumber: sec.sectionNumber,
          title: sec.title,
          officialDescription: sec.officialDescription,
          subtopics: sec.subtopics || [],
          avgMarks: sec.avgMarks || 5,
          keywords: sec.keywords || [],
        });
      }
    }
    if (docs.length) {
      if (existingSyl === 0) {
        await SyllabusSection.insertMany(docs, { ordered: false }).catch(() => {});
      } else {
        const sylOps = docs.map((d) => ({
          updateOne: { filter: { field: d.field, code: d.code }, update: { $set: d }, upsert: true },
        }));
        await SyllabusSection.bulkWrite(sylOps, { ordered: false });
      }
      console.log(`[DB] Synced ${docs.length} syllabus sections across ${Object.keys(syllabi).length} fields`);
    }
  }

  const manifest = (await readJsonIfExists(path.join(DATA_DIR, "extracted_fields", "_manifest.json"))) || [];
  if (manifest.length) {
    const existingPapers = await Paper.countDocuments();
    const docs = manifest.map((m) => {
      const ym = m.paperId.match(/(20\d{2}|19\d{2})/);
      const year = ym ? Number(ym[1]) : 2020;
      return {
        field: m.field,
        fieldName: m.fieldName,
        paperId: m.paperId,
        year,
        session: m.field,
        fileName: m.file,
        pages: m.pages || 0,
        extractionMethod: m.method || "pdftotext",
        textChars: m.chars || 0,
      };
    });
    if (existingPapers === 0) {
      await Paper.insertMany(docs, { ordered: false }).catch(() => {});
    } else {
      const paperOps = docs.map((d) => ({
        updateOne: { filter: { field: d.field, paperId: d.paperId }, update: { $set: d }, upsert: true },
      }));
      await Paper.bulkWrite(paperOps, { ordered: false });
    }
    console.log(`[DB] Synced ${docs.length} GATE paper records across all fields`);
  }

  await ensureFieldLoaded("CS");
}

export async function persistUserProgress() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const [attempts, progress, sessions, license] = await Promise.all([
      ExamAttempt.find().sort({ startedAt: -1 }).limit(100).lean(),
      PrepProgress.findOne({ profileId: "default" }).lean(),
      StudySession.find().sort({ startedAt: -1 }).limit(500).lean(),
      LicenseState.findOne({ profileId: "default" }).lean(),
    ]);
    await fs.writeFile(
      USER_PROGRESS_FILE,
      JSON.stringify({ attempts, progress, sessions, license }, null, 2),
      "utf-8"
    );
  } catch (err) {
    console.warn("[DB] Failed to persist user progress:", err.message);
  }
}

async function restoreUserProgress() {
  const saved = await readJsonIfExists(USER_PROGRESS_FILE);
  if (!saved) {
    await PrepProgress.findOneAndUpdate(
      { profileId: "default" },
      { profileId: "default" },
      { upsert: true }
    );
    return;
  }

  if (saved.progress) {
    const { _id, __v, ...rest } = saved.progress;
    await PrepProgress.findOneAndUpdate({ profileId: "default" }, rest, { upsert: true });
  }
  if (saved.license) {
    const { _id, __v, ...rest } = saved.license;
    await LicenseState.findOneAndUpdate({ profileId: "default" }, rest, { upsert: true });
  }
  if (Array.isArray(saved.attempts)) {
    for (const att of saved.attempts) {
      const { _id, __v, ...rest } = att;
      await ExamAttempt.findOneAndUpdate({ attemptId: att.attemptId }, rest, { upsert: true });
    }
  }
  if (Array.isArray(saved.sessions)) {
    for (const sess of saved.sessions) {
      const { _id, __v, ...rest } = sess;
      await StudySession.findOneAndUpdate({ sessionId: sess.sessionId }, rest, { upsert: true });
    }
  }
}
