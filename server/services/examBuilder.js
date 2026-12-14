import fs from "node:fs/promises";
import path from "node:path";
import { Question } from "../models/schemas.js";
import { DATA_DIR } from "../db.js";
import { VERIFIED_GATE_QUESTIONS } from "./verifiedQuestions.js";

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
    section: displaySection || doc.section || "CS",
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
    syllabusCode: doc.syllabusCode || "CS-1",
    syllabusTitle: doc.syllabusTitle || "Computer Science",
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

export async function buildExamQuestions({ mode, paperId, syllabusCode }) {
  if (mode === "verified-mock") {
    const ga = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "GA");
    const cs = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "CS");
    const combined = [...ga, ...cs].map((q, i) => normalizeQuestionDoc(q, i, q.section));
    return {
      title: "GATE 2027 Verified Starter Mock (Keyed + Explained)",
      durationSeconds: 60 * 60,
      questions: combined,
    };
  }

  if (mode === "past-paper" && paperId) {
    const docs = await Question.find({ paperId, inSyllabus: true })
      .sort({ section: -1, qNum: 1 })
      .lean();
    // Put GA first (1..10), then CS (11..65) to match GATE 2027 center flow
    const ga = docs.filter((d) => d.section === "GA").sort((a, b) => a.qNum - b.qNum);
    const cs = docs.filter((d) => d.section === "CS").sort((a, b) => a.qNum - b.qNum);
    const ordered = [...ga, ...cs];
    const questions = ordered.map((d, idx) => normalizeQuestionDoc(d, idx, d.section));
    return {
      title: `GATE ${paperId.replace("_", " ")} Official Archive Paper`,
      durationSeconds: 180 * 60,
      questions,
    };
  }

  if (mode === "section-drill" && syllabusCode) {
    const verified = VERIFIED_GATE_QUESTIONS.filter((q) => q.syllabusCode === syllabusCode);
    const dbDocs = await Question.find({
      syllabusCode,
      inSyllabus: true,
      mlConfidence: { $gte: 0.4 },
    })
      .sort({ year: -1 })
      .limit(40)
      .lean();

    const pool = [...verified, ...shuffle(dbDocs)].slice(0, 20);
    const secType = syllabusCode.startsWith("GA-") ? "GA" : "CS";
    const questions = pool.map((d, idx) => normalizeQuestionDoc(d, idx, secType));
    return {
      title: `GATE 2027 Section Drill: ${syllabusCode}`,
      durationSeconds: Math.max(20, questions.length * 3) * 60,
      questions,
    };
  }

  // Default: "ml-mock-2027" — Official 65-Question (100 Marks, 180 Min) ML-Blueprint Mock
  // Strictly bounded to GATE 2027 Syllabus (inSyllabus: true)
  let blueprint = null;
  try {
    const artTxt = await fs.readFile(path.join(DATA_DIR, "ml_model_artifacts.json"), "utf-8");
    blueprint = JSON.parse(artTxt).blueprint2027;
  } catch {
    blueprint = null;
  }

  const allInSyllabus = await Question.find({
    inSyllabus: true,
    mlConfidence: { $gte: 0.35 },
  }).lean();

  const gaVerified = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "GA");
  const gaPool = allInSyllabus.filter((q) => q.section === "GA");
  const csPool = allInSyllabus.filter((q) => q.section === "CS");

  // Select 10 GA questions: 5x1-mark + 5x2-mark (prefer verified first, fill from recent papers)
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

  // Select 55 CS questions proportionally to ML-predicted 2027 blueprint (25x1m + 30x2m)
  const csVerified = VERIFIED_GATE_QUESTIONS.filter((q) => q.section === "CS");
  const chosenCS = [];
  const usedIds = new Set();

  for (const v of csVerified) {
    if (chosenCS.length < 55) {
      chosenCS.push(v);
      usedIds.add(v.qid);
    }
  }

  if (blueprint) {
    const csSections = blueprint.filter((b) => b.paper === "CS");
    const totalPred = csSections.reduce((acc, s) => acc + (s.mlPredicted2027Marks || 8), 0) || 85;
    for (const sec of csSections) {
      const targetCount = Math.max(2, Math.round(((sec.mlPredicted2027Marks || 8) / totalPred) * 55));
      const candidates = shuffle(
        csPool.filter((q) => q.syllabusCode === sec.code && !usedIds.has(q.qid))
      );
      let added = chosenCS.filter((q) => q.syllabusCode === sec.code).length;
      for (const c of candidates) {
        if (added >= targetCount || chosenCS.length >= 55) break;
        chosenCS.push(c);
        usedIds.add(c.qid);
        added++;
      }
    }
  }

  // Top up to 55 CS questions if any section had fewer parsed questions
  if (chosenCS.length < 55) {
    for (const c of shuffle(csPool)) {
      if (chosenCS.length >= 55) break;
      if (!usedIds.has(c.qid)) {
        chosenCS.push(c);
        usedIds.add(c.qid);
      }
    }
  }

  // Arrange 25x1-mark then 30x2-mark
  const cs1m = chosenCS.filter((q) => q.marks === 1);
  const cs2m = chosenCS.filter((q) => q.marks === 2);
  const csOrdered = [...cs1m, ...cs2m].slice(0, 55);
  const selectedCS = csOrdered.map((d, idx) =>
    normalizeQuestionDoc(d, selectedGA.length + idx, "CS", idx < 25 ? 1 : 2)
  );

  const combined = [...selectedGA, ...selectedCS];
  return {
    title: "CS 1 Computer Science and Information Technology Mock (GATE 2027 ML Blueprint)",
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
  // NAT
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
