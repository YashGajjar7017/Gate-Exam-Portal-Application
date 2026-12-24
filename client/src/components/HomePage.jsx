import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  Crown,
  History,
  Layers,
  MonitorPlay,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import GateVoyageJourney from "./GateVoyageJourney";
import LicenseCard from "./LicenseCard";

const PREP_PROCEDURE = [
  {
    id: "step-1",
    phase: "Phase 1",
    title: "Strict Syllabus Boundary Lock",
    duration: "Week 1",
    summary: "Stay 100% inside the official GATE 2027 syllabus (15m GA + 85m Core) — zero out-of-syllabus waste.",
    actionLabel: "Syllabus",
    tab: "syllabus",
  },
  {
    id: "step-2",
    phase: "Phase 2",
    title: "Core Concepts & Formula Mastery",
    duration: "Weeks 2–14",
    summary: "Build high-yield fundamentals sequentially and lock key equations in your Formula Vault.",
    actionLabel: "Vault",
    tab: "vault",
  },
  {
    id: "step-3",
    phase: "Phase 3",
    title: "25-Year Paper Archive & Solver",
    duration: "Weeks 15–20",
    summary: "Practice authentic past papers side-by-side with step-by-step solutions and answer-key verification.",
    actionLabel: "Papers",
    tab: "papers",
  },
  {
    id: "step-4",
    phase: "Phase 4",
    title: "ML Blueprint & Rank Calibration",
    duration: "Weeks 21–24",
    summary: "Prioritize high-weightage ML-predicted sections and eliminate weak-topic negative marking.",
    actionLabel: "ML Lab",
    tab: "ml",
  },
  {
    id: "step-5",
    phase: "Phase 5",
    title: "180-Min Official CBT Simulation",
    duration: "Final 4 Weeks",
    summary: "Simulate the exact 65-question, 100-mark IIT Madras Exam Center environment under timed pacing.",
    actionLabel: "Start CBT",
    actionType: "start-ml-mock",
  },
];

const FREE_FEATURES = [
  "IIT Madras 65-Question Official CBT Simulator",
  "Strict Official GATE 2027 Syllabus Boundary",
  "25-Year Paper Archive & Split-Pane Reader",
  "Live Study Clock & Persistent Backend Calendar",
];

