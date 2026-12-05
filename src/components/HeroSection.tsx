"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Play } from "lucide-react";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function HeroSection() {
  const { prefersReducedMotion, openApproachModal } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const band1Ref = useRef<HTMLDivElement>(null);
  const band2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set("[data-hero-curtain]", { display: "none" });
        gsap.set("[data-hero-line], [data-hero-fade], [data-hero-panel]", {
          opacity: 1,
          yPercent: 0,
          y: 0,
          clearProps: "clipPath",
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Reveal warm ivory canvas by sweeping away opening architectural curtain
      tl.fromTo(
        "[data-hero-curtain]",
        { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
          duration: 0.52,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set("[data-hero-curtain]", { display: "none" });
          },
        }
      )
        .fromTo(
          "[data-hero-grid]",
          { opacity: 0 },
          { opacity: 1, duration: 0.65 },
          "-=0.32"
        )
        // 2. Nav & eyebrow entrance
        .fromTo(
          "[data-hero-nav]",
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.42"
        )
        .fromTo(
          "[data-hero-eyebrow]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.38"
        )
        // 3. Headline line-by-line reveal
        .fromTo(
          "[data-hero-line]",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.82, stagger: 0.1 },
          "-=0.32"
        )
        // 4. Two slanted full-height diagonal panels clip-path reveal
        .fromTo(
          "[data-hero-panel='1']",
          { clipPath: "polygon(70% 0%, 84% 0%, 84% 0%, 70% 0%)", opacity: 0.4 },
          {
            clipPath: "polygon(70% 0%, 84% 0%, 56% 100%, 41% 100%)",
            opacity: 1,
            duration: 1.0,
          },
          "-=0.6"
        )
        .fromTo(
          "[data-hero-panel='2']",
          { clipPath: "polygon(100% 15%, 100% 15%, 100% 100%, 100% 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(100% 15%, 100% 100%, 59% 100%)",
            opacity: 1,
            duration: 0.95,
          },
          "-=0.72"
        )
        // Mobile panels reveal
        .fromTo(
          "[data-hero-mobile-panels]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.75"
        )
        // 5. Golden trajectory line draw across hero
        .fromTo(
          "[data-hero-trajectory]",
          { strokeDashoffset: 2000 },
          { strokeDashoffset: 0, duration: 1.15, ease: "power3.inOut" },
          "-=0.7"
        )
        // 6. Play CTA & technical annotations
        .fromTo(
          "[data-hero-fade]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
          "-=0.65"
        );
    }, section);

    // Subtle mouse parallax on the inner photography of the two slanted ribbons
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    let cleanupMouse: (() => void) | undefined;

    if (isDesktop && !prefersReducedMotion) {
      const q1X = band1Ref.current
        ? gsap.quickTo(band1Ref.current, "x", { duration: 0.95, ease: "power3.out" })
        : null;
      const q1Y = band1Ref.current
        ? gsap.quickTo(band1Ref.current, "y", { duration: 0.95, ease: "power3.out" })
        : null;
      const q2X = band2Ref.current
        ? gsap.quickTo(band2Ref.current, "x", { duration: 1.0, ease: "power3.out" })
        : null;
      const q2Y = band2Ref.current
        ? gsap.quickTo(band2Ref.current, "y", { duration: 1.0, ease: "power3.out" })
        : null;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        q1X?.(nx * -16);
        q1Y?.(ny * -12);
        q2X?.(nx * 18);
        q2Y?.(ny * 14);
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
      className="relative min-h-screen overflow-hidden bg-[var(--color-ivory)] paper-grain pt-24 pb-12 lg:py-0 flex items-center"
    >
      {/* Pre-reveal Warm Ivory Architectural Curtain */}
      <div
        data-hero-curtain
        className="pointer-events-none fixed inset-0 z-50 bg-[var(--color-ivory)] flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-[1.5px] w-24 bg-[var(--color-gold)] -rotate-45" />
      </div>

      {/* Fine Architectural Grid Layer */}
      <div
        data-hero-grid
        className="pointer-events-none absolute inset-0 architectural-grid"
        aria-hidden="true"
      />

      {/* Subtle Outer Framing Border & Technical Compass Circle (Desktop) */}
      <div
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[var(--color-charcoal)]/10 hidden lg:block"
        aria-hidden="true"
      />
      <svg
        data-hero-grid
        className="pointer-events-none absolute left-[34%] top-[14%] h-[540px] w-[540px] hidden lg:block opacity-35"
        viewBox="0 0 540 540"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="270" cy="270" r="220" stroke="rgba(23,24,27,0.12)" strokeWidth="1" />
        <circle
          cx="270"
          cy="270"
          r="155"
          stroke="rgba(23,24,27,0.1)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <line x1="270" y1="20" x2="270" y2="520" stroke="rgba(23,24,27,0.08)" strokeWidth="1" />
        <line x1="20" y1="270" x2="520" y2="270" stroke="rgba(23,24,27,0.08)" strokeWidth="1" />
      </svg>

      {/* DESKTOP TWO FULL-HEIGHT SLANTED DIAGONAL IMAGE BANDS */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block z-10"
        aria-hidden="true"
      >
        {/* Slant Band 1: Creative Media (Mountain Mist + Cinema Camera Lens) */}
        <div
          data-hero-panel="1"
          style={{
            clipPath: "polygon(70% 0%, 84% 0%, 56% 100%, 41% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-charcoal)]"
        >
          <div ref={band1Ref} className="relative h-full w-full scale-105">
            {/* Upper Mountain Atmospheric Layer */}
            <div className="absolute inset-x-0 top-0 h-[55%] overflow-hidden">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Atmospheric mountain peaks in muted lavender mist"
                fill
                priority
                sizes="50vw"
                className="object-cover object-center photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/35 mix-blend-color" />
            </div>

            {/* Lower/Center Cinema Camera & Lens Layer */}
            <div
              className="absolute inset-x-0 bottom-0 h-[72%] overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
              }}
            >
              <Image
                src="/images/hero-camera.jpg"
                alt="Professional cinema camera with anamorphic prime lens"
                fill
                priority
                sizes="50vw"
                className="object-cover object-[56%_45%] photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/20 mix-blend-color" />
            </div>
          </div>
        </div>

        {/* Slant Band 2: Technology Solutions (Right Diagonal Wedge) */}
        <div
          data-hero-panel="2"
          style={{
            clipPath: "polygon(100% 15%, 100% 100%, 59% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-technology)]"
        >
          <div ref={band2Ref} className="relative h-full w-full scale-105">
            <Image
              src="/images/hero-laptop.jpg"
              alt="Minimalist dark laptop displaying precision digital telemetry interface"
              fill
              priority
              sizes="50vw"
              className="object-cover object-[68%_58%] photo-treatment-tech"
            />
            <div className="absolute inset-0 bg-[var(--color-technology)]/45 mix-blend-color" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-ink)]/45 via-transparent to-[var(--color-technology-light)]/25" />
          </div>
        </div>
      </div>

      {/* Diagonal Golden Trajectory SVG across Desktop Hero */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full z-20 hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Main Golden Trajectory Line cutting from bottom-left through lens & along Band 2 upper edge */}
        <line
          data-hero-trajectory
          x1="252"
          y1="900"
          x2="1440"
          y2="135"
          stroke="#C8A763"
          strokeWidth="1.8"
          strokeDasharray="2000"
          strokeDashoffset="0"
        />
        {/* Subtle Intersection Flare Node */}
        <circle
          data-hero-fade
          cx="676"
          cy="626"
          r="11"
          fill="none"
          stroke="#C8A763"
          strokeWidth="1"
          strokeOpacity="0.5"
        >
          <animate
            attributeName="r"
            values="5;14;5"
            dur="3.6s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            values="0.6;0;0.6"
            dur="3.6s"
            repeatCount="indefinite"
          />
        </circle>
        <circle data-hero-fade cx="676" cy="626" r="3.2" fill="#F3E5D5" stroke="#C8A763" strokeWidth="1.5" />
      </svg>

      {/* Desktop Technical Labels matching Reference Placement */}
      <div
        data-hero-fade
        className="pointer-events-none absolute top-[18%] right-[8%] z-30 hidden lg:flex items-center gap-3"
      >
        <span className="h-[1px] w-7 bg-[var(--color-charcoal)]/35" />
        <span className="font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--color-charcoal)]/80 leading-snug">
          CREATIVE
          <br />
          MEDIA
        </span>
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-[12%] right-[6%] z-30 hidden lg:flex items-center gap-3"
      >
        <span className="h-[1px] w-8 bg-[var(--color-ivory)]/50" />
        <span className="font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--color-ivory)]/90 leading-snug">
          TECHNOLOGY
          <br />
          SOLUTIONS
        </span>
      </div>

      {/* Bottom-Left Crosshair & 45° Stamp */}
      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-9 left-10 z-30 hidden lg:flex items-center gap-2.5"
      >
        <CrosshairMarker variant="dark" size={14} label="45°" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* LEFT COLUMN: Editorial Headline & Play Trigger */}
          <div className="lg:col-span-6 pt-4 lg:pt-0">
            <div data-hero-eyebrow className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[var(--color-gold)]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--color-charcoal)]/75">
                CREATIVE <span className="text-[var(--color-gold)]">×</span> TECHNOLOGY
              </span>
            </div>

            <h1 className="font-display font-extrabold uppercase text-[var(--color-charcoal)] tracking-[-0.03em] leading-[0.95] text-[clamp(2.35rem,4.5vw,4.25rem)]">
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

            <p
              data-hero-fade
              className="mt-5 max-w-md text-[15px] sm:text-base font-medium tracking-[-0.01em] text-[var(--color-ink)]/80"
            >
              Creative Media × Technology Solutions
            </p>

            {/* Circular Play Button + Watch Our Approach + Extending Hairline */}
            <div data-hero-fade className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={openApproachModal}
                aria-label="Watch our approach"
                className="group relative flex items-center gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] cursor-pointer"
              >
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-charcoal)] text-[var(--color-ivory)] transition-all duration-300 group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-charcoal)] group-hover:scale-105">
                  <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
                </span>

                <span className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                  WATCH OUR APPROACH
                </span>
              </button>

              <span className="hidden sm:block h-[1px] w-20 bg-[var(--color-charcoal)]/22" />
            </div>
          </div>

          {/* MOBILE / TABLET 2-SLANTED-PANEL COMPOSITION */}
          <div
            data-hero-mobile-panels
            className="lg:hidden relative h-[360px] sm:h-[440px] w-full overflow-hidden border border-[var(--color-charcoal)]/12"
          >
            {/* Mobile Slant 1: Creative Media */}
            <div
              style={{
                clipPath: "polygon(24% 0%, 58% 0%, 34% 100%, 0% 100%)",
              }}
              className="absolute inset-0 overflow-hidden bg-[var(--color-charcoal)]"
            >
              <Image
                src="/images/hero-camera.jpg"
                alt="Cinema camera lens"
                fill
                priority
                sizes="100vw"
                className="object-cover photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/25 mix-blend-color" />
            </div>

            {/* Mobile Slant 2: Technology Solutions */}
            <div
              style={{
                clipPath: "polygon(100% 12%, 100% 100%, 42% 100%)",
              }}
              className="absolute inset-0 overflow-hidden bg-[var(--color-technology)]"
            >
              <Image
                src="/images/hero-laptop.jpg"
                alt="Technology interface laptop"
                fill
                priority
                sizes="100vw"
                className="object-cover photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/38 mix-blend-color" />
            </div>

            {/* Mobile Golden Trajectory Line */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full z-20"
              viewBox="0 0 400 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="360"
                x2="400"
                y2="43"
                stroke="#C8A763"
                strokeWidth="1.6"
              />
            </svg>

            <span className="absolute top-4 right-4 z-30 bg-[var(--color-ivory)]/92 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--color-charcoal)]">
              CREATIVE MEDIA
            </span>
            <span className="absolute bottom-4 right-4 z-30 bg-[var(--color-ink)]/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--color-ivory)]">
              TECHNOLOGY SOLUTIONS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
