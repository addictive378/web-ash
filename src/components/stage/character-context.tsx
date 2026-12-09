"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export interface CameraOverride {
  /** Additional Y rotation in degrees */
  yaw?: number;
  /** Additional X tilt in degrees */
  pitch?: number;
  /** Zoom multiplier (1.0 = default, >1 = closer macro zoom) */
  zoom?: number;
  /** Optional Halo X offset override (vw) */
  haloX?: number;
  /** Optional Halo Y offset override (vh) */
  haloY?: number;
}

interface CharacterStageContextValue {
  pathname: string;
  scrollSection: number;
  setScrollSection: (idx: number) => void;
  scrollProgress: number;
  setScrollProgress: (val: number) => void;
  cameraOverride: CameraOverride | null;
  setCameraOverride: (override: CameraOverride | null) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  showTelemetry: boolean;
  setShowTelemetry: (v: boolean) => void;
  showWings: boolean;
  setShowWings: (v: boolean) => void;
  engineAwake: boolean;
  setEngineAwake: (v: boolean) => void;
  modelReady: boolean;
  setModelReady: (v: boolean) => void;
  spinNonce: number;
  triggerManualSpin: () => void;
}

const CharacterStageContext = createContext<CharacterStageContextValue | null>(
  null
);

export function CharacterStageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const [scrollSection, setScrollSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cameraOverride, setCameraOverride] = useState<CameraOverride | null>(
    null
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showTelemetry, setShowTelemetry] = useState(true);
  const [showWings, setShowWings] = useState(true);
  const [engineAwake, setEngineAwake] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [spinNonce, setSpinNonce] = useState(0);

  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const triggerManualSpin = useCallback(() => {
    if (reducedMotion) return;
    setSpinNonce((n) => n + 1);
  }, [reducedMotion]);

  // Trigger full smooth 360-degree 3D orbit turn whenever the user switches pages
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setCameraOverride(null);
      if (pathname === "/") {
        setScrollSection(0);
        setScrollProgress(0);
      }
      if (!reducedMotion) {
        setSpinNonce((n) => n + 1);
      }
    }
  }, [pathname, reducedMotion]);

  const value = useMemo<CharacterStageContextValue>(
    () => ({
      pathname,
      scrollSection,
      setScrollSection,
      scrollProgress,
      setScrollProgress,
      cameraOverride,
      setCameraOverride,
      reducedMotion,
      setReducedMotion,
      showTelemetry,
      setShowTelemetry,
      showWings,
      setShowWings,
      engineAwake,
      setEngineAwake,
      modelReady,
      setModelReady,
      spinNonce,
      triggerManualSpin,
    }),
    [
      pathname,
      scrollSection,
      scrollProgress,
      cameraOverride,
      reducedMotion,
      showTelemetry,
      showWings,
      engineAwake,
      modelReady,
      spinNonce,
      triggerManualSpin,
    ]
  );

  return (
    <CharacterStageContext.Provider value={value}>
      {children}
    </CharacterStageContext.Provider>
  );
}

export function useCharacterStage() {
  const ctx = useContext(CharacterStageContext);
  if (!ctx) {
    throw new Error(
      "useCharacterStage must be used inside CharacterStageProvider"
    );
  }
  return ctx;
}
