# Copy

The reader is a small business owner on a phone, between customers. Write like a friendly, sharp founder talking to them, not like a SaaS brochure.

## Voice

- **Plain and specific.** "Reply to Lena and offer her Saturday at 11:00." beats "Automate customer communication."
- **Short.** Headlines under ~9 words. Subs one or two sentences. Card text one line where possible.
- **Human and a little warm.** Small, true moments: a viewing booked at 11 p.m., a dinner not interrupted. Light wit is welcome; jokes that need explaining aren't.
- **Outcome first, feature second.** Say what changes in their day, then how.
- **Concrete nouns and real numbers.** Names, times, prices, places. Use the real facts in `src/content/shared.ts` (`FACTS`, `QUOTES`, `LINKS`) instead of retyping them.
- **Not literal, not robotic.** Labels like "How you write / How it writes" were rejected as too literal. Say the idea simply: "It reads the messages you've already sent and picks up your tone."

## Structure

- Headline = the ad's promise, in the visitor's words. Variants go in `hero.variants` (`?v=key`).
- Every fact once per page (principle 2). Check before adding a line.
- One CTA label, everywhere: a verb + the thing ("Connect WhatsApp", "Get started", "Book a free setup call"). `cta.short` on connector pages for the phone header.
- FAQ answers objections the page doesn't already answer. Two to four sentences, straight answers.

## Never

- "No card" / "No credit card required" (people do enter a card). Don't oversell "free".
- Prices outside the pricing section (FAQ may quote plans when asked directly).
- Hype words: revolutionize, supercharge, seamless, unlock, leverage, game-changer, cutting-edge, effortless, next-level, AI-powered as a selling point, "in today's fast-paced world".
- Em dashes as a style tic, exclamation marks in headlines, emoji in headings. Emoji inside chat bubbles are fine; that's how people write on WhatsApp.
- Inventing customers, numbers, ratings or quotes. Real reviews come from `QUOTES`. Fictional chat characters are fine and obviously illustrative.
- Calling the connector an "MCP" to customers. It's "Your AI just learned WhatsApp".

## Names

- Wordmark in the logo: "Whatsable". In running copy, meta titles and the legal footer the product is currently written "WhatsAble"; keep a page consistent with itself and don't mass-rename without asking.
- Third-party names exactly as their owners write them: WhatsApp, WhatsApp Business, ChatGPT, Claude, Gemini, Grok, Pipedrive, monday.com, n8n, Make, Zapier.

## Look D hero

D's hero type is huge: two to four words before the "WhatsApp." chip ("Your AI just learned WhatsApp."). Longer headlines stack into four or more lines on desktop. Put the rest of the promise in the sub.

## Chats are fiction, but plausible

Messages inside drawn chats are illustrative conversations: names, times, emoji and a customer quoting a price ("From €290") are fine there. "No prices outside pricing" means Whatsable's own prices.

## Ad variants (classic pages)

```ts
hero: {
  headline: "Viewings booked at 11 p.m. While you sleep.",
  variants: {
    noshow: { headline: "Fewer wasted viewings. More serious buyers.", sub: "…" },
  },
},
```
The ad links to `/ai/real-estate/viewings/?v=noshow`. One variant per distinct ad promise; keep the rest of the page the same. Connector pages don't have headline variants (their `?v=` opens a tab of the `day` demo); make a separate connector page per ad instead.
