import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import {
  connectDB,
  DATA_DIR,
  disconnectDB,
  getDbStatus,
  persistUserProgress,
  ROOT_DIR,
  seedDatabaseFromArtifacts,
} from "./db.js";
import {
  ExamAttempt,
  Paper,
  PrepProgress,
  Question,
  SyllabusSection,
} from "./models/schemas.js";
import { buildExamQuestions, gradeAttempt } from "./services/examBuilder.js";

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

// Health & System Overview
app.get("/api/health", async (_req, res) => {
  const [paperCount, questionCount, inSylCount, syllabusCount, attemptCount] = await Promise.all([
    Paper.countDocuments(),
    Question.countDocuments(),
    Question.countDocuments({ inSyllabus: true }),
    SyllabusSection.countDocuments(),
    ExamAttempt.countDocuments(),
  ]);
  const mlArtifacts = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
  res.json({
    ok: true,
    db: getDbStatus(),
    counts: {
      papers: paperCount,
      questions: questionCount,
      inSyllabusQuestions: inSylCount,
      outOfSyllabusFiltered: questionCount - inSylCount,
      syllabusSections: syllabusCount,
      attempts: attemptCount,
    },
    mlReady: Boolean(mlArtifacts),
    mlAccuracy: mlArtifacts?.evaluation?.accuracy ?? null,
    mlMacroF1: mlArtifacts?.evaluation?.macroF1 ?? null,
  });
});

// Strict GATE 2027 Syllabus (CS + GA)
app.get("/api/syllabus", async (_req, res) => {
  const raw = await readJsonSafe(path.join(DATA_DIR, "syllabus_2027.json"));
  const sections = await SyllabusSection.find().sort({ paper: -1, sectionNumber: 1 }).lean();
  const artifacts = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));

  res.json({
    exam: raw?.exam || "GATE 2027",
    paperCode: raw?.paperCode || "CS",
    paperName: raw?.paperName || "Computer Science and Information Technology",
    organizingInstitute: raw?.organizingInstitute || "Indian Institute of Technology Madras",
    totalMarks: raw?.totalMarks || 100,
    totalQuestions: raw?.totalQuestions || 65,
    durationMinutes: raw?.durationMinutes || 180,
    strictBoundaryPolicy: raw?.strictBoundaryPolicy || "",
    marksDistribution: raw?.marksDistribution || {},
    sections,
    outOfSyllabusRules: raw?.outOfSyllabusRules || [],
    blueprint2027: artifacts?.blueprint2027 || [],
  });
});

// Past 25-year Papers Archive
app.get("/api/papers", async (_req, res) => {
  const papers = await Paper.find().sort({ year: -1, session: 1 }).lean();
  res.json({ papers });
});

app.get("/api/papers/:paperId", async (req, res) => {
  const { paperId } = req.params;
  const includeOut = req.query.includeOut === "1";
  const paper = await Paper.findOne({ paperId }).lean();
  if (!paper) return res.status(404).json({ error: "Paper not found" });

  const filter = { paperId };
  if (!includeOut) filter.inSyllabus = true;

  const questions = await Question.find(filter)
    .sort({ section: -1, qNum: 1 })
    .lean();

  let rawText = "";
  try {
    rawText = await fs.readFile(path.join(DATA_DIR, "extracted_papers", `${paperId}.txt`), "utf-8");
  } catch {
    rawText = "";
  }

  res.json({ paper, questions, rawText });
});

// Serve original PDF if requested
app.get("/api/papers/:paperId/pdf", async (req, res) => {
  const safeId = req.params.paperId.replace(/[^a-zA-Z0-9_-]/g, "");
  const pdfPath = path.join(ROOT_DIR, "Gate_Papers_Download", `${safeId}.pdf`);
  try {
    await fs.access(pdfPath);
    res.sendFile(pdfPath);
  } catch {
    res.status(404).json({ error: "PDF not found" });
  }
});

