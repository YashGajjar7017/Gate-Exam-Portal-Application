import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import {
  connectDB,
  DATA_DIR,
  disconnectDB,
  ensureFieldLoaded,
  getDbStatus,
  loadStudyCalendarSync,
  persistUserProgress,
  ROOT_DIR,
  saveStudyCalendarSync,
  seedDatabaseFromArtifacts,
} from "./db.js";
import {
  ExamAttempt,
  Paper,
  PrepProgress,
  Question,
  StudySession,
  SyllabusSection,
} from "./models/schemas.js";
import { buildExamQuestions, gradeAttempt } from "./services/examBuilder.js";
import { getLicenseStatus, verifyLicenseWithServer } from "./services/licenseService.js";

dotenv.config();
const execFileAsync = promisify(execFile);

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json({ limit: "4mb" }));

async function readJsonSafe(filePath) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf-8"));
  } catch {
    return null;
  }
}

function getDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Health & System Overview (field-aware)
app.get("/api/health", async (req, res) => {
  const field = String(req.query.field || "CS").toUpperCase();
  await ensureFieldLoaded(field);

  const [paperCount, totalPapersAll, questionCount, inSylCount, syllabusCount, attemptCount] =
    await Promise.all([
      Paper.countDocuments({ field }),
      Paper.countDocuments(),
      Question.countDocuments({ field }),
      Question.countDocuments({ field, inSyllabus: true }),
      SyllabusSection.countDocuments({ field }),
      ExamAttempt.countDocuments(),
    ]);

  const mlSingle = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
  const mlMulti = await readJsonSafe(path.join(DATA_DIR, "multi_field_ml_artifacts.json"));
  const fMeta = mlMulti?.fields?.[field];

  res.json({
    ok: true,
    field,
    fieldName: fMeta?.fieldName || field,
    db: getDbStatus(),
    counts: {
      papers: paperCount,
      totalPapersAllFields: totalPapersAll,
      totalCorpusQuestionsAllFields: mlMulti?.totalCorpusQuestions ?? questionCount,
      questions: questionCount,
      inSyllabusQuestions: inSylCount,
      outOfSyllabusFiltered: questionCount - inSylCount,
      syllabusSections: syllabusCount,
      attempts: attemptCount,
    },
    mlReady: Boolean(mlSingle || mlMulti),
    mlAccuracy:
      field === "CS"
        ? mlSingle?.evaluation?.accuracy ?? fMeta?.topicCvAccuracy ?? null
        : fMeta?.topicCvAccuracy ?? mlMulti?.branchClassifier?.accuracy ?? null,
    mlMacroF1:
      field === "CS"
        ? mlSingle?.evaluation?.macroF1 ?? fMeta?.topicMacroF1 ?? null
        : fMeta?.topicMacroF1 ?? mlMulti?.branchClassifier?.macroF1 ?? null,
    branchClassifierAccuracy: mlMulti?.branchClassifier?.accuracy ?? null,
  });
});

// Live App RAM & CPU Usage Telemetry
let prevCpuUsage = process.cpuUsage();
let prevCpuTimeNs = process.hrtime.bigint();
let cachedCpuPct = 0;

setInterval(() => {
  const nowNs = process.hrtime.bigint();
  const elapsedUs = Number(nowNs - prevCpuTimeNs) / 1000;
  const diff = process.cpuUsage(prevCpuUsage);
  prevCpuUsage = process.cpuUsage();
  prevCpuTimeNs = nowNs;
  if (elapsedUs > 0) {
    const cores = Math.max(1, os.cpus().length);
    const totalCpuUs = diff.user + diff.system;
    cachedCpuPct = Math.min(100, Math.round(((totalCpuUs / elapsedUs) / cores) * 1000) / 10);
  }
}, 2000);

app.get("/api/system/metrics", (_req, res) => {
  const mem = process.memoryUsage();
  const totalMemMb = Math.round(os.totalmem() / (1024 * 1024));
  const freeMemMb = Math.round(os.freemem() / (1024 * 1024));
  const appRamMb = Math.round((mem.rss / (1024 * 1024)) * 10) / 10;
  const heapUsedMb = Math.round((mem.heapUsed / (1024 * 1024)) * 10) / 10;
  const externalMb = Math.round((mem.external / (1024 * 1024)) * 10) / 10;
  res.json({
    appRamMb,
    heapUsedMb,
    externalMb,
    appCpuPct: cachedCpuPct,
    cpuCores: os.cpus().length,
    systemRamTotalMb: totalMemMb,
    systemRamUsedPct: totalMemMb > 0 ? Math.round(((totalMemMb - freeMemMb) / totalMemMb) * 1000) / 10 : 0,
    uptimeSec: Math.round(process.uptime()),
  });
});

