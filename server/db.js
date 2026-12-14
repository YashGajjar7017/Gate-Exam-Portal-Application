import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import {
  ExamAttempt,
  Paper,
  PrepProgress,
  Question,
  SyllabusSection,
} from "./models/schemas.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");
export const DATA_DIR = path.join(ROOT_DIR, "data");
const USER_PROGRESS_FILE = path.join(DATA_DIR, "user_progress.json");

let memServer = null;
let dbMode = "disconnected";

export function getDbStatus() {
  return {
    mode: dbMode,
    readyState: mongoose.connection.readyState,
    name: mongoose.connection.name,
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
    memServer = await MongoMemoryServer.create();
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

export async function seedDatabaseFromArtifacts() {
  const syllabus = await readJsonIfExists(path.join(DATA_DIR, "syllabus_2027.json"));
  if (syllabus?.sections?.length) {
    for (const sec of syllabus.sections) {
      await SyllabusSection.findOneAndUpdate(
        { code: sec.code },
        {
          code: sec.code,
          paper: sec.paper,
          sectionNumber: sec.sectionNumber,
          title: sec.title,
          officialDescription: sec.officialDescription,
          subtopics: sec.subtopics || [],
          avgMarks: sec.avgMarks || 5,
          keywords: sec.keywords || [],
        },
        { upsert: true, new: true }
      );
    }
    console.log(`[DB] Synced ${syllabus.sections.length} GATE 2027 syllabus sections`);
  }

  const manifest = (await readJsonIfExists(path.join(DATA_DIR, "extracted_papers", "_manifest.json"))) || [];
  const classified = await readJsonIfExists(path.join(DATA_DIR, "classified_questions.json"));

  const paperMap = new Map();
  for (const m of manifest) {
    const ym = m.paperId.match(/^(\d{4})_(CS\d*)$/i);
    paperMap.set(m.paperId, {
      paperId: m.paperId,
      year: ym ? Number(ym[1]) : 2020,
      session: ym ? ym[2].toUpperCase() : "CS",
      fileName: m.file || `${m.paperId}.pdf`,
      pages: m.pages || 0,
      extractionMethod: m.method || "pdftotext",
      textChars: m.chars || 0,
      questionCount: 0,
      inSyllabusCount: 0,
      gaCount: 0,
      csCount: 0,
    });
  }

  if (classified?.questions?.length) {
    const bulkOps = [];
    for (const q of classified.questions) {
      if (!paperMap.has(q.paperId)) {
        paperMap.set(q.paperId, {
          paperId: q.paperId,
          year: q.year,
          session: q.session || "CS",
          fileName: `${q.paperId}.pdf`,
          pages: 0,
          extractionMethod: "pdftotext",
          textChars: 0,
          questionCount: 0,
          inSyllabusCount: 0,
          gaCount: 0,
          csCount: 0,
        });
      }
      const pStats = paperMap.get(q.paperId);
      pStats.questionCount += 1;
      if (q.inSyllabus) pStats.inSyllabusCount += 1;
      if (q.section === "GA") pStats.gaCount += 1;
      else pStats.csCount += 1;

      bulkOps.push({
        updateOne: {
          filter: { qid: q.id },
          update: {
            $set: {
              qid: q.id,
              paperId: q.paperId,
              year: q.year,
              session: q.session,
              section: q.section,
              qNum: q.qNum,
              qType: q.qType,
              marks: q.marks,
              negativeMarks: q.negativeMarks,
              stem: q.stem,
              options: q.options || {},
              answer: q.answer || null,
              syllabusCode: q.syllabusCode,
              syllabusTitle: q.syllabusTitle,
              mlConfidence: q.mlConfidence,
              syllabusSimilarity: q.syllabusSimilarity,
              inSyllabus: q.inSyllabus,
              outOfSyllabusReason: q.outOfSyllabusReason || null,
              difficulty: q.difficulty || "Medium",
            },
          },
          upsert: true,
        },
      });
    }

    if (bulkOps.length) {
      await Question.bulkWrite(bulkOps, { ordered: false });
      console.log(`[DB] Synced ${bulkOps.length} ML-classified GATE questions into MongoDB`);
    }
  }

  for (const p of paperMap.values()) {
    await Paper.findOneAndUpdate({ paperId: p.paperId }, p, { upsert: true });
  }
  console.log(`[DB] Synced ${paperMap.size} GATE papers (2007-2026)`);
}

export async function persistUserProgress() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const attempts = await ExamAttempt.find().sort({ startedAt: -1 }).limit(100).lean();
    const progress = await PrepProgress.findOne({ profileId: "default" }).lean();
    await fs.writeFile(
      USER_PROGRESS_FILE,
      JSON.stringify({ attempts, progress }, null, 2),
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
    await PrepProgress.findOneAndUpdate(
      { profileId: "default" },
      rest,
      { upsert: true }
    );
  }
  if (Array.isArray(saved.attempts)) {
    for (const att of saved.attempts) {
      const { _id, __v, ...rest } = att;
      await ExamAttempt.findOneAndUpdate(
        { attemptId: att.attemptId },
        rest,
        { upsert: true }
      );
    }
  }
}
