"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  DOMAINS,
  type DomainItem,
} from "@/data/siteData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

function DomainDetailContent({ domain }: { domain: DomainItem }) {
  const { openContactDrawer } = useSite();
  const isCreative = domain.id === "creative";
  const otherDomain = DOMAINS.find((d) => d.id !== domain.id) ?? DOMAINS[0];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[var(--color-ivory)]">
      <main>
        <section
          className={`relative overflow-hidden paper-grain pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-[var(--color-charcoal)]/15 ${
            isCreative ? "bg-domain-hero-creative" : "bg-domain-hero-tech"
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0 architectural-grid opacity-60"
            aria-hidden="true"
          />

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="540"
              y1="760"
              x2="1300"
              y2="0"
              stroke={isCreative ? "rgba(182,149,83,0.34)" : "rgba(72,87,109,0.32)"}
              strokeWidth="1.25"
            />
            <line
              x1="760"
              y1="760"
              x2="1440"
              y2="80"
              stroke="rgba(23,24,27,0.08)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <circle
              cx="1020"
              cy="380"
              r="290"
              stroke={isCreative ? "rgba(23,24,27,0.08)" : "rgba(72,87,109,0.14)"}
              strokeWidth="1"
            />
            <circle
              cx="1020"
              cy="380"
              r="210"
              stroke="rgba(182,149,83,0.22)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/#domains"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Domains</span>
              </Link>

              <CrosshairMarker
                variant="dark"
                label={`${domain.index} // ${isCreative ? "Creative Media" : "Technology Solutions"}`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-[var(--color-charcoal)]/75">
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: domain.accentColor }}
                  />
                  {domain.index} / {isCreative ? "Creative Media" : "Technology Solutions"}
                </div>

                <h1 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.03em] leading-[0.98] text-[clamp(1.75rem,3.1vw,2.65rem)]">
                  {domain.headline}
                </h1>

                <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-[var(--color-ink)]/85">
                  {domain.description}
                </p>

                <blockquote className="mt-7 max-w-lg border-l-2 border-[var(--color-gold)] pl-5">
                  <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--color-charcoal)]/80">
                    {domain.philosophyNote}
                  </p>
                </blockquote>

                <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => openContactDrawer(domain.label)}
                    className="btn-trapezium cta-arrow-trigger w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                  >
                    <span>Discuss {isCreative ? "Creative Media" : "Technology"}</span>
                    <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                  </button>

                  <Link
                    href={`/domains/${otherDomain.slug}`}
                    className="btn-trapezium cta-arrow-trigger w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--color-paper)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors"
                  >
                    <span>Switch to {otherDomain.index}</span>
                    <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="split-diagonal-right relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden bg-[var(--color-ink)] shadow-2xl">
                  <Image
                    src={domain.image}
                    alt={domain.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover object-[center_36%] scale-[1.06] ${
                      isCreative
                        ? "photo-treatment-creative"
                        : "photo-treatment-tech"
                    }`}
                  />
                  <div
                    className="absolute inset-0 mix-blend-color opacity-45"
                    style={{ backgroundColor: domain.accentColor }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/55 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`relative overflow-hidden paper-grain text-[var(--color-charcoal)] py-20 lg:py-28 ${
            isCreative ? "bg-domain-deliver-creative" : "bg-domain-deliver-tech"
          }`}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="-120"
              y1="900"
              x2="780"
              y2="0"
              stroke={isCreative ? "rgba(182,149,83,0.24)" : "rgba(72,87,109,0.22)"}
              strokeWidth="1.2"
            />
            <line
              x1="620"
              y1="900"
              x2="1520"
              y2="0"
              stroke="rgba(23,24,27,0.07)"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <CrosshairMarker variant="dark" size={14} />
                  <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/75">
                    Capabilities Specification
                  </span>
                </div>
                <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
                  WHAT WE DELIVER<span className="text-[var(--color-gold)]">.</span>
                </h2>
              </div>

              <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-charcoal)]/70">
                {String(domain.serviceDetails.length).padStart(2, "0")} Core Services
              </span>
            </div>

            <div className="space-y-3">
              {domain.serviceDetails.map((service, idx) => (
                <div
                  key={service.title}
                  className="group relative border border-[var(--color-charcoal)]/14 bg-[var(--color-ivory)]/72 backdrop-blur-sm py-6 sm:py-7 px-5 sm:px-7 transition-all duration-300 hover:bg-[var(--color-ivory)] hover:border-[var(--color-charcoal)]/28"
                >
                  <span
                    className={`pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100 ${
                      isCreative ? "bg-[var(--color-gold)]" : "bg-[var(--color-technology)]"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center">
                    <div className="lg:col-span-5 flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs font-medium tracking-[0.12em] ${
                          isCreative ? "text-[#8A6D32]" : "text-[var(--color-technology)]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.015em] text-[var(--color-charcoal)]">
                        {service.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-ink)]/85">
                        {service.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <span
                        className={`inline-block font-mono text-xs tracking-[0.04em] ${
                          isCreative
                            ? "text-[var(--color-charcoal)]/70"
                            : "text-[var(--color-technology)]"
                        }`}
                      >
                        {service.focus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <InteractiveModals />
    </div>
  );
}

export function DomainDetailPage({ domain }: { domain: DomainItem }) {
  return (
    <AnimationProvider>
      <DomainDetailContent domain={domain} />
    </AnimationProvider>
  );
}
