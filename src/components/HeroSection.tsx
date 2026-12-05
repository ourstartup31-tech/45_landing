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
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);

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
        // 4. Diagonal image panels clip-path reveal
        .fromTo(
          "[data-hero-panel='1']",
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(14% 0, 100% 0, 82% 100%, 0% 100%)",
            opacity: 1,
            duration: 0.95,
          },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-panel='2']",
          { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(18% 0, 100% 0, 84% 100%, 0% 100%)",
            opacity: 1,
            duration: 0.9,
          },
          "-=0.72"
        )
        .fromTo(
          "[data-hero-panel='3']",
          { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(16% 0, 100% 0, 86% 100%, 0% 100%)",
            opacity: 1,
            duration: 0.9,
          },
          "-=0.72"
        )
        .fromTo(
          "[data-hero-panel='4']",
          { clipPath: "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)", opacity: 0.4 },
          {
            clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0% 100%)",
            opacity: 1,
            duration: 0.85,
          },
          "-=0.7"
        )
        // 5. Golden trajectory line draw across hero
        .fromTo(
          "[data-hero-trajectory]",
          { strokeDashoffset: 1800 },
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
      const q2X = layer2Ref.current ? gsap.quickTo(layer2Ref.current, "x", { duration: 0.85, ease: "power3.out" }) : null;
      const q2Y = layer2Ref.current ? gsap.quickTo(layer2Ref.current, "y", { duration: 0.85, ease: "power3.out" }) : null;
      const q3X = layer3Ref.current ? gsap.quickTo(layer3Ref.current, "x", { duration: 0.95, ease: "power3.out" }) : null;
      const q3Y = layer3Ref.current ? gsap.quickTo(layer3Ref.current, "y", { duration: 0.95, ease: "power3.out" }) : null;
      const q4X = layer4Ref.current ? gsap.quickTo(layer4Ref.current, "x", { duration: 1.0, ease: "power3.out" }) : null;
      const q4Y = layer4Ref.current ? gsap.quickTo(layer4Ref.current, "y", { duration: 1.0, ease: "power3.out" }) : null;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        q1X?.(nx * -14);
        q1Y?.(ny * -10);
        q2X?.(nx * 18);
        q2Y?.(ny * 14);
        q3X?.(nx * -22);
        q3Y?.(ny * 16);
        q4X?.(nx * 12);
        q4Y?.(ny * -14);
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
      className="relative min-h-screen overflow-hidden bg-[var(--color-ivory)] paper-grain pt-24 pb-12 lg:pt-28 lg:pb-14 flex items-center"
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
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[var(--color-charcoal)]/10 hidden lg:block"
        aria-hidden="true"
      >
        <div className="absolute -top-2.5 left-1/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <div className="absolute -top-2.5 left-1/2 h-3 w-[1px] bg-[var(--color-gold)]/75" />
        <div className="absolute -top-2.5 left-3/4 h-2 w-[1px] bg-[var(--color-charcoal)]/25" />
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--color-charcoal)]/45">
          45°00&apos;N // 00°45&apos;E • SCALE 1:1
        </span>
      </div>

      {/* Diagonal Golden Trajectory SVG across Desktop Hero */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full z-20 hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          data-hero-trajectory
          x1="48"
          y1="860"
          x2="1392"
          y2="46"
          stroke="#B69553"
          strokeWidth="1.4"
          strokeDasharray="1800"
          strokeDashoffset="0"
        />
        <circle
          data-hero-fade
          cx="48"
          cy="860"
          r="3.5"
          fill="#B69553"
        />
        <circle
          data-hero-fade
          cx="720"
          cy="453"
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
          cx="720"
          cy="453"
          r="3.5"
          fill="#F3E5D5"
          stroke="#B69553"
          strokeWidth="1.5"
        />
        <circle
          data-hero-fade
          cx="1392"
          cy="46"
          r="3.5"
          fill="#B69553"
        />
      </svg>

      {/* Corner Technical Annotations & Crosshairs */}
      <div
        data-hero-fade
        className="pointer-events-none absolute top-24 left-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="dark" label="REF 01 // 45.00°" />
      </div>
      <div
        data-hero-fade
        className="pointer-events-none absolute bottom-9 right-10 z-20 hidden lg:flex items-center gap-3"
      >
        <CrosshairMarker variant="gold" label="TRAJECTORY VECTOR 45°" />
      </div>

      {/* Main Grid Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN: Editorial Typography & Play Trigger */}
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

          {/* RIGHT COLUMN: Overlapping Asymmetric Diagonal Collage */}
          <div className="lg:col-span-6 relative h-[400px] sm:h-[520px] lg:h-[620px] w-full">
            {/* Mobile-only Crisp Diagonal Golden Trajectory */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full z-30 lg:hidden"
              viewBox="0 0 400 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                data-hero-trajectory
                x1="12"
                y1="388"
                x2="388"
                y2="12"
                stroke="#B69553"
                strokeWidth="1.5"
                strokeDasharray="1800"
                strokeDashoffset="0"
              />
              <circle cx="12" cy="388" r="3" fill="#B69553" />
              <circle cx="388" cy="12" r="3" fill="#B69553" />
            </svg>
            {/* Layer 1: Mountain Landscape (Upper Back, Muted Lavender-Grey Treatment) */}
            <div
              ref={layer1Ref}
              data-hero-panel="1"
              style={{
                clipPath: "polygon(14% 0, 100% 0, 82% 100%, 0% 100%)",
              }}
              className="absolute top-0 left-[2%] sm:left-[6%] w-[72%] h-[54%] overflow-hidden bg-[var(--color-creative)]/30 shadow-xl"
            >
              <Image
                src="/images/hero-landscape.jpg"
                alt="Atmospheric mountain ridge under twilight mist"
                fill
                priority
                sizes="(max-width: 1024px) 75vw, 38vw"
                className="object-cover photo-treatment-creative scale-105"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/25 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/35 via-transparent to-transparent" />
              <span className="absolute top-3 left-[18%] font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/75">
                01 // HORIZON
              </span>
            </div>

            {/* Layer 2: Cinema Camera & Lens (Primary Creative Panel) */}
            <div
              ref={layer2Ref}
              data-hero-panel="2"
              style={{
                clipPath: "polygon(18% 0, 100% 0, 84% 100%, 0% 100%)",
              }}
              className="absolute top-[16%] left-[22%] sm:left-[24%] w-[74%] h-[48%] overflow-hidden bg-[var(--color-charcoal)] shadow-2xl z-10"
            >
              <Image
                src="/images/hero-camera.jpg"
                alt="Professional cinema camera with anamorphic prime lens"
                fill
                priority
                sizes="(max-width: 1024px) 75vw, 40vw"
                className="object-cover photo-treatment-creative"
              />
              <div className="absolute inset-0 bg-[var(--color-creative)]/15 mix-blend-color" />
              <div className="absolute inset-0 border border-[var(--color-ivory)]/15" />
              <span className="absolute bottom-3 left-5 font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/70">
                02 // OPTICS
              </span>
            </div>

            {/* Layer 3: Digital Interface Laptop (Technology Panel) */}
            <div
              ref={layer3Ref}
              data-hero-panel="3"
              style={{
                clipPath: "polygon(16% 0, 100% 0, 86% 100%, 0% 100%)",
              }}
              className="absolute bottom-[10%] left-0 sm:left-[2%] w-[64%] h-[44%] overflow-hidden bg-[var(--color-technology)] shadow-2xl z-20"
            >
              <Image
                src="/images/hero-laptop.jpg"
                alt="Minimalist laptop displaying architectural digital interface"
                fill
                priority
                sizes="(max-width: 1024px) 65vw, 32vw"
                className="object-cover photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/28 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-ink)]/45 via-transparent to-transparent" />
              <span className="absolute top-3 left-[20%] font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/75">
                03 // SYSTEMS
              </span>
            </div>

            {/* Layer 4: Architectural Technology Structure (Bottom Right Anchor) */}
            <div
              ref={layer4Ref}
              data-hero-panel="4"
              style={{
                clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0% 100%)",
              }}
              className="absolute bottom-0 right-0 w-[56%] h-[42%] overflow-hidden bg-[var(--color-ink)] shadow-2xl z-10"
            >
              <Image
                src="/images/hero-architecture.jpg"
                alt="45-degree modernist concrete and glass facade against slate sky"
                fill
                priority
                sizes="(max-width: 1024px) 58vw, 30vw"
                className="object-cover photo-treatment-tech"
              />
              <div className="absolute inset-0 bg-[var(--color-technology)]/22 mix-blend-color" />
              <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/75">
                04 // STRUCTURE
              </span>
            </div>

            {/* Technical Collage Labels */}
            <div
              data-hero-fade
              className="absolute top-[11%] right-[3%] z-30 flex items-center gap-2 bg-[var(--color-ivory)]/92 backdrop-blur-sm border border-[var(--color-charcoal)]/20 px-3 py-1.5 shadow-sm"
            >
              <span className="h-1.5 w-1.5 bg-[var(--color-creative)]" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)]">
                CREATIVE MEDIA
              </span>
            </div>

            <div
              data-hero-fade
              className="absolute bottom-[5%] left-[22%] sm:left-[40%] z-30 flex items-center gap-2 bg-[var(--color-ink)]/92 backdrop-blur-sm border border-[var(--color-gold)]/40 px-3 py-1.5 shadow-md"
            >
              <span className="h-1.5 w-1.5 bg-[var(--color-technology-light)]" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-ivory)]">
                TECHNOLOGY SOLUTIONS
              </span>
            </div>

            {/* Floating Crosshair Marker on Collage */}
            <div
              data-hero-fade
              className="absolute top-[52%] left-[12%] z-30 hidden sm:block"
            >
              <CrosshairMarker variant="gold" size={18} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
