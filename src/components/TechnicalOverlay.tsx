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

export function BrushHighlightStroke({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 48"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M14 17C54 11 118 8 192 9C274 10 356 12 406 16L398 20L414 23L394 27L408 32C354 35 282 37 204 37C126 37 56 35 10 38L22 31L4 28L19 23L6 19L14 17Z"
        fill="#C8A763"
        fillOpacity="0.48"
      />
      <path
        d="M26 21C86 14 162 12 246 13C316 14 372 17 398 21L386 25L396 29C342 33 266 34 184 34C116 34 58 32 20 33L30 27L16 24L26 21Z"
        fill="#B69553"
        fillOpacity="0.32"
      />
      <path
        d="M18 39C74 36 148 35 232 36C306 37 368 36 402 34L394 37C342 40 264 41 180 41C106 41 50 41 14 42L18 39Z"
        fill="#B69553"
        fillOpacity="0.42"
      />
      <circle cx="9" cy="14" r="1.4" fill="#B69553" fillOpacity="0.55" />
      <circle cx="28" cy="9" r="1.1" fill="#C8A763" fillOpacity="0.55" />
      <circle cx="384" cy="11" r="1.3" fill="#B69553" fillOpacity="0.55" />
      <circle cx="412" cy="18" r="1.5" fill="#C8A763" fillOpacity="0.6" />
      <circle cx="404" cy="36" r="1.2" fill="#B69553" fillOpacity="0.5" />
      <circle cx="372" cy="41" r="1.6" fill="#C8A763" fillOpacity="0.45" />
      <circle cx="32" cy="43" r="1.1" fill="#B69553" fillOpacity="0.45" />
    </svg>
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
