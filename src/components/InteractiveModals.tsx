"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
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

  const effectiveTopic = selectedTopic ?? contactDefaultTopic;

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
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/85 backdrop-blur-md px-4 pt-8 pb-10 sm:pt-14 sm:px-6"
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
              <div className="relative min-h-[420px] sm:min-h-[480px] p-8 sm:p-12 flex flex-col justify-between bg-[var(--color-charcoal)] overflow-hidden">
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
                  <div className="flex flex-wrap items-center gap-2">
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
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/82 backdrop-blur-md px-4 pt-8 pb-10 sm:pt-14 sm:px-6"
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
              className="relative w-full max-w-2xl bg-[var(--color-ink)] architectural-grid-dark text-[var(--color-ivory)] border border-[var(--color-ivory)]/20 shadow-[0_32px_90px_rgba(0,0,0,0.55)] overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />

              <div className="p-6 sm:p-9 lg:p-10">
                <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/15 pb-4">
                  <div className="flex items-center gap-3">
                    <CrosshairMarker variant="gold" size={14} />
                    <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-gold)]">
                      Start a Conversation
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCloseContact}
                    aria-label="Close inquiry modal"
                    className="border border-[var(--color-ivory)]/20 p-2 text-[var(--color-ivory)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 border border-[var(--color-gold)]/50 bg-[var(--color-charcoal)] p-8"
                  >
                    <div className="flex h-10 w-10 items-center justify-center bg-[var(--color-gold)] text-[var(--color-charcoal)]">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold uppercase tracking-tight">
                      BRIEF RECEIVED.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory)]/80">
                      Thank you, {name}. Your trajectory note for{" "}
                      <span className="text-[var(--color-gold)]">
                        {effectiveTopic}
                      </span>{" "}
                      is prepared. For immediate studio correspondence, reach us directly at{" "}
                      <a
                        href="mailto:creativemedia45d@gmail.com"
                        className="underline text-[var(--color-ivory)]"
                      >
                        creativemedia45d@gmail.com
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setEmail("");
                        setBrief("");
                        handleCloseContact();
                      }}
                      className="btn-trapezium mt-7 bg-[var(--color-gold)] px-7 py-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
                    >
                      Return to 45°
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] leading-[1.04]">
                        TELL US WHAT YOU&apos;RE BUILDING
                        <span className="text-[var(--color-gold)]">.</span>
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-ivory)]/72">
                        Select a direction and outline your objectives.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="block font-mono text-xs tracking-[0.08em] text-[var(--color-ivory)]/60 mb-2.5">
                        Direction
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(
                          new Set([
                            "Creative × Technology",
                            "Creative Media",
                            "Technology Solutions",
                            ...(contactDefaultTopic ? [contactDefaultTopic] : []),
                          ])
                        ).map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-3.5 py-2 font-mono text-xs tracking-[0.04em] border transition-colors cursor-pointer ${effectiveTopic === topic
                              ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] font-medium"
                              : "border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/75 hover:border-[var(--color-ivory)]/45"
                              }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/65 mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Mercer"
                          className="w-full border border-[var(--color-ivory)]/20 bg-[var(--color-charcoal)]/75 px-4 py-3 text-sm text-[var(--color-ivory)] placeholder:text-[var(--color-ivory)]/30 focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/65 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full border border-[var(--color-ivory)]/20 bg-[var(--color-charcoal)]/75 px-4 py-3 text-sm text-[var(--color-ivory)] placeholder:text-[var(--color-ivory)]/30 focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <label
                        htmlFor="inquiry-brief"
                        className="block font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/65 mb-2"
                      >
                        Project Scope / Challenge
                      </label>
                      <textarea
                        id="inquiry-brief"
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Outline your film, platform, or custom software requirements..."
                        className="w-full border border-[var(--color-ivory)]/20 bg-[var(--color-charcoal)]/75 px-4 py-3 text-sm text-[var(--color-ivory)] placeholder:text-[var(--color-ivory)]/30 focus:border-[var(--color-gold)] focus:outline-none resize-none"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2"
                    >
                      <span className="font-mono text-xs tracking-[0.04em] text-[var(--color-ivory)]/55">
                        45° Studio //{" "}
                        <a
                          href="mailto:creativemedia45d@gmail.com"
                          className="normal-case tracking-normal text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                        >
                          creativemedia45d@gmail.com
                        </a>
                      </span>

                      <button
                        type="submit"
                        className="btn-trapezium cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] px-8 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
                      >
                        <span>Send Trajectory Brief</span>
                        <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                      </button>
                    </motion.div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
