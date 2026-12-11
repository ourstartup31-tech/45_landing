"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const savedScrollByPath = new Map<string, number>();
let inAppHistoryDepth = 0;
let isPopStateActive = false;
let lockedLeavePath: string | null = null;
let pendingRouteScroll: { path: string; scrollY: number | null; hash: string } | null =
  null;

export function canGoBackInApp(): boolean {
  return inAppHistoryDepth > 0;
}

export function markGoingBack(): void {
  isPopStateActive = true;
}

function applyScrollInstant(y: number) {
  window.scrollTo({ top: y, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = y;
  document.body.scrollTop = y;
}

function scrollToHashTarget(hash: string): boolean {
  if (!hash || hash.length < 2) return false;
  const target = document.getElementById(hash.slice(1));
  if (!target) return false;
  target.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

export function syncRouteScrollOnMount() {
  if (typeof window === "undefined") return;
  const currentPath = window.location.pathname;
  const pending = pendingRouteScroll;

  if (pending && pending.path === currentPath) {
    if (pending.hash) {
      scrollToHashTarget(pending.hash);
      return;
    }
    if (pending.scrollY !== null) {
      applyScrollInstant(pending.scrollY);
      return;
    }
  }

  if (window.location.hash) {
    scrollToHashTarget(window.location.hash);
    return;
  }

  if (!isPopStateActive && currentPath !== "/") {
    applyScrollInstant(0);
  }
}

export function ScrollReset() {
  const pathname = usePathname();
  const isFirstRenderRef = useRef(true);
  const currentPathRef = useRef(pathname);

  useEffect(() => {
    const previousRestoration =
      "scrollRestoration" in window.history
        ? window.history.scrollRestoration
        : null;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const handleScroll = () => {
      const pathNow = window.location.pathname;
      if (lockedLeavePath === pathNow || isPopStateActive) return;
      if (currentPathRef.current !== pathNow) return;
      savedScrollByPath.set(pathNow, window.scrollY);
    };

    const handleClickCapture = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (
          nextUrl.origin === window.location.origin &&
          nextUrl.pathname !== window.location.pathname
        ) {
          const leavingPath = window.location.pathname;
          savedScrollByPath.set(leavingPath, window.scrollY);
          lockedLeavePath = leavingPath;
          window.setTimeout(() => {
            if (lockedLeavePath === leavingPath && window.location.pathname === leavingPath) {
              lockedLeavePath = null;
            }
          }, 600);
        }
      } catch {
        return;
      }
    };

    const handlePopState = () => {
      isPopStateActive = true;
      inAppHistoryDepth = Math.max(0, inAppHistoryDepth - 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClickCapture, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickCapture, true);
      window.removeEventListener("popstate", handlePopState);
      if (previousRestoration && "scrollRestoration" in window.history) {
        window.history.scrollRestoration = previousRestoration;
      }
    };
  }, []);

  useLayoutEffect(() => {
    const wasFirstRender = isFirstRenderRef.current;
    isFirstRenderRef.current = false;
    currentPathRef.current = pathname;
    lockedLeavePath = null;

    if (wasFirstRender) {
      savedScrollByPath.set(pathname, window.scrollY);
      if (window.location.hash) {
        const hash = window.location.hash;
        pendingRouteScroll = { path: pathname, scrollY: null, hash };
        scrollToHashTarget(hash);
        const rafId = window.requestAnimationFrame(() => scrollToHashTarget(hash));
        const timerId = window.setTimeout(() => scrollToHashTarget(hash), 140);
        return () => {
          window.cancelAnimationFrame(rafId);
          window.clearTimeout(timerId);
        };
      }
      return;
    }

    const hash = window.location.hash;
    const restoringPop = isPopStateActive;
    isPopStateActive = false;

    if (restoringPop) {
      const targetY = savedScrollByPath.get(pathname);
      if (targetY !== undefined) {
        pendingRouteScroll = { path: pathname, scrollY: targetY, hash: "" };
        let cancelled = false;
        const abortOnUserInput = () => {
          cancelled = true;
        };
        window.addEventListener("wheel", abortOnUserInput, { passive: true, once: true });
        window.addEventListener("touchstart", abortOnUserInput, { passive: true, once: true });

        const applySaved = () => {
          if (!cancelled) applyScrollInstant(targetY);
        };

        applySaved();
        const rafId = window.requestAnimationFrame(applySaved);
        const t1 = window.setTimeout(applySaved, 90);
        const t2 = window.setTimeout(() => {
          applySaved();
          pendingRouteScroll = null;
        }, 240);

        return () => {
          cancelled = true;
          window.cancelAnimationFrame(rafId);
          window.clearTimeout(t1);
          window.clearTimeout(t2);
          window.removeEventListener("wheel", abortOnUserInput);
          window.removeEventListener("touchstart", abortOnUserInput);
        };
      }

      if (hash) {
        pendingRouteScroll = { path: pathname, scrollY: null, hash };
        scrollToHashTarget(hash);
        const rafId = window.requestAnimationFrame(() => scrollToHashTarget(hash));
        const timerId = window.setTimeout(() => scrollToHashTarget(hash), 140);
        return () => {
          window.cancelAnimationFrame(rafId);
          window.clearTimeout(timerId);
        };
      }

      return;
    }

    inAppHistoryDepth += 1;

    if (hash) {
      pendingRouteScroll = { path: pathname, scrollY: null, hash };
      scrollToHashTarget(hash);
      const rafId = window.requestAnimationFrame(() => scrollToHashTarget(hash));
      const t1 = window.setTimeout(() => scrollToHashTarget(hash), 140);
      const t2 = window.setTimeout(() => {
        scrollToHashTarget(hash);
        pendingRouteScroll = null;
      }, 320);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    pendingRouteScroll = { path: pathname, scrollY: 0, hash: "" };
    applyScrollInstant(0);
    const rafId = window.requestAnimationFrame(() => applyScrollInstant(0));
    const timerId = window.setTimeout(() => {
      applyScrollInstant(0);
      pendingRouteScroll = null;
    }, 120);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  return null;
}
