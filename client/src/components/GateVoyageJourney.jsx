import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Anchor,
  ArrowDown,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  MonitorPlay,
  PackageCheck,
  Ship,
  Truck,
} from "lucide-react";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * clamp(t);
const seg = (p, start, end) => clamp((p - start) / Math.max(0.0001, end - start));

const VOYAGE_STAGES = [
  {
    id: 0,
    tag: "01 • Boat Edge",
    title: "All GATE Contents Ready at Bow Edge",
    desc: "You stand at the edge of the starter boat where every GATE 2027 subject, 25-year paper, syllabus lock, and ML predictor floats ready to board.",
    icon: Compass,
  },
  {
    id: 1,
    tag: "02 • Boarding Ship",
    title: "Boat Transfers You to the Knowledge Ship",
    desc: "As you scroll, your boat pulls alongside the flagship 35-branch vessel and transfers your study profile cleanly aboard the main deck.",
    icon: Ship,
  },
  {
    id: 2,
    tag: "03 • Docking Station",
    title: "Ship Enters the IITM Docking Station",
    desc: "The liner glides across liquid waves into the illuminated GATE Docking Terminal where gantry cranes prepare your syllabus payload.",
    icon: Anchor,
  },
  {
    id: 3,
    tag: "04 • Cargo Reveal",
    title: "Verified Cargo Crates Unloaded at Pier",
    desc: "All structured cargo — GA 15m, Core 85m, 3x Answer-Key Verified Sets & ML Blueprints — unpacks cleanly onto the dock platform.",
    icon: PackageCheck,
  },
  {
    id: 4,
    tag: "05 • Loading Truck",
    title: "Cargo Moves Directly Into Express Truck",
    desc: "The overhead crane slides your curated exam crates straight into the express transport truck bed for rapid mock dispatch.",
    icon: Truck,
  },
  {
    id: 5,
    tag: "06 • Delivered to You",
    title: "Truck Delivers Complete Studio Back to You",
    desc: "The express truck rolls along the glass highway right back to you with a calibrated 65-Question Official CBT Mock ready to launch.",
    icon: MonitorPlay,
  },
];

