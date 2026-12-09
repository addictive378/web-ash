"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCharacterStage } from "@/components/stage/character-context";
import type { PortfolioProject } from "@/lib/content";
import { cn } from "@/lib/utils";

interface PortfolioCardProps {
  project: PortfolioProject;
  className?: string;
}

export function PortfolioCard({ project, className }: PortfolioCardProps) {
  const { setCameraOverride } = useCharacterStage();

  const handleFocusOrEnter = () => {
    setCameraOverride(project.cameraPreset);
  };

  return (
    <Card
      onMouseEnter={handleFocusOrEnter}
      onMouseLeave={() => setCameraOverride(null)}
      className={cn(
        "group flex flex-col overflow-hidden border-[#2c2e36] bg-[#101115] hover:border-[#6b6e79]",
        className
      )}
    >
      {/* Structured visual header using restrained neutral palette */}
      <div
        className={cn(
          "relative flex min-h-[156px] flex-col justify-between border-b border-white/[0.08] bg-gradient-to-b p-5",
          project.surfaceTone
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="outline">{project.category}</Badge>
          <span className="text-xs font-medium text-zinc-400">
            {project.statusLabel}
          </span>
        </div>

        <div className="pt-4">
          <span className="text-xs font-medium text-[#b8c29a]">
            {project.sector}
          </span>
          <p className="font-editorial mt-1 text-xl leading-snug text-white">
            {project.highlightFeature}
          </p>
        </div>
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#343742] bg-[#15171d] px-2.5 py-1 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
            <span className="text-xs font-medium text-zinc-400">
              {project.architectureNote}
            </span>
            <Link
              href={`/kontak?layanan=${project.serviceId}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-md px-2 text-xs font-semibold text-zinc-100 transition-colors hover:text-[#b8c29a]"
            >
              <span>Diskusikan</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
