"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { LegalDocument } from "@/data/legalData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

interface LegalDocumentPageProps {
  document: LegalDocument;
  alternateLink: {
    href: string;
    label: string;
  };
}

function LegalDocumentContent({ document, alternateLink }: LegalDocumentPageProps) {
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
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to 45° Home</span>
              </Link>

              <CrosshairMarker variant="gold" label={document.markerLabel} />
            </div>

            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-gold)] font-semibold mb-4">
              {document.effectiveDate}
            </p>

            <h1 className="font-display text-2xl sm:text-[2.35rem] font-bold uppercase tracking-[-0.025em] leading-[0.98]">
              {document.titleLineOne}
              <br />
              {document.titleLineTwo}
              <span className="text-[var(--color-gold)]">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--color-ink)]/85">
              {document.subtitle}
            </p>

            <div className="mt-10 divide-y divide-[var(--color-charcoal)]/15 border-t border-[var(--color-charcoal)]/15">
              {document.sections.map((section) => (
                <article
                  key={section.number}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)] font-semibold block mb-1.5">
                      SECTION {section.number}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--color-charcoal)]">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="md:col-span-8 space-y-3 text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82">
                    {section.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[var(--color-charcoal)]/15 pt-8">
              <Link
                href={alternateLink.href}
                className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                {alternateLink.label} &rarr;
              </Link>

              <button
                type="button"
                onClick={() => openContactDrawer("Legal & Studio Inquiry")}
                className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
              >
                <span>Contact Studio</span>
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

export function LegalDocumentPage(props: LegalDocumentPageProps) {
  return (
    <AnimationProvider>
      <LegalDocumentContent {...props} />
    </AnimationProvider>
  );
}
