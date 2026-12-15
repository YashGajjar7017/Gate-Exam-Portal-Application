import fs from "node:fs/promises";
import path from "node:path";
import { Question } from "../models/schemas.js";
import { DATA_DIR, ensureFieldLoaded } from "../db.js";
import { VERIFIED_GATE_QUESTIONS } from "./verifiedQuestions.js";

function isValidPracticeQuestion(doc) {
  const stem = String(doc?.stem || "").trim();
  if (stem.length < 20) return false;
  const low = stem.toLowerCase();
  if (low.includes("carry one mark each") || low.includes("carry two marks each")) return false;
  if (/^[–\-−]*\s*(?:to\s*)?q\.?\s*\d+/i.test(stem)) return false;

  const opts =
    doc.options instanceof Map
      ? Object.fromEntries(doc.options.entries())
      : doc.options || {};
  const validOpts = Object.values(opts).filter((v) => String(v || "").trim().length > 0);
  if ((doc.qType === "MCQ" || doc.qType === "MSQ") && validOpts.length < 2) {
    return false;
  }
  return true;
}

function normalizeQuestionDoc(doc, idx, displaySection, forceMarks = null) {
  const opts =
    doc.options instanceof Map
      ? Object.fromEntries(doc.options.entries())
      : doc.options || {};
  const marks = forceMarks ?? doc.marks ?? 1;
  const qType = doc.qType || (Object.keys(opts).length >= 2 ? "MCQ" : "NAT");
  const neg = qType === "MCQ" ? Number((marks / 3).toFixed(2)) : 0;

  return {
    qid: doc.qid,
    displayNum: idx + 1,
    section: displaySection || doc.section || "CORE",
    paperId: doc.paperId,
    year: doc.year,
    qNum: doc.qNum,
    qType,
    marks,
    negativeMarks: neg,
    stem: doc.stem,
    options: opts,
    answer: doc.answer || null,
    explanation: doc.explanation || null,
    syllabusCode: doc.syllabusCode || "CORE-1",
    syllabusTitle: doc.syllabusTitle || "Technical Core",
    mlConfidence: doc.mlConfidence ?? 0.95,
    difficulty: doc.difficulty || "Medium",
    inSyllabus: doc.inSyllabus !== false,
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function buildExamQuestions({ field = "CS", mode, paperId, syllabusCode }) {
  const f = String(field || "CS").toUpperCase();
  await ensureFieldLoaded(f);

  let fieldMeta = null;
  try {
    const multi = JSON.parse(await fs.readFile(path.join(DATA_DIR, "multi_field_ml_artifacts.json"), "utf-8"));
    fieldMeta = multi.fields?.[f] || null;
  } catch {
    fieldMeta = null;
  }
  const fieldName = fieldMeta?.fieldName || f;

  if (mode === "verified-mock") {
    const ga = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "GA");
    const core = VERIFIED_GATE_QUESTIONS.filter((q) => q.field === f);
    const fallbackCore = core.length ? core : VERIFIED_GATE_QUESTIONS.filter((q) => q.field === "CS");
    const combined = [
      ...ga.map((q, i) => normalizeQuestionDoc(q, i, "GA")),
      ...fallbackCore.map((q, i) => normalizeQuestionDoc(q, ga.length + i, "CORE")),
    ];
    return {
      field: f,
      fieldName,
      title: `GATE 2027 ${f} Verified Starter Mock (Keyed + Explained)`,
      durationSeconds: 60 * 60,
      questions: combined,
    };
  }

  if (mode === "past-paper" && paperId) {
    const docs = await Question.find({ field: f, paperId, inSyllabus: true })
      .sort({ sectionGroup: -1, qNum: 1 })
      .lean();
    const ga = docs.filter((d) => d.sectionGroup === "GA" || d.section === "GA").sort((a, b) => a.qNum - b.qNum);
    const core = docs.filter((d) => d.sectionGroup !== "GA" && d.section !== "GA").sort((a, b) => a.qNum - b.qNum);
    const ordered = [...ga, ...core];
    const questions = ordered.map((d, idx) =>
      normalizeQuestionDoc(d, idx, d.sectionGroup === "GA" || d.section === "GA" ? "GA" : "CORE")
    );
    return {
      field: f,
      fieldName,
      title: `GATE ${f} — ${paperId.replace("_", " ")} Official Paper`,
      durationSeconds: 180 * 60,
      questions,
    };
  }

  if (mode === "section-drill" && syllabusCode) {
    const isGa = syllabusCode.startsWith("GA-");
    const verified = VERIFIED_GATE_QUESTIONS.filter(
      (q) => q.syllabusCode === syllabusCode && (q.field === "ALL" || q.field === f)
    );
    const query = isGa
      ? { field: f, syllabusCode, inSyllabus: true }
      : { field: f, syllabusCode, inSyllabus: true };
    const dbDocs = (await Question.find(query).sort({ year: -1 }).limit(80).lean()).filter(isValidPracticeQuestion);
    const pool = [...verified, ...shuffle(dbDocs)].slice(0, 20);
    const secType = isGa ? "GA" : "CORE";
    const questions = pool.map((d, idx) => normalizeQuestionDoc(d, idx, secType));
    return {
      field: f,
      fieldName,
      title: `GATE 2027 ${f} Section Drill: ${syllabusCode}`,
      durationSeconds: Math.max(20, questions.length * 3) * 60,
      questions,
    };
  }

  // Default: "ml-mock-2027" — Official 65-Question (100 Marks, 180 Min) Field Paper Pattern Mock
  const blueprint = fieldMeta?.blueprint2027 || null;
  const allInSyllabus = (await Question.find({ field: f, inSyllabus: true }).lean()).filter(isValidPracticeQuestion);

  const gaVerified = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "GA");
  const gaPool = allInSyllabus.filter((q) => q.sectionGroup === "GA" || q.section === "GA");
  const corePool = allInSyllabus.filter((q) => q.sectionGroup !== "GA" && q.section !== "GA");

  // 10 GA Questions (5 x 1m + 5 x 2m)
  const ga1 = [
    ...gaVerified.filter((q) => q.marks === 1),
    ...shuffle(gaPool.filter((q) => q.marks === 1)),
  ].slice(0, 5);
  const ga2 = [
    ...gaVerified.filter((q) => q.marks === 2),
    ...shuffle(gaPool.filter((q) => q.marks === 2)),
  ].slice(0, 5);
  const selectedGA = [...ga1, ...ga2].map((d, idx) =>
    normalizeQuestionDoc(d, idx, "GA", idx < 5 ? 1 : 2)
  );

  // 55 Core Questions proportional to Field's ML 2027 Blueprint (25 x 1m + 30 x 2m)
  const coreVerified = VERIFIED_GATE_QUESTIONS.filter((q) => q.field === f);
  const chosenCore = [];
  const usedIds = new Set();

  for (const v of coreVerified) {
    if (chosenCore.length < 55) {
      chosenCore.push(v);
      usedIds.add(v.qid);
    }
  }

  if (blueprint) {
    const coreSections = blueprint.filter((b) => !b.code.startsWith("GA-"));
    const totalPred = coreSections.reduce((acc, s) => acc + (s.mlPredicted2027Marks || 8), 0) || 85;
    for (const sec of coreSections) {
      const targetCount = Math.max(2, Math.round(((sec.mlPredicted2027Marks || 8) / totalPred) * 55));
      const candidates = shuffle(corePool.filter((q) => q.syllabusCode === sec.code && !usedIds.has(q.qid)));
      let added = chosenCore.filter((q) => q.syllabusCode === sec.code).length;
      for (const c of candidates) {
        if (added >= targetCount || chosenCore.length >= 55) break;
        chosenCore.push(c);
        usedIds.add(c.qid);
        added++;
      }
    }
  }

  if (chosenCore.length < 55) {
    for (const c of shuffle(corePool)) {
      if (chosenCore.length >= 55) break;
      if (!usedIds.has(c.qid)) {
        chosenCore.push(c);
        usedIds.add(c.qid);
      }
    }
  }

  const c1m = chosenCore.filter((q) => q.marks === 1);
  const c2m = chosenCore.filter((q) => q.marks === 2);
  const coreOrdered = [...c1m, ...c2m, ...chosenCore].slice(0, 55);
  // Deduplicate if coreOrdered pulled extras
  const seenCore = new Set();
  const finalCore = [];
  for (const item of coreOrdered) {
    if (!seenCore.has(item.qid)) {
      seenCore.add(item.qid);
      finalCore.push(item);
    }
  }

  const selectedCore = finalCore.slice(0, 55).map((d, idx) =>
    normalizeQuestionDoc(d, selectedGA.length + idx, "CORE", idx < 25 ? 1 : 2)
  );

  const combined = [...selectedGA, ...selectedCore];
  return {
    field: f,
    fieldName,
    title: `${f} — ${fieldName} Mock (GATE 2027 Pattern & ML Blueprint)`,
    durationSeconds: 180 * 60,
    questions: combined,
  };
}

