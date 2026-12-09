"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { APPROACH_STAGES } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function InteractiveModals() {
  const {
    approachModalOpen,
    closeApproachModal,
    activeDomain,
    closeDomainDrawer,
    navigateToWorkWithFilter,
    contactDrawerOpen,
    contactDefaultTopic,
    openContactDrawer,
    closeContactDrawer,
  } = useSite();

  const [reelChapter, setReelChapter] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  const normalizeTopic = (raw: string) => {
    if (raw === "CREATIVE MEDIA") return "Creative Media";
    if (raw === "TECHNOLOGY SOLUTIONS") return "Technology Solutions";
    return raw;
  };

  const effectiveTopic = selectedTopic ?? normalizeTopic(contactDefaultTopic);
  const studioEmail = "creativemedia45d@gmail.com";

  const copyStudioEmail = () => {
    navigator.clipboard?.writeText(studioEmail);
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Project Inquiry — ${effectiveTopic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nDirection: ${effectiveTopic}\n\nProject Overview:\n${brief || "(No details provided)"}`
    );
    return `mailto:${studioEmail}?subject=${subject}&body=${body}`;
  };

  const copySubmittedBrief = () => {
    const text = `Name: ${name}\nEmail: ${email}\nDirection: ${effectiveTopic}\nProject Overview: ${brief}`;
    navigator.clipboard?.writeText(text);
    setBriefCopied(true);
    window.setTimeout(() => setBriefCopied(false), 2000);
  };

  const handleCloseContact = () => {
    setSelectedTopic(null);
    setSubmitted(false);
    closeContactDrawer();
  };

  const handleCloseApproach = () => {
    setReelChapter(0);
    setAutoAdvance(true);
    closeApproachModal();
  };

  useEffect(() => {
    if (!approachModalOpen || !autoAdvance) return;
    const timer = window.setInterval(() => {
      setReelChapter((prev) => (prev + 1) % APPROACH_STAGES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [approachModalOpen, autoAdvance]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      handleCloseApproach();
      closeDomainDrawer();
      handleCloseContact();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const currentStage = APPROACH_STAGES[reelChapter];
  const isRightAligned = reelChapter % 2 === 1;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <AnimatePresence>
        {approachModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="45 degrees Approach Trajectory Showcase"
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/85 backdrop-blur-md px-3 sm:px-6 pt-4 pb-8 sm:pt-12"
            onClick={handleCloseApproach}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: -36,
                scale: 0.97,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              }}
              exit={{
                opacity: 0,
                y: -24,
                scale: 0.98,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[var(--color-ivory)]/20 bg-[var(--color-ink)] text-[var(--color-ivory)] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />
              <div className="relative min-h-[380px] sm:min-h-[460px] p-5 sm:p-10 lg:p-12 flex flex-col justify-between bg-[var(--color-charcoal)] overflow-hidden">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={currentStage.image}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0 z-0"
                    aria-hidden="true"
                  >
                    <Image
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 896px) 100vw, 896px"
                      className="object-cover object-center"
                    />
                    <div
                      className={`absolute inset-0 ${
                        isRightAligned
                          ? "bg-gradient-to-l from-[var(--color-ink)]/80 via-[var(--color-ink)]/52 to-[var(--color-ink)]/20"
                          : "bg-gradient-to-r from-[var(--color-ink)]/80 via-[var(--color-ink)]/52 to-[var(--color-ink)]/20"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/75 via-transparent to-[var(--color-ink)]/30" />
                  </motion.div>
                </AnimatePresence>

                <svg
                  className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
                  viewBox="0 0 900 420"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="420"
                    x2="900"
                    y2="0"
                    stroke="rgba(182, 149, 83, 0.28)"
                    strokeWidth="1"
                  />
                  <motion.line
                    key={reelChapter}
                    x1="0"
                    y1="420"
                    x2="900"
                    y2="0"
                    stroke="#B69553"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: (reelChapter + 1) / 4 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>

                <div
                  className={`relative z-20 flex items-center gap-4 ${
                    isRightAligned ? "justify-between" : "justify-end"
                  }`}
                >
                  <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-ivory)]/65">
                    Frame {currentStage.number} / 04
                  </span>
                  <button
                    type="button"
                    onClick={handleCloseApproach}
                    aria-label="Close approach showcase"
                    className="border border-[var(--color-ivory)]/25 bg-[var(--color-ink)]/55 backdrop-blur-sm p-1.5 text-[var(--color-ivory)]/85 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.number}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative z-10 my-auto py-8 max-w-xl ${
                      isRightAligned ? "ml-auto text-right" : "text-left"
                    }`}
                  >
                    <span className="font-mono text-xs tracking-[0.1em] text-[var(--color-gold)]">
                      Stage {currentStage.number}
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.025em] leading-[0.98]">
                      {currentStage.title}
                      <span className="text-[var(--color-gold)]">.</span>
                    </h3>
                    <p className="mt-4 text-lg sm:text-xl font-medium text-[var(--color-ivory)]">
                      {currentStage.summary}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/78">
                      {currentStage.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--color-ivory)]/15 pt-5">
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                    {APPROACH_STAGES.map((stage, i) => (
                      <button
                        key={stage.number}
                        type="button"
                        onClick={() => {
                          setReelChapter(i);
                          setAutoAdvance(false);
                        }}
                        className={`px-3 py-1.5 font-mono text-xs tracking-[0.04em] border transition-colors cursor-pointer ${reelChapter === i
                          ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] font-medium"
                          : "border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/75 hover:border-[var(--color-ivory)]/50"
                          }`}
                      >
                        {stage.number} · {stage.title.charAt(0) + stage.title.slice(1).toLowerCase()}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openContactDrawer("Approach Inquiry")}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-gold)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeDomain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDomain.label} capabilities`}
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/78 backdrop-blur-md px-4 pt-8 pb-10 sm:pt-14 sm:px-6"
            onClick={closeDomainDrawer}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: -36,
                scale: 0.97,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              }}
              exit={{
                opacity: 0,
                y: -24,
                scale: 0.98,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] border border-[var(--color-charcoal)]/22 shadow-[0_32px_90px_rgba(23,24,27,0.45)] overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />

              <div className="relative z-10 p-6 sm:p-9 lg:p-10">
                <div className="flex items-center justify-between border-b border-[var(--color-charcoal)]/15 pb-4">
                  <div className="flex items-center gap-3">
                    <CrosshairMarker variant="gold" size={14} />
                    <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-charcoal)]/75">
                      {activeDomain.index} / {activeDomain.id === "creative" ? "Creative Media" : "Technology Solutions"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={closeDomainDrawer}
                    aria-label="Close domain modal"
                    className="border border-[var(--color-charcoal)]/25 p-2 hover:border-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <motion.div
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        clipPath: "polygon(0 0, 90% 0, 100% 15%, 100% 100%, 0 100%)",
                      }}
                      className="relative aspect-[4/3] lg:aspect-[4/4.4] w-full overflow-hidden bg-[var(--color-ink)]"
                    >
                      <Image
                        src={activeDomain.image}
                        alt={activeDomain.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 340px"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0 mix-blend-color opacity-45"
                        style={{ backgroundColor: activeDomain.accentColor }}
                      />
                    </motion.div>

                    <p className="border-l-2 border-[var(--color-gold)] pl-4 text-xs sm:text-sm leading-relaxed text-[var(--color-ink)]/78">
                      {activeDomain.philosophyNote}
                    </p>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <motion.h3
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] leading-[1.04]"
                      >
                        {activeDomain.headline}
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82"
                      >
                        {activeDomain.description}
                      </motion.p>

                      <div className="mt-6 border-t border-[var(--color-charcoal)]/15 pt-5">
                        <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-charcoal)]/60 mb-3.5">
                          Core Capabilities
                        </p>
                        <ul className="space-y-2.5">
                          {activeDomain.services.map((service, i) => (
                            <motion.li
                              key={service}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.32,
                                delay: 0.18 + i * 0.04,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="flex items-baseline justify-between border-b border-[var(--color-charcoal)]/10 pb-2 text-sm font-medium"
                            >
                              <span>{service}</span>
                              <span className="font-mono text-[10px] text-[var(--color-gold)]">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => navigateToWorkWithFilter(activeDomain.label)}
                        className="btn-trapezium cta-arrow-trigger flex-1 inline-flex items-center justify-center gap-2 bg-[var(--color-paper)] px-6 py-3.5 font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
                      >
                        <span>View Related Work</span>
                        <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openContactDrawer(activeDomain.label)}
                        className="btn-trapezium cta-arrow-trigger flex-1 inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-6 py-3.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                      >
                        <span>Discuss Project</span>
                        <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {contactDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Start a Conversation with 45 degrees"
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/82 backdrop-blur-md px-3 sm:px-6 pt-4 pb-8 sm:pt-12"
            onClick={handleCloseContact}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: -36,
                scale: 0.97,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              }}
              exit={{
                opacity: 0,
                y: -24,
                scale: 0.98,
                clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
              }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] border border-[var(--color-charcoal)]/22 shadow-[0_32px_90px_rgba(0,0,0,0.48)] overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div
                  className="md:col-span-5 relative overflow-hidden p-6 sm:p-8 flex flex-col justify-between text-[var(--color-ivory)]"
                  style={{
                    backgroundColor: "#17181B",
                    backgroundImage:
                      "radial-gradient(circle at 85% 15%, rgba(182, 149, 83, 0.2), transparent 58%), radial-gradient(circle at 12% 88%, rgba(72, 87, 109, 0.24), transparent 60%), linear-gradient(155deg, #17181B 0%, #20242C 55%, #15171B 100%)",
                  }}
                >
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 400 540"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="540"
                      x2="400"
                      y2="140"
                      stroke="rgba(182, 149, 83, 0.22)"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <CrosshairMarker variant="gold" size={14} />
                        <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold)]">
                          Start a Conversation
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCloseContact}
                        aria-label="Close inquiry modal"
                        className="md:hidden border border-[var(--color-ivory)]/25 p-2 text-[var(--color-ivory)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] leading-[1.06]">
                      TELL US WHAT YOU&apos;RE BUILDING
                      <span className="text-[var(--color-gold)]">.</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory)]/75">
                      Share a quick overview of your idea. We review every angle and respond with a clear next step.
                    </p>

                    <div className="mt-7 hidden md:block space-y-3 border-t border-[var(--color-ivory)]/12 pt-5">
                      {[
                        { step: "01", text: "Outline your goals or challenge" },
                        { step: "02", text: "Receive a response within 24 hours" },
                        { step: "03", text: "Align on scope, timeline & direction" },
                      ].map((item) => (
                        <div key={item.step} className="flex items-center gap-3 text-xs text-[var(--color-ivory)]/80">
                          <span className="font-mono text-[11px] font-medium text-[var(--color-gold)]">
                            {item.step}
                          </span>
                          <span className="h-[1px] w-3 bg-[var(--color-ivory)]/25" />
                          <span>{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-7 pt-5 border-t border-[var(--color-ivory)]/15 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] tracking-[0.06em] text-[var(--color-ivory)]/50">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${studioEmail}`}
                        className="mt-0.5 block truncate font-mono text-xs normal-case text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors"
                      >
                        {studioEmail}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyStudioEmail}
                      aria-label="Copy studio email"
                      className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center border border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/75 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                    >
                      {emailCopied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="md:col-span-7 relative p-6 sm:p-8 lg:p-9">
                  <div className="hidden md:flex justify-end mb-2">
                    <button
                      type="button"
                      onClick={handleCloseContact}
                      aria-label="Close inquiry modal"
                      className="border border-[var(--color-charcoal)]/20 p-2 text-[var(--color-charcoal)]/75 hover:border-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="my-4 border border-[var(--color-charcoal)]/15 bg-white/70 p-6 sm:p-8"
                    >
                      <div className="flex h-10 w-10 items-center justify-center bg-[var(--color-gold)] text-[var(--color-charcoal)]">
                        <Check className="h-5 w-5" />
                      </div>
                      <h4 className="mt-5 font-display text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-charcoal)]">
                        INQUIRY READY<span className="text-[var(--color-gold)]">.</span>
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink)]/80">
                        Thank you, <span className="font-medium text-[var(--color-charcoal)]">{name}</span>. Your summary for{" "}
                        <span className="font-medium text-[#8A6D32]">{effectiveTopic}</span> is prepared. Send it straight via your email client or copy the details below.
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref()}
                          className="btn-trapezium cta-arrow-trigger inline-flex items-center gap-2 bg-[var(--color-charcoal)] px-6 py-3 font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Email App</span>
                          <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={copySubmittedBrief}
                          className="inline-flex items-center gap-2 border border-[var(--color-charcoal)]/20 bg-white/80 px-4 py-3 font-sans text-xs font-medium text-[var(--color-charcoal)] hover:border-[var(--color-charcoal)] transition-colors cursor-pointer"
                        >
                          {briefCopied ? (
                            <Check className="h-3.5 w-3.5 text-[#8A6D32]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{briefCopied ? "Copied" : "Copy Details"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setName("");
                            setEmail("");
                            setBrief("");
                            handleCloseContact();
                          }}
                          className="px-3 py-2 text-xs font-medium text-[var(--color-charcoal)]/65 hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-5">
                      <div>
                        <span className="block font-mono text-xs font-medium tracking-[0.04em] text-[var(--color-charcoal)]/80 mb-2.5">
                          What are you looking for?
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {Array.from(
                            new Set([
                              "Creative × Technology",
                              "Creative Media",
                              "Technology Solutions",
                              ...(contactDefaultTopic ? [normalizeTopic(contactDefaultTopic)] : []),
                            ])
                          ).map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setSelectedTopic(topic)}
                              className={`px-3.5 py-2 text-xs font-medium border transition-all cursor-pointer ${
                                effectiveTopic === topic
                                  ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-[var(--color-ivory)]"
                                  : "border-[var(--color-charcoal)]/18 bg-white/65 text-[var(--color-charcoal)]/80 hover:border-[var(--color-charcoal)]/45 hover:bg-white"
                              }`}
                            >
                              {topic}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="inquiry-name"
                            className="block font-mono text-xs font-medium tracking-[0.04em] text-[var(--color-charcoal)]/80 mb-1.5"
                          >
                            Your Name
                          </label>
                          <input
                            id="inquiry-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full border border-[var(--color-charcoal)]/18 bg-white/80 px-4 py-2.5 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal)]/40 focus:border-[var(--color-gold)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20 transition-all"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-email"
                            className="block font-mono text-xs font-medium tracking-[0.04em] text-[var(--color-charcoal)]/80 mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="inquiry-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full border border-[var(--color-charcoal)]/18 bg-white/80 px-4 py-2.5 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal)]/40 focus:border-[var(--color-gold)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-brief"
                          className="block font-mono text-xs font-medium tracking-[0.04em] text-[var(--color-charcoal)]/80 mb-1.5"
                        >
                          Project Details
                        </label>
                        <textarea
                          id="inquiry-brief"
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Tell us about your film, website, app, timeline, or goals..."
                          className="w-full border border-[var(--color-charcoal)]/18 bg-white/80 px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal)]/40 focus:border-[var(--color-gold)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/20 transition-all resize-none"
                        />
                      </div>

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-[var(--color-charcoal)]/60">
                          Or email directly:{" "}
                          <a
                            href={`mailto:${studioEmail}`}
                            className="font-medium text-[var(--color-charcoal)] underline underline-offset-4 hover:text-[#8A6D32] transition-colors"
                          >
                            {studioEmail}
                          </a>
                        </span>

                        <button
                          type="submit"
                          className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                        >
                          <span>SEND INQUIRY</span>
                          <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
