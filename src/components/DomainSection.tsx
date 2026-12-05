"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DOMAINS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function DomainSection() {
  const { prefersReducedMotion, openDomainDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-domain-header]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-domain-panel='creative']",
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-domain-grid]",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-domain-panel='technology']",
        { x: 32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-domain-grid]",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Subtle background image scrub parallax
      gsap.utils.toArray<HTMLElement>("[data-domain-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="domains"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-ivory)] py-24 lg:py-32 border-t border-[var(--color-ivory)]/12"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-domains-pattern"
        aria-hidden="true"
      />
      {/* Subtle 45° Architectural Split Beam Behind Panels */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="820"
          y1="0"
          x2="620"
          y2="900"
          stroke="#B69553"
          strokeWidth="1"
          strokeDasharray="5 7"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div
          data-domain-header
          className="mb-14 lg:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="gold" size={14} />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-ivory)]/75">
                OUR DOMAINS
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
              TWO DIRECTIONS<span className="text-[var(--color-gold)]">.</span>
              <br />
              ONE PHILOSOPHY<span className="text-[var(--color-gold)]">.</span>
            </h2>
          </div>

          <div className="max-w-sm border-l border-[var(--color-ivory)]/20 pl-5">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-gold)] mb-1.5">
              DUAL-DISCIPLINE ARCHITECTURE
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-paper)]/85">
              Visual storytelling and custom engineering operating along a single trajectory—never in silos.
            </p>
          </div>
        </div>

        {/* Side-by-Side Diagonal Visual Panels */}
        <div
          data-domain-grid
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 items-stretch"
        >
          {DOMAINS.map((domain, idx) => {
            const isCreative = domain.id === "creative";
            return (
              <article
                key={domain.id}
                data-domain-panel={domain.id}
                onClick={() => openDomainDrawer(domain.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openDomainDrawer(domain.id);
                  }
                }}
                className={`group relative min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] overflow-hidden cursor-pointer transition-transform duration-500 ease-out hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${isCreative
                  ? "domain-clip-creative bg-[var(--color-creative)] lg:-mr-[3.5%] z-10"
                  : "domain-clip-technology bg-[var(--color-technology)] lg:-ml-[3.5%] z-10"
                  }`}
              >
                {/* Background Image with Parallax & Hover Zoom */}
                <div
                  data-domain-parallax
                  className="absolute -inset-6 overflow-hidden"
                >
                  <Image
                    src={domain.image}
                    alt={domain.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${isCreative
                      ? "photo-treatment-creative"
                      : "photo-treatment-tech"
                      }`}
                  />
                </div>

                {/* Editorial Color Treatment Layer */}
                <div
                  className={`absolute inset-0 mix-blend-color transition-opacity duration-500 ${isCreative
                    ? "bg-[var(--color-creative)]/45 group-hover:opacity-75"
                    : "bg-[var(--color-technology)]/55 group-hover:opacity-75"
                    }`}
                />

                {/* Strong Editorial Readability Scrim */}
                <div
                  className={`absolute inset-0 ${isCreative
                    ? "bg-gradient-to-t from-[var(--color-charcoal)]/92 via-[var(--color-charcoal)]/45 to-[var(--color-charcoal)]/15"
                    : "bg-gradient-to-t from-[var(--color-ink)]/94 via-[var(--color-ink)]/48 to-[var(--color-technology)]/20"
                    }`}
                />

                {/* Mathematically Matched Diagonal Gold Edge Accent */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full hidden lg:block opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1={isCreative ? "99.8" : "9.2"}
                    y1="0"
                    x2={isCreative ? "90.8" : "0.2"}
                    y2="100"
                    stroke="#B69553"
                    strokeWidth="0.35"
                  />
                </svg>

                {/* Content Layer */}
                <div
                  className={`relative z-20 flex h-full flex-col justify-between p-8 sm:p-11 lg:p-14 ${isCreative ? "lg:pr-20" : "lg:pl-20"
                    }`}
                >
                  {/* Top Index Badge */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2.5 border border-[var(--color-ivory)]/25 bg-[var(--color-charcoal)]/55 backdrop-blur-sm px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-ivory)]">
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: domain.accentColor }}
                      />
                      {domain.index} / {domain.label}
                    </span>

                    <CrosshairMarker variant="light" size={14} />
                  </div>

                  {/* Bottom Copy & Animated CTA */}
                  <div className="mt-auto pt-16 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <div className="mb-3 flex items-center gap-2.5">
                      <span className="h-[1px] w-4 bg-[var(--color-gold)] transition-all duration-500 group-hover:w-10" />
                      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)]">
                        {isCreative
                          ? "FILMS • POST-PRODUCTION • MOTION VFX"
                          : "WEB SYSTEMS • CUSTOM APPS • SOFTWARE"}
                      </p>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase leading-[1.06] tracking-[-0.02em] text-[var(--color-ivory)]">
                      {domain.headline}
                    </h3>

                    <p className="mt-3.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--color-ivory)]/82 transition-all duration-500 group-hover:text-[var(--color-ivory)]">
                      {domain.description}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-3 border-b border-[var(--color-gold)] pb-1.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                      <span>{domain.cta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-[var(--color-gold)]" />
                    </div>
                  </div>
                </div>

                {/* Mobile/Small Screen Fallback Clip Path Override via CSS helper */}
                <span className="sr-only">
                  Open {domain.label} capabilities ({idx + 1})
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
