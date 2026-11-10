import type { LandingPage, LogoKey } from "@/content/types";
import { LINKS } from "@/content/shared";
import { pageByPath } from "@/content/registry";
import { Logo, LOGO_NAME } from "@/components/ui";

/** Partner wordmarks for the header lockup (logo files in public/logos) */
const WORDMARK: Partial<Record<LogoKey, string>> = {
  n8n: "/logos/n8n-wordmark.svg",
  make: "/logos/make-wordmark.svg",
  zapier: "/logos/zapier-wordmark.svg",
  pipedrive: "/logos/pipedrive-wordmark.svg",
  monday: "/logos/monday-wordmark.svg",
};

export function Header({ page, href }: { page: LandingPage; href: string }) {
  const word = page.partner && WORDMARK[page.partner];
  return (
    <header className="b-hdr">
      <div className="b-wrap b-hdr-in">
        <a className="b-lockup" href="/" aria-label="WhatsAble">
          <Logo name="whatsable" size={28} />
          <b className="wa-word">Whatsable</b>
          {(page.partner || page.lockup) && <span className="b-lockup-sep" aria-hidden="true" />}
          {word ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="b-lockup-word logo-f" src={word} alt={LOGO_NAME[page.partner!]} />
          ) : page.lockup ? (
            <span className="b-lockup-for">{page.lockup}</span>
          ) : null}
        </a>
        <a className="b-btn b-btn--sm" href={href} data-cta="header">
          {page.cta.label}
        </a>
      </div>
    </header>
  );
}

export function StickyCta({ page, href }: { page: LandingPage; href: string }) {
  return (
    <div className="b-sticky-cta">
      <a className="b-btn" href={href} data-cta="sticky">
        {page.cta.label} <span aria-hidden="true">→</span>
      </a>
      <small>{page.cta.note}</small>
    </div>
  );
}

export function Footer({ page }: { page: LandingPage }) {
  const related = page.related.map((p) => pageByPath(p)).filter(Boolean) as LandingPage[];
  return (
    <footer className="b-ftr">
      {related.length > 0 && (
        <div className="b-wrap b-ftr-rel">
          <span className="b-label">Also works with</span>
          {related.map((r) => (
            <a key={r.path} href={r.path}>
              <Logo name={r.partner ?? "whatsable"} size={16} />
              {r.name}
            </a>
          ))}
        </div>
      )}
      <div className="b-wrap b-ftr-base">
        <span>© 2026 WhatsAble</span>
        <nav aria-label="Legal">
          <a href={LINKS.privacy}>Privacy</a>
          <a href={LINKS.terms}>Terms</a>
          <a href={LINKS.site}>whatsable.app</a>
          <a href={LINKS.docs} className="b-mono">
            docs
          </a>
        </nav>
      </div>
      <p className="b-wrap b-ftr-legal">WhatsApp is a trademark of Meta Platforms, Inc. WhatsAble is an independent Meta Tech Provider.</p>
    </footer>
  );
}
