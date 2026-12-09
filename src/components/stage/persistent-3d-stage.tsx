"use client";

import React, { useEffect, useRef, useState } from "react";
import { useCharacterStage, type CameraOverride } from "./character-context";

/**
 * Continuous 3D choreography keyframe for liquid-smooth scroll & route flight interpolation.
 */
interface StageKeyframe {
  t: number; // Normalized scroll progress 0..1
  camZ: number; // Camera distance (lower = closer macro detail!)
  camY: number; // Camera height focus
  modelX: number; // World X shift (-left .. +right)
  modelY: number; // World Y shift
  rotY: number; // Fairy Y rotation in radians
  rotX: number; // Fairy X pitch in radians
  rotZ: number; // Subtle graceful banking roll in radians
  stageOpacity: number; // Overall WebGL visibility
  haloX: number; // Halo ring X offset in vw
  haloY: number; // Halo ring Y offset in vh
  haloScale: number; // Halo ring scale
  haloOpacity: number; // Halo ring opacity
  flutterBoost: number; // Extra wing energy for dramatic moments
}

/**
 * Continuous 5-point scroll flight spline (referencestyle.mp4 rhythm + smooth liquid motion):
 * Every single scroll pixel continuously interpolates camera zoom, 3D flight banking,
 * wing shimmer, stardust trail, and the synchronized pure-white halo ring.
 */
const HOME_SPLINE: StageKeyframe[] = [
  {
    // 0.00 — ACT 01 HERO: Poised luminous fairy framed cleanly inside the glowing white halo ring
    t: 0.0,
    camZ: 2.75,
    camY: 0.02,
    modelX: 0.0,
    modelY: 0.04,
    rotY: 0.16,
    rotX: 0.05,
    rotZ: 0.02,
    stageOpacity: 1.0,
    haloX: 0,
    haloY: -4,
    haloScale: 1.02,
    haloOpacity: 0.96,
    flutterBoost: 1.0,
  },
  {
    // 0.28 — ACT 02 LAYANAN: Halo sweeps far right; fairy glides right in banked side-profile macro zoom!
    t: 0.28,
    camZ: 2.18,
    camY: 0.04,
    modelX: 0.56,
    modelY: 0.02,
    rotY: -0.78,
    rotX: 0.08,
    rotZ: -0.1,
    stageOpacity: 1.0,
    haloX: 35,
    haloY: -8,
    haloScale: 1.18,
    haloOpacity: 0.24,
    flutterBoost: 1.25,
  },
  {
    // 0.57 — ACT 03 ALUR KERJA: Halo sweeps back upper-right; intimate macro close-up swoop!
    t: 0.57,
    camZ: 1.98,
    camY: 0.06,
    modelX: 0.44,
    modelY: 0.0,
    rotY: 0.56,
    rotX: 0.14,
    rotZ: 0.08,
    stageOpacity: 1.0,
    haloX: 16,
    haloY: -14,
    haloScale: 1.04,
    haloOpacity: 0.9,
    flutterBoost: 1.35,
  },
  {
    // 0.83 — ACT 04 PRICING: Soft ambient starlight hover behind crisp shadcn/ui pricing cards
    t: 0.83,
    camZ: 3.3,
    camY: 0.05,
    modelX: 0.0,
    modelY: 0.18,
    rotY: -0.12,
    rotX: 0.04,
    rotZ: 0.0,
    stageOpacity: 0.28,
    haloX: 0,
    haloY: -22,
    haloScale: 1.34,
    haloOpacity: 0.14,
    flutterBoost: 0.85,
  },
  {
    // 1.00 — CONSULTATION CTA: Glides gently to the left illuminating the consultation section
    t: 1.0,
    camZ: 2.45,
    camY: 0.02,
    modelX: -0.56,
    modelY: -0.02,
    rotY: 0.48,
    rotX: 0.06,
    rotZ: 0.06,
    stageOpacity: 0.85,
    haloX: -24,
    haloY: -8,
    haloScale: 0.88,
    haloOpacity: 0.45,
    flutterBoost: 1.05,
  },
];

