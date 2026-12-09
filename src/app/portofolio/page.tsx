"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/content";
import { cn } from "@/lib/utils";

const CATEGORIES: ("Semua" | PortfolioProject["category"])[] = [
  "Semua",
  "UMKM",
  "Company Profile",
  "Toko Online",
  "SaaS & AI",
];

export default function PortofolioPage() {
  const [activeCategory, setActiveCategory] = useState<
    "Semua" | PortfolioProject["category"]
  >("Semua");

  const filtered = useMemo(() => {
    if (activeCategory === "Semua") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="mx-auto min-h-[90dvh] max-w-[1440px] px-4 pb-16 pt-24 sm:px-6 md:px-14 lg:pt-28 animate-page-enter">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
            Portofolio &amp; Contoh Konsep
          </p>
          <h1 className="font-editorial text-section-fluid text-white">
            Contoh rancangan website untuk berbagai sektor usaha.
          </h1>
          <p className="text-sm leading-relaxed text-zinc-300">
            Rangkaian contoh konsep website UMKM, company profile, toko online,
            hingga landing page yang dapat disesuaikan dengan karakter produk
            dan kebutuhan bisnis Anda.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter kategori portofolio"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors",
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
      </div>

      {/* Portfolio Grid or Honest Empty State (R-27) */}
      {filtered.length === 0 ? (
        <Card
          disableTilt
          className="mt-10 border-[#2c2e36] bg-[#101115] p-8 text-center"
        >
          <p className="text-base font-semibold text-white">
            Belum ada contoh pada kategori {activeCategory}.
          </p>
          <p className="mt-1.5 text-sm text-zinc-300">
            Tampilkan seluruh kategori untuk melihat konsep yang tersedia.
          </p>
          <div className="mt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => setActiveCategory("Semua")}
            >
              Tampilkan Semua Kategori
            </Button>
          </div>
        </Card>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* Bottom Conversion Banner */}
      <Card className="mt-14 flex flex-col items-start justify-between gap-6 border-[#2c2e36] bg-[#101115] p-6 sm:flex-row sm:items-center sm:p-9">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
            Rancang sesuai usaha Anda
          </p>
          <h2 className="font-editorial text-2xl text-white sm:text-3xl">
            Ingin menyesuaikan salah satu konsep di atas untuk bisnis Anda?
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Sampaikan jenis produk dan kebutuhan fitur Anda untuk mendapatkan
            rekomendasi halaman serta estimasi pengerjaan.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href="/kontak">Mulai Konsultasi</Link>
        </Button>
      </Card>
    </main>
  );
}
