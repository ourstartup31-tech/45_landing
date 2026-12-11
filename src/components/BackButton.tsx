"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { canGoBackInApp, markGoingBack } from "./ScrollReset";

interface BackButtonProps {
  fallbackHref: string;
  ariaLabel: string;
  tone?: "dark" | "light";
}

export function BackButton({
  fallbackHref,
  ariaLabel,
  tone = "dark",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (canGoBackInApp()) {
      markGoingBack();
      router.back();
      return;
    }
    router.push(fallbackHref);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={ariaLabel}
      className={`group inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
        tone === "dark"
          ? "border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/80 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          : "border-[var(--color-charcoal)]/20 text-[var(--color-charcoal)]/80 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
      }`}
    >
      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
    </button>
  );
}
