"use client";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut, Compass, MousePointerClick } from "lucide-react";

const SHOWCASE_IMAGES = [
  { src: "/assets/img/medang_lestari.png", label: "Medang Lestari" },
  { src: "/assets/img/SOP.png", label: "SOP Management" },
  { src: "/assets/img/JPM.png", label: "JPM UI/UX" },
  { src: "/assets/img/7daysPic.jpg", label: "7 Days UMN Life" },
  { src: "/assets/img/umnLife.jpg", label: "UMN Life" },
  { src: "/assets/img/cendanaMotorPic.jpg", label: "Cendana Motor" },
];

function createCanvasTexture(width, height, drawFn, options = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  drawFn(ctx, width, height);
  const THREE = options.THREE;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = options.anisotropy || 4;
  texture.needsUpdate = true;
  return { texture, canvas, ctx };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function StudioDiorama3D({
  onNavigate,
  onOpenDocuments,
  paused = false,
}) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const targetCamRef = useRef(null);
  const pausedRef = useRef(paused);
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const [activeView, setActiveView] = useState("overview");
  const [webglError, setWebglError] = useState(false);
  const [ready, setReady] = useState(false);

  const callbacksRef = useRef({ onNavigate, onOpenDocuments });
  useEffect(() => {
    callbacksRef.current = { onNavigate, onOpenDocuments };
  }, [onNavigate, onOpenDocuments]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const setPresetView = (preset) => {
    setActiveView(preset);
    if (preset === "desk") {
      targetCamRef.current = {
        pos: [0.9, 2.55, 7.1],
        target: [0.45, 1.52, 0.2],
      };
    } else if (preset === "roof") {
      targetCamRef.current = {
        pos: [-1.3, 4.95, 7.8],
        target: [0.1, 3.05, 0.05],
      };
    } else {
      targetCamRef.current = {
        pos: [-0.95, 3.85, 11.8],
        target: [-0.1, 1.38, 0.28],
      };
    }
  };

  const handleZoom = (delta) => {
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;
    const dir = cam.position.clone().sub(controls.target);
    const nextLen = Math.max(5.0, Math.min(15.5, dir.length() + delta));
    dir.normalize().multiplyScalar(nextLen);
    targetCamRef.current = {
      pos: [
        controls.target.x + dir.x,
        controls.target.y + dir.y,
        controls.target.z + dir.z,
      ],
      target: [controls.target.x, controls.target.y, controls.target.z],
    };
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = null;
    let resizeObserver = null;
    let visibilityObserver = null;
    let renderer = null;
    let cleanupListeners = () => {};
    let isInView = true;
    let isPageVisible = true;

    const disposables = { geometries: [], materials: [], textures: [] };
    const trackGeo = (g) => { disposables.geometries.push(g); return g; };
    const trackMat = (m) => { disposables.materials.push(m); return m; };
    const trackTex = (t) => { disposables.textures.push(t); return t; };

    async function init() {
      let THREE;
      let OrbitControls;
      try {
        THREE = await import("three");
        ({ OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js"));
      } catch {
        if (!disposed) setWebglError(true);
        return;
      }

      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || 800;
      const height = container.clientHeight || 560;
      const isMobile =
        width < 640 ||
        window.innerWidth < 768 ||
        (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
      const isLowPower =
        isMobile ||
        (typeof navigator !== "undefined" &&
          navigator.hardwareConcurrency &&
          navigator.hardwareConcurrency <= 4);

      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isLowPower,
          alpha: false,
          powerPreference: isMobile ? "default" : "high-performance",
        });
      } catch {
        setWebglError(true);
        return;
      }

      const maxAniso = isMobile
        ? 1
        : Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      const targetDpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(targetDpr);
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.autoUpdate = false; // Static baked shadows: massive mobile FPS boost
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.touchAction = "pan-y";
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const handleContextLost = (e) => {
        e.preventDefault();
        if (!disposed) setWebglError(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#ece8de");
      scene.fog = new THREE.Fog("#ece8de", 19, 42);

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
      const isNarrow = width < 640;
      const initialPos = isNarrow ? [-0.65, 4.1, 14.0] : [-0.95, 3.85, 11.4];
      const initialTarget = isNarrow ? [-0.1, 1.48, 0.25] : [-0.1, 1.56, 0.28];
      camera.position.set(...initialPos);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(...initialTarget);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.enableZoom = false; // Keep page scrolling smooth!
      controls.minPolarAngle = 0.42;
      controls.maxPolarAngle = Math.PI / 2 - 0.06;
      controls.minAzimuthAngle = -Math.PI * 0.62;
      controls.maxAzimuthAngle = Math.PI * 0.58;
      controls.update();
      controlsRef.current = controls;

      const cancelTransition = () => {
        targetCamRef.current = null;
      };
      controls.addEventListener("start", cancelTransition);

      // ----- DAYLIGHT STUDIO LIGHTING -----
      const hemiLight = new THREE.HemisphereLight("#ffffff", "#dfd6c4", 1.15);
      hemiLight.position.set(0, 14, 0);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight("#fff7e8", 1.85);
      sunLight.position.set(7.5, 13.5, 8.5);
      sunLight.castShadow = true;
      const shadowRes = isMobile ? 512 : 1024;
      sunLight.shadow.mapSize.width = shadowRes;
      sunLight.shadow.mapSize.height = shadowRes;
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 32;
      sunLight.shadow.camera.left = -7.5;
      sunLight.shadow.camera.right = 7.5;
      sunLight.shadow.camera.top = 7.5;
      sunLight.shadow.camera.bottom = -5.5;
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.03;
      scene.add(sunLight);

      const fillLight = new THREE.DirectionalLight("#c6dcff", 0.72);
      fillLight.position.set(-8, 6.5, -5.5);
      scene.add(fillLight);

      if (!isMobile) {
        const rimLight = new THREE.DirectionalLight("#ffe4cc", 0.4);
        rimLight.position.set(0, 3, -9);
        scene.add(rimLight);
      }

      // Subtle warm glow under the awning & by the globe lamps (skip extra point lights on mobile GPU)
      const awningGlow = new THREE.PointLight("#ffd6a5", 2.2, 5.2, 2);
      awningGlow.position.set(0.45, 1.88, 1.12);
      scene.add(awningGlow);

      if (!isMobile) {
        const leftLampLight = new THREE.PointLight("#ffebd1", 1.8, 4.6, 2);
        leftLampLight.position.set(-2.42, 3.05, 0.55);
        scene.add(leftLampLight);

        const rightLampLight = new THREE.PointLight("#e0eaff", 1.3, 4.4, 2);
        rightLampLight.position.set(-1.35, 3.05, 0.55);
        scene.add(rightLampLight);
      }

      // ----- INFINITE STUDIO FLOOR -----
      const floorGeo = trackGeo(new THREE.CircleGeometry(30, 64));
      const floorMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: "#f2efe6",
          roughness: 0.92,
          metalness: 0.02,
        })
      );
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      // Soft pastel studio bounce puddle (daylight nod to the reference image's colored reflections!)
      const bounceTexObj = createCanvasTexture(
        1024,
        1024,
        (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          const drawBlob = (x, y, r, color) => {
            const g = ctx.createRadialGradient(x, y, 0, x, y, r);
            g.addColorStop(0, color);
            g.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
          };
          drawBlob(w * 0.28, h * 0.58, 310, "rgba(240, 78, 94, 0.14)");
          drawBlob(w * 0.44, h * 0.48, 330, "rgba(47, 93, 245, 0.13)");
          drawBlob(w * 0.72, h * 0.60, 290, "rgba(13, 148, 136, 0.14)");
          drawBlob(w * 0.52, h * 0.36, 260, "rgba(245, 158, 11, 0.12)");
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(bounceTexObj.texture);
      const bouncePlane = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(11.5, 9.5)),
        trackMat(
          new THREE.MeshBasicMaterial({
            map: bounceTexObj.texture,
            transparent: true,
            depthWrite: false,
          })
        )
      );
      bouncePlane.rotation.x = -Math.PI / 2;
      bouncePlane.position.set(0.05, 0.004, 0.6);
      scene.add(bouncePlane);

      // Subtle architectural floor grid ring
      const gridRing = new THREE.Mesh(
        trackGeo(new THREE.RingGeometry(4.55, 4.6, 80)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: "#d6d1c3",
            transparent: true,
            opacity: 0.65,
            side: THREE.DoubleSide,
          })
        )
      );
      gridRing.rotation.x = -Math.PI / 2;
      gridRing.position.set(0.05, 0.006, 0.35);
      scene.add(gridRing);

      // Ground-projected typographic floor decal (directly inspired by reference image!)
      const floorTextObj = createCanvasTexture(
        1024,
        420,
        (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          ctx.textBaseline = "top";
          ctx.font = "800 72px 'Plus Jakarta Sans', system-ui, sans-serif";
          ctx.fillStyle = "rgba(20, 28, 47, 0.88)";
          ctx.fillText("JOSHUA HOTAMA", 46, 36);

          ctx.fillStyle = "#2f5df5";
          drawRoundedRect(ctx, 48, 128, 116, 7, 4);
          ctx.fill();

          ctx.font = "700 34px 'JetBrains Mono', ui-monospace, monospace";
          ctx.fillStyle = "rgba(20, 28, 47, 0.62)";
          ctx.fillText("> FULL-STACK DEVELOPER", 48, 166);
          ctx.fillText("> SOFTWARE ENGINEER - UMN '25", 48, 224);
          ctx.fillText("> WEB SYSTEMS & UI/UX", 48, 282);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(floorTextObj.texture);
      const floorTextPlane = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(4.15, 1.68)),
        trackMat(
          new THREE.MeshBasicMaterial({
            map: floorTextObj.texture,
            transparent: true,
            depthWrite: false,
          })
        )
      );
      floorTextPlane.rotation.x = -Math.PI / 2;
      floorTextPlane.position.set(-0.18, 0.014, 2.58);
      floorTextPlane.rotation.z = 0.015;
      scene.add(floorTextPlane);

      // ----- REUSABLE MATERIALS -----
      const mat = {
        curb: trackMat(new THREE.MeshStandardMaterial({ color: "#e5dfd2", roughness: 0.85, metalness: 0.02 })),
        slate: trackMat(new THREE.MeshStandardMaterial({ color: "#273146", roughness: 0.5, metalness: 0.32 })),
        slateSoft: trackMat(new THREE.MeshStandardMaterial({ color: "#3b4761", roughness: 0.62, metalness: 0.18 })),
        creamWall: trackMat(new THREE.MeshStandardMaterial({ color: "#fbf8f1", roughness: 0.82, metalness: 0.02 })),
        warmWood: trackMat(new THREE.MeshStandardMaterial({ color: "#d7a97b", roughness: 0.68, metalness: 0.04 })),
        darkWood: trackMat(new THREE.MeshStandardMaterial({ color: "#76543c", roughness: 0.72, metalness: 0.05 })),
        interiorWall: trackMat(new THREE.MeshStandardMaterial({ color: "#5e4a3d", roughness: 0.85 })),
        terracotta: trackMat(new THREE.MeshStandardMaterial({ color: "#dc745a", roughness: 0.74 })),
        cobalt: trackMat(new THREE.MeshStandardMaterial({ color: "#2f5df5", roughness: 0.38, metalness: 0.12 })),
        coral: trackMat(new THREE.MeshStandardMaterial({ color: "#f04e5e", roughness: 0.38, metalness: 0.1 })),
        teal: trackMat(new THREE.MeshStandardMaterial({ color: "#0d9488", roughness: 0.38, metalness: 0.1 })),
        amber: trackMat(new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.38, metalness: 0.1 })),
        leafLight: trackMat(new THREE.MeshStandardMaterial({ color: "#4da674", roughness: 0.75 })),
        leafDark: trackMat(new THREE.MeshStandardMaterial({ color: "#2f7d58", roughness: 0.78 })),
        lampGlass: trackMat(
          new THREE.MeshStandardMaterial({
            color: "#ffe4b0",
            emissive: "#ffbe5e",
            emissiveIntensity: 0.72,
            roughness: 0.22,
            metalness: 0.05,
          })
        ),
        whiteMetal: trackMat(new THREE.MeshStandardMaterial({ color: "#f5f4ef", roughness: 0.4, metalness: 0.25 })),
        steel: trackMat(new THREE.MeshStandardMaterial({ color: "#9aa5b8", roughness: 0.38, metalness: 0.62 })),
        glass: trackMat(
          new THREE.MeshStandardMaterial({
            color: "#dcecff",
            roughness: 0.14,
            metalness: 0.08,
            transparent: true,
            opacity: 0.55,
          })
        ),
        bulb: trackMat(
          new THREE.MeshStandardMaterial({
            color: "#fff8e1",
            emissive: "#ffd580",
            emissiveIntensity: 2.0,
            roughness: 0.2,
          })
        ),
      };

      const addBox = (parent, w, h, d, material, x, y, z, rx = 0, ry = 0, rz = 0, cast = true, receive = true) => {
        const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), material);
        mesh.position.set(x, y, z);
        mesh.rotation.set(rx, ry, rz);
        mesh.castShadow = cast;
        mesh.receiveShadow = receive;
        parent.add(mesh);
        return mesh;
      };

      // Root Diorama Group (subtle breathing float/motion applied here)
      const diorama = new THREE.Group();
      scene.add(diorama);

      // ----- ARCHITECTURAL BASE PLATFORM -----
      const deckTexObj = createCanvasTexture(
        512,
        512,
        (ctx, w, h) => {
          ctx.fillStyle = "#dfd2bc";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(120, 92, 64, 0.18)";
          ctx.lineWidth = 3;
          for (let y = 0; y < h; y += 64) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
            const shade = (y / 64) % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(130,96,60,0.06)";
            ctx.fillStyle = shade;
            ctx.fillRect(0, y, w, 64);
          }
          for (let x = 0; x < w; x += 128) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(deckTexObj.texture);
      const deckMat = trackMat(new THREE.MeshStandardMaterial({ map: deckTexObj.texture, roughness: 0.78 }));

      addBox(diorama, 4.9, 0.14, 3.3, mat.curb, 0.35, 0.07, 0.15, 0, 0, 0, true, true);
      addBox(diorama, 4.62, 0.06, 3.0, deckMat, 0.35, 0.17, 0.15, 0, 0, 0, false, true);

      // Left stone pad connecting to signpost tower
      addBox(diorama, 1.55, 0.11, 2.35, mat.curb, -1.95, 0.055, 0.25, 0, 0, 0, true, true);
      // Stepping tiles
      for (let i = 0; i < 4; i++) {
        addBox(diorama, 0.42, 0.03, 0.42, mat.creamWall, -1.18 + (i % 2) * 0.45, 0.19, 1.15 - Math.floor(i / 2) * 0.55, 0, (i % 2 ? 0.04 : -0.04), 0, false, true);
      }

      // ----- MAIN KIOSK BUILDING ("JOSHUA'S ATELIER") -----
      const kiosk = new THREE.Group();
      kiosk.position.set(0.45, 0.2, -0.18);
      diorama.add(kiosk);

      // Structural back wall, left wall, right wall
      addBox(kiosk, 3.25, 2.35, 0.2, mat.creamWall, 0, 1.175, -0.95);
      addBox(kiosk, 0.2, 2.35, 2.1, mat.creamWall, -1.525, 1.175, 0);
      addBox(kiosk, 0.2, 2.35, 2.1, mat.creamWall, 1.525, 1.175, 0);
      // Warm interior back accent wall
      addBox(kiosk, 2.86, 2.08, 0.06, mat.interiorWall, 0, 1.12, -0.82, 0, 0, 0, false, true);
      // Terracotta wainscoting slats on left & right lower sides
      for (let i = -3; i <= 3; i++) {
        addBox(kiosk, 0.05, 0.85, 0.22, mat.terracotta, 1.635, 0.45, i * 0.26);
        addBox(kiosk, 0.05, 0.85, 0.22, mat.terracotta, -1.635, 0.45, i * 0.26);
      }
      // Corner slate pilasters
      addBox(kiosk, 0.16, 2.42, 0.16, mat.slate, -1.55, 1.21, 0.98);
      addBox(kiosk, 0.16, 2.42, 0.16, mat.slate, 1.55, 1.21, 0.98);
      addBox(kiosk, 0.16, 2.42, 0.16, mat.slate, -1.55, 1.21, -0.98);
      addBox(kiosk, 0.16, 2.42, 0.16, mat.slate, 1.55, 1.21, -0.98);

      // Front lower counter cabinet base (warm wood + terracotta trim)
      addBox(kiosk, 2.95, 0.82, 0.56, mat.terracotta, 0, 0.41, 0.72);
      for (let i = -5; i <= 5; i++) {
        addBox(kiosk, 0.14, 0.66, 0.05, mat.creamWall, i * 0.24, 0.4, 1.01);
      }
      // Roof deck slab & parapet
      addBox(kiosk, 3.45, 0.18, 2.38, mat.creamWall, 0, 2.38, 0.02);
      addBox(kiosk, 3.45, 0.12, 0.12, mat.slateSoft, 0, 2.52, -1.11);
      addBox(kiosk, 0.12, 0.12, 2.38, mat.slateSoft, -1.66, 2.52, 0.02);
      addBox(kiosk, 0.12, 0.12, 2.38, mat.slateSoft, 1.66, 2.52, 0.02);

      // Interior pegboard / shelf / tiny framed art
      addBox(kiosk, 1.75, 0.07, 0.34, mat.warmWood, -0.25, 1.48, -0.64);
      // Mini colorful books on wall shelf
      const bookCols = [mat.cobalt, mat.coral, mat.teal, mat.amber, mat.creamWall];
      for (let i = 0; i < 6; i++) {
        addBox(kiosk, 0.09, 0.24 + (i % 2) * 0.06, 0.18, bookCols[i % bookCols.length], -0.92 + i * 0.11, 1.65, -0.66);
      }
      // Mini framed poster on interior wall
      const posterObj = createCanvasTexture(
        256,
        320,
        (ctx, w, h) => {
          ctx.fillStyle = "#fffaf0";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "#2f5df5";
          ctx.beginPath();
          ctx.arc(w / 2, h * 0.38, 56, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#f04e5e";
          drawRoundedRect(ctx, 46, h * 0.62, w - 92, 28, 12);
          ctx.fill();
          ctx.fillStyle = "#141c2f";
          drawRoundedRect(ctx, 64, h * 0.76, w - 128, 16, 8);
          ctx.fill();
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(posterObj.texture);
      const posterMesh = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.46, 0.58)),
        trackMat(new THREE.MeshBasicMaterial({ map: posterObj.texture }))
      );
      posterMesh.position.set(0.92, 1.42, -0.78);
      kiosk.add(posterMesh);

      // Right side window with mullions
      const sideWindow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.9, 1.05)), mat.glass);
      sideWindow.position.set(1.61, 1.5, 0.05);
      kiosk.add(sideWindow);
      addBox(kiosk, 0.1, 0.06, 1.15, mat.slate, 1.62, 1.96, 0.05);
      addBox(kiosk, 0.14, 0.06, 1.2, mat.warmWood, 1.66, 1.04, 0.05);
      addBox(kiosk, 0.08, 0.9, 0.05, mat.slate, 1.62, 1.5, 0.05);

      // ----- STRIPED FRONT AWNING -----
      const awningTexObj = createCanvasTexture(
        512,
        256,
        (ctx, w, h) => {
          const stripes = 8;
          const sw = w / stripes;
          for (let i = 0; i < stripes; i++) {
            ctx.fillStyle = i % 2 === 0 ? "#2f5df5" : "#fffcf5";
            ctx.fillRect(i * sw, 0, sw, h);
          }
          ctx.fillStyle = "rgba(20, 28, 47, 0.1)";
          ctx.fillRect(0, h - 22, w, 22);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(awningTexObj.texture);
      const awningMat = trackMat(new THREE.MeshStandardMaterial({ map: awningTexObj.texture, roughness: 0.65 }));
      addBox(kiosk, 3.32, 0.11, 1.28, awningMat, 0, 2.02, 1.32, 0.42, 0, 0);
      // Scalloped front valance bar
      addBox(kiosk, 3.32, 0.14, 0.06, mat.coral, 0, 1.72, 1.88);
      // Support struts under awning
      addBox(kiosk, 0.04, 0.04, 0.72, mat.slate, -1.45, 1.88, 1.35, -0.35, 0, 0);
      addBox(kiosk, 0.04, 0.04, 0.72, mat.slate, 1.45, 1.88, 1.35, -0.35, 0, 0);

      // Warm hanging pendant bulbs visible right beneath the awning lip
      for (let i = -1; i <= 1; i++) {
        addBox(kiosk, 0.022, 0.34, 0.022, mat.slate, i * 0.9, 1.79, 1.32, 0, 0, 0, false, false);
        const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.065, 0.04, 12)), mat.slate);
        cap.position.set(i * 0.9, 1.63, 1.32);
        kiosk.add(cap);
        const bMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.072, 16, 16)), mat.bulb);
        bMesh.position.set(i * 0.9, 1.56, 1.32);
        kiosk.add(bMesh);
      }

      // ----- HERO SIGNBOARD ("JOSHUA'S ATELIER") -----
      const signGroup = new THREE.Group();
      signGroup.position.set(0, 2.68, 1.06);
      kiosk.add(signGroup);
      addBox(signGroup, 3.16, 0.78, 0.16, mat.slate, 0, 0, 0);
      addBox(signGroup, 3.04, 0.66, 0.06, mat.cobalt, 0, 0, 0.07);

      const heroSignTexObj = createCanvasTexture(
        1024,
        240,
        (ctx, w, h) => {
          ctx.fillStyle = "#fffdf8";
          ctx.fillRect(0, 0, w, h);

          // Crisp subtle architectural border & corner accents
          ctx.strokeStyle = "#2f5df5";
          ctx.lineWidth = 10;
          drawRoundedRect(ctx, 16, 16, w - 32, h - 32, 22);
          ctx.stroke();

          // Tiny corner dots
          ctx.fillStyle = "#f04e5e";
          [[46, 46], [w - 46, 46], [46, h - 46], [w - 46, h - 46]].forEach(([dx, dy]) => {
            ctx.beginPath();
            ctx.arc(dx, dy, 9, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = "800 84px 'Plus Jakarta Sans', system-ui, sans-serif";
          ctx.fillStyle = "#141c2f";
          ctx.fillText("JOSHUA'S STUDIO", w / 2, h / 2 - 12);

          ctx.font = "700 26px 'JetBrains Mono', ui-monospace, monospace";
          ctx.fillStyle = "#2f5df5";
          ctx.fillText("FULL-STACK - UI/UX - WEB APPS", w / 2, h / 2 + 52);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(heroSignTexObj.texture);
      const heroSignFace = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(2.96, 0.6)),
        trackMat(
          new THREE.MeshStandardMaterial({
            map: heroSignTexObj.texture,
            emissive: "#ffffff",
            emissiveMap: heroSignTexObj.texture,
            emissiveIntensity: 0.22,
            roughness: 0.35,
          })
        )
      );
      heroSignFace.position.set(0, 0, 0.11);
      signGroup.add(heroSignFace);

      // Tiny colored status LEDs on top of sign frame
      const ledColors = [mat.coral, mat.teal, mat.amber, mat.cobalt];
      ledColors.forEach((lm, idx) => {
        const led = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.06, 0.06)), lm);
        led.position.set(-1.1 + idx * 0.22, 0.42, 0.05);
        signGroup.add(led);
      });

      // ----- WORKSPACE COUNTER & PROPS -----
      addBox(kiosk, 3.05, 0.12, 0.88, mat.warmWood, 0, 0.86, 1.04);

      // 2 Miniature Wooden Bar Stools
      const buildStool = (sx, sz, rotY) => {
        const stool = new THREE.Group();
        stool.position.set(sx, 0, sz);
        stool.rotation.y = rotY;
        const seat = addBox(stool, 0.44, 0.06, 0.38, mat.warmWood, 0, 0.56, 0);
        seat.receiveShadow = true;
        [[-0.16, -0.13], [0.16, -0.13], [-0.16, 0.13], [0.16, 0.13]].forEach(([lx, lz]) => {
          addBox(stool, 0.055, 0.54, 0.055, mat.darkWood, lx, 0.27, lz);
        });
        addBox(stool, 0.32, 0.035, 0.035, mat.darkWood, 0, 0.22, 0.13);
        addBox(stool, 0.32, 0.035, 0.035, mat.darkWood, 0, 0.22, -0.13);
        kiosk.add(stool);
      };
      buildStool(-0.62, 1.56, 0.14);
      buildStool(0.68, 1.6, -0.18);

      // Sleek Laptop on counter with animated code texture
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(-0.55, 0.92, 1.06);
      laptopGroup.rotation.y = 0.24;
      kiosk.add(laptopGroup);
      addBox(laptopGroup, 0.58, 0.032, 0.4, mat.steel, 0, 0.016, 0);
      addBox(laptopGroup, 0.48, 0.01, 0.22, mat.slate, 0, 0.034, -0.02);

      const codeCanvasObj = createCanvasTexture(
        320,
        200,
        (ctx, w, h) => {
          ctx.fillStyle = "#182136";
          ctx.fillRect(0, 0, w, h);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(codeCanvasObj.texture);
      const drawCodeScreen = (time) => {
        const { ctx, canvas } = codeCanvasObj;
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = "#182136";
        ctx.fillRect(0, 0, w, h);
        // window dots
        ctx.fillStyle = "#f04e5e"; ctx.beginPath(); ctx.arc(16, 16, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(30, 16, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(44, 16, 4.5, 0, Math.PI * 2); ctx.fill();

        const palette = ["#60a5fa", "#fb7185", "#2dd4bf", "#fcd34d", "#cbd5e1"];
        const shift = (time * 18) % 24;
        for (let i = 0; i < 8; i++) {
          const y = 38 + i * 20 - shift * 0.25;
          const indent = (i % 3) * 18;
          ctx.fillStyle = palette[i % palette.length];
          const barW = 55 + ((i * 47 + 23) % 130);
          drawRoundedRect(ctx, 20 + indent, y, Math.min(barW, w - 40 - indent), 9, 4);
          ctx.fill();
        }
        codeCanvasObj.texture.needsUpdate = true;
      };
      drawCodeScreen(0);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.03, -0.19);
      lidPivot.rotation.x = -0.32;
      laptopGroup.add(lidPivot);
      addBox(lidPivot, 0.58, 0.38, 0.025, mat.slate, 0, 0.19, 0);
      const laptopScreen = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.52, 0.32)),
        trackMat(
          new THREE.MeshBasicMaterial({ map: codeCanvasObj.texture })
        )
      );
      laptopScreen.position.set(0, 0.19, 0.015);
      lidPivot.add(laptopScreen);

      // Ceramic coffee mug + rising steam puffs!
      const mugGroup = new THREE.Group();
      mugGroup.position.set(0.18, 0.92, 1.15);
      kiosk.add(mugGroup);
      const saucer = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.12, 0.09, 0.025, 20)), mat.whiteMetal);
      saucer.position.y = 0.012;
      saucer.castShadow = true;
      mugGroup.add(saucer);
      const mug = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.072, 0.14, 20)), mat.cobalt);
      mug.position.y = 0.09;
      mug.castShadow = true;
      mugGroup.add(mug);
      const coffeeTop = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.068, 0.068, 0.01, 18)), mat.darkWood);
      coffeeTop.position.y = 0.156;
      mugGroup.add(coffeeTop);

      const steamPuffs = [];
      for (let i = 0; i < 4; i++) {
        const sMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: "#ffffff",
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
          })
        );
        const puff = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.042, 10, 10)), sMat);
        puff.userData = { phase: i * 0.25 };
        mugGroup.add(puff);
        steamPuffs.push(puff);
      }

      // Color stack of design books + mini dashboard tablet on right
      addBox(kiosk, 0.34, 0.06, 0.26, mat.coral, 0.62, 0.95, 1.06, 0, -0.18, 0);
      addBox(kiosk, 0.31, 0.055, 0.23, mat.amber, 0.62, 1.005, 1.06, 0, -0.05, 0);
      addBox(kiosk, 0.28, 0.05, 0.21, mat.teal, 0.62, 1.058, 1.06, 0, 0.08, 0);

      // Tiny potted succulent on right edge of counter
      const buildMiniPlant = (parent, px, py, pz, s = 1) => {
        const pot = new THREE.Group();
        pot.position.set(px, py, pz);
        pot.scale.setScalar(s);
        const body = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.082, 0.16, 16)), mat.terracotta);
        body.position.y = 0.08;
        body.castShadow = true;
        pot.add(body);
        const soil = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 16)), mat.darkWood);
        soil.position.y = 0.155;
        pot.add(soil);
        for (let i = 0; i < 4; i++) {
          const leaf = new THREE.Mesh(
            trackGeo(new THREE.DodecahedronGeometry(0.075, 0)),
            i % 2 === 0 ? mat.leafLight : mat.leafDark
          );
          const ang = (i / 4) * Math.PI * 2;
          leaf.position.set(Math.cos(ang) * 0.045, 0.22 + (i % 2) * 0.035, Math.sin(ang) * 0.045);
          leaf.castShadow = true;
          pot.add(leaf);
        }
        parent.add(pot);
      };
      buildMiniPlant(kiosk, 1.12, 0.92, 1.06, 0.95);

      // ----- LAYERED ROOFTOP ARCHITECTURE -----
      // Interactive Rooftop Project Billboard / TV cycling Joshua's real screenshots!
      const tvGroup = new THREE.Group();
      tvGroup.position.set(-0.42, 3.68, 0.44);
      tvGroup.rotation.y = 0.1;
      kiosk.add(tvGroup);
      // Mounting pole
      addBox(tvGroup, 0.12, 0.95, 0.12, mat.slate, 0, -0.68, -0.06);
      // Frame
      addBox(tvGroup, 1.88, 1.14, 0.14, mat.slate, 0, 0, 0);
      addBox(tvGroup, 1.76, 1.02, 0.05, mat.whiteMetal, 0, 0, 0.06);

      const tvTexObj = createCanvasTexture(
        640,
        360,
        (ctx, w, h) => {
          ctx.fillStyle = "#f4f2ec";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "#2f5df5";
          ctx.fillRect(0, 0, w, 52);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 22px 'Plus Jakarta Sans', system-ui, sans-serif";
          ctx.fillText("LIVE PROJECT SHOWCASE", 24, 34);
          ctx.fillStyle = "#141c2f";
          ctx.font = "800 34px 'Plus Jakarta Sans', system-ui, sans-serif";
          ctx.fillText("Loading screenshots...", 24, h / 2);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(tvTexObj.texture);
      const tvScreen = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(1.7, 0.96)),
        trackMat(new THREE.MeshBasicMaterial({ map: tvTexObj.texture }))
      );
      tvScreen.position.set(0, 0, 0.09);
      tvGroup.add(tvScreen);

      const loadedSlides = [];
      let currentSlide = 0;
      const paintSlide = (idx) => {
        const slide = loadedSlides[idx];
        if (!slide || disposed) return;
        const { ctx, canvas, texture } = tvTexObj;
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        // cover fit image
        const img = slide.img;
        const scale = Math.max(w / img.width, h / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        // clean bottom light scrim badge
        const grad = ctx.createLinearGradient(0, h - 88, 0, h);
        grad.addColorStop(0, "rgba(20, 28, 47, 0)");
        grad.addColorStop(1, "rgba(20, 28, 47, 0.78)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, h - 88, w, 88);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 22px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.fillText(slide.label, 22, h - 30);
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.font = "600 14px 'JetBrains Mono', ui-monospace, monospace";
        ctx.textAlign = "right";
        ctx.fillText("CLICK TO EXPLORE", w - 22, h - 30);
        ctx.textAlign = "left";
        texture.needsUpdate = true;
      };

      SHOWCASE_IMAGES.forEach((item) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (disposed) return;
          loadedSlides.push({ img, label: item.label });
          if (loadedSlides.length === 1) paintSlide(0);
        };
        img.src = item.src;
      });

      // 3 Vertical Accent Lightbox Fins (cleanly tucked behind/left of the </> emblem)
      const finColors = [mat.cobalt, mat.teal, mat.coral];
      for (let i = 0; i < 3; i++) {
        addBox(kiosk, 0.14, 0.95 + (i === 1 ? 0.18 : 0), 0.14, finColors[i], 0.62 + i * 0.22, 3.6 + (i === 1 ? 0.09 : 0), -0.32);
      }

      // Sculptural 3D </> Code Emblem on its own clean front-right truss
      const codeEmblem = new THREE.Group();
      codeEmblem.position.set(1.38, 3.55, 0.88);
      codeEmblem.rotation.y = -0.22;
      kiosk.add(codeEmblem);
      const emblemBack = trackMat(
        new THREE.MeshStandardMaterial({
          color: "#2f5df5",
          emissive: "#2f5df5",
          emissiveIntensity: 0.45,
          roughness: 0.25,
        })
      );
      const emblemAccent = trackMat(
        new THREE.MeshStandardMaterial({
          color: "#f04e5e",
          emissive: "#f04e5e",
          emissiveIntensity: 0.45,
          roughness: 0.25,
        })
      );
      // `<`
      addBox(codeEmblem, 0.34, 0.068, 0.068, emblemBack, -0.34, 0.11, 0, 0, 0, 0.62);
      addBox(codeEmblem, 0.34, 0.068, 0.068, emblemBack, -0.34, -0.11, 0, 0, 0, -0.62);
      // `/`
      addBox(codeEmblem, 0.068, 0.62, 0.068, emblemAccent, 0, 0, 0.02, 0, 0, -0.32);
      // `>`
      addBox(codeEmblem, 0.34, 0.068, 0.068, emblemBack, 0.34, 0.11, 0, 0, 0, -0.62);
      addBox(codeEmblem, 0.34, 0.068, 0.068, emblemBack, 0.34, -0.11, 0, 0, 0, 0.62);
      // stand
      addBox(codeEmblem, 0.06, 0.9, 0.06, mat.slate, 0, -0.65, -0.05);

      // Rooftop Server Cube / Mini Water Tower & AC Unit
      addBox(kiosk, 0.72, 0.72, 0.72, mat.whiteMetal, 0.52, 4.18, -0.58);
      addBox(kiosk, 0.78, 0.08, 0.78, mat.cobalt, 0.52, 4.56, -0.58);
      addBox(kiosk, 0.1, 1.4, 0.1, mat.slateSoft, 0.52, 3.16, -0.58);
      // AC unit on roof left-back
      addBox(kiosk, 0.68, 0.52, 0.44, mat.whiteMetal, -1.05, 2.74, -0.55);
      const acFan = new THREE.Group();
      acFan.position.set(-1.05, 2.74, -0.31);
      kiosk.add(acFan);
      const fanRing = new THREE.Mesh(trackGeo(new THREE.RingGeometry(0.14, 0.17, 20)), mat.slate);
      acFan.add(fanRing);
      for (let i = 0; i < 3; i++) {
        const blade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.045, 0.015)), mat.slateSoft);
        blade.rotation.z = (i * Math.PI * 2) / 3;
        acFan.add(blade);
      }

      // Tall Rear Utility Mast (anchors sweeping catenary cables)
      addBox(kiosk, 0.12, 2.8, 0.12, mat.slate, 1.42, 3.85, -0.82);
      addBox(kiosk, 0.55, 0.06, 0.06, mat.slateSoft, 1.42, 4.95, -0.82);

      // Spinning Rooftop Wind Turbine
      const turbineBase = new THREE.Group();
      turbineBase.position.set(-1.42, 2.48, -0.32);
      kiosk.add(turbineBase);
      addBox(turbineBase, 0.08, 1.65, 0.08, mat.whiteMetal, 0, 0.825, 0);
      const turbineHub = new THREE.Group();
      turbineHub.position.set(0, 1.65, 0.1);
      turbineBase.add(turbineHub);
      const nose = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 12, 12)), mat.cobalt);
      turbineHub.add(nose);
      for (let i = 0; i < 3; i++) {
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = (i * Math.PI * 2) / 3;
        const blade = addBox(bladeHolder, 0.085, 0.68, 0.025, mat.whiteMetal, 0, 0.36, 0, 0, 0.16, 0);
        blade.castShadow = true;
        turbineHub.add(bladeHolder);
      }

      // Catenary overhead cables (TubeGeometry along CatmullRomCurve3)
      const makeCable = (p0, p1, p2, radius = 0.018) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(...p0),
          new THREE.Vector3(...p1),
          new THREE.Vector3(...p2),
        ]);
        const geo = trackGeo(new THREE.TubeGeometry(curve, 20, radius, 6, false));
        const cable = new THREE.Mesh(geo, mat.slateSoft);
        kiosk.add(cable);
      };
      makeCable([1.42, 4.95, -0.82], [0.55, 4.1, -0.2], [-0.42, 4.2, 0.44]);
      makeCable([1.42, 4.95, -0.82], [1.28, 3.7, 0.0], [1.18, 3.82, 0.76]);
      makeCable([-1.42, 4.12, -0.32], [-1.05, 3.45, 0.1], [-0.42, 3.68, 0.44]);

      // ----- STYLIZED DAYLIGHT TREES / PLANTERS -----
      const buildTree = (px, py, pz, scale = 1, tint = "light") => {
        const tree = new THREE.Group();
        tree.position.set(px, py, pz);
        tree.scale.setScalar(scale);
        addBox(tree, 0.62, 0.42, 0.62, mat.curb, 0, 0.21, 0);
        addBox(tree, 0.52, 0.05, 0.52, mat.darkWood, 0, 0.42, 0);
        const trunk = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.09, 0.68, 10)), mat.darkWood);
        trunk.position.y = 0.72;
        trunk.castShadow = true;
        tree.add(trunk);
        const crownMat = tint === "light" ? mat.leafLight : mat.leafDark;
        const offsets = [
          [0, 1.24, 0, 0.34],
          [-0.22, 1.1, 0.14, 0.24],
          [0.24, 1.12, -0.1, 0.23],
          [0.08, 1.38, -0.14, 0.22],
        ];
        offsets.forEach(([ox, oy, oz, r]) => {
          const puff = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(r, 1)), crownMat);
          puff.position.set(ox, oy, oz);
          puff.castShadow = true;
          tree.add(puff);
        });
        diorama.add(tree);
      };
      buildTree(2.38, 0.14, -0.92, 1.0, "light");
      buildTree(-1.82, 0.11, -0.95, 0.82, "dark");

      // ----- RIGHT SIDEWALK A-FRAME CHALKBOARD EASEL -----
      const easel = new THREE.Group();
      easel.position.set(2.32, 0.2, 1.02);
      easel.rotation.y = -0.35;
      diorama.add(easel);
      addBox(easel, 0.58, 0.88, 0.06, mat.warmWood, 0, 0.44, 0.14, -0.18, 0, 0);
      addBox(easel, 0.58, 0.88, 0.06, mat.warmWood, 0, 0.44, -0.14, 0.18, 0, 0);
      const boardTexObj = createCanvasTexture(
        320,
        460,
        (ctx, w, h) => {
          ctx.fillStyle = "#1f293b";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(255,255,255,0.22)";
          ctx.lineWidth = 6;
          drawRoundedRect(ctx, 18, 18, w - 36, h - 36, 12);
          ctx.stroke();

          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.arc(w / 2, 108, 42, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1f293b";
          ctx.font = "800 36px 'JetBrains Mono', ui-monospace, monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("<>", w / 2, 108);

          ctx.fillStyle = "#fffdf8";
          ctx.font = "800 38px 'Plus Jakarta Sans', system-ui, sans-serif";
          ctx.fillText("OPEN FOR", w / 2, 224);
          ctx.fillStyle = "#60a5fa";
          ctx.fillText("PROJECTS", w / 2, 272);

          ctx.fillStyle = "rgba(255,255,255,0.78)";
          ctx.font = "600 22px 'JetBrains Mono', ui-monospace, monospace";
          ctx.fillText("say hi >", w / 2, 360);
        },
        { THREE, anisotropy: maxAniso }
      );
      trackTex(boardTexObj.texture);
      const boardFace = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(0.48, 0.72)),
        trackMat(new THREE.MeshBasicMaterial({ map: boardTexObj.texture }))
      );
      boardFace.position.set(0, 0.48, 0.175);
      boardFace.rotation.x = -0.18;
      easel.add(boardFace);

      // ----- LEFT INTERACTIVE SIGNPOST TOWER (ICONIC REFERENCE ELEMENT!) -----
      const post = new THREE.Group();
      post.position.set(-1.92, 0.11, 0.38);
      diorama.add(post);

      // Ground plinth & pole
      addBox(post, 0.42, 0.16, 0.42, mat.slateSoft, 0, 0.08, 0);
      addBox(post, 0.13, 3.65, 0.13, mat.slate, 0, 1.9, 0);
      // Finial antenna
      addBox(post, 0.045, 0.72, 0.045, mat.slateSoft, 0, 4.02, 0);
      const beaconTip = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.055, 12, 12)), mat.teal);
      beaconTip.position.set(0, 4.38, 0);
      post.add(beaconTip);

      // Double lamp crossbar + frosted daylight globes
      addBox(post, 1.24, 0.11, 0.11, mat.slate, 0, 3.16, 0);
      addBox(post, 0.08, 0.24, 0.08, mat.slate, -0.56, 3.04, 0);
      addBox(post, 0.08, 0.24, 0.08, mat.slate, 0.56, 3.04, 0);

      const globeGeo = trackGeo(new THREE.SphereGeometry(0.28, 28, 28));
      const leftGlobe = new THREE.Mesh(globeGeo, mat.lampGlass);
      leftGlobe.position.set(-0.56, 2.74, 0);
      leftGlobe.castShadow = true;
      post.add(leftGlobe);
      const rightGlobe = new THREE.Mesh(globeGeo, mat.lampGlass);
      rightGlobe.position.set(0.56, 2.74, 0);
      rightGlobe.castShadow = true;
      post.add(rightGlobe);
      // Slate collar caps so frosted globes pop sharply against daylight studio
      [-0.56, 0.56].forEach((gx) => {
        const collar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.14, 0.07, 16)), mat.slate);
        collar.position.set(gx, 3.01, 0);
        post.add(collar);
        const haloRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.3, 0.014, 10, 28)), mat.slateSoft);
        haloRing.position.set(gx, 2.74, 0);
        haloRing.rotation.x = Math.PI / 2;
        post.add(haloRing);
      });

      // Decorative mini cubes on mast (nod to reference image!)
      addBox(post, 0.14, 0.14, 0.14, mat.coral, -0.14, 2.48, 0);
      addBox(post, 0.14, 0.14, 0.14, mat.amber, 0.14, 2.48, 0);

      // Interactive beveled arrow signboards!
      const interactables = [];

      const createArrowSign = ({ label, sub, hex, y, pointRight, action, tooltip }) => {
        const sign = new THREE.Group();
        sign.position.set(pointRight ? 0.12 : -0.12, y, 0.08);
        sign.rotation.y = pointRight ? -0.12 : 0.12;
        post.add(sign);

        const shape = new THREE.Shape();
        const w = 1.02;
        const h = 0.34;
        const tip = 0.22;
        if (pointRight) {
          shape.moveTo(-w * 0.42, -h / 2);
          shape.lineTo(w * 0.52, -h / 2);
          shape.lineTo(w * 0.52 + tip, 0);
          shape.lineTo(w * 0.52, h / 2);
          shape.lineTo(-w * 0.42, h / 2);
        } else {
          shape.moveTo(w * 0.42, -h / 2);
          shape.lineTo(-w * 0.52, -h / 2);
          shape.lineTo(-w * 0.52 - tip, 0);
          shape.lineTo(-w * 0.52, h / 2);
          shape.lineTo(w * 0.42, h / 2);
        }
        shape.closePath();

        const extGeo = trackGeo(
          new THREE.ExtrudeGeometry(shape, {
            depth: 0.065,
            bevelEnabled: true,
            bevelThickness: 0.015,
            bevelSize: 0.015,
            bevelSegments: 2,
          })
        );
        const bodyMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: hex,
            roughness: 0.34,
            metalness: 0.08,
            emissive: hex,
            emissiveIntensity: 0.08,
          })
        );
        const body = new THREE.Mesh(extGeo, bodyMat);
        body.position.z = -0.032;
        body.castShadow = true;
        body.receiveShadow = true;
        sign.add(body);

        // Crisp front text label plane
        const labelTexObj = createCanvasTexture(
          512,
          140,
          (ctx, cw, ch) => {
            ctx.clearRect(0, 0, cw, ch);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = "800 58px 'Plus Jakarta Sans', system-ui, sans-serif";
            ctx.fillStyle = "#ffffff";
            ctx.fillText(label, cw / 2, ch / 2 - (sub ? 10 : 0));
            if (sub) {
              ctx.font = "700 24px 'JetBrains Mono', ui-monospace, monospace";
              ctx.fillStyle = "rgba(255,255,255,0.88)";
              ctx.fillText(sub, cw / 2, ch / 2 + 34);
            }
          },
          { THREE, anisotropy: maxAniso }
        );
        trackTex(labelTexObj.texture);
        const textPlane = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.96, 0.28)),
          trackMat(new THREE.MeshBasicMaterial({ map: labelTexObj.texture, transparent: true }))
        );
        textPlane.position.set(pointRight ? 0.04 : -0.04, 0, 0.052);
        sign.add(textPlane);

        const textBack = textPlane.clone();
        textBack.rotation.y = Math.PI;
        textBack.position.set(pointRight ? 0.04 : -0.04, 0, -0.052);
        sign.add(textBack);

        sign.userData = {
          baseY: y,
          baseRotY: sign.rotation.y,
          baseScale: 1,
          targetScale: 1,
          action,
          tooltip,
          bodyMat,
        };
        interactables.push(sign);
        return sign;
      };

      createArrowSign({
        label: "PROJECTS",
        hex: "#f04e5e",
        y: 2.08,
        pointRight: true,
        tooltip: "Explore Projects",
        action: () => callbacksRef.current.onNavigate?.("work"),
      });
      createArrowSign({
        label: "ABOUT",
        hex: "#2f5df5",
        y: 1.58,
        pointRight: true,
        tooltip: "Experience & Profile",
        action: () => callbacksRef.current.onNavigate?.("about"),
      });
      createArrowSign({
        label: "CV & DECK",
        hex: "#0d9488",
        y: 1.08,
        pointRight: false,
        tooltip: "Preview CV & Portfolio",
        action: () => callbacksRef.current.onOpenDocuments?.("cv"),
      });
      createArrowSign({
        label: "CONTACT",
        hex: "#e5930b",
        y: 0.58,
        pointRight: true,
        tooltip: "Get in Touch",
        action: () => callbacksRef.current.onNavigate?.("contact"),
      });

      // Register TV screen & Easel as clickable too!
      tvGroup.userData = {
        baseScale: 1,
        targetScale: 1,
        tooltip: "View Live Projects",
        action: () => callbacksRef.current.onNavigate?.("work"),
      };
      interactables.push(tvGroup);

      easel.userData = {
        baseScale: 1,
        targetScale: 1,
        tooltip: "Open Contact",
        action: () => callbacksRef.current.onNavigate?.("contact"),
      };
      interactables.push(easel);

      // ----- AMBIENT SUNLIT PARTICLES / FLOATING CLOUDS -----
      const makeCloud = (cx, cy, cz, scale) => {
        const cloud = new THREE.Group();
        cloud.position.set(cx, cy, cz);
        cloud.scale.setScalar(scale);
        const cloudMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: "#ffffff",
            roughness: 0.95,
            transparent: true,
            opacity: 0.88,
          })
        );
        [
          [0, 0, 0, 0.52],
          [-0.45, -0.08, 0.05, 0.36],
          [0.48, -0.1, -0.04, 0.38],
        ].forEach(([ox, oy, oz, r]) => {
          const p = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(r, 14, 14)), cloudMat);
          p.position.set(ox, oy, oz);
          cloud.add(p);
        });
        scene.add(cloud);
        return cloud;
      };
      const cloudA = makeCloud(-4.2, 4.9, -4.6, 0.95);
      const cloudB = makeCloud(4.5, 4.4, -5.2, 1.1);

      const moteGeo = trackGeo(new THREE.BufferGeometry());
      const moteCount = isMobile ? 14 : 36;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = (Math.random() - 0.5) * 9.5;
        motePos[i * 3 + 1] = 0.6 + Math.random() * 4.8;
        motePos[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
      }
      moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: "#e5a93b",
          size: 0.065,
          transparent: true,
          opacity: 0.48,
        })
      );
      const motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);

      // ----- RAYCASTING FOR HOVER & CLICK -----
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let pointerDownPos = { x: 0, y: 0 };
      let currentHover = null;

      const findInteractable = (clientX, clientY) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        const hits = raycaster.intersectObjects(interactables, true);
        if (!hits.length) return null;
        let obj = hits[0].object;
        while (obj && !interactables.includes(obj)) obj = obj.parent;
        return obj || null;
      };

      const onPointerMove = (e) => {
        const hit = findInteractable(e.clientX, e.clientY);
        if (hit !== currentHover) {
          if (currentHover) {
            currentHover.userData.targetScale = 1;
            if (currentHover.userData.bodyMat) {
              currentHover.userData.bodyMat.emissiveIntensity = 0.08;
            }
          }
          currentHover = hit;
          if (hit) {
            hit.userData.targetScale = 1.075;
            if (hit.userData.bodyMat) {
              hit.userData.bodyMat.emissiveIntensity = 0.28;
            }
            renderer.domElement.style.cursor = "pointer";
            setHoveredLabel(hit.userData.tooltip);
          } else {
            renderer.domElement.style.cursor = "grab";
            setHoveredLabel(null);
          }
        }
      };

      const onPointerDown = (e) => {
        pointerDownPos = { x: e.clientX, y: e.clientY };
        if (!currentHover) renderer.domElement.style.cursor = "grabbing";
      };

      const onPointerUp = (e) => {
        const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
        renderer.domElement.style.cursor = currentHover ? "pointer" : "grab";
        if (dist < 6) {
          const hit = findInteractable(e.clientX, e.clientY);
          if (hit?.userData.action) hit.userData.action();
        }
      };

      const onPointerLeave = () => {
        if (currentHover) {
          currentHover.userData.targetScale = 1;
          if (currentHover.userData.bodyMat) {
            currentHover.userData.bodyMat.emissiveIntensity = 0.08;
          }
          currentHover = null;
          setHoveredLabel(null);
        }
      };

      renderer.domElement.style.cursor = "grab";
      renderer.domElement.addEventListener("pointermove", onPointerMove);
      renderer.domElement.addEventListener("pointerdown", onPointerDown);
      renderer.domElement.addEventListener("pointerup", onPointerUp);
      renderer.domElement.addEventListener("pointerleave", onPointerLeave);

      cleanupListeners = () => {
        controls.removeEventListener("start", cancelTransition);
        renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
        renderer.domElement.removeEventListener("pointermove", onPointerMove);
        renderer.domElement.removeEventListener("pointerdown", onPointerDown);
        renderer.domElement.removeEventListener("pointerup", onPointerUp);
        renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      };

      // Responsive ResizeObserver
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: rw, height: rh } = entry.contentRect;
          if (rw > 0 && rh > 0 && renderer) {
            camera.aspect = rw / rh;
            camera.updateProjectionMatrix();
            renderer.setSize(rw, rh);
            renderer.render(scene, camera);
          }
        }
      });
      resizeObserver.observe(container);

      // Pause 3D rendering when scrolled out of view so mobile scrolling is silky smooth
      if (typeof IntersectionObserver !== "undefined" && wrapperRef.current) {
        visibilityObserver = new IntersectionObserver(
          (entries) => {
            isInView = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.02 }
        );
        visibilityObserver.observe(wrapperRef.current);
      }

      const handleDocVisibility = () => {
        isPageVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", handleDocVisibility);
      const prevCleanup = cleanupListeners;
      cleanupListeners = () => {
        prevCleanup();
        document.removeEventListener("visibilitychange", handleDocVisibility);
      };

      // Bake static shadow map once for massive mobile & desktop FPS win
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);

      // ----- ANIMATION LOOP -----
      const startMs = performance.now();
      let lastFrameMs = 0;
      let lastCodeTick = 0;
      let lastSlideTick = 0;
      const minFrameInterval = isMobile ? 33 : 0; // ~30fps cap on mobile keeps phones cool & smooth
      const tmpPos = new THREE.Vector3();
      const tmpTarget = new THREE.Vector3();

      const animate = (now = performance.now()) => {
        if (disposed) return;
        frameId = requestAnimationFrame(animate);

        // Zero GPU/CPU cost when a modal is open, hero is off-screen, or tab is backgrounded
        if (pausedRef.current || !isInView || !isPageVisible) return;

        if (minFrameInterval && now - lastFrameMs < minFrameInterval) return;
        lastFrameMs = now;

        const t = (now - startMs) * 0.001;

        // Smooth camera preset fly-to
        if (targetCamRef.current) {
          const { pos, target } = targetCamRef.current;
          tmpPos.set(pos[0], pos[1], pos[2]);
          tmpTarget.set(target[0], target[1], target[2]);
          camera.position.lerp(tmpPos, isMobile ? 0.12 : 0.085);
          controls.target.lerp(tmpTarget, isMobile ? 0.12 : 0.085);
          if (
            camera.position.distanceTo(tmpPos) < 0.04 &&
            controls.target.distanceTo(tmpTarget) < 0.04
          ) {
            targetCamRef.current = null;
          }
        }

        // Gentle kinetic studio motion (shadows stay crisp & baked!)
        turbineHub.rotation.z -= isMobile ? 0.028 : 0.018;
        acFan.rotation.z += isMobile ? 0.12 : 0.085;
        cloudA.position.x = -4.2 + Math.sin(t * 0.22) * 0.55;
        cloudB.position.x = 4.5 + Math.cos(t * 0.18) * 0.6;
        motes.rotation.y = t * 0.022;

        // Rising coffee steam puffs (skipped on mobile to cut overdraw)
        if (!isMobile) {
          steamPuffs.forEach((puff) => {
            const p = (t * 0.4 + puff.userData.phase) % 1;
            puff.position.set(
              Math.sin(p * Math.PI * 2 + puff.userData.phase * 6) * 0.025,
              0.2 + p * 0.34,
              Math.cos(p * Math.PI * 2) * 0.015
            );
            puff.scale.setScalar(0.55 + p * 0.85);
            puff.material.opacity = (1 - p) * 0.5;
          });
        }

        // Subtle pulse on `</>` emblem
        const pulse = 0.38 + Math.sin(t * 2.0) * 0.12;
        emblemBack.emissiveIntensity = pulse;
        emblemAccent.emissiveIntensity = pulse + 0.05;

        // Smooth hover scale lerp on signposts & interactive props
        interactables.forEach((item) => {
          const diff = item.userData.targetScale - item.scale.x;
          if (Math.abs(diff) > 0.001) {
            item.scale.setScalar(item.scale.x + diff * 0.16);
          }
        });

        // Desktop-only gentle laptop code scroll (~1.5fps) so zero texture thrashing on mobile
        if (!isMobile && t - lastCodeTick > 0.65) {
          drawCodeScreen(t);
          lastCodeTick = t;
        }

        // Cycle real project screenshots on rooftop TV slowly
        if (loadedSlides.length > 1 && t - lastSlideTick > (isMobile ? 5.5 : 4.0)) {
          currentSlide = (currentSlide + 1) % loadedSlides.length;
          paintSlide(currentSlide);
          lastSlideTick = t;
        }

        controls.update();
        renderer.render(scene, camera);
      };

      setReady(true);
      animate();
    }

    init();

    return () => {
      disposed = true;
      if (frameId !== null) cancelAnimationFrame(frameId);
      cleanupListeners();
      if (resizeObserver) resizeObserver.disconnect();
      if (visibilityObserver) visibilityObserver.disconnect();
      if (controlsRef.current) controlsRef.current.dispose();
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement?.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="relative w-full h-[320px] sm:h-[460px] lg:h-[580px] rounded-3xl bg-[#efece3] border border-[#e0dcd0] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        <img
          src="/assets/img/pofil.jpg"
          alt="Joshua Hotama"
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover shadow-md border-4 border-white mb-4"
        />
        <p className="font-bold text-[#141c2f] text-lg">Joshua Hotama Studio</p>
        <p className="text-xs sm:text-sm text-[#526076] mt-1 max-w-xs">
          3D preview unavailable on this device. Use the buttons to explore projects and CV.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full select-none overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-[#ece8de] border border-[#dfdacf] shadow-[0_20px_54px_-30px_rgba(20,28,47,0.18)] flex flex-col"
    >
      {/* 3D Canvas Area - zero overlapping bottom pills */}
      <div className="relative w-full h-[310px] sm:h-[470px] lg:h-[550px] xl:h-[590px]">
        <div ref={containerRef} className="w-full h-full" />

        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#ece8de] z-10">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e0dcd0] shadow-xs text-xs font-semibold text-[#526076]">
              <span className="w-2 h-2 rounded-full bg-[#2f5df5] animate-pulse" />
              Preparing 3D studio...
            </div>
          </div>
        )}

        {hoveredLabel && (
          <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20 bg-white/95 border border-[#d9d5c8] text-[#141c2f] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 whitespace-nowrap">
            <MousePointerClick size={13} className="text-[#2f5df5]" />
            {hoveredLabel}
          </div>
        )}

        <div className="pointer-events-none hidden sm:flex items-center gap-1.5 absolute top-3.5 right-3.5 z-20 bg-white/90 border border-[#e2dfd5] px-3 py-1 rounded-full text-[11px] font-medium text-[#526076]">
          <Compass size={12} className="text-[#2f5df5]" />
          Drag to orbit - Click signs
        </div>
      </div>

      {/* Integrated Control Strip BELOW Canvas (mathematically zero overlap with floor text!) */}
      <div className="px-2.5 sm:px-4 py-2 bg-white/95 border-t border-[#e2dfd5] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1">
          {[
            { id: "overview", label: "Overview" },
            { id: "desk", label: "Desk" },
            { id: "roof", label: "Roof" },
          ].map((v) => (
            <button
              type="button"
              key={v.id}
              onClick={() => setPresetView(v.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                activeView === v.id
                  ? "bg-[#141c2f] text-white"
                  : "text-[#526076] hover:text-[#141c2f] hover:bg-[#f2efe6]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleZoom(-1.8)}
            aria-label="Zoom in"
            title="Zoom in"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#141c2f] hover:bg-[#efece3] transition-colors cursor-pointer"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.8)}
            aria-label="Zoom out"
            title="Zoom out"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#141c2f] hover:bg-[#efece3] transition-colors cursor-pointer"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            onClick={() => setPresetView("overview")}
            aria-label="Reset camera"
            title="Reset camera"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#526076] hover:text-[#2f5df5] hover:bg-[#efece3] transition-colors cursor-pointer"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
