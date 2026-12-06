"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function Navbar() {
  const { openContactDrawer } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = [
      "hero",
      "domains",
      "work",
      "intersection",
      "approach",
      "about",
      "faq",
      "contact",
    ];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(id === "hero" ? "/" : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        data-hero-nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled
          ? "bg-[var(--color-ivory)]/92 backdrop-blur-md border-b border-[var(--color-charcoal)]/12 py-3.5"
          : "bg-transparent py-5"
          }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            aria-label="45 degrees home"
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {[
              { label: "Domains", id: "domains" },
              { label: "Selected Work", id: "work" },
              { label: "Approach", id: "approach" },
              { label: "About", id: "about" },
              { label: "FAQs", id: "faq" },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`group relative py-1 font-sans text-xs tracking-[0.14em] uppercase transition-colors ${isActive
                    ? "text-[var(--color-charcoal)] font-bold"
                    : "font-semibold text-[var(--color-charcoal)]/75 hover:text-[var(--color-charcoal)]"
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[var(--color-gold)] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openContactDrawer("Creative × Technology")}
              style={{
                clipPath: "polygon(10px 0, calc(100% - 10px) 0, 100% 100%, 0 100%)",
              }}
              className="cta-arrow-trigger hidden sm:inline-flex items-center gap-2 bg-[var(--color-charcoal)] px-7 py-2.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-ivory)] transition-colors duration-300 hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center border border-[var(--color-charcoal)]/25 p-2 text-[var(--color-charcoal)] hover:border-[var(--color-charcoal)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--color-gold)] origin-left transition-transform duration-150 ease-out"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: scrolled ? 1 : 0,
          }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--color-ink)] text-[var(--color-ivory)] p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/15 pb-4">
              <BrandMark inverted />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="border border-[var(--color-ivory)]/25 p-2 text-[var(--color-ivory)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-auto flex flex-col gap-5 py-8">
              {[
                { label: "Domains", id: "domains", index: "01" },
                { label: "Selected Work", id: "work", index: "02" },
                { label: "Our Approach", id: "approach", index: "03" },
                { label: "About 45°", id: "about", index: "04" },
                { label: "FAQs", id: "faq", index: "05" },
                { label: "Let's Connect", id: "contact", index: "06" },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-baseline justify-between border-b border-[var(--color-ivory)]/10 pb-3 text-left group cursor-pointer"
                >
                  <span className="font-display text-2xl font-bold uppercase tracking-tight group-hover:text-[var(--color-gold)] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-gold)]">
                    {link.index}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-4 border-t border-[var(--color-ivory)]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openContactDrawer("Creative × Technology");
                }}
                className="w-full flex items-center justify-center gap-2 bg-[var(--color-gold)] px-5 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)] cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-ivory)]/50 text-center">
                CREATIVE MEDIA × TECHNOLOGY SOLUTIONS
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
