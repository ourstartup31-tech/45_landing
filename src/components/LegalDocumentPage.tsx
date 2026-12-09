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
}

function LegalDocumentContent({ document }: LegalDocumentPageProps) {
  const { openContactDrawer } = useSite();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0E1014] text-[var(--color-ivory)]">
      <main>
        <section
          style={{
            backgroundColor: "#111317",
            backgroundImage:
              "radial-gradient(ellipse 60% 52% at 82% 16%, rgba(182, 149, 83, 0.12), transparent 62%), radial-gradient(ellipse 52% 58% at 14% 88%, rgba(72, 87, 109, 0.18), transparent 64%), linear-gradient(155deg, #111317 0%, #171A21 52%, #0E1014 100%)",
          }}
          className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24"
        >
          <svg
            className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-2/3 opacity-70"
            viewBox="0 0 1000 720"
            preserveAspectRatio="xMaxYMin slice"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="360"
              y1="720"
              x2="980"
              y2="0"
              stroke="rgba(182, 149, 83, 0.16)"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-10">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-5">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to 45° Home</span>
              </Link>

              <CrosshairMarker variant="gold" label={document.markerLabel} />
            </div>

            <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold-bright)] font-medium mb-4">
              {document.effectiveDate}
            </p>

            <h1 className="font-display text-2xl sm:text-[2.35rem] font-bold uppercase tracking-[-0.025em] leading-[0.98] text-[var(--color-ivory)]">
              {document.titleLineOne}
              <br />
              {document.titleLineTwo}
              <span className="text-[var(--color-gold)]">.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--color-ivory)]/78">
              {document.subtitle}
            </p>

            <div className="mt-10 border border-[var(--color-ivory)]/12 bg-[#161920]/75 backdrop-blur-sm px-6 sm:px-9 divide-y divide-[var(--color-ivory)]/12">
              {document.sections.map((section) => (
                <article
                  key={section.number}
                  className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)] font-medium block mb-1.5">
                      Section {section.number}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--color-ivory)]">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="md:col-span-8 space-y-3 text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80">
                    {section.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => openContactDrawer("Legal & Studio Inquiry")}
                className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] text-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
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
