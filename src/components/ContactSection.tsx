"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function ContactSection() {
  const { prefersReducedMotion, openContactDrawer } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const emailAddress = "creativemedia45d@gmail.com";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-connect-content]",
        { y: 24, opacity: 0 },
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
      style={{
        backgroundColor: "#111317",
        backgroundImage:
          "radial-gradient(ellipse 58% 55% at 78% 30%, rgba(182, 149, 83, 0.14), transparent 62%), radial-gradient(ellipse 50% 60% at 15% 82%, rgba(72, 87, 109, 0.18), transparent 64%), linear-gradient(145deg, #111317 0%, #171A21 52%, #0E1014 100%)",
      }}
      className="relative overflow-hidden text-[var(--color-ivory)] border-t border-[var(--color-ivory)]/12 py-16 sm:py-20 lg:py-28"
    >
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-3/4 opacity-85"
        viewBox="0 0 1000 620"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="340"
          y1="620"
          x2="960"
          y2="0"
          stroke="rgba(182, 149, 83, 0.24)"
          strokeWidth="1.2"
        />
        <circle
          cx="760"
          cy="310"
          r="250"
          stroke="rgba(243, 229, 213, 0.06)"
          strokeWidth="1"
        />
        <circle
          cx="760"
          cy="310"
          r="175"
          stroke="rgba(182, 149, 83, 0.16)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          data-connect-content
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="gold" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-ivory)]/75">
                Let&apos;s Connect
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
              HAVE SOMETHING
              <br />
              IN MIND<span className="text-[var(--color-gold)]">?</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] sm:text-base leading-relaxed text-[var(--color-ivory)]/78">
              Tell us what you&apos;re planning—from flagship films and brand storytelling to websites and tailored software built for your team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openContactDrawer("Creative × Technology")}
                className="cta-arrow-trigger w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-lg bg-[var(--color-gold)] px-8 py-4 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-ivory)] cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.04em] text-[var(--color-ivory)]/70">
                <span className="h-2 w-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
                Available for new projects
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto max-w-lg lg:ml-auto rounded-2xl border border-[var(--color-ivory)]/14 bg-[#181B22]/85 backdrop-blur-md p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.45)] divide-y divide-[var(--color-ivory)]/12">
              <div className="pb-6">
                <span className="block font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55">
                  Direct Inquiries
                </span>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="inline-flex items-center gap-2.5 break-all text-sm sm:text-lg font-medium normal-case text-[var(--color-ivory)] hover:text-[var(--color-gold-bright)] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[var(--color-gold)] flex-shrink-0" />
                    <span>{emailAddress}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-ivory)]/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--color-ivory)]/80 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55">
                  Channels
                </span>
                <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
                  {[
                    { name: "Instagram", href: "#contact" },
                    { name: "LinkedIn", href: "#contact" },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      onClick={(e) => {
                        e.preventDefault();
                        openContactDrawer(`Connect via ${social.name}`);
                      }}
                      className="inline-flex items-center gap-1 text-[var(--color-ivory)]/85 hover:text-[var(--color-gold-bright)] transition-colors"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex items-center justify-between gap-4 text-xs text-[var(--color-ivory)]/65">
                <span>Typical response</span>
                <span className="font-medium text-[var(--color-gold-bright)]">
                  Within 24 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
