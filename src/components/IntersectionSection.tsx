"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import {
  INTERSECTION_TRACKS,
  type IntersectionTrack,
} from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

function IntersectionTrackLayers({
  track,
  onDiscuss,
  compact = false,
}: {
  track: IntersectionTrack;
  onDiscuss: () => void;
  compact?: boolean;
}) {
  return (
    <>
      {!compact && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-ivory)]/12 pb-4">
            <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)]">
              Unified Approach · {track.index}
            </span>
            <span className="font-mono text-xs text-[var(--color-ivory)]/55">
              Story × System
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
            {track.title}
          </h3>
        </div>
      )}

      <p
        className={`${compact ? "" : "mt-3"} text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/82`}
      >
        {track.summary}
      </p>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="border border-[var(--color-ivory)]/12 bg-white/[0.03] p-4 sm:p-5">
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--color-creative)] mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-creative)]" />
            <span>Creative Media</span>
          </p>
          <ul className="space-y-2 text-sm text-[var(--color-ivory)]/85">
            {track.creativeOutputs.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-[var(--color-gold)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[var(--color-ivory)]/12 bg-white/[0.03] p-4 sm:p-5">
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#8FA3BF] mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-technology-light)]" />
            <span>Technology Solutions</span>
          </p>
          <ul className="space-y-2 text-sm text-[var(--color-ivory)]/85">
            {track.techOutputs.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-[#8FA3BF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--color-ivory)]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="block font-mono text-xs tracking-[0.04em] text-[var(--color-ivory)]/55">
            Expected outcome
          </span>
          <span className="mt-0.5 block text-sm font-medium text-[var(--color-gold-bright)]">
            {track.outcome}
          </span>
        </div>

        <button
          type="button"
          onClick={onDiscuss}
          className="btn-trapezium cta-arrow-trigger w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer flex-shrink-0"
        >
          <span>Discuss This Project</span>
          <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
        </button>
      </div>
    </>
  );
}

export function IntersectionSection() {
  const { prefersReducedMotion, openContactDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const desktopIndex = activeIndex ?? 0;
  const activeTrack = INTERSECTION_TRACKS[desktopIndex];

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
      className="relative overflow-hidden bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] border-t border-[var(--color-charcoal)]/12 py-16 sm:py-20 lg:py-28"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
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
          strokeOpacity="0.12"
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
          strokeOpacity="0.2"
          strokeWidth="1.1"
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
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="900"
          strokeDashoffset="0"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          data-intersection-reveal
          className="mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/80">
                The 45° Intersection
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
              WHERE STORY
              <br />
              MEETS SYSTEM<span className="text-[var(--color-gold)]">.</span>
            </h2>
          </div>

          <p className="max-w-md border-l-2 border-[var(--color-gold)]/70 pl-5 text-sm sm:text-base leading-relaxed text-[var(--color-charcoal)]/85">
            Creative media and custom software become exponentially stronger when directed along one shared trajectory.
          </p>
        </div>

        <div
          data-intersection-reveal
          className="border border-[var(--color-charcoal)]/15 bg-white/50 shadow-[0_24px_64px_rgba(23,24,27,0.08)] overflow-hidden"
        >
          <div className="lg:hidden divide-y divide-[var(--color-charcoal)]/14">
            {INTERSECTION_TRACKS.map((track, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div key={track.id} className="bg-[var(--color-paper)]/45">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(isOpen ? null : idx)}
                    className={`w-full text-left px-5 py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[var(--color-charcoal)] text-[var(--color-ivory)]"
                        : "text-[var(--color-charcoal)]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-xs tracking-[0.06em] ${
                          isOpen
                            ? "text-[var(--color-gold-bright)]"
                            : "text-[var(--color-charcoal)]/60"
                        }`}
                      >
                        Combination {track.index}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold uppercase tracking-[-0.01em] leading-snug">
                        {track.title}
                      </h3>
                    </div>

                    <span
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] rotate-45"
                          : "border-[var(--color-charcoal)]/25 text-[var(--color-charcoal)]"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          style={{
                            backgroundColor: "#14171D",
                            backgroundImage:
                              "radial-gradient(ellipse 65% 55% at 88% 12%, rgba(182, 149, 83, 0.14), transparent 62%), linear-gradient(155deg, #14171D 0%, #191E26 55%, #111419 100%)",
                          }}
                          className="text-[var(--color-ivory)] px-5 pb-6 pt-5 border-t border-[var(--color-ivory)]/10"
                        >
                          <IntersectionTrackLayers
                            track={track}
                            onDiscuss={() => openContactDrawer("Creative × Technology")}
                            compact
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:grid lg:grid-cols-12 items-stretch">
            <div
              role="tablist"
              aria-label="Combined studio offerings"
              className="lg:col-span-5 flex flex-col border-r border-[var(--color-charcoal)]/14 bg-[var(--color-paper)]/55 divide-y divide-[var(--color-charcoal)]/12"
            >
              {INTERSECTION_TRACKS.map((track, idx) => {
                const isSelected = idx === desktopIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex-1 text-left p-7 flex flex-col justify-between transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
                      isSelected
                        ? "bg-[var(--color-charcoal)] text-[var(--color-ivory)]"
                        : "text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)]/75"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeIntersectionAccent"
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3.5px] bg-[var(--color-gold)]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs tracking-[0.06em] ${
                          isSelected
                            ? "text-[var(--color-gold-bright)]"
                            : "text-[var(--color-charcoal)]/60"
                        }`}
                      >
                        Combination {track.index}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isSelected
                            ? "text-[var(--color-gold)] translate-x-0.5"
                            : "text-[var(--color-charcoal)]/35 group-hover:translate-x-0.5"
                        }`}
                      />
                    </div>

                    <div className="mt-3">
                      <h3 className="font-display text-[17px] font-semibold uppercase tracking-[-0.01em] leading-snug">
                        {track.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isSelected
                            ? "text-[var(--color-ivory)]/70"
                            : "text-[var(--color-charcoal)]/65"
                        }`}
                      >
                        {track.outcome}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "#14171D",
                backgroundImage:
                  "radial-gradient(ellipse 65% 55% at 88% 12%, rgba(182, 149, 83, 0.14), transparent 62%), linear-gradient(155deg, #14171D 0%, #191E26 55%, #111419 100%)",
              }}
              className="lg:col-span-7 relative text-[var(--color-ivory)] p-10 xl:p-11 flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col h-full justify-between"
                >
                  <IntersectionTrackLayers
                    track={activeTrack}
                    onDiscuss={() => openContactDrawer("Creative × Technology")}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
