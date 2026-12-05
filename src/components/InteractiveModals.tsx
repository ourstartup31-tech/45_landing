"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Pause, Play, X } from "lucide-react";
import { APPROACH_STAGES, DOMAINS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function InteractiveModals() {
  const {
    approachModalOpen,
    closeApproachModal,
    activeDomain,
    closeDomainDrawer,
    navigateToWorkWithFilter,
    activeProject,
    closeProjectModal,
    aboutModalOpen,
    closeAboutModal,
    contactDrawerOpen,
    contactDefaultTopic,
    openContactDrawer,
    closeContactDrawer,
  } = useSite();

  // Approach Reel Showcase state
  const [reelChapter, setReelChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Contact Inquiry form state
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
    setIsPlaying(true);
    closeApproachModal();
  };

  // Auto-advance chapters when Approach Reel modal is open & playing
  useEffect(() => {
    if (!approachModalOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setReelChapter((prev) => (prev + 1) % APPROACH_STAGES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [approachModalOpen, isPlaying]);

  // Escape key closes active overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      handleCloseApproach();
      closeDomainDrawer();
      closeProjectModal();
      closeAboutModal();
      handleCloseContact();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const currentStage = APPROACH_STAGES[reelChapter];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. WATCH OUR APPROACH — CINEMATIC TRAJECTORY MODAL */}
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
              {/* Animated Golden Top Trajectory Accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />
              {/* Top Film Header Bar */}
              <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/15 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-[var(--color-gold)] animate-pulse" />
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/80">
                    45° APPROACH REEL // 00:45 TRAJECTORY
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCloseApproach}
                  aria-label="Close approach showcase"
                  className="border border-[var(--color-ivory)]/20 p-1.5 text-[var(--color-ivory)]/80 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Animated Stage Viewport */}
              <div className="relative min-h-[360px] sm:min-h-[420px] p-8 sm:p-12 flex flex-col justify-between architectural-grid-dark overflow-hidden">
                {/* Diagonal Animated Trajectory Line */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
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

                <div className="relative z-10 flex items-center justify-between">
                  <CrosshairMarker
                    variant="gold"
                    label={`${currentStage.coordinate} // ${currentStage.degree}`}
                  />
                  <span className="font-mono text-xs tracking-[0.2em] text-[var(--color-ivory)]/55">
                    FRAME {currentStage.number} / 04
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.number}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 my-auto py-8 max-w-2xl"
                  >
                    <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--color-gold)]">
                      STAGE {currentStage.number}
                    </span>
                    <h3 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.025em] leading-[0.96]">
                      {currentStage.title}
                      <span className="text-[var(--color-gold)]">.</span>
                    </h3>
                    <p className="mt-4 text-lg sm:text-xl font-medium text-[var(--color-ivory)]">
                      {currentStage.summary}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/72">
                      {currentStage.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Controls & Chapter Timeline */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--color-ivory)]/15 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? "Pause sequence" : "Play sequence"}
                      className="inline-flex h-9 w-9 items-center justify-center border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      )}
                    </button>

                    {APPROACH_STAGES.map((stage, i) => (
                      <button
                        key={stage.number}
                        type="button"
                        onClick={() => {
                          setReelChapter(i);
                          setIsPlaying(false);
                        }}
                        className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase border transition-colors cursor-pointer ${reelChapter === i
                          ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] font-semibold"
                          : "border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/70 hover:border-[var(--color-ivory)]/50"
                          }`}
                      >
                        {stage.number} {stage.title}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openContactDrawer("Approach Inquiry")}
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-gold)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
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

      {/* 2. DOMAIN CAPABILITIES TOP-CENTER MODAL */}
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
              {/* Animated Golden Top Trajectory Accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />

              <div className="relative z-10 p-6 sm:p-9 lg:p-10">
                {/* Top Header */}
                <div className="flex items-center justify-between border-b border-[var(--color-charcoal)]/15 pb-4">
                  <div className="flex items-center gap-3">
                    <CrosshairMarker variant="gold" size={14} />
                    <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--color-charcoal)]/75">
                      {activeDomain.index} / {activeDomain.label}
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

                {/* Two-Column Architectural Layout */}
                <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
                  {/* Left Visual + Philosophy */}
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

                  {/* Right Headline + Capabilities */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <motion.h3
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] leading-[1.02]"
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
                        <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--color-charcoal)]/55 mb-3.5">
                          CORE CAPABILITIES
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
                        className="cta-arrow-trigger flex-1 inline-flex items-center justify-center gap-2 border border-[var(--color-charcoal)] px-5 py-3.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors cursor-pointer"
                      >
                        <span>View Related Work</span>
                        <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openContactDrawer(activeDomain.label)}
                        className="cta-arrow-trigger flex-1 inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-5 py-3.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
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

      {/* 3. PROJECT SPECIFICATION MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/80 backdrop-blur-md px-4 pt-8 pb-10 sm:pt-14 sm:px-6"
            onClick={closeProjectModal}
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
              className="relative w-full max-w-3xl bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] border border-[var(--color-charcoal)]/22 overflow-hidden shadow-[0_32px_90px_rgba(23,24,27,0.45)]"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 relative min-h-[260px] md:min-h-[460px] bg-[var(--color-ink)]">
                  <Image
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-cover"
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)] font-semibold">
                        {activeProject.code} {"//"} {activeProject.category}
                      </span>
                      <button
                        type="button"
                        onClick={closeProjectModal}
                        aria-label="Close project details"
                        className="border border-[var(--color-charcoal)]/20 p-1.5 hover:border-[var(--color-charcoal)] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] leading-[1.05]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-charcoal)]/60">
                      {activeProject.subtitle}
                    </p>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/85">
                      {activeProject.description}
                    </p>

                    <div className="mt-6 border-t border-[var(--color-charcoal)]/12 pt-4">
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-charcoal)]/55 mb-2.5">
                        DELIVERABLES
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.deliverables.map((d) => (
                          <span
                            key={d}
                            className="border border-[var(--color-charcoal)]/20 bg-[var(--color-paper)]/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 border-l-2 border-[var(--color-gold)] pl-3.5 text-xs sm:text-sm text-[var(--color-ink)]/75">
                      {activeProject.trajectoryNote}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[var(--color-charcoal)]/12 pt-5">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-charcoal)]/50">
                      {activeProject.angleTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => openContactDrawer(activeProject.category)}
                      className="inline-flex items-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-5 py-2.5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                    >
                      <span>Start Similar Brief</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. ABOUT 45° STUDIO DOSSIER MODAL */}
      <AnimatePresence>
        {aboutModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="About 45 degrees Studio Dossier"
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--color-charcoal)]/80 backdrop-blur-md px-4 pt-8 pb-10 sm:pt-14 sm:px-6"
            onClick={closeAboutModal}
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
              className="relative w-full max-w-3xl bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] border border-[var(--color-charcoal)]/22 shadow-[0_32px_90px_rgba(23,24,27,0.45)] overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-[2.5px] w-full origin-left bg-[var(--color-gold)]"
              />
              <div className="p-6 sm:p-10">
                <div className="flex items-center justify-between border-b border-[var(--color-charcoal)]/15 pb-4">
                  <CrosshairMarker variant="gold" label="45° STUDIO DOSSIER" />
                  <button
                    type="button"
                    onClick={closeAboutModal}
                    aria-label="Close about dossier"
                    className="border border-[var(--color-charcoal)]/25 p-1.5 hover:border-[var(--color-charcoal)] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

              <h3 className="mt-6 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.025em] leading-[0.98]">
                CREATIVE THINKING<span className="text-[var(--color-gold)]">.</span>
                <br />
                ENGINEERED PRECISION<span className="text-[var(--color-gold)]">.</span>
              </h3>

                <p className="mt-5 text-base leading-relaxed text-[var(--color-ink)]/85">
                  45° combines creative thinking, visual storytelling and software engineering to transform ambitious ideas into measurable outcomes. Rather than treating brand film and digital systems as separate vendors, we architect both disciplines from one shared trajectory.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[var(--color-charcoal)]/15 pt-6">
                  {DOMAINS.map((domain) => (
                    <div
                      key={domain.id}
                      className="border border-[var(--color-charcoal)]/15 bg-[var(--color-paper)]/45 p-5"
                    >
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-gold)] font-semibold">
                        {domain.index} / {domain.label}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-ink)]/85">
                        {domain.services.map((s) => (
                          <li key={s} className="flex items-center gap-2">
                            <span className="h-1 w-1 bg-[var(--color-charcoal)]/50" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--color-charcoal)]/15 pt-6">
                  <p className="font-mono text-xs text-[var(--color-charcoal)]/65">
                    &ldquo;We study every angle, find the right trajectory and take ideas further.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => openContactDrawer("Creative × Technology")}
                    className="inline-flex items-center justify-center gap-2 bg-[var(--color-charcoal)] text-[var(--color-ivory)] px-6 py-3 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. START A CONVERSATION / LET'S TALK TOP-CENTER MODAL */}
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
              {/* Animated Golden Top Trajectory Accent */}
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
                    <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--color-gold)]">
                      START A CONVERSATION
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
                        href="mailto:hello@45degrees.studio"
                        className="underline text-[var(--color-ivory)]"
                      >
                        hello@45degrees.studio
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
                      className="mt-7 border border-[var(--color-ivory)]/25 px-5 py-2.5 font-mono text-xs tracking-[0.18em] uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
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
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] leading-[1.02]">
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
                      <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/55 mb-2.5">
                        DIRECTION
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(
                          new Set([
                            "Creative × Technology",
                            "CREATIVE MEDIA",
                            "TECHNOLOGY SOLUTIONS",
                            ...(contactDefaultTopic ? [contactDefaultTopic] : []),
                          ])
                        ).map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${effectiveTopic === topic
                              ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)] font-semibold"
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
                          className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/55 mb-2"
                        >
                          YOUR NAME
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
                          className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/55 mb-2"
                        >
                          EMAIL ADDRESS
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
                        className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-ivory)]/55 mb-2"
                      >
                        PROJECT SCOPE / CHALLENGE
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
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-ivory)]/45">
                        45° STUDIO // hello@45degrees.studio
                      </span>

                      <button
                        type="submit"
                        className="cta-arrow-trigger inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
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
