import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  Anchor,
  ArrowDown,
  CheckCircle2,
  Compass,
  Eye,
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

const VOYAGE_STAGES = [
  {
    id: 0,
    tag: "01 • Captain POV & Anchor",
    title: "Man's Perspective: Big Container Ship Drops Anchor at Sea",
    desc: "Standing on the forward deck of the flagship container vessel, watch from your perspective as the ship slows and drops its heavy steel anchor into the 4D ocean.",
    icon: Anchor,
  },
  {
    id: 1,
    tag: "02 • Feeder Boat Transfer",
    title: "Small Feeder Boat Pulls Alongside — Loading Container",
    desc: "A nimble feeder boat arrives beside the anchored container ship while the deck crane hoists calibrated GATE cargo cleanly onto the small boat.",
    icon: Ship,
  },
  {
    id: 2,
    tag: "03 • Port Docking",
    title: "Slowly Docking at the Illuminated IITM Port Terminal",
    desc: "The vessel glides smoothly into the concrete berth alongside the towering gantry crane and waiting 5-car freight train.",
    icon: Compass,
  },
  {
    id: 3,
    tag: "04 • 5-Container Train Load",
    title: "Gantry Crane Loads 5 Containers One-by-One Onto Train",
    desc: "Watch as the automated crane lifts 5 distinct syllabus & paper containers one by one and locks each onto 5 separate freight train cars.",
    icon: PackageCheck,
  },
  {
    id: 4,
    tag: "05 • Train Departure",
    title: "All 5 Cars Filled — Express Train Surges Forward",
    desc: "With all 5 containers secured, the locomotive powers up its headlight and drives forward down the railway straight into your GATE 2027 Exam Center.",
    icon: TrainFront,
  },
];

