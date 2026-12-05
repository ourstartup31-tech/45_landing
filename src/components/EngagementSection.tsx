"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ENGAGEMENT_MODELS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function EngagementSection() {
  const { prefersReducedMotion, openContactDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-engage-row]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="engage"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-ivory)] py-24 lg:py-32 border-t border-[var(--color-ivory)]/12"
    >
      {/* Minimal Horizontal Ledger Lines */}
      <div
        className="pointer-events-none absolute inset-0 bg-ledger-rules"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="gold" size={14} />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-ivory)]/75">
                HOW WE WORK TOGETHER
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
              ENGAGEMENT
              <br />
              MODELS<span className="text-[var(--color-gold)]">.</span>
            </h2>
          </div>

          <p className="max-w-sm border-l border-[var(--color-gold)]/60 pl-5 text-sm leading-relaxed text-[var(--color-ivory)]/78">
            Structured around real scope, timeline clarity, and direct senior collaboration—never bloated agency layers.
          </p>
        </div>

        {/* Architectural Ledger Rows */}
        <div className="border-t border-[var(--color-ivory)]/18">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.index}
              data-engage-row
              className="group relative border-b border-[var(--color-ivory)]/18 py-8 sm:py-10 transition-colors duration-300 hover:bg-[var(--color-charcoal)]/65 px-2 sm:px-6"
            >
              {/* Left Active Hover Bar */}
              <span
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center">
                {/* Index & Title */}
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--color-gold)]">
                    {model.index} / MODEL
                  </span>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
                    {model.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-ivory)]/60">
                    {model.subtitle}
                  </p>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80">
                    {model.description}
                  </p>
                </div>

                {/* Scope Highlights + Action */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-5">
                  <ul className="space-y-1.5 font-mono text-[11px] tracking-[0.06em] text-[var(--color-ivory)]/82">
                    {model.scopeHighlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-[var(--color-gold)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => openContactDrawer(model.topicValue)}
                    className="group/btn cta-arrow-trigger inline-flex flex-shrink-0 items-center gap-2 border border-[var(--color-gold)] bg-transparent text-[var(--color-ivory)] px-5 py-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] cursor-pointer"
                  >
                    <span>Select Model</span>
                    <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5 text-[var(--color-gold)] transition-colors group-hover/btn:text-[var(--color-charcoal)]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