// Questions Explorer (strictly in-syllabus by default)
app.get("/api/questions", async (req, res) => {
  const { syllabusCode, year, qType, search, limit = "40", page = "1", includeOut } = req.query;
  const query = {};
  if (includeOut !== "1") query.inSyllabus = true;
  if (syllabusCode) query.syllabusCode = syllabusCode;
  if (year) query.year = Number(year);
  if (qType) query.qType = qType;
  if (search) query.stem = { $regex: String(search), $options: "i" };

  const lim = Math.min(100, Math.max(1, Number(limit)));
  const skip = (Math.max(1, Number(page)) - 1) * lim;
  const [items, total] = await Promise.all([
    Question.find(query).sort({ year: -1, qNum: 1 }).skip(skip).limit(lim).lean(),
    Question.countDocuments(query),
  ]);
  res.json({ total, page: Number(page), limit: lim, items });
});

// ML Evaluation Metrics, Confusion Matrix, 25-Year Trends & Blueprint
app.get("/api/ml/metrics", async (_req, res) => {
  const artifacts = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
  if (!artifacts) {
    return res.status(503).json({ error: "ML model artifacts not trained yet" });
  }
  const {
    modelName,
    architecture,
    classes,
    classTitles,
    trainingStats,
    evaluation,
    marksModel,
    yearlyMarks,
    blueprint2027,
  } = artifacts;

  res.json({
    modelName,
    architecture,
    classes,
    classTitles,
    trainingStats,
    evaluation,
    marksModel,
    yearlyMarks,
    blueprint2027,
  });
});

// Live ML Syllabus Classifier + Strict Boundary Gate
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

// Trigger full ML retrain (from extracted texts)
app.post("/api/ml/retrain", async (_req, res) => {
  try {
    await execFileAsync("python3", [path.join(ROOT_DIR, "ml_engine", "extract_syllabus.py")]);
    await execFileAsync("python3", [path.join(ROOT_DIR, "ml_engine", "parse_questions.py")]);
    const { stdout } = await execFileAsync("python3", [path.join(ROOT_DIR, "ml_engine", "train_model.py")]);
    await seedDatabaseFromArtifacts();
    const artifacts = await readJsonSafe(path.join(DATA_DIR, "ml_model_artifacts.json"));
    res.json({
      ok: true,
      log: stdout,
      accuracy: artifacts?.evaluation?.accuracy,
      macroF1: artifacts?.evaluation?.macroF1,
    });
  } catch (err) {
    res.status(500).json({ error: "Retrain failed", detail: err.message });
  }
});

// Start Exam Session (Original Center CBT)
app.post("/api/exams/start", async (req, res) => {
  const { mode = "ml-mock-2027", paperId, syllabusCode, candidateName = "John Smith" } = req.body || {};
  const built = await buildExamQuestions({ mode, paperId, syllabusCode });
  if (!built.questions.length) {
    return res.status(400).json({ error: "No matching in-syllabus questions available for this exam configuration." });
  }

  const paletteStates = {};
  for (const q of built.questions) {
    paletteStates[q.qid] = "not_visited";
  }
  paletteStates[built.questions[0].qid] = "not_answered";

  const attemptId = `GATE27-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const attempt = await ExamAttempt.create({
    attemptId,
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

app.get("/api/exams/history", async (_req, res) => {
  const attempts = await ExamAttempt.find()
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

// Preparation Roadmap & Progress
app.get("/api/progress", async (_req, res) => {
  let progress = await PrepProgress.findOne({ profileId: "default" }).lean();
  if (!progress) {
    progress = await PrepProgress.create({ profileId: "default" });
  }
  res.json({ progress });
});

app.post("/api/progress", async (req, res) => {
  const { candidateName, completedSteps, completedTopics, dailyGoalHours } = req.body || {};
  const update = {};
  if (candidateName !== undefined) update.candidateName = candidateName;
  if (Array.isArray(completedSteps)) update.completedSteps = completedSteps;
  if (Array.isArray(completedTopics)) update.completedTopics = completedTopics;
  if (typeof dailyGoalHours === "number") update.dailyGoalHours = dailyGoalHours;

  const progress = await PrepProgress.findOneAndUpdate(
    { profileId: "default" },
    { $set: update },
    { upsert: true, new: true }
  ).lean();
  await persistUserProgress();
  res.json({ progress });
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
  // Dev mode uses Vite dev server proxy
}

async function start() {
  await connectDB();
  const server = app.listen(PORT, () => {
    console.log(`[API] GATE 2027 MERN Server running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close();
    await disconnectDB();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error("[API] Fatal startup error:", err);
  process.exit(1);
});
