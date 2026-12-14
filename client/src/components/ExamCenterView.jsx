import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownCircle,
  Calculator,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  Maximize2,
  Minimize2,
  User,
} from "lucide-react";
import { api } from "../api";
import GateCalculator from "./GateCalculator";
import "../styles/examCenter.css";
import "../styles/paperSheet.css";

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function ExamCenterView({ initialAttempt, onExitToStudio }) {
  const [attempt, setAttempt] = useState(initialAttempt);
  const questions = attempt.questionsSnapshot || [];
  const [activeSection, setActiveSection] = useState(
    questions.some((q) => q.section === "GA") ? "GA" : questions[0]?.section || "CORE"
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState(attempt.responses || {});
  const [paletteStates, setPaletteStates] = useState(attempt.paletteStates || {});
  const [timeLeft, setTimeLeft] = useState(attempt.timeLeftSeconds ?? 180 * 60);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showCalc, setShowCalc] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showPaperModal, setShowPaperModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsToast, setShowFsToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const canvasRef = useRef(null);

  const currentQ = questions[currentIdx];

  const hasValidResponse = (qid, respMap = responses) => {
    const val = respMap[qid];
    if (val === undefined || val === null) return false;
    if (Array.isArray(val)) return val.length > 0;
    return String(val).trim() !== "";
  };

  // Countdown Timer (only while in_progress)
  useEffect(() => {
    if (attempt.status === "submitted") return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          handleFinalSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt.status]);

  // Periodic background save every 20s
  useEffect(() => {
    if (attempt.status === "submitted") return;
    const saver = setInterval(() => {
      api
        .saveExam(attempt.attemptId, {
          responses,
          paletteStates,
          timeLeftSeconds: timeLeft,
        })
        .catch(() => {});
    }, 20000);
    return () => clearInterval(saver);
  }, [attempt.attemptId, attempt.status, responses, paletteStates, timeLeft]);

  const sectionQuestions = useMemo(
    () =>
      questions
        .map((q, globalIdx) => ({ ...q, globalIdx }))
        .filter((q) => q.section === activeSection),
    [questions, activeSection]
  );

  const gaCount = useMemo(() => questions.filter((q) => q.section === "GA").length, [questions]);
  const coreSectionKey = useMemo(
    () => questions.find((q) => q.section !== "GA")?.section || "CORE",
    [questions]
  );
  const csCount = useMemo(() => questions.filter((q) => q.section !== "GA").length, [questions]);

  const counts = useMemo(() => {
    const list = sectionQuestions.length ? sectionQuestions : questions;
    const c = {
      answered: 0,
      not_answered: 0,
      not_visited: 0,
      marked: 0,
      answered_marked: 0,
    };
    for (const q of list) {
      const st = paletteStates[q.qid] || "not_visited";
      if (c[st] !== undefined) c[st] += 1;
    }
    return c;
  }, [sectionQuestions, questions, paletteStates]);

  const allCounts = useMemo(() => {
    const c = { answered: 0, not_answered: 0, not_visited: 0, marked: 0, answered_marked: 0 };
    for (const q of questions) {
      const st = paletteStates[q.qid] || "not_visited";
      if (c[st] !== undefined) c[st] += 1;
    }
    return c;
  }, [questions, paletteStates]);

  const navigateToIndex = (targetIdx) => {
    if (targetIdx < 0 || targetIdx >= questions.length) return;
    const targetQ = questions[targetIdx];
    setPaletteStates((prev) => {
      const next = { ...prev };
      if (!next[targetQ.qid] || next[targetQ.qid] === "not_visited") {
        next[targetQ.qid] = "not_answered";
      }
      return next;
    });
    setActiveSection(targetQ.section);
    setCurrentIdx(targetIdx);
    if (canvasRef.current) canvasRef.current.scrollTop = 0;
  };

  const switchSection = (sec) => {
    setActiveSection(sec);
    const first = questions.findIndex((q) => q.section === sec);
    if (first !== -1) {
      navigateToIndex(first);
    }
  };

  const setQuestionResponse = (qid, value) => {
    setResponses((prev) => ({ ...prev, [qid]: value }));
  };

  const toggleMsqOption = (qid, optKey) => {
    const prevArr = Array.isArray(responses[qid]) ? responses[qid] : [];
    const exists = prevArr.includes(optKey);
    const nextArr = exists ? prevArr.filter((k) => k !== optKey) : [...prevArr, optKey];
    setQuestionResponse(qid, nextArr);
  };

  const handleSaveAndNext = () => {
    if (!currentQ) return;
    const answered = hasValidResponse(currentQ.qid);
    const nextState = answered ? "answered" : "not_answered";
    const updatedPalette = { ...paletteStates, [currentQ.qid]: nextState };
    setPaletteStates(updatedPalette);
    api.saveExam(attempt.attemptId, {
      responses,
      paletteStates: updatedPalette,
      timeLeftSeconds: timeLeft,
    }).catch(() => {});

    if (currentIdx + 1 < questions.length) {
      const nextQ = questions[currentIdx + 1];
      setPaletteStates((prev) => ({
        ...prev,
        [currentQ.qid]: nextState,
        [nextQ.qid]:
          !prev[nextQ.qid] || prev[nextQ.qid] === "not_visited"
            ? "not_answered"
            : prev[nextQ.qid],
      }));
      setActiveSection(nextQ.section);
      setCurrentIdx(currentIdx + 1);
      if (canvasRef.current) canvasRef.current.scrollTop = 0;
    }
  };

  const handleMarkForReviewAndNext = () => {
    if (!currentQ) return;
    const answered = hasValidResponse(currentQ.qid);
    const nextState = answered ? "answered_marked" : "marked";
    const updatedPalette = { ...paletteStates, [currentQ.qid]: nextState };
    setPaletteStates(updatedPalette);

    if (currentIdx + 1 < questions.length) {
      const nextQ = questions[currentIdx + 1];
      setPaletteStates((prev) => ({
        ...prev,
        [currentQ.qid]: nextState,
        [nextQ.qid]:
          !prev[nextQ.qid] || prev[nextQ.qid] === "not_visited"
            ? "not_answered"
            : prev[nextQ.qid],
      }));
      setActiveSection(nextQ.section);
      setCurrentIdx(currentIdx + 1);
      if (canvasRef.current) canvasRef.current.scrollTop = 0;
    }
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    const nextResp = { ...responses };
    delete nextResp[currentQ.qid];
    setResponses(nextResp);
    setPaletteStates((prev) => ({ ...prev, [currentQ.qid]: "not_answered" }));
  };

  const handleFinalSubmit = async (auto = false) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const { attempt: graded } = await api.submitExam(attempt.attemptId, {
        responses,
        paletteStates,
        timeLeftSeconds: auto ? 0 : timeLeft,
      });
      setAttempt(graded);
      setShowSubmitModal(false);
      if (isFullscreen) await toggleFullscreen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFullscreen = async (forceVal = null) => {
    const target = forceVal !== null ? forceVal : !isFullscreen;
    try {
      if (window.electronAPI?.setFullscreen) {
        const res = await window.electronAPI.setFullscreen(target);
        setIsFullscreen(res);
      } else if (target && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else if (!target && document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
      if (target) {
        setShowFsToast(true);
        setTimeout(() => setShowFsToast(false), 3500);
      }
    } catch {
      setIsFullscreen(target);
    }
  };

  // ==================== POST-EXAM SCORECARD & REVIEW ====================
  if (attempt.status === "submitted" && attempt.scoreSummary) {
    const sum = attempt.scoreSummary;
    const detailMap = new Map((sum.detailed || []).map((d) => [d.qid, d]));
    return (
      <div className="prism-shell" style={{ padding: "24px 20px 60px" }}>
        <div className="prism-container">
          <div className="glass-card prism-edge" style={{ padding: 28, marginBottom: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <span className="prism-tag blue">Official GATE 2027 CBT Result</span>
                <h1 style={{ margin: "10px 0 4px", fontSize: 26 }}>{attempt.title}</h1>
                <div style={{ color: "#475569", fontSize: 13.5 }}>
                  Attempt ID: <code>{attempt.attemptId}</code> • Candidate: <strong>{attempt.candidateName}</strong>
                </div>
              </div>
              <button className="btn-prism-primary" onClick={onExitToStudio}>
                Return to Home Studio
              </button>
            </div>

            <div className="prism-grid-4" style={{ marginTop: 20 }}>
              <div className="glass-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Raw Score (Keyed Qs)</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#0071e3" }}>
                  {sum.rawScore} <span style={{ fontSize: 15, color: "#64748b" }}>/ {sum.maxKeyedMarks}</span>
                </div>
                <div style={{ fontSize: 12, color: "#059669", fontWeight: 600 }}>{sum.percentage}% Accuracy</div>
              </div>
              <div className="glass-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Correct / Wrong / Skipped</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>
                  <span style={{ color: "#16a34a" }}>{sum.correctCount}</span>
                  {" / "}
                  <span style={{ color: "#dc2626" }}>{sum.wrongCount}</span>
                  {" / "}
                  <span style={{ color: "#64748b" }}>{sum.unattemptedCount}</span>
                </div>
                <div style={{ fontSize: 12, color: "#475569" }}>
                  {sum.unkeyedCount > 0 ? `${sum.unkeyedCount} archive Qs unkeyed` : "All questions keyed"}
                </div>
              </div>
              <div className="glass-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Projected AIR Band</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#4338ca", marginTop: 4 }}>
                  {sum.estimatedRankBand}
                </div>
              </div>
              <div className="glass-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Time Utilized</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>
                  {formatClock((attempt.durationSeconds || 10800) - (attempt.timeLeftSeconds || 0))}
                </div>
                <div style={{ fontSize: 12, color: "#475569" }}>of {Math.round((attempt.durationSeconds || 10800) / 60)} mins</div>
              </div>
            </div>

            <h3 style={{ margin: "24px 0 10px" }}>Syllabus Section-Wise Breakdown</h3>
            <div className="prism-table-wrap">
              <table className="prism-table">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th>Questions</th>
                    <th>Attempted</th>
                    <th>Correct</th>
                    <th>Wrong</th>
                    <th>Marks Earned</th>
                  </tr>
                </thead>
                <tbody>
                  {(sum.bySection || []).map((s) => (
                    <tr key={s.code}>
                      <td><strong>{s.code}</strong> — {s.title}</td>
                      <td>{s.total}</td>
                      <td>{s.attempted}</td>
                      <td style={{ color: "#15803d", fontWeight: 700 }}>{s.correct}</td>
                      <td style={{ color: "#dc2626", fontWeight: 700 }}>{s.wrong}</td>
                      <td><strong>{Number(s.marksEarned.toFixed(2))}</strong> / {s.maxMarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="paper-sheet-container">
            <div className="paper-sheet-header">
              <h2>Detailed Solution &amp; Response Sheet</h2>
              <div className="paper-sheet-meta">
                <span>GATE 2027 Syllabus-Strict Review</span>
                <span>Negative Marking: -1/3 (1m MCQ), -2/3 (2m MCQ), 0 (MSQ/NAT)</span>
              </div>
            </div>
            {questions.map((q) => {
              const det = detailMap.get(q.qid);
              const resp = attempt.responses?.[q.qid];
              const respDisplay = Array.isArray(resp) ? resp.join(", ") : resp ?? "Not Attempted";
              return (
                <div key={q.qid} className="paper-question-block">
                  <div className="paper-q-header">
                    <span className="paper-q-num">
                      Q.{q.displayNum} ({q.section} • {q.qType} • +{q.marks}/-{q.negativeMarks})
                    </span>
                    <div className="paper-q-badges">
                      <span className="paper-q-badge syl">{q.syllabusCode}: {q.syllabusTitle}</span>
                      {det && (
                        <span
                          className="paper-q-badge"
                          style={{
                            background:
                              det.status === "correct"
                                ? "#dcfce7"
                                : det.status === "wrong"
                                ? "#fee2e2"
                                : "#f1f5f9",
                            color:
                              det.status === "correct"
                                ? "#166534"
                                : det.status === "wrong"
                                ? "#991b1b"
                                : "#475569",
                          }}
                        >
                          {det.status.toUpperCase()} ({det.delta >= 0 ? `+${det.delta}` : det.delta})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="paper-q-stem">{q.stem}</div>
                  {q.options && Object.keys(q.options).length > 0 && (
                    <div className="paper-options-grid">
                      {["A", "B", "C", "D"].map(
                        (k) =>
                          q.options[k] && (
                            <div key={k} className="paper-option-item">
                              <span className="paper-option-label">({k})</span>
                              <span>{q.options[k]}</span>
                            </div>
                          )
                      )}
                    </div>
                  )}
                  <div className="paper-answer-box">
                    <strong>Your Response:</strong> {String(respDisplay)}
                    {q.answer && (
                      <>
                        {" "}
                        | <strong>Official Key:</strong> {q.answer}
                      </>
                    )}
                    {q.explanation && <div style={{ marginTop: 4 }}>{q.explanation}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==================== OFFICIAL GATE 2027 ORIGINAL CBT INTERFACE ====================
  return (
    <div className="cbt-root">
      {showFsToast && (
        <div className="cbt-fs-toast">
          To exit full screen, press and hold <span className="cbt-fs-kbd">Esc</span>
        </div>
      )}

      {/* 1. Institutional Top Banner (Matches Screenshots) */}
      <div className="cbt-top-banner">
        <div className="cbt-emblem">IITM</div>
        <div className="cbt-banner-text">
          <div className="cbt-banner-title">GRADUATE APTITUDE TEST IN ENGINEERING 2027</div>
          <div className="cbt-banner-sub">Organizing Institute : INDIAN INSTITUTE OF TECHNOLOGY MADRAS</div>
        </div>
        <div className="cbt-emblem">GATE</div>
      </div>

      {/* 2. Dark Charcoal Bar */}
      <div className="cbt-dark-bar">
        <span>{attempt.title}</span>
        <div className="cbt-dark-actions">
          <button className="cbt-dark-btn" onClick={() => setShowInstructions(true)}>
            <span className="cbt-icon-circle" style={{ background: "#2b77b5" }}>i</span>
            Instructions
          </button>
          <button className="cbt-dark-btn" onClick={() => setShowPaperModal(true)}>
            <span className="cbt-icon-circle" style={{ background: "#16a34a" }}>
              <FileText size={11} />
            </span>
            Question Paper
          </button>
          <button className="cbt-dark-btn" onClick={() => toggleFullscreen()}>
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
          <button className="cbt-dark-btn" onClick={onExitToStudio} style={{ color: "#fca5a5" }}>
            Exit Exam
          </button>
        </div>
      </div>

      {/* 3. Main CBT Workspace */}
      <div className="cbt-workspace">
        {/* Left Question Area */}
        <div className="cbt-left-pane">
          <button
            className="cbt-collapse-handle"
            onClick={() => setSidebarOpen((o) => !o)}
            title={sidebarOpen ? "Collapse Question Palette" : "Expand Question Palette"}
          >
            {sidebarOpen ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
          </button>

          {/* Sub-header with Active Paper Pill & Virtual Calculator */}
          <div className="cbt-sub-bar">
            <div className="cbt-paper-pill">
              {attempt.field || "CS"} — {attempt.fieldName || "Computer Science and Information Technology"}
              <span className="cbt-icon-circle" style={{ background: "#1e5685", width: 16, height: 16 }}>
                i
              </span>
            </div>
            <button
              className="cbt-calc-btn"
              onClick={() => setShowCalc((s) => !s)}
              title="Open Official GATE Scientific Calculator"
            >
              <Calculator size={18} />
            </button>
          </div>

          {/* Sections + Timer */}
          <div className="cbt-sections-meta">
            <span>Sections</span>
            <span className={`cbt-timer ${timeLeft < 300 ? "danger" : ""}`}>
              Time Left : {formatClock(timeLeft)}
            </span>
          </div>

          <div className="cbt-sections-tabs">
            {gaCount > 0 && (
              <button
                className={`cbt-sec-tab ${activeSection === "GA" ? "active" : ""}`}
                onClick={() => switchSection("GA")}
              >
                General Aptitude
                <Info size={13} />
              </button>
            )}
            {csCount > 0 && (
              <button
                className={`cbt-sec-tab ${activeSection !== "GA" ? "active" : ""}`}
                onClick={() => switchSection(coreSectionKey)}
              >
                {attempt.field || "CS"} {(attempt.fieldName || "Technical Core").slice(0, 22)}...
                <Info size={13} />
              </button>
            )}
          </div>

          {/* Question Type & Marks Bar */}
          {currentQ && (
            <>
              <div className="cbt-qtype-bar">
                <span>Question Type: {currentQ.qType}</span>
                <span className="cbt-marks-info">
                  Marks for correct answer:{" "}
                  <span className="cbt-marks-pos">{currentQ.marks}</span>
                  {" | "}Negative Marks:{" "}
                  <span className="cbt-marks-neg">
                    {currentQ.qType === "MCQ"
                      ? currentQ.marks === 1
                        ? "1/3"
                        : "2/3"
                      : "0"}
                  </span>
                </span>
              </div>

              <div className="cbt-qno-bar">
                <span>
                  Question No. {currentQ.displayNum}
                  <span style={{ fontWeight: 500, fontSize: 11.5, color: "#64748b", marginLeft: 10 }}>
                    [{currentQ.syllabusCode}: {currentQ.syllabusTitle}]
                  </span>
                </span>
                <ArrowDownCircle
                  size={18}
                  color="#2b77b5"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    if (canvasRef.current) {
                      canvasRef.current.scrollTo({
                        top: canvasRef.current.scrollHeight,
                        behavior: "smooth",
                      });
                    }
                  }}
                />
              </div>

              {/* Scrollable Question Canvas */}
              <div className="cbt-question-canvas" ref={canvasRef}>
                <div className="cbt-q-stem">{currentQ.stem}</div>

                {currentQ.qType === "MCQ" && (
                  <div className="cbt-options-list">
                    {["A", "B", "C", "D"].map((optKey) =>
                      currentQ.options?.[optKey] ? (
                        <label
                          key={optKey}
                          className={`cbt-option-row ${
                            responses[currentQ.qid] === optKey ? "selected" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q_${currentQ.qid}`}
                            checked={responses[currentQ.qid] === optKey}
                            onChange={() => setQuestionResponse(currentQ.qid, optKey)}
                          />
                          <span>{currentQ.options[optKey]}</span>
                        </label>
                      ) : null
                    )}
                  </div>
                )}

                {currentQ.qType === "MSQ" && (
                  <div className="cbt-options-list">
                    <div style={{ fontSize: 12, color: "#1d4ed8", fontWeight: 700 }}>
                      Multiple Select Question — Select all correct option(s):
                    </div>
                    {["A", "B", "C", "D"].map((optKey) =>
                      currentQ.options?.[optKey] ? (
                        <label
                          key={optKey}
                          className={`cbt-option-row ${
                            Array.isArray(responses[currentQ.qid]) &&
                            responses[currentQ.qid].includes(optKey)
                              ? "selected"
                              : ""
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={
                              Array.isArray(responses[currentQ.qid]) &&
                              responses[currentQ.qid].includes(optKey)
                            }
                            onChange={() => toggleMsqOption(currentQ.qid, optKey)}
                          />
                          <span>{currentQ.options[optKey]}</span>
                        </label>
                      ) : null
                    )}
                  </div>
                )}

                {currentQ.qType === "NAT" && (
                  <div className="cbt-nat-box">
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                      Virtual Numeric Keypad (NAT):
                    </div>
                    <input
                      className="cbt-nat-input"
                      type="text"
                      value={responses[currentQ.qid] || ""}
                      onChange={(e) => setQuestionResponse(currentQ.qid, e.target.value)}
                      placeholder="Enter numeric value..."
                    />
                    <div className="cbt-nat-grid">
                      {["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", ".", "-"].map(
                        (k) => (
                          <button
                            key={k}
                            type="button"
                            className="cbt-nat-key"
                            onClick={() =>
                              setQuestionResponse(
                                currentQ.qid,
                                `${responses[currentQ.qid] || ""}${k}`
                              )
                            }
                          >
                            {k}
                          </button>
                        )
                      )}
                      <button
                        type="button"
                        className="cbt-nat-key"
                        onClick={() =>
                          setQuestionResponse(
                            currentQ.qid,
                            String(responses[currentQ.qid] || "").slice(0, -1)
                          )
                        }
                      >
                        Backspace
                      </button>
                      <button
                        type="button"
                        className="cbt-nat-key wide"
                        onClick={() => setQuestionResponse(currentQ.qid, "")}
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Bottom Action Strip */}
          <div className="cbt-bottom-actions">
            <div style={{ display: "flex", gap: 10 }}>
              <button className="cbt-btn" onClick={handleMarkForReviewAndNext}>
                Mark for Review &amp; Next
              </button>
              <button className="cbt-btn" onClick={handleClearResponse}>
                Clear Response
              </button>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                className="cbt-btn"
                disabled={currentIdx === 0}
                onClick={() => navigateToIndex(currentIdx - 1)}
              >
                Previous
              </button>
              <button className="cbt-btn cbt-btn-save" onClick={handleSaveAndNext}>
                Save &amp; Next
              </button>
            </div>
          </div>
        </div>

        {/* Right Question Palette Sidebar */}
        {sidebarOpen && (
          <div className="cbt-right-pane">
            <div className="cbt-candidate-box">
              <div className="cbt-avatar">
                <User size={32} />
              </div>
              <div className="cbt-candidate-name">{attempt.candidateName || "John Smith"}</div>
            </div>

            {/* 5-State Status Legend */}
            <div className="cbt-legend">
              <div className="cbt-legend-item">
                <span className="cbt-badge answered">{counts.answered}</span>
                <span>Answered</span>
              </div>
              <div className="cbt-legend-item">
                <span className="cbt-badge not_answered">{counts.not_answered}</span>
                <span>Not Answered</span>
              </div>
              <div className="cbt-legend-item">
                <span className="cbt-badge not_visited">{counts.not_visited}</span>
                <span>Not Visited</span>
              </div>
              <div className="cbt-legend-item">
                <span className="cbt-badge marked">{counts.marked}</span>
                <span>Marked for Review</span>
              </div>
              <div className="cbt-legend-item full">
                <span className="cbt-badge answered_marked">{counts.answered_marked}</span>
                <span>Answered &amp; Marked for Review (will also be evaluated)</span>
              </div>
            </div>

            <div className="cbt-palette-header">
              {activeSection === "GA"
                ? "General Aptitude"
                : `${attempt.field || "CS"} ${attempt.fieldName || "Technical Core"}`}
            </div>

            <div className="cbt-palette-area">
              <div className="cbt-palette-subtitle">Choose a Question</div>
              <div className="cbt-palette-grid">
                {sectionQuestions.map((q, sIdx) => {
                  const st = paletteStates[q.qid] || "not_visited";
                  return (
                    <button
                      key={q.qid}
                      className={`cbt-pal-btn ${q.globalIdx === currentIdx ? "current" : ""}`}
                      onClick={() => navigateToIndex(q.globalIdx)}
                    >
                      <span className={`cbt-badge ${st}`}>{sIdx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cbt-submit-wrap">
              <button
                className="cbt-btn-submit"
                onClick={() => setShowSubmitModal(true)}
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="cbt-version-footer">Version : 17.07.00</div>

      {showCalc && <GateCalculator onClose={() => setShowCalc(false)} />}

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="cbt-modal-backdrop">
          <div className="cbt-modal">
            <div className="cbt-modal-head">
              <span>GATE 2027 General Instructions during Examination</span>
              <button className="cbt-dark-btn" onClick={() => setShowInstructions(false)}>✕</button>
            </div>
            <div className="cbt-modal-body">
              <ol style={{ paddingLeft: 18 }}>
                <li>Total duration of the GATE CS examination is <strong>180 minutes</strong> (65 Questions, 100 Marks).</li>
                <li><strong>General Aptitude (GA)</strong> carries 15 marks (5 × 1-mark + 5 × 2-mark). <strong>Technical CS</strong> carries 85 marks (25 × 1-mark + 30 × 2-mark).</li>
                <li><strong>Negative Marking:</strong> 1-mark MCQ deducts 1/3 mark; 2-mark MCQ deducts 2/3 mark. <strong>MSQ and NAT carry ZERO negative marking.</strong></li>
                <li>Click <strong>Save &amp; Next</strong> to save your answer for the current question and proceed.</li>
                <li>Questions marked as <strong>Answered &amp; Marked for Review</strong> WILL be evaluated in the final score.</li>
                <li>Use the built-in <strong>Scientific Calculator</strong> (orange icon) and <strong>NAT Virtual Keypad</strong> just like at the official GATE center.</li>
              </ol>
            </div>
            <div className="cbt-modal-foot">
              <button className="cbt-btn cbt-btn-save" onClick={() => setShowInstructions(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Question Paper Modal (Paper-Style CSS) */}
      {showPaperModal && (
        <div className="cbt-modal-backdrop">
          <div className="cbt-modal" style={{ maxWidth: 980 }}>
            <div className="cbt-modal-head">
              <span>Complete Question Paper View</span>
              <button className="cbt-dark-btn" onClick={() => setShowPaperModal(false)}>✕</button>
            </div>
            <div className="cbt-modal-body" style={{ background: "#f3f4f6" }}>
              <div className="paper-sheet-container" style={{ padding: "24px 28px" }}>
                <div className="paper-sheet-header">
                  <h2>{attempt.title}</h2>
                  <div className="paper-sheet-meta">
                    <span>Total Questions: {questions.length}</span>
                    <span>Strict GATE 2027 Syllabus</span>
                  </div>
                </div>
                {questions.map((q) => (
                  <div key={q.qid} className="paper-question-block">
                    <div className="paper-q-header">
                      <span className="paper-q-num">
                        Q.{q.displayNum} [{q.section} • {q.qType} • {q.marks} Mark(s)]
                      </span>
                      <span className="paper-q-badge syl">{q.syllabusCode}</span>
                    </div>
                    <div className="paper-q-stem">{q.stem}</div>
                    {q.options && Object.keys(q.options).length > 0 && (
                      <div className="paper-options-grid">
                        {["A", "B", "C", "D"].map(
                          (k) =>
                            q.options[k] && (
                              <div key={k} className="paper-option-item">
                                <span className="paper-option-label">({k})</span>
                                <span>{q.options[k]}</span>
                              </div>
                            )
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="cbt-modal-foot">
              <button className="cbt-btn cbt-btn-save" onClick={() => setShowPaperModal(false)}>Back to Exam</button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Summary Confirmation Modal */}
      {showSubmitModal && (
        <div className="cbt-modal-backdrop">
          <div className="cbt-modal" style={{ maxWidth: 560 }}>
            <div className="cbt-modal-head">
              <span>Exam Summary — Confirm Submission</span>
              <button className="cbt-dark-btn" onClick={() => setShowSubmitModal(false)}>✕</button>
            </div>
            <div className="cbt-modal-body">
              <p style={{ marginTop: 0 }}>
                Are you sure you want to submit your examination? Once submitted, responses cannot be modified.
              </p>
              <table className="prism-table" style={{ border: "1px solid #cbd5e1" }}>
                <tbody>
                  <tr><td>Answered</td><td><strong>{allCounts.answered}</strong></td></tr>
                  <tr><td>Answered &amp; Marked for Review (Evaluated)</td><td><strong>{allCounts.answered_marked}</strong></td></tr>
                  <tr><td>Marked for Review (Not Answered)</td><td><strong>{allCounts.marked}</strong></td></tr>
                  <tr><td>Not Answered</td><td><strong>{allCounts.not_answered}</strong></td></tr>
                  <tr><td>Not Visited</td><td><strong>{allCounts.not_visited}</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div className="cbt-modal-foot">
              <button className="cbt-btn" onClick={() => setShowSubmitModal(false)}>Cancel</button>
              <button
                className="cbt-btn cbt-btn-save"
                disabled={submitting}
                onClick={() => handleFinalSubmit(false)}
              >
                {submitting ? "Grading..." : "Confirm & Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
