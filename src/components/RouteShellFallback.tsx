import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface RouteShellFallbackProps {
  backHref: string;
  backLabel: string;
}

export function RouteShellFallback({
  backHref,
  backLabel,
}: RouteShellFallbackProps) {
  return (
    <div className="relative min-h-screen w-full bg-[var(--color-ivory)] paper-grain pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 architectural-grid"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-10 flex items-center justify-between">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/75"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="h-7 w-40 bg-[var(--color-paper)]/70" />
            <div className="h-14 w-4/5 bg-[var(--color-paper)]/80" />
            <div className="h-20 w-full max-w-lg bg-[var(--color-paper)]/55" />
          </div>
          <div className="lg:col-span-6 aspect-[5/4] bg-[var(--color-paper)]/65" />
        </div>
      </div>
    </div>
  );
}
