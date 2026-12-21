import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  Anchor,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  Lock,
  MonitorPlay,
  PackageCheck,
  Ship,
  TrainFront,
} from "lucide-react";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * clamp(t);
const ss = (a, b, x) => {
  const c = clamp((x - a) / Math.max(0.0001, b - a));
  return c * c * (3 - 2 * c);
};

const CONTAINER_SPECS = [
  { label: "01 • GA 15M", color: "#0284c7", accent: "#bae6fd" },
  { label: "02 • ALGO & DS", color: "#7c3aed", accent: "#ddd6fe" },
  { label: "03 • OS & DBMS", color: "#059669", accent: "#a7f3d0" },
  { label: "04 • CN & COA", color: "#d97706", accent: "#fde68a" },
  { label: "05 • ML & MATH", color: "#dc2626", accent: "#fecaca" },
];

// 7 Richly Colored Stages (2.5-4.8s smooth transitions)
const VOYAGE_STAGES = [
  {
    id: 0,
    targetP: 0.12,
    durationSec: 3.5,
    tag: "01 • Open Sea Voyage",
    title: "Sailing Open Ocean Past Coastal Buoys & Lighthouse",
    desc: "Under golden dawn skies, the flagship container ship glides across deep sapphire waves past blinking sea buoys toward the coast.",
    icon: Ship,
  },
  {
    id: 1,
    targetP: 0.24,
    durationSec: 4.5,
    tag: "02 • Anchor Touchdown",
    title: "Arriving Near Land — Dropping Steel Anchor to Seabed",
    desc: "Approaching the illuminated coastline, the captain slows the ship and drops the heavy steel anchor down to the seabed.",
    icon: Anchor,
  },
  {
    id: 2,
    targetP: 0.38,
    durationSec: 4.0,
    tag: "03 • Lower & Load Boat",
    title: "Small Cruiser Lowered — Fitting All 5 GATE Containers",
    desc: "The vibrant cruiser lowers from the ship's davits into the water channel while all 5 color-coded GATE containers are fitted aboard.",
    icon: PackageCheck,
  },
  {
    id: 3,
    targetP: 0.50,
    durationSec: 3.5,
    tag: "04 • Coastal Run",
    title: "Driving Along the Coastline Toward Port Skyline",
    desc: "Cruising parallel along the side of the land with coastal mountains, warehouses, and the towering port skyline ahead.",
    icon: Compass,
  },
  {
    id: 4,
    targetP: 0.64,
    durationSec: 4.0,
    tag: "05 • Cabin Turn & Ropes",
    title: "Cabin View: Turning Right & Throwing Mooring Ropes",
    desc: "Seeing the massive illuminated docking station ahead, you turn right toward the pier, throw mooring ropes to the bollards, and dock.",
    icon: Eye,
  },
  {
    id: 5,
    targetP: 0.86,
    durationSec: 4.8,
    tag: "06 • Crane Loads 5-Car Train",
    title: "Freight Train Arrives — Gantry Crane Loads 5 Containers",
    desc: "The colorful freight train rolls onto the dockside track as the gantry crane hoists all 5 containers one by one onto 5 cars.",
    icon: PackageCheck,
  },
  {
    id: 6,
    targetP: 1.0,
    durationSec: 3.8,
    tag: "07 • Train Enters Tunnel",
    title: "All 5 Cars Filled — Express Train Surges Into Mountain Tunnel",
    desc: "With all 5 containers locked, the locomotive's beam ignites and drives the express train straight into the neon-lit mountain tunnel.",
    icon: TrainFront,
  },
];

function makeContainerTexture(label, bgHex, accentHex) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d");

  g.fillStyle = bgHex;
  g.fillRect(0, 0, 256, 128);

  for (let x = 0; x < 256; x += 12) {
    g.fillStyle = "rgba(0,0,0,0.18)";
    g.fillRect(x, 0, 5, 128);
    g.fillStyle = "rgba(255,255,255,0.08)";
    g.fillRect(x + 5, 0, 2, 128);
  }

  g.strokeStyle = "rgba(255,255,255,0.35)";
  g.lineWidth = 5;
  g.strokeRect(3, 3, 250, 122);

  g.fillStyle = "rgba(15, 23, 42, 0.8)";
  g.fillRect(22, 36, 212, 56);
  g.strokeStyle = accentHex;
  g.lineWidth = 2;
  g.strokeRect(22, 36, 212, 56);

  g.fillStyle = "#f8fafc";
  g.font = "bold 19px Inter, system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(label, 128, 58);

  g.fillStyle = accentHex;
  g.font = "600 10px ui-monospace, monospace";
  g.fillText("GATE 2027 • VERIFIED", 128, 79);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePortSignTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 1024, 256);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(0.5, "#1e1b4b");
  grad.addColorStop(1, "#0c4a6e");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 256);

  g.strokeStyle = "#38bdf8";
  g.lineWidth = 8;
  g.strokeRect(8, 8, 1008, 240);

  g.fillStyle = "#38bdf8";
  g.font = "bold 30px ui-monospace, monospace";
  g.textAlign = "center";
  g.fillText("BERTH 01  •  AUTOMATED RAIL INTERCHANGE", 512, 68);

  g.fillStyle = "#ffffff";
  g.font = "bold 62px Inter, system-ui, sans-serif";
  g.fillText("GATE 2027 PORT TERMINAL", 512, 145);

  g.fillStyle = "#34d399";
  g.font = "bold 26px Inter, system-ui, sans-serif";
  g.fillText("IITM MARITIME LOGISTICS  •  EXPRESS EXAM RAIL", 512, 206);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDockApronTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#334155";
  g.fillRect(0, 0, 512, 256);
  // Subtle concrete grid
  g.strokeStyle = "rgba(15, 23, 42, 0.28)";
  g.lineWidth = 2;
  for (let x = 0; x < 512; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke();
  }
  // Yellow-black hazard safety stripe along dock edge
  for (let x = 0; x < 512; x += 32) {
    g.fillStyle = (x / 32) % 2 === 0 ? "#facc15" : "#0f172a";
    g.fillRect(x, 0, 32, 14);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildManMesh() {
  const man = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.6 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.2 });

  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.45), suitMat);
  legs.position.y = 0.65;
  legs.castShadow = true;
  man.add(legs);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.25, 0.55), vestMat);
  torso.position.y = 1.9;
  torso.castShadow = true;
  man.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), skinMat);
  head.position.y = 2.85;
  head.castShadow = true;
  man.add(head);

  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), helmetMat);
  helmet.position.y = 2.92;
  man.add(helmet);

  return man;
}

