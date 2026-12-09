import React from "react";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/blog", label: "Blog" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-8 sm:px-6 md:px-14">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.1] pt-6 text-xs text-zinc-400 md:flex-row">
        <div className="flex items-center gap-3">
          <img
            src="/character/logo-mark.webp"
            alt="Asha Sadhana Teknologi"
            width={20}
            height={14}
            className="h-3.5 w-5 object-contain opacity-90"
          />
          <span>© 2026 Asha Sadhana Teknologi</span>
        </div>

        <nav
          aria-label="Navigasi Footer"
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-md px-2.5 text-xs text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
