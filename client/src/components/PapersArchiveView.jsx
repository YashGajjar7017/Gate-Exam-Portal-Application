import React, { useEffect, useState } from "react";
import {
  FileCode2,
  FileText,
  MonitorPlay,
  Printer,
  Search,
  Sparkles,
} from "lucide-react";
import { api } from "../api";
import "../styles/paperSheet.css";

export default function PapersArchiveView({ papers, onStartExam, loadingExam }) {
  const [selectedId, setSelectedId] = useState(papers?.[0]?.paperId || "2026_CS1");
  const [detail, setDetail] = useState(null);
  const [viewMode, setViewMode] = useState("sheet"); // sheet | raw
  const [includeOut, setIncludeOut] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (papers?.length && !papers.some((p) => p.paperId === selectedId)) {
      setSelectedId(papers[0].paperId);
    }
  }, [papers, selectedId]);

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    setLoading(true);
    api
      .getPaperDetail(selectedId, includeOut)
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
  }, [selectedId, includeOut]);

  const filteredQuestions = (detail?.questions || []).filter((q) => {
    if (!search.trim()) return true;
    const s = search.toLowerCase();
    return (
      q.stem.toLowerCase().includes(s) ||
      (q.syllabusTitle || "").toLowerCase().includes(s) ||
      (q.syllabusCode || "").toLowerCase().includes(s)
    );
  });

  const gaQs = filteredQuestions.filter((q) => q.section === "GA");
  const csQs = filteredQuestions.filter((q) => q.section === "CS");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header Controls */}
      <div className="glass-card prism-edge no-print" style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <div>
            <span className="prism-tag blue">25-Year GATE CS Archive (PDF → Text → ML)</span>
            <h1 style={{ margin: "8px 0 4px", fontSize: 24 }}>
              Official Question Papers Reader (Paper-Style CSS)
            </h1>
            <p style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>
              Select any paper from <code>Gate_Papers_Download</code> (2007–2026) to read in academic booklet styling, view extracted text, or launch in Original CBT Center.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              className="btn-prism-primary"
              disabled={loadingExam || !selectedId}
              onClick={() => onStartExam({ mode: "past-paper", paperId: selectedId })}
            >
              <MonitorPlay size={16} />
              Practice {selectedId} in CBT Center
            </button>
            <button className="btn-prism-glass" onClick={() => window.print()}>
              <Printer size={16} /> Print Sheet
            </button>
          </div>
        </div>

        {/* Paper Selector Chips */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
          {(papers || []).map((p) => (
            <button
              key={p.paperId}
              className={`prism-pill ${selectedId === p.paperId ? "active" : ""}`}
              style={{
                border: "1px solid rgba(148,163,184,0.3)",
                background:
                  selectedId === p.paperId
                    ? "linear-gradient(135deg, #0071e3, #4f46e5)"
                    : "rgba(255,255,255,0.68)",
              }}
              onClick={() => setSelectedId(p.paperId)}
            >
              {p.paperId.replace("_", " ")} ({p.inSyllabusCount || p.questionCount} Qs)
            </button>
          ))}
        </div>

        {/* Sub-toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1, minWidth: 240 }}>
            <div style={{ position: "relative", flex: 1, maxWidth: 360 }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "#64748b" }} />
              <input
                className="prism-input"
                style={{ paddingLeft: 34 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search question text or syllabus topic..."
              />
            </div>
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={includeOut}
                onChange={(e) => setIncludeOut(e.target.checked)}
              />
              Show Out-of-Syllabus Filtered
            </label>
          </div>

          <div className="prism-nav-pills">
            <button
              className={`prism-pill ${viewMode === "sheet" ? "active" : ""}`}
              onClick={() => setViewMode("sheet")}
            >
              <FileText size={14} /> Paper Sheet View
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

      {/* Paper Content Area */}
      {loading ? (
        <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
          Loading {selectedId} paper...
        </div>
      ) : viewMode === "raw" ? (
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <strong>Extracted Plain Text: data/extracted_papers/{selectedId}.txt</strong>
            <span className="prism-tag">
              Method: {detail?.paper?.extractionMethod} • {detail?.paper?.textChars?.toLocaleString()} chars
            </span>
          </div>
          <pre className="paper-raw-text">{detail?.rawText || "No extracted text available."}</pre>
        </div>
      ) : (
        <div className="paper-sheet-container">
          <div className="paper-sheet-header">
            <h2>
              GATE {detail?.paper?.year} — Computer Science &amp; Information Technology ({detail?.paper?.session})
            </h2>
            <div style={{ fontSize: 13.5, color: "#334155" }}>
              Question Booklet &amp; ML Syllabus-Aligned Archive
            </div>
            <div className="paper-sheet-meta">
              <span>Paper ID: {selectedId}</span>
              <span>Extraction: {detail?.paper?.extractionMethod}</span>
              <span>Questions Displayed: {filteredQuestions.length}</span>
            </div>
          </div>

          {filteredQuestions.length === 0 && (
            <div style={{ padding: 24, textAlign: "center", color: "#64748b" }}>
              No parsed questions matched this filter. Switch to "Extracted .TXT" tab to inspect raw OCR/PDF text.
            </div>
          )}

          {gaQs.length > 0 && (
            <>
              <div className="paper-section-banner">Section A: General Aptitude (GA)</div>
              {gaQs.map((q) => (
                <PaperQuestionRow key={q.qid} q={q} />
              ))}
            </>
          )}

          {csQs.length > 0 && (
            <>
              <div className="paper-section-banner">
                Section B: Computer Science &amp; Information Technology (CS)
              </div>
              {csQs.map((q) => (
                <PaperQuestionRow key={q.qid} q={q} />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function PaperQuestionRow({ q }) {
  const opts = q.options || {};
  return (
    <div className="paper-question-block">
      <div className="paper-q-header">
        <span className="paper-q-num">
          Q.{q.qNum} <span style={{ fontWeight: 500, fontSize: 12.5, color: "#475569" }}>({q.qType} • {q.marks} Mark{q.marks > 1 ? "s" : ""})</span>
        </span>
        <div className="paper-q-badges">
          <span className="paper-q-badge syl">
            <Sparkles size={10} style={{ marginRight: 4, verticalAlign: "middle" }} />
            {q.syllabusCode}: {q.syllabusTitle} ({Math.round((q.mlConfidence || 0) * 100)}%)
          </span>
          <span className="paper-q-badge">{q.difficulty}</span>
          {!q.inSyllabus && (
            <span className="paper-q-badge oos">OUT OF 2027 SYLLABUS</span>
          )}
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

      {q.answer && (
        <div className="paper-answer-box">
          <strong>Official Answer Key:</strong> {q.answer}
        </div>
      )}
    </div>
  );
}
