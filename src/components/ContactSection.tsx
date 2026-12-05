"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function ContactSection() {
  const { prefersReducedMotion, openContactDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const emailAddress = "hello@45degrees.studio";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-connect-content]",
        { y: 26, opacity: 0 },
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
        "[data-connect-seam]",
        { strokeDashoffset: 700 },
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
        "[data-connect-parallax]",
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-ivory)] border-t border-[var(--color-ivory)]/10"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-connect-atmosphere"
        aria-hidden="true"
      />
      {/* Subtle Horizontal Horizon Rule */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[132px] h-[1px] bg-[var(--color-ivory)]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[600px] lg:min-h-[660px]">
          {/* LEFT: Deep Ink Copy & Contact Channels */}
          <div
            data-connect-content
            className="lg:col-span-6 flex flex-col justify-between px-6 md:px-10 lg:px-14 py-20 lg:py-28 relative z-20"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <CrosshairMarker variant="gold" size={14} />
                <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-ivory)]/70">
                  LET&apos;S CONNECT
                </span>
              </div>

              <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
                HAVE SOMETHING
                <br />
                IN MIND<span className="text-[var(--color-gold)]">?</span>
              </h2>

              <p className="mt-5 max-w-md text-[15px] sm:text-base text-[var(--color-ivory)]/80">
                Let&apos;s find the right direction.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => openContactDrawer("Creative × Technology")}
                  className="cta-arrow-trigger inline-flex items-center gap-3 bg-[var(--color-gold)] px-7 py-4 font-sans text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-ivory)] cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                </button>

                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/65">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
                  OPEN FOR SELECT PROJECTS
                </span>
              </div>
            </div>

            {/* Direct Email & Social Placeholders */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[var(--color-ivory)]/15 pt-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/45">
                  DIRECT INQUIRIES
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="font-mono text-xs sm:text-sm text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {emailAddress}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-7 w-7 items-center justify-center border border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/70 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {copied && (
                  <span className="mt-1 block font-mono text-[10px] text-[var(--color-gold)]">
                    Copied to clipboard
                  </span>
                )}
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/45">
                  CHANNELS
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.12em]">
                  {[
                    { name: "Instagram", href: "#contact" },
                    { name: "LinkedIn", href: "#contact" },
                    { name: "Vimeo", href: "#contact" },
                    { name: "GitHub", href: "#contact" },
                  ].map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        onClick={(e) => {
                          e.preventDefault();
                          openContactDrawer(`Connect via ${social.name}`);
                        }}
                        className="inline-flex items-center gap-1 text-[var(--color-ivory)]/80 hover:text-[var(--color-gold)] transition-colors"
                      >
                        <span>{social.name}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT: Dramatic Diagonal Architectural & Sky Photography */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full overflow-hidden">
            {/* Diagonal Gold Seam */}
            <svg
              className="pointer-events-none absolute inset-0 z-20 h-full w-full hidden lg:block"
              viewBox="0 0 720 660"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                data-connect-seam
                x1="120"
                y1="0"
                x2="0"
                y2="660"
                stroke="#B69553"
                strokeWidth="1.6"
                strokeDasharray="700"
                strokeDashoffset="0"
              />
              <circle cx="60" cy="330" r="3.5" fill="#1A1F26" stroke="#B69553" strokeWidth="1.5" />
            </svg>

            <div
              className="split-diagonal-right relative h-full w-full min-h-[380px] lg:min-h-[660px] overflow-hidden bg-[var(--color-charcoal)]"
            >
              <div data-connect-parallax className="absolute -inset-6 overflow-hidden">
                <Image
                  src="/images/connect-sky.jpg"
                  alt="Modernist glass architectural spire against deep twilight sky"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover photo-treatment-tech"
                />
              </div>

              <div className="absolute inset-0 bg-[var(--color-technology)]/32 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink)]/75 via-[var(--color-ink)]/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/70 via-transparent to-transparent" />

              <div className="absolute top-8 right-8 z-20">
                <CrosshairMarker variant="gold" label="TRAJECTORY READY" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
