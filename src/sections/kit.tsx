import type { ReactNode } from "react";
import type { SectionCtx } from "./types";

/**
 * The building kit for NEW sections. It outputs each look's own markup for
 * the parts every section shares (frame, heading, button), so a new section
 * is native in A, B, C and D without copying their CSS.
 *
 * Style the inside of a new section with the --s-* tokens from kit.css only.
 */

/** Outer frame: the look's page width and the shared vertical rhythm. */
export function Frame({ ctx, name, id, children, className = "" }: { ctx: SectionCtx; name: string; id?: string; children: ReactNode; className?: string }) {
  const wrap = ctx.family === "connector" || ctx.look === "c" || ctx.look === "d" ? "c-wrap" : ctx.look === "a" ? "a-wrap" : "b-wrap";
  return (
    <section id={id} className={`${wrap} s-sec s-${name} ${className}`} data-section={name}>
      {children}
    </section>
  );
}

/** Section heading in the look's own type: label, title, lede. */
export function Heading({ ctx, label, title, lede }: { ctx: SectionCtx; label?: string; title: ReactNode; lede?: string }) {
  if (ctx.family === "connector")
    return (
      <div className="c-sec-head y-head s-head" data-scrub="view">
        {label && <span className="y-label">{label}</span>}
        <h2 className="c-h2 y-h2">{title}</h2>
        {lede && <p>{lede}</p>}
      </div>
    );
  if (ctx.look === "a")
    return (
      <div className="a-head s-head">
        <div>
          {label && <span className="a-mono">{label.toUpperCase()}</span>}
          <h2 className="a-h2">{title}</h2>
        </div>
        {lede && <p>{lede}</p>}
      </div>
    );
  if (ctx.look === "c")
    return (
      <div className="c-sec-head s-head" data-scrub="view">
        <h2 className="c-h2">{title}</h2>
        {lede && <p>{lede}</p>}
      </div>
    );
  return (
    <div className="b-head s-head b-rise">
      {label && <span className="b-label">{label}</span>}
      <h2 className="b-h2">{title}</h2>
      {lede && <p className="b-lede">{lede}</p>}
    </div>
  );
}

/** The page's one CTA, in the look's button style. */
export function CtaButton({ ctx, location, label }: { ctx: SectionCtx; location: string; label?: string }) {
  const cls = ctx.family === "connector" || ctx.look === "c" || ctx.look === "d" ? "c-btn" : ctx.look === "a" ? "a-btn" : "b-btn";
  return (
    <a className={cls} href={ctx.href} data-cta={location}>
      {label ?? ctx.ctaLabel} <span aria-hidden="true">→</span>
    </a>
  );
}
