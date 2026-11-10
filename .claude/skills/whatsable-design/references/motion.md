# Motion

Motion leads the eye and explains. It is never decoration for its own sake. Read principle 7 first.

## The engine: `src/components/motion/Motion.tsx`

One script per page turns scroll position into CSS variables. Components only add attributes; all movement is CSS.

| Attribute | Variable | Use |
|---|---|---|
| `data-scrub="view"` | `--v` 0 → 1 as the element's **top** travels from the bottom of the screen to about 38% from the top. Put it on the part that should arrive (a heading, one card), not on a tall section, or the motion finishes before the bottom is visible on phones | entrances tied to scroll: `opacity`, `translate`, a marker sweep, a line drawing |
| `data-scrub="pin"` on a tall section with a sticky stage | `--p` 0 → 1 across the section | pinned stories. Add `data-pin` too (the guard counts them) |
| `[data-chapter="i"]` inside a pin | `--o` visibility, `--y` position | one chapter of a pinned story at a time |
| `[data-dot]` inside a scrub | gets `data-on="1"` once reached | step-by-step reveals (setup cards use this) |
| `[data-fill]` | `--p` | progress lines |

The engine sets `html.mo` when motion is allowed and `html.mo-reduce` when the user prefers reduced motion. **Write motion CSS under `.mo …`**, and make the element's final state the default, so no-JS and reduced-motion visitors see a complete, still page:

```css
.s-thing { /* final state here */ }
.mo .s-thing { --e: min(1, calc(var(--v, 0) * 1.25)); opacity: var(--e); transform: translate3d(0, calc((1 - var(--e)) * 40px), 0); }
```
(`* 1.25` makes it arrive a little before the end of travel. The fallback is 0 because these rules only apply under `.mo`, where the engine is running.)

**In screenshots,** scroll-driven elements are frozen where the scroll left them: something just entering at the bottom of a frame looks faded or half-drawn. That's motion, not a bug; check the next frame, or shoot the section with `--section=<name>`.

Other helpers you'll see in the looks:
- `b-rise`, `b-fade` (B): native CSS scroll-driven animations (`animation-timeline: view()`).
- `b-in`, `a-in`, `c-in` with an inline `animation-delay`: load-time entrances in heroes.
- `.rv` → `.is-in`: simple reveal on intersection (Runtime.tsx).
- Live loops in `src/components/your-ai/Live.tsx`: `useOnScreen` + `sleep()` scripts that type and send messages, only while on screen, and skip under reduced motion. Copy that pattern for any looping demo.

## Rules

1. **Plan the eye path.** Write down the order: what is seen first, second, third. Hide later elements until their turn (`animation-fill-mode: backwards` with a delay), so the first frame is calm.
2. **Ease out, short travel.** Use `--s-ease` (expo-out) or `cubic-bezier(.22,1,.36,1)`. Travel 12–40 px. Durations 0.4–0.9 s for entrances. A small overshoot (`cubic-bezier(.34,1.56,.64,1)`) only for playful pops like a chip or a badge.
3. **One idea moves at a time.** If three things animate at once, none is seen.
4. **Ambient loops are slow and never stop on hover** (the faces marquee, a breathing blob). Pause them only when off screen.
5. **Pinned sections:** at most one per page, for the most important idea; the section height is `100svh + n × ~25svh`, so a visitor passes it in about three normal scrolls. `/your-ai`'s `asks` is the model.
6. **Respect reduced motion.** Everything must read well with `html.mo-reduce` and with JS off. Test it: `npm run shots -- --reduced /page/`.
7. **Performance.** Animate `transform`, `opacity`, `filter` and CSS variables, never layout (`width`, `top`, `height`). Lazy-load images below the fold.
