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

      // 1. Subtle grid & nav entrance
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
          "[data-hero-eyebrow]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.4"
        )
        // 2. Headline line-by-line reveal
        .fromTo(
          "[data-hero-line]",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          "-=0.35"
        )
        // 3. Full-height 2 slanted image bands clip-path reveal
        .fromTo(
          "[data-hero-panel='1']",
          { clipPath: "polygon(66% 0%, 84% 0%, 84% 0%, 66% 0%)", opacity: 0.5 },
          {
            clipPath: "polygon(66% 0%, 84% 0%, 56% 100%, 38% 100%)",
            opacity: 1,
            duration: 1.0,
          },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-panel='2']",
          { clipPath: "polygon(100% 9%, 100% 9%, 100% 100%, 100% 100%)", opacity: 0.5 },
          {
            clipPath: "polygon(100% 9%, 100% 100%, 60% 100%)",
            opacity: 1,
            duration: 0.95,
          },
          "-=0.72"
        )
        // 4. Golden trajectory line draw across hero
        .fromTo(
          "[data-hero-trajectory]",
          { strokeDashoffset: 2000 },
          { strokeDashoffset: 0, duration: 1.15, ease: "power3.inOut" },
          "-=0.65"
        )
        // 5. Subtitle, play CTA & technical annotations
        .fromTo(
          "[data-hero-fade]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
          "-=0.65"
        );
    }, section);

    // Subtle mouse parallax for desktop viewports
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
      className="relative min-h-screen overflow-hidden bg-[var(--color-ivory)] paper-grain pt-24 pb-12 lg:py-0 flex items-center"
    >
      {/* Fine Architectural Grid Layer */}
      <div
        data-hero-grid
        className="pointer-events-none absolute inset-0 architectural-grid"
        aria-hidden="true"
      />

      {/* Thin Architectural Framing Lines + Measurement Ruler Ticks */}
      <div
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[var(--color-charcoal)]/10 hidden lg:block z-20"
        aria-hidden="true"
      >
        <div className="absolute -top-2.5 left-1/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <div className="absolute -top-2.5 left-1/2 h-3 w-[1px] bg-[var(--color-gold)]/75" />
        <div className="absolute -top-2.5 left-3/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
      </div>

      {/* Faint Technical Compass Circle behind Center */}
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

      {/* DESKTOP FULL-BLEED 2 SLANTED DIAGONAL IMAGE BANDS */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block z-10"
        aria-hidden="true"
      >
        {/* Slanted Band 1: Creative Media (Mountain Peak top + Smoothly Blended Cinema Lens) */}
        <div
          data-hero-panel="1"
          style={{
            clipPath: "polygon(66% 0%, 84% 0%, 56% 100%, 38% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[#9B96A4]"
        >
          <div ref={layer1Ref} className="relative h-full w-full scale-[1.03]">
            {/* Top Mountain Ridge positioned cleanly in upper third of slanted band */}
            <div className="absolute top-0 left-[44%] w-[44%] h-[48%] overflow-hidden">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Atmospheric mountain ridge under twilight mist"
                fill
                priority
                sizes="44vw"
                className="object-cover object-[28%_44%] photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/45 mix-blend-color" />
            </div>

            {/* Center/Lower Cinema Camera Lens seamlessly blended over the mist */}
            <div
              className="absolute bottom-[4%] left-[37%] w-[48%] h-[72%] overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 24%, black 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 24%, black 82%, transparent 100%)",
              }}
            >
              <Image
                src="/images/hero-camera.jpg"
                alt="Professional cinema camera with anamorphic prime lens"
                fill
                priority
                sizes="48vw"
                className="object-cover object-[42%_48%] photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/22 mix-blend-color" />
            </div>

            {/* Soft Lavender Mist Bottom Wash */}
            <div className="absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#A59FAA]/75 via-[#A59FAA]/25 to-transparent" />
          </div>
        </div>

        {/* Slanted Band 2: Technology Solutions (Full right/bottom diagonal wedge) */}
        <div
          data-hero-panel="2"
          style={{
            clipPath: "polygon(100% 9%, 100% 100%, 60% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[#48576D] z-10"
        >
          <div ref={layer2Ref} className="relative h-full w-full scale-[1.03]">
            {/* Slate Blue Sky Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#627999] via-[#48576D] to-[#263345]" />
            {/* Laptop Interface seamlessly masked into the right wedge */}
            <div
              className="absolute bottom-0 right-0 w-[44%] h-[88%] overflow-hidden"
              style={{
                maskImage:
                  "radial-gradient(ellipse 84% 78% at 62% 62%, black 46%, transparent 96%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 78% at 62% 62%, black 46%, transparent 96%)",
              }}
            >
              <Image
                src="/images/hero-laptop.jpg"
                alt="Minimalist laptop displaying architectural digital interface"
                fill
                priority
                sizes="44vw"
                className="object-cover object-center photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/35 mix-blend-color" />
            </div>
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
        {/* Main Golden Beam from bottom-left through lens flare up to Band 2 upper edge */}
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
        {/* Pulsing Intersection Node on Lens */}
        <circle
          data-hero-fade
          cx="688"
          cy="598"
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
          cx="688"
          cy="598"
          r="3.5"
          fill="#F3E5D5"
          stroke="#C8A763"
          strokeWidth="1.5"
        />
      </svg>

      {/* Corner & Band Technical Annotations (Desktop) */}
      <div
        data-hero-fade
        className="pointer-events-none absolute top-24 left-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="dark" label="REF 01 // 45.00°" />
      </div>

      {/* CREATIVE MEDIA label over Warm Ivory right of Band 1 */}
      <div
        data-hero-fade
        className="pointer-events-none absolute top-[18%] right-[11%] z-30 hidden lg:flex items-center gap-3"
      >
        <span className="h-[1px] w-7 bg-[var(--color-charcoal)]/30" />
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)]/85 leading-snug">
          CREATIVE
          <br />
          MEDIA
        </span>
      </div>

      {/* TECHNOLOGY SOLUTIONS label inside Band 2 */}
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

      {/* Main Content Container */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN: Original Editorial Typography & Play Trigger */}
          <div className="lg:col-span-6 relative z-30 pt-4 lg:pt-0">
            <div data-hero-eyebrow className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[var(--color-gold)]" />
              <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[var(--color-charcoal)]/80">
                CREATIVE × TECHNOLOGY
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
              className="mt-6 max-w-md text-[15px] sm:text-base font-medium tracking-[-0.01em] text-[var(--color-ink)]/85"
            >
              Creative Media × Technology Solutions
            </p>

            {/* Animated Circular Play Button + Watch Our Approach */}
            <div data-hero-fade className="mt-9 flex items-center gap-5">
              <button
                type="button"
                onClick={openApproachModal}
                aria-label="Watch our approach"
                className="group relative flex items-center gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] cursor-pointer"
              >
                <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
                  {/* Rotating Technical Ring */}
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

                  {/* Inner Core Button */}
                  <span className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[var(--color-charcoal)]/80 bg-[var(--color-charcoal)] text-[var(--color-ivory)] transition-all duration-300 group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-charcoal)]">
                    <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
                  </span>
                </span>

                <span className="flex flex-col">
                  <span className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                    WATCH OUR APPROACH
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-charcoal)]/55">
                    00:45 STUDIO TRAJECTORY REEL
                  </span>
                </span>
              </button>
            </div>

            {/* Technical Coordinates Footer Strip on Hero Left */}
            <div
              data-hero-fade
              className="mt-12 hidden sm:flex items-center gap-6 border-t border-[var(--color-charcoal)]/12 pt-4 max-w-md font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/55"
            >
              <span>ANGLE 45.0°</span>
              <span className="h-2.5 w-[1px] bg-[var(--color-charcoal)]/20" />
              <span>FILM + DIGITAL SYSTEMS</span>
            </div>
          </div>

          {/* MOBILE / TABLET 2-SLANTED-PANEL COMPOSITION */}
          <div className="lg:hidden relative h-[360px] sm:h-[440px] w-full overflow-hidden border border-[var(--color-charcoal)]/12">
            {/* Mobile Slant 1: Creative Media */}
            <div
              style={{
                clipPath: "polygon(24% 0%, 58% 0%, 34% 100%, 0% 100%)",
              }}
              className="absolute inset-0 overflow-hidden bg-[var(--color-charcoal)]"
            >
              <Image
                src="/images/hero-camera.jpg"
                alt="Professional cinema camera with anamorphic prime lens"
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
                alt="Minimalist laptop displaying architectural digital interface"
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
                data-hero-trajectory
                x1="0"
                y1="360"
                x2="400"
                y2="43"
                stroke="#B69553"
                strokeWidth="1.6"
                strokeDasharray="1800"
                strokeDashoffset="0"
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