const ROUTE_PRESETS: Record<string, StageKeyframe> = {
  "/tentang-kami": {
    t: 0,
    camZ: 2.52,
    camY: 0.03,
    modelX: -0.58,
    modelY: 0.04,
    rotY: 0.34,
    rotX: 0.05,
    rotZ: 0.04,
    stageOpacity: 1.0,
    haloX: -24,
    haloY: -6,
    haloScale: 0.96,
    haloOpacity: 0.8,
    flutterBoost: 1.1,
  },
  "/layanan": {
    t: 0,
    camZ: 2.58,
    camY: 0.03,
    modelX: -0.6,
    modelY: 0.03,
    rotY: 0.46,
    rotX: 0.06,
    rotZ: 0.05,
    stageOpacity: 1.0,
    haloX: -24,
    haloY: -7,
    haloScale: 0.96,
    haloOpacity: 0.78,
    flutterBoost: 1.15,
  },
  "/portofolio": {
    t: 0,
    camZ: 3.15,
    camY: 0.06,
    modelX: 0.52,
    modelY: 0.24,
    rotY: -0.42,
    rotX: 0.05,
    rotZ: -0.05,
    stageOpacity: 0.42,
    haloX: 28,
    haloY: -18,
    haloScale: 1.18,
    haloOpacity: 0.22,
    flutterBoost: 0.95,
  },
  "/blog": {
    t: 0,
    camZ: 3.3,
    camY: 0.06,
    modelX: 0.56,
    modelY: 0.22,
    rotY: -0.32,
    rotX: 0.04,
    rotZ: -0.04,
    stageOpacity: 0.34,
    haloX: 30,
    haloY: -20,
    haloScale: 1.24,
    haloOpacity: 0.16,
    flutterBoost: 0.9,
  },
  "/kontak": {
    t: 0,
    camZ: 2.48,
    camY: 0.04,
    modelX: -0.58,
    modelY: 0.02,
    rotY: 0.58,
    rotX: 0.09,
    rotZ: 0.07,
    stageOpacity: 1.0,
    haloX: -23,
    haloY: -9,
    haloScale: 0.98,
    haloOpacity: 0.84,
    flutterBoost: 1.25,
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function sampleHomeSpline(progress: number): StageKeyframe {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < HOME_SPLINE.length - 1; i++) {
    const a = HOME_SPLINE[i];
    const b = HOME_SPLINE[i + 1];
    if (p >= a.t && p <= b.t) {
      const localT = smootherstep((p - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        t: p,
        camZ: lerp(a.camZ, b.camZ, localT),
        camY: lerp(a.camY, b.camY, localT),
        modelX: lerp(a.modelX, b.modelX, localT),
        modelY: lerp(a.modelY, b.modelY, localT),
        rotY: lerp(a.rotY, b.rotY, localT),
        rotX: lerp(a.rotX, b.rotX, localT),
        rotZ: lerp(a.rotZ, b.rotZ, localT),
        stageOpacity: lerp(a.stageOpacity, b.stageOpacity, localT),
        haloX: lerp(a.haloX, b.haloX, localT),
        haloY: lerp(a.haloY, b.haloY, localT),
        haloScale: lerp(a.haloScale, b.haloScale, localT),
        haloOpacity: lerp(a.haloOpacity, b.haloOpacity, localT),
        flutterBoost: lerp(a.flutterBoost, b.flutterBoost, localT),
      };
    }
  }
  return HOME_SPLINE[HOME_SPLINE.length - 1];
}

function getTargetPose(
  pathname: string,
  scrollP: number,
  override: CameraOverride | null
): StageKeyframe {
  let base: StageKeyframe;
  if (pathname.startsWith("/tentang-kami")) {
    base = { ...ROUTE_PRESETS["/tentang-kami"] };
  } else if (pathname.startsWith("/layanan")) {
    base = { ...ROUTE_PRESETS["/layanan"] };
  } else if (pathname.startsWith("/portofolio")) {
    base = { ...ROUTE_PRESETS["/portofolio"] };
  } else if (pathname.startsWith("/blog")) {
    base = { ...ROUTE_PRESETS["/blog"] };
  } else if (pathname.startsWith("/kontak")) {
    base = { ...ROUTE_PRESETS["/kontak"] };
  } else {
    base = sampleHomeSpline(scrollP);
  }

  if (override) {
    if (override.yaw !== undefined) {
      base.rotY += (override.yaw * Math.PI) / 180;
    }
    if (override.pitch !== undefined) {
      base.rotX += (override.pitch * Math.PI) / 180;
    }
    if (override.zoom !== undefined) {
      base.camZ /= Math.max(0.75, Math.min(1.45, override.zoom));
    }
    if (override.haloX !== undefined) {
      base.haloX = override.haloX;
    }
    if (override.haloY !== undefined) {
      base.haloY = override.haloY;
    }
  }

  return base;
}

// =============================================================================
// CUSTOM GLSL SHADERS — ETHEREAL LUMINOUS FAIRY ("PERI CAHAYA")
// Pure procedural light: zero textures, crystal-clear Fresnel luminescence!
// =============================================================================

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    // Organic gentle breathing ripple on the luminous soul core
    float wave = sin(position.y * 5.0 + uTime * 2.1) * cos(position.x * 5.0 - uTime * 1.6) * 0.018;
    vec3 displaced = position + normal * wave;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    vNoise = wave * 25.0 + 0.5;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.0);

    // Liquid starlight core: soft incandescent pearl center feathering seamlessly into moonlight cyan-gold
    vec3 innerColor = vec3(1.00, 0.99, 0.96);
    vec3 midColor = vec3(0.75, 0.90, 1.00);
    vec3 rimColor = vec3(0.98, 0.91, 0.76);

    float pulse = 0.92 + 0.08 * sin(uTime * 2.4);
    float coreHot = pow(ndotv, 1.8);
    vec3 col = mix(midColor, innerColor, coreHot);
    col = mix(col, rimColor, fresnel * 0.45);
    col *= (0.75 + coreHot * 0.65) * pulse;

    // Soft glowing feather at the sphere silhouette (zero hard flat white edge!)
    float alpha = pow(ndotv, 0.85) * 0.95;
    gl_FragColor = vec4(col, alpha);
  }
