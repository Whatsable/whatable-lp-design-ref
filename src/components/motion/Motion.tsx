"use client";

import { useEffect } from "react";

/**
 * One scroll engine for every concept. Server components only add data
 * attributes; this loop turns scroll position into CSS variables, eased
 * with a little inertia so motion feels physical rather than jumpy.
 *
 * [data-scrub="view"]  --v  0 → 1 as the element travels from the bottom
 *                           of the screen to about a third from the top.
 * [data-scrub="pin"]   --p  0 → 1 across a tall section with a sticky stage.
 *   [data-chapter="i"] --o  visibility 0 → 1 → 0 for its slice of the scroll
 *                      --y  +1 upcoming (below), 0 centred, −1 leaving (above)
 *   [data-dot]         data-on="1" once its step is reached
 *   [data-fill]        --p again, for progress lines
 *
 * Without JavaScript, or with reduced motion, nothing is pinned and every
 * element shows in its final state (CSS keys off html.mo).
 */

type Item = {
  el: HTMLElement;
  kind: "view" | "pin";
  cur: number;
  target: number;
  chapters: HTMLElement[];
  dots: HTMLElement[];
};

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("mo-reduce");
      return;
    }
    root.classList.add("mo");

    const items: Item[] = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]")).map((el) => ({
      el,
      kind: el.dataset.scrub === "pin" ? "pin" : "view",
      cur: -1,
      target: 0,
      chapters: Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]")),
      dots: Array.from(el.querySelectorAll<HTMLElement>("[data-dot]")),
    }));

    let raf = 0;

    function measure() {
      const vh = window.innerHeight;
      for (const it of items) {
        const r = it.el.getBoundingClientRect();
        if (it.kind === "view") it.target = clamp((vh - r.top) / (vh * 0.62));
        else it.target = clamp(-r.top / Math.max(1, r.height - vh));
      }
    }

    function apply(it: Item) {
      const p = it.cur;
      if (it.kind === "view") {
        it.el.style.setProperty("--v", p.toFixed(4));
        const d = it.dots.length;
        // steps inside a revealed element tick on in turn
        it.dots.forEach((dot, i) => (dot.dataset.on = p >= (i + 0.6) / (d + 0.4) ? "1" : "0"));
        return;
      }
      it.el.style.setProperty("--p", p.toFixed(4));
      const n = it.chapters.reduce((m, c) => Math.max(m, Number(c.dataset.chapter || 0) + 1), 0);
      it.chapters.forEach((c) => {
        const i = Number(c.dataset.chapter || 0);
        const t = p * n - i; // 0..1 inside this chapter's slice
        let o = clamp(1 - (Math.abs(t - 0.5) - 0.36) / 0.15);
        let y = clamp((0.5 - t) * 2, -1, 1);
        if (i === 0 && t < 0.5) (o = 1), (y = 0);
        if (i === n - 1 && t > 0.5) (o = 1), (y = 0);
        c.style.setProperty("--o", o.toFixed(4));
        c.style.setProperty("--y", y.toFixed(4));
        c.toggleAttribute("data-live", o > 0.5);
      });
      const d = it.dots.length;
      if (d) {
        const reached = Math.min(d - 1, Math.floor(p * d));
        it.dots.forEach((dot, i) => (dot.dataset.on = i <= reached ? "1" : "0"));
      }
    }

    function tick() {
      raf = 0;
      let moving = false;
      for (const it of items) {
        if (it.cur < 0) it.cur = it.target;
        const diff = it.target - it.cur;
        if (Math.abs(diff) > 0.0004) {
          it.cur += diff * (it.kind === "pin" ? 0.12 : 0.16);
          moving = true;
        } else it.cur = it.target;
        apply(it);
      }
      if (moving) raf = requestAnimationFrame(tick);
    }

    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    items.forEach((it) => {
      it.cur = it.target;
      apply(it);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove("mo");
    };
  }, []);

  return null;
}
