"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Play } from "lucide-react";
import { BrushHighlightStroke, CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function HeroSection() {
  const { prefersReducedMotion, openApproachModal } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set("[data-hero-line], [data-hero-fade], [data-hero-panel]", {
          opacity: 1,
          yPercent: 0,
          y: 0,
          clearProps: "clipPath",
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-hero-grid]",
        { opacity: 0 },
        { opacity: 1, duration: 0.65 }
      )
        .fromTo(
          "[data-hero-nav]",
          { y: -14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          "-=0.35"
        )
        .fromTo(
          "[data-hero-panel='1']",
          { clipPath: "polygon(66% 0%, 90% 0%, 90% 0%, 66% 0%)", opacity: 0.5 },
          {
            clipPath: "polygon(66% 0%, 90% 0%, 60% 100%, 36% 100%)",
            opacity: 1,
            duration: 1.0,
          },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-panel='2']",
          { clipPath: "polygon(100% 12%, 100% 12%, 100% 100%, 100% 100%)", opacity: 0.5 },
          {
            clipPath: "polygon(100% 12%, 100% 100%, 63% 100%)",
            opacity: 1,
            duration: 0.95,
          },
          "-=0.72"
        )
        .fromTo(
          "[data-hero-trajectory]",
          { strokeDashoffset: 2000 },
          { strokeDashoffset: 0, duration: 1.15, ease: "power3.inOut" },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-fade]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
          "-=0.65"
        );
    }, section);

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    let cleanupMouse: (() => void) | undefined;

    if (isDesktop && !prefersReducedMotion) {
      const q1X = layer1Ref.current
        ? gsap.quickTo(layer1Ref.current, "x", { duration: 0.9, ease: "power3.out" })
        : null;
      const q1Y = layer1Ref.current
        ? gsap.quickTo(layer1Ref.current, "y", { duration: 0.9, ease: "power3.out" })
        : null;
      const q2X = layer2Ref.current
        ? gsap.quickTo(layer2Ref.current, "x", { duration: 0.95, ease: "power3.out" })
        : null;
      const q2Y = layer2Ref.current
        ? gsap.quickTo(layer2Ref.current, "y", { duration: 0.95, ease: "power3.out" })
        : null;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        q1X?.(nx * -12);
        q1Y?.(ny * -8);
        q2X?.(nx * 16);
        q2Y?.(ny * 12);
      };

      section.addEventListener("mousemove", handleMouseMove);
      cleanupMouse = () => section.removeEventListener("mousemove", handleMouseMove);
    }

    return () => {
      ctx.revert();
      cleanupMouse?.();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative lg:min-h-screen overflow-hidden bg-[var(--color-ivory)] paper-grain pt-24 pb-10 lg:py-0 flex items-center"
    >
      <div
        data-hero-grid
        className="pointer-events-none absolute inset-0 architectural-grid"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[var(--color-charcoal)]/10 hidden lg:block z-20"
        aria-hidden="true"
      >
        <div className="absolute -top-2.5 left-1/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <div className="absolute -top-2.5 left-1/2 h-3 w-[1px] bg-[var(--color-gold)]/75" />
        <div className="absolute -top-2.5 left-3/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
      </div>

      <svg
        data-hero-grid
        className="pointer-events-none absolute left-[34%] top-[10%] h-[560px] w-[560px] hidden lg:block opacity-45 z-10"
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="280" cy="280" r="225" stroke="rgba(23,24,27,0.09)" strokeWidth="1" />
        <circle
          cx="280"
          cy="280"
          r="160"
          stroke="rgba(23,24,27,0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <line x1="280" y1="20" x2="280" y2="540" stroke="rgba(23,24,27,0.07)" strokeWidth="1" />
        <line x1="20" y1="280" x2="540" y2="280" stroke="rgba(23,24,27,0.07)" strokeWidth="1" />
      </svg>

      <div
        className="pointer-events-none absolute inset-0 hidden lg:block z-10"
        aria-hidden="true"
      >
        <div
          data-hero-panel="1"
          style={{
            clipPath: "polygon(66% 0%, 90% 0%, 60% 100%, 36% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[#14161A]"
        >
          <div ref={layer1Ref} className="relative h-full w-full scale-[1.03]">
            <div
              className="absolute inset-y-0 left-[24%] w-[56%] overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 84%, transparent 100%), linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 84%, transparent 100%), linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            >
              <Image
                src="/images/hero2.png"
                alt="Creative media studio with color grading monitor, anamorphic cinema lens, and brand typography grids"
                fill
                priority
                sizes="56vw"
                className="object-cover object-[50%_50%] scale-[1.03] photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/20 mix-blend-color" />
            </div>

            <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-[#14161A]/65 via-[#14161A]/20 to-transparent" />
          </div>
        </div>

        <div
          data-hero-panel="2"
          style={{
            clipPath: "polygon(100% 12%, 100% 100%, 63% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[#18202B] z-10"
        >
          <div ref={layer2Ref} className="relative h-full w-full scale-[1.03]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3A4A60] via-[#222B38] to-[#131820]" />
            <div
              className="absolute bottom-0 right-[-2%] w-[44%] h-[82%] overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 100%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            >
              <Image
                src="/images/hero1.png"
                alt="Minimalist laptop displaying custom analytics and workflow engineering dashboard"
                fill
                priority
                sizes="44vw"
                className="object-cover object-[54%_45%] scale-[1.03] photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/26 mix-blend-color" />
            </div>
          </div>
        </div>
      </div>

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full z-[5] hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          data-hero-trajectory
          x1="252"
          y1="900"
          x2="1440"
          y2="81"
          stroke="#C8A763"
          strokeWidth="1.6"
          strokeDasharray="2000"
          strokeDashoffset="0"
        />
        <circle
          data-hero-fade
          cx="676"
          cy="606"
          r="9"
          fill="none"
          stroke="#C8A763"
          strokeWidth="1"
          strokeOpacity="0.5"
        >
          <animate
            attributeName="r"
            values="5;15;5"
            dur="3.6s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            values="0.65;0;0.65"
            dur="3.6s"
            repeatCount="indefinite"
          />
        </circle>
        <circle
          data-hero-fade
          cx="676"
          cy="606"
          r="3.5"
          fill="#F3E5D5"
          stroke="#C8A763"
          strokeWidth="1.5"
        />
      </svg>

      <div
        data-hero-fade
        className="pointer-events-none absolute top-24 left-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="gold" size={14} />
        <span className="relative inline-block px-3 py-1">
          <BrushHighlightStroke className="absolute -inset-x-2 -inset-y-1 z-0 h-[calc(100%+8px)] w-[calc(100%+16px)]" />
          <span className="relative z-10 font-mono text-[14px] font-medium tracking-[0.17em] uppercase text-[var(--color-charcoal)]">
            Creative Media × Technology Solutions
          </span>
        </span>
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-[12%] right-[6%] z-30 hidden lg:flex items-center gap-3"
      >
        <span className="h-[1px] w-8 bg-[var(--color-ivory)]/45" />
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-ivory)]/90 leading-snug">
          TECHNOLOGY
          <br />
          SOLUTIONS
        </span>
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-9 left-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="dark" label="45°" />
      </div>

      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          <div className="lg:col-span-6 relative z-30 pt-2 lg:pt-0">
            <div data-hero-fade className="mb-4 flex lg:hidden items-center gap-2.5">
              <CrosshairMarker variant="gold" size={13} />
              <span className="relative inline-block px-2.5 py-0.5">
                <BrushHighlightStroke className="absolute -inset-x-1.5 -inset-y-1 z-0 h-[calc(100%+8px)] w-[calc(100%+12px)]" />
                <span className="relative z-10 font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[var(--color-charcoal)]">
                  Creative Media × Technology
                </span>
              </span>
            </div>

            <div className="relative">
              <div
                data-hero-fade
                className="pointer-events-none absolute -left-28 sm:-left-40 lg:-left-52 top-2 sm:top-4 lg:top-6 z-0 select-none"
                aria-hidden="true"
              >
                <Image
                  src="/images/45 Logo.png"
                  alt=""
                  width={1492}
                  height={708}
                  priority
                  className="w-[540px] sm:w-[720px] lg:w-[960px] max-w-none h-auto object-contain opacity-[0.07]"
                />
              </div>

              <h1 className="relative z-10 font-display font-extrabold uppercase text-[var(--color-charcoal)] tracking-[-0.03em] leading-[0.95] text-[clamp(2.1rem,8.8vw,3.1rem)] lg:text-[clamp(2.35rem,4.5vw,4.25rem)]">
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block">
                    IDEAS NEED
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block">
                    THE RIGHT
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block">
                    TRAJECTORY<span className="text-[var(--color-gold)]">.</span>
                  </span>
                </span>
              </h1>
            </div>

            <div data-hero-fade className="mt-6 lg:mt-9 flex items-center gap-5">
              <button
                type="button"
                onClick={openApproachModal}
                aria-label="Watch our approach"
                className="group relative flex items-center gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] cursor-pointer"
              >
                <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
                  <svg
                    className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] group-hover:scale-105 transition-transform duration-500"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="30"
                      stroke="#17181B"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <circle cx="32" cy="2" r="2.2" fill="#B69553" />
                  </svg>

                  <span className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[var(--color-charcoal)]/80 bg-[var(--color-charcoal)] text-[var(--color-ivory)] transition-all duration-300 group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-charcoal)]">
                    <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
                  </span>
                </span>

                <span className="flex flex-col">
                  <span className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                    WATCH OUR APPROACH
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div
            data-hero-fade
            className="lg:hidden relative h-[280px] sm:h-[360px] w-full overflow-hidden bg-[var(--color-charcoal)]"
          >
            <div
              style={{
                clipPath: "polygon(0 0, 56% 0, 44% 100%, 0 100%)",
              }}
              className="absolute inset-0 z-10 overflow-hidden bg-[#14161A]"
            >
              <div className="relative h-full w-[52%] -translate-x-[6%]">
                <Image
                  src="/images/hero2.png"
                  alt="Creative media studio with color grading monitor, anamorphic cinema lens, and brand typography grids"
                  fill
                  priority
                  sizes="(max-width: 1023px) 55vw, 1px"
                  className="object-cover object-center scale-[1.06] photo-treatment-creative"
                />
              </div>
              <div className="absolute inset-0 bg-[var(--color-creative)]/22 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/80 via-transparent to-transparent" />
            </div>

            <div
              style={{
                clipPath: "polygon(56% 0, 100% 0, 100% 100%, 44% 100%)",
              }}
              className="absolute inset-0 z-10 overflow-hidden bg-[#18202B]"
            >
              <div className="ml-auto relative h-full w-[58%] translate-x-[4%]">
                <Image
                  src="/images/hero1.png"
                  alt="Minimalist laptop displaying custom analytics and workflow engineering dashboard"
                  fill
                  priority
                  sizes="(max-width: 1023px) 58vw, 1px"
                  className="object-cover object-[54%_44%] scale-[1.03] photo-treatment-tech"
                />
              </div>
              <div className="absolute inset-0 bg-[var(--color-technology)]/35 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/85 via-transparent to-transparent" />
            </div>

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full z-20"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="56"
                y1="0"
                x2="44"
                y2="100"
                stroke="#C8A763"
                strokeWidth="0.6"
              />
            </svg>

            <span className="absolute bottom-3 left-3.5 z-30 font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--color-ivory)]/90">
              CREATIVE MEDIA
            </span>
            <span className="absolute bottom-3 right-3.5 z-30 font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--color-ivory)]/90 text-right">
              TECHNOLOGY SOLUTIONS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
