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
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <main>
        <section className="relative overflow-hidden bg-[var(--color-ivory)] paper-grain pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-[var(--color-charcoal)]/12">
          <div
            className="pointer-events-none absolute inset-0 architectural-grid"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/#domains"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Domains</span>
              </Link>

              <CrosshairMarker
                variant="dark"
                label={`${domain.index} // ${domain.label}`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="mb-5 inline-flex items-center gap-2.5 border border-[var(--color-charcoal)]/20 bg-[var(--color-paper)]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-charcoal)]">
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: domain.accentColor }}
                  />
                  {domain.index} / {domain.label}
                </div>

                <h1 className="font-display font-extrabold uppercase text-[var(--color-charcoal)] tracking-[-0.03em] leading-[0.98] text-[clamp(1.75rem,3.1vw,2.65rem)]">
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

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openContactDrawer(domain.label)}
                    className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                  >
                    <span>Discuss {domain.label}</span>
                    <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                  </button>

                  <Link
                    href={`/domains/${otherDomain.slug}`}
                    className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-2 bg-[var(--color-paper)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors"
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

        <section className="relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-ivory)] py-20 lg:py-28 border-t border-[var(--color-ivory)]/12">
          <div
            className="pointer-events-none absolute inset-0 bg-domains-pattern"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <CrosshairMarker variant="gold" size={14} />
                  <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-ivory)]/75">
                    CAPABILITIES SPECIFICATION
                  </span>
                </div>
                <h2 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
                  WHAT WE DELIVER<span className="text-[var(--color-gold)]">.</span>
                </h2>
              </div>

              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-gold)]">
                {String(domain.serviceDetails.length).padStart(2, "0")} CORE SERVICES
              </span>
            </div>

            <div className="border-t border-[var(--color-ivory)]/18">
              {domain.serviceDetails.map((service, idx) => (
                <div
                  key={service.title}
                  className="group relative border-b border-[var(--color-ivory)]/15 py-7 sm:py-8 px-2 sm:px-6 transition-colors duration-300 hover:bg-[var(--color-ink)]/75"
                >
                  <span
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center">
                    <div className="lg:col-span-5 flex items-baseline gap-5">
                      <span className="font-mono text-xs tracking-[0.2em] text-[var(--color-gold)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
                        {service.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-ivory)]/78">
                        {service.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <span className="inline-block border border-[var(--color-ivory)]/20 px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-gold)]">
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
