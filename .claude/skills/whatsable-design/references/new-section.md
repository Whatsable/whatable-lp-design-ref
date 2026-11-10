# Designing a new section

You're free to invent: a new hero visual, an industry-specific demo, a comparison, a calculator, a testimonial wall. The system only asks that it meets the principles and works in every look. Two reference implementations: `src/sections/statement/` (simple: type and a scroll-driven marker) and `src/sections/busy-inbox/` (rich: drawn WhatsApp UI, overlap, an ordered scroll sequence, a phone layout). Read both first.

## 1. Design it in words first

Answer briefly, in your reply, before writing code:
- **The one thing** a visitor should understand or feel here, in one sentence.
- **Why existing sections don't do it** (check `/library/` and `sections.md`).
- **The visual:** what real thing it shows (a WhatsApp chat, a calendar, a CRM card, an owner's photo). Real-looking, simplified, little text.
- **Shape:** how it avoids being a stack of rectangles (overlap, soft masks, a single surface, a photo with a floating bubble).
- **Motion:** what moves, in what order, and what the still/reduced-motion version looks like. Pinned? Almost certainly not (one per page, and pages usually have one).
- **Phone:** how it stacks at 390 px.

## 2. Build it

```
src/sections/<name>/<Name>.tsx     the component
src/sections/<name>/<name>.css     its styles, imported by the component
```

```tsx
import type { SectionCtx } from "../types";
import { CtaButton, Frame, Heading } from "../kit";
import "./<name>.css";

export type <Name>Props = { title: string; items: { … }[] };

export function <Name>({ title, items, ctx }: <Name>Props & { ctx: SectionCtx }) {
  return (
    <Frame ctx={ctx} name="<name>">
      <Heading ctx={ctx} label="…" title={title} />
      …
    </Frame>
  );
}
```

- **`Frame`** gives the look's page width and the shared vertical rhythm. **`Heading`** renders the look's own heading markup. **`CtaButton`** is the page's one CTA in the look's button style (`ctx.href`, `ctx.ctaLabel`). Use them; don't recreate headings or buttons.
- **Class names:** prefix everything `s-<name>-…`. Never style another look's classes from your file.
- **Colours, radii, shadows, fonts: `--s-*` tokens only** (`looks.md`, token bridge). No hex values, no `--y-*`/`--bg`. If you need a new token, add it to the base `.lp` block in `src/sections/kit.css` and override it per look only where needed (`looks.md`).
- **`ctx.look` / `ctx.family`** let you adapt per look when it matters (for example a darker treatment in B). Keep these branches small.
- **Assets:** logos via `<Logo name="…"/>` and icons via `<Icon name="…"/>` from `@/components/ui` (no emoji as icons). Owner photos via `Pic`, faces via `FacePic` from `@/components/your-ai/Live` (fine to import). Their base styles live in the connector CSS (`.y-pic`, `.y-fc`, which read `--y-*`), so give them your own `s-<name>-…` class for size, radius and fallback background, so they look right on classic pages too. Need a new photo? Ask the user; never use a stranger's face next to a real quote.
- **Interactive or looping?** Make it a client component (`"use client"`) and follow the `useOnScreen` + `sleep` pattern in `Live.tsx`; skip loops under reduced motion.
- **Motion** per `motion.md`: final state by default, movement under `.mo`.
- **Content** comes in as props, so pages decide the words. No copy hard-coded inside the component except tiny UI chrome (like "Today" in a chat header).

## 3. Register it

In `src/sections/registry.tsx`:
1. `import { <Name>, type <Name>Props } from "./<name>/<Name>";`
2. Add `| ({ type: "<name>" } & <Name>Props)` to `CustomSection`.
3. Add `"<name>": (p, ctx) => <<Name> {...p} ctx={ctx} />` to `CUSTOM`.
4. Add a realistic sample to `EXAMPLES` with a one-line note on when to use it.

TypeScript will now accept `{ type: "<name>", … }` in any page's `sections`, and `/library/a/` … `/library/d/` will show it at the bottom in every look.

## 4. Review it like Christian would

- Shoot it in **all four looks** (`/library/a/` … `/library/d/`) and on the real page, desktop and phone, with and without reduced motion.
- Does it look like it was always part of each look? Same heading scale, same spacing rhythm, same button?
- Is there one rectangle too many? A line of text too many? Anything misaligned by a few pixels?
- Does it repeat a fact the page already states?
- Would it hold up next to the hero of /your-ai? If not, keep going.
- Add it to the catalogue table in `sections.md` (custom sections) so the next person knows it exists.
