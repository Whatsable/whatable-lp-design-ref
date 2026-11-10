# Principles

These come from many rounds of review on these pages. Each one fixed something that looked wrong. Read them as "this is what good looks like here".

## 1. One page, one person, one promise

Each page exists for one ad. The headline repeats the ad's promise (message match). Use `hero.variants` and `?v=` when several ads share a page, rather than a vague headline that fits all of them. One action, one label, used in the header, the hero, the mid CTA, the final CTA and the sticky bar. Secondary links ("See it in action", "or book a call") were removed on purpose; add one only if it answers a real objection.

## 2. Every fact once

If the hero animation shows the four AI logos, no pill under it lists them again. If the pricing section says "15 contacts", the FAQ doesn't restate it in another form. Redundancy is what makes AI-written pages feel padded. Before adding a line, check whether the page already says it, visually or in words.

## 3. Show the product as it really looks, but quieter

Visitors trust what they recognise: the WhatsApp Business app (green header, wallpaper, ticks, real time stamps), a ChatGPT-style window, real app icons and logos from `public/logos`. Draw these in code so they stay sharp and can animate, and simplify them: fewer rows, less text, one thing happening. "Less text-heavy" was asked for more than once. A UI card should read in two seconds.

## 4. Humans, with their faces visible

Small businesses buy from people. Use the photos in `public/people/` (owners at work) and the portraits in `public/people/faces/`. Check the crop on desktop **and phone**: a face cut off or hidden behind a card is a bug (use `object-position`). The photos are AI-generated and illustrative; never put one next to a real quote. Real reviews use the reviewer's real name; stand-in portraits must be replaced before launch.

## 5. Organic over rectangular

Too many rectangles make a page feel like a dashboard. Christian's words: "too many rectangular shapes, make it more organic, roundish, blend it", and later "still too boring, more genuine, bubbly, no sharp and clear edges". The hero photo is a soft, breathing blob (an SVG gooey mask, `public/masks/`). Prefer:
- soft masks, pills and generous radii over hard boxes,
- elements that overlap and float (a chat bubble over a photo) over cards inside cards,
- one surface per idea; remove borders that only frame,
- sibling cards with the same size and rhythm (unequal siblings look accidental).

## 6. Calm colour, owned by the look

Each look has a palette (see `looks.md`). Stay inside it. In D, WhatsApp green only appears inside WhatsApp UI, and coral is the accent; green plus yellow together was rejected. Pastel fills (peach, sky, lilac, blush) carry soft emphasis. Never hard-code a colour in new CSS: use the `--s-*` tokens, and add a token if one is truly missing.

## 7. Motion with a script

Motion exists to lead the eye, in an order you decide. The hero is the model: headline words rise in, then the WhatsApp chip, then the AI window, and the phone only fills once the "beam" lands. Things that should be seen later stay hidden until their turn (backwards-fill fades), so the first frame is never cluttered.
- Subtle and physical: eased, short distances, no bounce for its own sake.
- Ambient loops (a faces marquee, a breathing blob) keep moving, even on hover.
- **At most one pinned (sticky) section per page**, kept for the most important idea, and passable in about three normal scrolls. Longer feels broken.
- Everything has a sensible final state without JavaScript and with reduced motion.

## 8. Alignment is part of the design

Centre lines line up, sibling heights match, icons sit on the text's optical centre (the ChatGPT chevron was off by a few pixels and it showed). Remove decoration that adds noise (arrows between steps were removed). Measure in the browser when unsure; don't eyeball.

## 9. Honest and calm about money

Don't oversell "free": people do enter a card, so never write "no card" or "no credit card". Prices appear only in the pricing section. Autopilot (the paid add-on) gets at most two sections on a page. Placeholder numbers stay marked as drafts until Axel confirms them.

## 10. The brand

- Mark: tangerine three-bar logo `public/logos/whatsable.svg`.
- Wordmark: "Whatsable", capital W only, Unbounded 600 (`.wa-word`, font var `--f-brand`).
- Brand board colours: Tangerine #FF5A1F, Cream #FFF3E3, Ink #1A0F0A, Blush #FFD8C2, Ember #A8380C. Look D is the closest to the brand; the other looks keep their own palettes.

## 11. Mobile is the real page

Ads open on phones. Every section must be designed for 390 px, not squeezed into it: stack deliberately, keep faces visible, keep tap targets ≥44 px, and keep the sticky CTA from covering content.

## 12. Taste checks

Before you finish, ask:
- Would this look at home on a top-tier SaaS site (Linear, Resend, Manychat, Apple)? If it looks like a template, push further.
- Can I remove one thing and lose nothing? Then remove it.
- Is anything moving that doesn't need to? Is anything static that would explain itself better by moving once?
- Does each section say one thing a busy owner cares about, in under five seconds?
