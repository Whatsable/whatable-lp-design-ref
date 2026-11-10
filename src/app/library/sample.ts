import type { LandingPage } from "@/content/types";
import { PAGES, pageByPath } from "@/content/registry";

/**
 * A classic page with every optional section filled, borrowed from the real
 * pages, so /library/a, /b and /c can draw every section once.
 */
const base = pageByPath("/crm/pipedrive")!;
const pick = <K extends keyof LandingPage>(k: K) => base[k] ?? PAGES.find((p) => p[k])?.[k];

export const SAMPLE: LandingPage = {
  ...base,
  theme: "dark", // B's home theme; A and C always render light
  problem: pick("problem"),
  overview: pick("overview"),
  demo: pick("demo"),
  useCases: pick("useCases"),
  deep: pick("deep"),
  recipes: pick("recipes"),
  window: true,
  pricing: true,
  sections: undefined,
};