export default function GateVoyageJourney({
  activeField = "CS",
  fieldName = "Computer Science & IT",
  health,
  onStartExam,
  onScrollToHub,
}) {
  const sectionRef = useRef(null);
  const stageRefs = useRef([]);
  const [smoothP, setSmoothP] = useState(0);
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);

  useEffect(() => {
    let rafId = null;

    const computeScrollTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(260, el.offsetHeight - window.innerHeight * 0.65);
      const passed = clamp((-rect.top + window.innerHeight * 0.18) / totalScrollable);
      targetPRef.current = passed;
    };

    const tick = () => {
      const diff = targetPRef.current - currentPRef.current;
      if (Math.abs(diff) > 0.0008) {
        currentPRef.current += diff * 0.11;
        setSmoothP(currentPRef.current);
      } else if (currentPRef.current !== targetPRef.current) {
        currentPRef.current = targetPRef.current;
        setSmoothP(currentPRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    computeScrollTarget();
    window.addEventListener("scroll", computeScrollTarget, { passive: true });
    window.addEventListener("resize", computeScrollTarget, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", computeScrollTarget);
      window.removeEventListener("resize", computeScrollTarget);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const activeStageIdx = useMemo(() => {
    if (smoothP < 0.16) return 0;
    if (smoothP < 0.34) return 1;
    if (smoothP < 0.52) return 2;
    if (smoothP < 0.68) return 3;
    if (smoothP < 0.84) return 4;
    return 5;
  }, [smoothP]);

  const scrollToStage = (idx) => {
    const card = stageRefs.current[idx];
    if (card) {
      const top = card.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  // Liquid scroll-interpolated scene coordinates inside 820 x 290 SVG viewBox
  const p = smoothP;
  const boatX = lerp(65, 165, seg(p, 0.04, 0.24));
  const boatBobY = Math.sin(p * Math.PI * 10) * 3;
  const boatFade = 1 - seg(p, 0.36, 0.5);

  const shipX = lerp(245, 435, seg(p, 0.25, 0.52));
  const shipBobY = Math.sin(p * Math.PI * 8 + 1.2) * 2.5 * (1 - seg(p, 0.45, 0.56));

  // User position:
  // Stage 0: edge of boat -> Stage 1: transfers onto ship -> Stage 2: rides ship to dock
  // Stage 3-5: waits cleanly at final right-side finish platform to receive truck delivery!
  const userOnBoatX = boatX + 74;
  const userOnShipX = shipX + 66;
  const userX =
    p < 0.16
      ? userOnBoatX
      : p < 0.34
      ? lerp(userOnBoatX, userOnShipX, seg(p, 0.16, 0.32))
      : p < 0.54
      ? userOnShipX
      : p < 0.7
      ? lerp(userOnShipX, 742, seg(p, 0.54, 0.68))
      : 742;

  const userJumpArcY =
    p >= 0.16 && p <= 0.32
      ? -Math.sin(seg(p, 0.16, 0.32) * Math.PI) * 28
      : p >= 0.54 && p <= 0.68
      ? -Math.sin(seg(p, 0.54, 0.68) * Math.PI) * 18
      : 0;
  const userY = (p < 0.32 ? 194 + boatBobY : p < 0.54 ? 174 + shipBobY : 186) + userJumpArcY;

  // Cargo crate coordinates (appears inside ship -> lifts onto dock -> loads onto truck -> rides with truck to user)
  const cargoScale = lerp(0.5, 1, seg(p, 0.48, 0.6));
  const cargoOpacity = seg(p, 0.46, 0.56);
  const truckX =
    p < 0.82
      ? 572
      : lerp(572, 672, seg(p, 0.82, 0.98));

  const cargoX =
    p < 0.56
      ? shipX + 95
      : p < 0.68
      ? lerp(shipX + 95, 512, seg(p, 0.56, 0.66))
      : p < 0.82
      ? lerp(512, truckX + 18, seg(p, 0.68, 0.8))
      : truckX + 18;

  const cargoY =
    p < 0.56
      ? 162
      : p < 0.68
      ? 162 - Math.sin(seg(p, 0.56, 0.66) * Math.PI) * 34
      : p < 0.82
      ? lerp(162, 178, seg(p, 0.68, 0.8)) - Math.sin(seg(p, 0.68, 0.8) * Math.PI) * 28
      : 178;

  const craneHookX = cargoX + 20;
  const craneHookY = p < 0.82 ? cargoY - 8 : 138;
  const deliveryGlow = seg(p, 0.88, 1.0);
  const currentStage = VOYAGE_STAGES[activeStageIdx];

  return (
    <section ref={sectionRef} className="liquid-voyage-section">
      {/* Left Sticky Liquid Animation Canvas */}
      <div className="liquid-sticky-wrap">
        <div className="glass-card prism-edge liquid-stage-card">
          {/* Header Row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
            <div>
              <span className="prism-tag blue" style={{ fontSize: 11 }}>
                {currentStage.tag} • {activeField} Liquid Journey
              </span>
              <h2 style={{ margin: "6px 0 2px", fontSize: "clamp(18px, 2vw, 22px)", fontWeight: 800, letterSpacing: "-0.02em" }}>
                {currentStage.title}
              </h2>
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                type="button"
                className="btn-prism-glass btn-prism-sm"
                onClick={onScrollToHub}
              >
                Studio Hub <ArrowDown size={13} />
              </button>
              <button
                type="button"
                className="btn-prism-primary"
                style={{ padding: "7px 14px", fontSize: 12 }}
                onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
              >
                <MonitorPlay size={13} /> Launch CBT
              </button>
            </div>
          </div>

          {/* Interactive SVG Liquid Ocean + Dock + Highway Canvas */}
          <div className="liquid-canvas-box">
            <svg viewBox="0 0 820 290" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="liqSky" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
                  <stop offset="50%" stopColor="#6366f1" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.16" />
                </linearGradient>
                <linearGradient id="liqWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id="liqHull" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
                <linearGradient id="liqCargo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="820" height="290" fill="url(#liqSky)" />

              {/* Soft Prism Glow Orbs */}
              <circle cx={lerp(130, 680, p)} cy="74" r="56" fill="#38bdf8" opacity="0.16" />
              <circle cx={lerp(660, 220, p)} cy="62" r="44" fill="#a78bfa" opacity="0.16" />

              {/* Floating Content Pills around Boat Edge (Stage 1) */}
              <g opacity={1 - seg(p, 0.12, 0.28)} transform={`translate(0, ${Math.sin(p * 12) * 3})`}>
                <g transform="translate(26, 48)">
                  <rect width="118" height="26" rx="13" fill="rgba(255,255,255,0.88)" />
                  <text x="59" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">
                    Syllabus Lock 100m
                  </text>
                </g>
                <g transform="translate(154, 42)">
                  <rect width="104" height="26" rx="13" fill="rgba(255,255,255,0.88)" />
                  <text x="52" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4338ca">
                    {health?.counts?.totalPapersAllFields ?? 560} Papers
                  </text>
                </g>
                <g transform="translate(46, 84)">
                  <rect width="122" height="26" rx="13" fill="rgba(255,255,255,0.88)" />
                  <text x="61" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
                    ML Acc {(health?.mlAccuracy ? health.mlAccuracy * 100 : 92.7).toFixed(1)}%
                  </text>
                </g>
              </g>

              {/* Docking Station & Highway Deck (Right half: x=455..820) */}
              <g>
                {/* Pier / Dock Platform */}
                <rect x="458" y="206" width="362" height="20" rx="4" fill="#334155" />
                <rect x="458" y="206" width="362" height="4" fill="#38bdf8" opacity="0.65" />
                {/* Highway Lane markings */}
                <line x1="560" y1="216" x2="800" y2="216" stroke="#94a3b8" strokeDasharray="10 8" strokeWidth="1.5" opacity="0.7" />
                {/* Gantry Crane at Dock */}
                <rect x="488" y="96" width="10" height="110" rx="3" fill="#64748b" />
                <rect x="482" y="92" width="138" height="10" rx="4" fill="#94a3b8" />
                <line
                  x1={clamp(craneHookX, 495, 615)}
                  y1="102"
                  x2={clamp(craneHookX, 495, 615)}
                  y2={clamp(craneHookY, 108, 185)}
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  opacity={seg(p, 0.44, 0.56) * (1 - seg(p, 0.8, 0.86))}
                />
                <text x="498" y="84" fontSize="10" fontWeight="800" fill="#e2e8f0" letterSpacing="0.06em">
                  IITM DOCKING STATION
                </text>
              </g>

              {/* Liquid Animated Ocean Waves (Left water zone x=0..480) */}
              <g>
                <g className="liquid-wave-path-slow" opacity="0.55">
                  <path
                    d="M0 222 Q 45 212 90 222 T 180 222 T 270 222 T 360 222 T 450 222 T 540 222 T 630 222 T 720 222 T 810 222 T 900 222 T 990 222 L 990 295 L 0 295 Z"
                    fill="#38bdf8"
                  />
                </g>
                <g className="liquid-wave-path">
                  <path
                    d="M0 228 Q 50 218 100 228 T 200 228 T 300 228 T 400 228 T 500 228 T 600 228 T 700 228 T 800 228 T 900 228 T 1000 228 L 1000 295 L 0 295 Z"
                    fill="url(#liqWater)"
                  />
                </g>
                <rect x="458" y="226" width="362" height="64" fill="#1e293b" opacity="0.92" />
              </g>

              {/* Starter Boat (Stage 1 -> transfers user to ship) */}
              <g transform={`translate(${boatX}, ${212 + boatBobY})`} opacity={boatFade}>
                <path d="M0 0 L96 0 L82 18 L12 18 Z" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="1.5" />
                <rect x="18" y="-12" width="34" height="12" rx="4" fill="#ffffff" opacity="0.9" />
                <text x="35" y="-3" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0369a1">
                  BOAT
                </text>
              </g>

              {/* Cargo Liner Ship (Stage 2 -> sails to Dock Stage 3) */}
              <g transform={`translate(${shipX}, ${194 + shipBobY})`}>
                <path d="M0 10 L146 10 L132 34 L14 34 Z" fill="url(#liqHull)" stroke="#93c5fd" strokeWidth="1.5" />
                <rect x="20" y="-14" width="44" height="24" rx="5" fill="#f8fafc" />
                <rect x="26" y="-8" width="12" height="8" rx="2" fill="#0284c7" />
                <rect x="42" y="-8" width="12" height="8" rx="2" fill="#0284c7" />
                <rect x="74" y="-6" width="54" height="16" rx="3" fill="rgba(56,189,248,0.28)" stroke="#7dd3fc" />
                <text x="101" y="5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                  GATE SHIP
                </text>
              </g>

              {/* Express Delivery Truck (Stage 5 receives cargo -> Stage 6 drives to user) */}
              <g transform={`translate(${truckX}, 178)`}>
                {/* Flatbed + Trailer Frame */}
                <rect x="0" y="14" width="64" height="10" rx="3" fill="#475569" />
                {/* Truck Cab */}
                <path d="M64 4 L88 4 L96 14 L96 26 L64 26 Z" fill="#0071e3" stroke="#93c5fd" strokeWidth="1.2" />
                <rect x="70" y="7" width="15" height="8" rx="2" fill="#e0f2fe" />
                {/* Wheels */}
                <circle cx="16" cy="27" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="48" cy="27" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="82" cy="27" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                <text x="30" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#cbd5e1">
                  EXPRESS TRUCK
                </text>
              </g>

              {/* GATE Cargo Crates (Moves Ship -> Dock -> Truck -> User) */}
              <g
                transform={`translate(${cargoX}, ${cargoY}) scale(${cargoScale})`}
                opacity={cargoOpacity}
              >
                <rect x="0" y="-12" width="44" height="24" rx="5" fill="url(#liqCargo)" stroke="#ffffff" strokeWidth="1.5" />
                <text x="22" y="3" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#082f49">
                  CARGO
                </text>
              </g>

              {/* User Figure (Boat Edge -> Ship -> Finish Gate receiving Truck) */}
              <g transform={`translate(${userX}, ${userY})`}>
                {/* Arrival halo when Truck returns to User */}
                {deliveryGlow > 0.05 && (
                  <circle cx="0" cy="-6" r={22 + deliveryGlow * 8} fill="#10b981" opacity={deliveryGlow * 0.25} />
                )}
                {/* Head */}
                <circle cx="0" cy="-16" r="6" fill="#fde68a" stroke="#ffffff" strokeWidth="1.5" />
                {/* Body */}
                <rect x="-5" y="-9" width="10" height="14" rx="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" />
                {/* Legs */}
                <line x1="-2.5" y1="5" x2="-3.5" y2="14" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="2.5" y1="5" x2="3.5" y2="14" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="-18" y="-34" width="36" height="13" rx="6" fill="#0f172a" opacity="0.82" />
                <text x="0" y="-25" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#7dd3fc">
                  YOU
                </text>
              </g>

              {/* Delivery Finish Flag at Stage 6 */}
              <g transform="translate(768, 152)" opacity={0.45 + deliveryGlow * 0.55}>
                <line x1="0" y1="0" x2="0" y2="54" stroke="#94a3b8" strokeWidth="2.5" />
                <rect x="0" y="0" width="38" height="18" rx="4" fill={deliveryGlow > 0.6 ? "#10b981" : "#6366f1"} />
                <text x="19" y="12" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
                  READY
                </text>
              </g>
            </svg>
          </div>

          {/* Interactive Stage Progress Dots & Scrub Bar */}
          <div style={{ marginTop: 14 }}>
            <div className="prism-progress-track" style={{ height: 6, marginBottom: 10 }}>
              <div className="prism-progress-fill" style={{ width: `${Math.max(8, Math.round(p * 100))}%` }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              {VOYAGE_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className={`prism-pill ${activeStageIdx === idx ? "active" : ""}`}
                  style={{ fontSize: 11, padding: "4px 10px" }}
                >
                  {idx < activeStageIdx && <CheckCircle2 size={11} />}
                  {st.tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Sandwich Layers Revealed One-by-One on Scroll */}
      <div className="sandwich-stack">
        {VOYAGE_STAGES.map((st, idx) => {
          const Icon = st.icon;
          const stateClass =
            idx === activeStageIdx ? "active" : idx < activeStageIdx ? "passed" : "upcoming";
          return (
            <div
              key={st.id}
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              onClick={() => scrollToStage(idx)}
              className={`sandwich-card ${stateClass}`}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                <span className={`prism-tag ${idx === activeStageIdx ? "blue" : idx < activeStageIdx ? "green" : ""}`}>
                  <Icon size={12} /> {st.tag}
                </span>
                {idx === activeStageIdx && (
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8" }}>Active Layer</span>
                )}
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 15.5, fontWeight: 700 }}>{st.title}</h3>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55 }} className="prism-muted">
                {st.desc}
              </p>
            </div>
          );
        })}

        {/* Compact Action Card at End of Sandwich Stack */}
        <div className="sandwich-card active" style={{ textAlign: "center", padding: "16px 18px" }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            <Brain size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
            Complete GATE 2027 Workspace Awaits Below
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" className="btn-prism-primary" style={{ padding: "7px 14px", fontSize: 12 }} onClick={onScrollToHub}>
              <BookOpen size={13} /> Open Studio Container
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
