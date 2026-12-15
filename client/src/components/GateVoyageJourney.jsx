import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Anchor,
  ArrowDown,
  CheckCircle2,
  Compass,
  Eye,
  MonitorPlay,
  PackageCheck,
  Ship,
  Truck,
} from "lucide-react";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * clamp(t);
const smoothstep = (t) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const seg = (p, start, end) => smoothstep((p - start) / Math.max(0.0001, end - start));

const VOYAGE_STAGES = [
  {
    id: 0,
    tag: "01 • Boat Edge POV",
    title: "Standing on the Boat Edge — All GATE Contents On Deck",
    desc: "From your first-person 3D perspective on the starter boat bow, explore the official GATE 2027 syllabus lock, 25-year papers, and live ML predictor across 3D liquid waves.",
    icon: Compass,
  },
  {
    id: 1,
    tag: "02 • Boat to Ship",
    title: "Gliding Across 3D Waves to Board the Flagship Vessel",
    desc: "The camera sweeps forward alongside your boat as it docks beside the multi-deck GATE 2027 Cargo Ship — stepping your study profile aboard.",
    icon: Ship,
  },
  {
    id: 2,
    tag: "03 • Docking Station",
    title: "Approaching the 3D IITM Harbor Docking Station",
    desc: "Looking down the 3D bow deck as the liner enters the illuminated port terminal, aligning cleanly beneath the towering gantry crane.",
    icon: Anchor,
  },
  {
    id: 3,
    tag: "04 • Cargo Showcase",
    title: "3D Cargo Unloaded — Syllabus, Papers & Verified Keys",
    desc: "The 3D crane hoists glowing cargo containers out of the ship hold onto the illuminated pier — packed with verified answers and step solutions.",
    icon: PackageCheck,
  },
  {
    id: 4,
    tag: "05 • Cargo to Truck",
    title: "Loading 3D Containers Directly Into the Express Truck",
    desc: "Camera orbits onto the dockside highway lane as the crane lowers every calibrated cargo crate straight into the waiting 3D Express Truck.",
    icon: Truck,
  },
  {
    id: 5,
    tag: "06 • Delivered to You",
    title: "Express Truck Drives Back to You — Ready for CBT Launch",
    desc: "The 3D truck surges along the glowing glass highway right back to your finish gate, delivering a calibrated 65-Question GATE 2027 Exam Center.",
    icon: MonitorPlay,
  },
];

// True 3D perspective camera projection with yaw & pitch rotation
function project3D(wx, wy, wz, cam, w, h) {
  const dx = wx - cam.x;
  const dy = wy - cam.y;
  const dz = wz - cam.z;

  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const rx = dx * cy - dz * sy;
  const rz1 = dx * sy + dz * cy;

  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  const ry = dy * cp - rz1 * sp;
  const rz = dy * sp + rz1 * cp;

  if (rz < 12) return null;
  const fov = Math.min(w, h) * 0.92;
  const scale = fov / rz;
  return {
    x: w * 0.5 + rx * scale,
    y: h * 0.52 - ry * scale,
    z: rz,
    scale,
  };
}

