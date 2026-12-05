"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { DomainCategory, DomainItem, ProjectItem } from "@/data/siteData";
import { DOMAINS } from "@/data/siteData";

export type WorkFilter = "ALL" | DomainCategory;

interface SiteContextValue {
  prefersReducedMotion: boolean;
  workFilter: WorkFilter;
  setWorkFilter: (filter: WorkFilter) => void;
  navigateToWorkWithFilter: (filter: WorkFilter) => void;
  approachModalOpen: boolean;
  openApproachModal: () => void;
  closeApproachModal: () => void;
  activeDomain: DomainItem | null;
  openDomainDrawer: (id: "creative" | "technology") => void;
  closeDomainDrawer: () => void;
  activeProject: ProjectItem | null;
  openProjectModal: (project: ProjectItem) => void;
  closeProjectModal: () => void;
  aboutModalOpen: boolean;
  openAboutModal: () => void;
  closeAboutModal: () => void;
  contactDrawerOpen: boolean;
  contactDefaultTopic: string;
  openContactDrawer: (topic?: string) => void;
  closeContactDrawer: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside AnimationProvider");
  }
  return ctx;
}

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [workFilter, setWorkFilter] = useState<WorkFilter>("ALL");
  const [approachModalOpen, setApproachModalOpen] = useState(false);
  const [activeDomain, setActiveDomain] = useState<DomainItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [contactDrawerOpen, setContactDrawerOpen] = useState(false);
  const [contactDefaultTopic, setContactDefaultTopic] = useState("Creative × Technology");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger measurements once fonts and layout stabilize
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
    };
  }, []);

  // Lock body scroll when any modal/drawer is open
  useEffect(() => {
    const anyOpen =
      approachModalOpen ||
      Boolean(activeDomain) ||
      Boolean(activeProject) ||
      aboutModalOpen ||
      contactDrawerOpen;

    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [
    approachModalOpen,
    activeDomain,
    activeProject,
    aboutModalOpen,
    contactDrawerOpen,
  ]);

  const openDomainDrawer = useCallback((id: "creative" | "technology") => {
    const found = DOMAINS.find((d) => d.id === id) ?? null;
    setActiveDomain(found);
  }, []);

  const navigateToWorkWithFilter = useCallback((filter: WorkFilter) => {
    setWorkFilter(filter);
    setActiveDomain(null);
    const workEl = document.getElementById("work");
    if (workEl) {
      workEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const openContactDrawer = useCallback((topic = "Creative × Technology") => {
    setContactDefaultTopic(topic);
    setActiveDomain(null);
    setAboutModalOpen(false);
    setActiveProject(null);
    setApproachModalOpen(false);
    setContactDrawerOpen(true);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        prefersReducedMotion,
        workFilter,
        setWorkFilter,
        navigateToWorkWithFilter,
        approachModalOpen,
        openApproachModal: () => setApproachModalOpen(true),
        closeApproachModal: () => setApproachModalOpen(false),
        activeDomain,
        openDomainDrawer,
        closeDomainDrawer: () => setActiveDomain(null),
        activeProject,
        openProjectModal: (project) => setActiveProject(project),
        closeProjectModal: () => setActiveProject(null),
        aboutModalOpen,
        openAboutModal: () => setAboutModalOpen(true),
        closeAboutModal: () => setAboutModalOpen(false),
        contactDrawerOpen,
        contactDefaultTopic,
        openContactDrawer,
        closeContactDrawer: () => setContactDrawerOpen(false),
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}
