"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DOMAINS } from "@/data/siteData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

function AboutDetailContent() {
  const { openContactDrawer } = useSite();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <main>
        <section className="relative overflow-hidden bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] pt-12 pb-20 lg:pt-16 lg:pb-24">
          <div
            className="pointer-events-none absolute inset-0 architectural-grid"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-10">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-charcoal)]/15 pb-5">
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to About 45°</span>
              </Link>

              <CrosshairMarker variant="gold" label="45° STUDIO DOSSIER" />
            </div>

            <h1 className="font-display text-2xl sm:text-[2.35rem] font-bold uppercase tracking-[-0.025em] leading-[0.98]">
              CREATIVE THINKING<span className="text-[var(--color-gold)]">.</span>
              <br />
              ENGINEERED PRECISION<span className="text-[var(--color-gold)]">.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--color-ink)]/85">
              45° combines creative thinking, visual storytelling and software engineering to transform ambitious ideas into measurable outcomes. Rather than treating brand film and digital systems as separate vendors, we architect both disciplines from one shared trajectory.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[var(--color-charcoal)]/15 pt-8">
              {DOMAINS.map((domain) => (
                <div
                  key={domain.id}
                  className="border border-[var(--color-charcoal)]/15 bg-[var(--color-paper)]/45 p-6"
                >
                  <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold)] font-medium">
                    {domain.index} / {domain.id === "creative" ? "Creative Media" : "Technology Solutions"}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--color-ink)]/85">
                    {domain.services.map((s) => (
                      <li key={s} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 bg-[var(--color-charcoal)]/50" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[var(--color-charcoal)]/15 pt-8">
              <p className="font-mono text-xs text-[var(--color-charcoal)]/65">
                &ldquo;We study every angle, find the right trajectory and take ideas further.&rdquo;
              </p>
              <button
                type="button"
                onClick={() => openContactDrawer("Creative × Technology")}
                className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <InteractiveModals />
    </div>
  );
}

export function AboutDetailPage() {
  return (
    <AnimationProvider>
      <AboutDetailContent />
    </AnimationProvider>
  );
}