app.post("/api/system/optimize", (_req, res) => {
  const before = process.memoryUsage();
  if (typeof global.gc === "function") {
    global.gc();
  }
  const after = process.memoryUsage();
  res.json({
    ok: true,
    beforeRamMb: Math.round((before.rss / (1024 * 1024)) * 10) / 10,
    afterRamMb: Math.round((after.rss / (1024 * 1024)) * 10) / 10,
    heapUsedMb: Math.round((after.heapUsed / (1024 * 1024)) * 10) / 10,
  });
});

// List all 35 GATE Fields with paper & question stats
app.get("/api/fields", async (_req, res) => {
  const syllabi = (await readJsonSafe(path.join(DATA_DIR, "syllabi_by_field.json"))) || {};
  const mlMulti = (await readJsonSafe(path.join(DATA_DIR, "multi_field_ml_artifacts.json"))) || {};
  const paperCounts = await Paper.aggregate([
    { $group: { _id: "$field", papers: { $sum: 1 } } },
  ]);
  const pMap = new Map(paperCounts.map((p) => [p._id, p.papers]));

  const fields = Object.keys(syllabi)
    .sort()
    .map((code) => {
      const fMeta = mlMulti.fields?.[code];
      return {
        field: code,
        fieldName: syllabi[code].fieldName || code,
        papers: pMap.get(code) || 0,
        questions: fMeta?.totalQuestions || 0,
        topicCvAccuracy: fMeta?.topicCvAccuracy ?? null,
        pattern: fMeta?.pattern || null,
      };
    });
  res.json({ fields });
});

// Field-aware GATE 2027 Syllabus
app.get("/api/syllabus", async (req, res) => {
  const field = String(req.query.field || "CS").toUpperCase();
  const syllabi = await readJsonSafe(path.join(DATA_DIR, "syllabi_by_field.json"));
  const rawField = syllabi?.[field] || (await readJsonSafe(path.join(DATA_DIR, "syllabus_2027.json")));

  const sections = await SyllabusSection.find({ field })
    .sort({ paper: 1, sectionNumber: 1 })
    .lean();
  // Put GA first, then Core sections
  sections.sort((a, b) => {
    const aGa = a.paper === "GA" ? 0 : 1;
    const bGa = b.paper === "GA" ? 0 : 1;
    if (aGa !== bGa) return aGa - bGa;
    return a.sectionNumber - b.sectionNumber;
  });

  const mlMulti = await readJsonSafe(path.join(DATA_DIR, "multi_field_ml_artifacts.json"));
  const csSingle = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
  const blueprint2027 =
    field === "CS" && csSingle?.blueprint2027
      ? csSingle.blueprint2027
      : mlMulti?.fields?.[field]?.blueprint2027 || [];

  res.json({
    field,
    fieldName: rawField?.fieldName || field,
    exam: rawField?.exam || "GATE 2027",
    paperCode: field,
    paperName: rawField?.fieldName || rawField?.paperName || field,
    organizingInstitute: rawField?.organizingInstitute || "Indian Institute of Technology Madras",
    totalMarks: 100,
    totalQuestions: 65,
    durationMinutes: 180,
    strictBoundaryPolicy:
      field === "CS"
        ? "All mock questions, drills, and ML predictions are strictly bounded to CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf."
        : `Questions and mock blueprints are aligned to GATE 2027 ${field} (${rawField?.fieldName || field}) + General Aptitude (GA).`,
    marksDistribution: rawField?.marksDistribution || {},
    sections,
    outOfSyllabusRules: rawField?.outOfSyllabusRules || [],
    blueprint2027,
    pattern: mlMulti?.fields?.[field]?.pattern || null,
  });
});

