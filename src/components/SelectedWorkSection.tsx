"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite, type WorkFilter } from "./AnimationProvider";
import { handleTiltLeave, handleTiltMove } from "@/lib/tilt3d";

const FILTERS: Array<{ value: WorkFilter; label: string }> = [
  { value: "ALL", label: "All Work" },
  { value: "CREATIVE MEDIA", label: "Creative Media" },
  { value: "TECHNOLOGY SOLUTIONS", label: "Technology Solutions" },
];

export function SelectedWorkSection() {
  const {
    prefersReducedMotion,
    workFilter,
    setWorkFilter,
  } = useSite();

  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [railProgress, setRailProgress] = useState(0);

  const filteredProjects = useMemo(() => {
    if (workFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((p) => p.category === workFilter);
  }, [workFilter]);

  const updateRailProgress = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setRailProgress(max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 1);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-work-header]",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-work-card]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-work-rail]",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.72, 460);
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-paper)] paper-grain pt-20 pb-12 sm:pt-24 lg:pt-28 lg:pb-16 border-t border-[var(--color-charcoal)]/15"
    >
      <div
        className="pointer-events-none absolute inset-0 architectural-grid opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          data-work-header
          className="mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10"
        >
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/75">
                Selected Work
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
              IDEAS IN ACTION
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="no-scrollbar flex items-center gap-5 sm:gap-7 overflow-x-auto border-b border-[var(--color-charcoal)]/15 w-full lg:w-auto"
          >
            {FILTERS.map((filter) => {
              const active = workFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setWorkFilter(filter.value);
                    setRailProgress(0);
                    railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`relative pb-3 pt-1 inline-flex items-center whitespace-nowrap font-sans text-sm sm:text-[15px] transition-colors cursor-pointer ${
                    active
                      ? "font-semibold text-[var(--color-charcoal)]"
                      : "font-medium text-[var(--color-charcoal)]/85 hover:text-[var(--color-charcoal)]"
                  }`}
                >
                  <span>{filter.label}</span>
                  {active && (
                    <motion.span
                      layoutId="activeWorkFilterBar"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-[var(--color-gold)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between text-xs tracking-[0.04em] text-[var(--color-charcoal)]/60">
          <span className="font-mono">
            Showing {String(filteredProjects.length).padStart(2, "0")} illustrative concepts
          </span>
          <span className="hidden sm:inline font-mono">
            Select any card for details
          </span>
        </div>

        <div
          ref={railRef}
          data-work-rail
          tabIndex={0}
          aria-label="Selected work horizontal gallery"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollRail("next");
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollRail("prev");
            }
          }}
          onScroll={updateRailProgress}
          onMouseDown={(e) => {
            const rail = railRef.current;
            if (!rail) return;
            dragState.current = {
              active: true,
              startX: e.pageX - rail.offsetLeft,
              scrollLeft: rail.scrollLeft,
              moved: false,
            };
          }}
          onMouseMove={(e) => {
            const rail = railRef.current;
            if (!rail || !dragState.current.active) return;
            const x = e.pageX - rail.offsetLeft;
            const walk = x - dragState.current.startX;
            if (Math.abs(walk) > 6) {
              dragState.current.moved = true;
            }
            rail.scrollLeft = dragState.current.scrollLeft - walk;
          }}
          onMouseUp={() => {
            dragState.current.active = false;
          }}
          onMouseLeave={() => {
            dragState.current.active = false;
          }}
          className="no-scrollbar flex gap-4 sm:gap-6 lg:gap-8 overflow-x-auto pb-4 sm:pb-6 snap-x snap-mandatory scroll-smooth select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-gold)]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isCreative = project.category === "CREATIVE MEDIA";
              return (
                <motion.article
                  key={project.id}
                  data-work-card
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex-shrink-0 w-[64vw] max-w-[248px] sm:max-w-none sm:w-[330px] lg:w-[375px] snap-start"
                >
                  <Link
                    href={`/work/${project.id}`}
                    draggable={false}
                    onClick={(e) => {
                      if (dragState.current.moved) {
                        dragState.current.moved = false;
                        e.preventDefault();
                      }
                    }}
                    className="block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                  >
                  <div
                    onMouseMove={(e) => handleTiltMove(e, !prefersReducedMotion, 3.5)}
                    onMouseLeave={handleTiltLeave}
                    style={{
                      clipPath:
                        "polygon(0 0, 86% 0, 100% 11%, 100% 100%, 0 100%)",
                    }}
                    className="card-3d relative aspect-[4/4.1] sm:aspect-[3/4] w-full rounded-xl overflow-hidden bg-[var(--color-ink)]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 64vw, 390px"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${isCreative
                        ? "photo-treatment-creative"
                        : "photo-treatment-tech"
                        }`}
                    />

                    <div
                      className={`absolute inset-0 mix-blend-color ${isCreative
                        ? "bg-[var(--color-creative)]/35"
                        : "bg-[var(--color-technology)]/42"
                        }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/80 via-transparent to-[var(--color-charcoal)]/20" />

                    <svg
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-65 group-hover:opacity-100 transition-opacity duration-300"
                      viewBox="0 0 100 133"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="86"
                        y1="0.5"
                        x2="99.6"
                        y2="14.7"
                        stroke="#B69553"
                        strokeWidth="0.9"
                      />
                    </svg>

                    <div className="absolute inset-x-4 bottom-3.5 sm:inset-x-5 sm:bottom-5 flex items-center justify-end">
                      <span className="cta-arrow-trigger inline-flex items-center gap-2 rounded-lg bg-[var(--color-ivory)]/95 px-3.5 py-2 sm:px-4 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)] shadow-[0_8px_22px_rgba(0,0,0,0.32)] transition-all duration-300 group-hover:bg-[var(--color-gold)] group-hover:-translate-y-0.5">
                        <span>VIEW PROJECT</span>
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[var(--color-charcoal)] text-[var(--color-ivory)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4 border-l-2 border-[var(--color-charcoal)]/20 pl-3.5 sm:pl-4 transition-colors duration-300 group-hover:border-[var(--color-gold)]">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] ${isCreative
                          ? "text-[var(--color-charcoal)]/65"
                          : "text-[var(--color-technology)]"
                          }`}
                      >
                        {isCreative ? "Creative Media" : "Technology Solutions"}
                      </span>
                    </div>

                    <h3 className="mt-1 sm:mt-1.5 font-display text-base sm:text-xl font-semibold uppercase tracking-[-0.015em] leading-[1.15] text-[var(--color-charcoal)] group-hover:text-[var(--color-technology)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-ink)]/75 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 sm:gap-6">
          <div className="relative h-[2px] flex-1 bg-[var(--color-charcoal)]/15 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[var(--color-gold)] transition-all duration-150"
              style={{ width: `${Math.max(18, railProgress * 100)}%` }}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Scroll previous projects"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-charcoal)]/20 text-[var(--color-charcoal)]/75 hover:border-[var(--color-charcoal)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Scroll next projects"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-charcoal)]/20 text-[var(--color-charcoal)]/75 hover:border-[var(--color-charcoal)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
