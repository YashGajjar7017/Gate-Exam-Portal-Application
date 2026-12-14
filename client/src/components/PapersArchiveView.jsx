import React, { useEffect, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileCode2,
  FileText,
  MonitorPlay,
  PenTool,
  Printer,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { api } from "../api";
import "../styles/paperSheet.css";

export default function PapersArchiveView({
  field = "CS",
  fieldName = "Computer Science & IT",
  papers,
  bookmarks = [],
  onToggleBookmark,
  onStartExam,
  loadingExam,
}) {
  const [selectedId, setSelectedId] = useState(papers?.[0]?.paperId || "");
  const [detail, setDetail] = useState(null);
  const [viewMode, setViewMode] = useState("sheet"); // sheet | raw
  const [includeOut, setIncludeOut] = useState(false);
  const [search, setSearch] = useState("");
  const [qTypeFilter, setQTypeFilter] = useState("ALL");
  const [diffFilter, setDiffFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);

  // Split-Pane Interactive Solver State
  const [activeQIndex, setActiveQIndex] = useState(0);
  const [userResponses, setUserResponses] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [showAnswerMap, setShowAnswerMap] = useState({});
  const [solveResults, setSolveResults] = useState({});
  const [solvingBusy, setSolvingBusy] = useState(false);

  const bookmarkSet = new Set(bookmarks.map((b) => b.qid));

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
    api
      .getPaperDetail(selectedId, field, includeOut)
      .then((res) => {
        if (active) setDetail(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedId, field, includeOut]);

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

  const handleSelectQuestion = (idx) => {
    setActiveQIndex(idx);
  };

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

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header Controls */}
      <div className="glass-card prism-edge no-print" style={{ padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <span className="prism-tag blue">
              {field} — {fieldName} Archive (PDF → Text → ML)
            </span>
            <h1 style={{ margin: "6px 0 4px", fontSize: 23 }}>
              Split-Pane Paper Reader &amp; Interactive Question Solver
            </h1>
            <p style={{ margin: 0, fontSize: 13 }} className="prism-muted">
              Left: Academic Question Paper • Right: Interactive Solver &amp; Scratchpad • Click <strong>Show Answer &amp; Details</strong> to slide the paper aside and reveal the detailed solution.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              className="btn-prism-primary"
              disabled={loadingExam || !selectedId}
              onClick={() => onStartExam({ field, mode: "past-paper", paperId: selectedId })}
            >
              <MonitorPlay size={15} />
              Practice {selectedId || field} in CBT Center
            </button>
            <button className="btn-prism-glass" onClick={() => window.print()}>
              <Printer size={15} /> Print Sheet
            </button>
          </div>
        </div>

        {/* Paper Selector Chips */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
          {(papers || []).map((p) => (
            <button
              key={p.paperId}
              className={`prism-pill ${selectedId === p.paperId ? "active" : ""}`}
              style={{
                border: "1px solid var(--glass-border)",
                background:
                  selectedId === p.paperId
                    ? "linear-gradient(135deg, #0071e3, #4f46e5)"
                    : "var(--glass-surface-subtle)",
              }}
              onClick={() => setSelectedId(p.paperId)}
            >
              {p.paperId.replace("_", " ")} ({p.inSyllabusCount || p.questionCount || 0})
            </button>
          ))}
        </div>

        {/* Filters & View Switch */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flex: 1, flexWrap: "wrap" }}>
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

            <select
              className="prism-select"
              style={{ width: "auto" }}
              value={qTypeFilter}
              onChange={(e) => {
                setQTypeFilter(e.target.value);
                setActiveQIndex(0);
              }}
            >
              <option value="ALL">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="MSQ">MSQ</option>
              <option value="NAT">NAT</option>
            </select>

            <select
              className="prism-select"
              style={{ width: "auto" }}
              value={diffFilter}
              onChange={(e) => {
                setDiffFilter(e.target.value);
                setActiveQIndex(0);
              }}
            >
              <option value="ALL">All Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={includeOut}
                onChange={(e) => setIncludeOut(e.target.checked)}
              />
              Show Out-of-Syllabus
            </label>
          </div>

          <div className="prism-nav-pills">
            <button
              className={`prism-pill ${viewMode === "sheet" ? "active" : ""}`}
              onClick={() => setViewMode("sheet")}
            >
              <FileText size={14} /> Split Paper + Solver
            </button>
            <button
              className={`prism-pill ${viewMode === "raw" ? "active" : ""}`}
              onClick={() => setViewMode("raw")}
            >
              <FileCode2 size={14} /> Extracted .TXT
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
          Loading {selectedId} paper...
        </div>
      ) : viewMode === "raw" ? (
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <strong>Extracted Plain Text: data/extracted_fields/{field}/{selectedId}.txt</strong>
            <span className="prism-tag">
              Method: {detail?.paper?.extractionMethod} • {detail?.paper?.textChars?.toLocaleString()} chars
            </span>
          </div>
          <pre className="paper-raw-text">{detail?.rawText || "No extracted text available (image-only PDF)."}</pre>
        </div>
      ) : (
        <div className={`paper-split-layout ${isAnswerOpen ? "answer-open" : ""}`}>
          {/* LEFT PANE: Academic Question Paper Sheet */}
          <div className="paper-left-pane">
            <div className="paper-sheet-container" style={{ padding: "26px 30px", maxWidth: "100%" }}>
              <div className="paper-sheet-header">
                <h2>
                  GATE {detail?.paper?.year} — {fieldName} ({field})
                </h2>
                <div style={{ fontSize: 13, opacity: 0.85 }}>
                  Click any question below to load it into the Right-Side Solver
                </div>
                <div className="paper-sheet-meta">
                  <span>Paper: {selectedId}</span>
                  <span>Extraction: {detail?.paper?.extractionMethod}</span>
                  <span>Questions: {filteredQuestions.length}</span>
                </div>
              </div>

              {filteredQuestions.length === 0 && (
                <div style={{ padding: 24, textAlign: "center" }} className="prism-muted">
                  {detail?.paper?.extractionMethod === "image-only"
                    ? "This older scanned PDF is image-only without embedded text. Select a 2012–2026 text-rich paper above for interactive MCQ solving!"
                    : "No parsed questions matched this filter."}
                </div>
              )}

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
                        onSelect={() => handleSelectQuestion(globalIdx)}
                        bookmarked={bookmarkSet.has(q.qid)}
                        onToggleBookmark={onToggleBookmark}
                      />
                    );
                  })}
                </>
              )}

              {coreQs.length > 0 && (
                <>
                  <div className="paper-section-banner">
                    Section B: {fieldName} ({field})
                  </div>
                  {coreQs.map((q) => {
                    const globalIdx = filteredQuestions.findIndex((x) => x.qid === q.qid);
                    return (
                      <PaperQuestionRow
                        key={q.qid}
                        q={q}
                        isActive={activeQ?.qid === q.qid}
                        onSelect={() => handleSelectQuestion(globalIdx)}
                        bookmarked={bookmarkSet.has(q.qid)}
                        onToggleBookmark={onToggleBookmark}
                      />
                    );
                  })}
                </>
              )}
            </div>
          </div>

          {/* RIGHT PANE: Interactive Question Solver & Animated Answer Drawer */}
          <div className="solver-pane glass-card prism-edge" style={{ padding: 20 }}>
            {!activeQ ? (
              <div style={{ padding: 24, textAlign: "center" }} className="prism-muted">
                Select a text-rich question paper on the left to solve questions interactively.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Solver Header + Navigation */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    <span className="prism-tag blue">
                      Q.{activeQ.qNum} ({activeQIndex + 1}/{filteredQuestions.length})
                    </span>
                    <span className="prism-tag purple">{activeQ.qType}</span>
                    <span className="prism-tag green">+{activeQ.marks} / -{activeQ.negativeMarks}</span>
                    <span className="prism-tag">{activeQ.difficulty}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      className="btn-prism-glass btn-prism-sm"
                      disabled={activeQIndex <= 0}
                      onClick={() => setActiveQIndex((i) => Math.max(0, i - 1))}
                    >
                      <ChevronLeft size={14} /> Prev
                    </button>
                    <button
                      className="btn-prism-glass btn-prism-sm"
                      disabled={activeQIndex >= filteredQuestions.length - 1}
                      onClick={() => setActiveQIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                    >
                      Next <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Syllabus & ML Details */}
                <div className="glass-subcard" style={{ padding: "10px 12px", fontSize: 12.5 }}>
                  <div>
                    <strong>ML Syllabus Topic:</strong> {activeQ.syllabusCode} — {activeQ.syllabusTitle}
                  </div>
                  <div className="prism-muted" style={{ marginTop: 2 }}>
                    Classifier Confidence: {Math.round((activeQ.mlConfidence || 0) * 100)}% • Paper: {activeQ.paperId} ({activeQ.year})
                  </div>
                </div>

                {/* Question Stem Preview */}
                <div style={{ fontSize: 14, lineHeight: 1.55, whiteSpace: "pre-wrap", maxHeight: 170, overflowY: "auto" }}>
                  {activeQ.stem}
                </div>

                {/* Interactive Response Input */}
                {activeQ.options && Object.keys(activeQ.options).length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }} className="prism-muted">
                      {activeQ.qType === "MSQ" ? "Select all matching options:" : "Select your answer:"}
                    </div>
                    {["A", "B", "C", "D"].map((k) => {
                      if (!activeQ.options[k]) return null;
                      const isSel =
                        activeQ.qType === "MSQ"
                          ? Array.isArray(activeUserResp) && activeUserResp.includes(k)
                          : activeUserResp === k;
                      return (
                        <label
                          key={k}
                          className="glass-subcard"
                          style={{
                            padding: "9px 12px",
                            display: "flex",
                            gap: 10,
                            alignItems: "flex-start",
                            cursor: "pointer",
                            borderColor: isSel ? "var(--prism-accent)" : undefined,
                            background: isSel ? "rgba(0, 113, 227, 0.12)" : undefined,
                          }}
                        >
                          <input
                            type={activeQ.qType === "MSQ" ? "checkbox" : "radio"}
                            name={`solve_${activeQ.qid}`}
                            checked={isSel}
                            onChange={() =>
                              activeQ.qType === "MSQ"
                                ? toggleMsq(activeQ.qid, k)
                                : setUserResponses((r) => ({ ...r, [activeQ.qid]: k }))
                            }
                          />
                          <span style={{ fontSize: 13.5 }}>
                            <strong>({k})</strong> {activeQ.options[k]}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }} className="prism-muted">
                      Enter Numerical Answer (NAT):
                    </div>
                    <input
                      className="prism-input"
                      value={activeUserResp || ""}
                      onChange={(e) =>
                        setUserResponses((r) => ({ ...r, [activeQ.qid]: e.target.value }))
                      }
                      placeholder="Type numeric value (e.g. 24 or 9.5)..."
                    />
                  </div>
                )}

                {/* Rough Scratchpad */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }} className="prism-muted">
                    <PenTool size={13} /> Rough Work / Solving Scratchpad
                  </div>
                  <textarea
                    className="prism-textarea"
                    rows={2}
                    value={scratchNotes[activeQ.qid] || ""}
                    onChange={(e) =>
                      setScratchNotes((s) => ({ ...s, [activeQ.qid]: e.target.value }))
                    }
                    placeholder="Jot down equations, steps, or trace variables here..."
                  />
                </div>

                {/* Show Answer Button -> Slides Paper Aside & Reveals Detailed Solution */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    className="btn-prism-primary"
                    style={{ flex: 1, justifyContent: "center" }}
                    disabled={solvingBusy}
                    onClick={handleShowAnswerToggle}
                  >
                    {isAnswerOpen ? <EyeOff size={15} /> : <Eye size={15} />}
                    {solvingBusy
                      ? "Evaluating..."
                      : isAnswerOpen
                      ? "Hide Answer"
                      : "Show Answer & Details"}
                  </button>
                  <button
                    className="btn-prism-glass btn-prism-sm"
                    onClick={() => onToggleBookmark && onToggleBookmark(activeQ)}
                  >
                    <Bookmark size={14} />
                    {bookmarkSet.has(activeQ.qid) ? "Saved" : "Save"}
                  </button>
                </div>

                {/* Animated Slide-Out Answer & Explanation Drawer */}
                <div className={`answer-slide-drawer ${isAnswerOpen ? "open" : ""}`}>
                  {activeSolveResult && (
                    <div
                      className="glass-subcard"
                      style={{
                        padding: 14,
                        borderColor:
                          activeSolveResult.verdict === "correct"
                            ? "#10b981"
                            : activeSolveResult.verdict === "wrong"
                            ? "#ef4444"
                            : "var(--prism-accent)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                        {activeSolveResult.verdict === "correct" && (
                          <span className="prism-tag green">
                            <CheckCircle2 size={14} /> Correct! (+{activeSolveResult.delta})
                          </span>
                        )}
                        {activeSolveResult.verdict === "wrong" && (
                          <span className="prism-tag red">
                            <XCircle size={14} /> Incorrect ({activeSolveResult.delta})
                          </span>
                        )}
                        {activeSolveResult.hasOfficialKey ? (
                          <span className="prism-tag blue">
                            Official Answer: {activeSolveResult.officialAnswer}
                          </span>
                        ) : (
                          <span className="prism-tag amber">
                            Archive Paper (Key Not Embedded in PDF)
                          </span>
                        )}
                      </div>

                      <div style={{ fontSize: 13, lineHeight: 1.55 }}>
                        <strong>Detailed Solution &amp; Syllabus Context:</strong>
                        <p style={{ margin: "6px 0 0" }}>{activeSolveResult.explanation}</p>
                      </div>
                      <div style={{ fontSize: 11.5, marginTop: 8 }} className="prism-muted">
                        Marking Scheme: {activeSolveResult.markingScheme}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PaperQuestionRow({ q, isActive, onSelect, bookmarked, onToggleBookmark }) {
  const opts = q.options || {};
  return (
    <div
      className={`paper-question-block ${isActive ? "active-q" : ""}`}
      style={{ cursor: "pointer" }}
      onClick={onSelect}
    >
      <div className="paper-q-header">
        <span className="paper-q-num">
          Q.{q.qNum}{" "}
          <span style={{ fontWeight: 500, fontSize: 12, opacity: 0.75 }}>
            ({q.qType} • {q.marks}m)
          </span>
        </span>
        <div className="paper-q-badges">
          <span className="paper-q-badge syl">
            <Sparkles size={10} style={{ marginRight: 3, verticalAlign: "middle" }} />
            {q.syllabusCode} ({Math.round((q.mlConfidence || 0) * 100)}%)
          </span>
          <button
            className="paper-q-badge no-print"
            style={{
              cursor: "pointer",
              background: bookmarked ? "#fef3c7" : undefined,
              color: bookmarked ? "#b45309" : undefined,
            }}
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
          {["A", "B", "C", "D"].map(
            (k) =>
              opts[k] && (
                <div key={k} className="paper-option-item">
                  <span className="paper-option-label">({k})</span>
                  <span>{opts[k]}</span>
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
}
