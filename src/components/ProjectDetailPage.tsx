"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import {
  DOMAINS,
  PROJECTS,
  type ProjectItem,
} from "@/data/siteData";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";

function ProjectDetailContent({ project }: { project: ProjectItem }) {
  const { openContactDrawer } = useSite();
  const isCreative = project.category === "CREATIVE MEDIA";
  const matchedDomain =
    DOMAINS.find((d) => d.label === project.category) ?? DOMAINS[0];
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);

  const backdropStyle = isCreative
    ? {
        backgroundColor: "#111216",
        backgroundImage:
          "radial-gradient(ellipse 62% 56% at 80% 24%, rgba(182, 149, 83, 0.14), transparent 62%), radial-gradient(ellipse 52% 60% at 14% 85%, rgba(161, 159, 169, 0.14), transparent 64%), linear-gradient(145deg, #111216 0%, #19181D 52%, #0E0F13 100%)",
      }
    : {
        backgroundColor: "#0F141B",
        backgroundImage:
          "radial-gradient(ellipse 62% 56% at 80% 24%, rgba(84, 103, 131, 0.24), transparent 62%), radial-gradient(ellipse 52% 60% at 14% 85%, rgba(182, 149, 83, 0.1), transparent 64%), linear-gradient(145deg, #0F141B 0%, #16202D 52%, #0C1016 100%)",
      };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0E1014] text-[var(--color-ivory)]">
      <main>
        <section
          style={backdropStyle}
          className="relative overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-24"
        >
          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-5">
              <Link
                href="/#work"
                aria-label="Back to Selected Work"
                className="group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/80 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              </Link>

              <div className="flex items-center gap-4 font-mono text-xs tracking-[0.06em]">
                <span className="inline-flex items-center gap-2 text-[var(--color-ivory)]/80">
                  <span
                    className="h-1.5 w-1.5 rotate-45"
                    style={{ backgroundColor: matchedDomain.accentColor }}
                  />
                  {isCreative ? "Creative Media" : "Technology Solutions"}
                </span>
                <span className="text-[var(--color-ivory)]/25">|</span>
                <span className="text-[var(--color-gold)]">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)] mb-3">
                  {project.subtitle}
                </p>

                <h1 className="font-display font-bold uppercase text-[var(--color-ivory)] tracking-[-0.03em] leading-[0.98] text-[clamp(1.75rem,3vw,2.55rem)]">
                  {project.title}
                </h1>

                <p className="mt-5 max-w-lg text-[15px] sm:text-base leading-relaxed text-[var(--color-ivory)]/82">
                  {project.description}
                </p>

                <blockquote className="mt-6 max-w-lg border-l-2 border-[var(--color-gold)] pl-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-ivory)]/72">
                    {project.trajectoryNote}
                  </p>
                </blockquote>

                <div className="mt-8 rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] backdrop-blur-sm p-5 sm:p-6">
                  <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55 mb-3.5">
                    Scope &amp; Deliverables
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[var(--color-ivory)]/90"
                      >
                        <Check className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-[var(--color-gold)]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openContactDrawer(project.category)}
                    className="cta-arrow-trigger inline-flex items-center gap-2.5 rounded-lg bg-[var(--color-gold)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
                  >
                    <span>Start Similar Brief</span>
                    <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                  </button>

                  <Link
                    href={`/domains/${matchedDomain.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-ivory)]/25 bg-white/[0.03] px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ivory)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    <span>
                      Explore {isCreative ? "Creative Media" : "Technology"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-2xl">
                  <div
                    style={{
                      clipPath:
                        "polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%)",
                    }}
                    className="relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-2xl overflow-hidden border border-[var(--color-ivory)]/15 bg-[#121418] shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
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
                      className="absolute inset-0 mix-blend-color opacity-35"
                      style={{ backgroundColor: matchedDomain.accentColor }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F13]/85 via-transparent to-transparent" />

                    <svg
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="88"
                        y1="0"
                        x2="100"
                        y2="12"
                        stroke="#C8A763"
                        strokeWidth="0.6"
                      />
                    </svg>

                    <div className="absolute inset-x-5 bottom-4 z-10 flex items-center justify-between text-xs text-[var(--color-ivory)]/75">
                      <span className="font-mono">{project.code}</span>
                      <span className="font-mono text-[var(--color-gold-bright)]">
                        {isCreative ? "Creative Media" : "Technology Solutions"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