const PAID_FEATURES = [
  "Full 35-Branch GATE Corpus (560+ Papers, 27,700+ Qs)",
  "Unlimited 3x Answer-Key Verified Step-by-Step Solutions",
  "5-Algorithm ML Blueprint Forecast & AIR Rank Simulator",
  "Cloud Vercel License Verification, Credits & Priority Sync",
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
  const [homeTab, setHomeTab] = useState("procedure"); // procedure | contents | attempts
  const [contentFilter, setContentFilter] = useState("ALL"); // ALL | GA | CORE

  const sections = syllabus?.sections || [];
  const blueprintMap = useMemo(
    () => new Map((mlMetrics?.blueprint2027 || []).map((b) => [b.code, b])),
    [mlMetrics]
  );
  const completedSteps = new Set(progress?.completedSteps || []);
  const completedTopics = new Set(progress?.completedTopics || []);

  const stepPct = Math.round((completedSteps.size / PREP_PROCEDURE.length) * 100);
  const topicPct = sections.length
    ? Math.round((completedTopics.size / sections.length) * 100)
    : 0;

  const filteredSections = useMemo(() => {
    if (contentFilter === "GA") return sections.filter((s) => s.paper === "GA");
    if (contentFilter === "CORE") return sections.filter((s) => s.paper !== "GA");
    return sections;
  }, [sections, contentFilter]);

  const isPaid = Boolean(license?.verified);

  const scrollToHub = () => {
    document.getElementById("home-studio-hub")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      {/* Scroll-Driven Liquid Voyage + Sandwich Animation Layers */}
      <GateVoyageJourney
        activeField={activeField}
        fieldName={fieldName}
        health={health}
        onStartExam={onStartExam}
        onScrollToHub={scrollToHub}
      />

      {/* ONE UNIFIED BIG HOME STUDIO CONTAINER */}
      <section id="home-studio-hub" className="glass-card prism-edge unified-home-shell prism-page-enter">
        {/* Top Studio Hero & Candidate Readiness */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 22,
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 500px", minWidth: 0 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
              <span className="prism-tag blue">
                <ShieldCheck size={13} /> GATE 2027 [{activeField}] Studio Hub
              </span>
              <span className={`prism-tag ${isPaid ? "green" : "amber"}`}>
                {isPaid ? <Crown size={12} /> : <Sparkles size={12} />}
                Current Plan: {isPaid ? "Paid Pro Active" : "Free Tier"}
              </span>
            </div>

            <h1
              style={{
                margin: "0 0 8px",
                fontSize: "clamp(24px, 2.7vw, 31px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              {fieldName} Command Center
            </h1>

            <p style={{ margin: "0 0 16px", fontSize: 13.5, lineHeight: 1.55, maxWidth: 640 }} className="prism-muted">
              Everything unified in one glass workspace: launch authentic CBT mocks, review preparation steps, track subject coverage, and manage your subscription plan.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <button
                className="btn-prism-primary"
                disabled={loadingExam}
                onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
              >
                <MonitorPlay size={15} />
                {loadingExam ? "Preparing Exam..." : `Launch 65-Q ${activeField} CBT Mock`}
              </button>
              <button
                className="btn-prism-glass"
                disabled={loadingExam}
                onClick={() => onStartExam({ field: activeField, mode: "verified-mock" })}
              >
                <Play size={14} /> Verified Keyed Mock
              </button>
              <button className="btn-prism-glass" onClick={() => onNavigate("papers")}>
                <BookOpen size={14} /> Past Papers
              </button>
              <button className="btn-prism-glass" onClick={() => onNavigate("vault")}>
                <Zap size={14} /> 5-Min Blitz
              </button>
            </div>
          </div>

          <div className="glass-subcard" style={{ padding: "16px 18px", flex: "0 1 285px", minWidth: 245 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }} className="prism-muted">
                Candidate Readiness
              </span>
              <span className="prism-tag blue">{activeField}</span>
            </div>
            <input
              className="prism-input"
              style={{ padding: "8px 12px", marginBottom: 12 }}
              value={progress?.candidateName || "John Smith"}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Candidate Name"
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span className="prism-muted">Roadmap Phases</span>
              <strong>{completedSteps.size}/{PREP_PROCEDURE.length} ({stepPct}%)</strong>
            </div>
            <div className="prism-progress-track" style={{ marginBottom: 10 }}>
              <div className="prism-progress-fill" style={{ width: `${stepPct}%` }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span className="prism-muted">Subjects Covered</span>
              <strong>{completedTopics.size}/{sections.length || 14} ({topicPct}%)</strong>
            </div>
            <div className="prism-progress-track">
              <div className="prism-progress-fill" style={{ width: `${topicPct}%` }} />
            </div>
          </div>
        </div>

        {/* Integrated 4 Stat Sub-Cards */}
        <div className="prism-grid-4 prism-stagger">
          <div className="glass-subcard glass-subcard-hover" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 600 }} className="prism-muted">In-Syllabus Qs</span>
              <Target size={16} color="#0071e3" />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, margin: "5px 0 2px" }}>
              {health?.counts?.inSyllabusQuestions ?? "—"}
            </div>
            <div style={{ fontSize: 11.5, color: "#10b981", fontWeight: 600 }}>
              {health?.counts?.outOfSyllabusFiltered ?? 0} outside syllabus blocked
            </div>
          </div>

          <div className="glass-subcard glass-subcard-hover" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 600 }} className="prism-muted">Exam Blueprint</span>
              <Clock size={16} color="#6366f1" />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, margin: "5px 0 2px" }}>65 Qs / 180m</div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              15m Aptitude + 85m {activeField}
            </div>
          </div>

          <div className="glass-subcard glass-subcard-hover" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 600 }} className="prism-muted">ML Classifier CV</span>
              <Cpu size={16} color="#0ea5e9" />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, margin: "5px 0 2px" }}>
              {health?.mlAccuracy ? `${(health.mlAccuracy * 100).toFixed(1)}%` : "—"}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              Macro-F1: {health?.mlMacroF1 ? `${(health.mlMacroF1 * 100).toFixed(1)}%` : "—"}
            </div>
          </div>

          <div className="glass-subcard glass-subcard-hover" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 600 }} className="prism-muted">Keyed &amp; Audited</span>
              <Award size={16} color="#10b981" />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, margin: "5px 0 2px" }}>
              {verificationReport?.totalKeyedQuestions ?? history?.length ?? 0}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              {history?.length ?? 0} saved CBT attempt(s)
            </div>
          </div>
        </div>

        {/* Subscription Tiers Container (Free Current vs Paid Pro Upgrade) */}
        <div id="subscription-panel" className="glass-subcard" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Subscription &amp; Plan Benefits</h3>
              <p style={{ margin: "3px 0 0", fontSize: 12.5 }} className="prism-muted">
                Compare what is included in your current Free tier versus upgrading to Paid Pro with a verified license key.
              </p>
            </div>
            <span className={`prism-tag ${isPaid ? "green" : "amber"}`}>
              {isPaid ? "Active: Paid Pro Subscription" : "Current Plan: Free Tier"}
            </span>
          </div>

          <div className="sub-plan-grid">
            <div className="sub-tier-card">
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>Free Edition</strong>
                  <span className={`prism-tag ${!isPaid ? "green" : ""}`}>
                    {!isPaid ? "Current Plan" : "Included"}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, marginBottom: 10 }} className="prism-muted">
                  Core exam simulation and study clock tracking ready out of the box.
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {FREE_FEATURES.map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
                      <Check size={14} color="#10b981" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600 }} className="prism-muted">
                Price: ₹0 / Free Forever
              </div>
            </div>

            <div className="sub-tier-card pro">
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <strong style={{ fontSize: 15, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Crown size={15} color="#f59e0b" /> Paid Pro Subscription
                  </strong>
                  <span className={`prism-tag ${isPaid ? "green" : "purple"}`}>
                    {isPaid ? "Active Now" : "Unlock with Key"}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, marginBottom: 10 }} className="prism-muted">
                  Full 35-field AI prep suite, triple-verified keys, and cloud license credits.
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {PAID_FEATURES.map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
                      <Check size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: isPaid ? "#10b981" : "var(--prism-accent)" }}>
                {isPaid
                  ? `Verified • ${license?.credits ?? 0} Credits Available`
                  : "Enter your LIENCE_Key / AUTH_Key below to unlock Paid Pro"}
              </div>
            </div>
          </div>

          <LicenseCard license={license} history={history} onVerify={onVerifyLicense} />
        </div>

        {/* Segmented Preparation Procedure / Subject Contents / Attempts */}
        <div className="glass-subcard" style={{ padding: "18px 20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div className="prism-segmented">
              <button
                className={`prism-pill ${homeTab === "procedure" ? "active" : ""}`}
                onClick={() => setHomeTab("procedure")}
              >
                <Sparkles size={13} /> Preparation Procedure ({completedSteps.size}/5)
              </button>
              <button
                className={`prism-pill ${homeTab === "contents" ? "active" : ""}`}
                onClick={() => setHomeTab("contents")}
              >
                <Layers size={13} /> Subject Contents ({sections.length})
              </button>
              <button
                className={`prism-pill ${homeTab === "attempts" ? "active" : ""}`}
                onClick={() => setHomeTab("attempts")}
              >
                <History size={13} /> Recent Attempts ({history?.length ?? 0})
              </button>
            </div>

            {homeTab === "contents" && (
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {["ALL", "GA", "CORE"].map((f) => (
                  <button
                    key={f}
                    className={`prism-pill ${contentFilter === f ? "active" : ""}`}
                    style={{ padding: "5px 11px", fontSize: 11.5 }}
                    onClick={() => setContentFilter(f)}
                  >
                    {f === "ALL" ? "All Sections" : f === "GA" ? "Aptitude (GA)" : `${activeField} Core`}
                  </button>
                ))}
                <button className="btn-prism-glass btn-prism-sm" onClick={() => onNavigate("syllabus")}>
                  Full Syllabus <ArrowRight size={12} />
                </button>
              </div>
            )}
          </div>

          {homeTab === "procedure" && (
            <div key="procedure" className="prism-page-enter prism-grid-2 prism-stagger">
              {PREP_PROCEDURE.map((step) => {
                const done = completedSteps.has(step.id);
                return (
                  <div
                    key={step.id}
                    className="glass-subcard glass-subcard-hover"
                    style={{
                      padding: "14px 16px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 10,
                      borderColor: done ? "rgba(16, 185, 129, 0.45)" : undefined,
                    }}
                  >
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <button
                        onClick={() => onToggleStep(step.id)}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          padding: 2,
                          color: done ? "#10b981" : "var(--prism-muted)",
                          flexShrink: 0,
                        }}
                        title="Mark phase complete"
                      >
                        {done ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                      </button>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                          <span className="prism-tag blue">{step.phase}</span>
                          <span className="prism-tag">{step.duration}</span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 14, textDecoration: done ? "line-through" : "none" }}>
                          {step.title}
                        </div>
                        <p style={{ margin: "4px 0 0", fontSize: 12.5, lineHeight: 1.5 }} className="prism-muted">
                          {step.summary}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <button
                        className="btn-prism-glass btn-prism-sm"
                        onClick={() =>
                          step.actionType === "start-ml-mock"
                            ? onStartExam({ field: activeField, mode: "ml-mock-2027" })
                            : onNavigate(step.tab)
                        }
                      >
                        {step.actionLabel} <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {homeTab === "contents" && (
            <div key="contents" className="prism-page-enter prism-grid-2 prism-stagger">
              {filteredSections.map((sec) => {
                const bp = blueprintMap.get(sec.code);
                const checked = completedTopics.has(sec.code);
                return (
                  <div
                    key={sec.code}
                    className="glass-subcard glass-subcard-hover"
                    style={{
                      padding: "13px 15px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      borderColor: checked ? "rgba(16, 185, 129, 0.45)" : undefined,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, minWidth: 0, flex: 1 }}>
                      <button
                        onClick={() => onToggleTopic(sec.code)}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          padding: 2,
                          color: checked ? "#10b981" : "var(--prism-muted)",
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                        title="Mark subject covered"
                      >
                        {checked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                      </button>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 3 }}>
                          <span className={`prism-tag ${sec.paper === "GA" ? "amber" : "blue"}`}>{sec.code}</span>
                          <span className="prism-tag purple">
                            {bp ? `${bp.mlPredicted2027Marks}m` : `${sec.avgMarks}m`}
                          </span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>{sec.title}</div>
                        <div
                          style={{
                            fontSize: 12,
                            marginTop: 2,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                          }}
                          className="prism-muted"
                        >
                          {sec.officialDescription}
                        </div>
                      </div>
                    </div>
                    <button
                      className="btn-prism-glass btn-prism-sm"
                      disabled={loadingExam}
                      onClick={() =>
                        onStartExam({ field: activeField, mode: "section-drill", syllabusCode: sec.code })
                      }
                    >
                      Drill
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {homeTab === "attempts" && (
            <div key="attempts" className="prism-page-enter">
              {history?.length > 0 ? (
                <div className="prism-table-wrap">
                  <table className="prism-table">
                    <thead>
                      <tr>
                        <th>Attempt</th>
                        <th>Exam Title</th>
                        <th>Mode</th>
                        <th>Status</th>
                        <th>Score</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.slice(0, 10).map((h) => (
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
                              {h.status === "submitted" ? "Scorecard" : "Resume"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="glass-subcard" style={{ padding: 26, textAlign: "center" }}>
                  <p style={{ margin: "0 0 12px", fontSize: 13.5 }} className="prism-muted">
                    No CBT exam attempts recorded yet for {activeField}.
                  </p>
                  <button
                    className="btn-prism-primary"
                    disabled={loadingExam}
                    onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
                  >
                    <MonitorPlay size={15} /> Launch First {activeField} Mock
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
