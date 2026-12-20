/**
 * Returns true when the user has asked the OS/browser to reduce motion.
 * Used to skip view transitions and smooth scrolling.
 */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
