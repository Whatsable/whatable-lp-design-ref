# Section catalogue

Use these keys in a page's `sections: [...]` list. Open `/library/a/` … `/library/d/` to see each one drawn, tagged with its key and file. The key list in code: `CLASSIC_KEYS` (`src/content/types.ts`) and `CONNECTOR_KEYS` (`src/content/pages/your-ai.ts`).

**How a `sections` list behaves.** One list serves every look of the page: in each look it decides which sections show and their order, and keys a look doesn't have are skipped. So:
- start from the **home look's** default order (the tags on `/library/<home look>/`, or the `entries` list in its renderer), then edit;
- if you want the compare views (`/b/…`, `/c/…`) complete too, keep the other looks' extra keys in the list (`overview`, `integrations` for B; `people` for C). They're skipped in the looks that lack them;
- some content is required by the type (`faq`, `results`, `bento` on classic pages). To hide such a section, leave its key out of `sections`; the content can stay.

A section without content is skipped. On classic pages, optional content (`problem`, `overview`, `demo`, `useCases`, `deep`, `recipes`, `window: true`, `pricing: true`) only shows when present. Keys a look doesn't have are skipped in that look.

## Classic pages (looks A, B, C)

| Key | Content field | What it is for | A | B | C |
|---|---|---|---|---|---|
| `hero` | `hero` | Headline = the ad's promise, sub, CTA, a product scene (`hero.visual`: flow or phone) | split hero + setup widget | big chrome headline + scene | green hero card + sticker chats |
| `proof` | `proof` | Logos and one proof line right under the hero | logo row | logo row | reviewer faces + logos |
| `problem` | `problem` | The pain, in their words ("Sound familiar?") | with/without compare | strike list or cards | statement + flying maze + "the new way" |
| `overview` | `overview` | Three points + a product panel (code, rule or lead) | – | yes | – |
| `demo` | `demo` | Interactive phone: tap a question, the AI answers | yes | yes | yes |
| `use-cases` | `useCases` | Industry page → links to its use-case pages | yes | yes | yes |
| `bento` | `bento` | What it does, tile by tile, ending on a finale tile | feature grid | lighting bento | pinned scroll story |
| `mid-cta` | `midCta` | A short push halfway down | yes | yes | yes |
| `deep` | `deep` | One signature idea, a loop or a timeline | yes | yes (timeline is pinned) | yes |
| `recipes` | `recipes` | "Pick your first job": 3 starter automations | yes | yes | yes |
| `window` | `window: true` | The 24-hour WhatsApp rule, drawn simply | yes | yes | yes |
| `integrations` | `integrations` | Orbit of the tools it works with | – | yes | – |
| `people` | `results.quotes` | Founder-led help + real people | – | – | yes |
| `steps` | `steps` | How setup works, 3 steps (+ help line) | help card | animated stages | setup row |
| `results` | `results` | Stats and real reviews | reviews | stats + quotes | stats |
| `pricing` | `pricing: true` | Plan + price (uses `FACTS` in shared.ts) | yes | yes | yes |
| `faq` | `faq` | Objections, answered plainly | yes | yes | yes |
| `final` | `final` | Last headline + the CTA | yes | yes | yes |

In look A, `results` draws the reviews block, and `demo`, `use-cases`, `deep`, `recipes`, `window`, `pricing` reuse B's markup from `Sections.tsx`, re-skinned by A's tokens.

Default order per look is the order in its renderer (`Page.tsx`, `concepts/A.tsx`, `concepts/C.tsx`).

## Connector pages (looks A, B, C, D)

Every block except `hero` and `final` is optional. Things to know:
- `asks` shows only its first 3 items (that keeps the pin to about three scrolls).
- `hero.photo` picks the photo in D's hero blob (default "realtor"); `setup.popup.icon` the account avatar (default "home"). Hero chat times are fixed in `Live.tsx` (evening, ~21:46).
- The header links "How it works" and "Pricing" appear only when `asks` / `pricing` are on the page. `related` sets the footer links.
- D's final section shows a row of faces only when `faces` is on the page.
- `?v=<industry key>` opens that tab of the `day` demo. Connector heroes have no headline variants yet; make a separate page per ad instead.

| Key | Content field | What it is for |
|---|---|---|
| `hero` | `hero` | Headline with the WhatsApp chip, sub, CTA; the animated loop: AI window → beam → phone (D: inside a blob photo) |
| `faces` | `faces` | D only. Endless marquee of owners with a chat bubble each ("for every business where WhatsApp never stops") |
| `works` | `works` | Which AIs it works with + a small proof line with faces |
| `asks` | `asks` | **Pinned.** The prompt box: typed asks, each with a result. The page's one pinned section |
| `setup` | `setup` | Three equal cards: sign in to WhatsApp Business, linked, say hello |
| `mid-cta` | `mid` | One line + CTA |
| `together` | `together` | "You and your AI": you ask / it handles / dinner summary / morning brief |
| `context` | `context` | It looks things up (CRM, calendar) before replying, shown per customer case |
| `day` | `day` | A day in an industry: tabs, owner photo, chat, what it did, a check-in |
| `tweak` | `tweak` | Change behaviour by asking, with examples |
| `manners` | `manners` | The Book of Manners (rules) + it learns your style from past messages |
| `pocket` | `pocket` | Voice notes, your own number, team inbox |
| `people` | `quotes`, `help` | Real reviews (with faces) + the founder help line |
| `pricing` | `pricing` | Plans + Autopilot add-on strip |
| `faq` | `faq` | Questions |
| `final` | `final` | Closing headline with chip + CTA (D: faces row) |

Autopilot (the paid hands-off add-on) may be the subject of at most two sections per page; naming it in passing elsewhere is fine. On /your-ai the `together` section introduces it and `pricing` sells it.

## Custom sections (any page, any look)

Listed in `src/sections/registry.tsx` (`EXAMPLES` describes each one). Use them as objects in the list:

| Type | What it is for | Props |
|---|---|---|
| `statement` | One big sentence with a highlighted phrase sweeping in. A breather or the page's belief. Max once per page | `text`, `highlight` (must appear in text), `caption?`, `cta?` |
| `busy-inbox` | The same WhatsApp chat list before (unread badges) and after the AI answered (blue ticks, its reply as preview; rows without `reply` stay "for you"). The pain and the relief in one picture, best right after the hero | `title`, `label?`, `lede?`, `before: { tag, note? }`, `after: { tag, note?, youTag? }`, `rows: { face, name, time, msg, unread, reply? }[]` (4–5), `cta?` |

When nothing here conveys your message well, design a new one: `new-section.md`.

## Good page shapes

- **Ad for one use case (classic):** hero → proof → problem → demo or bento → mid-cta → steps → results → pricing → faq → final. 9–11 sections.
- **Industry page:** hero → proof → problem → use-cases → bento → steps → results → faq → final.
- **Connector, short (for a narrow, one-industry ad):** hero → [a custom section like `busy-inbox`] → asks → setup → people → pricing → faq → final. Skip `faces`: its marquee of many trades says "for everyone", which dilutes a dentists-only ad.
- Fewer, stronger sections beat a long page. Every section must earn its place by answering a question the visitor has at that point.
