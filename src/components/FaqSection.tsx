"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function FaqSection() {
  const { openContactDrawer } = useSite();
  const [openIndex, setOpenIndex] = useState<string | null>("01");

  const toggleItem = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[var(--color-paper)] paper-grain text-[var(--color-charcoal)] py-24 lg:py-32 border-t border-[var(--color-charcoal)]/15"
    >
      {/* Left Margin Vertical Index Rail */}
      <div
        className="pointer-events-none absolute inset-0 bg-faq-margin"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-charcoal)]/75">
                BRIEFING & CLARITY
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.96] text-[clamp(1.95rem,3.4vw,3.15rem)]">
              COMMON
              <br />
              QUESTIONS<span className="text-[var(--color-gold)]">.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82">
              Practical clarity on how we scope creative production, custom software, and combined trajectories.
            </p>

            <div className="mt-8 border-t border-[var(--color-charcoal)]/15 pt-6 max-w-sm">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/60 mb-3">
                HAVE A SPECIFIC REQUIREMENT?
              </p>
              <button
                type="button"
                onClick={() => openContactDrawer("Creative × Technology")}
                className="cta-arrow-trigger inline-flex items-center gap-2.5 border border-[var(--color-charcoal)] px-5 py-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
              >
                <span>Ask Directly</span>
                <ArrowUpRight className="cta-arrow-icon h-4 w-4 text-[var(--color-gold)]" />
              </button>
            </div>
          </div>

          {/* RIGHT: Hairline Accordion Rows */}
          <div className="lg:col-span-7 border-t border-[var(--color-charcoal)]/20">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openIndex === item.index;
              return (
                <div
                  key={item.index}
                  className="border-b border-[var(--color-charcoal)]/20"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.index)}
                    aria-expanded={isOpen}
                    className="group w-full py-6 sm:py-7 flex items-start justify-between gap-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs tracking-[0.18em] transition-colors ${isOpen
                          ? "text-[var(--color-gold)] font-semibold"
                          : "text-[var(--color-charcoal)]/50"
                          }`}
                      >
                        {item.index}
                      </span>
                      <h3 className="font-display text-[15px] sm:text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--color-charcoal)] group-hover:text-[var(--color-technology)] transition-colors">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center border transition-all duration-300 ${isOpen
                        ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] rotate-45"
                        : "border-[var(--color-charcoal)]/25 text-[var(--color-charcoal)] group-hover:border-[var(--color-charcoal)]"
                        }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-9 sm:pl-12 pr-4 text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
