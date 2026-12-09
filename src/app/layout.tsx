import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/archivo";
import "@fontsource-variable/inter";
import "./globals.css";

import { CharacterStageProvider } from "@/components/stage/character-context";
import { Persistent3DStage } from "@/components/stage/persistent-3d-stage";
import { ArchitecturalGrid } from "@/components/layout/architectural-grid";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgressRail } from "@/components/layout/scroll-progress-rail";

export const metadata: Metadata = {
  title: "Asha Sadhana Teknologi | Web, SaaS & ERP, Mobile App, Desain & AI",
  description:
    "Layanan pengembangan SaaS & ERP custom, website UMKM, company profile, toko online, website custom, prototyping, desain web, AI integration, setup AI agent, mobile app, dan automation.",
};

export const viewport: Viewport = {
  themeColor: "#060608",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#060608] text-zinc-50 antialiased selection:bg-white selection:text-zinc-950">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
        >
          Lewati ke konten utama
        </a>
        <CharacterStageProvider>
          <ArchitecturalGrid />
          <Persistent3DStage />
          <SiteHeader />
          <ScrollProgressRail />
          <div id="konten-utama" className="relative z-20 flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
        </CharacterStageProvider>
      </body>
    </html>
  );
}
