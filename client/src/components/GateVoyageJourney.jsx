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

// Smooth easing helpers
const ss = (a, b, x) => {
  const k = clamp((x - a) / Math.max(0.0001, b - a));
  return k * k * (3 - 2 * k);
};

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
  const fov = Math.min(w, h) * 0.96;
  const scale = fov / rz;
  return {
    x: w * 0.5 + rx * scale,
    y: h * 0.52 - ry * scale,
    z: rz,
    scale,
  };
}

// Compute directional diffuse lighting for a 3D face
function shadeColor(rgb, pts, ambient = 0.48) {
  if (pts.length < 3) return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  const ax = pts[1][0] - pts[0][0], ay = pts[1][1] - pts[0][1], az = pts[1][2] - pts[0][2];
  const bx = pts[2][0] - pts[0][0], by = pts[2][1] - pts[0][1], bz = pts[2][2] - pts[0][2];
  let nx = ay * bz - az * by;
  let ny = az * bx - ax * bz;
  let nz = ax * by - ay * bx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  // Sun vector (0.42, 0.80, 0.42)
  const dot = Math.abs(nx * 0.42 + ny * 0.80 + nz * 0.42);
  const lit = clamp(ambient + (1 - ambient) * dot, 0.25, 1.12);
  return `rgb(${Math.min(255, Math.round(rgb[0] * lit))},${Math.min(255, Math.round(rgb[1] * lit))},${Math.min(255, Math.round(rgb[2] * lit))})`;
}

