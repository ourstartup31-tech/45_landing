"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite, type WorkFilter } from "./AnimationProvider";

const FILTERS: WorkFilter[] = ["ALL", "CREATIVE MEDIA", "TECHNOLOGY SOLUTIONS"];

export function SelectedWorkSection() {
  const {
    prefersReducedMotion,
    workFilter,
    setWorkFilter,
    openProjectModal,
  } = useSite();

  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [railProgress, setRailProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const filteredProjects = useMemo(() => {
    if (workFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((p) => p.category === workFilter);
  }, [workFilter]);

  const updateRailProgress = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setRailProgress(max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 1);
    setCanScrollPrev(rail.scrollLeft > 8);
    setCanScrollNext(max > 0 ? rail.scrollLeft < max - 8 : false);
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
      className="relative overflow-hidden bg-[var(--color-paper)] paper-grain py-24 lg:py-32 border-t border-[var(--color-charcoal)]/15"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gallery-rails"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header Row + Category Filters */}
        <div
          data-work-header
          className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-charcoal)]/75">
                SELECTED WORK
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
              IDEAS IN ACTION<span className="text-[var(--color-gold)]">.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-7">
            {/* Editorial Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-2 border border-[var(--color-charcoal)]/15 bg-[var(--color-ivory)]/80 p-1.5"
            >
              {FILTERS.map((filter) => {
                const active = workFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setWorkFilter(filter);
                      setRailProgress(0);
                      setCanScrollPrev(false);
                      setCanScrollNext(true);
                      railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                    }}
                    className={`relative px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "text-[var(--color-ivory)]"
                        : "text-[var(--color-charcoal)]/70 hover:text-[var(--color-charcoal)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeWorkFilterBg"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 bg-[var(--color-charcoal)]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            {/* Rail Navigation Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                disabled={!canScrollPrev}
                aria-label="Scroll projects left"
                className="flex h-10 w-10 items-center justify-center border border-[var(--color-charcoal)]/25 bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:border-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                disabled={!canScrollNext}
                aria-label="Scroll projects right"
                className="flex h-10 w-10 items-center justify-center border border-[var(--color-charcoal)]/25 bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:border-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Illustrative Concepts Note */}
        <div className="mb-6 flex items-center justify-between border-b border-[var(--color-charcoal)]/12 pb-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/55">
          <span>
            SHOWING {String(filteredProjects.length).padStart(2, "0")} / ILLUSTRATIVE PORTFOLIO CONCEPTS
          </span>
          <span className="hidden sm:inline">CLICK ANY PLATE FOR SPECIFICATION</span>
        </div>

        {/* Horizontal Tall-Panel Editorial Gallery */}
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
          className="no-scrollbar flex gap-6 lg:gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-gold)]"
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
                  onClick={() => {
                    if (dragState.current.moved) {
                      dragState.current.moved = false;
                      return;
                    }
                    openProjectModal(project);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProjectModal(project);
                    }
                  }}
                  className="group relative flex-shrink-0 w-[82vw] sm:w-[340px] lg:w-[390px] snap-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                >
                  {/* Tall Sharp Architectural Image Panel with Diagonal Chamfer */}
                  <div
                    style={{
                      clipPath:
                        "polygon(0 0, 86% 0, 100% 11%, 100% 100%, 0 100%)",
                    }}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--color-ink)]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 82vw, 390px"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${isCreative
                        ? "photo-treatment-creative"
                        : "photo-treatment-tech"
                        }`}
                    />

                    {/* Subtle Color Grade */}
                    <div
                      className={`absolute inset-0 mix-blend-color ${isCreative
                        ? "bg-[var(--color-creative)]/35"
                        : "bg-[var(--color-technology)]/42"
                        }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/80 via-transparent to-[var(--color-charcoal)]/20" />

                    {/* Top Left Index Tag */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-[var(--color-ivory)]/92 px-2.5 py-1">
                      <span
                        className="h-1.5 w-1.5"
                        style={{
                          backgroundColor: isCreative ? "#A19FA9" : "#48576D",
                        }}
                      />
                      <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--color-charcoal)]">
                        {project.code}
                      </span>
                    </div>

                    {/* Precision SVG Chamfered Corner Accent */}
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

                    {/* Bottom Hover Reveal Action */}
                    <div className="absolute inset-x-5 bottom-5 flex items-center justify-between border-t border-[var(--color-ivory)]/25 pt-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/80">
                        {project.angleTag}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-gold)] translate-y-1 opacity-85 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        INSPECT
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Editorial Metadata Below Image */}
                  <div className="mt-4 border-l-2 border-[var(--color-charcoal)]/20 pl-4 transition-colors duration-300 group-hover:border-[var(--color-gold)]">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-[0.2em] uppercase ${isCreative
                          ? "text-[var(--color-charcoal)]/65"
                          : "text-[var(--color-technology)]"
                          }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] leading-[1.15] text-[var(--color-charcoal)] group-hover:text-[var(--color-technology)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/75 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Horizontal Gallery Progress Indicator */}
        <div className="mt-4 flex items-center justify-between gap-6">
          <div className="relative h-[2px] flex-1 bg-[var(--color-charcoal)]/15 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[var(--color-gold)] transition-all duration-150"
              style={{ width: `${Math.max(18, railProgress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/55">
            DRAG OR USE ARROWS
          </span>
        </div>
      </div>
    </section>
  );
}