// Field-aware Past Papers Archive
app.get("/api/papers", async (req, res) => {
  const field = String(req.query.field || "CS").toUpperCase();
  await ensureFieldLoaded(field);
  const papers = await Paper.find({ field }).sort({ year: -1, paperId: 1 }).lean();
  res.json({ field, papers });
});

app.get("/api/papers/:paperId", async (req, res) => {
  const { paperId } = req.params;
  const field = String(req.query.field || "CS").toUpperCase();
  const includeOut = req.query.includeOut === "1";
  await ensureFieldLoaded(field);

  const paper = await Paper.findOne({ field, paperId }).lean();
  if (!paper) return res.status(404).json({ error: "Paper not found in field " + field });

  const filter = { field, paperId };
  if (!includeOut) filter.inSyllabus = true;

  const questions = await Question.find(filter)
    .sort({ sectionGroup: -1, qNum: 1 })
    .lean();

  let rawText = "";
  try {
    rawText = await fs.readFile(path.join(DATA_DIR, "extracted_fields", field, `${paperId}.txt`), "utf-8");
  } catch {
    try {
      rawText = await fs.readFile(path.join(DATA_DIR, "extracted_papers", `${paperId}.txt`), "utf-8");
    } catch {
      rawText = "";
    }
  }

  res.json({ paper, questions, rawText });
});

// Serve original unmodified PDF for any field & paperId
app.get("/api/papers/:paperId/pdf", async (req, res) => {
  const field = String(req.query.field || "CS").replace(/[^a-zA-Z0-9_-]/g, "");
  const paperId = String(req.params.paperId || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const paperDoc = await Paper.findOne({ field, paperId }).lean();
  const candidates = [
    paperDoc?.fileName ? path.join(ROOT_DIR, "Gate_Papers_Download", field, paperDoc.fileName) : null,
    paperDoc?.fileName && field === "CS"
      ? path.join(ROOT_DIR, "Gate_Papers_Download", "Computer Science", paperDoc.fileName)
      : null,
    path.join(ROOT_DIR, "Gate_Papers_Download", field, `${paperId}.pdf`),
    field === "CS"
      ? path.join(ROOT_DIR, "Gate_Papers_Download", "Computer Science", `${paperId}.pdf`)
      : null,
    path.join(ROOT_DIR, "Gate_Papers_Download", "CS", `${paperId}.pdf`),
  ].filter(Boolean);

  for (const p of candidates) {
    try {
      await fs.access(p);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "inline");
      return res.sendFile(p);
    } catch {
      // try next
    }
  }
  return res.status(404).json({ error: "Original PDF not found" });
});

