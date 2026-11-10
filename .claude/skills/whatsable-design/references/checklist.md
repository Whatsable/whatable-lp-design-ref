# Before you say "done"

Run, then look:

- [ ] `npm run check` passes (errors fixed; warnings read and either fixed or explained to the user).
- [ ] `npm run shots -- <every changed page>` and you opened the images, desktop and phone.
- [ ] `npm run shots -- --reduced <page>` if you touched motion.
- [ ] New section: shot in all four looks via `/library/a/` … `/library/d/`.

Then check:

**Message**
- [ ] The headline matches the ad's promise. One CTA label everywhere.
- [ ] No fact is stated twice. No line could be removed without losing something.
- [ ] No "no card", no prices outside pricing, Autopilot in at most two sections, no invented numbers or quotes.

**Craft**
- [ ] Faces are visible on desktop and phone. No awkward crops.
- [ ] Organic, calm composition: no cards inside cards inside cards; siblings share size and rhythm.
- [ ] Alignment: centre lines, baselines, equal heights, icons optically centred. Measure if unsure.
- [ ] Colours come from the look (new CSS uses `--s-*` only). WhatsApp green only inside WhatsApp UI in D.
- [ ] Type uses the look's scale; marketing text never below 13 px on phone (drawn product UI may use 11–12 px where the real app does, e.g. badges, timestamps); line lengths readable.

**Motion**
- [ ] The first frame is calm; the eye path is planned.
- [ ] At most one pinned section, passable in about three scrolls.
- [ ] Reduced motion and no-JS show a complete page.

**Phone (390 px)**
- [ ] Nothing overflows horizontally. Tap targets ≥44 px. The sticky CTA doesn't cover anything important.

**Report**
- [ ] Tell the user what changed (URLs), what you checked, and what's still open (placeholder pricing, stand-in photos, claims to confirm).
