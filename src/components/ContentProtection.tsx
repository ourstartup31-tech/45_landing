"use client";

import { useEffect } from "react";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.isContentEditable
  );
}

export function ContentProtection() {
  useEffect(() => {
    const preventNonEditable = (event: Event) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;
      if (!(event.ctrlKey || event.metaKey)) return;

      const key = event.key.toLowerCase();
      if (key === "a" || key === "c" || key === "x" || key === "u" || key === "s") {
        event.preventDefault();
      }
    };

    document.addEventListener("copy", preventNonEditable);
    document.addEventListener("cut", preventNonEditable);
    document.addEventListener("selectstart", preventNonEditable);
    document.addEventListener("dragstart", preventNonEditable);
    document.addEventListener("contextmenu", preventNonEditable);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("copy", preventNonEditable);
      document.removeEventListener("cut", preventNonEditable);
      document.removeEventListener("selectstart", preventNonEditable);
      document.removeEventListener("dragstart", preventNonEditable);
      document.removeEventListener("contextmenu", preventNonEditable);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