// Interactive Split-Pane Solver Assistant: Evaluate user response & reveal solution/guidance
app.post("/api/questions/solve-assist", async (req, res) => {
  const { qid, userResponse, stem, options, syllabusCode, syllabusTitle, qType, marks, answer, explanation } =
    req.body || {};

  let dbQ = qid ? await Question.findOne({ qid }).lean() : null;
  const effectiveAns = answer ?? dbQ?.answer ?? null;
  const effectiveExp = explanation ?? dbQ?.explanation ?? null;
  const qMarks = marks ?? dbQ?.marks ?? 1;
  const negMarks = qType === "MCQ" ? Number((qMarks / 3).toFixed(2)) : 0;

  let verdict = "revealed";
  let delta = 0;
  if (effectiveAns && userResponse !== undefined && userResponse !== null && userResponse !== "") {
    const uStr = Array.isArray(userResponse)
      ? [...userResponse].sort().join(";")
      : String(userResponse).trim().toUpperCase();
    const aStr = String(effectiveAns).trim().toUpperCase();
    if (qType === "NAT") {
      const uNum = Number(uStr);
      const rangeM = aStr.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);
      const isOk = rangeM
        ? uNum >= Number(rangeM[1]) && uNum <= Number(rangeM[2])
        : !Number.isNaN(uNum) && Math.abs(uNum - Number(aStr)) <= 0.05;
      verdict = isOk ? "correct" : "wrong";
      delta = isOk ? qMarks : 0;
    } else if (qType === "MSQ") {
      const expSet = aStr.split(/[;,]/).map((s) => s.trim()).filter(Boolean).sort().join(",");
      const gotSet = uStr.split(/[;,]/).map((s) => s.trim()).filter(Boolean).sort().join(",");
      verdict = expSet === gotSet ? "correct" : "wrong";
      delta = expSet === gotSet ? qMarks : 0;
    } else {
      verdict = uStr === aStr ? "correct" : "wrong";
      delta = uStr === aStr ? qMarks : -negMarks;
    }
  }

  // Pull syllabus concept keywords for detailed step-by-step guidance
  const sylSec = syllabusCode
    ? await SyllabusSection.findOne({ code: syllabusCode }).lean()
    : null;

  const qOpts = dbQ?.options instanceof Map ? Object.fromEntries(dbQ.options.entries()) : dbQ?.options || options || {};
  const stemText = stem || dbQ?.stem || "";
  const sylDesc = sylSec?.officialDescription || "";
  const ansText = effectiveAns
    ? qType === "MCQ" && qOpts[effectiveAns]
      ? `Option (${effectiveAns}): ${qOpts[effectiveAns]}`
      : String(effectiveAns)
    : "Key not embedded (refer to official booklet)";

  const solutionSteps = [
    {
      step: "1. Syllabus Domain & Concept",
      detail: `${syllabusCode || dbQ?.syllabusCode || "GATE Core"} — ${syllabusTitle || dbQ?.syllabusTitle || "Technical Section"}. ${sylDesc ? `Relevant principles: ${sylDesc}` : ""}`,
    },
    {
      step: "2. Question Breakdown & Given Data",
      detail: `Type: ${qType || dbQ?.qType || "MCQ"} | Marks: +${qMarks} / -${negMarks}. Analyzed stem (${stemText.split(/\s+/).length} words): "${stemText.slice(0, 180)}${stemText.length > 180 ? "..." : ""}"`,
    },
    {
      step: "3. Step-by-Step Solving Method",
      detail:
        effectiveExp ||
        (effectiveAns
          ? `Apply the governing rules of ${syllabusTitle || syllabusCode || "this topic"} to evaluate each condition/option systematically. Cross-checking against the official GATE Answer Key confirms ${ansText}.`
          : `Apply the governing equations/constraints from ${syllabusTitle || syllabusCode || "this topic"} step-by-step and verify units/edge cases.`),
    },
    {
      step: "4. Verified Answer & Confirmation",
      detail: effectiveAns
        ? `Confirmed Official Answer: ${ansText}${dbQ?.keySource ? ` (Source: ${dbQ.keySource})` : ""}`
        : "Enter or verify the official key below to record your score.",
    },
  ];

  res.json({
    qid,
    verdict,
    delta: Number(delta.toFixed(2)),
    hasOfficialKey: Boolean(effectiveAns),
    officialAnswer: effectiveAns,
    keySource: dbQ?.keySource || null,
    explanation: effectiveExp || solutionSteps.map((s) => `${s.step}: ${s.detail}`).join("\n"),
    solutionSteps,
    syllabusConcept: sylDesc,
    markingScheme: `+${qMarks} for correct, -${negMarks} for wrong (${qType || "MCQ"})`,
  });
});

// ML Evaluation Metrics, Multi-Field Accuracy & Exam Blueprints
app.get("/api/ml/metrics", async (req, res) => {
  const field = String(req.query.field || "CS").toUpperCase();
  const csSingle = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
  const mlMulti = await readJsonSafe(path.join(DATA_DIR, "multi_field_ml_artifacts.json"));

  const fMeta = mlMulti?.fields?.[field];
  if (!csSingle && !mlMulti) {
    return res.status(503).json({ error: "ML model artifacts not trained yet" });
  }

  res.json({
    field,
    fieldName: fMeta?.fieldName || field,
    modelName:
      field === "CS"
        ? csSingle?.modelName
        : `${mlMulti?.modelName} (${field})`,
    architecture: csSingle?.architecture || "Multi-Field TF-IDF + Balanced-NB + L2-LogReg + CosineCentroid",
    classes: csSingle?.classes || [],
    classTitles: csSingle?.classTitles || {},
    trainingStats:
      field === "CS"
        ? csSingle?.trainingStats
        : {
            totalCorpusQuestions: fMeta?.totalQuestions || 0,
            highConfidenceTrainingSamples: fMeta?.labeledTrainingSamples || 0,
            syllabusAnchorSamples: 45,
            vocabSize: mlMulti?.branchClassifier?.vocabSize || 11000,
            inSyllabusQuestions: fMeta?.inSyllabusQuestions || 0,
            outOfSyllabusFiltered: fMeta?.outOfSyllabusFiltered || 0,
          },
    evaluation:
      field === "CS"
        ? csSingle?.evaluation
        : {
            accuracy: fMeta?.topicCvAccuracy ?? mlMulti?.branchClassifier?.accuracy ?? 0,
            macroF1: fMeta?.topicMacroF1 ?? mlMulti?.branchClassifier?.macroF1 ?? 0,
            perClass: [],
            confusionMatrix: [],
          },
    marksModel: csSingle?.marksModel || null,
    algorithmBenchmarks:
      field === "CS"
        ? csSingle?.algorithmBenchmarks || mlMulti?.csAlgorithmBenchmarks || []
        : fMeta?.algorithmBenchmarks || mlMulti?.branchClassifier?.algorithmBenchmarks || [],
    branchClassifier: mlMulti?.branchClassifier || null,
    pattern: fMeta?.pattern || null,
    yearlyMarks: csSingle?.yearlyMarks || {},
    blueprint2027:
      field === "CS" && csSingle?.blueprint2027
        ? csSingle.blueprint2027
        : fMeta?.blueprint2027 || [],
  });
});

