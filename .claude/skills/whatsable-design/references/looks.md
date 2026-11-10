# The four looks

Axel is still deciding which look the brand goes with, so all four stay alive. A page has a home look (`concept` on classic pages; connector pages are D at home) and can be viewed in the others at `/a/…`, `/b/…`, `/c/…`, `/d/…`. See them live at `/library/`.

Shared type everywhere: **Schibsted Grotesk** for display (`--f-d` / `--f-display`), **Hanken Grotesk** for body (`--f-b`), **JetBrains Mono** for labels (`--f-m`), **Unbounded 600** only for the wordmark (`--f-brand`).

---

## A · Product-true

*Calm and literal. The product UI does the talking.*

- **Feels like:** a well-made SaaS docs page. Light, quiet, precise.
- **Palette:** page #f6f6f3, ink #16161a, muted #5a5a60, hairlines #eaeae6, WhatsApp green #25d366 buttons with dark green text #07351c, label green #137a3b.
- **Type:** headlines 700, tracking −0.035em (h1 46–76 px, h2 36–56 px). Mono uppercase labels ("WHAT IT DOES").
- **Shape:** radii 14–24 px, 1 px borders, nearly flat shadows.
- **Signature moves:** a setup widget in the hero that completes as you scroll; a plain feature grid with one dark card; a with/without comparison; Axel's help card.
- **Code:** `src/components/concepts/A.tsx`, CSS `src/app/concept-a.css`, classes `a-*`, wrapper `.lp.lpa`.
- **Home look of:** /crm/pipedrive, /automation/make, /ai/clinics/*.
- **Pick it when:** the audience is technical or skeptical and wants to see exactly how it works.

## B · Resend-confident

*Dark metal and glow. Confident, developer-grade.*

- **Feels like:** Resend, Linear. Black, chrome, a green glow.
- **Palette (dark):** page #000, text #ededed, white headline with a chrome gradient, metal card gradients #1b1b1b → #121212, hairlines #262626, label green #4ade80. Outgoing chat bubbles are glossy green gradients. A full light theme exists (`theme: "light"`, `?theme=light`).
- **Type:** headlines 600, tracking −0.045 to −0.055em, h1 up to 120 px. Mono uppercase green labels.
- **Shape:** 18–24 px radii, metal surfaces with an inset top highlight, deep soft shadows.
- **Signature moves:** a bento that lights up tile by tile; a pinned timeline that fills as you scroll; an orbit of integration logos; a flow from trigger to WhatsAble to chat in the hero.
- **Code:** `src/components/Page.tsx`, `src/components/sections/{Hero,Sections,Chrome}.tsx`, visuals in `src/components/visuals/`. CSS `src/app/globals.css` (tokens at the top, dark and light), classes `b-*`, wrapper `.lp[data-theme]`.
- **Home look of:** /automation/n8n, /ai, /ai/real-estate/* (and any page without `concept`).
- **Pick it when:** builders and automation people (n8n, Make, Zapier) or anything that should feel technical and premium.

## C · Pocket

*Bold green, huge statements, playful.*

- **Feels like:** a consumer app launch. Big type, stickers, energy.
- **Palette:** page #f6f6f3, ink #141414 (black buttons), a WhatsApp-green hero block #25d366 with deep green text #052a16, red "hot" words for pains, yellow for highlights.
- **Type:** headlines 900, tracking −0.05em, line-height 0.9 (h1 56–104 px). Statements as full-width sentences.
- **Shape:** big radii 18–48 px, borderless white cards, soft long shadows.
- **Signature moves:** a green hero card with sticker chats; faces of real reviewers; the "maze" (pain statements that fly in card by card); a pinned scroll story through the features, one at a time.
- **Code:** `src/components/concepts/C.tsx`, `src/components/motion/Story.tsx`, CSS `src/app/concept-c.css`, classes `c-*`, wrapper `.lp.lpc`.
- **Home look of:** /crm/monday, /automation/zapier, /ai/car-dealers/*.
- **Pick it when:** non-technical owners, emotional pain points, social ads.

## D · Lifestyle

*Real people, warm colours, chats floating over photos. The newest look and the closest to the new brand.*

- **Feels like:** Manychat, Airbnb. Human, warm, sunny.
- **Palette:** oat page #f6f0e8, espresso ink #1f1915, muted #6f655c, warm card #fffdfa, fills #f0e8dd, coral accent #ef5d3c (label #c24a2c), pastel fills peach #f8dccf, sky #dde6f1, lilac #e8def6; highlighter peach #f8c9b6. WhatsApp green only inside WhatsApp UI. Warm brown shadows `rgba(70,45,25,.32)`.
- **Type:** headlines 800, tracking −0.045em, big and friendly; hero words rise in one by one.
- **Shape:** generous radii (36–44 px cards), photos as soft breathing blobs (gooey SVG mask), floating bubbles, overlapping layers.
- **Signature moves:** the hero eye path (headline → WhatsApp chip → frosted AI window → phone fills); an always-moving marquee of faces; a pinned prompt box; owner photos with chat bubbles on top; a "Book of Manners"; a WhatsApp-wallpaper chat that learns your style.
- **Code:** `src/components/your-ai/YourAi.tsx` (sections), `Live.tsx` (animated demos: HeroLoop, AskStage, ContextDemo, DayDemo, TeamInbox). CSS: `src/app/your-ai.css` (tokens for all looks on connector pages + base `y-*`), `src/app/your-ai-3.css` (the D palette and later passes). Wrapper `.lp.lpc.lpy.lpy--d`.
- **Home look of:** /your-ai.
- **Pick it when:** small business owners, anything human and everyday, social ads with faces.

---

## Connector pages in A, B, C

Connector pages render in every look through the `.lpy--a|b|c|d` token layers in `your-ai.css`, with the same `c-*`/`y-*` markup. So `/b/your-ai` is the connector page in B's palette, not B's classic sections. That's expected.

## The token bridge (for everything new)

New sections never read a look's private tokens. They read `--s-*`, which every look maps in `src/sections/kit.css`:

| Token | Meaning |
|---|---|
| `--s-page`, `--s-card`, `--s-fill` | page background, raised surface, quiet inset fill |
| `--s-ink`, `--s-muted` | main text, secondary text |
| `--s-line`, `--s-card-line` | hairlines and card borders (may be transparent) |
| `--s-accent`, `--s-accent-ink`, `--s-accent-soft` | the look's accent, text on it, a soft tint |
| `--s-label` | small uppercase labels |
| `--s-highlight` | the marker behind a highlighted word |
| `--s-shadow`, `--s-shadow-lg` | card and hero shadows |
| `--s-r-l`, `--s-r-m`, `--s-r-s` | radii: big card, inner card, chip |
| `--s-display`, `--s-body`, `--s-mono`, `--s-h-weight`, `--s-track` | type |
| `--s-ease` | the default easing (expo-out) |

Also in the bridge: `--s-wa`, `--s-wa-on`, `--s-wa-tick`, WhatsApp's own UI colours (unread badge, read ticks), the same in every look and only for drawn WhatsApp UI.

If a new section truly needs a colour that isn't here (say, a pastel fill), add the token once to the base `.lp` block in `kit.css` (every look inherits it), then override it in a look's block only where that look needs a different value. Check it in all four looks. Don't hard-code it in the section.