function checkAnswerCorrect(q, userResponse) {
  if (!q.answer || userResponse === undefined || userResponse === null || userResponse === "") {
    return { status: q.answer ? "unattempted" : "unkeyed", delta: 0 };
  }
  const ansStr = String(q.answer).trim();
  if (q.qType === "MCQ") {
    if (String(userResponse).trim().toUpperCase() === ansStr.toUpperCase()) {
      return { status: "correct", delta: q.marks };
    }
    return { status: "wrong", delta: -(q.marks / 3) };
  }
  if (q.qType === "MSQ") {
    const expected = ansStr
      .split(/[;,]/)
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)
      .sort()
      .join(",");
    const got = (Array.isArray(userResponse) ? userResponse : String(userResponse).split(/[;,]/))
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)
      .sort()
      .join(",");
    if (!got) return { status: "unattempted", delta: 0 };
    return got === expected
      ? { status: "correct", delta: q.marks }
      : { status: "wrong", delta: 0 };
  }
  const numVal = Number(String(userResponse).trim());
  if (Number.isNaN(numVal)) return { status: "wrong", delta: 0 };
  const rangeMatch = ansStr.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);
  if (rangeMatch) {
    const lo = Number(rangeMatch[1]);
    const hi = Number(rangeMatch[2]);
    return numVal >= lo && numVal <= hi
      ? { status: "correct", delta: q.marks }
      : { status: "wrong", delta: 0 };
  }
  const exact = Number(ansStr);
  if (!Number.isNaN(exact) && Math.abs(numVal - exact) <= 0.05) {
    return { status: "correct", delta: q.marks };
  }
  return { status: "wrong", delta: 0 };
}

