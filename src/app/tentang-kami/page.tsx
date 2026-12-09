"use client";

import React from "react";
import Link from "next/link";
import { Check, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCharacterStage } from "@/components/stage/character-context";
import { ABOUT_PILLARS, ABOUT_VALUES } from "@/lib/content";

export default function TentangKamiPage() {
  const { setCameraOverride } = useCharacterStage();

  return (
    <main className="mx-auto flex max-w-[1440px] items-center px-4 pb-16 pt-24 sm:px-6 md:px-14 lg:min-h-[92dvh] lg:pt-28 animate-page-enter">
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column keeps stage open for Luminous 3D Fairy + studio vision note */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-5 lg:min-h-[580px]">
          <Card className="border-[#2c2e36] bg-[#101115] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#b8c29a]">
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Fokus Asha Sadhana Teknologi</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              Membantu pelaku UMKM dan bisnis lokal di Indonesia memiliki
              website yang cepat dibuka di ponsel, rapi saat dibaca, dan mudah
              dikelola tanpa kerumitan teknis.
            </p>
          </Card>
        </div>

        {/* Right column: Story, concrete pillars, and working principles */}
        <div className="order-1 space-y-6 lg:order-2 lg:col-span-7">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
              Tentang Kami
            </p>
            <h1 className="font-editorial text-section-fluid text-white">
              Solusi perangkat lunak, web, dan otomasi AI yang rapi serta terukur.
            </h1>
            <p className="max-w-2xl text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
              Asha Sadhana Teknologi membantu pelaku UMKM hingga tim bisnis
              membangun website, sistem SaaS &amp; ERP custom, aplikasi mobile,
              desain web dan prototyping, hingga integrasi AI Agent dan
              otomasi alur kerja. Setiap proyek dirancang berdasarkan kebutuhan
              nyata agar cepat digunakan dan mudah dipelihara.
            </p>
          </div>

          {/* 3 Concrete Studio Pillars (honest scope, zero invented metrics) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ABOUT_PILLARS.map((item) => (
              <Card
                key={item.label}
                className="border-[#2c2e36] bg-[#101115] p-4"
              >
                <span className="text-xs font-medium text-[#b8c29a]">
                  {item.label}
                </span>
                <p className="mt-1 text-base font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </Card>
            ))}
          </div>

          <Separator />

          {/* Working Principles */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400">
              Prinsip pengerjaan kami
            </h2>
            <div className="space-y-3">
              {ABOUT_VALUES.map((val) => (
                <Card
                  key={val.id}
                  onMouseEnter={() => setCameraOverride(val.cameraPreset)}
                  onMouseLeave={() => setCameraOverride(null)}
                  className="border-[#2c2e36] bg-[#101115] p-4 hover:border-[#6b6e79] sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b8c29a]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-white sm:text-base">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/kontak">Diskusikan Proyek Anda</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/portofolio">Lihat Contoh Portofolio</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
