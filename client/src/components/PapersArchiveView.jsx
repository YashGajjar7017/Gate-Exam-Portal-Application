import React, { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileCode2,
  FileSpreadsheet,
  FileText,
  MonitorPlay,
  PenTool,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  XCircle,
} from "lucide-react";

function parseUploadedMcqText(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return [];
  // 1. Try JSON array or { questions: [...] }
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : parsed.questions || [];
      return arr.map((q, idx) => ({
        qid: q.qid || `UPLOAD-${idx + 1}`,
        qNum: Number(q.qNum || idx + 1),
        qType: (q.qType || "MCQ").toUpperCase(),
        marks: Number(q.marks || 1),
        sectionGroup: Number(q.qNum || idx + 1) <= 10 ? "GA" : "CORE",
        stem: q.stem || q.question || `Question ${idx + 1}`,
        options: q.options || { A: q.A || "", B: q.B || "", C: q.C || "", D: q.D || "" },
        answer: q.answer || q.correct || null,
        syllabusCode: q.syllabusCode || "CUSTOM-MCQ",
      }));
    } catch {
      // fallback to text parser
    }
  }
  // 2. Plain text parser ("Q.1 ... (A) ... (B) ... (C) ... (D) ... Ans: A")
  const blocks = trimmed.split(/(?=^\s*(?:Q\.?\s*\d+|Question\s+\d+))/im).filter((b) => b.trim().length > 5);
  return blocks.map((blk, idx) => {
    const qNumM = blk.match(/(?:Q\.?|Question)\s*(\d+)/i);
    const qNum = qNumM ? Number(qNumM[1]) : idx + 1;
    const ansM = blk.match(/(?:Ans(?:wer)?|Key)\s*[:\-]\s*([A-D](?:[,;][A-D])*|-?\d+(?:\.\d+)?)/i);
    const cleanBlk = blk.replace(/(?:Ans(?:wer)?|Key)\s*[:\-].*$/im, "").trim();
    const optMatches = [...cleanBlk.matchAll(/\(([A-D])\)\s*([^\n(]+)/gi)];
    const opts = {};
    let stem = cleanBlk;
    if (optMatches.length >= 2) {
      stem = cleanBlk.slice(0, optMatches[0].index).replace(/^(?:Q\.?|Question)\s*\d+[\.\):]?\s*/i, "").trim();
      for (const m of optMatches) opts[m[1].toUpperCase()] = m[2].trim();
    } else {
      stem = cleanBlk.replace(/^(?:Q\.?|Question)\s*\d+[\.\):]?\s*/i, "").trim();
    }
    return {
      qid: `UPLOAD-${qNum}-${idx}`,
      qNum,
      qType: Object.keys(opts).length >= 2 ? "MCQ" : "NAT",
      marks: 1,
      sectionGroup: qNum <= 10 ? "GA" : "CORE",
      stem,
      options: opts,
      answer: ansM ? ansM[1].toUpperCase() : null,
      syllabusCode: "CUSTOM-MCQ",
    };
  });
}
import { api } from "../api";
import "../styles/paperSheet.css";

function evaluateSingleOMR(entry) {
  const { qType = "MCQ", marks = 1, userAns, keyAns } = entry;
  const hasUser =
    userAns !== undefined &&
    userAns !== null &&
    String(userAns).trim() !== "" &&
    !(Array.isArray(userAns) && userAns.length === 0);
  const hasKey = keyAns !== undefined && keyAns !== null && String(keyAns).trim() !== "";

  if (!hasUser) return { status: "blank", delta: 0 };
  if (!hasKey) return { status: "unkeyed", delta: 0 };

  const uStr = Array.isArray(userAns)
    ? [...userAns].map((s) => s.trim().toUpperCase()).sort().join(",")
    : String(userAns).trim().toUpperCase();
  const kStr = String(keyAns).trim().toUpperCase();

  if (kStr === "MTA") return { status: "correct", delta: marks };

  if (qType === "MCQ") {
    if (uStr === kStr) return { status: "correct", delta: marks };
    return { status: "wrong", delta: -(marks / 3) };
  }
  if (qType === "MSQ") {
    const exp = kStr.split(/[;,]/).map((s) => s.trim()).filter(Boolean).sort().join(",");
    return uStr === exp ? { status: "correct", delta: marks } : { status: "wrong", delta: 0 };
  }
  const uNum = Number(uStr);
  const rangeM = kStr.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);
  if (!Number.isNaN(uNum) && rangeM) {
    return uNum >= Number(rangeM[1]) && uNum <= Number(rangeM[2])
      ? { status: "correct", delta: marks }
      : { status: "wrong", delta: 0 };
  }
  const kNum = Number(kStr);
  if (!Number.isNaN(uNum) && !Number.isNaN(kNum) && Math.abs(uNum - kNum) <= 0.05) {
    return { status: "correct", delta: marks };
  }
  return { status: "wrong", delta: 0 };
}

