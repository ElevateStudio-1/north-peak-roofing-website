"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const coarse = window.matchMedia("(pointer: coarse)");
  const hoverNone = window.matchMedia("(hover: none)");

  coarse.addEventListener("change", onStoreChange);
  hoverNone.addEventListener("change", onStoreChange);
  window.addEventListener("resize", onStoreChange);

  return () => {
    coarse.removeEventListener("change", onStoreChange);
    hoverNone.removeEventListener("change", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function isAppleTouchDevice() {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function getSnapshot() {
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches ||
    (navigator.maxTouchPoints > 0 && window.innerWidth < 1024) ||
    isAppleTouchDevice()
  );
}

function getServerSnapshot() {
  return false;
}

/** True on phones/tablets — used to avoid Lenis/transform bugs on iOS Safari. */
export function useCoarsePointer() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