function makeContainerTexture(label, bgHex, accentHex) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");

  g.fillStyle = bgHex;
  g.fillRect(0, 0, 512, 256);

  // Corrugated steel ribs
  for (let x = 0; x < 512; x += 24) {
    g.fillStyle = "rgba(0,0,0,0.18)";
    g.fillRect(x, 0, 10, 256);
    g.fillStyle = "rgba(255,255,255,0.08)";
    g.fillRect(x + 10, 0, 5, 256);
  }

  // Steel frame border
  g.strokeStyle = "rgba(255,255,255,0.35)";
  g.lineWidth = 10;
  g.strokeRect(6, 6, 500, 244);

  // Label plate
  g.fillStyle = "rgba(15, 23, 42, 0.78)";
  g.fillRect(46, 76, 420, 104);
  g.strokeStyle = accentHex;
  g.lineWidth = 3;
  g.strokeRect(46, 76, 420, 104);

  g.fillStyle = "#f8fafc";
  g.font = "bold 36px Inter, system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(label, 256, 120);

  g.fillStyle = accentHex;
  g.font = "600 18px ui-monospace, monospace";
  g.fillText("GATE 2027 • VERIFIED CARGO", 256, 158);

  const tex = new THREE.CanvasTexture(c);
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

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), skinMat);
  head.position.y = 2.85;
  head.castShadow = true;
  man.add(head);

  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), helmetMat);
  helmet.position.y = 2.92;
  helmet.castShadow = true;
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
  const mouseRef = useRef({ x: 0, y: 0 });
  const [smoothP, setSmoothP] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Scroll progress tracker
  useEffect(() => {
    const onScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
      const scrolled = clamp(-rect.top / totalScrollable);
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

  // Real-time 4D Three.js WebGL Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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
    scene.background = new THREE.Color(0x061326);
    scene.fog = new THREE.FogExp2(0x0a1e38, 0.0052);

    const camera = new THREE.PerspectiveCamera(54, 16 / 9, 0.5, 650);

    // 4D Lighting (shifts from golden dawn to bright harbor to twilight neon)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    sunLight.position.set(55, 78, 42);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 260;
    const d = 110;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    const dockSpot = new THREE.PointLight(0x38bdf8, 0, 140);
    dockSpot.position.set(42, 32, 6);
    scene.add(dockSpot);

    // Animated 3D Ocean Surface
    const oceanGeo = new THREE.PlaneGeometry(520, 360, 96, 72);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanPos = oceanGeo.attributes.position;
    const oceanBaseY = new Float32Array(oceanPos.count);
    for (let i = 0; i < oceanPos.count; i++) oceanBaseY[i] = oceanPos.getY(i);

    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0b4f82,
      roughness: 0.18,
      metalness: 0.55,
      flatShading: false,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.position.set(-40, 0, 0);
    ocean.receiveShadow = true;
    scene.add(ocean);

    // ==================== PORT TERMINAL & RAILWAY TRACK ====================
    const portGroup = new THREE.Group();
    scene.add(portGroup);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, metalness: 0.1 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(260, 6, 76), concreteMat);
    pier.position.set(135, 1.2, 16);
    pier.receiveShadow = true;
    portGroup.add(pier);

    // Pier pilings & safety bollards
    for (let px = 15; px <= 245; px += 28) {
      const piling = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 10, 12), darkSteelMat);
      piling.position.set(px, -3, -20);
      portGroup.add(piling);
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 1.4, 12), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 }));
      bollard.position.set(px, 4.8, -18);
      portGroup.add(bollard);
    }

    // Steel Railway Tracks along Pier (z = 26)
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.25 });
    for (const rz of [23.8, 28.2]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(255, 0.45, 0.35), railMat);
      rail.position.set(135, 4.5, rz);
      portGroup.add(rail);
    }
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 });
    for (let sx = 12; sx <= 255; sx += 3.2) {
      const sleeper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 6.2), sleeperMat);
      sleeper.position.set(sx, 4.3, 26);
      portGroup.add(sleeper);
    }

    // Illuminated GATE 2027 Exam Center Arch at end of track (x = 225)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(228, 4.2, 26);
    const archMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, emissive: 0x312e81, emissiveIntensity: 0.7, roughness: 0.3 });
    const pLeft = new THREE.Mesh(new THREE.BoxGeometry(3, 22, 3), archMat);
    pLeft.position.set(0, 11, -11);
    const pRight = pLeft.clone();
    pRight.position.set(0, 11, 11);
    const pTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.6, 26), archMat);
    pTop.position.set(0, 22, 0);
    portalGroup.add(pLeft, pRight, pTop);
    scene.add(portalGroup);

    // ==================== BIG CONTAINER SHIP + ANCHOR ====================
    const shipGroup = new THREE.Group();
    scene.add(shipGroup);

    const hullMat = new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.45, metalness: 0.35 });
    const redKeelMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.5 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.6 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });

    // Main hull + keel
    const hull = new THREE.Mesh(new THREE.BoxGeometry(44, 6.5, 16), hullMat);
    hull.position.set(-4, 3.2, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    shipGroup.add(hull);

    const keel = new THREE.Mesh(new THREE.BoxGeometry(45, 2.2, 15.2), redKeelMat);
    keel.position.set(-4, 0.2, 0);
    shipGroup.add(keel);

    // Tapered Bow Cone/Wedge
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

    // Multi-tier White Bridge Superstructure & Radar
    const bridge1 = new THREE.Mesh(new THREE.BoxGeometry(9, 7, 13.5), whiteMat);
    bridge1.position.set(-20, 10.2, 0);
    bridge1.castShadow = true;
    const bridge2 = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.6, 15), whiteMat);
    bridge2.position.set(-19.5, 15.5, 0);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 5, 14), new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.4 }));
    funnel.position.set(-23.5, 15.2, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 6, 8), railMat);
    mast.position.set(-19.5, 20, 0);
    shipGroup.add(bridge1, bridge2, funnel, mast);

    // Ship Deck Crane (for Stage 2 transfer to small feeder boat)
    const shipCraneBase = new THREE.Group();
    shipCraneBase.position.set(5, 7, 6);
    const scPost = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 9, 12), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 }));
    scPost.position.y = 4.5;
    const scBoom = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 13), new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 }));
    scBoom.position.set(0, 8.8, 5.5);
    scBoom.rotation.x = -0.22;
    shipCraneBase.add(scPost, scBoom);
    shipGroup.add(shipCraneBase);

    // Animated Steel Anchor + Chain
    const anchorGroup = new THREE.Group();
    anchorGroup.position.set(22, 4.5, -6.5);
    const anchorFluke = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.32, 8, 16, Math.PI), darkSteelMat);
    anchorFluke.rotation.z = Math.PI;
    const anchorShank = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.6, 8), darkSteelMat);
    anchorShank.position.y = 0.6;
    anchorGroup.add(anchorFluke, anchorShank);
    shipGroup.add(anchorGroup);

    const chainMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.3 });
    const anchorChain = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1, 6), chainMat);
    anchorChain.position.set(22, 4.5, -6.5);
    shipGroup.add(anchorChain);

    // ==================== SMALL FEEDER BOAT ====================
    const boatGroup = new THREE.Group();
    const boatHull = new THREE.Mesh(new THREE.BoxGeometry(15, 2.4, 6.4), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 }));
    boatHull.position.y = 1.1;
    boatHull.castShadow = true;
    const boatBow = new THREE.Mesh(new THREE.ConeGeometry(3.2, 5.5, 4), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.35 }));
    boatBow.rotation.y = Math.PI / 4;
    boatBow.rotation.z = -Math.PI / 2;
    boatBow.scale.set(1, 0.7, 1.3);
    boatBow.position.set(10, 1.2, 0);
    const boatCabin = new THREE.Mesh(new THREE.BoxGeometry(4, 2.6, 4.4), whiteMat);
    boatCabin.position.set(-4.5, 3.2, 0);
    boatGroup.add(boatHull, boatBow, boatCabin);
    scene.add(boatGroup);

    // ==================== PORT GANTRY CRANE ====================
    const gantryGroup = new THREE.Group();
    gantryGroup.position.set(55, 4.2, -12);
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
    const boom = new THREE.Mesh(new THREE.BoxGeometry(24, 2.2, 56), gantryMat);
    boom.position.set(0, 32, 14);
    boom.castShadow = true;
    gantryGroup.add(boom);

    const trolley = new THREE.Mesh(new THREE.BoxGeometry(6, 1.8, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }));
    trolley.position.set(0, 30.2, 12);
    gantryGroup.add(trolley);

    const spreader = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.7, 3.6), darkSteelMat);
    spreader.position.set(0, 24, 12);
    gantryGroup.add(spreader);

    const cableMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const hoistCable = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 6), cableMat);
    gantryGroup.add(hoistCable);
    scene.add(gantryGroup);

    // ==================== 5-CAR FREIGHT TRAIN & LOCOMOTIVE ====================
    const trainGroup = new THREE.Group();
    trainGroup.position.set(60, 4.7, 26);
    scene.add(trainGroup);

    // Diesel-Electric Locomotive at front (x = +42 relative to trainGroup)
    const locoGroup = new THREE.Group();
    locoGroup.position.set(42, 0, 0);
    const locoBody = new THREE.Mesh(new THREE.BoxGeometry(13, 4.6, 4.2), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.5, roughness: 0.3 }));
    locoBody.position.y = 2.8;
    locoBody.castShadow = true;
    const locoCab = new THREE.Mesh(new THREE.BoxGeometry(4.5, 5.4, 4.3), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }));
    locoCab.position.set(3.2, 3.2, 0);
    const locoLight = new THREE.SpotLight(0xfef08a, 0, 65, 0.45, 0.5);
    locoLight.position.set(6.8, 3.4, 0);
    locoLight.target.position.set(35, 1, 0);
    locoGroup.add(locoBody, locoCab, locoLight, locoLight.target);
    trainGroup.add(locoGroup);

    // 5 Flatbed Train Cars (indices 0..4, spaced by 11.5 units behind locomotive)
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
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.35, 12), wheelMat);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(wx, 0.5, wz);
          trainGroup.add(wheel);
        }
      }
    }

    // ==================== 5 TEXTURED 40FT CONTAINERS ====================
    const containers = CONTAINER_SPECS.map((spec) => {
      const tex = makeContainerTexture(spec.label, spec.color, spec.accent);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.25 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.6, 3.6), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    });

    // ==================== THE MAN (CAPTAIN / OPERATOR) ====================
    const man = buildManMesh();
    scene.add(man);

    // Resize observer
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

    // 60/120fps Render Loop
    let rafId = null;
    let lastTs = performance.now();
    let elapsed = 0;

    const camPosTarget = new THREE.Vector3();
    const camLookTarget = new THREE.Vector3();
    const camPosSmooth = new THREE.Vector3(-42, 16, 18);
    const camLookSmooth = new THREE.Vector3(10, 6, 0);

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      const alpha = 1 - Math.exp(-7.5 * dt);
      const diff = targetPRef.current - currentPRef.current;
      currentPRef.current += diff * alpha;
      const p = currentPRef.current;
      if (Math.abs(diff) > 0.0003) setSmoothP(p);

      // 4D Time-of-day sky & lighting progression
      const twilight = ss(0.45, 0.95, p);
      sunLight.intensity = lerp(2.3, 1.35, twilight);
      dockSpot.intensity = lerp(0.5, 4.5, twilight);
      locoLight.intensity = p > 0.85 ? 5.0 : 0.4;

      // Animate 3D Ocean Waves
      for (let i = 0; i < oceanPos.count; i++) {
        const x = oceanPos.getX(i);
        const z = oceanPos.getZ(i);
        const w =
          Math.sin(x * 0.09 + elapsed * 1.9) * 0.65 +
          Math.cos(z * 0.11 + elapsed * 1.45) * 0.5 +
          Math.sin((x + z) * 0.06 - elapsed * 1.1) * 0.35;
        oceanPos.setY(i, oceanBaseY[i] + w);
      }
      oceanPos.needsUpdate = true;
      oceanGeo.computeVertexNormals();

      // 1. Ship motion: arrives at anchor spot (-24 -> -12), then docks slowly at pier (-12 -> 42)
      const shipX = p < 0.4 ? lerp(-28, -12, ss(0.0, 0.16, p)) : lerp(-12, 42, ss(0.4, 0.58, p));
      const shipZ = p < 0.4 ? -12 : lerp(-12, -16, ss(0.4, 0.58, p));
      const shipBob = Math.sin(elapsed * 1.4) * (1 - ss(0.45, 0.58, p)) * 0.45;
      shipGroup.position.set(shipX, shipBob, shipZ);
      shipGroup.rotation.z = Math.sin(elapsed * 1.1) * 0.015 * (1 - ss(0.45, 0.58, p));

      // Anchor drop (Stage 1: p 0.08 -> 0.22)
      const anchorDrop = ss(0.07, 0.20, p) * (1 - ss(0.36, 0.44, p));
      const anchorY = lerp(4.5, -3.5, anchorDrop);
      anchorGroup.position.y = anchorY;
      const chainLen = Math.max(0.5, 4.5 - anchorY);
      anchorChain.scale.y = chainLen;
      anchorChain.position.y = 4.5 - chainLen * 0.5;

      // 2. Small Feeder Boat pulls alongside big ship (Stage 2) & transfers into dock
      const boatPullIn = ss(0.18, 0.30, p);
      const boatX = p < 0.4 ? lerp(shipX - 38, shipX + 4, boatPullIn) : lerp(shipX + 4, 54, ss(0.4, 0.56, p));
      const boatZ = p < 0.4 ? lerp(28, 13, boatPullIn) + shipZ : lerp(shipZ + 13, -6, ss(0.4, 0.56, p));
      boatGroup.position.set(boatX, Math.sin(elapsed * 2.1) * 0.35, boatZ);

      // 3. Train departure (Stage 5: p 0.86 -> 1.00 after all 5 containers loaded!)
      const trainDrive = ss(0.86, 1.0, p);
      const trainX = lerp(60, 178, trainDrive * trainDrive);
      trainGroup.position.set(trainX, 4.7, 26);

      // 4. Position all 5 Containers (Stage 1-2 on ship/boat -> Stage 4 crane loads 1-by-1 onto 5 train cars!)
      // Stage 4 runs p = 0.58 to 0.86 (each container gets a 0.056 slice)
      let activeCraneX = 0;
      let activeCraneZ = 12;
      let activeSpreaderY = 25;

      for (let i = 0; i < 5; i++) {
        const cMesh = containers[i];
        const slotStart = 0.58 + i * 0.056;
        const slotEnd = slotStart + 0.054;
        const carWorldX = trainX + carSlotsX[i];
        const carWorldY = 7.5;
        const carWorldZ = 26;

        // Staging position on ship / pier before crane lifts it
        const deckX = shipX + (i % 3) * 10 - 12;
        const deckY = 8.6 + Math.floor(i / 3) * 3.8 + shipBob;
        const deckZ = shipZ + (i < 3 ? -3.5 : 3.5);

        if (i === 0 && p >= 0.24 && p < 0.58) {
          // Container 1 transferred to small feeder boat by ship crane!
          const lift = ss(0.24, 0.36, p);
          shipCraneBase.rotation.y = lerp(0, -1.35, lift);
          cMesh.position.set(
            lerp(deckX, boatX + 1, lift),
            lerp(deckY, 4.2, lift) + Math.sin(lift * Math.PI) * 9,
            lerp(deckZ, boatZ, lift)
          );
        } else if (p < slotStart) {
          cMesh.position.set(deckX, deckY, deckZ);
        } else if (p >= slotStart && p < slotEnd) {
          const k = ss(slotStart, slotEnd, p);
          const pickX = i === 0 ? boatX + 1 : deckX;
          const pickY = i === 0 ? 4.2 : deckY;
          const pickZ = i === 0 ? boatZ : deckZ;
          const cx = lerp(pickX, carWorldX, k);
          const cz = lerp(pickZ, carWorldZ, k);
          const cy = lerp(pickY, carWorldY, k) + Math.sin(k * Math.PI) * 13.5;
          cMesh.position.set(cx, cy, cz);

          activeCraneX = cx - gantryGroup.position.x;
          activeCraneZ = cz - gantryGroup.position.z;
          activeSpreaderY = cy + 2.2 - gantryGroup.position.y;
        } else {
          cMesh.position.set(carWorldX, carWorldY, carWorldZ);
        }
      }

      // Animate Gantry Trolley, Spreader & Hoist Cable
      trolley.position.set(activeCraneX, 30.2, activeCraneZ);
      spreader.position.set(activeCraneX, activeSpreaderY, activeCraneZ);
      const cableH = Math.max(0.5, 30.2 - activeSpreaderY);
      hoistCable.scale.y = cableH;
      hoistCable.position.set(activeCraneX, activeSpreaderY + cableH * 0.5, activeCraneZ);

      // 5. MAN'S POSITION & FIRST-PERSON / OVER-THE-SHOULDER CAMERA ("Man Perspective")
      const walkBob = Math.sin(elapsed * 3.5) * 0.12;
      if (p < 0.42) {
        // Man stands on big container ship forward bridge/deck looking at anchor & feeder boat
        man.position.set(shipX - 11, 7.0 + shipBob, shipZ + 3.5);
        man.rotation.y = lerp(0.15, -0.55, ss(0.16, 0.36, p));
        camPosTarget.set(man.position.x - 4.2, man.position.y + 4.0 + walkBob, man.position.z + 2.8);
        camLookTarget.set(shipX + 18, 3.5, shipZ + lerp(-4, 10, ss(0.16, 0.36, p)));
      } else if (p < 0.86) {
        // Man steps onto port pier walkway overlooking gantry crane & 5-car train loading
        const step = ss(0.42, 0.56, p);
        man.position.set(lerp(shipX - 11, 32, step), lerp(7.0, 4.3, step), lerp(shipZ + 3.5, 11, step));
        man.rotation.y = -0.35;
        camPosTarget.set(man.position.x - 6.5, man.position.y + 5.2 + walkBob, man.position.z + 4.5);
        camLookTarget.set(66, 11, 14);
      } else {
        // Man watches the loaded 5-car train surge forward toward GATE 2027 Exam Center!
        man.position.set(lerp(32, 46, ss(0.86, 0.96, p)), 4.3, 12);
        camPosTarget.set(man.position.x - 5.5, man.position.y + 4.8, man.position.z + 4.0);
        camLookTarget.set(trainX + 14, 8.5, 26);
      }

      // Apply subtle mouse-look parallax from the man's head
      camPosTarget.x += mouseRef.current.x * 2.2;
      camPosTarget.y -= mouseRef.current.y * 1.4;

      const camSmooth = 1 - Math.exp(-5.5 * dt);
      camPosSmooth.lerp(camPosTarget, camSmooth);
      camLookSmooth.lerp(camLookTarget, camSmooth);
      camera.position.copy(camPosSmooth);
      camera.lookAt(camLookSmooth);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.dispose();
    };
  }, []);

  const activeStageIdx = useMemo(() => {
    if (smoothP < 0.18) return 0;
    if (smoothP < 0.40) return 1;
    if (smoothP < 0.58) return 2;
    if (smoothP < 0.86) return 3;
    return 4;
  }, [smoothP]);

  const loadedCarsCount = useMemo(() => {
    if (smoothP < 0.58) return 0;
    if (smoothP >= 0.86) return 5;
    return Math.min(5, Math.floor(((smoothP - 0.58) / 0.28) * 5) + 1);
  }, [smoothP]);

  const scrollToStage = (idx) => {
    const el = runwayRef.current;
    if (!el) return;
    const totalScrollable = Math.max(300, el.offsetHeight - window.innerHeight * 0.92);
    const targetFrac = [0.06, 0.28, 0.49, 0.72, 0.96][idx] ?? 0;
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

        {/* Floating On-Scene Callout Chips */}
        <div className="cinema-callout-layer">
          {activeStageIdx === 0 && (
            <div className="cinema-3d-chip" style={{ right: "12%", bottom: "26%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#7dd3fc" }}>ANCHOR DROPPED</div>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                {fieldName} • {health?.counts?.totalPapersAllFields ?? 560} Papers Ready
              </div>
            </div>
          )}
          {activeStageIdx === 1 && (
            <div className="cinema-3d-chip" style={{ right: "14%", top: "40%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8" }}>FEEDER BOAT TRANSFER</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Loading Container 1 onto Small Boat</div>
            </div>
          )}
          {activeStageIdx === 2 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>PORT DOCKING</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Aligning Under Gantry Crane &amp; 5-Car Train</div>
            </div>
          )}
          {activeStageIdx === 3 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%", borderColor: "rgba(250,204,21,0.65)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#fcd34d" }}>AUTOMATED TRAIN LOADING</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                Container {loadedCarsCount} / 5 Loaded onto Train Car {loadedCarsCount}
              </div>
            </div>
          )}
          {activeStageIdx === 4 && (
            <div className="cinema-3d-chip" style={{ left: "50%", top: "40%", transform: "translate(-50%, -50%)", borderColor: "rgba(16,185,129,0.75)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>5/5 CONTAINERS FILLED • DEPARTING</div>
              <div style={{ fontSize: 13.5, fontWeight: 800 }}>Express Train Driving Forward to {activeField} Exam Center!</div>
            </div>
          )}
        </div>

        {/* Bottom Glass Progress & Stage Selector */}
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
              Scroll to pilot 4D journey • {Math.round(smoothP * 100)}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
