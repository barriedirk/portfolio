import { useCallback, useEffect, useState } from "react";

export type AppRoute = "home" | "projects";

export function getRouteFromHash(
  hash: string = typeof window === "undefined" ? "" : window.location.hash,
): AppRoute {
  const route = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  return route === "projects" ? "projects" : "home";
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

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    const nextHash = next === "projects" ? "#/projects" : "#/";
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);
    window.scrollTo(0, 0);
  }, []);

  return { route, navigate };
}
