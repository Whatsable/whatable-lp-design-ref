import type { LandingPage } from "@/content/types";
import { LINKS } from "@/content/shared";

/**
 * Where every CTA on a page goes. One page, one destination.
 * Incoming ad params (utm_*, fbclid) are merged in by the Runtime at load.
 */
export function ctaHref(page: Pick<LandingPage, "path" | "cta">, extra: Record<string, string> = {}) {
  const url = new URL(page.cta.kind === "call" ? LINKS.demo : LINKS.signup);
  url.searchParams.set("utm_source", "lp");
  url.searchParams.set("utm_medium", "landing");
  url.searchParams.set("utm_campaign", page.path.replace(/^\//, "").replace(/\//g, "_") || "home");
  url.searchParams.set("lp", page.path);
  for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v);
  return url.toString();
}
