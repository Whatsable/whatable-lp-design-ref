# A new look

Use this when the user wants a visual direction none of A–D covers (for example a look built directly on the new brand board: tangerine, cream, ink, Unbounded). Don't create a look to fix one section; change the section.

## What a look is

1. **Tokens:** a palette, type settings, radii, shadows.
2. **A wrapper class** on the page root that sets those tokens.
3. **A way to draw sections.** Either its own renderer with its own sections (like A, B, C), or a token layer over an existing renderer (like the connector pages, where `.lpy--a|b|c|d` re-skin the same markup).

## The light way: a token layer (recommended first)

For a connector-family look E:
1. Add `"e"` to the `YConcept` type in `src/components/your-ai/YourAi.tsx` and to `CONNECTOR_LOOKS` in `src/app/[...slug]/page.tsx`.
2. Create `src/looks/e.css` (import it in `src/app/layout.tsx`) with a `.lpy--e { --y-…: … }` block that sets every `--y-*` token (copy the `.lpy--d` block in `your-ai-3.css` as the starting list), plus `.lp.lpy--e { --s-…: … }` for the bridge.
3. Only where tokens can't express it, add scoped overrides under `.lpy--e …` in the same file.
4. Add the look to `src/sections/types.ts` (`Look`), to the library (`LOOKS` in `src/app/library/page.tsx`, `generateStaticParams` in `src/app/library/[look]/page.tsx`) and to `looks.md`.
5. Shoot every connector section in E. Fix contrast and any section that breaks.

## The full way: its own renderer

Only if the look needs a different page structure. Copy the closest renderer (`concepts/C.tsx` is the most self-contained), give it its own class prefix (`e-*`) and CSS file, build its sections with an `entries` list and `<Arrange>` exactly like the others, and wire it into `Page.tsx` and the route. Map the bridge tokens in `kit.css` so custom sections work in it too. This is a multi-session job; agree on it with the user first.

## Quality bar for a look

A look is a point of view, not a palette swap: decide its personality in one line (like "Calm and literal. The product UI does the talking."), its signature moves, and what it never does. Write that into `looks.md` before building.
