import React from "react";
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  FileSpreadsheet,
  MonitorPlay,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import LicenseCard from "./LicenseCard";

const PREP_PROCEDURE = [
  {
    id: "step-1",
    phase: "Phase 1",
    title: "Strict GATE 2027 Syllabus Lock (Nothing Outside)",
    duration: "Week 1",
    summary:
      "Lock your study strictly to the 4 General Aptitude sections (15 marks) and 10 CS core sections (85 marks) from CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf. Exclude removed topics (Software Engineering, Web Tech, Graphics, 8085).",
    actionLabel: "Open Syllabus Boundary",
    tab: "syllabus",
  },
  {
    id: "step-2",
    phase: "Phase 2",
    title: "Optimal Subject Sequencing & Concept Mastery",
    duration: "Weeks 2–14",
    summary:
      "Follow dependency order: (1) Discrete Math & C/Data Structures -> (2) Algorithms & Theory of Computation -> (3) Digital Logic & COA -> (4) OS, Databases & Computer Networks -> (5) Compiler Design, Linear Algebra, Calculus, Probability & GA.",
    actionLabel: "Open Formula Vault",
    tab: "vault",
  },
  {
    id: "step-3",
    phase: "Phase 3",
    title: "25-Year PYQ Drilling (2007–2026 Archive)",
    duration: "Weeks 15–20",
    summary:
      "Solve all 24 official GATE CS PDF papers converted to clean searchable text. Focus heavily on 2014–2026 NAT & MSQ patterns (zero negative marking, high accuracy payoff).",
    actionLabel: "Browse 25-Year Papers",
    tab: "papers",
  },
  {
    id: "step-4",
    phase: "Phase 4",
    title: "ML Weightage Calibration & Weak-Topic Repair",
    duration: "Weeks 21–24",
    summary:
      "Inspect the trained ML ensemble's 2027 marks predictor, test doubtful questions through the Out-of-Syllabus Gate, and simulate your AIR score target.",
    actionLabel: "Open ML Lab",
    tab: "ml",
  },
  {
    id: "step-5",
    phase: "Phase 5",
    title: "Full 180-Min Original Exam Center CBT Simulation",
    duration: "Final 4 Weeks",
    summary:
      "Take full 65-question (100-mark) timed CBT mocks inside the exact TCS iON center interface using the on-screen GATE Scientific Calculator, NAT Numeric Keypad, and Mark-for-Review palette discipline.",
    actionLabel: "Launch Original CBT",
    actionType: "start-ml-mock",
  },
];

