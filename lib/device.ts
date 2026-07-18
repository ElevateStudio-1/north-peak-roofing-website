/** True for phones/tablets where Lenis + transform-heavy scroll breaks Safari. */
export function isCoarsePointerDevice(): boolean {
  if (typeof window === "undefined") return false;

  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches ||
    // iPadOS "desktop" mode / some WebViews report fine pointer but still touch
    (navigator.maxTouchPoints > 0 && window.innerWidth < 1024)
  );
}

/** Safari-safe hashchange notification. */
export function dispatchHashChange() {
  try {
    window.dispatchEvent(new Event("hashchange"));
  } catch {
    // ignore — active-state sync is best-effort
  }
}
