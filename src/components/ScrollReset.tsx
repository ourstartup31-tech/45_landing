"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReset() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "instant", block: "start" });
        }
      };
      const rafId = window.requestAnimationFrame(scrollToTarget);
      const timerId = window.setTimeout(scrollToTarget, 120);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
      };
    }

    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetTop();
    const rafId = window.requestAnimationFrame(resetTop);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return null;
}
