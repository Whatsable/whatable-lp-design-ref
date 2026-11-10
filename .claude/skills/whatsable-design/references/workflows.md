# Workflows

Always finish with the verify loop at the bottom.

## Edit copy on a page

1. Find the page file: the URL path maps to `src/content/pages/<path>.ts` (or `<path>/index.ts`). Connector pages are listed in `CONNECTOR_PAGES` in `src/content/registry.ts`.
2. Some pages inherit from a parent with `...industry` spreads (use-case pages spread their industry page). Change the child unless the user wants every child changed.
3. Shared facts (prices, counts, links, reviews) live in `src/content/shared.ts`. Change them there, once.
4. Follow `copy.md`. Check the page doesn't now say something twice.

## Remove, add back or reorder sections on one page

Add or edit `sections` in that page's content file. Copy the **home look's** default order from the tags on `/library/<look>/` (or the `entries` list in its renderer), then edit it. Read "How a `sections` list behaves" in `sections.md` first.

```ts
// src/content/pages/crm/pipedrive.ts (home look A). FAQ removed, pricing above the reviews.
// "overview" and "integrations" (B only) and "people" (C only) keep the compare views complete.
sections: ["hero", "proof", "overview", "bento", "problem", "demo", "use-cases", "mid-cta", "deep", "recipes", "window", "integrations", "people", "steps", "pricing", "results", "final"],
```

- Removing a section here affects only this page. Never comment out a section in a renderer to hide it on one page.
- Child pages that spread a parent (`...industry`) inherit its `sections`. Override it on the child when needed.
- After reordering, re-read the page top to bottom: does each section answer the question a visitor has at that point? Does the mid CTA still sit after the value is clear?

## New page

0. **Check what exists.** Look through the hub (`/`) and `registry.ts`: is there already a page for this ad or audience (e.g. `/ai/clinics/reminders` already sells "fewer no-shows")? If so, ask whether to improve that one, add a variant, or make a second page on purpose.
1. **Brief first (write it down in your reply):** the ad and audience, the promise (headline), the one action (`cta`), the proof you have, which family and look.
   - Classic family (CRM, automation, AI-by-industry, use case) → `LandingPage`, home look via `concept: "a" | "b" | "c"` (omit for B).
   - Connector family (the AI connector product, or anything that should look like /your-ai) → `ConnectorPage`, home look D.
2. **Start from the closest existing page.** Copy its file to the new URL path, or spread it (`...industry`) and override what differs. Use-case pages are short this way (see `src/content/pages/ai/real-estate/viewings.ts`).
   - Connector pages under /your-ai go in `src/content/pages/your-ai/<name>.ts` (a folder next to `your-ai.ts`, that's fine). Spreading `...yourAi` keeps pricing, reviews and FAQ in sync; then override every block whose words are about another audience (`hero`, `asks`, `setup`, `final`, `faq`, …), set `hero.photo` and `setup.popup.icon`, and set blocks you don't want to `undefined` rather than leaving another audience's content around.
3. Write the content. Reuse `FACTS`, `QUOTES`, `LINKS` from `shared.ts`. Set `meta.title` and `meta.description` for the ad. Pick `related` links for the footer.
4. Pick sections with a `sections` list (see good page shapes in `sections.md`). Fewer, stronger sections.
5. **Register it** in `src/content/registry.ts` (`PAGES` or `CONNECTOR_PAGES`). Without this the page doesn't exist.
6. If the page needs a section that doesn't exist, design it (`new-section.md`). Don't bend an existing section into saying something it can't.
7. Verify.

## New ad variant on an existing page

Add a key to `hero.variants` (`copy.md`, "Ad variants"). Test with `?v=<key>`. On connector pages, `?v=<industry key>` also opens that tab of the `day` demo.

## Change a built-in section's design

This changes it on every page that uses that look, so be sure that's wanted.

1. Find it: `/library/<look>/` tags each section with its file. The CSS is in that look's file (`looks.md`).
2. Edit in place, the smallest change that works. Keep the look's own tokens and classes. Leave a short comment explaining why.
3. If the change is big, consider building a new custom section instead and switching the pages that want it, so the old one stays intact for the others.
4. Shoot every page that uses the look, not only the one you were looking at.

## New section or component

`new-section.md`.

## New look

`new-look.md`.

## Remove a page

Remove it from `registry.ts`, delete its content file, and remove links to it in other pages' `related` and `useCases`. `npm run check` fails on dead internal links.

## Verify (every time)

```bash
npm run check                          # types, build, design guard
npm run shots -- /changed/page/ /another/page/
npm run shots -- --reduced /changed/page/
```

Shots are taken from the last build, so always `check` first (or add `--dev` to shoot the running dev server). Open the screenshots in `shots/` (desktop and phone) and look at them properly: spacing, alignment, crops, faces, overflow, sticky CTA, what the first frame looks like. Fix, re-shoot, then go through `checklist.md`. If the dev server is running you can also look at http://localhost:4321/<path>/.
