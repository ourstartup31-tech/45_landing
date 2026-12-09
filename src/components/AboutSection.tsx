"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BrushHighlightStroke, CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function AboutSection() {
  const { prefersReducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-copy]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-about-image-panel]",
        { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
        {
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
          duration: 1.05,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-about-seam]",
        { strokeDashoffset: 720 },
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

      gsap.fromTo(
        "[data-about-metric]",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-about-parallax]",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-ivory)] paper-grain border-t border-[var(--color-charcoal)]/12"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[64%] bg-[var(--color-paper)]/55"
        style={{
          clipPath: "polygon(0 0, 58% 0, 26% 100%, 0 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[640px]">
          <div
            data-about-copy
            className="lg:col-span-6 flex flex-col justify-between px-6 md:px-10 lg:px-14 py-14 sm:py-20 lg:py-24"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <CrosshairMarker variant="dark" size={14} />
                <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/75">
                  About 45°
                </span>
              </div>

              <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
                A CREATIVE
                <br />
                TECHNOLOGY
                <br />
                COMPANY<span className="text-[var(--color-gold)]">.</span>
              </h2>

              <p className="mt-6 max-w-md text-[15px] sm:text-base leading-relaxed text-[var(--color-ink)]/85">
                We study problems from every angle, pair creative direction with custom technology, and craft work people understand, feel, and remember.
              </p>

              <blockquote className="mt-8 border-l-2 border-[var(--color-gold)] pl-5 max-w-md">
                <p className="font-mono text-xs sm:text-[13px] leading-relaxed tracking-[0.02em] text-[var(--color-charcoal)]/85">
                  &ldquo;45° = studied decisions + deliberate execution. The scope adapts to a client; the standard cannot.&rdquo;
                </p>
              </blockquote>

              <div className="mt-9 grid grid-cols-3 gap-4 max-w-md border-t border-[var(--color-charcoal)]/12 pt-5">
                <div data-about-metric>
                  <span className="font-display text-2xl font-semibold text-[var(--color-charcoal)]">
                    02
                  </span>
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/60">
                    Disciplines
                  </p>
                </div>
                <div data-about-metric>
                  <span className="font-display text-2xl font-semibold text-[var(--color-charcoal)]">
                    04
                  </span>
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/60">
                    Stages
                  </p>
                </div>
                <div data-about-metric>
                  <span className="font-display text-2xl font-semibold text-[var(--color-gold)]">
                    45°
                  </span>
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/60">
                    Trajectory
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-charcoal)]/12 pt-7">
              <Link
                href="/about"
                className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-3 bg-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-ivory)] transition-colors duration-300 hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)]"
              >
                <span>Know More</span>
                <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
              </Link>

              <span className="relative inline-block px-3 py-1">
                <BrushHighlightStroke className="absolute -inset-x-2 -inset-y-1 z-0 h-[calc(100%+8px)] w-[calc(100%+16px)]" />
                <span className="relative z-10 font-mono text-xs font-medium tracking-[0.06em] text-[var(--color-charcoal)]">
                  Precision · Clarity · Craft
                </span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden">
            <svg
              className="pointer-events-none absolute inset-0 z-20 h-full w-full hidden lg:block"
              viewBox="0 0 720 680"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                data-about-seam
                x1="108"
                y1="0"
                x2="0"
                y2="680"
                stroke="#B69553"
                strokeWidth="1.8"
                strokeDasharray="720"
                strokeDashoffset="0"
              />
              <circle cx="54" cy="340" r="4" fill="#F3E5D5" stroke="#B69553" strokeWidth="1.5" />
            </svg>

            <div
              data-about-image-panel
              className="split-diagonal-right relative h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[640px] overflow-hidden bg-[var(--color-charcoal)]"
            >
              <div data-about-parallax className="absolute -inset-6 overflow-hidden">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Creative director and software technologist collaborating in a sunlit loft studio alongside a cinema camera rig, color-grading display, and system architecture laptop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[56%_center]"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-charcoal)]/60 via-transparent to-transparent" />

              <div className="absolute bottom-8 right-8 z-20 border border-[var(--color-ivory)]/25 bg-[var(--color-charcoal)]/65 backdrop-blur-sm px-4 py-2.5">
                <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold)]">
                  Studio Perspective
                </p>
                <p className="mt-0.5 font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]">
                  Design × Engineering × Film
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
