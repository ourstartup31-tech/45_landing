"use client";

import React from "react";
import Image from "next/image";

interface CrosshairProps {
  className?: string;
  variant?: "dark" | "light" | "gold";
  size?: number;
  label?: string;
}

export function CrosshairMarker({
  className = "",
  variant = "dark",
  size = 16,
  label,
}: CrosshairProps) {
  const strokeColor =
    variant === "gold"
      ? "#B69553"
      : variant === "light"
        ? "rgba(243, 229, 213, 0.55)"
        : "rgba(23, 24, 27, 0.45)";

  return (
    <div
      className={`pointer-events-none inline-flex items-center gap-2 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="8" y1="0" x2="8" y2="16" stroke={strokeColor} strokeWidth="1" />
        <line x1="0" y1="8" x2="16" y2="8" stroke={strokeColor} strokeWidth="1" />
        <circle cx="8" cy="8" r="2.2" stroke={strokeColor} strokeWidth="0.9" />
      </svg>
      {label && (
        <span
          className={`font-mono text-[10px] tracking-[0.2em] uppercase ${variant === "gold"
            ? "text-[var(--color-gold)]"
            : variant === "light"
              ? "text-[var(--color-ivory)]/60"
              : "text-[var(--color-charcoal)]/55"
            }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

export function BrandMark({
  inverted = false,
  className = "",
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/images/45 Logo.png"
        alt="45°"
        width={1492}
        height={708}
        priority
        className={`w-auto object-contain ${
          inverted
            ? "h-10 sm:h-11 translate-y-[2px] invert hue-rotate-180"
            : "h-11 sm:h-12 translate-y-[3px] sm:translate-y-[4px]"
        }`}
      />
    </span>
  );
}

export function MeasurementTickBar({
  className = "",
  variant = "dark",
  leftLabel = "00.0°",
  centerLabel = "45.0° TRAJECTORY",
  rightLabel = "90.0°",
}: {
  className?: string;
  variant?: "dark" | "light";
  leftLabel?: string;
  centerLabel?: string;
  rightLabel?: string;
}) {
  const borderColor =
    variant === "light"
      ? "border-[var(--color-ivory)]/15 text-[var(--color-ivory)]/45"
      : "border-[var(--color-charcoal)]/15 text-[var(--color-charcoal)]/50";

  return (
    <div
      className={`pointer-events-none flex items-center justify-between border-t pt-2 font-mono text-[10px] tracking-[0.2em] uppercase select-none ${borderColor} ${className}`}
      aria-hidden="true"
    >
      <span>{leftLabel}</span>
      <span className="hidden sm:inline">{centerLabel}</span>
      <span>{rightLabel}</span>
    </div>
  );
}
