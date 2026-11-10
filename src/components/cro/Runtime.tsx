"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One small script per page:
 * - scroll reveal (.rv -> .is-in)
 * - ad attribution: incoming utm_* params are copied onto every CTA link
 * - sticky mobile CTA appears once the hero CTA scrolls away
 * - lp_* analytics events (PostHog if present, dataLayer otherwise)
 */
export function Runtime({ path }: { path: string }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    /* Reveal */
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    /* Attribution */
    const incoming = new URLSearchParams(window.location.search);
    const variant = (window as unknown as { __lpVariant?: string }).__lpVariant ?? "default";
    document.querySelectorAll<HTMLAnchorElement>("a[data-cta]").forEach((a) => {
      try {
        const url = new URL(a.href);
        incoming.forEach((value, key) => {
          if (key.startsWith("utm_") || key === "fbclid" || key === "gclid") url.searchParams.set(key, value);
        });
        url.searchParams.set("lp_variant", variant);
        a.href = url.toString();
      } catch {
        /* leave the link as is */
      }
    });

    /* CTA clicks */
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest<HTMLElement>("[data-cta]");
      if (a) track("lp_cta_click", { lp: path, location: a.dataset.cta, variant });
      const q = (ev.target as HTMLElement).closest<HTMLElement>("summary[data-faq]");
      if (q) track("lp_faq_open", { lp: path, q: q.dataset.faq });
    };
    document.addEventListener("click", onClick);

    /* Sticky CTA */
    const sticky = document.querySelector(".b-sticky-cta");
    const heroCta = document.getElementById("hero-cta");
    const finalCta = document.getElementById("final-cta");
    let heroVisible = true;
    let finalVisible = false;
    const sync = () => sticky?.classList.toggle("is-on", !heroVisible && !finalVisible);
    const so = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroCta) heroVisible = e.isIntersecting;
        if (e.target === finalCta) finalVisible = e.isIntersecting;
      }
      sync();
    });
    if (heroCta) so.observe(heroCta);
    if (finalCta) so.observe(finalCta);

    /* Section views + scroll depth */
    const seen = new Set<string>();
    const sv = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.section;
          if (e.isIntersecting && id && !seen.has(id)) {
            seen.add(id);
            track("lp_section_view", { lp: path, section: id });
          }
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("[data-section]").forEach((el) => sv.observe(el));

    const marks = [25, 50, 75, 100];
    const hit = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 100;
      for (const m of marks) {
        if (pct >= m - 1 && !hit.has(m)) {
          hit.add(m);
          track("lp_scroll", { lp: path, depth: m });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    track("lp_view", { lp: path, variant, theme: document.querySelector<HTMLElement>(".lp")?.dataset.theme });

    return () => {
      io.disconnect();
      so.disconnect();
      sv.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return null;
}