// Global scene face batch for true camera-space Painter's Algorithm sorting
function createFaceBatch(cam, w, h) {
  const list = [];
  return {
    poly(pts3D, rgb, stroke = "rgba(255,255,255,0.22)", alpha = 1, lineWidth = 0.9, unlit = false) {
      const proj = pts3D.map((p) => project3D(p[0], p[1], p[2], cam, w, h));
      if (proj.some((p) => !p)) return;
      const depth = proj.reduce((s, p) => s + p.z, 0) / proj.length;
      const fill = typeof rgb === "string" ? rgb : unlit ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : shadeColor(rgb, pts3D);
      list.push({ proj, depth, fill, stroke, alpha, lineWidth });
    },
    box(cx, cy, cz, sx, sy, sz, rgbTop, rgbSide, stroke = "rgba(255,255,255,0.22)", alpha = 1) {
      const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
      const v = [
        [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz],
      ];
      this.poly([v[3], v[2], v[6], v[7]], rgbTop || rgbSide, stroke, alpha);
      this.poly([v[0], v[1], v[2], v[3]], rgbSide, stroke, alpha);
      this.poly([v[1], v[5], v[6], v[2]], rgbSide, stroke, alpha);
      this.poly([v[0], v[4], v[7], v[3]], rgbSide, stroke, alpha);
      this.poly([v[4], v[5], v[6], v[7]], rgbSide, stroke, alpha);
    },
    flush(ctx) {
      list.sort((a, b) => b.depth - a.depth);
      for (const f of list) {
        ctx.save();
        if (f.alpha < 1) ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.moveTo(f.proj[0].x, f.proj[0].y);
        for (let i = 1; i < f.proj.length; i++) ctx.lineTo(f.proj[i].x, f.proj[i].y);
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        if (f.stroke) {
          ctx.strokeStyle = f.stroke;
          ctx.lineWidth = f.lineWidth;
          ctx.stroke();
        }
        ctx.restore();
      }
    },
  };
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

      // Frame-rate independent exponential smoothing for buttery-smooth 60/120fps motion
      const alpha = 1 - Math.exp(-7.5 * dt);
      const diff = targetPRef.current - currentPRef.current;
      currentPRef.current += diff * alpha;
      const p = currentPRef.current;
      if (Math.abs(diff) > 0.0003) {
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

  const waveY = (x, z) =>
    Math.sin(x * 0.028 + t * 2.1 + p * 7) * 3.0 +
    Math.cos(z * 0.036 + t * 1.65) * 2.2 +
    Math.sin((x + z) * 0.018 - t * 1.3) * 1.1;

  // World positions along X (-260 boat -> 0 ship -> 220 dock -> 360 truck -> 540 user finish)
  const boatX = lerp(-245, -82, ss(0.03, 0.24, p));
  const boatZ = lerp(64, 18, ss(0.03, 0.24, p));
  const boatBob = waveY(boatX, boatZ) * 0.55;

  const shipX = lerp(-12, 148, ss(0.24, 0.52, p));
  const shipZ = 0;
  const shipBob = waveY(shipX, shipZ) * 0.28;

  // User world coords: boat deck -> jumps onto ship -> steps onto dock finish gate
  const userStart = [boatX + 18, 13 + boatBob, boatZ];
  const userShip = [shipX - 18, 22 + shipBob, shipZ];
  const userFinish = [520, 18, 28];

  let ux, uy, uz;
  if (p < 0.16) {
    [ux, uy, uz] = userStart;
  } else if (p < 0.34) {
    const k = ss(0.16, 0.34, p);
    ux = lerp(userStart[0], userShip[0], k);
    uy = lerp(userStart[1], userShip[1], k) + Math.sin(k * Math.PI) * 20;
    uz = lerp(userStart[2], userShip[2], k);
  } else if (p < 0.54) {
    [ux, uy, uz] = userShip;
  } else if (p < 0.72) {
    const k = ss(0.54, 0.72, p);
    ux = lerp(userShip[0], userFinish[0], k);
    uy = lerp(userShip[1], userFinish[1], k) + Math.sin(k * Math.PI) * 14;
    uz = lerp(userShip[2], userFinish[2], k);
  } else {
    [ux, uy, uz] = userFinish;
  }

  // Truck world coords
  const truckX = p < 0.8 ? 355 : lerp(355, 458, ss(0.8, 0.97, p));
  const truckZ = 22;

  // Cargo world coords (inside ship -> lifted by crane onto dock -> placed onto truck -> rides with truck)
  let cargoX = shipX + 26;
  let cargoY = 18 + shipBob;
  let cargoZ = 0;
  if (p >= 0.52 && p < 0.68) {
    const k = ss(0.52, 0.68, p);
    cargoX = lerp(shipX + 26, 265, k);
    cargoY = 18 + Math.sin(k * Math.PI) * 48;
    cargoZ = lerp(0, 12, k);
  } else if (p >= 0.68 && p < 0.82) {
    const k = ss(0.68, 0.82, p);
    cargoX = lerp(265, truckX - 12, k);
    cargoY = lerp(18, 22, k) + Math.sin(k * Math.PI) * 40;
    cargoZ = lerp(12, truckZ, k);
  } else if (p >= 0.82) {
    cargoX = truckX - 12;
    cargoY = 22;
    cargoZ = truckZ;
  }

  // ELEVATED 3/4 CINEMATIC ORBIT CAMERA (never flat side-view!)
  const focusX =
    p < 0.34
      ? ux + 42
      : p < 0.54
      ? shipX + 32
      : p < 0.82
      ? lerp(255, truckX, ss(0.68, 0.82, p))
      : lerp(truckX, userFinish[0] - 18, ss(0.82, 0.98, p));

  const focusZ = p < 0.34 ? boatZ * 0.45 : p < 0.54 ? 6 : 20;
  const orbitYaw =
    lerp(0.58, 0.38, ss(0.0, 0.45, p)) +
    Math.sin(p * Math.PI * 1.4) * 0.12 +
    mouse.x * 0.07;
  const orbitDist = lerp(225, 255, ss(0.15, 0.75, p));
  const cam = {
    x: focusX - Math.sin(orbitYaw) * orbitDist + mouse.x * 14,
    y: lerp(88, 108, ss(0.1, 0.65, p)) - mouse.y * 10,
    z: focusZ - Math.cos(orbitYaw) * orbitDist,
    yaw: orbitYaw,
    pitch: -0.35 - mouse.y * 0.035,
  };

  // Atmospheric gradient sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#040814");
  skyGrad.addColorStop(0.42, "#0c2246");
  skyGrad.addColorStop(0.78, "#0b2c4d");
  skyGrad.addColorStop(1, "#061529");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle twinkling stars in upper sky
  ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 197 + 43) % 1000) * 0.001 * w;
    const sy = ((i * 131 + 19) % 420) * 0.001 * h;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i));
    ctx.globalAlpha = tw * 0.65;
    ctx.fillRect(sx, sy, 1.8, 1.8);
  }
  ctx.globalAlpha = 1;

  // Ambient glowing sun/prism sphere + horizon glow
  const sun = project3D(260, 135, 520, cam, w, h);
  if (sun) {
    const rg = ctx.createRadialGradient(sun.x, sun.y, 6, sun.x, sun.y, 210);
    rg.addColorStop(0, "rgba(125, 211, 252, 0.48)");
    rg.addColorStop(0.45, "rgba(129, 140, 248, 0.18)");
    rg.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }

  // 3D Liquid Ocean Mesh Grid (-360..220 in X, -120..210 in Z)
  const stepX = 32;
  const stepZ = 32;
  const oceanBatch = createFaceBatch(cam, w, h);
  for (let gz = 180; gz >= -110; gz -= stepZ) {
    for (let gx = -360; gx < 210; gx += stepX) {
      const p0 = [gx, waveY(gx, gz), gz];
      const p1 = [gx + stepX, waveY(gx + stepX, gz), gz];
      const p2 = [gx + stepX, waveY(gx + stepX, gz + stepZ), gz + stepZ];
      const p3 = [gx, waveY(gx, gz + stepZ), gz + stepZ];
      const crest = clamp((p0[1] + 5.5) / 11);
      const fill = `rgba(${Math.round(12 + crest * 48)}, ${Math.round(98 + crest * 86)}, ${Math.round(182 + crest * 68)}, ${lerp(0.64, 0.28, gz / 210)})`;
      oceanBatch.poly([p0, p1, p2, p3], fill, "rgba(125, 211, 252, 0.16)", 1, 0.65, true);
    }
  }
  oceanBatch.flush(ctx);

  // Glowing animated boat wake on water surface
  const boatOpacity = 1 - ss(0.4, 0.55, p);
  if (boatOpacity > 0.03) {
    const wakeBatch = createFaceBatch(cam, w, h);
    for (let wi = 1; wi <= 4; wi++) {
      const wx = boatX - 36 - wi * 16;
      const spread = 8 + wi * 5;
      wakeBatch.poly(
        [
          [wx, waveY(wx, boatZ - spread) + 0.5, boatZ - spread],
          [wx + 12, waveY(wx + 12, boatZ - spread * 0.6) + 0.5, boatZ - spread * 0.6],
          [wx + 12, waveY(wx + 12, boatZ + spread * 0.6) + 0.5, boatZ + spread * 0.6],
          [wx, waveY(wx, boatZ + spread) + 0.5, boatZ + spread],
        ],
        [186, 230, 253],
        null,
        boatOpacity * (0.36 - wi * 0.07),
        0,
        true
      );
    }
    wakeBatch.flush(ctx);
  }

  // Unified depth-sorted 3D scene batch for all structures & vehicles!
  const scene = createFaceBatch(cam, w, h);

  // 1. Port Docking Station, Pilings & Illuminated Glass Highway
  for (let px = 225; px <= 585; px += 90) {
    scene.box(px, -8, -42, 10, 18, 10, [51, 65, 85], [30, 41, 59]);
    scene.box(px, -8, 86, 10, 18, 10, [51, 65, 85], [30, 41, 59]);
  }
  scene.box(415, 3, 22, 420, 14, 150, [30, 41, 59], [15, 23, 42], "rgba(56, 189, 248, 0.35)");
  scene.poly(
    [[208, 10.6, 90], [620, 10.6, 90], [620, 10.6, -45], [208, 10.6, -45]],
    "rgba(30, 41, 59, 0.85)",
    "rgba(56, 189, 248, 0.55)",
    1,
    1.2,
    true
  );
  // Animated highway lane chevrons
  for (let hx = 232; hx < 590; hx += 42) {
    const pulse = 0.45 + 0.45 * Math.sin(t * 4 - hx * 0.04);
    scene.poly(
      [[hx, 11.1, 19], [hx + 20, 11.1, 19], [hx + 20, 11.1, 25], [hx, 11.1, 25]],
      `rgba(56, 189, 248, ${pulse.toFixed(2)})`,
      null,
      1,
      0,
      true
    );
  }

  // 2. 3D Gantry Crane at Dock (x = 265)
  scene.box(246, 44, -22, 10, 74, 10, [148, 163, 184], [71, 85, 105]);
  scene.box(246, 44, 30, 10, 74, 10, [148, 163, 184], [71, 85, 105]);
  scene.box(292, 79, 4, 118, 9, 58, [186, 230, 253], [2, 132, 199]);
  // Moving crane trolley
  const trolleyX = p >= 0.48 && p <= 0.84 ? clamp(cargoX, 235, 345) : 275;
  scene.box(trolleyX, 72, cargoZ, 18, 7, 16, [253, 224, 71], [234, 179, 8]);

  // 3. Tapered 3D Speedboat (V-Bow + Cockpit + Windshield)
  if (boatOpacity > 0.02) {
    const bx = boatX, by = 6 + boatBob, bz = boatZ;
    // Main hull aft
    scene.box(bx - 10, by, bz, 52, 11, 30, [56, 189, 248], [2, 132, 199], "rgba(255,255,255,0.32)", boatOpacity);
    // Tapered pointed V-bow
    const bowTip = [bx + 44, by + 3, bz];
    const bTL = [bx + 16, by + 5.5, bz - 15], bTR = [bx + 16, by + 5.5, bz + 15];
    const bBL = [bx + 16, by - 5.5, bz - 12], bBR = [bx + 16, by - 5.5, bz + 12];
    scene.poly([bTL, bTR, bowTip], [125, 211, 252], "rgba(255,255,255,0.4)", boatOpacity);
    scene.poly([bBL, bTL, bowTip], [2, 132, 199], "rgba(255,255,255,0.28)", boatOpacity);
    scene.poly([bTR, bBR, bowTip], [3, 105, 161], "rgba(255,255,255,0.28)", boatOpacity);
    // Boat Cabin & Angled Windshield
    scene.box(bx - 14, by + 9, bz, 22, 8, 20, [248, 250, 252], [203, 213, 225], "rgba(255,255,255,0.35)", boatOpacity);
    scene.poly(
      [[bx - 3, by + 13, bz - 9], [bx - 3, by + 13, bz + 9], [bx + 5, by + 6, bz + 10], [bx + 5, by + 6, bz - 10]],
      [14, 165, 233],
      "rgba(186,230,253,0.7)",
      boatOpacity * 0.85
    );
  }

  // 4. Tapered 3D Flagship Cargo Liner Ship
  const sx = shipX, sy = 10 + shipBob, sz = shipZ;
  scene.box(sx - 12, sy, sz, 114, 18, 52, [37, 99, 235], [30, 58, 138], "rgba(186,230,253,0.35)");
  // Tapered Ship Bow Prow
  const shipBow = [sx + 82, sy + 7, sz];
  const sTL = [sx + 45, sy + 9, sz - 26], sTR = [sx + 45, sy + 9, sz + 26];
  const sBL = [sx + 45, sy - 9, sz - 22], sBR = [sx + 45, sy - 9, sz + 22];
  scene.poly([sTL, sTR, shipBow], [59, 130, 246], "rgba(186,230,253,0.45)");
  scene.poly([sBL, sTL, shipBow], [30, 64, 175], "rgba(186,230,253,0.3)");
  scene.poly([sTR, sBR, shipBow], [29, 78, 216], "rgba(186,230,253,0.3)");
  // Multi-Tier Ship Bridge + Radar Mast
  scene.box(sx - 40, sy + 17, sz, 34, 16, 38, [255, 255, 255], [226, 232, 240]);
  scene.box(sx - 42, sy + 28, sz, 20, 9, 26, [248, 250, 252], [203, 213, 225]);
  scene.box(sx - 44, sy + 38, sz, 4, 12, 4, [148, 163, 184], [100, 116, 139]);
  // Decorative stacked deck containers
  scene.box(sx - 2, sy + 14, sz - 11, 24, 10, 16, [56, 189, 248], [2, 132, 199]);
  scene.box(sx - 2, sy + 14, sz + 11, 24, 10, 16, [167, 139, 250], [109, 40, 217]);

  // 5. 3D Express Truck (Flatbed + Sloped Cab + Wheels)
  scene.box(truckX - 14, 16, truckZ, 46, 6, 26, [100, 116, 139], [51, 65, 85]);
  scene.box(truckX + 18, 22, truckZ, 22, 18, 24, [56, 189, 248], [0, 113, 227]);
  // Truck sloped windshield
  scene.poly(
    [[truckX + 29.2, 29, truckZ - 10], [truckX + 29.2, 29, truckZ + 10], [truckX + 29.2, 20, truckZ + 10], [truckX + 29.2, 20, truckZ - 10]],
    [186, 230, 253],
    "rgba(255,255,255,0.65)"
  );
  // Truck wheels
  for (const wx of [truckX - 28, truckX - 6, truckX + 20]) {
    scene.box(wx, 12, truckZ - 13, 8, 8, 4, [30, 41, 59], [15, 23, 42]);
    scene.box(wx, 12, truckZ + 13, 8, 8, 4, [30, 41, 59], [15, 23, 42]);
  }

  // 6. Glowing Cargo Container (Ship -> Crane -> Truck)
  if (p >= 0.45) {
    scene.box(cargoX, cargoY + 8, cargoZ, 30, 18, 20, [110, 231, 183], [16, 185, 129], "rgba(255,255,255,0.75)");
  }

  // 7. User Avatar (Torso + Head)
  scene.box(ux, uy + 7, uz, 10, 14, 10, [125, 211, 252], [14, 165, 233]);
  scene.box(ux, uy + 18, uz, 8, 8, 8, [254, 240, 138], [234, 179, 8]);

  // 8. Exam Center Finish Portal Arch (Twin Pillars + Header)
  const portalRgb = p > 0.88 ? [16, 185, 129] : [99, 102, 241];
  scene.box(545, 32, 6, 10, 44, 10, [129, 140, 248], portalRgb, "rgba(186,230,253,0.65)");
  scene.box(545, 32, 50, 10, 44, 10, [129, 140, 248], portalRgb, "rgba(186,230,253,0.65)");
  scene.box(545, 52, 28, 12, 10, 56, [165, 180, 252], portalRgb, "rgba(255,255,255,0.75)");

  // Flush all sorted 3D polygons!
  scene.flush(ctx);

  // Crane hoist cable overlay (drawn cleanly between trolley and cargo)
  if (p >= 0.48 && p <= 0.84) {
    const hookTop = project3D(trolleyX, 68, cargoZ, cam, w, h);
    const hookBot = project3D(cargoX, cargoY + 17, cargoZ, cam, w, h);
    if (hookTop && hookBot) {
      ctx.strokeStyle = "rgba(186, 230, 253, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hookTop.x, hookTop.y);
      ctx.lineTo(hookBot.x, hookBot.y);
      ctx.stroke();
    }
  }
}
