"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  DOMAINS,
  PROJECTS,
  type ProjectItem,
} from "@/data/siteData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

function ProjectDetailContent({ project }: { project: ProjectItem }) {
  const { openContactDrawer } = useSite();
  const isCreative = project.category === "CREATIVE MEDIA";
  const matchedDomain =
    DOMAINS.find((d) => d.label === project.category) ?? DOMAINS[0];
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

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
                href="/#work"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-charcoal)]/75 hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Selected Work</span>
              </Link>

              <CrosshairMarker
                variant="dark"
                label={project.category}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="mb-5 inline-flex items-center gap-2.5 border border-[var(--color-charcoal)]/20 bg-[var(--color-paper)]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-charcoal)]">
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: matchedDomain.accentColor }}
                  />
                  {project.subtitle}
                </div>

                <h1 className="font-display font-extrabold uppercase text-[var(--color-charcoal)] tracking-[-0.03em] leading-[0.98] text-[clamp(1.75rem,3vw,2.55rem)]">
                  {project.title}
                </h1>

                <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-[var(--color-ink)]/85">
                  {project.description}
                </p>

                <blockquote className="mt-7 max-w-lg border-l-2 border-[var(--color-gold)] pl-5">
                  <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--color-charcoal)]/80">
                    {project.trajectoryNote}
                  </p>
                </blockquote>

                <div className="mt-8 border-t border-[var(--color-charcoal)]/15 pt-5">
                  <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--color-charcoal)]/60 mb-3">
                    KEY DELIVERABLES
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {project.deliverables.map((item) => (
                      <span
                        key={item}
                        className="border border-[var(--color-charcoal)]/20 bg-[var(--color-paper)]/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--color-charcoal)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openContactDrawer(project.category)}
                    className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-2.5 bg-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                  >
                    <span>Start Similar Brief</span>
                    <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                  </button>

                  <Link
                    href={`/domains/${matchedDomain.slug}`}
                    className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-2 bg-[var(--color-paper)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors"
                  >
                    <span>Explore {matchedDomain.label}</span>
                    <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div
                  style={{
                    clipPath:
                      "polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%)",
                  }}
                  className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden bg-[var(--color-ink)] shadow-2xl"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover ${
                      isCreative
                        ? "photo-treatment-creative"
                        : "photo-treatment-tech"
                    }`}
                  />
                  <div
                    className="absolute inset-0 mix-blend-color opacity-45"
                    style={{ backgroundColor: matchedDomain.accentColor }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/55 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-ivory)] py-16 lg:py-20 border-t border-[var(--color-ivory)]/12">
          <div
            className="pointer-events-none absolute inset-0 bg-domains-pattern"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/60">
                NEXT PORTFOLIO CONCEPT
              </span>
              <Link
                href={`/work/${nextProject.id}`}
                className="cta-arrow-trigger mt-1 inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold uppercase text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors"
              >
                <span>{nextProject.title}</span>
                <ArrowUpRight className="cta-arrow-icon h-5 w-5 text-[var(--color-gold)]" />
              </Link>
            </div>

            <Link
              href="/#work"
              className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-3 bg-[var(--color-gold)] px-8 py-4 font-sans text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors"
            >
              <span>All Selected Work</span>
              <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <InteractiveModals />
    </div>
  );
}

export function ProjectDetailPage({ project }: { project: ProjectItem }) {
  return (
    <AnimationProvider>
      <ProjectDetailContent project={project} />
    </AnimationProvider>
  );
}
