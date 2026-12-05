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
          duration: 0.55,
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
          "-=0.35"
        )
        // 2. Nav & eyebrow entrance
        .fromTo(
          "[data-hero-nav]",
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-eyebrow]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.4"
        )
        // 3. Headline line-by-line reveal
        .fromTo(
          "[data-hero-line]",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.11 },
          "-=0.35"
        )
        // 4. Full-height slanted image bands clip-path reveal
        .fromTo(
          "[data-hero-panel='1']",
          { clipPath: "polygon(72% 0%, 85% 0%, 85% 0%, 72% 0%)", opacity: 0.4 },
          {
            clipPath: "polygon(72% 0%, 85% 0%, 57% 100%, 41% 100%)",
            opacity: 1,
            duration: 1.0,
          },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-panel='2']",
          { clipPath: "polygon(100% 15%, 100% 15%, 100% 100%, 100% 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(100% 15%, 100% 100%, 59% 100%)",
            opacity: 1,
            duration: 0.95,
          },
          "-=0.75"
        )
        // 5. Golden trajectory line draw across hero
        .fromTo(
          "[data-hero-trajectory]",
          { strokeDashoffset: 2000 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power3.inOut" },
          "-=0.65"
        )
        // 6. Subtitle, play CTA & technical annotations
        .fromTo(
          "[data-hero-fade]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          "-=0.7"
        );
    }, section);

    // Subtle mouse parallax for desktop viewports
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    let cleanupMouse: (() => void) | undefined;

    if (isDesktop && !prefersReducedMotion) {
      const q1X = layer1Ref.current ? gsap.quickTo(layer1Ref.current, "x", { duration: 0.9, ease: "power3.out" }) : null;
      const q1Y = layer1Ref.current ? gsap.quickTo(layer1Ref.current, "y", { duration: 0.9, ease: "power3.out" }) : null;
      const q2X = layer2Ref.current ? gsap.quickTo(layer2Ref.current, "x", { duration: 0.95, ease: "power3.out" }) : null;
      const q2Y = layer2Ref.current ? gsap.quickTo(layer2Ref.current, "y", { duration: 0.95, ease: "power3.out" }) : null;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        q1X?.(nx * -14);
        q1Y?.(ny * -10);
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
      {/* Pre-reveal Warm Ivory Architectural Curtain (prevents initial hydration pop) */}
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

      {/* Thin Architectural Framing Lines + Measurement Ruler Ticks */}
      <div
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[var(--color-charcoal)]/10 hidden lg:block z-20"
        aria-hidden="true"
      >
        <div className="absolute -top-2.5 left-1/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <div className="absolute -top-2.5 left-1/2 h-3 w-[1px] bg-[var(--color-gold)]/75" />
        <div className="absolute -top-2.5 left-3/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--color-charcoal)]/45">
          45°00&apos;N // 00°45&apos;E • SCALE 1:1
        </span>
      </div>

      {/* DESKTOP FULL-BLEED 2 SLANTED DIAGONAL IMAGE BANDS (Extending behind Navbar to top & bottom edges) */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block z-10"
        aria-hidden="true"
      >
        {/* Slanted Band 1: Creative Media (Full height from top behind navbar to bottom) */}
        <div
          data-hero-panel="1"
          style={{
            clipPath: "polygon(72% 0%, 85% 0%, 57% 100%, 41% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-charcoal)]"
        >
          <div ref={layer1Ref} className="relative h-full w-full scale-[1.03]">
            {/* Top Mountain Ridge sized specifically to sit inside the slanted band */}
            <div className="absolute top-0 left-[41%] w-[45%] h-[52%] overflow-hidden">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Atmospheric mountain ridge under twilight mist"
                fill
                priority
                sizes="45vw"
                className="object-cover object-center photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/35 mix-blend-color" />
            </div>

            {/* Center/Lower Cinema Camera Lens sized cleanly inside the slanted band */}
            <div
              className="absolute bottom-0 left-[39%] w-[46%] h-[74%] overflow-hidden"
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
                sizes="46vw"
                className="object-cover object-[48%_46%] photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/20 mix-blend-color" />
            </div>
          </div>
        </div>

        {/* Slanted Band 2: Technology Solutions (Full right/bottom diagonal wedge) */}
        <div
          data-hero-panel="2"
          style={{
            clipPath: "polygon(100% 15%, 100% 100%, 59% 100%)",
          }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-technology)]"
        >
          <div ref={layer2Ref} className="relative h-full w-full scale-[1.03]">
            <div className="absolute bottom-0 right-0 w-[44%] h-[86%] overflow-hidden">
              <Image
                src="/images/hero-laptop.jpg"
                alt="Minimalist laptop displaying architectural digital interface"
                fill
                priority
                sizes="44vw"
                className="object-cover object-[58%_54%] photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/42 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-ink)]/45 via-transparent to-[var(--color-technology-light)]/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Diagonal Golden Trajectory SVG across Desktop Hero (passing cleanly along Band 2 seam) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full z-20 hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          data-hero-trajectory
          x1="252"
          y1="900"
          x2="1440"
          y2="135"
          stroke="#B69553"
          strokeWidth="1.6"
          strokeDasharray="2000"
          strokeDashoffset="0"
        />
        <circle
          data-hero-fade
          cx="252"
          cy="900"
          r="3.5"
          fill="#B69553"
        />
        <circle
          data-hero-fade
          cx="676"
          cy="626"
          r="9"
          fill="none"
          stroke="#B69553"
          strokeWidth="1"
          strokeOpacity="0.45"
        >
          <animate
            attributeName="r"
            values="5;14;5"
            dur="3.8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            values="0.55;0;0.55"
            dur="3.8s"
            repeatCount="indefinite"
          />
        </circle>
        <circle
          data-hero-fade
          cx="676"
          cy="626"
          r="3.5"
          fill="#F3E5D5"
          stroke="#B69553"
          strokeWidth="1.5"
        />
        <circle
          data-hero-fade
          cx="1440"
          cy="135"
          r="3.5"
          fill="#B69553"
        />
      </svg>

      {/* Corner Technical Annotations & Crosshairs (Desktop) */}
      <div
        data-hero-fade
        className="pointer-events-none absolute top-24 left-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="dark" label="REF 01 // 45.00°" />
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute top-[18%] right-[7%] z-30 hidden lg:flex items-center gap-2 bg-[var(--color-ivory)]/92 backdrop-blur-sm border border-[var(--color-charcoal)]/20 px-3 py-1.5 shadow-sm"
      >
        <span className="h-1.5 w-1.5 bg-[var(--color-creative)]" />
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)]">
          CREATIVE MEDIA
        </span>
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-[12%] right-[5%] z-30 hidden lg:flex items-center gap-2 bg-[var(--color-ink)]/92 backdrop-blur-sm border border-[var(--color-gold)]/40 px-3 py-1.5 shadow-md"
      >
        <span className="h-1.5 w-1.5 bg-[var(--color-technology-light)]" />
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-ivory)]">
          TECHNOLOGY SOLUTIONS
        </span>
      </div>

      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-9 right-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="gold" label="TRAJECTORY VECTOR 45°" />
      </div>

      {/* Main Grid Container */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN: Editorial Typography & Play Trigger (Exact previous design) */}
          <div className="lg:col-span-6 relative z-30 pt-4 lg:pt-0">
            <div
              data-hero-eyebrow
              className="mb-6 flex items-center gap-3"
            >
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