export default function PapersArchiveView({
  field = "CS",
  fieldName = "Computer Science & IT",
  papers,
  contentSettings = {},
  bookmarks = [],
  onToggleBookmark,
  onStartExam,
  loadingExam,
}) {
  const [selectedId, setSelectedId] = useState(papers?.[0]?.paperId || "");
  const [detail, setDetail] = useState(null);
  const [viewMode, setViewMode] = useState(contentSettings?.defaultPaperView || "pdf-omr");
  const [includeOut, setIncludeOut] = useState(contentSettings?.strictSyllabusOnly === false);
  const [search, setSearch] = useState("");
  const [qTypeFilter, setQTypeFilter] = useState("ALL");
  const [diffFilter, setDiffFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);

  // Manual OMR / Question Confirm & Solution State (1..65)
  const [omrQNum, setOmrQNum] = useState(1);
  const [omrEntries, setOmrEntries] = useState({});
  const [showSolutionDrawer, setShowSolutionDrawer] = useState(true);
  const [omrSolutionDetail, setOmrSolutionDetail] = useState(null);

  // Parsed Sheet Solver State
  const [activeQIndex, setActiveQIndex] = useState(0);
  const [userResponses, setUserResponses] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [showAnswerMap, setShowAnswerMap] = useState({});
  const [solveResults, setSolveResults] = useState({});
  const [solvingBusy, setSolvingBusy] = useState(false);
  const [showMcqUpload, setShowMcqUpload] = useState(false);
  const [mcqTextInput, setMcqTextInput] = useState("");
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState("");
  const [uploadMsg, setUploadMsg] = useState("");

  const applyCustomMcqs = (qs, sourceLabel = "Uploaded MCQ Set") => {
    if (!qs.length) {
      setUploadMsg("No valid MCQs detected. Use JSON or Q.1 ... (A) ... (B) ... format.");
      return;
    }
    const base = {};
    for (let n = 1; n <= 65; n++) {
      base[n] = {
        qNum: n,
        qType: "MCQ",
        marks: n <= 5 || (n >= 11 && n <= 35) ? 1 : 2,
        userAns: "",
        keyAns: "",
      };
    }
    for (const q of qs) {
      if (q.qNum >= 1 && q.qNum <= 65) {
        base[q.qNum] = {
          qNum: q.qNum,
          qType: q.qType || "MCQ",
          marks: q.marks || 1,
          userAns: "",
          keyAns: q.answer || "",
        };
      }
    }
    setOmrEntries(base);
    setOmrQNum(qs[0].qNum || 1);
    setDetail({
      paper: { paperId: sourceLabel, year: 2027, session: field },
      questions: qs,
      rawText: qs.map((q) => `Q.${q.qNum} ${q.stem}`).join("\n\n"),
    });
    setUploadMsg(`Loaded ${qs.length} MCQs from ${sourceLabel}!`);
    setShowMcqUpload(false);
  };

  const handleMcqFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      const url = URL.createObjectURL(file);
      setUploadedPdfUrl(url);
      setViewMode("pdf-omr");
      setUploadMsg(`Loaded local PDF: ${file.name}`);
      setShowMcqUpload(false);
      return;
    }
    const text = await file.text();
    const qs = parseUploadedMcqText(text);
    applyCustomMcqs(qs, file.name);
  };

  const bookmarkSet = new Set(bookmarks.map((b) => b.qid));

  useEffect(() => {
    if (contentSettings?.defaultPaperView) {
      setViewMode(contentSettings.defaultPaperView);
    }
  }, [contentSettings?.defaultPaperView]);

  useEffect(() => {
    if (papers?.length) {
      if (!papers.some((p) => p.paperId === selectedId)) {
        setSelectedId(papers[0].paperId);
      }
    } else {
      setSelectedId("");
      setDetail(null);
    }
  }, [papers, selectedId, field]);

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    setLoading(true);
    setActiveQIndex(0);
    setOmrQNum(1);
    api
      .getPaperDetail(selectedId, field, includeOut)
      .then((res) => {
        if (!active) return;
        setDetail(res);
        const savedKey = `gate_omr_${field}_${selectedId}`;
        let persisted = {};
        try {
          persisted = JSON.parse(localStorage.getItem(savedKey) || "{}");
        } catch {
          persisted = {};
        }
        const seeded = {};
        for (let n = 1; n <= 65; n++) {
          const parsedMatch = (res.questions || []).find((q) => q.qNum === n);
          const defaultMarks = n <= 5 ? 1 : n <= 10 ? 2 : n <= 35 ? 1 : 2;
          seeded[n] = {
            qNum: n,
            qType: parsedMatch?.qType || persisted[n]?.qType || "MCQ",
            marks: parsedMatch?.marks || persisted[n]?.marks || defaultMarks,
            userAns: persisted[n]?.userAns ?? "",
            keyAns: parsedMatch?.answer || persisted[n]?.keyAns || "",
          };
        }
        setOmrEntries(seeded);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedId, field, includeOut]);

  useEffect(() => {
    if (!selectedId || Object.keys(omrEntries).length === 0) return;
    try {
      localStorage.setItem(`gate_omr_${field}_${selectedId}`, JSON.stringify(omrEntries));
    } catch {
      // ignore storage quota
    }
  }, [omrEntries, field, selectedId]);

  const matchedParsedQ = useMemo(
    () => (detail?.questions || []).find((q) => q.qNum === omrQNum) || null,
    [detail, omrQNum]
  );

  const activeOmr = omrEntries[omrQNum] || {
    qNum: omrQNum,
    qType: matchedParsedQ?.qType || "MCQ",
    marks: matchedParsedQ?.marks || (omrQNum <= 5 ? 1 : omrQNum <= 10 ? 2 : omrQNum <= 35 ? 1 : 2),
    userAns: "",
    keyAns: matchedParsedQ?.answer || "",
  };

  // Auto-load step-by-step solution breakdown when question or response changes
  useEffect(() => {
    if (!showSolutionDrawer || !selectedId) return;
    let active = true;
    api
      .solveAssist({
        qid: matchedParsedQ?.qid,
        userResponse: activeOmr.userAns,
        stem: matchedParsedQ?.stem || `Question ${omrQNum} from ${selectedId}`,
        options: matchedParsedQ?.options || {},
        syllabusCode: matchedParsedQ?.syllabusCode,
        syllabusTitle: matchedParsedQ?.syllabusTitle,
        qType: activeOmr.qType,
        marks: activeOmr.marks,
        answer: activeOmr.keyAns || matchedParsedQ?.answer,
      })
      .then((res) => {
        if (active) setOmrSolutionDetail(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [omrQNum, selectedId, showSolutionDrawer, matchedParsedQ, activeOmr.userAns, activeOmr.keyAns, activeOmr.qType, activeOmr.marks]);

  const omrStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    let keyedCount = 0;
    let score = 0;
    let maxKeyedMarks = 0;
    const statusMap = {};

    for (let n = 1; n <= 65; n++) {
      const entry = omrEntries[n] || { qType: "MCQ", marks: n <= 5 ? 1 : n <= 10 ? 2 : n <= 35 ? 1 : 2 };
      const res = evaluateSingleOMR(entry);
      statusMap[n] = res.status;
      if (res.status !== "blank") attempted += 1;
      if (entry.keyAns && String(entry.keyAns).trim() !== "") {
        keyedCount += 1;
        maxKeyedMarks += entry.marks || 1;
      }
      if (res.status === "correct") {
        correct += 1;
        score += res.delta;
      } else if (res.status === "wrong") {
        wrong += 1;
        score += res.delta;
      }
    }
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    return {
      attempted,
      correct,
      wrong,
      keyedCount,
      score: Number(score.toFixed(2)),
      maxKeyedMarks,
      accuracy,
      statusMap,
    };
  }, [omrEntries]);

  const updateActiveOmr = (patch) => {
    setOmrEntries((prev) => ({
      ...prev,
      [omrQNum]: { ...activeOmr, ...patch },
    }));
  };

  const toggleOmrMsq = (opt) => {
    const arr = Array.isArray(activeOmr.userAns)
      ? activeOmr.userAns
      : activeOmr.userAns
      ? String(activeOmr.userAns).split(/[;,]/).filter(Boolean)
      : [];
    const next = arr.includes(opt) ? arr.filter((x) => x !== opt) : [...arr, opt];
    updateActiveOmr({ userAns: next });
  };

  const filteredQuestions = (detail?.questions || []).filter((q) => {
    if (qTypeFilter !== "ALL" && q.qType !== qTypeFilter) return false;
    if (diffFilter !== "ALL" && q.difficulty !== diffFilter) return false;
    if (!search.trim()) return true;
    const s = search.toLowerCase();
    return (
      q.stem.toLowerCase().includes(s) ||
      (q.syllabusTitle || "").toLowerCase().includes(s) ||
      (q.syllabusCode || "").toLowerCase().includes(s)
    );
  });

  const activeQ = filteredQuestions[activeQIndex] || filteredQuestions[0] || null;
  const isAnswerOpen = activeQ ? Boolean(showAnswerMap[activeQ.qid]) : false;
  const activeSolveResult = activeQ ? solveResults[activeQ.qid] : null;
  const activeUserResp = activeQ ? userResponses[activeQ.qid] : undefined;

  const handleShowAnswerToggle = async () => {
    if (!activeQ) return;
    const nextOpen = !showAnswerMap[activeQ.qid];
    setShowAnswerMap((m) => ({ ...m, [activeQ.qid]: nextOpen }));
    if (nextOpen) {
      setSolvingBusy(true);
      try {
        const res = await api.solveAssist({
          qid: activeQ.qid,
          userResponse: activeUserResp,
          stem: activeQ.stem,
          options: activeQ.options,
          syllabusCode: activeQ.syllabusCode,
          syllabusTitle: activeQ.syllabusTitle,
          qType: activeQ.qType,
          marks: activeQ.marks,
          answer: activeQ.answer,
        });
        setSolveResults((prev) => ({ ...prev, [activeQ.qid]: res }));
      } catch {
        // ignore
      } finally {
        setSolvingBusy(false);
      }
    }
  };

  const toggleMsq = (qid, k) => {
    const prev = Array.isArray(userResponses[qid]) ? userResponses[qid] : [];
    const next = prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k];
    setUserResponses((r) => ({ ...r, [qid]: next }));
  };

  const gaQs = filteredQuestions.filter((q) => q.section === "GA" || q.sectionGroup === "GA");
  const coreQs = filteredQuestions.filter((q) => q.section !== "GA" && q.sectionGroup !== "GA");

  const pdfUrl = uploadedPdfUrl
    ? `${uploadedPdfUrl}#view=FitH`
    : selectedId
    ? `/api/papers/${encodeURIComponent(selectedId)}/pdf?field=${encodeURIComponent(field)}#view=FitH`
    : "";

  const matchedOpts =
    matchedParsedQ?.options instanceof Map
      ? Object.fromEntries(matchedParsedQ.options.entries())
      : matchedParsedQ?.options || {};

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Compact Header & Mode Bar */}
      <div className="glass-card prism-edge no-print" style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span className="prism-tag blue">{field} — {fieldName}</span>
            <h2 style={{ margin: 0, fontSize: 18 }}>
              Papers Archive ({papers?.length || 0} PDFs)
            </h2>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <div className="prism-nav-pills">
              <button
                className={`prism-pill ${viewMode === "pdf-omr" ? "active" : ""}`}
                onClick={() => setViewMode("pdf-omr")}
              >
                <FileSpreadsheet size={13} /> Full PDF + Confirm &amp; Solve
              </button>
              <button
                className={`prism-pill ${viewMode === "sheet" ? "active" : ""}`}
                onClick={() => setViewMode("sheet")}
              >
                <FileText size={13} /> Parsed Sheet
              </button>
              <button
                className={`prism-pill ${viewMode === "raw" ? "active" : ""}`}
                onClick={() => setViewMode("raw")}
              >
                <FileCode2 size={13} /> .TXT
              </button>
            </div>

            <button
              className="btn-prism-glass btn-prism-sm"
              onClick={() => setShowMcqUpload((s) => !s)}
            >
              <Upload size={13} /> Upload MCQ / PDF
            </button>

            <button
              className="btn-prism-primary"
              style={{ padding: "7px 14px", fontSize: 12.5 }}
              disabled={loadingExam || !selectedId}
              onClick={() => onStartExam({ field, mode: "past-paper", paperId: selectedId })}
            >
              <MonitorPlay size={14} /> CBT Exam
            </button>
          </div>
        </div>

        {uploadMsg && (
          <div style={{ marginTop: 8, fontSize: 12, color: "#10b981", fontWeight: 600 }}>
            {uploadMsg}
          </div>
        )}

        {showMcqUpload && (
          <div className="glass-subcard prism-page-enter" style={{ marginTop: 10, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <strong style={{ fontSize: 13 }}>Upload MCQ Set (.json / .txt) or Local .PDF</strong>
              <label className="btn-prism-glass btn-prism-sm" style={{ cursor: "pointer" }}>
                <Upload size={13} /> Choose File
                <input type="file" accept=".json,.txt,.pdf" style={{ display: "none" }} onChange={handleMcqFileChange} />
              </label>
            </div>
            <textarea
              className="prism-input"
              rows={4}
              value={mcqTextInput}
              onChange={(e) => setMcqTextInput(e.target.value)}
              placeholder={"Or paste MCQs here:\nQ.1 What is the time complexity of binary search?\n(A) O(1) (B) O(log n) (C) O(n) (D) O(n log n)\nAns: B"}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button className="btn-prism-glass btn-prism-sm" onClick={() => setShowMcqUpload(false)}>Cancel</button>
              <button
                className="btn-prism-primary"
                style={{ padding: "6px 14px", fontSize: 12 }}
                onClick={() => applyCustomMcqs(parseUploadedMcqText(mcqTextInput), "Pasted MCQ Set")}
              >
                Load Pasted MCQs
              </button>
            </div>
          </div>
        )}

        {/* Paper Selector Chips */}
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 10, maxHeight: 74, overflowY: "auto" }}>
          {(papers || []).map((p) => (
            <button
              key={p.paperId}
              className={`prism-pill ${selectedId === p.paperId ? "active" : ""}`}
              style={{
                padding: "4px 10px",
                fontSize: 11.5,
                border: "1px solid var(--glass-border)",
                background:
                  selectedId === p.paperId
                    ? "linear-gradient(135deg, #0071e3, #4f46e5)"
                    : "var(--glass-surface-subtle)",
              }}
              onClick={() => setSelectedId(p.paperId)}
            >
              {p.paperId.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      {/* MODE 1 (DEFAULT): LEFT ORIGINAL FULL-HEIGHT PDF + RIGHT QUESTION CONFIRM + FULL SOLUTION + 4-MCQ CONFIRM DATA */}
      {viewMode === "pdf-omr" && (
        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "stretch",
            width: "100%",
            height: "calc(100vh - 205px)",
            minHeight: 560,
          }}
        >
          {/* Left Side: Unmodified Original PDF at Maximum Screen Size */}
          <div
            className="glass-card"
            style={{
              flex: 1.5,
              minWidth: 0,
              height: "100%",
              overflow: "hidden",
              padding: 6,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {selectedId ? (
              <iframe
                key={`${field}_${selectedId}`}
                src={pdfUrl}
                title={`${selectedId} Original PDF`}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: 16,
                  background: "#ffffff",
                }}
              />
            ) : (
              <div style={{ margin: "auto", textAlign: "center", padding: 24, maxWidth: 400 }} className="prism-muted">
                <Upload size={34} style={{ opacity: 0.6, marginBottom: 10 }} />
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                  No PDF Selected or Bundled
                </div>
                <p style={{ fontSize: 12.5, marginBottom: 14 }}>
                  Upload your own MCQ file (.json / .txt) or local .pdf to solve right here, or switch to Parsed Sheet.
                </p>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="btn-prism-primary" style={{ padding: "7px 14px", fontSize: 12.5 }} onClick={() => setShowMcqUpload(true)}>
                    <Upload size={13} /> Upload MCQ / PDF
                  </button>
                  <button className="btn-prism-glass btn-prism-sm" onClick={() => setViewMode("sheet")}>
                    <FileText size={13} /> Open Parsed Sheet
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Question Confirmation + Step-by-Step Solution Below + 4-MCQ Confirm Data + Scoreboard */}
          <div
            className="glass-card prism-edge"
            style={{
              width: 450,
              maxWidth: "46%",
              minWidth: 340,
              height: "100%",
              overflowY: "auto",
              padding: 15,
              display: "flex",
              flexDirection: "column",
              gap: 11,
            }}
          >
            {/* Scoreboard */}
            <div className="glass-subcard" style={{ padding: 11 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <strong style={{ fontSize: 13 }}>Live GATE Scorer &amp; Answer Confirm</strong>
                <button
                  className="btn-prism-glass btn-prism-sm"
                  style={{ padding: "3px 8px", fontSize: 11 }}
                  onClick={() => {
                    const cleared = {};
                    for (let n = 1; n <= 65; n++) cleared[n] = { ...omrEntries[n], userAns: "" };
                    setOmrEntries(cleared);
                  }}
                >
                  <RotateCcw size={11} /> Reset
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, textAlign: "center" }}>
                <div>
                  <div style={{ fontSize: 10.5 }} className="prism-muted">Tried</div>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{omrStats.attempted}/65</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5 }} className="prism-muted">Correct</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#10b981" }}>{omrStats.correct}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5 }} className="prism-muted">Wrong</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#ef4444" }}>{omrStats.wrong}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5 }} className="prism-muted">Score</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0071e3" }}>{omrStats.score}</div>
                </div>
              </div>
              <div style={{ fontSize: 11, marginTop: 5, display: "flex", justifyContent: "space-between" }} className="prism-muted">
                <span>Accuracy: <strong>{omrStats.accuracy}%</strong></span>
                <span>Official Keys Loaded: <strong>{omrStats.keyedCount}/65</strong> (Max {omrStats.maxKeyedMarks}m)</span>
              </div>
            </div>

            {/* 1. RIGHT-SIDE QUESTION CONFIRMATION BOX (Matches Left PDF) */}
            <div className="glass-subcard" style={{ padding: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                  <span className="prism-tag blue">Q.{omrQNum} ({omrQNum <= 10 ? "GA" : field})</span>
                  <span className="prism-tag purple">{activeOmr.qType} • {activeOmr.marks}m</span>
                  {matchedParsedQ?.syllabusCode && (
                    <span className="prism-tag">{matchedParsedQ.syllabusCode}</span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  <button
                    className="btn-prism-glass btn-prism-sm"
                    disabled={omrQNum <= 1}
                    onClick={() => setOmrQNum((n) => Math.max(1, n - 1))}
                  >
                    <ChevronLeft size={13} />
                  </button>
                  <button
                    className="btn-prism-glass btn-prism-sm"
                    disabled={omrQNum >= 65}
                    onClick={() => setOmrQNum((n) => Math.min(65, n + 1))}
                  >
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4, display: "flex", alignItems: "center", gap: 5 }} className="prism-muted">
                <ShieldCheck size={12} color="#10b981" />
                Confirm Question Taken from Left PDF:
              </div>
              <div
                style={{
                  fontSize: 13,
                  lineHeight: 1.5,
                  whiteSpace: "pre-wrap",
                  maxHeight: 145,
                  overflowY: "auto",
                  padding: "8px 10px",
                  borderRadius: 10,
                  background: "var(--glass-surface)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                {matchedParsedQ?.stem
                  ? matchedParsedQ.stem
                  : `Question ${omrQNum} (Scanned/diagram PDF — verify stem on the left PDF and enter your answer & key below).`}
              </div>
            </div>

            {/* 2. PROPER STEP-BY-STEP SOLUTION & VERIFIED ANSWER DIRECTLY BELOW QUESTION */}
            <div className="glass-subcard" style={{ padding: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <strong style={{ fontSize: 12.5, display: "flex", alignItems: "center", gap: 6 }}>
                  <Sparkles size={14} color="#0071e3" />
                  How It Is Solved &amp; Verified Answer
                </strong>
                <button
                  type="button"
                  className="prism-pill"
                  style={{ padding: "2px 8px", fontSize: 11 }}
                  onClick={() => setShowSolutionDrawer((v) => !v)}
                >
                  {showSolutionDrawer ? <EyeOff size={11} /> : <Eye size={11} />}
                  {showSolutionDrawer ? "Hide" : "Show"}
                </button>
              </div>

              {showSolutionDrawer && (
                <div style={{ display: "flex", flexDirection: "column", gap: 7, fontSize: 12.5 }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    {activeOmr.keyAns ? (
                      <span className="prism-tag green">
                        <ShieldCheck size={12} /> Verified Answer Key: {activeOmr.keyAns}
                      </span>
                    ) : (
                      <span className="prism-tag amber">No Embedded Key — Enter Manually Below</span>
                    )}
                    {matchedParsedQ?.keySource && (
                      <span className="prism-tag">{matchedParsedQ.keySource}</span>
                    )}
                  </div>

                  {(omrSolutionDetail?.solutionSteps || []).map((st, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "6px 9px",
                        borderRadius: 8,
                        background: "var(--glass-surface)",
                        border: "1px solid var(--glass-border)",
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 11.5, color: "var(--prism-accent)" }}>
                        {st.step}
                      </div>
                      <div style={{ fontSize: 12, marginTop: 2, lineHeight: 1.45 }}>{st.detail}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. INTERACTIVE 4-MCQ CONFIRM DATA PANEL BELOW SOLUTION */}
            <div className="glass-subcard" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 12.5 }}>
                  Confirm Data ({activeOmr.qType === "NAT" ? "NAT Numeric Input" : "4 MCQ Options A–D"}):
                </strong>
                <div style={{ display: "flex", gap: 4 }}>
                  <select
                    className="prism-select"
                    style={{ width: "auto", padding: "3px 6px", fontSize: 11 }}
                    value={activeOmr.qType}
                    onChange={(e) => updateActiveOmr({ qType: e.target.value, userAns: "" })}
                  >
                    <option value="MCQ">MCQ</option>
                    <option value="MSQ">MSQ</option>
                    <option value="NAT">NAT</option>
                  </select>
                  <select
                    className="prism-select"
                    style={{ width: "auto", padding: "3px 6px", fontSize: 11 }}
                    value={activeOmr.marks}
                    onChange={(e) => updateActiveOmr({ marks: Number(e.target.value) })}
                  >
                    <option value={1}>1m</option>
                    <option value={2}>2m</option>
                  </select>
                </div>
              </div>

              {activeOmr.qType === "NAT" ? (
                <input
                  className="prism-input"
                  style={{ padding: "8px 10px", fontSize: 13 }}
                  value={activeOmr.userAns || ""}
                  onChange={(e) => updateActiveOmr({ userAns: e.target.value })}
                  placeholder="Enter numeric value to confirm..."
                />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {["A", "B", "C", "D"].map((opt) => {
                    const arr = Array.isArray(activeOmr.userAns)
                      ? activeOmr.userAns
                      : String(activeOmr.userAns || "").split(/[;,]/).filter(Boolean);
                    const isSel =
                      activeOmr.qType === "MSQ"
                        ? arr.includes(opt)
                        : String(activeOmr.userAns || "").toUpperCase() === opt;
                    const keyUpper = String(activeOmr.keyAns || "").toUpperCase();
                    const isOfficialCorrect =
                      keyUpper &&
                      (activeOmr.qType === "MSQ"
                        ? keyUpper.split(/[;,]/).includes(opt)
                        : keyUpper === opt);

                    let borderCol = isSel ? "#0071e3" : "var(--glass-border)";
                    let bgCol = isSel ? "rgba(0, 113, 227, 0.16)" : "var(--glass-surface)";
                    if (showSolutionDrawer && isSel && keyUpper) {
                      borderCol = isOfficialCorrect ? "#10b981" : "#ef4444";
                      bgCol = isOfficialCorrect ? "rgba(16, 185, 129, 0.18)" : "rgba(239, 68, 68, 0.18)";
                    } else if (showSolutionDrawer && isOfficialCorrect && activeOmr.userAns) {
                      borderCol = "#10b981";
                      bgCol = "rgba(16, 185, 129, 0.12)";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          activeOmr.qType === "MSQ"
                            ? toggleOmrMsq(opt)
                            : updateActiveOmr({ userAns: isSel ? "" : opt })
                        }
                        style={{
                          textAlign: "left",
                          padding: "8px 10px",
                          borderRadius: 10,
                          border: `1.5px solid ${borderCol}`,
                          background: bgCol,
                          color: "var(--prism-ink)",
                          cursor: "pointer",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                          fontSize: 12.5,
                        }}
                      >
                        <span>
                          <strong>({opt})</strong>{" "}
                          {matchedOpts[opt] ? matchedOpts[opt] : `Option ${opt}`}
                        </span>
                        {showSolutionDrawer && isOfficialCorrect && activeOmr.userAns && (
                          <CheckCircle2 size={15} color="#10b981" />
                        )}
                        {showSolutionDrawer && isSel && keyUpper && !isOfficialCorrect && (
                          <XCircle size={15} color="#ef4444" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Manual Key Override Input */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <span style={{ fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }} className="prism-muted">
                  Official / Manual Key:
                </span>
                <input
                  className="prism-input"
                  style={{ padding: "5px 8px", fontSize: 12 }}
                  value={activeOmr.keyAns || ""}
                  onChange={(e) => updateActiveOmr({ keyAns: e.target.value })}
                  placeholder="A/B/C/D or number..."
                />
              </div>

              {(() => {
                const ev = evaluateSingleOMR(activeOmr);
                if (ev.status === "correct") {
                  return (
                    <span className="prism-tag green">
                      <CheckCircle2 size={13} /> Q.{omrQNum} Confirmed Correct (+{ev.delta})
                    </span>
                  );
                }
                if (ev.status === "wrong") {
                  return (
                    <span className="prism-tag red">
                      <XCircle size={13} /> Q.{omrQNum} Incorrect ({Number(ev.delta.toFixed(2))})
                    </span>
                  );
                }
                return null;
              })()}

              <button
                className="btn-prism-primary"
                style={{ justifyContent: "center", padding: "8px 12px", fontSize: 12.5 }}
                onClick={() => setOmrQNum((n) => (n < 65 ? n + 1 : 1))}
              >
                Confirm &amp; Next Question ({omrQNum < 65 ? `Q.${omrQNum + 1}` : "Q.1"})
              </button>
            </div>

            {/* 65-Question Palette */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 5 }} className="prism-muted">
                Jump to Question (1–65):
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 4 }}>
                {Array.from({ length: 65 }, (_, i) => i + 1).map((n) => {
                  const st = omrStats.statusMap[n];
                  let bg = "var(--glass-surface-subtle)";
                  let col = "var(--prism-ink)";
                  if (st === "correct") {
                    bg = "rgba(16, 185, 129, 0.28)";
                    col = "#10b981";
                  } else if (st === "wrong") {
                    bg = "rgba(239, 68, 68, 0.25)";
                    col = "#ef4444";
                  } else if (st === "unkeyed") {
                    bg = "rgba(0, 113, 227, 0.22)";
                    col = "#0071e3";
                  }
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setOmrQNum(n)}
                      style={{
                        padding: "4px 0",
                        fontSize: 11,
                        fontWeight: 700,
                        borderRadius: 6,
                        border: n === omrQNum ? "2px solid var(--prism-accent)" : "1px solid var(--glass-border)",
                        background: bg,
                        color: col,
                        cursor: "pointer",
                      }}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: PARSED PAPER SHEET + INTERACTIVE SOLVER */}
      {viewMode === "sheet" && (
        <>
          <div className="glass-card no-print" style={{ padding: 14, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative", minWidth: 200, flex: "1 1 210px", maxWidth: 300 }}>
              <Search size={14} style={{ position: "absolute", left: 12, top: 12, opacity: 0.6 }} />
              <input
                className="prism-input"
                style={{ paddingLeft: 32 }}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveQIndex(0);
                }}
                placeholder="Search stem or syllabus topic..."
              />
            </div>
            <select className="prism-select" style={{ width: "auto" }} value={qTypeFilter} onChange={(e) => setQTypeFilter(e.target.value)}>
              <option value="ALL">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="MSQ">MSQ</option>
              <option value="NAT">NAT</option>
            </select>
            <select className="prism-select" style={{ width: "auto" }} value={diffFilter} onChange={(e) => setDiffFilter(e.target.value)}>
              <option value="ALL">All Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, cursor: "pointer" }}>
              <input type="checkbox" checked={includeOut} onChange={(e) => setIncludeOut(e.target.checked)} />
              Show Out-of-Syllabus
            </label>
            <button className="btn-prism-glass btn-prism-sm" onClick={() => window.print()}>
              <Printer size={14} /> Print
            </button>
          </div>

          {loading ? (
            <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>Loading {selectedId}...</div>
          ) : (
            <div className={`paper-split-layout ${isAnswerOpen ? "answer-open" : ""}`}>
              <div className="paper-left-pane">
                <div
                  className="paper-sheet-container"
                  style={{
                    padding: "26px 30px",
                    maxWidth: "100%",
                    fontSize: contentSettings?.paperFontSize || 15,
                  }}
                >
                  <div className="paper-sheet-header">
                    <h2>GATE {detail?.paper?.year} — {fieldName} ({field})</h2>
                    <div className="paper-sheet-meta">
                      <span>Paper: {selectedId}</span>
                      <span>Extraction: {detail?.paper?.extractionMethod}</span>
                      <span>Questions: {filteredQuestions.length}</span>
                    </div>
                  </div>
                  {gaQs.length > 0 && (
                    <>
                      <div className="paper-section-banner">Section A: General Aptitude (GA)</div>
                      {gaQs.map((q) => {
                        const globalIdx = filteredQuestions.findIndex((x) => x.qid === q.qid);
                        return (
                          <PaperQuestionRow
                            key={q.qid}
                            q={q}
                            isActive={activeQ?.qid === q.qid}
                            onSelect={() => setActiveQIndex(globalIdx)}
                            bookmarked={bookmarkSet.has(q.qid)}
                            onToggleBookmark={onToggleBookmark}
                            showConfidence={contentSettings?.showConfidenceBadges !== false}
                          />
                        );
                      })}
                    </>
                  )}
                  {coreQs.length > 0 && (
                    <>
                      <div className="paper-section-banner">Section B: {fieldName} ({field})</div>
                      {coreQs.map((q) => {
                        const globalIdx = filteredQuestions.findIndex((x) => x.qid === q.qid);
                        return (
                          <PaperQuestionRow
                            key={q.qid}
                            q={q}
                            isActive={activeQ?.qid === q.qid}
                            onSelect={() => setActiveQIndex(globalIdx)}
                            bookmarked={bookmarkSet.has(q.qid)}
                            onToggleBookmark={onToggleBookmark}
                            showConfidence={contentSettings?.showConfidenceBadges !== false}
                          />
                        );
                      })}
                    </>
                  )}
                </div>
              </div>

              <div className="solver-pane glass-card prism-edge" style={{ padding: 20 }}>
                {!activeQ ? (
                  <div style={{ padding: 20, textAlign: "center" }} className="prism-muted">
                    No parsed text questions available. Use Original PDF + Confirm &amp; Solve view.
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <span className="prism-tag blue">Q.{activeQ.qNum} ({activeQIndex + 1}/{filteredQuestions.length})</span>
                      <div style={{ display: "flex", gap: 5 }}>
                        <button className="btn-prism-glass btn-prism-sm" disabled={activeQIndex <= 0} onClick={() => setActiveQIndex((i) => i - 1)}>
                          <ChevronLeft size={14} /> Prev
                        </button>
                        <button className="btn-prism-glass btn-prism-sm" disabled={activeQIndex >= filteredQuestions.length - 1} onClick={() => setActiveQIndex((i) => i + 1)}>
                          Next <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: 13.5, whiteSpace: "pre-wrap", maxHeight: 160, overflowY: "auto" }}>{activeQ.stem}</div>
                    {activeQ.options && Object.keys(activeQ.options).length > 0 ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {["A", "B", "C", "D"].map((k) =>
                          activeQ.options[k] ? (
                            <label key={k} className="glass-subcard" style={{ padding: "8px 10px", display: "flex", gap: 8, cursor: "pointer" }}>
                              <input
                                type={activeQ.qType === "MSQ" ? "checkbox" : "radio"}
                                name={`s_${activeQ.qid}`}
                                checked={
                                  activeQ.qType === "MSQ"
                                    ? Array.isArray(activeUserResp) && activeUserResp.includes(k)
                                    : activeUserResp === k
                                }
                                onChange={() =>
                                  activeQ.qType === "MSQ"
                                    ? toggleMsq(activeQ.qid, k)
                                    : setUserResponses((r) => ({ ...r, [activeQ.qid]: k }))
                                }
                              />
                              <span style={{ fontSize: 13 }}><strong>({k})</strong> {activeQ.options[k]}</span>
                            </label>
                          ) : null
                        )}
                      </div>
                    ) : (
                      <input
                        className="prism-input"
                        value={activeUserResp || ""}
                        onChange={(e) => setUserResponses((r) => ({ ...r, [activeQ.qid]: e.target.value }))}
                        placeholder="Enter NAT value..."
                      />
                    )}
                    <textarea
                      className="prism-textarea"
                      rows={2}
                      value={scratchNotes[activeQ.qid] || ""}
                      onChange={(e) => setScratchNotes((s) => ({ ...s, [activeQ.qid]: e.target.value }))}
                      placeholder="Rough work..."
                    />
                    <button className="btn-prism-primary" style={{ justifyContent: "center" }} disabled={solvingBusy} onClick={handleShowAnswerToggle}>
                      <PenTool size={14} /> {isAnswerOpen ? "Hide Answer" : "Show Answer & Details"}
                    </button>
                    <div className={`answer-slide-drawer ${isAnswerOpen ? "open" : ""}`}>
                      {activeSolveResult && (
                        <div className="glass-subcard" style={{ padding: 12, fontSize: 13 }}>
                          {activeSolveResult.officialAnswer && (
                            <div style={{ marginBottom: 6 }}><strong>Key:</strong> {activeSolveResult.officialAnswer}</div>
                          )}
                          <div style={{ whiteSpace: "pre-wrap" }}>{activeSolveResult.explanation}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* MODE 3: RAW EXTRACTED .TXT */}
      {viewMode === "raw" && (
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <strong>Extracted Plain Text: data/extracted_fields/{field}/{selectedId}.txt</strong>
            <span className="prism-tag">
              Method: {detail?.paper?.extractionMethod} • {detail?.paper?.textChars?.toLocaleString()} chars
            </span>
          </div>
          <pre className="paper-raw-text">{detail?.rawText || "No extracted text available."}</pre>
        </div>
      )}
    </div>
  );
}

function PaperQuestionRow({ q, isActive, onSelect, bookmarked, onToggleBookmark, showConfidence = true }) {
  const opts = q.options || {};
  return (
    <div className={`paper-question-block ${isActive ? "active-q" : ""}`} style={{ cursor: "pointer" }} onClick={onSelect}>
      <div className="paper-q-header">
        <span className="paper-q-num">
          Q.{q.qNum} <span style={{ fontWeight: 500, fontSize: 12, opacity: 0.75 }}>({q.qType} • {q.marks}m)</span>
        </span>
        <div className="paper-q-badges">
          {q.answer && (
            <span className="paper-q-badge" style={{ background: "#dcfce7", color: "#166534", borderColor: "#86efac" }}>
              Key: {q.answer}
            </span>
          )}
          {showConfidence && (
            <span className="paper-q-badge syl">
              <Sparkles size={10} style={{ marginRight: 3, verticalAlign: "middle" }} />
              {q.syllabusCode} ({Math.round((q.mlConfidence || 0) * 100)}%)
            </span>
          )}
          <button
            className="paper-q-badge no-print"
            style={{ cursor: "pointer", background: bookmarked ? "#fef3c7" : undefined, color: bookmarked ? "#b45309" : undefined }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark && onToggleBookmark(q);
            }}
          >
            <Bookmark size={10} style={{ verticalAlign: "middle", marginRight: 2 }} />
            {bookmarked ? "Saved" : "Save"}
          </button>
        </div>
      </div>
      <div className="paper-q-stem">{q.stem}</div>
      {Object.keys(opts).length > 0 && (
        <div className="paper-options-grid">
          {["A", "B", "C", "D"].map((k) =>
            opts[k] ? (
              <div key={k} className="paper-option-item">
                <span className="paper-option-label">({k})</span>
                <span>{opts[k]}</span>
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