`;

const AURA_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const AURA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndotv = abs(dot(N, V));
    // Pure seamless radial bloom: bright near the core, fading smoothly to exact 0.0 at sphere edge
    float glow = pow(ndotv, 2.5) * 0.72;
    float shimmer = 0.90 + 0.10 * sin(uTime * 2.2);
    vec3 col = mix(uColorA, uColorB, 1.0 - ndotv);
    gl_FragColor = vec4(col * shimmer, glow * 0.65);
  }
`;

const WING_VERTEX_SHADER = /* glsl */ `
  uniform float uWingPhase;
  uniform float uEnergy;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDist;

  void main() {
    vUv = uv;
    vDist = length(position.xy);

    // Smooth silk camber & trailing tip flex driven by monotonic uWingPhase (zero phase jump!)
    vec3 pos = position;
    float tipFlex = smoothstep(0.08, 0.62, abs(pos.x));
    pos.z += sin(uWingPhase - abs(pos.x) * 3.6) * 0.028 * tipFlex * uEnergy;
    pos.z -= tipFlex * tipFlex * 0.055;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const WING_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDist;

  void main() {
    if (uOpacity <= 0.005) discard;
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - abs(dot(N, V)), 1.9);

    // Delicate glowing gossamer veins radiating organically from the wing root
    float angle = atan(vUv.y - 0.46, max(0.001, vUv.x));
    float veins = pow(abs(sin(angle * 7.5 + vUv.x * 2.8)), 14.0);
    float fineVein = pow(abs(sin(vUv.x * 18.0 - uTime * 1.4)), 18.0) * 0.24;

    // Soft gossamer fade towards wing tips so wings look like spun light, not solid plates
    float tipSoft = smoothstep(1.02, 0.25, vUv.x);
    float rootGlow = smoothstep(0.42, 0.0, vUv.x) * 0.72;
    float edgeRim = smoothstep(0.36, 0.50, abs(vUv.y - 0.5)) * 0.32 * tipSoft;

    // Shimmering luxury moonlight-cyan & warm champagne silk palette
    vec3 silkBase = vec3(0.76, 0.89, 1.00);
    vec3 pearlGlow = vec3(1.00, 0.96, 0.86);
    vec3 irisEdge = vec3(0.68, 0.86, 1.00);

    float shimmer = 0.86 + 0.14 * sin(uTime * 2.8 + vUv.x * 5.5);
    vec3 col = mix(silkBase, pearlGlow, rootGlow + veins * 0.7);
    col = mix(col, irisEdge, fresnel * 0.55);
    col += vec3(1.0, 0.98, 0.92) * (veins * 0.55 + fineVein + edgeRim * 0.4);
    col *= shimmer * (0.85 + 0.12 * uEnergy);

    float alpha = clamp((0.08 + rootGlow * 0.42 + veins * 0.34 + edgeRim + fresnel * 0.24) * (0.38 + 0.62 * tipSoft), 0.0, 0.78) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const STARDUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float angle = uTime * 0.28 + aPhase;
    // Graceful orbital drift around the fairy
    pos.x += sin(angle * 1.3 + aPhase) * 0.055;
    pos.y += cos(angle * 1.1 + aPhase * 1.7) * 0.065;
    pos.z += sin(angle * 0.9 - aPhase) * 0.055;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * uPixelRatio * (185.0 / max(0.6, -mvPos.z));
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 2.4 + aPhase * 3.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STARDUST_FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = pow(1.0 - d * 2.0, 2.4);
    vec3 col = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.98, 0.92), soft);
    gl_FragColor = vec4(col, soft * vAlpha * 0.85);
  }
`;

/**
 * Persistent Real-Time 3D Ethereal Luminous Fairy Stage ("Peri Cahaya").
 *
 * Zero textures, zero external .glb fetches (0 KB!), pure GPU procedural light:
 * - Sculpted translucent gossamer fairy wings with glowing veins & graceful flutter
 * - Incandescent pearl-white core + volumetric Fresnel aura + delicate orbital light rings
 * - 72 soft glowing stardust motes drifting organically in 3D space
 * - Continuous quintic scroll spline + exponential inertia (zero middle-scroll stiffness!)
 * - Ultra-lightweight (<0.2ms/frame), DPR capped <= 1.75, auto-pauses when tab hidden!
 */
