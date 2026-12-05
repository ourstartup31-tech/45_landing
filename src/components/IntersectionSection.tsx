"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INTERSECTION_TRACKS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function IntersectionSection() {
  const { prefersReducedMotion, openContactDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTrack = INTERSECTION_TRACKS[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-intersection-reveal]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-intersection-vector]",
        { strokeDashoffset: 900 },
        {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="intersection"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-creative)] text-[var(--color-charcoal)] py-24 lg:py-32 border-t border-[var(--color-charcoal)]/15"
    >
      {/* Converging 45° Dual-Vector Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-intersection-vectors"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          data-intersection-vector
          x1="0"
          y1="140"
          x2="860"
          y2="430"
          stroke="#17181B"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="900"
          strokeDashoffset="0"
        />
        <line
          data-intersection-vector
          x1="0"
          y1="640"
          x2="860"
          y2="430"
          stroke="#48576D"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="900"
          strokeDashoffset="0"
        />
        <line
          data-intersection-vector
          x1="860"
          y1="430"
          x2="1440"
          y2="210"
          stroke="#B69553"
          strokeWidth="1.6"
          strokeDasharray="900"
          strokeDashoffset="0"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div
          data-intersection-reveal
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-charcoal)]/80">
                THE 45° INTERSECTION
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
              WHERE STORY
              <br />
              MEETS SYSTEM<span className="text-[var(--color-ivory)]">.</span>
            </h2>
          </div>

          <p className="max-w-md border-l border-[var(--color-charcoal)]/25 pl-5 text-sm sm:text-base leading-relaxed text-[var(--color-charcoal)]/85">
            Creative media and custom software become exponentially stronger when directed along one shared trajectory.
          </p>
        </div>

        {/* Interactive Convergence Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Selector Track */}
          <div data-intersection-reveal className="lg:col-span-5 flex flex-col gap-3">
            {INTERSECTION_TRACKS.map((track, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative w-full text-left p-6 border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${isSelected
                    ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-[var(--color-ivory)] shadow-xl"
                    : "border-[var(--color-charcoal)]/25 bg-[var(--color-ivory)]/55 text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)]/80"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] tracking-[0.22em] uppercase ${isSelected
                        ? "text-[var(--color-gold)]"
                        : "text-[var(--color-charcoal)]/60"
                        }`}
                    >
                      COMBINATION {track.index}
                    </span>
                    <span
                      className={`h-2 w-2 rotate-45 transition-colors ${isSelected
                        ? "bg-[var(--color-gold)]"
                        : "border border-[var(--color-charcoal)]/40"
                        }`}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-base sm:text-lg font-bold uppercase tracking-[-0.01em]">
                    {track.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Right Active Architectural Convergence Plate */}
          <div data-intersection-reveal className="lg:col-span-7">
            <div
              style={{
                clipPath: "polygon(0 0, 95% 0, 100% 9%, 100% 100%, 0 100%)",
              }}
              className="relative h-full bg-[var(--color-ink)] text-[var(--color-ivory)] border border-[var(--color-charcoal)]/30 p-7 sm:p-10 lg:p-12 flex flex-col justify-between shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/15 pb-4">
                      <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-gold)]">
                        UNIFIED BUILD {activeTrack.index} {"//"} 45° CONVERGENCE
                      </span>
                      <CrosshairMarker variant="light" size={14} />
                    </div>

                    <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em]">
                      {activeTrack.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80">
                      {activeTrack.summary}
                    </p>
                  </div>

                  {/* Dual Discipline Convergence Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[var(--color-ivory)]/15 py-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-creative)] mb-3">
                        01 / CREATIVE MEDIA LAYER
                      </p>
                      <ul className="space-y-2 text-sm text-[var(--color-ivory)]/85">
                        {activeTrack.creativeOutputs.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className="h-1 w-3 bg-[var(--color-creative)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-technology-light)] mb-3">
                        02 / TECHNOLOGY LAYER
                      </p>
                      <ul className="space-y-2 text-sm text-[var(--color-ivory)]/85">
                        {activeTrack.techOutputs.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className="h-1 w-3 bg-[var(--color-technology-light)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/45">
                    TRAJECTORY OUTCOME
                  </span>
                  <span className="text-sm font-medium text-[var(--color-gold)]">
                    {activeTrack.outcome}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openContactDrawer("Creative × Technology")}
                  className="cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] px-5 py-3 font-sans text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
                >
                  <span>Scope This Build</span>
                  <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
