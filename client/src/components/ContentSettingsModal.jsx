import React, { useState } from "react";
import { Save, Settings, SlidersHorizontal, X } from "lucide-react";

export default function ContentSettingsModal({
  progress,
  onSave,
  onClose,
}) {
  const initCfg = progress?.contentSettings || {};
  const [candidateName, setCandidateName] = useState(progress?.candidateName || "John Smith");
  const [dailyGoalHours, setDailyGoalHours] = useState(progress?.dailyGoalHours ?? 4);
  const [defaultPaperView, setDefaultPaperView] = useState(initCfg.defaultPaperView || "pdf-omr");
  const [strictSyllabusOnly, setStrictSyllabusOnly] = useState(
    initCfg.strictSyllabusOnly !== undefined ? initCfg.strictSyllabusOnly : true
  );
  const [targetScore, setTargetScore] = useState(initCfg.targetScore ?? 68);
  const [paperFontSize, setPaperFontSize] = useState(initCfg.paperFontSize ?? 15);
  const [showConfidenceBadges, setShowConfidenceBadges] = useState(
    initCfg.showConfidenceBadges !== undefined ? initCfg.showConfidenceBadges : true
  );
  const [preferredTypes, setPreferredTypes] = useState(
    Array.isArray(initCfg.preferredTypes) ? initCfg.preferredTypes : ["MCQ", "MSQ", "NAT"]
  );
  const [saving, setSaving] = useState(false);

  const toggleType = (t) => {
    setPreferredTypes((prev) =>
      prev.includes(t)
        ? prev.length > 1
          ? prev.filter((x) => x !== t)
          : prev
        : [...prev, t]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave({
        candidateName,
        dailyGoalHours: Number(dailyGoalHours),
        contentSettings: {
          defaultPaperView,
          strictSyllabusOnly,
          targetScore: Number(targetScore),
          paperFontSize: Number(paperFontSize),
          showConfidenceBadges,
          preferredTypes,
        },
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(15, 23, 42, 0.55)",
        backdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "center",
        padding: 20,
      }}
    >
      <div
        className="glass-card prism-edge"
        style={{
          width: "100%",
          maxWidth: 620,
          maxHeight: "88vh",
          overflowY: "auto",
          padding: 24,
          background: "var(--glass-surface-strong)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Settings size={20} color="#0071e3" />
            <h2 style={{ margin: 0, fontSize: 20 }}>Content &amp; Study Preferences</h2>
          </div>
          <button className="prism-theme-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="prism-grid-2">
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: "block", marginBottom: 6 }}>
                Candidate Display Name
              </label>
              <input
                className="prism-input"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: "block", marginBottom: 6 }}>
                Daily Study Goal (Hours/Day)
              </label>
              <input
                className="prism-input"
                type="number"
                min={1}
                max={16}
                value={dailyGoalHours}
                onChange={(e) => setDailyGoalHours(e.target.value)}
              />
            </div>
          </div>

          <div className="prism-grid-2">
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: "block", marginBottom: 6 }}>
                Default Past Paper Layout
              </label>
              <select
                className="prism-select"
                value={defaultPaperView}
                onChange={(e) => setDefaultPaperView(e.target.value)}
              >
                <option value="pdf-omr">Original PDF (Full Screen) + Manual OMR Scorer</option>
                <option value="sheet">Parsed Paper Sheet + AI Solver</option>
                <option value="raw">Raw Extracted .TXT</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: "block", marginBottom: 6 }}>
                Target GATE Score ({targetScore} / 100)
              </label>
              <input
                type="range"
                min={30}
                max={95}
                value={targetScore}
                onChange={(e) => setTargetScore(e.target.value)}
                style={{ width: "100%", marginTop: 8, accentColor: "#0071e3" }}
              />
            </div>
          </div>

          <div className="glass-subcard" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
              <SlidersHorizontal size={15} color="#6366f1" /> Exam &amp; Question Filtering
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={strictSyllabusOnly}
                onChange={(e) => setStrictSyllabusOnly(e.target.checked)}
              />
              Strict GATE 2027 Syllabus Only (exclude out-of-syllabus questions)
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={showConfidenceBadges}
                onChange={(e) => setShowConfidenceBadges(e.target.checked)}
              />
              Show ML Topic Confidence Badges on Questions
            </label>

            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 4 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>Included Question Types:</span>
              {["MCQ", "MSQ", "NAT"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`prism-pill ${preferredTypes.includes(t) ? "active" : ""}`}
                  style={{ border: "1px solid var(--glass-border)", padding: "4px 12px" }}
                  onClick={() => toggleType(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div>
              <label style={{ fontSize: 12.5, fontWeight: 600 }}>
                Paper Sheet Font Size: {paperFontSize}px
              </label>
              <input
                type="range"
                min={13}
                max={18}
                value={paperFontSize}
                onChange={(e) => setPaperFontSize(e.target.value)}
                style={{ width: "100%", accentColor: "#6366f1" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <button className="btn-prism-glass" onClick={onClose}>
              Cancel
            </button>
            <button className="btn-prism-primary" disabled={saving} onClick={handleSave}>
              <Save size={15} />
              {saving ? "Saving..." : "Save Content Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
