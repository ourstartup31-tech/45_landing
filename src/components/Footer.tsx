"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function Footer() {
  const { openDomainDrawer } = useSite();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative bg-[var(--color-charcoal)] text-[var(--color-ivory)] border-t border-[var(--color-ivory)]/12">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--color-ivory)]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandMark inverted />
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-ivory)]/70">
              CREATIVE MEDIA × TECHNOLOGY SOLUTIONS
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-ivory)]/60">
              We study every angle, find the right trajectory and take ideas further.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)]">
              NAVIGATION
            </p>
            <ul className="space-y-2 font-mono text-xs tracking-[0.14em] uppercase">
              {[
                { label: "Domains", id: "domains" },
                { label: "Selected Work", id: "work" },
                { label: "45° Intersection", id: "intersection" },
                { label: "Our Approach", id: "approach" },
                { label: "Engagement Models", id: "engage" },
                { label: "About 45°", id: "about" },
                { label: "Common Questions", id: "faq" },
                { label: "Let's Connect", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)]">
              PRACTICE AREAS
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => openDomainDrawer("creative")}
                className="block text-left font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
              >
                01 / Creative Media &rarr;
              </button>
              <button
                type="button"
                onClick={() => openDomainDrawer("technology")}
                className="block text-left font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
              >
                02 / Technology Solutions &rarr;
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/45">
          <span>© 2026 45° — ALL TRAJECTORIES RESERVED.</span>
          <div className="flex items-center gap-6">
            <span>45.00° ANGLE // PRECISION BUILT</span>
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