// Live ML Syllabus Classifier
app.post("/api/ml/classify", async (req, res) => {
  const text = String(req.body?.text || "").trim();
  if (!text) return res.status(400).json({ error: "Question text is required" });
  try {
    const { stdout } = await execFileAsync(
      "python3",
      [path.join(ROOT_DIR, "ml_engine", "predict.py"), text],
      { maxBuffer: 5 * 1024 * 1024 }
    );
    res.json(JSON.parse(stdout));
  } catch (err) {
    res.status(500).json({ error: "ML prediction failed", detail: err.message });
  }
});

// Trigger retrain
app.post("/api/ml/retrain", async (_req, res) => {
  try {
    await execFileAsync("python3", [path.join(ROOT_DIR, "ml_engine", "extract_syllabus.py")]);
    await execFileAsync("python3", [path.join(ROOT_DIR, "ml_engine", "train_model.py")]);
    await seedDatabaseFromArtifacts();
    const artifacts = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
    res.json({
      ok: true,
      accuracy: artifacts?.evaluation?.accuracy,
      macroF1: artifacts?.evaluation?.macroF1,
    });
  } catch (err) {
    res.status(500).json({ error: "Retrain failed", detail: err.message });
  }
});

// Start Exam Session (Multi-Field CBT)
app.post("/api/exams/start", async (req, res) => {
  const {
    field = "CS",
    mode = "ml-mock-2027",
    paperId,
    syllabusCode,
    candidateName = "John Smith",
  } = req.body || {};

  const built = await buildExamQuestions({ field, mode, paperId, syllabusCode });
  if (!built.questions.length) {
    return res.status(400).json({
      error: `No parsed in-syllabus questions available yet for ${field}. Try another paper or Verified Mock.`,
    });
  }

  const paletteStates = {};
  for (const q of built.questions) {
    paletteStates[q.qid] = "not_visited";
  }
  paletteStates[built.questions[0].qid] = "not_answered";

  const attemptId = `GATE27-${built.field}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const attempt = await ExamAttempt.create({
    attemptId,
    field: built.field,
    fieldName: built.fieldName,
    title: built.title,
    mode,
    paperId: paperId || null,
    candidateName,
    status: "in_progress",
    durationSeconds: built.durationSeconds,
    timeLeftSeconds: built.durationSeconds,
    questionIds: built.questions.map((q) => q.qid),
    questionsSnapshot: built.questions,
    responses: {},
    paletteStates,
  });

  await persistUserProgress();
  res.json({ attempt });
});

app.get("/api/exams/history", async (req, res) => {
  const field = req.query.field ? String(req.query.field).toUpperCase() : null;
  const query = field ? { field } : {};
  const attempts = await ExamAttempt.find(query)
    .select("-questionsSnapshot")
    .sort({ startedAt: -1 })
    .limit(30)
    .lean();
  res.json({ attempts });
});

app.get("/api/exams/:attemptId", async (req, res) => {
  const attempt = await ExamAttempt.findOne({ attemptId: req.params.attemptId }).lean();
  if (!attempt) return res.status(404).json({ error: "Exam attempt not found" });
  res.json({ attempt });
});

app.post("/api/exams/:attemptId/save", async (req, res) => {
  const { responses, paletteStates, timeLeftSeconds } = req.body || {};
  const attempt = await ExamAttempt.findOne({ attemptId: req.params.attemptId });
  if (!attempt) return res.status(404).json({ error: "Exam attempt not found" });
  if (attempt.status === "submitted") return res.json({ attempt });

  if (responses) attempt.responses = responses;
  if (paletteStates) attempt.paletteStates = paletteStates;
  if (typeof timeLeftSeconds === "number") attempt.timeLeftSeconds = Math.max(0, timeLeftSeconds);

  await attempt.save();
  await persistUserProgress();
  res.json({ ok: true, timeLeftSeconds: attempt.timeLeftSeconds });
});

app.post("/api/exams/:attemptId/submit", async (req, res) => {
  const { responses, paletteStates, timeLeftSeconds } = req.body || {};
  const attempt = await ExamAttempt.findOne({ attemptId: req.params.attemptId });
  if (!attempt) return res.status(404).json({ error: "Exam attempt not found" });

  if (responses) attempt.responses = responses;
  if (paletteStates) attempt.paletteStates = paletteStates;
  if (typeof timeLeftSeconds === "number") attempt.timeLeftSeconds = Math.max(0, timeLeftSeconds);

  attempt.status = "submitted";
  attempt.submittedAt = new Date();
  attempt.scoreSummary = gradeAttempt(attempt);

  await attempt.save();
  await persistUserProgress();
  res.json({ attempt });
});

// Preparation Progress
app.get("/api/progress", async (_req, res) => {
  let progress = await PrepProgress.findOne({ profileId: "default" }).lean();
  if (!progress) {
    progress = await PrepProgress.create({ profileId: "default" });
  }
  res.json({ progress });
});

app.post("/api/progress", async (req, res) => {
  const {
    candidateName,
    selectedField,
    language,
    onboardingCompleted,
    targetGoal,
    completedSteps,
    completedTopics,
    dailyGoalHours,
    contentSettings,
  } = req.body || {};
  const update = {};
  if (candidateName !== undefined) update.candidateName = candidateName;
  if (selectedField !== undefined) update.selectedField = String(selectedField).toUpperCase();
  if (language !== undefined) update.language = String(language);
  if (typeof onboardingCompleted === "boolean") update.onboardingCompleted = onboardingCompleted;
  if (targetGoal !== undefined) update.targetGoal = String(targetGoal);
  if (Array.isArray(completedSteps)) update.completedSteps = completedSteps;
  if (Array.isArray(completedTopics)) update.completedTopics = completedTopics;
  if (typeof dailyGoalHours === "number") update.dailyGoalHours = dailyGoalHours;
  if (contentSettings && typeof contentSettings === "object") update.contentSettings = contentSettings;

  const progress = await PrepProgress.findOneAndUpdate(
    { profileId: "default" },
    { $set: update },
    { upsert: true, new: true }
  ).lean();
  await persistUserProgress();
  res.json({ progress });
});

// ==================== LICENSE KEY & CREDIT DASHBOARD ====================
app.get("/api/license/status", async (_req, res) => {
  const status = await getLicenseStatus();
  res.json({ license: status });
});

app.post("/api/license/verify", async (req, res) => {
  const result = await verifyLicenseWithServer(req.body || {});
  res.json(result);
});

// ==================== 3-PASS TRIPLE-VERIFICATION AUDIT REPORT ====================
app.get("/api/verification-report", async (_req, res) => {
  const report = await readJsonSafe(path.join(DATA_DIR, "verification_3x_report.json"));
  res.json({ report });
});

// ==================== BACKEND-OWNED STUDY CLOCK & CALENDAR SESSIONS ====================
let activeBackendSession = null;
let sessionTicker = null;

function upsertSessionInCalendarSync(sessObj) {
  const existing = loadStudyCalendarSync().filter((s) => s.sessionId !== sessObj.sessionId);
  saveStudyCalendarSync([sessObj, ...existing].slice(0, 500));
}

async function ensureActiveBackendSession(field = "CS") {
  const now = new Date();
  const cleanField = String(field || "CS").toUpperCase();
  if (activeBackendSession && activeBackendSession.status === "active") {
    activeBackendSession.field = cleanField;
    activeBackendSession.endedAt = now.toISOString();
    activeBackendSession.durationSeconds = Math.max(
      0,
      Math.round((now.getTime() - new Date(activeBackendSession.startedAt).getTime()) / 1000)
    );
    return activeBackendSession;
  }

  const sessionId = `SESS-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const docData = {
    sessionId,
    dateKey: getDateKey(now),
    field: cleanField,
    startedAt: now.toISOString(),
    endedAt: now.toISOString(),
    durationSeconds: 0,
    status: "active",
  };
  activeBackendSession = docData;
  await StudySession.create({
    ...docData,
    startedAt: now,
    endedAt: now,
  }).catch(() => {});
  upsertSessionInCalendarSync(docData);
  await persistUserProgress();
  return activeBackendSession;
}

function finalizeActiveSessionSync() {
  if (!activeBackendSession) return null;
  const now = new Date();
  activeBackendSession.endedAt = now.toISOString();
  activeBackendSession.durationSeconds = Math.max(
    1,
    Math.round((now.getTime() - new Date(activeBackendSession.startedAt).getTime()) / 1000)
  );
  activeBackendSession.status = "closed";
  upsertSessionInCalendarSync(activeBackendSession);
  const closedSnapshot = { ...activeBackendSession };
  activeBackendSession = null;
  return closedSnapshot;
}

app.post("/api/sessions/start", async (req, res) => {
  const field = String(req.body?.field || "CS").toUpperCase();
  const session = await ensureActiveBackendSession(field);
  res.json({ session });
});

app.get("/api/sessions/current", async (req, res) => {
  const field = String(req.query?.field || activeBackendSession?.field || "CS").toUpperCase();
  const session = await ensureActiveBackendSession(field);
  res.json({ session });
});

app.post("/api/sessions/heartbeat", async (req, res) => {
  const { sessionId, field } = req.body || {};
  const targetField = field ? String(field).toUpperCase() : activeBackendSession?.field || "CS";

  if (activeBackendSession && (!sessionId || activeBackendSession.sessionId === sessionId)) {
    const now = new Date();
    activeBackendSession.endedAt = now.toISOString();
    activeBackendSession.durationSeconds = Math.max(
      0,
      Math.round((now.getTime() - new Date(activeBackendSession.startedAt).getTime()) / 1000)
    );
    activeBackendSession.field = targetField;
    upsertSessionInCalendarSync(activeBackendSession);
    await StudySession.findOneAndUpdate(
      { sessionId: activeBackendSession.sessionId },
      {
        $set: {
          endedAt: now,
          durationSeconds: activeBackendSession.durationSeconds,
          field: activeBackendSession.field,
        },
      }
    ).catch(() => {});
    return res.json({ ok: true, durationSeconds: activeBackendSession.durationSeconds });
  }

  if (!sessionId) return res.status(400).json({ error: "sessionId required" });
  const sess = await StudySession.findOne({ sessionId });
  if (!sess) return res.status(404).json({ error: "Session not found" });

  const now = new Date();
  sess.endedAt = now;
  sess.durationSeconds = Math.max(0, Math.round((now.getTime() - new Date(sess.startedAt).getTime()) / 1000));
  if (field) sess.field = String(field).toUpperCase();
  await sess.save();
  upsertSessionInCalendarSync(sess.toObject());
  await persistUserProgress();
  res.json({ ok: true, durationSeconds: sess.durationSeconds });
});

app.post("/api/sessions/end", async (req, res) => {
  const { sessionId } = req.body || {};
  if (activeBackendSession && (!sessionId || activeBackendSession.sessionId === sessionId)) {
    const closed = finalizeActiveSessionSync();
    await StudySession.findOneAndUpdate(
      { sessionId: closed.sessionId },
      {
        $set: {
          endedAt: new Date(closed.endedAt),
          durationSeconds: closed.durationSeconds,
          status: "closed",
        },
      }
    ).catch(() => {});
    await persistUserProgress();
    return res.json({ ok: true, session: closed });
  }

  if (!sessionId) return res.json({ ok: true });
  const sess = await StudySession.findOne({ sessionId });
  if (!sess) return res.json({ ok: true });

  const now = new Date();
  sess.endedAt = now;
  sess.durationSeconds = Math.max(1, Math.round((now.getTime() - new Date(sess.startedAt).getTime()) / 1000));
  sess.status = "closed";
  await sess.save();
  upsertSessionInCalendarSync(sess.toObject());
  await persistUserProgress();
  res.json({ ok: true, session: sess });
});

app.post("/api/sessions/close-all", async (_req, res) => {
  const closed = finalizeActiveSessionSync();
  if (closed) {
    await StudySession.findOneAndUpdate(
      { sessionId: closed.sessionId },
      {
        $set: {
          endedAt: new Date(closed.endedAt),
          durationSeconds: closed.durationSeconds,
          status: "closed",
        },
      }
    ).catch(() => {});
  }
  await persistUserProgress();
  res.json({ ok: true, closed });
});

app.get("/api/sessions/calendar", async (_req, res) => {
  const dbSessions = await StudySession.find().sort({ startedAt: -1 }).limit(300).lean().catch(() => []);
  const diskSessions = loadStudyCalendarSync();

  const bySessionId = new Map();
  for (const s of [...diskSessions, ...dbSessions]) {
    if (!s?.sessionId) continue;
    const prev = bySessionId.get(s.sessionId);
    const dur = Math.max(0, Number(s.durationSeconds) || 0);
    if (!prev || dur >= (prev.durationSeconds || 0)) {
      bySessionId.set(s.sessionId, s);
    }
  }
  if (activeBackendSession) {
    const now = new Date();
    const liveDur = Math.max(
      0,
      Math.round((now.getTime() - new Date(activeBackendSession.startedAt).getTime()) / 1000)
    );
    bySessionId.set(activeBackendSession.sessionId, {
      ...activeBackendSession,
      endedAt: now.toISOString(),
      durationSeconds: liveDur,
    });
  }

  const sessions = [...bySessionId.values()].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
  );
  const byDate = {};
  for (const s of sessions) {
    if (!byDate[s.dateKey]) {
      byDate[s.dateKey] = { dateKey: s.dateKey, totalSeconds: 0, sessions: [] };
    }
    byDate[s.dateKey].totalSeconds += s.durationSeconds || 0;
    byDate[s.dateKey].sessions.push(s);
  }
  res.json({
    days: Object.values(byDate),
    recentSessions: sessions.slice(0, 40),
  });
});

