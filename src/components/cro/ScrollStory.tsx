"use client";

import { useEffect, useRef } from "react";

/**
 * The sticky bento (Concept B): the grid pins under the header and every
 * tile is driven continuously by the scroll, not switched on and off.
 * Each tile has --o (0 dim → 1 lit) and --g (glow while it is the one
 * being told), the grid glides so the current tile stays in view, and the
 * finale rises out of a blur. Motion is eased with a little inertia.
 *
 * Desktop with a normal-height window only. Elsewhere it is a plain grid.
 */
export function ScrollStory({ count, children }: { count: number; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = outer.current;
    const g = grid.current;
    if (!el || !g) return;
    const mq = window.matchMedia("(min-width: 961px) and (min-height: 700px) and (max-height: 1400px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    let cur = -1;
    let target = 0;
    let pan = 0;
    let needs: number[] = [];

    const tiles = () => Array.from(g.querySelectorAll<HTMLElement>(":scope > .b-card"));
    const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

    /** How far the grid must move so tile i's bottom sits inside the pinned window */
    function measure() {
      const pin = g!.parentElement as HTMLElement;
      const room = pin.clientHeight - 56;
      const max = Math.max(0, g!.scrollHeight - room);
      needs = tiles().map((t) => clamp(t.offsetTop + t.offsetHeight - room, 0, max));
    }

    function read() {
      const rect = el!.getBoundingClientRect();
      const total = el!.offsetHeight - window.innerHeight;
      target = clamp(-rect.top / Math.max(1, total));
    }

    function paint() {
      const list = tiles();
      const n = list.length;
      // s runs from 0 (first tile) to n - 1 (finale), with a short hold at the end
      const s = clamp(cur * 1.12, 0, 1) * (n - 1);
      if (bar.current) bar.current.style.transform = `scaleX(${cur})`;
      list.forEach((t, i) => {
        const o = clamp(s - i + 1);
        const glow = clamp(1 - Math.abs(s - i) * 1.4);
        t.style.setProperty("--o", o.toFixed(3));
        t.style.setProperty("--g", glow.toFixed(3));
        t.classList.toggle("is-lit", o > 0.7);
      });
      const lo = Math.floor(s);
      const f = s - lo;
      const want = (needs[lo] ?? 0) + ((needs[Math.min(n - 1, lo + 1)] ?? 0) - (needs[lo] ?? 0)) * f;
      pan = want;
      g!.style.transform = `translate3d(0, ${-pan.toFixed(1)}px, 0)`;
    }

    function tick() {
      raf = 0;
      if (cur < 0) cur = target;
      const d = target - cur;
      cur = Math.abs(d) < 0.0005 ? target : cur + d * 0.12;
      paint();
      if (cur !== target) raf = requestAnimationFrame(tick);
    }

    const onScroll = () => {
      read();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    function apply() {
      if (!el || !g) return;
      if (mq.matches) {
        el.classList.add("is-on");
        el.style.height = `calc(100vh + ${count * 62}vh)`;
        g.style.transform = "";
        measure();
        read();
        cur = target;
        paint();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
      } else {
        el.classList.remove("is-on");
        el.style.height = "";
        g.style.transform = "";
        tiles().forEach((t) => {
          t.style.removeProperty("--o");
          t.style.removeProperty("--g");
          t.classList.add("is-lit");
        });
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
      }
    }
    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  return (
    <div className="b-story" ref={outer}>
      <div className="b-story-pin">
        <div className="b-progress" aria-hidden="true">
          <span ref={bar} />
        </div>
        <div className="b-bento" ref={grid}>
          {children}
        </div>
      </div>
    </div>
  );
}
