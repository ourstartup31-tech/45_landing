"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APPROACH_STAGES } from "@/data/siteData";
import { CrosshairMarker, MeasurementTickBar } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

interface BlueprintGeometry {
  width: number;
  height: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  nodes: Array<{ x: number; y: number; cardTop: number }>;
}

const DEFAULT_GEOMETRY: BlueprintGeometry = {
  width: 1320,
  height: 520,
  x1: 20,
  y1: 280,
  x2: 1300,
  y2: 4,
  nodes: [
    { x: 155, y: 251, cardTop: 280 },
    { x: 492, y: 179, cardTop: 208 },
    { x: 828, y: 106, cardTop: 135 },
    { x: 1165, y: 34, cardTop: 63 },
  ],
};

export function ApproachSection() {
  const { prefersReducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lineRef = useRef<SVGLineElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [geometry, setGeometry] = useState<BlueprintGeometry>(DEFAULT_GEOMETRY);
  const displayedStageIndex = prefersReducedMotion ? 3 : activeStageIndex;

  useEffect(() => {
    const area = areaRef.current;
    const grid = gridRef.current;
    if (!area || !grid) return;

    const measure = () => {
      const width = area.clientWidth;
      const height = area.clientHeight;
      if (width < 768) return;

      const gridOffsetLeft = grid.offsetLeft;
      const gridOffsetTop = grid.offsetTop;
      const measured = cardRefs.current
        .slice(0, 4)
        .map((card) => {
          if (!card) return null;
          const x = gridOffsetLeft + card.offsetLeft + card.offsetWidth / 2;
          const cardTop = gridOffsetTop + card.offsetTop;
          return { x, y: cardTop - 28, cardTop };
        })
        .filter((item): item is { x: number; y: number; cardTop: number } => item !== null);

      if (measured.length === 4) {
        const first = measured[0];
        const last = measured[3];
        const dx = last.x - first.x;
        const slope = dx !== 0 ? (last.y - first.y) / dx : 0;
        const x1 = 16;
        const x2 = width - 16;
        const y1 = first.y + slope * (x1 - first.x);
        const y2 = first.y + slope * (x2 - first.x);

        setGeometry({
          width,
          height,
          x1,
          y1,
          x2,
          y2,
          nodes: measured,
        });
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(area);
    observer.observe(grid);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const length = 1800;
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-blueprint-stage-area]",
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            if (p >= 0.78) setActiveStageIndex(3);
            else if (p >= 0.52) setActiveStageIndex(2);
            else if (p >= 0.25) setActiveStageIndex(1);
            else setActiveStageIndex(0);
          },
        },
      });

      gsap.fromTo(
        "[data-approach-card]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-blueprint-stage-area]",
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
      id="approach"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-technology)] text-[var(--color-ivory)] py-24 lg:py-36 border-t border-[var(--color-ivory)]/15"
    >
      {/* Dual-Scale Blueprint Drafting Grid + Protractor Arcs */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-drafting"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute -bottom-24 -left-24 h-[620px] w-[620px] opacity-25 hidden md:block"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="0" cy="600" r="240" stroke="#F3E5D5" strokeWidth="0.8" strokeDasharray="4 6" />
        <circle cx="0" cy="600" r="390" stroke="#F3E5D5" strokeWidth="0.8" />
        <circle cx="0" cy="600" r="540" stroke="#C8A763" strokeWidth="0.9" strokeDasharray="3 5" />
      </svg>

      {/* Architectural Degree Watermark Rule */}
      <div
        className="pointer-events-none absolute top-14 right-10 hidden xl:flex items-center gap-4 font-mono text-[10px] tracking-[0.26em] uppercase text-[var(--color-ivory)]/55"
        aria-hidden="true"
      >
        <span>BLUEPRINT // SEC-04</span>
        <span className="h-[1px] w-14 bg-[var(--color-ivory)]/30" />
        <span>SLOPE 45.00°</span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Heading Block */}
        <div className="mb-14 lg:mb-10 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <CrosshairMarker variant="gold" size={14} />
            <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-ivory)]/80">
              OUR APPROACH
            </span>
          </div>

          <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
            ONE
            <br />
            TRAJECTORY<span className="text-[var(--color-gold)]">.</span>
            <br />
            FOUR STAGES<span className="text-[var(--color-gold)]">.</span>
          </h2>
        </div>

        {/* Blueprint Diagonal Trajectory Canvas */}
        <div
          ref={areaRef}
          data-blueprint-stage-area
          className="relative mt-10 lg:mt-6 pt-12 pb-8"
        >
          {/* Large Diagonal Trajectory Line SVG (Dynamically locked to stage card centers) */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full hidden lg:block"
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Subtle Dashed Guide Reference */}
            <line
              x1={geometry.x1}
              y1={geometry.y1}
              x2={geometry.x2}
              y2={geometry.y2}
              stroke="rgba(243,229,213,0.22)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            {/* Horizontal + Vertical Construction Lines */}
            <line
              x1={geometry.x1}
              y1={geometry.y1}
              x2={geometry.x2}
              y2={geometry.y1}
              stroke="rgba(243,229,213,0.16)"
              strokeWidth="1"
            />
            <line
              x1={geometry.x2}
              y1={geometry.y1}
              x2={geometry.x2}
              y2={geometry.y2}
              stroke="rgba(243,229,213,0.16)"
              strokeWidth="1"
            />
            {/* 45° Origin Protractor Arc */}
            <path
              d={`M ${geometry.x1 + 56} ${geometry.y1} A 56 56 0 0 0 ${geometry.x1 + 48} ${geometry.y1 - 24}`}
              fill="none"
              stroke="#C8A763"
              strokeWidth="1.2"
              opacity="0.7"
            />
            {/* Stage Anchor Nodes & Exact Plumb Lines */}
            {geometry.nodes.map((pt, i) => (
              <g key={i} opacity={i <= displayedStageIndex ? 1 : 0.35}>
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2={pt.cardTop}
                  stroke="#C8A763"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === displayedStageIndex ? 5.5 : 3.5}
                  fill={i <= displayedStageIndex ? "#C8A763" : "#48576D"}
                  stroke="#F3E5D5"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            {/* Animated Golden Trajectory Line */}
            <line
              ref={lineRef}
              x1={geometry.x1}
              y1={geometry.y1}
              x2={geometry.x2}
              y2={geometry.y2}
              stroke="#C8A763"
              strokeWidth="2.4"
            />
          </svg>

          {/* Four Progressive Stages Along the Trajectory */}
          <div
            ref={gridRef}
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start"
          >
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = idx <= displayedStageIndex;
              const isCurrent = idx === displayedStageIndex;

              // Progressive ascending vertical offset on desktop so cards follow the diagonal line
              const offsetClass =
                idx === 0
                  ? "lg:mt-56"
                  : idx === 1
                    ? "lg:mt-38"
                    : idx === 2
                      ? "lg:mt-20"
                      : "lg:mt-2";

              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-approach-card
                  onMouseEnter={() => setActiveStageIndex(idx)}
                  onClick={() => setActiveStageIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveStageIndex(idx);
                    }
                  }}
                  className={`group relative border bg-[var(--color-ivory)]/96 backdrop-blur-sm p-6 sm:p-7 transition-all duration-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] overflow-hidden ${offsetClass} ${isCurrent
                    ? "border-[var(--color-gold)] shadow-[0_20px_48px_rgba(23,24,27,0.28)]"
                    : isActive
                      ? "border-[var(--color-ivory)]/60"
                      : "border-[var(--color-ivory)]/30 opacity-85"
                    }`}
                >
                  {/* Subtle Top Gold Accent Sweep on Active Stage */}
                  <span
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-gold)] origin-left transition-transform duration-500 ease-out ${isCurrent ? "scale-x-100" : "scale-x-0"
                      }`}
                    aria-hidden="true"
                  />
                  {/* Gold Node Indicator */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-4 w-4 items-center justify-center rotate-45 border transition-colors duration-400 ${isActive
                          ? "border-[var(--color-gold)] bg-[var(--color-gold)]"
                          : "border-[var(--color-charcoal)]/35 bg-transparent"
                          }`}
                      >
                        <span
                          className={`h-1 w-1 ${isActive
                            ? "bg-[var(--color-charcoal)]"
                            : "bg-[var(--color-charcoal)]/40"
                            }`}
                        />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--color-charcoal)]">
                        {stage.number}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-gold)]">
                      {stage.degree}
                    </span>
                  </div>

                  {/* Stage Title & Short Line */}
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-charcoal)]">
                    {stage.number} — {stage.title}
                  </h3>

                  <p className="mt-2 font-medium text-sm sm:text-base text-[var(--color-charcoal)]">
                    {stage.summary}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--color-ink)]/75 border-t border-[var(--color-charcoal)]/10 pt-3">
                    {stage.detail}
                  </p>

                  <div className="mt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/45">
                    {stage.coordinate}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <MeasurementTickBar
          variant="light"
          className="mt-12"
          leftLabel="STAGE 01 / STUDY"
          centerLabel="ASCENDING 45.00° METHODOLOGY"
          rightLabel="STAGE 04 / DELIVER"
        />
      </div>
    </section>
  );
}
