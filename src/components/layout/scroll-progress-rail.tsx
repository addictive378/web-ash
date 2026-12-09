"use client";

import React from "react";
import { useCharacterStage } from "@/components/stage/character-context";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "hero", label: "Beranda" },
  { id: "layanan", label: "Layanan" },
  { id: "alur-kerja", label: "Alur Kerja" },
  { id: "portofolio", label: "Portofolio" },
];

export function ScrollProgressRail() {
  const { pathname, scrollSection } = useCharacterStage();

  if (pathname !== "/") return null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Navigasi Bagian Halaman"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-3 lg:flex"
    >
      {SECTIONS.map((sec, idx) => {
        const active = scrollSection === idx;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            aria-current={active ? "location" : undefined}
            className="group flex min-h-[32px] items-center gap-2.5 rounded-md px-1 py-1"
          >
            <span
              aria-hidden="true"
              className={cn(
                "block h-[2px] rounded-full transition-all duration-300",
                active
                  ? "w-7 bg-[#b8c29a]"
                  : "w-2.5 bg-zinc-600 group-hover:w-4 group-hover:bg-zinc-300"
              )}
            />
            <span
              className={cn(
                "text-xs font-medium transition-opacity duration-200",
                active
                  ? "opacity-100 text-zinc-100"
                  : "opacity-0 text-zinc-400 group-hover:opacity-100 group-focus-visible:opacity-100"
              )}
            >
              {sec.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
