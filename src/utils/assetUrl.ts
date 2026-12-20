/**
 * Resolves a public asset path (e.g. "/images/foo.jpg") against the app's
 * deployed base URL so assets keep working under /portfolio/ on GitHub Pages.
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, "")}`;
}
