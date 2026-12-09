"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Code2, Layers, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCharacterStage } from "@/components/stage/character-context";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/lib/content";
import { cn } from "@/lib/utils";

function LayananContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || SERVICES[0].id;
  const validInitial = SERVICES.some((s) => s.id === initialTab)
    ? initialTab
    : SERVICES[0].id;

  const [categoryFilter, setCategoryFilter] = useState<
    "Semua" | ServiceCategory
  >("Semua");
  const [selectedId, setSelectedId] = useState(validInitial);
  const { setCameraOverride } = useCharacterStage();

  const visibleServices = useMemo(() => {
    if (categoryFilter === "Semua") return SERVICES;
    return SERVICES.filter((s) => s.category === categoryFilter);
  }, [categoryFilter]);

  const currentService =
    SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  useEffect(() => {
    setCameraOverride({
      yaw: currentService.cameraPreset.yaw,
      pitch: currentService.cameraPreset.pitch,
      zoom: currentService.cameraPreset.zoom,
      haloX: -24,
      haloY: -7 + currentService.cameraPreset.pitch * 0.5,
    });
    return () => setCameraOverride(null);
  }, [currentService, setCameraOverride]);

  const handleSelectService = (id: string) => {
    setSelectedId(id);
  };

  return (
    <main className="mx-auto flex max-w-[1440px] items-center px-4 pb-16 pt-24 sm:px-6 md:px-14 lg:min-h-[92dvh] lg:pt-28 animate-page-enter">
      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: open 3D stage + compact service selector list */}
        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-2.5 rounded-xl bg-[#060608]/88 p-4 lg:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
              Katalog Layanan ({SERVICES.length})
            </p>
            <h1 className="font-editorial text-section-fluid text-white">
              Pilih layanan yang Anda butuhkan.
            </h1>
            <p className="text-[13px] leading-relaxed text-zinc-300">
              Belum ada harga paten yang membatasi ruang lingkup Anda. Pilih
              layanan untuk meninjau cakupan teknisnya, lalu hubungi kami lewat
              halaman Kontak.
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="group"
            aria-label="Filter kategori layanan"
            className="flex flex-wrap gap-2"
          >
            {(["Semua", ...SERVICE_CATEGORIES] as const).map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategoryFilter(cat);
                    const nextList =
                      cat === "Semua"
                        ? SERVICES
                        : SERVICES.filter((s) => s.category === cat);
                    if (
                      nextList.length > 0 &&
                      !nextList.some((s) => s.id === selectedId)
                    ) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={cn(
                    "min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "border-white bg-white text-zinc-950"
                      : "border-[#525666] bg-[#101115] text-zinc-200 hover:border-zinc-300 hover:bg-[#1a1c23]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Selectable list of services */}
          <div
            role="tablist"
            aria-label="Daftar layanan Asha Sadhana Teknologi"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
          >
            {visibleServices.map((srv) => {
              const active = srv.id === currentService.id;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectService(srv.id)}
                  className={cn(
                    "flex min-h-[46px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors",
                    active
                      ? "border-[#b8c29a] bg-[#161914] text-white"
                      : "border-[#2c2e36] bg-[#101115] text-zinc-300 hover:border-[#6b6e79] hover:text-white"
                  )}
                >
                  <span className="font-editorial text-sm font-semibold">
                    {srv.title}
                  </span>
                  <span className="shrink-0 text-[11px] text-zinc-400">
                    {srv.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Detailed inspection card for the chosen service */}
        <div className="lg:sticky lg:top-24 lg:col-span-7">
          <Card
            role="tabpanel"
            aria-label={currentService.title}
            className="border-[#2c2e36] bg-[#101115] p-6 sm:p-8"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="tactical">{currentService.category}</Badge>
                <span className="text-xs font-medium text-zinc-400">
                  Konsultasi via Kontak
                </span>
              </div>

              <h2 className="font-editorial text-2xl text-white sm:text-3xl">
                {currentService.title}
              </h2>

              <p className="text-[13px] leading-relaxed text-zinc-200 sm:text-sm">
                {currentService.description}
              </p>
            </div>

            {/* 3 Spec blocks */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-[#2c2e36] bg-[#0a0b0e] p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  Skema biaya
                </span>
                <p className="mt-1 text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  {currentService.pricingNote}
                </p>
              </div>
              <div className="rounded-lg border border-[#2c2e36] bg-[#0a0b0e] p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Teknologi utama
                </span>
                <p className="mt-1 text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  {currentService.stack}
                </p>
              </div>
              <div className="rounded-lg border border-[#2c2e36] bg-[#0a0b0e] p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                  <Layers
                    className="h-3.5 w-3.5 text-[#b8c29a]"
                    aria-hidden="true"
                  />
                  Karakter solusi
                </span>
                <p className="mt-1 text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  {currentService.architectureNote}
                </p>
              </div>
            </div>

            {/* Scope & deliverables */}
            <div className="mt-6 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400">
                Cakupan yang dapat dikerjakan
              </h3>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-zinc-200"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b8c29a]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-lg border border-[#2c2e36] bg-[#0a0b0e] p-4 text-xs leading-relaxed text-zinc-300">
              {currentService.characterNote}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={`/kontak?layanan=${currentService.id}`}>
                  Hubungi untuk {currentService.title}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/portofolio">Lihat Contoh Konsep</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function LayananPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-[70dvh] max-w-[1440px] items-center justify-center px-6 pt-28 text-sm text-zinc-300">
          Memuat daftar layanan...
        </main>
      }
    >
      <LayananContent />
    </Suspense>
  );
}
