import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80dvh] max-w-[1440px] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
        Halaman tidak ditemukan
      </p>
      <h1 className="font-editorial text-section-fluid mt-3 text-white">
        Halaman tidak tersedia.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
        Tautan yang Anda buka tidak tersedia atau telah dipindahkan. Silakan
        kembali ke Beranda untuk melanjutkan.
      </p>
      <Button asChild className="mt-6" size="lg">
        <Link href="/">Kembali ke Beranda</Link>
      </Button>
    </main>
  );
}
