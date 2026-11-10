/**
 * Shared types for sections that work in every look.
 *
 * A "look" is a visual language (A, B, C, D). A "family" is a page model:
 *   classic   = LandingPage (CRM, automation and AI pages) · looks A, B, C
 *   connector = ConnectorPage (/your-ai and pages like it)  · looks A, B, C, D
 */

export type Look = "a" | "b" | "c" | "d";
export type Family = "classic" | "connector";

/** What every section gets from the page it sits on. */
export type SectionCtx = {
  look: Look;
  family: Family;
  /** Where every CTA on this page goes (already carries the utm params) */
  href: string;
  /** The page's one CTA label. Never invent a second one. */
  ctaLabel: string;
  path: string;
};
