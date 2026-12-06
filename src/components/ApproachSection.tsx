"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APPROACH_STAGES } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";
import { handleTiltLeave, handleTiltMove } from "@/lib/tilt3d";

interface BlueprintGeometry {
  width: number;
  height: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  curvePath: string;
  nodes: Array<{ x: number; y: number; cardTop: number }>;
}

function buildExponentialCurve(
  width: number,
  height: number,
  x1: number,
  x2: number,
  first: { x: number; y: number; cardTop: number },
  last: { x: number; y: number; cardTop: number },
  measured: Array<{ x: number; y: number; cardTop: number }>
): BlueprintGeometry {
  const k = 3.4;
  const span = Math.max(1, x2 - x1);
  const t0 = (first.x - x1) / span;
  const t3 = (last.x - x1) / span;
  const e0 = Math.exp(k * t0) - 1;
  const e3 = Math.exp(k * t3) - 1;
  const denom = Math.max(0.0001, e3 - e0);

  const yAtX = (x: number) => {
    const t = (x - x1) / span;
    const ratio = (Math.exp(k * t) - 1 - e0) / denom;
    return first.y + (last.y - first.y) * ratio;
  };

  const steps = 72;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = x1 + (span * i) / steps;
    const y = yAtX(x);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return {
    width,
    height,
    x1,
    y1: yAtX(x1),
    x2,
    y2: yAtX(x2),
    curvePath: points.join(" "),
    nodes: measured.map((pt) => ({
      x: pt.x,
      y: yAtX(pt.x),
      cardTop: pt.cardTop,
    })),
  };
}

const DEFAULT_NODES = [
  { x: 155, y: 352, cardTop: 376 },
  { x: 492, y: 328, cardTop: 352 },
  { x: 828, y: 269, cardTop: 293 },
  { x: 1165, y: 128, cardTop: 152 },
];

const DEFAULT_GEOMETRY: BlueprintGeometry = buildExponentialCurve(
  1320,
  620,
  16,
  1304,
  DEFAULT_NODES[0],
  DEFAULT_NODES[3],
  DEFAULT_NODES
);

export function ApproachSection() {
  const { prefersReducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lineRef = useRef<SVGPathElement>(null);
  const progressRef = useRef(0);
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
          return { x, y: cardTop - 24, cardTop };
        })
        .filter((item): item is { x: number; y: number; cardTop: number } => item !== null);

      if (measured.length === 4) {
        const first = measured[0];
        const last = measured[3];
        const x1 = 16;
        const x2 = width - 16;

        setGeometry(
          buildExponentialCurve(width, height, x1, x2, first, last, measured)
        );
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(area);
    observer.observe(grid);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const totalLength = line.getTotalLength();
    if (!totalLength) return;
    const p = prefersReducedMotion ? 1 : progressRef.current;
    line.style.strokeDasharray = `${totalLength}`;
    line.style.strokeDashoffset = `${totalLength * (1 - p)}`;
  }, [geometry.curvePath, prefersReducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const applyProgress = (p: number) => {
      progressRef.current = p;
      const totalLength = line.getTotalLength();
      if (totalLength) {
        line.style.strokeDasharray = `${totalLength}`;
        line.style.strokeDashoffset = `${totalLength * (1 - p)}`;
      }
      if (p >= 0.78) setActiveStageIndex(3);
      else if (p >= 0.52) setActiveStageIndex(2);
      else if (p >= 0.25) setActiveStageIndex(1);
      else setActiveStageIndex(0);
    };

    const ctx = gsap.context(() => {
      applyProgress(0.18);

      ScrollTrigger.create({
        trigger: "[data-blueprint-stage-area]",
        start: "top 82%",
        end: "center 48%",
        scrub: 0.45,
        onUpdate: (self) => {
          applyProgress(Math.max(0.18, self.progress));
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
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

        <div
          ref={areaRef}
          data-blueprint-stage-area
          className="relative mt-10 lg:mt-6 pt-20 pb-8"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full hidden lg:block"
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={geometry.curvePath}
              fill="none"
              stroke="rgba(243,229,213,0.28)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <line
              x1={geometry.x1}
              y1={geometry.y1}
              x2={geometry.x2}
              y2={geometry.y1}
              stroke="rgba(243,229,213,0.2)"
              strokeWidth="1"
            />
            <line
              x1={geometry.x1}
              y1={geometry.y2}
              x2={geometry.x1}
              y2={geometry.y1}
              stroke="rgba(243,229,213,0.2)"
              strokeWidth="1"
            />
            {geometry.nodes.map((pt, i) => (
              <g key={i} opacity={i <= displayedStageIndex ? 1 : 0.45}>
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2={pt.cardTop}
                  stroke="#C8A763"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === displayedStageIndex ? 5.5 : 3.8}
                  fill={i <= displayedStageIndex ? "#C8A763" : "#48576D"}
                  stroke="#F3E5D5"
                  strokeWidth="1.4"
                />
              </g>
            ))}
            <path
              ref={lineRef}
              d={geometry.curvePath}
              fill="none"
              stroke="#C8A763"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={gridRef}
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start"
          >
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = idx <= displayedStageIndex;
              const isCurrent = idx === displayedStageIndex;

              const offsetClass =
                idx === 0
                  ? "lg:mt-[296px]"
                  : idx === 1
                    ? "lg:mt-[272px]"
                    : idx === 2
                      ? "lg:mt-[213px]"
                      : "lg:mt-[72px]";

              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-approach-card
                  onMouseEnter={() => setActiveStageIndex(idx)}
                  onMouseMove={(e) => handleTiltMove(e, !prefersReducedMotion, 3.5)}
                  onMouseLeave={handleTiltLeave}
                  onClick={() => setActiveStageIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveStageIndex(idx);
                    }
                  }}
                  className={`card-3d group relative border bg-[var(--color-ivory)]/96 backdrop-blur-sm p-6 sm:p-7 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] overflow-hidden ${offsetClass} ${isCurrent
                    ? "border-[var(--color-gold)] shadow-[0_20px_48px_rgba(23,24,27,0.28)]"
                    : isActive
                      ? "border-[var(--color-ivory)]/60"
                      : "border-[var(--color-ivory)]/30 opacity-85"
                    }`}
                >
                  <span
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-gold)] origin-left transition-transform duration-500 ease-out ${isCurrent ? "scale-x-100" : "scale-x-0"
                      }`}
                    aria-hidden="true"
                  />
                  <div className="mb-5 flex items-center gap-3">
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
      </div>
    </section>
  );
}
