"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BLOG_POSTS } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
    return ["Semua", ...unique];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "Semua") return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="mx-auto min-h-[90dvh] max-w-[1440px] px-4 pb-16 pt-24 sm:px-6 md:px-14 lg:pt-28 animate-page-enter">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
            Blog &amp; Panduan
          </p>
          <h1 className="font-editorial text-section-fluid text-white">
            Catatan praktis seputar website bisnis dan UMKM.
          </h1>
          <p className="text-sm leading-relaxed text-zinc-300">
            Bacaan ringkas mengenai kecepatan akses ponsel, tampilan minimalis,
            dasar SEO lokal, dan integrasi WhatsApp untuk pemilik usaha.
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter kategori artikel"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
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

      {/* Articles Grid or Honest Empty State */}
      {filteredPosts.length === 0 ? (
        <Card
          disableTilt
          className="mt-10 border-[#2c2e36] bg-[#101115] p-8 text-center"
        >
          <p className="text-base font-semibold text-white">
            Belum ada artikel untuk kategori {selectedCategory}.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelectedCategory("Semua")}
            >
              Tampilkan Semua Artikel
            </Button>
          </div>
        </Card>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <Card
              key={post.slug}
              className="group flex flex-col justify-between border-[#2c2e36] bg-[#101115] p-6 hover:border-[#6b6e79] sm:p-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <div className="flex items-center gap-3 text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <Link href={`/blog/${post.slug}`} className="block rounded-md">
                  <h2 className="font-editorial text-xl leading-snug text-zinc-100 transition-colors group-hover:text-white sm:text-2xl">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-sm leading-relaxed text-zinc-300">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.sections.length} bagian
                </span>
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/blog/${post.slug}`}>Baca Artikel</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
