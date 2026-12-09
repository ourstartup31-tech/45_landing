"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { DOMAINS } from "@/data/siteData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

const DOCTRINE_PILLARS = [
  {
    number: "01",
    title: "THE 45° PRINCIPLE",
    summary: "Studied decisions + deliberate execution + maximum potential.",
    detail:
      "Every creative direction, technical architecture, and business workflow is studied before a mark is made—delivering work recognized by clarity of thought rather than recycled templates.",
  },
  {
    number: "02",
    title: "PURPOSE OVER SURFACE",
    summary: "Beauty is a means, not the ultimate objective.",
    detail:
      "Story, visual language, composition, editing rhythm, sound, typography, and software architecture all serve communication people can understand, feel, and remember.",
  },
  {
    number: "03",
    title: "HUMAN-LED TECHNOLOGY",
    summary: "Human > Process > Technology.",
    detail:
      "We stay technology-forward without becoming dependent on any single passing tool—leveraging modern software and AI to expand human creativity, taste, and precision.",
  },
  {
    number: "04",
    title: "PARTNERSHIP STANDARD",
    summary: "The scope adapts to a client; the standard cannot.",
    detail:
      "Every collaboration is treated as a shared investment built on transparency, quality over commodity output, and long-term impact across creative media and software.",
  },
];

const IMPACT_FLOW = ["Attention", "Understanding", "Emotion", "Memory"];

function AboutDetailContent() {
  const { openContactDrawer } = useSite();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0E1014] text-[var(--color-ivory)]">
      <main>
        <section
          style={{
            backgroundColor: "#111317",
            backgroundImage:
              "radial-gradient(ellipse 62% 50% at 82% 14%, rgba(182, 149, 83, 0.14), transparent 62%), radial-gradient(ellipse 52% 58% at 14% 88%, rgba(72, 87, 109, 0.2), transparent 64%), linear-gradient(155deg, #111317 0%, #171A21 52%, #0E1014 100%)",
          }}
          className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24"
        >
          <svg
            className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-3/4 opacity-75"
            viewBox="0 0 1100 760"
            preserveAspectRatio="xMaxYMin slice"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="420"
              y1="760"
              x2="1080"
              y2="0"
              stroke="rgba(182, 149, 83, 0.2)"
              strokeWidth="1.1"
            />
            <circle
              cx="860"
              cy="280"
              r="240"
              stroke="rgba(243, 229, 213, 0.05)"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-5">
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to About 45°</span>
              </Link>

              <CrosshairMarker variant="gold" label="45° Studio Dossier" />
            </div>

            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold-bright)] font-medium mb-4">
                The 45° Doctrine
              </p>

              <h1 className="font-display text-2xl sm:text-[2.45rem] font-bold uppercase tracking-[-0.025em] leading-[0.98] text-[var(--color-ivory)]">
                CREATIVE THINKING<span className="text-[var(--color-gold)]">.</span>
                <br />
                ENGINEERED PRECISION<span className="text-[var(--color-gold)]">.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--color-ivory)]/82">
                45° blends visual storytelling, design, and custom software engineering under one roof. Rather than treating brand film and digital systems as separate vendors, we study every angle together—turning ambitious ideas into communication and technology built to last.
              </p>
            </div>

            <div className="mt-9 border border-[var(--color-ivory)]/14 bg-[#161920]/80 backdrop-blur-sm px-5 sm:px-7 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55">
                How every piece works
              </span>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {IMPACT_FLOW.map((step, index) => (
                  <React.Fragment key={step}>
                    <span className="font-sans text-xs sm:text-sm font-medium text-[var(--color-ivory)]">
                      {step}
                    </span>
                    {index < IMPACT_FLOW.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <div className="mb-6 flex items-center justify-between border-b border-[var(--color-ivory)]/12 pb-3">
                <h2 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
                  STUDIO PRINCIPLES
                </h2>
                <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)]">
                  Core DNA
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {DOCTRINE_PILLARS.map((pillar) => (
                  <article
                    key={pillar.number}
                    className="border border-[var(--color-ivory)]/12 bg-[#161920]/75 backdrop-blur-sm p-6 sm:p-7 transition-colors hover:border-[var(--color-gold)]/45"
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--color-gold-bright)]">
                        {pillar.number}
                      </span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-gold)]" />
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-semibold uppercase tracking-[-0.01em] text-[var(--color-ivory)]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[var(--color-gold-bright)]">
                      {pillar.summary}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory)]/75">
                      {pillar.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <div className="mb-6 flex items-center justify-between border-b border-[var(--color-ivory)]/12 pb-3">
                <h2 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
                  CAPABILITY ARCHITECTURE
                </h2>
                <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55">
                  Two Unified Practices
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {DOMAINS.map((domain) => {
                  const isCreative = domain.id === "creative";
                  return (
                    <div
                      key={domain.id}
                      className="border border-[var(--color-ivory)]/14 bg-[#161920]/75 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/12 pb-4">
                          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)]">
                            <span
                              className="h-2 w-2"
                              style={{ backgroundColor: domain.accentColor }}
                            />
                            {domain.index} / {isCreative ? "Creative Media" : "Technology Solutions"}
                          </span>

                          <Link
                            href={`/domains/${domain.slug}`}
                            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)] transition-colors"
                          >
                            <span>View Domain</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <ul className="mt-5 space-y-2.5 text-sm text-[var(--color-ivory)]/82">
                          {domain.services.map((s) => (
                            <li key={s} className="flex items-start gap-2.5">
                              <Check className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-[var(--color-gold)]" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[var(--color-ivory)]/15 pt-8">
              <p className="max-w-lg text-sm leading-relaxed text-[var(--color-ivory)]/70">
                &ldquo;A creative risk is worthwhile when it is studied, justified, and capable of taking the work further.&rdquo;
              </p>

              <button
                type="button"
                onClick={() => openContactDrawer("Creative × Technology")}
                className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] text-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[var(--color-ivory)] transition-colors cursor-pointer flex-shrink-0"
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