export function Persistent3DStage() {
  const {
    pathname,
    cameraOverride,
    reducedMotion,
    showTelemetry,
    showWings,
    setEngineAwake,
    setModelReady,
    spinNonce,
  } = useCharacterStage();

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const hudTextRef = useRef<HTMLSpanElement | null>(null);

  const [webglFailed, setWebglFailed] = useState(false);

  const pathRef = useRef(pathname);
  const overrideRef = useRef(cameraOverride);
  const reducedRef = useRef(reducedMotion);
  const showWingsRef = useRef(showWings);
  const targetScrollRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const smoothVelRef = useRef(0);
  const wingPhaseRef = useRef(0);
  const wingOpacityRef = useRef(showWings ? 1 : 0);
  const pointerRef = useRef({ nx: 0, ny: 0 });
  const targetSpinRef = useRef(0);
  const activeInteractionUntilRef = useRef(0);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    pathRef.current = pathname;
    if (pathname === "/") {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScrollRef.current = Math.max(
        0,
        Math.min(1, window.scrollY / maxScroll)
      );
    }
    activeInteractionUntilRef.current = performance.now() + 1800;
    wakeRef.current();
  }, [pathname]);

  useEffect(() => {
    overrideRef.current = cameraOverride;
    activeInteractionUntilRef.current = performance.now() + 1400;
    wakeRef.current();
  }, [cameraOverride]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    wakeRef.current();
  }, [reducedMotion]);

  useEffect(() => {
    showWingsRef.current = showWings;
    wakeRef.current();
  }, [showWings]);

  const lastSpinNonceRef = useRef(spinNonce);
  useEffect(() => {
    if (spinNonce !== lastSpinNonceRef.current) {
      lastSpinNonceRef.current = spinNonce;
      targetSpinRef.current += Math.PI * 2;
      activeInteractionUntilRef.current = performance.now() + 1800;
      wakeRef.current();
    }
  }, [spinNonce]);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    let disposed = false;
    let rafId: number | null = null;
    let cleanupThree: (() => void) | null = null;

    const readScroll = () => {
      if (pathRef.current !== "/") return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScrollRef.current = Math.max(
        0,
        Math.min(1, window.scrollY / maxScroll)
      );
      activeInteractionUntilRef.current = performance.now() + 1200;
      wakeRef.current();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reducedRef.current) return;
      pointerRef.current.nx = Math.max(
        -1,
        Math.min(1, (e.clientX / window.innerWidth) * 2 - 1)
      );
      pointerRef.current.ny = Math.max(
        -1,
        Math.min(1, (e.clientY / window.innerHeight) * 2 - 1)
      );
      activeInteractionUntilRef.current = performance.now() + 1000;
    };

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    readScroll();
    smoothScrollRef.current = targetScrollRef.current;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        });
        renderer.setPixelRatio(dpr);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
          34,
          window.innerWidth / window.innerHeight,
          0.1,
          30
        );
        camera.position.set(0, 0.02, 2.35);

        // =====================================================================
        // PROCEDURAL LUMINOUS ETHEREAL FAIRY RIG ("PERI CAHAYA")
        // =====================================================================
        const rigGroup = new THREE.Group();
        scene.add(rigGroup);

        const fairyBody = new THREE.Group();
        fairyBody.scale.setScalar(0.82);
        rigGroup.add(fairyBody);

        // 1. Radiant Glowing Inner Soul Core (Additive soft starlight sphere)
        const coreUniforms = { uTime: { value: 0 } };
        const coreGeo = new THREE.IcosahedronGeometry(0.115, 5);
        const coreMat = new THREE.ShaderMaterial({
          vertexShader: CORE_VERTEX_SHADER,
          fragmentShader: CORE_FRAGMENT_SHADER,
          uniforms: coreUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        fairyBody.add(coreMesh);

        // 2. Soft Volumetric Inner & Outer Ethereal Aura Spheres
        const innerAuraUniforms = {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(0xffffff) },
          uColorB: { value: new THREE.Color(0xc8e4ff) },
        };
        const innerAura = new THREE.Mesh(
          new THREE.SphereGeometry(0.25, 28, 28),
          new THREE.ShaderMaterial({
            vertexShader: AURA_VERTEX_SHADER,
            fragmentShader: AURA_FRAGMENT_SHADER,
            uniforms: innerAuraUniforms,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        fairyBody.add(innerAura);

        const outerAuraUniforms = {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(0xdcebff) },
          uColorB: { value: new THREE.Color(0xe6dec8) },
        };
        const outerAura = new THREE.Mesh(
          new THREE.SphereGeometry(0.46, 28, 28),
          new THREE.ShaderMaterial({
            vertexShader: AURA_VERTEX_SHADER,
            fragmentShader: AURA_FRAGMENT_SHADER,
            uniforms: outerAuraUniforms,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        fairyBody.add(outerAura);

        // 3. Sculpted Translucent Gossamer Fairy Wings (Upper Sweeping Pair + Lower Delicate Pair)
        const createWingGeometry = (upper: boolean) => {
          const shape = new THREE.Shape();
          if (upper) {
            // Sweeping elegant upper celestial fairy wing
            shape.moveTo(0.0, 0.0);
            shape.bezierCurveTo(0.14, 0.34, 0.44, 0.56, 0.66, 0.44);
            shape.bezierCurveTo(0.76, 0.36, 0.68, 0.12, 0.48, 0.02);
            shape.bezierCurveTo(0.32, -0.05, 0.14, -0.04, 0.0, 0.0);
          } else {
            // Delicate elongated lower tail wing
            shape.moveTo(0.0, 0.0);
            shape.bezierCurveTo(0.12, -0.02, 0.38, -0.06, 0.44, -0.24);
            shape.bezierCurveTo(0.47, -0.36, 0.30, -0.44, 0.16, -0.30);
            shape.bezierCurveTo(0.06, -0.20, 0.02, -0.09, 0.0, 0.0);
          }

          const geom = new THREE.ShapeGeometry(shape, 28);
          // Normalize UVs smoothly across [0..1] for glowing gossamer veins & edge rim
          geom.computeBoundingBox();
          const bb = geom.boundingBox!;
          const spanX = Math.max(0.001, bb.max.x - bb.min.x);
          const spanY = Math.max(0.001, bb.max.y - bb.min.y);
          const posAttr = geom.attributes.position;
          const uvs = new Float32Array(posAttr.count * 2);
          for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const y = posAttr.getY(i);
            uvs[i * 2] = (x - bb.min.x) / spanX;
            uvs[i * 2 + 1] = (y - bb.min.y) / spanY;
          }
          geom.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
          geom.computeVertexNormals();
          return geom;
        };

        const wingUniforms = {
          uTime: { value: 0 },
          uWingPhase: { value: 0 },
          uEnergy: { value: 1.0 },
          uOpacity: { value: showWingsRef.current ? 1.0 : 0.0 },
        };
        const wingMat = new THREE.ShaderMaterial({
          vertexShader: WING_VERTEX_SHADER,
          fragmentShader: WING_FRAGMENT_SHADER,
          uniforms: wingUniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        });

        const upperWingGeo = createWingGeometry(true);
        const lowerWingGeo = createWingGeometry(false);

        const rightUpperPivot = new THREE.Group();
        rightUpperPivot.position.set(0.06, 0.04, -0.02);
        rightUpperPivot.add(new THREE.Mesh(upperWingGeo, wingMat));
        fairyBody.add(rightUpperPivot);

        const leftUpperPivot = new THREE.Group();
        leftUpperPivot.position.set(-0.06, 0.04, -0.02);
        const leftUpperMesh = new THREE.Mesh(upperWingGeo, wingMat);
        leftUpperMesh.scale.x = -1;
        leftUpperPivot.add(leftUpperMesh);
        fairyBody.add(leftUpperPivot);

        const rightLowerPivot = new THREE.Group();
        rightLowerPivot.position.set(0.05, -0.02, -0.03);
        rightLowerPivot.add(new THREE.Mesh(lowerWingGeo, wingMat));
        fairyBody.add(rightLowerPivot);

        const leftLowerPivot = new THREE.Group();
        leftLowerPivot.position.set(-0.05, -0.02, -0.03);
        const leftLowerMesh = new THREE.Mesh(lowerWingGeo, wingMat);
        leftLowerMesh.scale.x = -1;
        leftLowerPivot.add(leftLowerMesh);
        fairyBody.add(leftLowerPivot);

        // 4. Delicate Celestial Orbital Light Filaments (Astrolabe Energy Rings)
        const filamentMat1 = new THREE.MeshBasicMaterial({
          color: 0xf4f8ff,
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const filamentMat2 = new THREE.MeshBasicMaterial({
          color: 0xe6dcc2,
          transparent: true,
          opacity: 0.28,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const ring1 = new THREE.Mesh(
          new THREE.TorusGeometry(0.36, 0.0045, 10, 72),
          filamentMat1
        );
        ring1.rotation.set(1.15, 0.3, 0.2);
        fairyBody.add(ring1);

        const ring2 = new THREE.Mesh(
          new THREE.TorusGeometry(0.52, 0.0032, 10, 80),
          filamentMat2
        );
        ring2.rotation.set(-0.85, 0.65, 0.4);
        fairyBody.add(ring2);

        const ring3 = new THREE.Mesh(
          new THREE.TorusGeometry(0.24, 0.0035, 10, 64),
          filamentMat1
        );
        ring3.rotation.set(0.4, -1.1, 0.8);
        fairyBody.add(ring3);

        // 5. 72 Soft Glowing Stardust Bokeh Motes orbiting gently in 3D space
        const dustCount = 72;
        const dustPositions = new Float32Array(dustCount * 3);
        const dustScales = new Float32Array(dustCount);
        const dustPhases = new Float32Array(dustCount);
        for (let i = 0; i < dustCount; i++) {
          const theta = (i / dustCount) * Math.PI * 2 * 3.0;
          const phi = Math.acos(1 - (2 * (i + 0.5)) / dustCount);
          const radius = 0.34 + ((i * 37) % 100) / 100 * 0.72;
          dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          dustPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
          dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
          dustScales[i] = 0.055 + ((i * 19) % 10) * 0.012;
          dustPhases[i] = (i * 1.618033) % (Math.PI * 2);
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(dustPositions, 3)
        );
        dustGeo.setAttribute(
          "aScale",
          new THREE.BufferAttribute(dustScales, 1)
        );
        dustGeo.setAttribute(
          "aPhase",
          new THREE.BufferAttribute(dustPhases, 1)
        );
        const dustUniforms = {
          uTime: { value: 0 },
          uPixelRatio: { value: dpr },
        };
        const dustPoints = new THREE.Points(
          dustGeo,
          new THREE.ShaderMaterial({
            vertexShader: STARDUST_VERTEX_SHADER,
            fragmentShader: STARDUST_FRAGMENT_SHADER,
            uniforms: dustUniforms,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        rigGroup.add(dustPoints);

        setModelReady(true);

        // Initial smoothed choreography state
        const initPose = getTargetPose(
          pathRef.current,
          smoothScrollRef.current,
          overrideRef.current
        );
        const cur = {
          camZ: initPose.camZ,
          camY: initPose.camY,
          modelX: initPose.modelX,
          modelY: initPose.modelY,
          rotY: initPose.rotY,
          rotX: initPose.rotX,
          rotZ: initPose.rotZ,
          stageOpacity: initPose.stageOpacity,
          haloX: initPose.haloX,
          haloY: initPose.haloY,
          haloScale: initPose.haloScale,
          haloOpacity: initPose.haloOpacity,
          flutterBoost: initPose.flutterBoost,
          spin: targetSpinRef.current,
          px: 0,
          py: 0,
        };

        let lastTime = performance.now();
        let elapsed = 0;

        const renderSynced = () => {
          const isMobile = window.innerWidth < 1024;
          const mobileZoomBoost = isMobile ? 1.24 : 1.0;
          const mobileShiftScale = isMobile ? 0.14 : 1.0;

          // Sync 3D camera
          camera.position.set(
            cur.px * 0.09,
            cur.camY - cur.py * 0.06,
            cur.camZ * mobileZoomBoost
          );
          camera.lookAt(
            cur.modelX * mobileShiftScale * 0.15,
            cur.camY,
            0
          );

          // Graceful floating bob + smooth continuous scroll flight path
          const floatY = reducedRef.current ? 0 : Math.sin(elapsed * 1.6) * 0.04;
          const floatX = reducedRef.current ? 0 : Math.cos(elapsed * 1.05) * 0.018;

          rigGroup.position.set(
            cur.modelX * mobileShiftScale + floatX,
            cur.modelY + floatY,
            0
          );
          rigGroup.rotation.set(
            cur.rotX + cur.py * 0.16,
            cur.rotY + cur.spin + cur.px * 0.28,
            cur.rotZ - cur.px * 0.08
          );

          // Monotonic continuous wing phase -> 100% silky zero-jerk flapping at ANY scroll speed!
          const smoothVel = smoothVelRef.current;
          const energy = Math.min(1.85, cur.flutterBoost + smoothVel * 1.4);
          const ampUpper = 0.24 + Math.min(0.18, smoothVel * 0.35);
          const ampLower = 0.18 + Math.min(0.14, smoothVel * 0.28);
          const phase = wingPhaseRef.current;
          const flapUpper = reducedRef.current
            ? 0.36
            : 0.38 + Math.sin(phase) * ampUpper;
          const flapLower = reducedRef.current
            ? 0.28
            : 0.30 + Math.sin(phase - 0.55) * ampLower;

          rightUpperPivot.rotation.y = -flapUpper;
          leftUpperPivot.rotation.y = flapUpper;
          rightLowerPivot.rotation.y = -flapLower;
          leftLowerPivot.rotation.y = flapLower;

          const wingsVisible = wingOpacityRef.current > 0.005;
          rightUpperPivot.visible = wingsVisible;
          leftUpperPivot.visible = wingsVisible;
          rightLowerPivot.visible = wingsVisible;
          leftLowerPivot.visible = wingsVisible;

          // Subtle orbital rotation of celestial filaments
          if (!reducedRef.current) {
            ring1.rotation.z = elapsed * 0.42;
            ring2.rotation.x = -0.85 + elapsed * 0.26;
            ring3.rotation.y = -1.1 - elapsed * 0.55;
            dustPoints.rotation.y = elapsed * 0.12;
          }

          // Update shader uniforms
          coreUniforms.uTime.value = elapsed;
          innerAuraUniforms.uTime.value = elapsed;
          outerAuraUniforms.uTime.value = elapsed;
          wingUniforms.uTime.value = elapsed;
          wingUniforms.uWingPhase.value = phase;
          wingUniforms.uEnergy.value = energy;
          wingUniforms.uOpacity.value = wingOpacityRef.current;
          dustUniforms.uTime.value = elapsed;

          // Sync canvas opacity cleanly
          const effectiveOpacity = isMobile
            ? Math.min(0.65, cur.stageOpacity * 0.72)
            : cur.stageOpacity;
          container.style.opacity = effectiveOpacity.toFixed(3);

          // Sync Luminous White Halo Ring on the EXACT same animation frame
          if (haloRef.current) {
            const hx = isMobile ? cur.haloX * 0.22 : cur.haloX;
            const hy = cur.haloY;
            haloRef.current.style.transform = `translate3d(calc(${hx.toFixed(2)}vw + ${(-cur.px * 16).toFixed(1)}px), calc(${hy.toFixed(2)}vh + ${(-cur.py * 12).toFixed(1)}px), 0) scale3d(${cur.haloScale.toFixed(3)}, ${cur.haloScale.toFixed(3)}, 1)`;
            haloRef.current.style.opacity = cur.haloOpacity.toFixed(3);
          }

          if (glowRef.current) {
            const gx = isMobile ? 0 : cur.haloX * 0.7;
            glowRef.current.style.transform = `translate3d(${gx.toFixed(2)}vw, ${cur.haloY.toFixed(2)}vh, 0) scale3d(${(cur.haloScale * 1.15).toFixed(3)}, ${(cur.haloScale * 1.15).toFixed(3)}, 1)`;
            glowRef.current.style.opacity = Math.max(
              0.2,
              cur.stageOpacity * 0.85
            ).toFixed(3);
          }

          if (hudTextRef.current) {
            const yawDeg = Math.round(((cur.rotY * 180) / Math.PI) % 360);
            const zoomPct = Math.round((2.75 / cur.camZ) * 100);
            const pct = Math.round(smoothScrollRef.current * 100);
            hudTextRef.current.textContent =
              pathRef.current === "/"
                ? `LUMEN WISP 3D • ZOOM ${zoomPct}% • YAW ${yawDeg}° • SCROLL ${pct}%`
                : `ROUTE ${pathRef.current} • LUMEN 3D • ZOOM ${zoomPct}%`;
          }

          renderer.render(scene, camera);
        };

        const tick = (now: number) => {
          if (disposed) return;

          if (document.hidden) {
            lastTime = now;
            rafId = window.requestAnimationFrame(tick);
            return;
          }

          const isActivelyInteracting = now < activeInteractionUntilRef.current;

          const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
          lastTime = now;
          elapsed += dt;

          const scrollK = reducedRef.current ? 1 : 1 - Math.exp(-7.2 * dt);
          const rigK = reducedRef.current ? 1 : 1 - Math.exp(-6.6 * dt);
          const ptrK = reducedRef.current ? 1 : 1 - Math.exp(-5.5 * dt);
          const spinK = reducedRef.current ? 1 : 1 - Math.exp(-4.8 * dt);
          const velK = 1 - Math.exp(-4.5 * dt);
          const wingOpK = 1 - Math.exp(-8.0 * dt);

          const prevScroll = smoothScrollRef.current;
          smoothScrollRef.current +=
            (targetScrollRef.current - smoothScrollRef.current) * scrollK;
          scrollVelocityRef.current =
            Math.abs(smoothScrollRef.current - prevScroll) / dt;

          // Smoothly damped scroll velocity + monotonically integrated wing phase!
          // Eliminates all phase snapping when scroll starts, accelerates, or stops.
          smoothVelRef.current +=
            (Math.min(1.5, scrollVelocityRef.current * 4.5) -
              smoothVelRef.current) *
            velK;
          wingPhaseRef.current +=
            dt * (2.65 + Math.min(3.2, smoothVelRef.current * 2.6));

          const targetWingOp = showWingsRef.current ? 1.0 : 0.0;
          wingOpacityRef.current +=
            (targetWingOp - wingOpacityRef.current) * wingOpK;

          const target = getTargetPose(
            pathRef.current,
            smoothScrollRef.current,
            overrideRef.current
          );

          const tpx = reducedRef.current ? 0 : pointerRef.current.nx;
          const tpy = reducedRef.current ? 0 : pointerRef.current.ny;

          cur.camZ += (target.camZ - cur.camZ) * rigK;
          cur.camY += (target.camY - cur.camY) * rigK;
          cur.modelX += (target.modelX - cur.modelX) * rigK;
          cur.modelY += (target.modelY - cur.modelY) * rigK;
          cur.rotY += (target.rotY - cur.rotY) * rigK;
          cur.rotX += (target.rotX - cur.rotX) * rigK;
          cur.rotZ += (target.rotZ - cur.rotZ) * rigK;
          cur.stageOpacity += (target.stageOpacity - cur.stageOpacity) * rigK;
          cur.haloX += (target.haloX - cur.haloX) * rigK;
          cur.haloY += (target.haloY - cur.haloY) * rigK;
          cur.haloScale += (target.haloScale - cur.haloScale) * rigK;
          cur.haloOpacity += (target.haloOpacity - cur.haloOpacity) * rigK;
          cur.flutterBoost += (target.flutterBoost - cur.flutterBoost) * rigK;
          cur.spin += (targetSpinRef.current - cur.spin) * spinK;
          cur.px += (tpx - cur.px) * ptrK;
          cur.py += (tpy - cur.py) * ptrK;

          renderSynced();

          if (reducedRef.current) {
            const delta =
              Math.abs(targetScrollRef.current - smoothScrollRef.current) +
              Math.abs(target.camZ - cur.camZ) +
              Math.abs(target.modelX - cur.modelX) +
              Math.abs(targetWingOp - wingOpacityRef.current);
            if (delta < 0.001) {
              setEngineAwake(false);
              rafId = null;
              return;
            }
          }

          setEngineAwake(isActivelyInteracting);
          rafId = window.requestAnimationFrame(tick);
        };

        const onResize = () => {
          if (disposed) return;
          const nextDpr = Math.min(window.devicePixelRatio || 1, 1.75);
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(nextDpr);
          renderer.setSize(window.innerWidth, window.innerHeight);
          dustUniforms.uPixelRatio.value = nextDpr;
          renderSynced();
        };

        window.addEventListener("resize", onResize, { passive: true });
        wakeRef.current = () => {
          if (disposed) return;
          if (rafId === null) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          }
        };
        renderSynced();
        rafId = window.requestAnimationFrame(tick);

        cleanupThree = () => {
          window.removeEventListener("resize", onResize);
          if (rafId !== null) window.cancelAnimationFrame(rafId);
          coreGeo.dispose();
          coreMat.dispose();
          upperWingGeo.dispose();
          lowerWingGeo.dispose();
          wingMat.dispose();
          dustGeo.dispose();
          filamentMat1.dispose();
          filamentMat2.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        if (!disposed) setWebglFailed(true);
      }
    };

    init();

    return () => {
      disposed = true;
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (cleanupThree) cleanupThree();
    };
  }, [setEngineAwake, setModelReady]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {/* Ethereal Radial Studio Glow */}
      <div
        ref={glowRef}
        className="absolute left-1/2 top-1/2 -ml-[300px] -mt-[300px] h-[600px] w-[600px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(226,238,255,0.18) 0%, rgba(230,222,200,0.09) 42%, rgba(6,6,8,0) 72%)",
        }}
      />

      {/* Signature Luminous Pure-White Halo Ring synced frame-for-frame with 3D Fairy */}
      <div
        ref={haloRef}
        className="halo-ring absolute left-1/2 top-1/2 -ml-[170px] -mt-[170px] h-[340px] w-[340px] sm:-ml-[220px] sm:-mt-[220px] sm:h-[440px] sm:w-[440px] lg:-ml-[250px] lg:-mt-[250px] lg:h-[500px] lg:w-[500px] will-change-transform"
      />

      {/* Real-Time Procedural 3D Luminous Fairy WebGL Canvas (0 KB external model!) */}
      <div
        ref={canvasWrapRef}
        className="absolute inset-0 transition-opacity duration-300"
      />

      {/* Graceful pure-CSS glowing fairy orb fallback if WebGL is disabled */}
      {webglFailed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="h-44 w-44 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #ffffff 0%, rgba(210,232,255,0.65) 38%, rgba(6,6,8,0) 74%)",
            }}
          />
        </div>
      )}

      {/* Bottom obsidian vignette for crisp foreground editorial typography */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            "linear-gradient(to top, #060608 12%, rgba(6,6,8,0.72) 56%, rgba(6,6,8,0) 100%)",
        }}
      />

      {/* Live Minimal 3D Camera Telemetry HUD Pill */}
      {showTelemetry && (
        <div className="fixed bottom-6 left-8 z-20 hidden items-center gap-2 rounded-md border border-[#2c2e36] bg-[#101115] px-3 py-1.5 text-[11px] font-medium text-zinc-300 xl:flex">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#b8c29a]"
          />
          <span ref={hudTextRef}>
            LUMEN 3D • ZOOM 100% • YAW 8° • SCROLL 0%
          </span>
        </div>
      )}
    </div>
  );
}
