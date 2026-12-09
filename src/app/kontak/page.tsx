"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCharacterStage } from "@/components/stage/character-context";
import { LumenWispIcon } from "@/components/stage/lumen-wisp-icon";
import {
  CONTACT_INFO,
  SERVICES,
  buildWhatsAppUrl,
} from "@/lib/content";
import { cn } from "@/lib/utils";

function KontakContent() {
  const searchParams = useSearchParams();
  const requestedServiceId = searchParams.get("layanan");
  const validInitialService = SERVICES.some((s) => s.id === requestedServiceId)
    ? requestedServiceId!
    : SERVICES[0].id;

  const [senderName, setSenderName] = useState("");
  const [contactReply, setContactReply] = useState("");
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    validInitialService,
  ]);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const { setCameraOverride } = useCharacterStage();

  const selectedServiceTitles = useMemo(
    () =>
      selectedServiceIds
        .map((id) => SERVICES.find((s) => s.id === id)?.title)
        .filter((t): t is string => Boolean(t)),
    [selectedServiceIds]
  );

  const briefSummary = useMemo(() => {
    return [
      "Halo Asha Sadhana Teknologi, saya ingin berkonsultasi mengenai layanan berikut:",
      `- Nama / Bisnis: ${senderName.trim() || "(Belum diisi)"}`,
      contactReply.trim() ? `- Kontak balik: ${contactReply.trim()}` : "",
      `- Layanan dipilih: ${
        selectedServiceTitles.length > 0
          ? selectedServiceTitles.join(", ")
          : "(Belum dipilih)"
      }`,
      notes.trim() ? `- Gambaran kebutuhan: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [senderName, contactReply, selectedServiceTitles, notes]);

  const toggleService = (id: string) => {
    setFormError(null);
    const srv = SERVICES.find((s) => s.id === id);
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      if (!exists && srv) {
        setCameraOverride({
          yaw: srv.cameraPreset.yaw * 0.6,
          pitch: srv.cameraPreset.pitch,
          zoom: srv.cameraPreset.zoom,
        });
      }
      return next;
    });
  };

  const handleCopyBrief = async () => {
    setFormError(null);
    try {
      await navigator.clipboard.writeText(briefSummary);
      setStatusMessage("Ringkasan pesan berhasil disalin ke papan klip.");
    } catch {
      setFormError(
        "Browser tidak mengizinkan salin otomatis. Gunakan tombol Kirim via WhatsApp."
      );
    }
  };

  const handleSubmitBrief = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim()) {
      setFormError("Mohon isi nama Anda atau nama bisnis terlebih dahulu.");
      setStatusMessage(null);
      return;
    }
    if (selectedServiceIds.length === 0) {
      setFormError("Mohon pilih minimal satu layanan yang ingin didiskusikan.");
      setStatusMessage(null);
      return;
    }
    setFormError(null);
    setStatusMessage(
      "Ringkasan siap dikirim. Membuka WhatsApp dengan layanan pilihan Anda."
    );
    window.open(buildWhatsAppUrl(briefSummary), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="mx-auto flex max-w-[1440px] items-center px-4 pb-16 pt-24 sm:px-6 md:px-14 lg:min-h-[92dvh] lg:pt-28 animate-page-enter">
      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column keeps stage clear for Luminous 3D Stage + Direct Contact Card */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-5 lg:min-h-[600px]">
          <Card className="space-y-4 border-[#2c2e36] bg-[#101115] p-5 sm:p-6">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#2c2e36] bg-[#0a0b0e]">
                <LumenWispIcon mood="focus" className="h-full w-full p-1" />
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
                  Informasi Kontak
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  Biaya proyek tidak dipatok kaku. Ceritakan kebutuhan Anda agar
                  kami dapat memberi estimasi yang sesuai.
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2.5 text-[13px] text-zinc-200">
              <a
                href={buildWhatsAppUrl(
                  "Halo Asha Sadhana Teknologi, saya ingin berkonsultasi mengenai layanan Anda."
                )}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[40px] items-center gap-2.5 rounded-md transition-colors hover:text-[#b8c29a]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#b8c29a]"
                  aria-hidden="true"
                />
                <span>WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex min-h-[40px] items-center gap-2.5 rounded-md transition-colors hover:text-[#b8c29a]"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-zinc-400"
                  aria-hidden="true"
                />
                <span>Email: {CONTACT_INFO.email}</span>
              </a>
              <div className="flex items-center gap-2.5 py-1 text-zinc-300">
                <Clock
                  className="h-4 w-4 shrink-0 text-zinc-400"
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2.5 py-1 text-zinc-300">
                <MapPin
                  className="h-4 w-4 shrink-0 text-zinc-400"
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right column: Service consultation & direct contact form */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <Card className="border-[#2c2e36] bg-[#101115] p-5 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b8c29a]">
                Kontak &amp; Konsultasi Layanan
              </p>
              <h1 className="font-editorial text-section-fluid text-white">
                Hubungi kami untuk membahas proyek Anda.
              </h1>
              <p className="text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
                Pilih satu atau lebih layanan di bawah ini lalu kirimkan
                gambaran singkat kebutuhan Anda agar tim kami bisa merespons
                dengan rekomendasi teknis dan estimasi yang tepat.
              </p>
            </div>

            <form
              onSubmit={handleSubmitBrief}
              noValidate
              className="mt-6 space-y-5"
            >
              {/* Row 1: Name + Optional reply contact */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Nama Anda atau nama bisnis{" "}
                    <span className="text-[#b8c29a]">*</span>
                  </label>
                  <Input
                    id="sender-name"
                    required
                    aria-invalid={formError ? "true" : "false"}
                    placeholder="Masukkan nama Anda atau usaha"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-reply"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Email atau WhatsApp (opsional)
                  </label>
                  <Input
                    id="contact-reply"
                    placeholder="email@domain.com atau 08xx..."
                    value={contactReply}
                    onChange={(e) => setContactReply(e.target.value)}
                  />
                </div>
              </div>

              {/* All 11 Services Multi-Select Chips */}
              <fieldset className="space-y-2.5">
                <legend className="text-xs font-semibold text-zinc-200">
                  Layanan yang ingin didiskusikan{" "}
                  <span className="text-[#b8c29a]">*</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((srv) => {
                    const selected = selectedServiceIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleService(srv.id)}
                        className={cn(
                          "inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                          selected
                            ? "border-[#b8c29a] bg-[#171b13] text-white"
                            : "border-[#525666] bg-[#0a0b0e] text-zinc-200 hover:border-zinc-300 hover:bg-[#1a1c23]"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                            selected
                              ? "border-[#b8c29a] bg-[#b8c29a] text-zinc-950"
                              : "border-zinc-500"
                          )}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                        <span>{srv.title}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Project Notes */}
              <div className="space-y-1.5">
                <label
                  htmlFor="project-notes"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Gambaran singkat kebutuhan (opsional)
                </label>
                <textarea
                  id="project-notes"
                  rows={3}
                  placeholder="Ceritakan singkat fitur utama, target waktu, atau sistem yang ingin dihubungkan..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#6b6e79] bg-[#0a0b0e] px-3.5 py-2.5 text-sm text-foreground placeholder:text-zinc-400 transition-colors hover:border-zinc-400 focus-visible:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                />
              </div>

              <Separator />

              {/* Validation Error or Status Feedback */}
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-400/60 bg-red-950/50 px-4 py-3 text-xs text-red-100"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                    aria-hidden="true"
                  />
                  <span>{formError}</span>
                </div>
              )}

              {statusMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-[#b8c29a]/60 bg-[#171a14] px-4 py-3 text-xs text-zinc-100"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b8c29a]"
                    aria-hidden="true"
                  />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Live Message Summary Preview */}
              <div className="rounded-xl border border-[#2c2e36] bg-[#0a0b0e] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#b8c29a]">
                    Ringkasan pesan ({selectedServiceTitles.length} layanan)
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Biaya dibahas saat konsultasi
                  </span>
                </div>
                <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-zinc-300">
                  {briefSummary}
                </pre>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="lg" className="flex-1">
                  <span>Kirim via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCopyBrief}
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin Pesan</span>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/layanan">Detail Layanan</Link>
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function KontakPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-[70dvh] max-w-[1440px] items-center justify-center px-6 pt-28 text-sm text-zinc-300">
          Memuat halaman kontak...
        </main>
      }
    >
      <KontakContent />
    </Suspense>
  );
}
