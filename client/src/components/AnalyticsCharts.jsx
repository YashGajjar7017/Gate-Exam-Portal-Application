import React, { useState } from "react";
import { Award, BarChart3, Sliders, TrendingUp } from "lucide-react";

export default function AnalyticsCharts({ blueprint = [] }) {
  const [gaExpected, setGaExpected] = useState(11);
  const [csExpected, setCsExpected] = useState(48);
  const [hoveredCode, setHoveredCode] = useState(null);

  const totalMarks = gaExpected + csExpected;
  // Calibrated GATE CS Normalized Score formula approximation (Qualifying ~28.5, Top ~75+)
  const gateScore = Math.min(
    1000,
    Math.max(120, Math.round(350 + ((totalMarks - 28.5) / (76 - 28.5)) * (900 - 350)))
  );

  let airBand = "Below Qualifying Cutoff (~28.5 Marks)";
  let instituteBand = "Focus on PYQ Drilling & Conceptual Clarity";
  let bandColor = "#ef4444";

  if (totalMarks >= 74) {
    airBand = "AIR 1 – 80";
    instituteBand = "IISc Bengaluru / IIT Bombay / IIT Madras (Top CS)";
    bandColor = "#10b981";
  } else if (totalMarks >= 62) {
    airBand = "AIR 80 – 350";
    instituteBand = "Old IITs (IIT Delhi, Kanpur, Kharagpur, Roorkee)";
    bandColor = "#0071e3";
  } else if (totalMarks >= 50) {
    airBand = "AIR 350 – 1,200";
    instituteBand = "IIT Hyderabad, Guwahati, BHU, Top NITs";
    bandColor = "#6366f1";
  } else if (totalMarks >= 38) {
    airBand = "AIR 1,200 – 4,500";
    instituteBand = "NIT Trichy, Surathkal, Warangal / New IITs / IIITs";
    bandColor = "#0ea5e9";
  } else if (totalMarks >= 28.5) {
    airBand = "AIR 4,500 – 16,000 (GATE Qualified)";
    instituteBand = "State Govt / NITs / PSU Shortlists (with higher score)";
    bandColor = "#f59e0b";
  }

  const maxBar = Math.max(
    14,
    ...blueprint.map((b) => Math.max(b.officialTargetMarks || 0, b.mlPredicted2027Marks || 0))
  );

  return (
    <div className="prism-grid-2">
      {/* Chart 1: Interactive SVG 2027 ML Blueprint Bar Chart */}
      <div className="glass-card" style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 17 }}>
            <BarChart3 size={18} color="#0071e3" />
            GATE 2027 Weightage: Target vs ML Forecast
          </h3>
          <div style={{ display: "flex", gap: 10, fontSize: 11.5 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: "rgba(148,163,184,0.6)", display: "inline-block" }} />
              Official
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: "#0071e3", display: "inline-block" }} />
              ML 2027
            </span>
          </div>
        </div>

        <div style={{ width: "100%", overflowX: "auto" }}>
          <svg viewBox="0 0 640 245" style={{ width: "100%", height: "auto", minWidth: 440 }}>
            {[0, 5, 10, 15].map((tick) => {
              const y = 200 - (tick / maxBar) * 170;
              return (
                <g key={tick}>
                  <line x1="32" y1={y} x2="625" y2={y} stroke="rgba(148,163,184,0.25)" strokeDasharray="3,3" />
                  <text x="24" y={y + 4} fontSize="10" fill="currentColor" opacity="0.6" textAnchor="end">
                    {tick}m
                  </text>
                </g>
              );
            })}

            {blueprint.map((b, idx) => {
              const x0 = 42 + idx * 41.5;
              const hOff = ((b.officialTargetMarks || 0) / maxBar) * 170;
              const hMl = ((b.mlPredicted2027Marks || 0) / maxBar) * 170;
              const isHov = hoveredCode === b.code;
              return (
                <g
                  key={b.code}
                  onMouseEnter={() => setHoveredCode(b.code)}
                  onMouseLeave={() => setHoveredCode(null)}
                  style={{ cursor: "pointer" }}
                >
                  <rect
                    x={x0}
                    y={200 - hOff}
                    width="13"
                    height={Math.max(2, hOff)}
                    rx="3"
                    fill="rgba(148,163,184,0.55)"
                  />
                  <rect
                    x={x0 + 15}
                    y={200 - hMl}
                    width="13"
                    height={Math.max(2, hMl)}
                    rx="3"
                    fill={isHov ? "#6366f1" : "#0071e3"}
                  />
                  <text
                    x={x0 + 14}
                    y="218"
                    fontSize="9.5"
                    fontWeight={isHov ? "700" : "500"}
                    fill="currentColor"
                    opacity={isHov ? "1" : "0.75"}
                    textAnchor="middle"
                  >
                    {b.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ fontSize: 12.5, minHeight: 20 }} className="prism-muted">
          {hoveredCode
            ? (() => {
                const item = blueprint.find((x) => x.code === hoveredCode);
                return item
                  ? `${item.code} (${item.title}): Official ~${item.officialTargetMarks}m | ML 2027 Forecast: ${item.mlPredicted2027Marks}m (${item.historicalQuestions} PYQs)`
                  : "";
              })()
            : "Hover any bar to compare official syllabus target vs ML 25-year Ridge forecast."}
        </div>
      </div>

      {/* Chart 2: Interactive GATE 2027 Score & AIR Rank Predictor */}
      <div className="glass-card" style={{ padding: 22 }}>
        <h3 style={{ margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8, fontSize: 17 }}>
          <Sliders size={18} color="#6366f1" />
          GATE 2027 Score &amp; AIR Rank Predictor
        </h3>
        <p style={{ margin: "0 0 16px", fontSize: 13 }} className="prism-muted">
          Simulate your target GA + CS marks to estimate your normalized GATE Score (/1000) and All-India Rank admission tier.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>General Aptitude (GA) Target</span>
              <strong>{gaExpected} / 15 Marks</strong>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={gaExpected}
              onChange={(e) => setGaExpected(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#0071e3" }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>CS Core + Engg. Math Target</span>
              <strong>{csExpected} / 85 Marks</strong>
            </div>
            <input
              type="range"
              min="0"
              max="85"
              step="0.5"
              value={csExpected}
              onChange={(e) => setCsExpected(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#6366f1" }}
            />
          </div>
        </div>

        <div
          className="glass-subcard"
          style={{ marginTop: 18, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontSize: 11.5 }} className="prism-muted">Projected Raw Marks</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: bandColor }}>
                {totalMarks.toFixed(1)} <span style={{ fontSize: 14, opacity: 0.7 }}>/ 100</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11.5 }} className="prism-muted">Est. GATE Score</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>
                {gateScore} <span style={{ fontSize: 13, opacity: 0.7 }}>/ 1000</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
            <Award size={16} color={bandColor} />
            <strong style={{ fontSize: 14, color: bandColor }}>{airBand}</strong>
          </div>
          <div style={{ fontSize: 12.5 }} className="prism-muted">
            <TrendingUp size={13} style={{ verticalAlign: "middle", marginRight: 5 }} />
            {instituteBand}
          </div>
        </div>
      </div>
    </div>
  );
}
