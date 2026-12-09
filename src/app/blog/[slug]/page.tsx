import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BLOG_POSTS } from "@/lib/content";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-[90dvh] max-w-[780px] px-4 pb-16 pt-24 sm:px-6 md:px-10 lg:pt-28 animate-page-enter">
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-3">
        <Link href="/blog">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Blog</span>
        </Link>
      </Button>

      <article className="space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="tactical">{post.category}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-editorial text-section-fluid text-white">
            {post.title}
          </h1>

          <p className="text-base leading-relaxed text-zinc-200">
            {post.excerpt}
          </p>
        </header>

        <Separator />

        {/* Article Sections */}
        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-editorial text-xl text-white sm:text-2xl">
                {sec.heading}
              </h2>
              <p className="text-sm leading-7 text-zinc-200 sm:text-[15px] sm:leading-8">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <Card className="mt-10 flex flex-col items-start justify-between gap-5 border-[#2c2e36] bg-[#101115] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <h3 className="font-editorial text-xl text-white sm:text-2xl">
              Perlu bantuan menerapkannya untuk website usaha Anda?
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              Tim Asha Sadhana Teknologi siap mendiskusikan struktur halaman dan
              estimasi pengerjaan yang sesuai.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link href="/kontak">Hubungi Kami</Link>
          </Button>
        </Card>
      </article>
    </main>
  );
}