export default function HomePage({
  activeField = "CS",
  fieldName = "Computer Science & IT",
  health,
  syllabus,
  mlMetrics,
  license,
  onVerifyLicense,
  verificationReport,
  progress,
  history,
  onToggleStep,
  onToggleTopic,
  onUpdateName,
  onStartExam,
  onNavigate,
  loadingExam,
}) {
  const sections = syllabus?.sections || [];
  const blueprintMap = new Map((mlMetrics?.blueprint2027 || []).map((b) => [b.code, b]));
  const completedSteps = new Set(progress?.completedSteps || []);
  const completedTopics = new Set(progress?.completedTopics || []);

  const stepPct = Math.round((completedSteps.size / PREP_PROCEDURE.length) * 100);
  const topicPct = sections.length
    ? Math.round((completedTopics.size / sections.length) * 100)
    : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Hero Launchpad */}
      <div className="glass-card prism-edge" style={{ padding: "26px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 540px", minWidth: 0 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
              <span className="prism-tag blue">
                <ShieldCheck size={14} /> GATE 2027 Official Syllabus Locked
              </span>
              <span className="prism-tag purple">
                <Brain size={14} /> ML Accuracy:{" "}
                {health?.mlAccuracy ? `${(health.mlAccuracy * 100).toFixed(1)}%` : "Ready"}
              </span>
              <span className="prism-tag green">
                <FileSpreadsheet size={14} /> {health?.counts?.papers ?? 24} Papers (2007–2026)
              </span>
            </div>
            <h1
              style={{
                margin: "0 0 10px",
                fontSize: "clamp(24px, 3vw, 34px)",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              GATE 2027 [{activeField}] — {fieldName} Prep Studio
            </h1>
            <p style={{ margin: "0 0 18px", fontSize: 14.5, lineHeight: 1.6 }} className="prism-muted">
              Practice inside a pixel-authentic <strong>IIT Madras GATE 2027 CBT Exam Center</strong>{" "}
              (with official Virtual Scientific Calculator, NAT Keypad &amp; 5-State Question Palette),
              trained across <strong>{health?.counts?.totalPapersAllFields ?? 533} papers &amp; {health?.counts?.totalCorpusQuestionsAllFields?.toLocaleString() ?? "27,372"} questions</strong> across 35 GATE branches. Switch fields anytime from the top bar!
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <button
                className="btn-prism-primary"
                disabled={loadingExam}
                onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
              >
                <MonitorPlay size={16} />
                {loadingExam ? "Preparing Exam Center..." : `Launch 65-Q ${activeField} CBT Mock`}
              </button>
              <button
                className="btn-prism-glass"
                disabled={loadingExam}
                onClick={() => onStartExam({ field: activeField, mode: "verified-mock" })}
              >
                <Play size={15} />
                {activeField} Keyed &amp; Explained Mock
              </button>
              <button className="btn-prism-glass" onClick={() => onNavigate("vault")}>
                <Zap size={15} />
                Formula Vault &amp; 5-Min Blitz
              </button>
              <button className="btn-prism-glass" onClick={() => onNavigate("papers")}>
                <BookOpen size={15} />
                25-Year Papers
              </button>
            </div>
          </div>

          {/* Candidate Profile & Readiness Card */}
          <div className="glass-subcard" style={{ padding: 18, flex: "0 1 290px", minWidth: 250 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase" }} className="prism-muted">
              Candidate Profile
            </div>
            <input
              className="prism-input"
              style={{ marginTop: 8, marginBottom: 12 }}
              value={progress?.candidateName || "John Smith"}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Candidate Name"
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
              <span>Procedure Roadmap</span>
              <strong>{stepPct}%</strong>
            </div>
            <div className="prism-progress-track" style={{ marginBottom: 10 }}>
              <div className="prism-progress-fill" style={{ width: `${stepPct}%` }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
              <span>Syllabus Contents Covered</span>
              <strong>{completedTopics.size}/{sections.length || 14}</strong>
            </div>
            <div className="prism-progress-track">
              <div className="prism-progress-fill" style={{ width: `${topicPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* License Key Verification & Credit Balance Dashboard */}
      <LicenseCard license={license} onVerify={onVerifyLicense} />

      {/* Key Metrics Strip */}
      <div className="prism-grid-4">
        <div className="glass-card glass-card-hover" style={{ padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#0071e3" }}>
            <span style={{ fontSize: 12.5, fontWeight: 700 }} className="prism-muted">In-Syllabus Questions</span>
            <Target size={18} />
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, margin: "6px 0 2px" }}>
            {health?.counts?.inSyllabusQuestions ?? "—"}
          </div>
          <div style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>
            {health?.counts?.outOfSyllabusFiltered ?? 0} out-of-syllabus filtered out
          </div>
        </div>

        <div className="glass-card glass-card-hover" style={{ padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#6366f1" }}>
            <span style={{ fontSize: 12.5, fontWeight: 700 }} className="prism-muted">Exam Structure</span>
            <Clock size={18} />
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, margin: "6px 0 2px" }}>65 Qs / 180m</div>
          <div style={{ fontSize: 12 }} className="prism-muted">GA: 15 Marks + CS: 85 Marks = 100</div>
        </div>

        <div className="glass-card glass-card-hover" style={{ padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#0ea5e9" }}>
            <span style={{ fontSize: 12.5, fontWeight: 700 }} className="prism-muted">ML Ensemble CV Acc</span>
            <Cpu size={18} />
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, margin: "6px 0 2px" }}>
            {health?.mlAccuracy ? `${(health.mlAccuracy * 100).toFixed(1)}%` : "—"}
          </div>
          <div style={{ fontSize: 12 }} className="prism-muted">
            Macro-F1: {health?.mlMacroF1 ? `${(health.mlMacroF1 * 100).toFixed(1)}%` : "—"}
          </div>
        </div>

        <div className="glass-card glass-card-hover" style={{ padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#10b981" }}>
            <span style={{ fontSize: 12.5, fontWeight: 700 }} className="prism-muted">Mock Attempts Saved</span>
            <Award size={18} />
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, margin: "6px 0 2px" }}>
            {history?.length ?? 0}
          </div>
          <div style={{ fontSize: 12 }} className="prism-muted">
            {verificationReport
              ? `${verificationReport.totalKeyedQuestions} keyed Qs (3x verified)`
              : `Persisted in MongoDB (${health?.db?.mode || "mongodb"})`}
          </div>
        </div>
      </div>

      {/* SECTION A: Step-by-Step GATE Preparation Procedure */}
      <div className="glass-card prism-edge" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
          <div>
            <span className="prism-tag purple">
              <Sparkles size={13} /> Preparation Procedure
            </span>
            <h2 style={{ margin: "8px 0 2px", fontSize: 21 }}>
              How to Prepare for GATE 2027 (5-Phase Procedure)
            </h2>
            <p style={{ margin: 0, fontSize: 13.5 }} className="prism-muted">
              Follow this structured procedure from Syllabus Lock to Full-Length Original Center CBT Mocks. Check off each phase as you progress.
            </p>
          </div>
          <span className="prism-tag green">{completedSteps.size} / 5 Phases Completed</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PREP_PROCEDURE.map((step) => {
            const done = completedSteps.has(step.id);
            return (
              <div
                key={step.id}
                className="glass-subcard"
                style={{
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  flexWrap: "wrap",
                  borderColor: done ? "rgba(16, 185, 129, 0.45)" : undefined,
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12, flex: 1, minWidth: 260 }}>
                  <button
                    onClick={() => onToggleStep(step.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: 2,
                      color: done ? "#10b981" : "var(--prism-muted)",
                      marginTop: 2,
                    }}
                    title="Mark phase complete"
                  >
                    {done ? <CheckCircle2 size={21} /> : <Circle size={21} />}
                  </button>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span className="prism-tag blue">{step.phase}</span>
                      <span className="prism-tag">{step.duration}</span>
                      <strong style={{ fontSize: 14.5, textDecoration: done ? "line-through" : "none" }}>
                        {step.title}
                      </strong>
                    </div>
                    <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.5 }} className="prism-muted">
                      {step.summary}
                    </p>
                  </div>
                </div>

                <button
                  className="btn-prism-glass btn-prism-sm"
                  onClick={() =>
                    step.actionType === "start-ml-mock"
                      ? onStartExam({ field: activeField, mode: "ml-mock-2027" })
                      : onNavigate(step.tab)
                  }
                >
                  {step.actionLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION B: Complete GATE 2027 Contents Directory */}
      <div className="glass-card prism-edge" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
          <div>
            <span className="prism-tag blue">Complete Contents &amp; Weightage</span>
            <h2 style={{ margin: "8px 0 2px", fontSize: 21 }}>
              GATE 2027 Official Subject Contents (100 Marks Blueprint)
            </h2>
            <p style={{ margin: 0, fontSize: 13.5 }} className="prism-muted">
              Every subject from the official GATE 2027 CS &amp; GA syllabus PDFs with ML-predicted 2027 weightage and instant Section Drill launch.
            </p>
          </div>
          <button className="btn-prism-glass btn-prism-sm" onClick={() => onNavigate("syllabus")}>
            View Full Topic Details
          </button>
        </div>

        <div className="prism-table-wrap">
          <table className="prism-table">
            <thead>
              <tr>
                <th>Done</th>
                <th>Code</th>
                <th>Subject / Section Content</th>
                <th>Key Syllabus Topics</th>
                <th>Target</th>
                <th>ML 2027 Forecast</th>
                <th>Practice</th>
              </tr>
            </thead>
            <tbody>
              {sections.map((sec) => {
                const bp = blueprintMap.get(sec.code);
                const checked = completedTopics.has(sec.code);
                return (
                  <tr key={sec.code}>
                    <td>
                      <button
                        onClick={() => onToggleTopic(sec.code)}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          color: checked ? "#10b981" : "var(--prism-muted)",
                        }}
                      >
                        {checked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                      </button>
                    </td>
                    <td>
                      <span className={`prism-tag ${sec.paper === "GA" ? "amber" : "blue"}`}>
                        {sec.code}
                      </span>
                    </td>
                    <td><strong>{sec.title}</strong></td>
                    <td style={{ maxWidth: 360, fontSize: 12.5 }} className="prism-muted">
                      {sec.officialDescription?.slice(0, 110)}
                      {sec.officialDescription?.length > 110 ? "..." : ""}
                    </td>
                    <td><strong>{sec.avgMarks}m</strong></td>
                    <td>
                      <span className="prism-tag purple">
                        {bp ? `${bp.mlPredicted2027Marks}m` : `${sec.avgMarks}m`}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-prism-glass btn-prism-sm"
                        disabled={loadingExam}
                        onClick={() =>
                          onStartExam({ field: activeField, mode: "section-drill", syllabusCode: sec.code })
                        }
                      >
                        Drill
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Attempts History */}
      {history?.length > 0 && (
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ margin: "0 0 12px" }}>Recent CBT Exam Attempts</h3>
          <div className="prism-table-wrap">
            <table className="prism-table">
              <thead>
                <tr>
                  <th>Attempt ID</th>
                  <th>Exam Title</th>
                  <th>Mode</th>
                  <th>Status</th>
                  <th>Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 8).map((h) => (
                  <tr key={h.attemptId}>
                    <td><code>{h.attemptId}</code></td>
                    <td>{h.title}</td>
                    <td><span className="prism-tag">{h.mode}</span></td>
                    <td>
                      <span className={`prism-tag ${h.status === "submitted" ? "green" : "amber"}`}>
                        {h.status}
                      </span>
                    </td>
                    <td>
                      {h.scoreSummary
                        ? `${h.scoreSummary.rawScore} / ${h.scoreSummary.maxKeyedMarks} (${h.scoreSummary.percentage}%)`
                        : "In Progress"}
                    </td>
                    <td>
                      <button
                        className="btn-prism-glass btn-prism-sm"
                        onClick={() => onNavigate("resume-attempt", h.attemptId)}
                      >
                        {h.status === "submitted" ? "View Scorecard" : "Resume Exam"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
