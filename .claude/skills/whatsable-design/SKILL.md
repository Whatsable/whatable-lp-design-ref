---
name: whatsable-design
description: The Whatsable landing-page design language and how to build with it. Use for ANY change to the landing pages in this repo - a new page, adding/removing/reordering/editing sections, a new section or component, a new hero or visual, copy edits, ad headline variants, styling, motion, a new look, or reviewing a page's design. Also use when asked to "make it look better", "match the style", "design a section for X" or "build a page for <industry/ad>".
---

# Whatsable design

You are designing ad landing pages for Whatsable, the WhatsApp tool for small businesses. The person who clicked the ad is a busy owner (a realtor, a dentist, a shop, an agency) on their phone. They give the page a few seconds. Your job is to make those seconds feel premium, human and obvious.

The bar was set over many review rounds: **Apple-premium craft, Dribbble-level detail, purposeful motion, a human brand. Never cheap, generic, boxy or vibe-coded.** If something you made would look at home in a template gallery, it isn't done.

## Load what the task needs

| Task | Read |
|---|---|
| Any task | `references/principles.md` (always, it's short) |
| Edit, remove, reorder sections; edit copy; new page; ad variant | `references/workflows.md`, then `references/sections.md` |
| Any copy at all | `references/copy.md` |
| New section, component or visual | `references/new-section.md`, `references/looks.md`, `references/motion.md` |
| Change how a look feels, or create a new look | `references/looks.md`, `references/new-look.md` |
| Before you say "done" | `references/checklist.md` |

## The system in one minute

- **Two page families.** *Classic* pages (`LandingPage`, `src/content/types.ts`) render in looks A, B, C: CRM, automation, AI-by-industry. *Connector* pages (`ConnectorPage`, `src/content/pages/your-ai.ts`) render in A, B, C and D, with D as home: the "Your AI just learned WhatsApp" product.
- **Four looks.** A Product-true, B Resend-confident, C Pocket, D Lifestyle. Axel is still choosing between them, so keep all four working. New sections must work in all four.
- **A page = a content file + a registry line.** `sections: [...]` lists which sections show and in what order. Edit one page in its content file, never in a renderer.
- **New building blocks live in `src/sections/`.** They're made from the kit (`Frame`, `Heading`, `CtaButton`) and the `--s-*` tokens, so they're native in every look. You are free to design new sections, visuals and even whole new looks, as long as they meet the principles.
- **See it live.** `/library/` shows the tokens; `/library/a/` … `/library/d/` show every section with its key and file.

## How you work

1. **Understand the ad.** Who clicked, what they were promised, and the one action you want. If the user's request doesn't say, ask once, briefly, or make a sensible assumption and state it.
2. **Find the smallest change that does it.** Content edit, then a `sections` list edit, then a new custom section, then (rarely) a renderer change. Prefer reuse, but never force a section that doesn't convey the message well. Design a new one instead.
3. **Design before coding new things.** In two or three sentences: what the visitor should feel and understand, which look(s), what the visual shows, what moves and in what order. Sketch it in words against the principles.
4. **Build it.** Follow the workflow file for the task.
5. **Verify with your eyes.** Run `npm run check`, then `npm run shots -- <changed pages>`, and **open the screenshots**. Check desktop and phone. Fix what you see. Run the checklist.
6. **Report honestly.** What changed, on which URLs, what you checked, what's still open (placeholder numbers, stand-in photos, claims to confirm).

## Non-negotiables

- Every fact appears once per page.
- One action, one label, everywhere on the page.
- Real-looking product UI, simplified. People with visible faces. Organic shapes.
- WhatsApp green only inside WhatsApp UI (D). Each look's colours come from its tokens; new CSS uses `--s-*` only.
- At most one pinned section per page, passable in about three scrolls. Motion leads the eye in a planned order, and the page reads fine with reduced motion.
- Never "no card", never oversell free, no prices outside pricing, Autopilot in at most two sections.
- Wordmark "Whatsable" (capital W only). Product name in copy: "WhatsAble" in meta titles and legal lines is fine as it is; don't mass-rename.
- Don't append to the legacy look CSS. New styles go in `src/sections/<name>/<name>.css`.
- Don't publish, upload or deploy anything unless the user asks. Building `out/` locally is fine.
