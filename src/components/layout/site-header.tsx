"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Cpu,
  Eye,
  Feather,
  Menu,
  Orbit,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useCharacterStage } from "@/components/stage/character-context";
import { buildWhatsAppUrl } from "@/lib/content";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/blog", label: "Blog" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const {
    reducedMotion,
    setReducedMotion,
    showTelemetry,
    setShowTelemetry,
    showWings,
    setShowWings,
    engineAwake,
    triggerManualSpin,
  } = useCharacterStage();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#060608]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 md:px-14">
        {/* Brand mark */}
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-3 rounded-lg pr-1"
        >
          <span className="flex h-9 w-10 items-center justify-center rounded-lg border border-[#343742] bg-[#121318] transition-colors group-hover:border-zinc-400">
            <img
              src="/character/logo-mark.webp"
              alt="Asha Sadhana Teknologi"
              width={24}
              height={16}
              className="h-4 w-6 object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-semibold tracking-[0.12em] text-zinc-100">
              ASHA SADHANA
            </span>
            <span className="text-[11px] font-normal tracking-[0.08em] text-zinc-400">
              Teknologi
            </span>
          </span>
        </Link>

        {/* Primary desktop navigation (exact 6 requested routes) */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-2 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-[44px] items-center rounded-md px-3 text-[13px] font-medium transition-colors",
                  isActive
                    ? "text-white"
                    : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-[#b8c29a]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: 3D Spin test + Accessible Menu & 3D Controls Drawer */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerManualSpin}
            title="Putar objek cahaya 3D"
            className="hidden min-h-[44px] items-center gap-2 rounded-lg border border-[#525666] bg-[#101115] px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-300 hover:bg-[#1a1c23] hover:text-white md:inline-flex"
          >
            <Orbit className="h-3.5 w-3.5 text-[#b8c29a]" aria-hidden="true" />
            <span>Putar 3D</span>
          </button>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Buka menu navigasi dan pengaturan 3D"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#525666] bg-[#101115] px-3.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-zinc-300 hover:bg-[#1a1c23] hover:text-white"
              >
                <Menu className="h-4 w-4 lg:hidden" aria-hidden="true" />
                <SlidersHorizontal
                  className="hidden h-4 w-4 lg:block"
                  aria-hidden="true"
                />
                <span className="lg:hidden">Menu</span>
                <span className="hidden lg:inline">Kontrol</span>
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex items-center gap-2.5 pr-12">
                <img
                  src="/character/logo-mark.webp"
                  alt=""
                  width={24}
                  height={16}
                  className="h-4 w-6 object-contain"
                />
                <div>
                  <SheetTitle>Asha Sadhana Teknologi</SheetTitle>
                  <SheetDescription>
                    Navigasi halaman dan pengaturan visual 3D
                  </SheetDescription>
                </div>
              </div>

              <Separator className="my-5" />

              <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[#1a1d24] text-white"
                            : "text-zinc-300 hover:bg-[#15171d] hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="text-xs font-semibold text-[#b8c29a]">
                            Aktif
                          </span>
                        )}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>

              <Separator className="my-5" />

              {/* Real-time 3D visual & accessibility controls */}
              <div className="space-y-3.5 rounded-xl border border-[#2c2e36] bg-[#12141a] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-100">
                    Pengaturan Visual 3D
                  </span>
                  <span className="rounded-md border border-[#343742] bg-[#1a1c23] px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                    {reducedMotion
                      ? "Dijeda"
                      : engineAwake
                        ? "Aktif"
                        : "Siaga"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  Objek cahaya 3D dirender memakai shader GLSL tanpa file model
                  eksternal dan otomatis berhenti sementara saat tab tidak aktif.
                </p>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="flex items-center gap-2 text-xs text-zinc-200">
                    <Cpu className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    Mode Hemat Gerak
                  </span>
                  <button
                    type="button"
                    aria-pressed={reducedMotion}
                    onClick={() => setReducedMotion(!reducedMotion)}
                    className={cn(
                      "min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors",
                      reducedMotion
                        ? "border-[#b8c29a] bg-[#1c2017] text-[#dce4c5]"
                        : "border-[#525666] bg-[#16181e] text-zinc-200 hover:border-zinc-300"
                    )}
                  >
                    {reducedMotion ? "Aktif" : "Nonaktif"}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs text-zinc-200">
                    <Feather
                      className="h-3.5 w-3.5 text-zinc-400"
                      aria-hidden="true"
                    />
                    Bentuk Cahaya 3D
                  </span>
                  <button
                    type="button"
                    aria-pressed={showWings}
                    onClick={() => setShowWings(!showWings)}
                    className={cn(
                      "min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors",
                      showWings
                        ? "border-[#b8c29a] bg-[#1c2017] text-[#dce4c5]"
                        : "border-[#525666] bg-[#16181e] text-zinc-200 hover:border-zinc-300"
                    )}
                  >
                    {showWings ? "Peri Sayap" : "Bola Cahaya"}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs text-zinc-200">
                    <Eye className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    Info Kamera 3D
                  </span>
                  <button
                    type="button"
                    aria-pressed={showTelemetry}
                    onClick={() => setShowTelemetry(!showTelemetry)}
                    className={cn(
                      "min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors",
                      showTelemetry
                        ? "border-[#b8c29a] bg-[#1c2017] text-[#dce4c5]"
                        : "border-[#525666] bg-[#16181e] text-zinc-200 hover:border-zinc-300"
                    )}
                  >
                    {showTelemetry ? "Tampil" : "Sembunyi"}
                  </button>
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Button asChild className="w-full">
                  <a
                    href={buildWhatsAppUrl(
                      "Halo Asha Sadhana Teknologi, saya ingin konsultasi pembuatan website UMKM."
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Chat WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
