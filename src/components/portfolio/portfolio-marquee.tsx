"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/content";
import { PortfolioCard } from "./portfolio-card";

/**
 * Seamless infinite slow-scrolling portfolio card strip.
 * Moves gently on the GPU, pauses automatically on cursor hover or keyboard focus,
 * and provides an explicit Pause/Play button (WCAG 2.2.2 / R-39).
 */
export function PortfolioMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-400">
          Dekatkan kursor ke kartu untuk berhenti sejenak, atau gunakan tombol
          jeda.
        </p>
        <button
          type="button"
          aria-pressed={isPaused}
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#525666] bg-[#101115] px-3.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-zinc-300 hover:bg-[#1a1c23]"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#b8c29a]" aria-hidden="true" />
              <span>Lanjutkan gerak</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#b8c29a]" aria-hidden="true" />
              <span>Jeda galeri</span>
            </>
          )}
        </button>
      </div>

      <div
        data-paused={isPaused ? "true" : "false"}
        className="portfolio-marquee-wrapper relative -mx-4 overflow-hidden py-7 sm:-mx-6 md:-mx-14"
        aria-label="Galeri konsep portofolio bergerak"
      >
        {/* Left & Right obsidian edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[#060608] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[#060608] to-transparent sm:w-20"
        />

        {/* Seamless 2x duplicated track translated -50% continuously */}
        <div className="portfolio-marquee-track flex w-max">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1 ? true : undefined}
              className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6"
            >
              {PORTFOLIO_PROJECTS.map((project) => (
                <div
                  key={`${dupIndex}-${project.id}`}
                  className="w-[295px] shrink-0 sm:w-[355px]"
                >
                  <PortfolioCard project={project} className="h-full" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