function drawPoly3D(ctx, pts3D, cam, w, h, fill, stroke = null, lineWidth = 1) {
  const proj = pts3D.map((p) => project3D(p[0], p[1], p[2], cam, w, h));
  if (proj.some((p) => !p)) return null;
  ctx.beginPath();
  ctx.moveTo(proj[0].x, proj[0].y);
  for (let i = 1; i < proj.length; i++) ctx.lineTo(proj[i].x, proj[i].y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  return proj;
}

function drawBox3D(ctx, cx, cy, cz, sx, sy, sz, cam, w, h, colors) {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
  const v = [
    [cx - hx, cy - hy, cz - hz], // 0
    [cx + hx, cy - hy, cz - hz], // 1
    [cx + hx, cy + hy, cz - hz], // 2
    [cx - hx, cy + hy, cz - hz], // 3
    [cx - hx, cy - hy, cz + hz], // 4
    [cx + hx, cy - hy, cz + hz], // 5
    [cx + hx, cy + hy, cz + hz], // 6
    [cx - hx, cy + hy, cz + hz], // 7
  ];

  const faces = [
    { pts: [v[3], v[2], v[6], v[7]], color: colors.top },
    { pts: [v[0], v[1], v[2], v[3]], color: colors.front },
    { pts: [v[1], v[5], v[6], v[2]], color: colors.side },
    { pts: [v[0], v[4], v[7], v[3]], color: colors.side },
    { pts: [v[4], v[5], v[6], v[7]], color: colors.back || colors.front },
  ];

  // Painter's depth sort per face
  faces.sort((a, b) => {
    const za = a.pts.reduce((s, p) => s + p[2] - cam.z, 0) / 4;
    const zb = b.pts.reduce((s, p) => s + p[2] - cam.z, 0) / 4;
    return zb - za;
  });

  for (const f of faces) {
    drawPoly3D(ctx, f.pts, cam, w, h, f.color, colors.stroke || "rgba(255,255,255,0.28)", 1);
  }
}

export default function GateVoyageJourney({
  activeField = "CS",
  fieldName = "Computer Science & IT",
  health,
  onStartExam,
  onScrollToHub,
}) {
  const runwayRef = useRef(null);
  const canvasRef = useRef(null);
  const [smoothP, setSmoothP] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
      targetPRef.current = clamp((-rect.top + 60) / totalScrollable);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Continuous 60fps 3D perspective render + liquid scroll interpolation
  useEffect(() => {
    let rafId = null;
    let lastTs = performance.now();

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      timeRef.current += dt;

      const diff = targetPRef.current - currentPRef.current;
      currentPRef.current += diff * 0.11;
      const p = currentPRef.current;
      if (Math.abs(diff) > 0.0005) {
        setSmoothP(p);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (w > 0 && h > 0) {
          if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
          }
          const ctx = canvas.getContext("2d");
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          render3DScene(ctx, w, h, p, timeRef.current, mouseRef.current);
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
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
    const el = runwayRef.current;
    if (!el) return;
    const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
    const targetFrac = [0.05, 0.24, 0.43, 0.6, 0.76, 0.96][idx] ?? 0;
    const absTop = el.getBoundingClientRect().top + window.scrollY - 60 + targetFrac * totalScrollable;
    window.scrollTo({ top: Math.max(0, absTop), behavior: "smooth" });
  };

  const currentStage = VOYAGE_STAGES[activeStageIdx];
  const StageIcon = currentStage.icon;

  return (
    <section ref={runwayRef} className="cinema-voyage-runway">
      <div
        className="cinema-sticky-viewport"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          mouseRef.current = { x: nx, y: ny };
          setMouseTilt({ x: nx, y: ny });
        }}
        onMouseLeave={() => {
          mouseRef.current = { x: 0, y: 0 };
          setMouseTilt({ x: 0, y: 0 });
        }}
      >
        {/* Full-Screen 3D Perspective Canvas */}
        <canvas ref={canvasRef} className="cinema-canvas-3d" />

        {/* On-Image Top HUD (Content directly over 3D scene — zero side textarea!) */}
        <div className="cinema-hud-top">
          <div
            className="cinema-glass-overlay"
            style={{
              transform: `perspective(1100px) rotateX(${(-mouseTilt.y * 2.2).toFixed(2)}deg) rotateY(${(mouseTilt.x * 2.5).toFixed(2)}deg)`,
            }}
          >
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
              <span className="prism-tag blue" style={{ color: "#bae6fd", borderColor: "rgba(56,189,248,0.45)" }}>
                <StageIcon size={12} /> {currentStage.tag}
              </span>
              <span className="prism-tag purple" style={{ color: "#ddd6fe", borderColor: "rgba(167,139,250,0.4)" }}>
                <Eye size={12} /> 3D User Perspective • {activeField}
              </span>
            </div>
            <h1 style={{ margin: "0 0 6px", fontSize: "clamp(19px, 2.3vw, 27px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.18 }}>
              {currentStage.title}
            </h1>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "rgba(226, 232, 240, 0.90)" }}>
              {currentStage.desc}
            </p>
          </div>

          {/* Right Top Floating Telemetry Pills over the Image */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", pointerEvents: "auto" }}>
            <button
              type="button"
              className="btn-prism-glass btn-prism-sm"
              style={{ background: "rgba(15, 23, 42, 0.66)", color: "#e2e8f0", borderColor: "rgba(148,163,184,0.35)" }}
              onClick={onScrollToHub}
            >
              Skip to Studio Hub <ArrowDown size={13} />
            </button>
            <button
              type="button"
              className="btn-prism-primary"
              style={{ padding: "7px 15px", fontSize: 12.5 }}
              onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
            >
              <MonitorPlay size={14} /> Launch {activeField} CBT
            </button>
          </div>
        </div>

        {/* Floating On-Image 3D Context Callout Chips */}
        <div className="cinema-callout-layer">
          {activeStageIdx === 0 && (
            <>
              <div className="cinema-3d-chip" style={{ left: "14%", bottom: "26%", transform: `translateY(${Math.sin(smoothP * 18) * 5}px)` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#7dd3fc" }}>ON BOAT DECK</div>
                <div style={{ fontSize: 12.5, fontWeight: 700 }}>{fieldName} • 100 Marks Syllabus</div>
              </div>
              <div className="cinema-3d-chip" style={{ right: "14%", bottom: "32%", transform: `translateY(${Math.cos(smoothP * 16) * 5}px)` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#c4b5fd" }}>CORPUS LOADED</div>
                <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                  {health?.counts?.totalPapersAllFields ?? 560} Papers • ML {(health?.mlAccuracy ? health.mlAccuracy * 100 : 92.7).toFixed(1)}%
                </div>
              </div>
            </>
          )}
          {activeStageIdx === 1 && (
            <div className="cinema-3d-chip" style={{ left: "50%", top: "40%", transform: "translate(-50%, -50%)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8" }}>BOARDING VESSEL</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Transferring {activeField} Study Kit to Flagship Ship</div>
            </div>
          )}
          {activeStageIdx === 2 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>HARBOR ALIGNMENT</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Docking at IITM GATE 2027 Terminal</div>
            </div>
          )}
          {activeStageIdx === 3 && (
            <div className="cinema-3d-chip" style={{ right: "14%", top: "42%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6ee7b7" }}>CARGO REVEALED</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>GA 15m + Core 85m + 3x Verified Keys</div>
            </div>
          )}
          {activeStageIdx === 4 && (
            <div className="cinema-3d-chip" style={{ left: "52%", top: "38%", transform: "translateX(-50%)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#fcd34d" }}>TRUCK LOADING</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Cargo Locked onto Express Delivery Truck</div>
            </div>
          )}
          {activeStageIdx === 5 && (
            <div className="cinema-3d-chip" style={{ left: "50%", top: "42%", transform: "translate(-50%, -50%)", borderColor: "rgba(16,185,129,0.75)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>DELIVERY COMPLETE</div>
              <div style={{ fontSize: 13.5, fontWeight: 800 }}>Full {activeField} CBT Center Delivered Back to You!</div>
            </div>
          )}
        </div>

        {/* Bottom On-Image Glass Progress & Stage Selector */}
        <div className="cinema-hud-bottom">
          <div className="prism-progress-track" style={{ height: 5, marginBottom: 10, background: "rgba(255,255,255,0.14)" }}>
            <div className="prism-progress-fill" style={{ width: `${Math.max(6, Math.round(smoothP * 100))}%` }} />
          </div>
          <div className="cinema-sandwich-dots">
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {VOYAGE_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className={`prism-pill ${activeStageIdx === idx ? "active" : ""}`}
                  style={{
                    fontSize: 11.5,
                    padding: "5px 11px",
                    color: activeStageIdx === idx ? "#fff" : "rgba(226,232,240,0.82)",
                  }}
                >
                  {idx < activeStageIdx && <CheckCircle2 size={11} />}
                  {st.tag}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 11.5, color: "rgba(186,230,253,0.85)", fontWeight: 600 }}>
              Scroll to pilot 3D journey • {Math.round(smoothP * 100)}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== 3D PERSPECTIVE SCENE RENDERER ====================
function render3DScene(ctx, w, h, p, t, mouse) {
  ctx.clearRect(0, 0, w, h);

  // World positions along X (-260 boat -> 0 ship -> 220 dock -> 360 truck -> 540 user finish)
  const boatX = lerp(-240, -90, seg(p, 0.04, 0.24));
  const boatZ = lerp(60, 20, seg(p, 0.04, 0.24));
  const shipX = lerp(-10, 150, seg(p, 0.24, 0.52));
  const shipZ = 0;

  // User world coords: boat edge -> transfers onto ship -> steps onto dock finish gate
  const userStart = [boatX + 36, 16, boatZ];
  const userShip = [shipX - 18, 22, shipZ];
  const userFinish = [520, 18, 28];

  let ux, uy, uz;
  if (p < 0.16) {
    [ux, uy, uz] = userStart;
  } else if (p < 0.34) {
    const k = seg(p, 0.16, 0.34);
    ux = lerp(userStart[0], userShip[0], k);
    uy = lerp(userStart[1], userShip[1], k) + Math.sin(k * Math.PI) * 18;
    uz = lerp(userStart[2], userShip[2], k);
  } else if (p < 0.54) {
    [ux, uy, uz] = userShip;
  } else if (p < 0.72) {
    const k = seg(p, 0.54, 0.72);
    ux = lerp(userShip[0], userFinish[0], k);
    uy = lerp(userShip[1], userFinish[1], k) + Math.sin(k * Math.PI) * 12;
    uz = lerp(userShip[2], userFinish[2], k);
  } else {
    [ux, uy, uz] = userFinish;
  }

  // Truck world coords
  const truckX = p < 0.8 ? 355 : lerp(355, 452, seg(p, 0.8, 0.97));
  const truckZ = 22;

  // Cargo world coords (inside ship -> lifted by crane onto dock -> placed onto truck -> rides with truck)
  let cargoX = shipX + 26;
  let cargoY = 18;
  let cargoZ = 0;
  if (p >= 0.52 && p < 0.68) {
    const k = seg(p, 0.52, 0.68);
    cargoX = lerp(shipX + 26, 265, k);
    cargoY = 18 + Math.sin(k * Math.PI) * 46;
    cargoZ = lerp(0, 12, k);
  } else if (p >= 0.68 && p < 0.82) {
    const k = seg(p, 0.68, 0.82);
    cargoX = lerp(265, truckX - 10, k);
    cargoY = lerp(18, 22, k) + Math.sin(k * Math.PI) * 38;
    cargoZ = lerp(12, truckZ, k);
  } else if (p >= 0.82) {
    cargoX = truckX - 10;
    cargoY = 22;
    cargoZ = truckZ;
  }

  // USER PERSPECTIVE 3D CAMERA: follows user/action cleanly with gentle parallax
  const focusX = p < 0.34 ? ux + 55 : p < 0.54 ? shipX + 40 : p < 0.82 ? lerp(250, truckX, seg(p, 0.68, 0.82)) : lerp(truckX, userFinish[0] - 25, seg(p, 0.82, 0.98));
  const cam = {
    x: focusX - lerp(125, 165, seg(p, 0.1, 0.85)) + mouse.x * 16,
    y: lerp(62, 86, seg(p, 0.15, 0.6)) - mouse.y * 10,
    z: lerp(-190, -250, seg(p, 0.1, 0.7)),
    yaw: lerp(0.32, 0.18, seg(p, 0.2, 0.9)) + mouse.x * 0.04,
    pitch: -0.22 - mouse.y * 0.03,
  };

  // Atmospheric gradient sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#050a18");
  skyGrad.addColorStop(0.45, "#0d2347");
  skyGrad.addColorStop(1, "#061529");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Ambient glowing sun/prism sphere in sky
  const sun = project3D(260, 130, 520, cam, w, h);
  if (sun) {
    const rg = ctx.createRadialGradient(sun.x, sun.y, 6, sun.x, sun.y, 170);
    rg.addColorStop(0, "rgba(125, 211, 252, 0.42)");
    rg.addColorStop(0.5, "rgba(129, 140, 248, 0.16)");
    rg.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }

  // 3D Liquid Ocean Mesh Grid (-360..235 in X, -140..220 in Z)
  const stepX = 34;
  const stepZ = 34;
  for (let gz = 190; gz >= -110; gz -= stepZ) {
    for (let gx = -360; gx < 210; gx += stepX) {
      const wave = (x, z) => Math.sin(x * 0.03 + t * 2.2 + p * 8) * 3.4 + Math.cos(z * 0.04 + t * 1.7) * 2.5;
      const p0 = [gx, wave(gx, gz), gz];
      const p1 = [gx + stepX, wave(gx + stepX, gz), gz];
      const p2 = [gx + stepX, wave(gx + stepX, gz + stepZ), gz + stepZ];
      const p3 = [gx, wave(gx, gz + stepZ), gz + stepZ];
      const crest = clamp((p0[1] + 6) / 12);
      const fill = `rgba(${Math.round(14 + crest * 45)}, ${Math.round(105 + crest * 75)}, ${Math.round(190 + crest * 60)}, ${lerp(0.58, 0.25, gz / 220)})`;
      drawPoly3D(ctx, [p0, p1, p2, p3], cam, w, h, fill, "rgba(125, 211, 252, 0.18)", 0.7);
    }
  }

  // 3D Port Docking Station & Highway Pier (x = 205..620)
  drawBox3D(ctx, 415, 3, 22, 420, 14, 150, cam, w, h, {
    top: "#1e293b",
    front: "#0f172a",
    side: "#334155",
    stroke: "rgba(56, 189, 248, 0.35)",
  });
  // Glowing Highway Strip & Dock Edge Strip
  drawPoly3D(
    ctx,
    [[208, 10.5, 90], [620, 10.5, 90], [620, 10.5, -45], [208, 10.5, -45]],
    cam,
    w,
    h,
    "rgba(30, 41, 59, 0.8)",
    "rgba(56, 189, 248, 0.5)",
    1.2
  );
  for (let hx = 240; hx < 590; hx += 46) {
    drawPoly3D(
      ctx,
      [[hx, 11, 20], [hx + 22, 11, 20], [hx + 22, 11, 24], [hx, 11, 24]],
      cam,
      w,
      h,
      "rgba(148, 163, 184, 0.75)"
    );
  }

  // 3D Gantry Crane at Dock (x = 265)
  drawBox3D(ctx, 250, 44, -18, 10, 72, 10, cam, w, h, { top: "#94a3b8", front: "#475569", side: "#64748b" });
  drawBox3D(ctx, 290, 78, 4, 110, 8, 14, cam, w, h, { top: "#bae6fd", front: "#0284c7", side: "#0369a1" });
  if (p >= 0.48 && p <= 0.84) {
    const hookTop = project3D(cargoX, 74, cargoZ, cam, w, h);
    const hookBot = project3D(cargoX, cargoY + 12, cargoZ, cam, w, h);
    if (hookTop && hookBot) {
      ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hookTop.x, hookTop.y);
      ctx.lineTo(hookBot.x, hookBot.y);
      ctx.stroke();
    }
  }

  // 3D Boat (with bow edge)
  const boatOpacity = 1 - seg(p, 0.4, 0.55);
  if (boatOpacity > 0.02) {
    ctx.save();
    ctx.globalAlpha = boatOpacity;
    drawBox3D(ctx, boatX, 6, boatZ, 78, 12, 34, cam, w, h, {
      top: "#38bdf8",
      front: "#0284c7",
      side: "#0369a1",
    });
    drawBox3D(ctx, boatX - 14, 15, boatZ, 24, 10, 22, cam, w, h, {
      top: "#f8fafc",
      front: "#cbd5e1",
      side: "#94a3b8",
    });
    ctx.restore();
  }

  // 3D Flagship Cargo Liner Ship
  drawBox3D(ctx, shipX, 10, shipZ, 138, 18, 52, cam, w, h, {
    top: "#1d4ed8",
    front: "#1e3a8a",
    side: "#3b82f6",
  });
  // Ship Bridge Cabin
  drawBox3D(ctx, shipX - 38, 27, shipZ, 34, 18, 36, cam, w, h, {
    top: "#ffffff",
    front: "#e2e8f0",
    side: "#cbd5e1",
  });

  // 3D Express Truck
  drawBox3D(ctx, truckX - 12, 16, truckZ, 44, 6, 26, cam, w, h, {
    top: "#64748b",
    front: "#334155",
    side: "#475569",
  });
  drawBox3D(ctx, truckX + 18, 22, truckZ, 22, 18, 24, cam, w, h, {
    top: "#38bdf8",
    front: "#0071e3",
    side: "#0284c7",
  });

  // 3D Glowing Cargo Container (Ship -> Dock -> Truck)
  if (p >= 0.45) {
    drawBox3D(ctx, cargoX, cargoY + 8, cargoZ, 30, 18, 20, cam, w, h, {
      top: "#6ee7b7",
      front: "#10b981",
      side: "#059669",
      stroke: "rgba(255,255,255,0.7)",
    });
  }

  // 3D User Avatar (Torso + Head + Halo)
  drawBox3D(ctx, ux, uy + 7, uz, 10, 14, 10, cam, w, h, {
    top: "#7dd3fc",
    front: "#0ea5e9",
    side: "#0284c7",
  });
  drawBox3D(ctx, ux, uy + 18, uz, 8, 8, 8, cam, w, h, {
    top: "#fef08a",
    front: "#fde047",
    side: "#eab308",
  });

  // 3D Exam Center Finish Portal Gate
  drawBox3D(ctx, 545, 32, 28, 10, 44, 48, cam, w, h, {
    top: "#818cf8",
    front: p > 0.88 ? "#10b981" : "#4f46e5",
    side: "#312e81",
    stroke: "rgba(186,230,253,0.65)",
  });
}
