# Hey Axel, start here

These are the Whatsable landing pages: every page we designed, in all four looks, plus a design system your Claude can build with. You tell Claude Code what you want ("add a pricing section to the Pipedrive page", "make a page for dentists", "design a section that shows X") and it builds it in the same design language and checks its own work.

## What's in the folder

| | |
|---|---|
| `START-HERE.md` | This guide |
| `design-skill/` | **The design system, in words**: principles, the four looks, every section, copy and motion rules. Start with `SKILL.md`, then `references/principles.md`. Your Claude reads it before every design change. |
| `CLAUDE.md` | How the project works, for Claude (and for you, if you're curious) |
| `src/content/pages/` | The words on every page, one file per page |
| `src/sections/` | New building blocks that work in every look |
| `public/` | Photos, portraits and logos |

`design-skill` is a shortcut to `.claude/skills/whatsable-design`, where Claude Code expects skills. It's the same files, so edit either. Finder hides folders that start with a dot; press **Cmd + Shift + .** to show them.

## 1. Set up (once, about 5 minutes)

You need [Node.js](https://nodejs.org) 20 or newer and Claude Code.

```bash
cd whatsable-lp
npm install
```

Open the `whatsable-lp` folder in Claude Code (desktop app: open the folder as a project; terminal: run `claude` inside it). Claude reads `CLAUDE.md` and the design skill (`design-skill/`) by itself.

Screenshots use Google Chrome if you have it. If you don't, run `npx playwright install chromium` once.

## 2. Look around

```bash
npm run dev
```

- http://localhost:4321/ : every page, grouped. Use "Compare" to see a page in look A, B, C or D.
- http://localhost:4321/library/ : the design system. The four looks with their colours and type.
- http://localhost:4321/library/d/ : every section of a look, tagged with its name. Use those names when you talk to Claude.

In the Claude desktop app, Claude can open the preview itself.

## 3. Ask Claude for things

Talk about what you want, not how to code it. Some examples:

- "On /crm/pipedrive, remove the FAQ and move pricing above the reviews."
- "Make a new ad page for dentists who want fewer no-shows. Use look C. Keep it short."
- "Add a headline variant to /ai/real-estate/viewings for an ad about weekend viewings."
- "Design a new section for /ai/clinics that shows a missed call turning into a booked appointment on WhatsApp."
- "Show me /your-ai in look B and tell me what would need to change to make B the main look."
- "Create a new look based on our brand board: tangerine, cream, Unbounded headlines."

Claude follows the design rules in `design-skill/`. Before it says it's done, it runs `npm run check` and looks at its own screenshots. If something looks off, tell it plainly, the way you'd tell a designer.

## 4. Undo

The folder is a git repository with one starting commit. Ask Claude to "commit this" when you like a result, and "go back to the last commit" if you don't. Nothing leaves your computer unless you publish it.

## 5. Publish

```bash
npm run build
```

The `out/` folder is the whole website, plain HTML. Upload it to any static host (Netlify, Vercel, Cloudflare Pages, your own server) and point `lp.whatsable.app` at it. Ask Claude to help with the host you pick.

## 6. Before ads run

These are still placeholders, so please confirm or replace them:

- Pricing on /your-ai: Free up to 15 contacts, Starter $19 for 150, Pro $49 for 500, Autopilot +$29. All drafts.
- Which AI plans support connectors (Gemini and Grok?).
- Three reviewer photos are stand-ins on real Trustpilot reviews (Omar, Stanley, Luka). Swap in the real people or remove the photos. `npm run check` reminds you.
- Numbers and claims listed in `PROPOSALS.md` (customer counts, ratings, stats).
- The people photos on /your-ai are AI-generated illustrations. They're labelled as such in the footer.

Have fun with it. Christian
