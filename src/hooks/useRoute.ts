import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../utils/motion";

export type AppRoute = "home" | "projects";

export function getRouteFromHash(
  hash: string = typeof window === "undefined" ? "" : window.location.hash,
): AppRoute {
  const route = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  return route === "projects" ? "projects" : "home";
}

/**
 * Runs a route update inside a same-document View Transition when the browser
 * supports it and the user has not asked for reduced motion. Without support
 * (or with reduced motion), the update happens immediately.
 */
function transitionRoute(update: () => void) {
  if (
    typeof document === "undefined" ||
    typeof document.startViewTransition !== "function" ||
    prefersReducedMotion()
  ) {
    update();
    return;
  }

  document.startViewTransition(() => {
    flushSync(update);
  });
}

/**
 * Hash-based router for the two portfolio routes:
 *   #/          -> home
 *   #/projects  -> full project archive
 *
 * Hash routing works on GitHub Pages (including project sites such as
 * /portfolio/) without server-side SPA rewrites.
 */
export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window === "undefined"
      ? "home"
      : getRouteFromHash(window.location.hash),
  );
  const routeRef = useRef(route);

  const commitRoute = useCallback((next: AppRoute) => {
    if (routeRef.current === next) return;
    routeRef.current = next;
    transitionRoute(() => setRoute(next));
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      commitRoute(getRouteFromHash(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [commitRoute]);

  const navigate = useCallback((next: AppRoute) => {
    if (routeRef.current === next) return;

    const nextHash = next === "projects" ? "#/projects" : "#/";
    routeRef.current = next;
    transitionRoute(() => {
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRoute(next);
      window.scrollTo(0, 0);
    });
  }, []);

  return { route, navigate };
}
