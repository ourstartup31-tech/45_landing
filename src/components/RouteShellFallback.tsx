import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface RouteShellFallbackProps {
  backHref: string;
  backLabel: string;
  tone?: "ivory" | "dark";
}

export function RouteShellFallback({
  backHref,
  backLabel,
  tone = "ivory",
}: RouteShellFallbackProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`relative min-h-screen w-full pt-12 pb-20 lg:pt-16 lg:pb-24 ${
        isDark
          ? "bg-[#111317] text-[var(--color-ivory)]"
          : "bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)]"
      }`}
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-10 flex items-center justify-between">
          <Link
            href={backHref}
            aria-label={backLabel}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${
              isDark
                ? "border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/80"
                : "border-[var(--color-charcoal)]/20 text-[var(--color-charcoal)]/80"
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`h-7 w-40 ${
                isDark ? "bg-white/10" : "bg-[var(--color-paper)]/70"
              }`}
            />
            <div
              className={`h-14 w-4/5 ${
                isDark ? "bg-white/12" : "bg-[var(--color-paper)]/80"
              }`}
            />
            <div
              className={`h-20 w-full max-w-lg ${
                isDark ? "bg-white/8" : "bg-[var(--color-paper)]/55"
              }`}
            />
          </div>
          <div
            className={`lg:col-span-6 aspect-[5/4] ${
              isDark ? "bg-white/10" : "bg-[var(--color-paper)]/65"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