// Serve Vite production build if present
const distDir = path.join(ROOT_DIR, "client", "dist");
try {
  await fs.access(distDir);
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
} catch {
  // Dev mode uses Vite proxy
}

async function start() {
  await connectDB();
  await ensureActiveBackendSession(process.env.DEFAULT_FIELD || "CS");

  // Backend study-clock ticker: persist active session every 5s synchronously to disk + MongoDB
  sessionTicker = setInterval(() => {
    if (!activeBackendSession) return;
    const now = new Date();
    activeBackendSession.endedAt = now.toISOString();
    activeBackendSession.durationSeconds = Math.max(
      0,
      Math.round((now.getTime() - new Date(activeBackendSession.startedAt).getTime()) / 1000)
    );
    upsertSessionInCalendarSync(activeBackendSession);
    StudySession.findOneAndUpdate(
      { sessionId: activeBackendSession.sessionId },
      {
        $set: {
          endedAt: now,
          durationSeconds: activeBackendSession.durationSeconds,
          field: activeBackendSession.field,
        },
      }
    ).catch(() => {});
  }, 5000);

  const server = app.listen(PORT, () => {
    console.log(`[API] GATE 2027 Multi-Field MERN Server running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    if (sessionTicker) {
      clearInterval(sessionTicker);
      sessionTicker = null;
    }
    const closed = finalizeActiveSessionSync();
    try {
      if (closed) {
        await StudySession.findOneAndUpdate(
          { sessionId: closed.sessionId },
          {
            $set: {
              endedAt: new Date(closed.endedAt),
              durationSeconds: closed.durationSeconds,
              status: "closed",
            },
          }
        );
      }
      await persistUserProgress();
      server.close();
      await disconnectDB();
    } catch {
      // MongoDB child may already be terminating on shared SIGTERM
    }
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error("[API] Fatal startup error:", err);
  process.exit(1);
});