export default function GateVoyageJourney({
  activeField = "CS",
  fieldName = "Computer Science & IT",
  health,
  onStartExam,
  onScrollToHub,
}) {
  const runwayRef = useRef(null);
  const mountRef = useRef(null);
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);
  const maxSpeedRef = useRef(0.11); // Smooth 2-5s per stage progression
  const mouseRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(true);
  const manualLockRef = useRef(false);

  const [smoothP, setSmoothP] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [completedStage, setCompletedStage] = useState(-1);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Track visibility to pause WebGL loop when off-screen (memory & CPU optimization)
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll listener: updates targetPRef but never forces instant jump (rate-limited in RAF)
  useEffect(() => {
    const onScroll = () => {
      if (manualLockRef.current) return;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
      const scrolled = clamp(-rect.top / totalScrollable);
      maxSpeedRef.current = 0.12; // smooth 2-5s scroll cap
      targetPRef.current = scrolled;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Memory-optimized 4D Three.js WebGL Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); // Memory-optimized DPR cap
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0x0c2448);
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(0x112b4f, 0.0036);

    const camera = new THREE.PerspectiveCamera(54, 16 / 9, 0.5, 620);

    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffedd5, 2.4);
    sunLight.position.set(55, 78, 42);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 240;
    const d = 105;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    const dockSpot = new THREE.PointLight(0x38bdf8, 1.2, 160);
    dockSpot.position.set(65, 36, 10);
    scene.add(dockSpot);

    // Glowing Sun / Horizon Orb + Volumetric Clouds
    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(14, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xfde68a })
    );
    sunOrb.position.set(150, 62, -160);
    scene.add(sunOrb);

    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.9, transparent: true, opacity: 0.72 });
    const clouds = [];
    for (let ci = 0; ci < 10; ci++) {
      const cg = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(5 + p * 1.4, 10, 10), cloudMat);
        puff.position.set((p - 1) * 5.5, (p % 2) * 1.5, 0);
        puff.scale.set(1.5, 0.7, 1.0);
        cg.add(puff);
      }
      cg.position.set(-100 + ci * 42, 48 + (ci % 3) * 8, -95 - (ci % 4) * 20);
      scene.add(cg);
      clouds.push(cg);
    }

    // Distant Mountain Range behind Port & Tunnel
    const mtColors = [0x1e3a5f, 0x312e81, 0x1e293b, 0x0f4c5c];
    for (let mi = 0; mi < 12; mi++) {
      const h = 28 + (mi % 4) * 14;
      const r = 22 + (mi % 3) * 10;
      const mt = new THREE.Mesh(
        new THREE.ConeGeometry(r, h, 7),
        new THREE.MeshStandardMaterial({ color: mtColors[mi % mtColors.length], roughness: 0.92 })
      );
      mt.position.set(-20 + mi * 34, h * 0.45, 92 + (mi % 2) * 18);
      scene.add(mt);
    }

    // Semi-translucent Vibrant Ocean Surface
    const oceanGeo = new THREE.PlaneGeometry(540, 360, 64, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanPos = oceanGeo.attributes.position;
    const oceanBaseY = new Float32Array(oceanPos.count);
    for (let i = 0; i < oceanPos.count; i++) oceanBaseY[i] = oceanPos.getY(i);

    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0c6b9e,
      roughness: 0.14,
      metalness: 0.58,
      transparent: true,
      opacity: 0.85,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.position.set(-20, 0, -20);
    ocean.receiveShadow = true;
    scene.add(ocean);

    // Blinking Navigation Buoys in the Sea Channel
    const buoyMatG = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.9 });
    const buoyMatR = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.9 });
    const buoys = [];
    for (let bi = 0; bi < 4; bi++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 2.8, 10), bi % 2 === 0 ? buoyMatG : buoyMatR);
      b.position.set(-55 + bi * 32, 1.0, bi % 2 === 0 ? -42 : -8);
      scene.add(b);
      buoys.push(b);
    }

    // Seabed floor (at y = -9.5) so user sees the anchor touch down!
    const seabedGeo = new THREE.PlaneGeometry(480, 320, 1, 1);
    seabedGeo.rotateX(-Math.PI / 2);
    const seabedMat = new THREE.MeshStandardMaterial({ color: 0x0c2238, roughness: 0.95 });
    const seabed = new THREE.Mesh(seabedGeo, seabedMat);
    seabed.position.set(-40, -9.5, 0);
    scene.add(seabed);

    // Expanding Anchor Splash / Touchdown Ring
    const splashRing = new THREE.Mesh(
      new THREE.RingGeometry(1.2, 2.2, 24),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    splashRing.rotation.x = -Math.PI / 2;
    scene.add(splashRing);

    // ==================== PORT DOCKING STATION, CONTROL TOWER, RAILWAY & TUNNEL ====================
    // Pier occupies X: [20, 290], Z: [0, 76] — open water channel is strictly Z < 0!
    const portGroup = new THREE.Group();
    scene.add(portGroup);

    const apronTex = makeDockApronTexture();
    const concreteMat = new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.82, metalness: 0.12 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(270, 6.5, 76), concreteMat);
    pier.position.set(155, 1.2, 38);
    pier.receiveShadow = true;
    portGroup.add(pier);

    // Illuminated Dock Wall Fender Strip along Z = 0.2 (facing the water channel Z < 0)
    const dockWall = new THREE.Mesh(
      new THREE.BoxGeometry(270, 1.4, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65 })
    );
    dockWall.position.set(155, 4.1, 0.2);
    portGroup.add(dockWall);

    // Yellow Mooring Bollards & Dockside Floodlight Masts along the dock edge
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.3 });
    for (let bx = 30; bx <= 250; bx += 22) {
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 1.5, 10), bollardMat);
      bollard.position.set(bx, 5.1, 1.6);
      portGroup.add(bollard);
    }
    for (let fx = 44; fx <= 200; fx += 52) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 20, 8), darkSteelMat);
      mast.position.set(fx, 14, 46);
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 1.0, 1.4),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfde047, emissiveIntensity: 1.4 })
      );
      lamp.position.set(fx, 24, 45);
      portGroup.add(mast, lamp);
    }

    // Authentic Port Terminal Signboard Banner (X = 82, Z = 48)
    const portSignTex = makePortSignTexture();
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(44, 11, 1.2),
      new THREE.MeshStandardMaterial({ map: portSignTex, emissive: 0x1e293b, emissiveIntensity: 0.35, roughness: 0.35 })
    );
    signBoard.position.set(86, 22, 50);
    portGroup.add(signBoard);
    for (const sx of [68, 104]) {
      const sPost = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 18, 8), darkSteelMat);
      sPost.position.set(sx, 13, 50);
      portGroup.add(sPost);
    }

    // Port Control Tower with Glass Observation Deck (X = 132, Z = 54)
    const towerBase = new THREE.Mesh(new THREE.BoxGeometry(10, 22, 10), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 }));
    towerBase.position.set(132, 15, 54);
    const towerCab = new THREE.Mesh(
      new THREE.BoxGeometry(14, 6, 14),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55, roughness: 0.15, metalness: 0.7 })
    );
    towerCab.position.set(132, 28, 54);
    const towerRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
    towerRoof.position.set(132, 31.6, 54);
    portGroup.add(towerBase, towerCab, towerRoof);

    // Steel Railway Tracks along Pier (Z = 28 — unobstructed waterfront track!)
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.25 });
    for (const rz of [25.8, 30.2]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(265, 0.45, 0.35), railMat);
      rail.position.set(155, 4.6, rz);
      portGroup.add(rail);
    }
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 });
    for (let sx = 24; sx <= 282; sx += 3.5) {
      const sleeper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 6.2), sleeperMat);
      sleeper.position.set(sx, 4.4, 28);
      portGroup.add(sleeper);
    }

    // Illuminated Port Warehouses & Container Yard (placed BEHIND track at Z = 62 so they NEVER block the train!)
    const whColors = [0x0ea5e9, 0x8b5cf6, 0x10b981, 0xf59e0b];
    for (let wi = 0; wi < 4; wi++) {
      const wh = new THREE.Mesh(
        new THREE.BoxGeometry(22, 11 + (wi % 2) * 4, 14),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
      );
      wh.position.set(42 + wi * 38, 10, 62);
      const whRoof = new THREE.Mesh(
        new THREE.BoxGeometry(23, 1.4, 15),
        new THREE.MeshStandardMaterial({ color: whColors[wi], emissive: whColors[wi], emissiveIntensity: 0.35 })
      );
      whRoof.position.set(42 + wi * 38, 16 + (wi % 2) * 4, 62);
      portGroup.add(wh, whRoof);
    }

    // Coastal Lighthouse at Pier Entrance (X = 24, Z = 6)
    const lhTower = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 2.6, 22, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    lhTower.position.set(24, 15, 6);
    const lhBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(1.8, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.4 })
    );
    lhBeacon.position.set(24, 27, 6);
    portGroup.add(lhTower, lhBeacon);

    // 3D Illuminated Railway Tunnel at end of track (X = 218..285, Z = 28)
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.set(250, 4.4, 28);
    const tunnelOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(11.5, 12.5, 66, 20, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    tunnelOuter.rotation.z = Math.PI / 2;
    tunnelOuter.rotation.y = Math.PI / 2;
    tunnelOuter.position.y = 1.0;
    const tunnelRim = new THREE.Mesh(
      new THREE.TorusGeometry(9.2, 1.1, 10, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x4f46e5, emissive: 0x38bdf8, emissiveIntensity: 0.7, roughness: 0.3 })
    );
    tunnelRim.rotation.y = Math.PI / 2;
    tunnelRim.position.set(-33, 1.2, 0);
    const tunnelVoid = new THREE.Mesh(
      new THREE.CircleGeometry(8.6, 20, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.DoubleSide })
    );
    tunnelVoid.rotation.y = Math.PI / 2;
    tunnelVoid.position.set(-32.2, 1.2, 0);
    tunnelGroup.add(tunnelOuter, tunnelRim, tunnelVoid);
    scene.add(tunnelGroup);

    // ==================== BIG CONTAINER SHIP + ANCHOR + DAVIT ====================
    const shipGroup = new THREE.Group();
    scene.add(shipGroup);

    const hullMat = new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.45, metalness: 0.35 });
    const redKeelMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.5 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.6 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(44, 6.5, 16), hullMat);
    hull.position.set(-4, 3.2, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    shipGroup.add(hull);

    const keel = new THREE.Mesh(new THREE.BoxGeometry(45, 2.2, 15.2), redKeelMat);
    keel.position.set(-4, 0.2, 0);
    shipGroup.add(keel);

    const bowGeo = new THREE.ConeGeometry(8.2, 14, 4);
    bowGeo.rotateY(Math.PI / 4);
    bowGeo.rotateZ(-Math.PI / 2);
    const bow = new THREE.Mesh(bowGeo, hullMat);
    bow.scale.set(1, 0.72, 1.38);
    bow.position.set(24.5, 3.6, 0);
    bow.castShadow = true;
    shipGroup.add(bow);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(42, 0.5, 15.2), deckMat);
    deck.position.set(-3.5, 6.6, 0);
    deck.receiveShadow = true;
    shipGroup.add(deck);

    const bridge1 = new THREE.Mesh(new THREE.BoxGeometry(9, 7, 13.5), whiteMat);
    bridge1.position.set(-20, 10.2, 0);
    bridge1.castShadow = true;
    const bridge2 = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.6, 15), whiteMat);
    bridge2.position.set(-19.5, 15.5, 0);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 5, 12), new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.4 }));
    funnel.position.set(-23.5, 15.2, 0);
    shipGroup.add(bridge1, bridge2, funnel);

    // Davit / Ship Deck Crane (lowers small boat & loads containers into it)
    const shipCraneBase = new THREE.Group();
    shipCraneBase.position.set(4, 7, 6.5);
    const scPost = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 9, 10), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 }));
    scPost.position.y = 4.5;
    const scBoom = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 12), new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 }));
    scBoom.position.set(0, 8.8, 5);
    scBoom.rotation.x = -0.22;
    shipCraneBase.add(scPost, scBoom);
    shipGroup.add(shipCraneBase);

    // Heavy Steel Anchor + Chain (drops down to seabed y = -9.0)
    const anchorGroup = new THREE.Group();
    anchorGroup.position.set(22, 4.5, 7.2);
    const anchorFluke = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.34, 8, 14, Math.PI), darkSteelMat);
    anchorFluke.rotation.z = Math.PI;
    const anchorShank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.8, 8), darkSteelMat);
    anchorShank.position.y = 0.6;
    anchorGroup.add(anchorFluke, anchorShank);
    shipGroup.add(anchorGroup);

    const chainMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.3 });
    const anchorChain = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1, 6), chainMat);
    anchorChain.position.set(22, 4.5, 7.2);
    shipGroup.add(anchorChain);

    // ==================== SMALL CRUISE BOAT (DROPPED FROM BIG SHIP) ====================
    const boatGroup = new THREE.Group();
    const boatHull = new THREE.Mesh(new THREE.BoxGeometry(16, 2.4, 7.0), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 }));
    boatHull.position.y = 1.1;
    boatHull.castShadow = true;
    const boatBow = new THREE.Mesh(new THREE.ConeGeometry(3.5, 5.5, 4), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.35 }));
    boatBow.rotation.y = Math.PI / 4;
    boatBow.rotation.z = -Math.PI / 2;
    boatBow.scale.set(1, 0.7, 1.3);
    boatBow.position.set(10.5, 1.2, 0);
    const boatCabin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.6, 4.6), whiteMat);
    boatCabin.position.set(-5.0, 3.2, 0);
    boatGroup.add(boatHull, boatBow, boatCabin);
    scene.add(boatGroup);

    // ==================== PORT GANTRY CRANE (straddling dock edge & railway) ====================
    const gantryGroup = new THREE.Group();
    gantryGroup.position.set(82, 4.4, 16);
    const gantryMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.4, metalness: 0.4 });
    const legGeo = new THREE.BoxGeometry(1.8, 32, 1.8);
    for (const lx of [-10, 10]) {
      for (const lz of [-8, 8]) {
        const leg = new THREE.Mesh(legGeo, gantryMat);
        leg.position.set(lx, 16, lz);
        leg.castShadow = true;
        gantryGroup.add(leg);
      }
    }
    const boom = new THREE.Mesh(new THREE.BoxGeometry(24, 2.2, 64), gantryMat);
    boom.position.set(0, 32, -2);
    boom.castShadow = true;
    gantryGroup.add(boom);

    const trolley = new THREE.Mesh(new THREE.BoxGeometry(6, 1.8, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }));
    trolley.position.set(0, 30.2, 0);
    gantryGroup.add(trolley);

    const spreader = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.7, 3.6), darkSteelMat);
    spreader.position.set(0, 24, 0);
    gantryGroup.add(spreader);

    const cableMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const hoistCable = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 6), cableMat);
    gantryGroup.add(hoistCable);
    scene.add(gantryGroup);

    // Mooring Ropes (thrown from small boat bow & stern to dock bollards)
    const ropeMat = new THREE.LineBasicMaterial({ color: 0xfef08a });
    const ropeBowGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const ropeSternGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const ropeBow = new THREE.Line(ropeBowGeo, ropeMat);
    const ropeStern = new THREE.Line(ropeSternGeo, ropeMat);
    ropeBow.visible = false;
    ropeStern.visible = false;
    scene.add(ropeBow, ropeStern);

    // ==================== 5-CAR FREIGHT TRAIN & LOCOMOTIVE (Z = 28) ====================
    const trainGroup = new THREE.Group();
    trainGroup.position.set(-40, 4.8, 28);
    scene.add(trainGroup);

    const locoGroup = new THREE.Group();
    locoGroup.position.set(42, 0, 0);
    const locoBody = new THREE.Mesh(new THREE.BoxGeometry(13, 4.6, 4.2), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.5, roughness: 0.3 }));
    locoBody.position.y = 2.8;
    locoBody.castShadow = true;
    const locoCab = new THREE.Mesh(new THREE.BoxGeometry(4.5, 5.4, 4.3), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }));
    locoCab.position.set(3.2, 3.2, 0);
    const locoLight = new THREE.SpotLight(0xfef08a, 0.4, 65, 0.45, 0.5);
    locoLight.position.set(6.8, 3.4, 0);
    locoLight.target.position.set(35, 1, 0);
    locoGroup.add(locoBody, locoCab, locoLight, locoLight.target);
    trainGroup.add(locoGroup);

    const carSlotsX = [27, 15.5, 4, -7.5, -19];
    const carMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.45 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.3 });
    for (const cx of carSlotsX) {
      const flatbed = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.8, 4.2), carMat);
      flatbed.position.set(cx, 1.0, 0);
      flatbed.castShadow = true;
      flatbed.receiveShadow = true;
      trainGroup.add(flatbed);
      for (const wx of [cx - 3.6, cx + 3.6]) {
        for (const wz of [-2.0, 2.0]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.35, 10), wheelMat);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(wx, 0.5, wz);
          trainGroup.add(wheel);
        }
      }
    }

    // ==================== 5 TEXTURED 40FT CONTAINERS ====================
    const textures = [];
    const containers = CONTAINER_SPECS.map((spec) => {
      const tex = makeContainerTexture(spec.label, spec.color, spec.accent);
      textures.push(tex);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.25 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.6, 3.6), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    });

    const man = buildManMesh();
    scene.add(man);

    const updateSize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let rafId = null;
    let lastTs = performance.now();
    let elapsed = 0;

    const camPosTarget = new THREE.Vector3();
    const camLookTarget = new THREE.Vector3();
    const camPosSmooth = new THREE.Vector3(-42, 26, 36);
    const camLookSmooth = new THREE.Vector3(-12, 3, -10);

    const frame = (now) => {
      rafId = requestAnimationFrame(frame);
      if (document.hidden || !isVisibleRef.current) {
        lastTs = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      // Rate-limited monotonic/smooth progression (never jumps on fast scroll!)
      const diff = targetPRef.current - currentPRef.current;
      const maxStep = maxSpeedRef.current * dt;
      if (Math.abs(diff) > 0.0005) {
        const step = Math.sign(diff) * Math.min(Math.abs(diff), maxStep);
        currentPRef.current += step;
        setSmoothP(currentPRef.current);
        setIsAnimating(Math.abs(targetPRef.current - currentPRef.current) > 0.005);
      } else {
        if (currentPRef.current !== targetPRef.current) {
          currentPRef.current = targetPRef.current;
          setSmoothP(currentPRef.current);
        }
        setIsAnimating(false);
        manualLockRef.current = false;
      }

      const p = currentPRef.current;

      // Update completed stage tracker (forward-only lock support)
      let doneIdx = -1;
      for (let i = 0; i < VOYAGE_STAGES.length; i++) {
        if (p >= VOYAGE_STAGES[i].targetP - 0.008) doneIdx = i;
      }
      setCompletedStage((prev) => Math.max(prev, doneIdx));

      // 4D Vibrant Sky & Lighting Evolution (Golden Dawn -> Bright Turquoise Day -> Violet/Neon Sunset)
      const dayShift = ss(0.0, 0.45, p);
      const twilight = ss(0.55, 1.0, p);
      skyColor.setRGB(
        lerp(0.07, 0.16, dayShift) * (1 - twilight) + 0.05 * twilight,
        lerp(0.18, 0.36, dayShift) * (1 - twilight) + 0.09 * twilight,
        lerp(0.34, 0.58, dayShift) * (1 - twilight) + 0.24 * twilight
      );
      scene.fog.color.copy(skyColor);
      sunOrb.position.y = lerp(58, 22, twilight);
      sunLight.intensity = lerp(2.5, 1.4, twilight);
      dockSpot.intensity = lerp(0.8, 5.2, twilight);
      locoLight.intensity = p > 0.86 ? 6.0 : 0.6;

      // Animate clouds & blinking buoys
      for (let ci = 0; ci < clouds.length; ci++) {
        clouds[ci].position.x += dt * 1.1;
        if (clouds[ci].position.x > 280) clouds[ci].position.x = -120;
      }
      for (let bi = 0; bi < buoys.length; bi++) {
        buoys[bi].position.y = 0.8 + Math.sin(elapsed * 2.2 + bi) * 0.3;
      }

      // Ocean waves
      for (let i = 0; i < oceanPos.count; i++) {
        const x = oceanPos.getX(i);
        const z = oceanPos.getZ(i);
        const w =
          Math.sin(x * 0.09 + elapsed * 1.8) * 0.55 +
          Math.cos(z * 0.11 + elapsed * 1.4) * 0.45;
        oceanPos.setY(i, oceanBaseY[i] + w);
      }
      oceanPos.needsUpdate = true;
      oceanGeo.computeVertexNormals();

      // 1. BIG SHIP: sails in open sea (-78 -> -52 in Stage 1), then to near-land coast (-52 -> -18 in Stage 2) & drops anchor!
      const shipX = p < 0.12 ? lerp(-78, -52, ss(0.0, 0.12, p)) : lerp(-52, -18, ss(0.12, 0.22, p));
      const shipZ = -26;
      const shipBob = Math.sin(elapsed * 1.3) * 0.38;
      shipGroup.position.set(shipX, shipBob, shipZ);
      shipGroup.rotation.z = Math.sin(elapsed * 1.1) * 0.015;

      // Anchor drops from y=4.5 down through water to seabed y=-8.2 (0.16 -> 0.24)
      const anchorDrop = ss(0.16, 0.24, p);
      const anchorY = lerp(4.5, -8.2, anchorDrop);
      anchorGroup.position.y = anchorY;
      const chainLen = Math.max(0.5, 4.5 - anchorY);
      anchorChain.scale.y = chainLen;
      anchorChain.position.y = 4.5 - chainLen * 0.5;

      // Splash ring when anchor hits water & seabed
      if (p > 0.16 && p < 0.28) {
        const ringT = (elapsed * 0.8) % 1;
        splashRing.position.set(shipX + 22, 0.15, shipZ + 7.2);
        splashRing.scale.setScalar(1 + ringT * 3.2);
        splashRing.material.opacity = (1 - ringT) * 0.65;
      } else {
        splashRing.material.opacity = 0;
      }

      // 2. SMALL BOAT: Drops from big ship (0.24 -> 0.31), loads 5 containers (0.31 -> 0.38),
      //    sails along the side of the land (0.38 -> 0.50), then turns right & docks with ropes at Z = -5.8 (0.50 -> 0.64)!
      const boatLower = ss(0.24, 0.31, p);
      const coastSail = ss(0.38, 0.56, p);
      const turnRightDock = ss(0.54, 0.64, p);

      let boatX, boatY, boatZ, boatYaw;
      if (p < 0.38) {
        boatX = shipX + 4;
        boatY = lerp(8.5, 0.15, boatLower) + (boatLower > 0.85 ? Math.sin(elapsed * 2.0) * 0.22 : 0);
        boatZ = shipZ + lerp(8.0, 14.5, boatLower);
        boatYaw = 0;
      } else {
        boatX = lerp(shipX + 4, 82, coastSail);
        boatY = Math.sin(elapsed * 1.8) * 0.2 * (1 - turnRightDock);
        boatZ = lerp(-14.0, -5.8, turnRightDock);
        boatYaw = -Math.sin(turnRightDock * Math.PI) * 0.55;
      }
      boatGroup.position.set(boatX, boatY, boatZ);
      boatGroup.rotation.y = boatYaw;

      // Mooring ropes thrown from boat to dock bollards (p >= 0.58)
      if (p >= 0.58 && p < 0.88) {
        ropeBow.visible = true;
        ropeStern.visible = true;
        ropeBowGeo.setFromPoints([
          new THREE.Vector3(boatX + 8, boatY + 2.2, boatZ + 3.2),
          new THREE.Vector3(96, 5.4, 1.6),
        ]);
        ropeSternGeo.setFromPoints([
          new THREE.Vector3(boatX - 7, boatY + 2.2, boatZ + 3.2),
          new THREE.Vector3(74, 5.4, 1.6),
        ]);
      } else {
        ropeBow.visible = false;
        ropeStern.visible = false;
      }

      // 3. TRAIN ARRIVAL (0.62 -> 0.70) & DEPARTURE INTO TUNNEL (0.86 -> 1.00)
      const trainArrive = ss(0.62, 0.70, p);
      const trainLeave = ss(0.86, 1.0, p);
      const trainX = p < 0.86 ? lerp(-25, 80, trainArrive) : lerp(80, 238, trainLeave * trainLeave);
      trainGroup.position.set(trainX, 4.8, 28);

      // 4. 5 CONTAINERS: Fit into small boat (0.31 -> 0.38), then gantry crane lifts 1-by-1 onto 5 train cars (0.66 -> 0.86)
      let activeCraneX = 0;
      let activeCraneZ = 0;
      let activeSpreaderY = 25;

      for (let i = 0; i < 5; i++) {
        const cMesh = containers[i];
        const fitStart = 0.31 + i * 0.014;
        const fitEnd = fitStart + 0.014;
        const loadStart = 0.66 + i * 0.04;
        const loadEnd = loadStart + 0.038;

        const shipSlotX = shipX + (i % 3) * 10 - 12;
        const shipSlotY = 8.6 + Math.floor(i / 3) * 3.8 + shipBob;
        const shipSlotZ = shipZ + (i < 3 ? -3.5 : 3.5);

        const boatSlotX = boatX + (i - 2) * 3.1;
        const boatSlotY = boatY + 3.2 + (i % 2) * 1.4;
        const boatSlotZ = boatZ;

        const carWorldX = trainX + carSlotsX[i];
        const carWorldY = 7.6;
        const carWorldZ = 28;

        if (p < fitStart) {
          cMesh.position.set(shipSlotX, shipSlotY, shipSlotZ);
          cMesh.scale.setScalar(1);
        } else if (p >= fitStart && p < fitEnd) {
          const k = ss(fitStart, fitEnd, p);
          shipCraneBase.rotation.y = lerp(0, -1.2, k);
          cMesh.position.set(
            lerp(shipSlotX, boatSlotX, k),
            lerp(shipSlotY, boatSlotY, k) + Math.sin(k * Math.PI) * 6,
            lerp(shipSlotZ, boatSlotZ, k)
          );
          cMesh.scale.setScalar(lerp(1, 0.72, k));
        } else if (p < loadStart) {
          cMesh.position.set(boatSlotX, boatSlotY, boatSlotZ);
          cMesh.scale.setScalar(0.72);
        } else if (p >= loadStart && p < loadEnd) {
          const k = ss(loadStart, loadEnd, p);
          const cx = lerp(boatSlotX, carWorldX, k);
          const cz = lerp(boatSlotZ, carWorldZ, k);
          const cy = lerp(boatY + 4, carWorldY, k) + Math.sin(k * Math.PI) * 15.5;
          cMesh.position.set(cx, cy, cz);
          cMesh.scale.setScalar(lerp(0.72, 1, k));

          activeCraneX = cx - gantryGroup.position.x;
          activeCraneZ = cz - gantryGroup.position.z;
          activeSpreaderY = cy + 2.2 - gantryGroup.position.y;
        } else {
          cMesh.position.set(carWorldX, carWorldY, carWorldZ);
          cMesh.scale.setScalar(1);
        }
      }

      // Gantry Trolley & Cable
      trolley.position.set(activeCraneX, 30.2, activeCraneZ);
      spreader.position.set(activeCraneX, activeSpreaderY, activeCraneZ);
      const cableH = Math.max(0.5, 30.2 - activeSpreaderY);
      hoistCable.scale.y = cableH;
      hoistCable.position.set(activeCraneX, activeSpreaderY + cableH * 0.5, activeCraneZ);

      // 5. WIDE CINEMATIC MAN & CABIN-VIEW CAMERA ACROSS ALL 7 STAGES
      if (p < 0.12) {
        // Stage 1: Open sea voyage past buoys & lighthouse
        man.position.set(shipX + 14, 7.0 + shipBob, shipZ + 5.2);
        man.rotation.y = -0.2;
        camPosTarget.set(shipX + 26, 23, shipZ + 42);
        camLookTarget.set(shipX + 8, 5, shipZ + 2);
      } else if (p < 0.24) {
        // Stage 2: Coast arrival & anchor touchdown on seabed
        const lookDown = ss(0.16, 0.24, p);
        man.position.set(shipX + 14, 7.0 + shipBob, shipZ + 5.2);
        man.rotation.y = -0.3;
        camPosTarget.set(shipX + lerp(28, 34, lookDown), lerp(23, 20, lookDown), shipZ + 42);
        camLookTarget.set(shipX + 6, lerp(4.0, -3.5, lookDown), shipZ + 2);
      } else if (p < 0.38) {
        // Stage 3: Small boat lowers from big ship & loads 5 containers
        man.position.set(shipX + 2, 7.0 + shipBob, shipZ + 5.5);
        man.rotation.y = 0.0;
        camPosTarget.set(shipX + 24, 24, shipZ + 46);
        camLookTarget.set(shipX + 2, 4.5, shipZ + 6);
      } else if (p < 0.50) {
        // Stage 4: Coastal run along side of land with lighthouse & skyline ahead
        man.position.set(boatX - 2, boatY + 2.4, boatZ);
        man.rotation.y = 0;
        camPosTarget.set(boatX - 20, 18, boatZ - 26);
        camLookTarget.set(boatX + 35, 8, 10);
      } else if (p < 0.64) {
        // Stage 5: Cabin view turning right toward huge docking station & throwing mooring ropes
        man.position.set(boatX - 2, boatY + 2.4, boatZ);
        man.rotation.y = boatYaw;
        camPosTarget.set(boatX - 18, 16.5, boatZ - 24);
        camLookTarget.set(lerp(boatX + 35, 86, turnRightDock), 7.5, lerp(-4, 6, turnRightDock));
      } else if (p < 0.86) {
        // Stage 6: Waterfront-side unobstructed view of boat, gantry crane, Port Terminal & arriving 5-car train!
        man.position.set(52, 4.6, 8);
        man.rotation.y = 0.3;
        camPosTarget.set(34, 24, -18);
        camLookTarget.set(84, 9.5, 22);
      } else {
        // Stage 7: Waterfront-side unobstructed tracking shot of loaded 5-car train entering the neon tunnel!
        man.position.set(lerp(52, 68, ss(0.86, 0.96, p)), 4.6, 10);
        man.rotation.y = 0.4;
        camPosTarget.set(trainX - 16, 22, -12);
        camLookTarget.set(Math.min(244, trainX + 36), 8.5, 28);
      }

      camPosTarget.x += mouseRef.current.x * 3.5;
      camPosTarget.y -= mouseRef.current.y * 2.0;

      const camSmooth = 1 - Math.exp(-5.0 * dt);
      camPosSmooth.lerp(camPosTarget, camSmooth);
      camLookSmooth.lerp(camLookTarget, camSmooth);
      camera.position.copy(camPosSmooth);
      camera.lookAt(camLookSmooth);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(frame);

    // Thorough GPU memory disposal on unmount
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      apronTex.dispose();
      portSignTex.dispose();
      for (const tex of textures) tex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  const activeStageIdx = useMemo(() => {
    if (smoothP < 0.12) return 0;
    if (smoothP < 0.24) return 1;
    if (smoothP < 0.38) return 2;
    if (smoothP < 0.50) return 3;
    if (smoothP < 0.64) return 4;
    if (smoothP < 0.86) return 5;
    return 6;
  }, [smoothP]);

  const loadedCarsCount = useMemo(() => {
    if (smoothP < 0.66) return 0;
    if (smoothP >= 0.86) return 5;
    return Math.min(5, Math.floor(((smoothP - 0.66) / 0.20) * 5) + 1);
  }, [smoothP]);

  // Forward-only, animation-locked stage runner (5-10s smooth transition per step!)
  const playStage = (idx) => {
    if (isAnimating) return;
    const targetStage = VOYAGE_STAGES[idx];
    if (!targetStage) return;
    // Enforce forward-only progression (can only advance to next uncompleted stage)
    if (idx > completedStage + 1) return;

    const dist = Math.abs(targetStage.targetP - currentPRef.current);
    maxSpeedRef.current = Math.max(0.04, dist / targetStage.durationSec);
    manualLockRef.current = true;
    targetPRef.current = targetStage.targetP;
    setIsAnimating(true);

    const el = runwayRef.current;
    if (el) {
      const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
      const absTop = el.getBoundingClientRect().top + window.scrollY - 60 + targetStage.targetP * totalScrollable;
      window.scrollTo({ top: Math.max(0, absTop), behavior: "smooth" });
    }
  };

  const nextStageIdx = Math.min(VOYAGE_STAGES.length - 1, completedStage + 1);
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
        {/* Full-Screen 4D WebGL Canvas */}
        <div ref={mountRef} className="cinema-canvas-3d" />

        {/* On-Image Top HUD */}
        <div className="cinema-hud-top">
          <div
            className="cinema-glass-overlay"
            style={{
              transform: `perspective(1100px) rotateX(${(-mouseTilt.y * 2.0).toFixed(2)}deg) rotateY(${(mouseTilt.x * 2.2).toFixed(2)}deg)`,
            }}
          >
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
              <span className="prism-tag blue" style={{ color: "#bae6fd", borderColor: "rgba(56,189,248,0.45)" }}>
                <StageIcon size={12} /> {currentStage.tag}
              </span>
              <span className="prism-tag purple" style={{ color: "#ddd6fe", borderColor: "rgba(167,139,250,0.4)" }}>
                <Eye size={12} /> 4D Man Perspective • {activeField}
              </span>
            </div>
            <h1 style={{ margin: "0 0 6px", fontSize: "clamp(19px, 2.3vw, 27px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.18 }}>
              {currentStage.title}
            </h1>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "rgba(226, 232, 240, 0.90)" }}>
              {currentStage.desc}
            </p>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", pointerEvents: "auto" }}>
            <button
              type="button"
              disabled={isAnimating || completedStage >= VOYAGE_STAGES.length - 1}
              className="btn-prism-glass btn-prism-sm"
              style={{
                background: isAnimating ? "rgba(245, 158, 11, 0.25)" : "rgba(14, 165, 233, 0.35)",
                color: "#f8fafc",
                borderColor: "rgba(56,189,248,0.5)",
                opacity: isAnimating ? 0.72 : 1,
                cursor: isAnimating ? "not-allowed" : "pointer",
              }}
              onClick={() => playStage(nextStageIdx)}
            >
              {isAnimating ? (
                <>
                  <Lock size={13} /> Animating ({currentStage.durationSec}s)...
                </>
              ) : completedStage >= VOYAGE_STAGES.length - 1 ? (
                <>
                  <CheckCircle2 size={13} /> Voyage Complete
                </>
              ) : (
                <>
                  Next Step ({VOYAGE_STAGES[nextStageIdx].durationSec}s) <ArrowRight size={13} />
                </>
              )}
            </button>
            <button
              type="button"
              disabled={isAnimating}
              className="btn-prism-glass btn-prism-sm"
              style={{
                background: "rgba(15, 23, 42, 0.66)",
                color: "#e2e8f0",
                borderColor: "rgba(148,163,184,0.35)",
                opacity: isAnimating ? 0.55 : 1,
              }}
              onClick={onScrollToHub}
            >
              Skip to Studio Hub <ArrowDown size={13} />
            </button>
            <button
              type="button"
              disabled={isAnimating}
              className="btn-prism-primary"
              style={{ padding: "7px 15px", fontSize: 12.5, opacity: isAnimating ? 0.6 : 1 }}
              onClick={() => onStartExam({ field: activeField, mode: "ml-mock-2027" })}
            >
              <MonitorPlay size={14} /> Launch {activeField} CBT
            </button>
          </div>
        </div>

        {/* Floating On-Scene Callout Chips */}
        <div className="cinema-callout-layer">
          {activeStageIdx === 0 && (
            <div className="cinema-3d-chip" style={{ right: "12%", bottom: "26%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#7dd3fc" }}>OPEN SEA VOYAGE</div>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                {fieldName} • {health?.counts?.totalPapersAllFields ?? 560} Papers Onboard
              </div>
            </div>
          )}
          {activeStageIdx === 1 && (
            <div className="cinema-3d-chip" style={{ right: "12%", bottom: "26%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#fbbf24" }}>ANCHOR TOUCHING SEABED</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Anchored Near Coastline</div>
            </div>
          )}
          {activeStageIdx === 2 && (
            <div className="cinema-3d-chip" style={{ right: "14%", top: "40%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8" }}>SMALL BOAT LOWERED</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Fitting All 5 GATE Containers Aboard</div>
            </div>
          )}
          {activeStageIdx === 3 && (
            <div className="cinema-3d-chip" style={{ right: "14%", top: "38%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#a78bfa" }}>COASTAL RUN ALONG LAND</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Passing Lighthouse &amp; Port Skyline</div>
            </div>
          )}
          {activeStageIdx === 4 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>TURNING RIGHT &amp; THROWING ROPES</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Mooring Alongside Illuminated Dock</div>
            </div>
          )}
          {activeStageIdx === 5 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%", borderColor: "rgba(250,204,21,0.65)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#fcd34d" }}>CRANE TO 5-CAR TRAIN</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                Container {loadedCarsCount} / 5 Placed Into Train Car {loadedCarsCount}
              </div>
            </div>
          )}
          {activeStageIdx === 6 && (
            <div className="cinema-3d-chip" style={{ left: "50%", top: "40%", transform: "translate(-50%, -50%)", borderColor: "rgba(16,185,129,0.75)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>5 / 5 FILLED • ENTERING TUNNEL</div>
              <div style={{ fontSize: 13.5, fontWeight: 800 }}>Delivering {activeField} Exam Center!</div>
            </div>
          )}
        </div>

        {/* Bottom Glass Progress & Locked Forward-Only Stage Pills */}
        <div className="cinema-hud-bottom">
          <div className="prism-progress-track" style={{ height: 5, marginBottom: 10, background: "rgba(255,255,255,0.14)" }}>
            <div className="prism-progress-fill" style={{ width: `${Math.max(6, Math.round(smoothP * 100))}%` }} />
          </div>
          <div className="cinema-sandwich-dots">
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {VOYAGE_STAGES.map((st, idx) => {
                const locked = isAnimating || idx > completedStage + 1 || idx <= completedStage;
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={locked}
                    onClick={() => playStage(idx)}
                    className={`prism-pill ${activeStageIdx === idx ? "active" : ""}`}
                    style={{
                      fontSize: 11.5,
                      padding: "5px 11px",
                      color: activeStageIdx === idx ? "#fff" : "rgba(226,232,240,0.82)",
                      opacity: isAnimating && activeStageIdx !== idx ? 0.5 : 1,
                      cursor: locked ? "not-allowed" : "pointer",
                    }}
                  >
                    {idx <= completedStage && <CheckCircle2 size={11} />}
                    {isAnimating && idx > completedStage && <Lock size={10} />}
                    {st.tag}
                  </button>
                );
              })}
            </div>
            <span style={{ fontSize: 11.5, color: "rgba(186,230,253,0.85)", fontWeight: 600 }}>
              {isAnimating ? "Completing animation..." : `Scroll or click Next Step • ${Math.round(smoothP * 100)}%`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
