# Whatsable landing pages

Ad landing pages for Whatsable (WhatsApp for businesses), meant for `lp.whatsable.app`. Every page answers one ad: one person, one promise, one action. This is a static Next.js site: `npm run build` writes plain HTML to `out/`, which can be hosted anywhere.

**Before you change anything visual or any copy, load the `whatsable-design` skill** (`.claude/skills/whatsable-design/SKILL.md`; `design-skill/` at the top level is a shortcut to the same folder). It holds the design language, the four looks, the section catalogue and the workflows. The bar is high, on purpose: premium, human, calm, nothing that looks vibe-coded.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:4321 (routes need a trailing slash: `/your-ai/`) |
| `npm run check` | Types, production build, then the design guard. Run it before you say you're done. |
| `npm run shots -- /your-ai/ /crm/pipedrive/` | Screenshots of the last build, desktop and phone, into `shots/`. Run `check` first. Look at them. |
| `npm run build` | Static export into `out/`. That folder is the whole website. |

## Map

```
src/content/          WORDS. One file per page, at the same path as its URL.
  types.ts            LandingPage: the classic page model (looks A, B, C)
  pages/your-ai.ts    ConnectorPage: the connector page model (looks A, B, C, D) + the /your-ai page
  registry.ts         Every page must be listed here (PAGES, CONNECTOR_PAGES)
  shared.ts           Facts, links and real reviews every page reuses
src/components/       BUILT-IN SECTIONS of the four looks
  concepts/A.tsx      Look A renderer and its own sections
  Page.tsx            Look B renderer (sections in sections/Sections.tsx, Hero.tsx, Chrome.tsx)
  concepts/C.tsx      Look C renderer
  your-ai/            Look D (and the connector family in A/B/C): YourAi.tsx, Live.tsx (animated demos)
  motion/Motion.tsx   The one scroll engine (data-scrub="view" | "pin")
  ui.tsx              Icon, Logo, Bubble primitives
src/sections/         THE KIT FOR NEW SECTIONS. Work in all four looks.
  kit.tsx, kit.css    Frame, Heading, CtaButton + the --s-* token bridge
  registry.tsx        Custom sections a page can use (statement, …)
src/app/              Routes and the legacy look CSS (see "Legacy CSS")
  library/            /library: the live design system and every section, tagged
public/               people/ (photos), people/faces/ (portraits), logos/, masks/
scripts/              guard.mjs (design checks), shots.mjs (screenshots)
```

## How a page works

- A page is a content file plus a line in `src/content/registry.ts`. Its URL is its path.
- It renders in its home look, and again at `/a/…`, `/b/…`, `/c/…` (and `/d/…` for connector pages) to compare looks.
- `sections: [...]` in the content file picks which sections show and in what order. Leave it out for the look's default order. Strings are built-in sections; objects like `{ type: "statement", … }` are custom sections from `src/sections/registry.tsx`.
- Change one page by editing its content file, never the renderer. A renderer edit changes every page in that look.
- `?v=<key>` swaps the hero headline for an ad variant (`hero.variants`). `?theme=light|dark` flips classic pages.
- `/library/` shows every look's tokens; `/library/a/` … `/library/d/` show every section with its key and file.

## Golden rules (details in the skill)

1. Every fact appears once per page. If a visual says it, the copy next to it doesn't.
2. One CTA label per page, used everywhere. No second "secondary" action unless it truly helps.
3. Real-looking UI (the WhatsApp Business app, ChatGPT-style windows, real logos), simplified, with little text.
4. People with visible faces. Organic, soft shapes over stacks of rectangles.
5. WhatsApp green only inside WhatsApp UI in look D. Each look keeps its own palette, via tokens.
6. Motion leads the eye in a planned order. At most one pinned section per page, passable in about 3 scrolls.
7. Never say "no card" or oversell "free". No prices outside the pricing section.
8. The wordmark is "Whatsable" (capital W only) in Unbounded 600, with the tangerine three-bar mark.
9. New styles go in new files under `src/sections/<name>/`, using `--s-*` tokens. Don't append to the legacy CSS.
10. Check desktop (1440) and phone (390), with motion and with reduced motion, before calling it done.

## Legacy CSS

`src/app/globals.css` (B), `concept-a.css`, `concept-c.css`, `your-ai.css` and `your-ai-3.css` (D) hold the four looks, about 14k lines built up over many design rounds. They work; treat them as frozen. Fix a real bug there if you must, in place, with a comment. New work goes in `src/sections/`. `npm run check` warns when these files change.

## Open facts, confirm with Axel before ads run

- Pricing on /your-ai is a draft: Free up to 15 contacts, Starter $19 for 150, Pro $49 for 500, Autopilot add-on +$29.
- Which AI plans support connectors (Gemini and Grok?).
- Reviewer photos `r-omar`, `r-stanley`, `r-luka` are stand-ins on real reviews. Replace them with the real people, or remove the photos.
- Claims and numbers listed in `PROPOSALS.md` (customer counts, ratings, stats).
- Product photos in `public/people/*.webp` are AI-generated and illustrative. Never pair them with a real quote.