export function gradeAttempt(attempt) {
  const questions = attempt.questionsSnapshot || [];
  const responses = attempt.responses || {};

  let score = 0;
  let maxKeyedMarks = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;
  let unkeyedCount = 0;
  const bySection = {};
  const detailed = [];

  for (const q of questions) {
    const resp = responses[q.qid];
    const hasResp =
      resp !== undefined &&
      resp !== null &&
      resp !== "" &&
      !(Array.isArray(resp) && resp.length === 0);

    const scode = q.syllabusCode || q.section;
    if (!bySection[scode]) {
      bySection[scode] = {
        code: scode,
        title: q.syllabusTitle || scode,
        total: 0,
        attempted: 0,
        correct: 0,
        wrong: 0,
        marksEarned: 0,
        maxMarks: 0,
      };
    }
    bySection[scode].total += 1;
    if (q.answer) bySection[scode].maxMarks += q.marks;

    if (!q.answer) {
      unkeyedCount += 1;
      if (hasResp) bySection[scode].attempted += 1;
      detailed.push({
        qid: q.qid,
        displayNum: q.displayNum,
        status: hasResp ? "unkeyed_attempted" : "unattempted",
        delta: 0,
      });
      continue;
    }

    maxKeyedMarks += q.marks;
    if (!hasResp) {
      unattemptedCount += 1;
      detailed.push({ qid: q.qid, displayNum: q.displayNum, status: "unattempted", delta: 0 });
      continue;
    }

    bySection[scode].attempted += 1;
    const res = checkAnswerCorrect(q, resp);
    score += res.delta;
    bySection[scode].marksEarned += res.delta;
    if (res.status === "correct") {
      correctCount += 1;
      bySection[scode].correct += 1;
    } else if (res.status === "wrong") {
      wrongCount += 1;
      bySection[scode].wrong += 1;
    }
    detailed.push({
      qid: q.qid,
      displayNum: q.displayNum,
      status: res.status,
      delta: Number(res.delta.toFixed(2)),
    });
  }

  const normalizedPct = maxKeyedMarks > 0 ? Math.max(0, (score / maxKeyedMarks) * 100) : 0;
  let estimatedRankBand = "Qualifying Cutoff Practice";
  if (normalizedPct >= 72) estimatedRankBand = "Top 100 AIR Band (IIT/IISc Tier)";
  else if (normalizedPct >= 58) estimatedRankBand = "Top 500 AIR Band (Old IITs)";
  else if (normalizedPct >= 44) estimatedRankBand = "Top 2,000 AIR Band (NITs / New IITs)";
  else if (normalizedPct >= 30) estimatedRankBand = "GATE Qualified (~28–32 Marks Cutoff)";

  return {
    rawScore: Number(score.toFixed(2)),
    maxKeyedMarks,
    percentage: Number(normalizedPct.toFixed(1)),
    correctCount,
    wrongCount,
    unattemptedCount,
    unkeyedCount,
    totalQuestions: questions.length,
    estimatedRankBand,
    bySection: Object.values(bySection),
    detailed,
  };
}
