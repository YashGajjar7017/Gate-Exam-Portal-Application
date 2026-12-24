import React, { useState } from "react";
import { CheckCircle2, Globe, Sparkles, Target, User } from "lucide-react";

const LANGUAGES = [
  "English",
  "Hindi",
  "Gujarati",
  "Tamil",
  "Telugu",
  "Marathi",
  "Bengali",
  "Kannada",
];

const GOALS = [
  "Top 100 AIR (IISc / IIT Bombay)",
  "Top 500 AIR (Old IIT M.Tech)",
  "PSU Qualification (70+ Marks)",
  "GATE Qualify & Concept Mastery",
];

export default function OnboardingModal({
  initialName = "John Smith",
  initialField = "CS",
  initialLanguage = "English",
  initialGoal = GOALS[1],
  fieldsList = [],
  onComplete,
}) {
  const [name, setName] = useState(initialName === "John Smith" ? "" : initialName);
  const [field, setField] = useState(initialField || "CS");
  const [language, setLanguage] = useState(initialLanguage || "English");
  const [goal, setGoal] = useState(initialGoal || GOALS[1]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onComplete({
        candidateName: name.trim() || "GATE Aspirant",
        selectedField: field,
        language,
        targetGoal: goal,
        onboardingCompleted: true,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 140,
        background: "rgba(2, 6, 23, 0.72)",
        backdropFilter: "blur(10px)",
        display: "grid",
        placeItems: "center",
        padding: 16,
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="glass-card prism-edge prism-page-enter"
        style={{ width: "min(540px, 100%)", padding: 26, display: "flex", flexDirection: "column", gap: 16 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="prism-tag blue">
            <Sparkles size={13} /> Welcome to ApexGate Studio
          </span>
          <span className="prism-tag purple">First-Time Setup</span>
        </div>

        <div>
          <h2 style={{ margin: "0 0 6px", fontSize: 22 }}>Personalize Your GATE 2027 Studio</h2>
          <p style={{ margin: 0, fontSize: 13 }} className="prism-muted">
            Answer a few quick questions and choose your preferred language. Your profile is saved permanently in the database.
          </p>
        </div>

        <div>
          <label style={{ fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <User size={13} /> Your Name
          </label>
          <input
            className="prism-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Yash Gajjar"
          />
        </div>

        <div className="prism-grid-2">
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <Globe size={13} /> Preferred Language
            </label>
            <select
              className="prism-input"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <Target size={13} /> Target GATE Branch
            </label>
            <select
              className="prism-input"
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              {(fieldsList.length > 0 ? fieldsList : [{ field: "CS", fieldName: "Computer Science & IT" }]).map((f) => (
                <option key={f.field} value={f.field}>
                  {f.field} — {f.fieldName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, fontWeight: 700, display: "block", marginBottom: 6 }}>
            Preparation Goal
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            {GOALS.map((g) => (
              <button
                key={g}
                type="button"
                className={`prism-pill ${goal === g ? "active" : ""}`}
                style={{ justifyContent: "flex-start", textAlign: "left", padding: "8px 10px", fontSize: 11.5 }}
                onClick={() => setGoal(g)}
              >
                {goal === g && <CheckCircle2 size={12} />}
                <span>{g}</span>
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-prism-primary" disabled={saving} style={{ width: "100%", padding: "11px 18px" }}>
          {saving ? "Saving Profile to Database..." : "Save & Launch ApexGate Studio"}
        </button>
      </form>
    </div>
  );
}
