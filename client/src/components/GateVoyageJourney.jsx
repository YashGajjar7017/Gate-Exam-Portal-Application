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

// Stage target progress milestones (5s first stage, 3.5-4.8s transitions)
const VOYAGE_STAGES = [
  {
    id: 0,
    targetP: 0.22,
    durationSec: 5.0,
    tag: "01 • Sea to Coast & Anchor",
    title: "Sailing From Open Sea to Near Land — Anchor Drop",
    desc: "Sailing in from open sea toward the coast, the captain slows the ship and drops the heavy steel anchor down to the seabed.",
    icon: Anchor,
  },
  {
    id: 1,
    targetP: 0.42,
    durationSec: 4.0,
    tag: "02 • Boat Drop & Coast Run",
    title: "Small Boat Lowered — Driving Parallel Along the Coast",
    desc: "The small boat drops from the big ship into the water channel, loads the 5 GATE containers, and drives smoothly along the side of the land.",
    icon: Ship,
  },
  {
    id: 2,
    targetP: 0.62,
    durationSec: 4.2,
    tag: "03 • Cabin Turn & Ropes",
    title: "Cabin View: Large Docking Station Ahead — Turning Right & Throwing Ropes",
    desc: "From the cabin you see the massive docking station ahead, turn right toward the pier, throw mooring ropes to the bollards, and pull up alongside.",
    icon: Compass,
  },
  {
    id: 3,
    targetP: 0.86,
    durationSec: 4.8,
    tag: "04 • Crane & Train Arrival",
    title: "Crane Hoists 5 Containers — Freight Train Arrives & Loads",
    desc: "The gantry crane pulls the containers up as the freight train rolls into the dockside track, locking all 5 containers onto 5 train cars.",
    icon: PackageCheck,
  },
  {
    id: 4,
    targetP: 1.0,
    durationSec: 3.8,
    tag: "05 • Train Enters Tunnel",
    title: "All 5 Containers Loaded — Train Leaves Into the Tunnel",
    desc: "With all 5 cars filled, the locomotive powers up its beam and drives the express train forward straight into the illuminated mountain tunnel.",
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
    scene.background = new THREE.Color(0x061326);
    scene.fog = new THREE.FogExp2(0x0a1e38, 0.0048);

    const camera = new THREE.PerspectiveCamera(54, 16 / 9, 0.5, 520);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    sunLight.position.set(55, 78, 42);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024); // Memory-optimized shadow map
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 240;
    const d = 105;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    const dockSpot = new THREE.PointLight(0x38bdf8, 0.5, 140);
    dockSpot.position.set(45, 32, 8);
    scene.add(dockSpot);

    // Semi-translucent Ocean Surface so seabed & anchor touchdown are visible!
    const oceanGeo = new THREE.PlaneGeometry(480, 320, 64, 48); // Memory-optimized grid
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanPos = oceanGeo.attributes.position;
    const oceanBaseY = new Float32Array(oceanPos.count);
    for (let i = 0; i < oceanPos.count; i++) oceanBaseY[i] = oceanPos.getY(i);

    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0b558a,
      roughness: 0.16,
      metalness: 0.52,
      transparent: true,
      opacity: 0.84,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.position.set(-40, 0, 0);
    ocean.receiveShadow = true;
    scene.add(ocean);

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

    // ==================== PORT DOCKING WALL, BOLLARDS, RAILWAY & TUNNEL ====================
    // Pier occupies X: [20, 290], Z: [0, 76] — open water channel is strictly Z < 0!
    const portGroup = new THREE.Group();
    scene.add(portGroup);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, metalness: 0.1 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(270, 6.5, 76), concreteMat);
    pier.position.set(155, 1.2, 38);
    pier.receiveShadow = true;
    portGroup.add(pier);

    // Illuminated Dock Wall Fender Strip along Z = 0.2 (facing the water channel Z < 0)
    const dockWall = new THREE.Mesh(
      new THREE.BoxGeometry(270, 1.4, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55 })
    );
    dockWall.position.set(155, 4.1, 0.2);
    portGroup.add(dockWall);

    // Yellow Mooring Bollards along the dock edge (Z = 1.6)
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.3 });
    for (let bx = 30; bx <= 250; bx += 22) {
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 1.5, 10), bollardMat);
      bollard.position.set(bx, 5.1, 1.6);
      portGroup.add(bollard);
    }

    // Steel Railway Tracks along Pier (Z = 34)
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.25 });
    for (const rz of [31.8, 36.2]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(265, 0.45, 0.35), railMat);
      rail.position.set(155, 4.6, rz);
      portGroup.add(rail);
    }
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 });
    for (let sx = 24; sx <= 282; sx += 3.5) {
      const sleeper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 6.2), sleeperMat);
      sleeper.position.set(sx, 4.4, 34);
      portGroup.add(sleeper);
    }

    // 3D Illuminated Railway Tunnel at end of track (X = 218..285, Z = 34)
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.set(250, 4.4, 34);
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

    // ==================== 5-CAR FREIGHT TRAIN & LOCOMOTIVE ====================
    const trainGroup = new THREE.Group();
    trainGroup.position.set(-40, 4.8, 34);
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

      // 4D Time-of-day shift
      const twilight = ss(0.45, 0.95, p);
      sunLight.intensity = lerp(2.3, 1.35, twilight);
      dockSpot.intensity = lerp(0.5, 4.5, twilight);
      locoLight.intensity = p > 0.86 ? 5.5 : 0.4;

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

      // 1. BIG SHIP: sails from open sea (-68) to near-land coast (-18), drops anchor (0.11 -> 0.22)
      const shipX = lerp(-68, -18, ss(0.0, 0.12, p));
      const shipZ = -26;
      const shipBob = Math.sin(elapsed * 1.3) * 0.38;
      shipGroup.position.set(shipX, shipBob, shipZ);
      shipGroup.rotation.z = Math.sin(elapsed * 1.1) * 0.015;

      // Anchor drops from y=4.5 down through water to seabed y=-8.2 (0.11 -> 0.21)
      const anchorDrop = ss(0.11, 0.21, p);
      const anchorY = lerp(4.5, -8.2, anchorDrop);
      anchorGroup.position.y = anchorY;
      const chainLen = Math.max(0.5, 4.5 - anchorY);
      anchorChain.scale.y = chainLen;
      anchorChain.position.y = 4.5 - chainLen * 0.5;

      // Splash ring when anchor hits water & seabed
      if (p > 0.12 && p < 0.26) {
        const ringT = (elapsed * 0.8) % 1;
        splashRing.position.set(shipX + 22, 0.15, shipZ + 7.2);
        splashRing.scale.setScalar(1 + ringT * 3.2);
        splashRing.material.opacity = (1 - ringT) * 0.65;
      } else {
        splashRing.material.opacity = 0;
      }

      // 2. SMALL BOAT: Drops from big ship (0.22 -> 0.30), loads containers (0.30 -> 0.42),
      //    sails along the side of the land in water channel (Z = -18), then turns right & docks with ropes at Z = -5.8!
      const boatLower = ss(0.22, 0.30, p);
      const coastSail = ss(0.42, 0.54, p);
      const turnRightDock = ss(0.53, 0.62, p);

      let boatX, boatY, boatZ, boatYaw;
      if (p < 0.42) {
        boatX = shipX + 4;
        boatY = lerp(8.5, 0.15, boatLower) + (boatLower > 0.85 ? Math.sin(elapsed * 2.0) * 0.22 : 0);
        boatZ = shipZ + lerp(8.0, 14.5, boatLower); // stays in open water Z = -11.5
        boatYaw = 0;
      } else {
        // Sails parallel along the side of the land (Z = -14), then turns right toward dock wall (Z = -5.8)
        boatX = lerp(shipX + 4, 82, coastSail);
        boatY = Math.sin(elapsed * 1.8) * 0.2 * (1 - turnRightDock);
        boatZ = lerp(-14.0, -5.8, turnRightDock);
        // Smoothly turns right (negative yaw toward +Z pier) and straightens parallel alongside dock!
        boatYaw = -Math.sin(turnRightDock * Math.PI) * 0.55;
      }
      boatGroup.position.set(boatX, boatY, boatZ);
      boatGroup.rotation.y = boatYaw;

      // Mooring ropes thrown from boat to dock bollards (p >= 0.56)
      if (p >= 0.56 && p < 0.88) {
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

      // 3. TRAIN ARRIVAL (0.60 -> 0.68 rolls into dockside track X=80) & DEPARTURE INTO TUNNEL (0.86 -> 1.00)
      const trainArrive = ss(0.60, 0.68, p);
      const trainLeave = ss(0.86, 1.0, p);
      const trainX = p < 0.86 ? lerp(-25, 80, trainArrive) : lerp(80, 238, trainLeave * trainLeave);
      trainGroup.position.set(trainX, 4.8, 34);

      // 4. 5 CONTAINERS: Fit into small boat (0.30 -> 0.42), then gantry crane lifts 1-by-1 onto 5 train cars (0.64 -> 0.86)
      let activeCraneX = 0;
      let activeCraneZ = 0;
      let activeSpreaderY = 25;

      for (let i = 0; i < 5; i++) {
        const cMesh = containers[i];
        const fitStart = 0.30 + i * 0.022;
        const fitEnd = fitStart + 0.022;
        const loadStart = 0.64 + i * 0.044;
        const loadEnd = loadStart + 0.042;

        const shipSlotX = shipX + (i % 3) * 10 - 12;
        const shipSlotY = 8.6 + Math.floor(i / 3) * 3.8 + shipBob;
        const shipSlotZ = shipZ + (i < 3 ? -3.5 : 3.5);

        const boatSlotX = boatX + (i - 2) * 3.1;
        const boatSlotY = boatY + 3.2 + (i % 2) * 1.4;
        const boatSlotZ = boatZ;

        const carWorldX = trainX + carSlotsX[i];
        const carWorldY = 7.6;
        const carWorldZ = 34;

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

      // 5. WIDE CINEMATIC MAN & CABIN-VIEW CAMERA
      if (p < 0.22) {
        // Stage 1 (5s): Ship sailing from sea toward coast + anchor dropping to seabed
        const lookDown = ss(0.11, 0.21, p);
        man.position.set(shipX + 14, 7.0 + shipBob, shipZ + 5.2);
        man.rotation.y = -0.3;
        camPosTarget.set(
          shipX + lerp(28, 34, lookDown),
          lerp(24, 21, lookDown),
          shipZ + lerp(44, 42, lookDown)
        );
        camLookTarget.set(shipX + 6, lerp(4.0, -3.5, lookDown), shipZ + 2);
      } else if (p < 0.42) {
        // Stage 2: Small boat lowers from big ship & loads 5 containers in water channel
        man.position.set(shipX + 2, 7.0 + shipBob, shipZ + 5.5);
        man.rotation.y = 0.0;
        camPosTarget.set(shipX + 24, 24, shipZ + 46);
        camLookTarget.set(shipX + 2, 4.5, shipZ + 6);
      } else if (p < 0.62) {
        // Stage 3: Cabin / bridge driving view seeing the huge docking station ahead, turning right & throwing ropes!
        man.position.set(boatX - 2, boatY + 2.4, boatZ);
        man.rotation.y = boatYaw;
        camPosTarget.set(boatX - 18, 16.5, boatZ - 24);
        camLookTarget.set(lerp(boatX + 35, 86, turnRightDock), 7.5, lerp(-4, 6, turnRightDock));
      } else if (p < 0.86) {
        // Stage 4: Wide port view showing boat at dock, gantry crane lifting 5 containers, and train arriving & loading
        man.position.set(52, 4.6, 8);
        man.rotation.y = 0.3;
        camPosTarget.set(22, 30, 58);
        camLookTarget.set(82, 10, 18);
      } else {
        // Stage 5: Wide cinematic view of loaded 5-car train driving forward into the 3D tunnel!
        man.position.set(lerp(52, 68, ss(0.86, 0.96, p)), 4.6, 10);
        man.rotation.y = 0.4;
        camPosTarget.set(trainX - 18, 25, 68);
        camLookTarget.set(Math.min(242, trainX + 34), 8.5, 34);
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
    if (smoothP < 0.22) return 0;
    if (smoothP < 0.42) return 1;
    if (smoothP < 0.62) return 2;
    if (smoothP < 0.86) return 3;
    return 4;
  }, [smoothP]);

  const loadedCarsCount = useMemo(() => {
    if (smoothP < 0.64) return 0;
    if (smoothP >= 0.86) return 5;
    return Math.min(5, Math.floor(((smoothP - 0.64) / 0.22) * 5) + 1);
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
              <div style={{ fontSize: 11, fontWeight: 700, color: "#7dd3fc" }}>
                {smoothP > 0.14 ? "ANCHOR TOUCHING SEABED" : "SAILING OPEN OCEAN"}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                {fieldName} • {health?.counts?.totalPapersAllFields ?? 560} Papers Ready
              </div>
            </div>
          )}
          {activeStageIdx === 1 && (
            <div className="cinema-3d-chip" style={{ right: "14%", top: "40%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8" }}>SMALL BOAT LOWERED</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Fitting 5 Containers &amp; Gear Into Small Boat</div>
            </div>
          )}
          {activeStageIdx === 2 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>TURNING &amp; SLIDING TO DOCK</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Aligning Against Concrete Port Wall</div>
            </div>
          )}
          {activeStageIdx === 3 && (
            <div className="cinema-3d-chip" style={{ right: "12%", top: "38%", borderColor: "rgba(250,204,21,0.65)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#fcd34d" }}>CRANE TO 5-CAR TRAIN</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                Container {loadedCarsCount} / 5 Placed Into Train Car {loadedCarsCount}
              </div>
            </div>
          )}
          {activeStageIdx === 4 && (
            <div className="cinema-3d-chip" style={{ left: "50%", top: "40%", transform: "translate(-50%, -50%)", borderColor: "rgba(16,185,129,0.75)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399" }}>5 / 5 FILLED • TRAIN MOVING FORWARD</div>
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
