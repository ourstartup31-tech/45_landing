"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DOMAINS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";
import { handleTiltLeave, handleTiltMove } from "@/lib/tilt3d";

export function DomainSection() {
  const { prefersReducedMotion } = useSite();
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
      className="relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-ivory)] py-16 sm:py-20 lg:py-28 border-t border-[var(--color-ivory)]/12"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-domains-pattern"
        aria-hidden="true"
      />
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
        <div
          data-domain-header
          className="mb-14 lg:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="gold" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-ivory)]/75">
                Our Domains
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
              TWO DIRECTIONS
              <br />
              ONE PHILOSOPHY
            </h2>
          </div>

          <div className="max-w-sm border-l border-[var(--color-ivory)]/20 pl-5">
            <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold)] mb-1.5">
              Dual-Discipline Architecture
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-paper)]/85">
              Visual storytelling and custom engineering operating in two distinct directions, united by one shared philosophy.
            </p>
          </div>
        </div>

        <div
          data-domain-grid
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 items-stretch"
        >
          {DOMAINS.map((domain) => {
            const isCreative = domain.id === "creative";
            return (
              <Link
                key={domain.id}
                href={`/domains/${domain.slug}`}
                data-domain-panel={domain.id}
                onMouseMove={(e) => handleTiltMove(e, !prefersReducedMotion, 2)}
                onMouseLeave={handleTiltLeave}
                className={`card-3d group relative block min-h-[400px] sm:min-h-[500px] lg:min-h-[620px] rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${isCreative
                  ? "domain-clip-creative bg-[var(--color-creative)] lg:-mr-[3.5%] z-10"
                  : "domain-clip-technology bg-[var(--color-technology)] lg:-ml-[3.5%] z-10"
                  }`}
              >
                <div
                  data-domain-parallax
                  className="absolute -inset-6 overflow-hidden"
                >
                  <Image
                    src={
                      isCreative
                        ? "/images/domain-creative-light.jpg"
                        : "/images/domain-tech-light.jpg"
                    }
                    alt={domain.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover object-[center_36%] brightness-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#121419]/50 via-[#121419]/18 to-transparent"
                />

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

                <div
                  className={`relative z-20 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14 ${isCreative ? "lg:pr-20" : "lg:pl-20"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-ivory)]/20 bg-[#14161A]/65 backdrop-blur-md px-3.5 py-1.5 font-mono text-xs tracking-[0.08em] text-[var(--color-ivory)]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: domain.accentColor }}
                      />
                      {domain.index} / {isCreative ? "Creative Media" : "Technology Solutions"}
                    </span>

                    <span className="inline-flex items-center justify-center rounded-full border border-[var(--color-ivory)]/20 bg-[#14161A]/55 backdrop-blur-md p-2">
                      <CrosshairMarker variant="light" size={14} />
                    </span>
                  </div>

                  <div className="mt-auto pt-32 sm:pt-44">
                    <div className="rounded-xl border border-[var(--color-ivory)]/16 bg-[#121419]/82 backdrop-blur-md p-4 sm:p-5 shadow-[0_18px_44px_rgba(0,0,0,0.34)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="h-[1px] w-3.5 bg-[var(--color-gold-bright)] transition-all duration-500 group-hover:w-8" />
                        <p className="font-mono text-[11px] tracking-[0.07em] text-[var(--color-gold-bright)]">
                          {isCreative
                            ? "Films · Post-Production · Motion VFX"
                            : "Web Systems · Custom Apps · Software"}
                        </p>
                      </div>

                      <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold uppercase leading-[1.12] tracking-[-0.015em] text-[var(--color-ivory)]">
                        {domain.headline}
                      </h3>

                      <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-[var(--color-ivory)]/88">
                        {domain.description}
                      </p>

                      <div className="mt-4 inline-flex items-center gap-2.5 rounded-lg bg-[var(--color-gold)] px-4 sm:px-5 py-2 sm:py-2.5 font-sans text-[11px] font-semibold tracking-[0.11em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 group-hover:bg-[var(--color-ivory)]">
                        <span>{domain.cta}</span>
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[var(--color-charcoal)] text-[var(--color-gold)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
