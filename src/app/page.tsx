"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCharacterStage } from "@/components/stage/character-context";
import { LumenWispIcon } from "@/components/stage/lumen-wisp-icon";
import { PortfolioMarquee } from "@/components/portfolio/portfolio-marquee";
import {
  SERVICES,
  WORKFLOW_PHASES,
  buildWhatsAppUrl,
} from "@/lib/content";

export default function HomePage() {
  const {
    setScrollSection,
    setScrollProgress,
    setCameraOverride,
  } = useCharacterStage();

  const heroRef = useRef<HTMLElement | null>(null);
  const layananRef = useRef<HTMLElement | null>(null);
  const alurRef = useRef<HTMLElement | null>(null);
  const portofolioRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sections = [
      { el: heroRef.current, idx: 0 },
      { el: layananRef.current, idx: 1 },
      { el: alurRef.current, idx: 2 },
      { el: portofolioRef.current, idx: 3 },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const found = sections.find((s) => s.el === entry.target);
            if (found) {
              bestRatio = entry.intersectionRatio;
              bestIdx = found.idx;
            }
          }
        }
        if (bestIdx !== null) {
          setScrollSection(bestIdx);
          setCameraOverride(null);
        }
      },
      { threshold: [0.25, 0.45, 0.65] }
    );

    sections.forEach((s) => {
      if (s.el) observer.observe(s.el);
    });

    let ticking = false;
    const syncScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const midY = window.innerHeight * 0.45;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el;
        if (el && el.getBoundingClientRect().top <= midY) {
          setScrollSection(sections[i].idx);
          break;
        }
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        syncScroll();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncScroll, { passive: true });
    syncScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncScroll);
    };
  }, [setScrollSection, setScrollProgress, setCameraOverride]);

  return (
    <main className="relative">
      {/* SECTION 1 — HERO: Asymmetric lower split around the Luminous 3D Fairy centerpiece */}
      <section
        id="hero"
        ref={heroRef}
        className="relative mx-auto flex min-h-[82dvh] max-w-[1440px] flex-col justify-between px-4 pb-12 pt-24 sm:px-6 md:px-14 lg:min-h-[100dvh] lg:pb-14 lg:pt-28"
      >
        <div className="mt-auto grid grid-cols-1 items-end gap-6 pt-[28vh] sm:pt-[34vh] lg:grid-cols-12 lg:gap-10 lg:pt-[40vh]">
          {/* Lower-left geometric display headline */}
          <div className="rounded-xl bg-[#060608]/88 p-4 lg:col-span-7 lg:bg-transparent lg:p-0">
            <h1 className="font-editorial text-hero-fluid text-white">
              Pengembangan Web,
              <br />
              Sistem &amp; <span className="text-[#b8c29a]">Otomasi AI</span>
            </h1>
          </div>

          {/* Lower-right scrim block ensuring WCAG AA readability over the 3D canvas */}
          <div className="flex flex-col gap-5 rounded-xl border border-white/[0.08] bg-[#0a0b0e]/92 p-5 sm:p-6 lg:col-span-5">
            <p className="text-[13px] leading-relaxed text-zinc-200 sm:text-sm">
              Asha Sadhana Teknologi membangun website UMKM, company profile,
              toko online, SaaS &amp; ERP custom, aplikasi mobile, desain web,
              hingga integrasi AI Agent dan otomasi kerja sesuai kebutuhan
              nyata usaha Anda.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/kontak">Diskusikan Proyek Anda</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/layanan">Lihat Semua Layanan</Link>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.08] pt-3 text-xs text-zinc-300">
              <span>Ruang lingkup &amp; biaya fleksibel via konsultasi</span>
            </div>
          </div>
        </div>

        {/* Scroll cue to services section */}
        <a
          href="#layanan"
          className="mx-auto mt-8 hidden min-h-[44px] items-center gap-2 rounded-md px-3 text-xs font-medium text-zinc-300 transition-colors hover:text-white lg:inline-flex"
        >
          <span>Gulir ke daftar layanan</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </section>

      {/* SECTION 2 — 11 SERVICES DIRECTORY: Direct click-to-contact routing */}
      <section
        id="layanan"
        ref={layananRef}
        className="relative mx-auto flex max-w-[1440px] items-center px-4 py-16 sm:px-6 md:px-14 lg:min-h-[92dvh] lg:py-28"
      >
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
                Layanan Tersedia
              </p>
              <h2 className="font-editorial text-section-fluid text-white">
                Pilih layanan, lalu diskusikan langsung lewat kontak.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
                Biaya dan jadwal setiap layanan disesuaikan dengan ruang lingkup
                fitur yang dibutuhkan. Klik salah satu layanan di bawah ini
                untuk langsung menuju halaman Kontak dengan pilihan tersebut.
              </p>
            </div>

            {/* Compact 2-column technical directory for all 11 services */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SERVICES.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/kontak?layanan=${srv.id}`}
                  onMouseEnter={() => setCameraOverride(srv.cameraPreset)}
                  onFocus={() => setCameraOverride(srv.cameraPreset)}
                  onMouseLeave={() => setCameraOverride(null)}
                  onBlur={() => setCameraOverride(null)}
                  className="group flex min-h-[74px] flex-col justify-between rounded-lg border border-[#2c2e36] bg-[#101115] px-4 py-3.5 transition-colors hover:border-[#b8c29a] hover:bg-[#15171d]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-[15px] font-semibold text-zinc-100 group-hover:text-white">
                      {srv.title}
                    </h3>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors group-hover:text-[#b8c29a]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                    <span>{srv.category}</span>
                    <span className="text-[#b8c29a]">Hubungi kami</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <Link href="/layanan">Pelajari Detail Setiap Layanan</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/kontak">Tanya Langsung via Kontak</Link>
              </Button>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block" />
        </div>
      </section>

      {/* SECTION 3 — ALUR KERJA: 4-stage structural timeline */}
      <section
        id="alur-kerja"
        ref={alurRef}
        className="relative mx-auto flex max-w-[1440px] items-center px-4 py-16 sm:px-6 md:px-14 lg:min-h-[92dvh] lg:py-28"
      >
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7 xl:col-span-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
                Proses Pengerjaan
              </p>
              <h2 className="font-editorial text-section-fluid text-white">
                Alur terarah dari diskusi awal sampai sistem berjalan.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
                Karena setiap proyek memiliki kerumitan berbeda, kami menyusun
                estimasi dan rencana pengerjaan secara transparan setelah
                memahami kebutuhan Anda di tahap diskusi awal.
              </p>
            </div>

            <ol className="space-y-6 border-l border-[#3a3e4a] pl-6">
              {WORKFLOW_PHASES.map((phase) => (
                <li key={phase.id} className="relative space-y-1.5">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#b8c29a] bg-[#060608]"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-xs font-semibold text-[#b8c29a]">
                      {phase.duration}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {phase.phaseLabel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-base font-semibold text-white">
                    {phase.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
                    {phase.description}
                  </p>
                  <p className="text-xs font-medium text-zinc-400">
                    Hasil: {phase.deliverable}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="hidden lg:col-span-5 lg:block xl:col-span-6" />
        </div>
      </section>

      {/* SECTION 4 — PORTOFOLIO MARQUEE + KONSULTASI */}
      <section
        id="portofolio"
        ref={portofolioRef}
        className="relative mx-auto max-w-[1440px] px-4 pb-14 pt-16 sm:px-6 md:px-14 lg:pt-28"
      >
        <div className="flex flex-col justify-between gap-5 rounded-xl bg-[#060608]/88 p-5 sm:p-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
              Contoh Konsep Portofolio
            </p>
            <h2 className="font-editorial text-section-fluid text-white">
              Ragam solusi yang dapat kami bangun untuk bisnis Anda.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-200">
              Kartu bergerak perlahan secara otomatis dan langsung berhenti saat
              kursor diarahkan ke atasnya agar Anda leluasa meninjau setiap
              konsep.
            </p>
          </div>

          <Button asChild variant="outline" size="lg" className="shrink-0">
            <Link href="/portofolio">Buka Halaman Portofolio</Link>
          </Button>
        </div>

        <div className="mt-8">
          <PortfolioMarquee />
        </div>

        {/* Clean matte consultation band */}
        <Card className="mt-14 border-[#2c2e36] bg-[#101115] p-6 sm:p-9">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="flex items-center gap-4 md:col-span-3 md:justify-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#2c2e36] bg-[#0a0b0e] md:h-28 md:w-28">
                <LumenWispIcon mood="curious" className="h-16 w-16 md:h-24 md:w-24" />
              </div>
              <div className="md:hidden">
                <p className="text-xs font-semibold text-[#b8c29a]">
                  Konsultasi Awal Gratis
                </p>
                <p className="text-xs text-zinc-400">
                  Diskusi ruang lingkup &amp; estimasi
                </p>
              </div>
            </div>

            <div className="space-y-3 md:col-span-9">
              <h3 className="font-editorial text-2xl leading-tight text-white sm:text-3xl">
                Siap mendiskusikan kebutuhan website, aplikasi, atau otomasi AI Anda?
              </h3>
              <p className="max-w-2xl text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
                Ceritakan tujuan dan fitur yang Anda butuhkan. Tim Asha Sadhana
                Teknologi akan membantu memetakan arsitektur teknis serta
                penawaran yang sesuai dengan ruang lingkup proyek.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="lg">
                  <a
                    href={buildWhatsAppUrl(
                      "Halo Asha Sadhana Teknologi, saya ingin berkonsultasi mengenai kebutuhan proyek digital kami."
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Chat via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/kontak">Buka Halaman Kontak</Link>
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
