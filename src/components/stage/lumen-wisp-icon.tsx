"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Pure vector glowing fairy / lumen wisp emblem (0 KB raster, razor sharp at any DPI).
 */
export function LumenWispIcon({
  mood = "curious",
  className,
}: {
  mood?: "curious" | "alert" | "focus";
  className?: string;
}) {
  const accent =
    mood === "focus"
      ? "#6ee7b7"
      : mood === "alert"
        ? "#bae6fd"
        : "#f5e7c6";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full opacity-80 blur-md"
        style={{
          background: `radial-gradient(circle, ${accent}55 0%, rgba(255,255,255,0.12) 45%, transparent 72%)`,
        }}
      />
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="relative h-full w-full drop-shadow-[0_0_12px_rgba(220,238,255,0.65)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="lumenCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wingSilk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="60%" stopColor={accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {/* Subtle orbital ring */}
        <ellipse
          cx="40"
          cy="41"
          rx="27"
          ry="11"
          transform="rotate(-18 40 41)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        {/* Upper gossamer fairy wings */}
        <path
          d="M38 40 C30 24, 14 14, 9 23 C6 30, 14 40, 27 42 C33 43, 36 42, 38 40 Z"
          fill="url(#wingSilk)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="0.8"
        />
        <path
          d="M42 40 C50 24, 66 14, 71 23 C74 30, 66 40, 53 42 C47 43, 44 42, 42 40 Z"
          fill="url(#wingSilk)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="0.8"
        />
        {/* Lower delicate tail wings */}
        <path
          d="M38 43 C31 45, 22 50, 21 58 C21 63, 29 63, 34 55 C37 50, 38 46, 38 43 Z"
          fill="url(#wingSilk)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.7"
        />
        <path
          d="M42 43 C49 45, 58 50, 59 58 C59 63, 51 63, 46 55 C43 50, 42 46, 42 43 Z"
          fill="url(#wingSilk)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.7"
        />
        {/* Radiant glowing fairy core */}
        <circle cx="40" cy="41" r="13" fill="url(#lumenCore)" />
        <circle cx="40" cy="41" r="5.5" fill="#FFFFFF" />
        {/* Tiny stardust motes */}
        <circle cx="22" cy="18" r="1.4" fill="#FFFFFF" opacity="0.85" />
        <circle cx="60" cy="20" r="1.1" fill={accent} opacity="0.9" />
        <circle cx="57" cy="59" r="1.2" fill="#FFFFFF" opacity="0.7" />
      </svg>
    </div>
  );
}
