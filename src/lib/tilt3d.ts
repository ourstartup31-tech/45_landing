import type React from "react";

export function handleTiltMove(
  e: React.MouseEvent<HTMLElement>,
  enabled: boolean,
  maxDeg = 3.5
) {
  if (!enabled) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--rx", `${(-py * maxDeg * 2).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * maxDeg * 2).toFixed(2)}deg`);
}

export function handleTiltLeave(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
