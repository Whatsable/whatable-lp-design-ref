import type { ClassicKey, LandingPage, LogoKey, Tile } from "@/content/types";
import { Arrange, type Entry } from "@/sections/arrange";
import type { SectionCtx } from "@/sections/types";
import { FACTS, LINKS } from "@/content/shared";
import { ctaHref } from "@/lib/cta";
import { Icon, Logo, LOGO_NAME } from "@/components/ui";
import { BotForm } from "@/components/cro/BotForm";
import { Runtime } from "@/components/cro/Runtime";
import { Motion } from "@/components/motion/Motion";
import { TileVisual } from "@/components/visuals/TileVisual";
import { Footer, StickyCta } from "@/components/sections/Chrome";
import { Deep, Demo, Pricing, Recipes, UseCases, Window } from "@/components/sections/Sections";

/**
 * Concept A · "Product-true" (canvas board n8n-a-ink).
 * Calm and literal: the product UI does the talking. Split hero with a
 * three-step setup widget that completes as you scroll, a plain feature
 * grid, a with/without comparison, then help, proof and questions.
 */

const COPY = {
  automation: { maze: "Meta’s setup takes weeks. Yours takes one click.", human: "Automate the routine. Your team takes the rest." },
  crm: { maze: "No more copy and paste. WhatsApp and your CRM, in one place.", human: "The AI handles the routine. Your reps close." },
  ai: { maze: "Every enquiry answered. Even at 23:14.", human: "The AI answers. You take the calls that close." },
} as const;

function Button({ page, href, location, id }: { page: LandingPage; href: string; location: string; id?: string }) {
  if (page.cta.kind === "bot") return <BotForm href={href} label={page.cta.label} location={location} id={id} />;
  return (
    <a className="a-btn" href={href} data-cta={location} id={id}>
      {page.cta.label} <span aria-hidden="true">→</span>
    </a>
  );
}

function Stars() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#00B67A">
      <path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" />
    </svg>
  );
}

/* ---------- Hero widget: setup in three moves, completing as you scroll ---------- */

function Widget({ page }: { page: LandingPage }) {
  const s = page.steps.stage;
  const tool = page.partner ? LOGO_NAME[page.partner] : null;
  return (
    <div className="a-widget a-in" style={{ animationDelay: ".2s" }} data-scrub="view" aria-hidden="true">
      <div className="a-widget-top">
        <span className="a-widget-ic">
          <Logo name={page.partner ?? "whatsable"} size={22} />
        </span>
        <span>
          <b>{tool ? `Connect ${tool}` : "Set up your assistant"}</b>
          <small>{s.kind === "node" ? s.panel : "Together, on one call"}</small>
        </span>
        <em>3 steps · {s.kind === "node" ? "~5 min" : "one call"}</em>
      </div>
      <div className="a-widget-steps">
        <div className="a-ws a-ws--1" data-dot>
          <i />
          <div>
            <b>{page.steps.items[0].title}</b>
            {s.kind === "node" ? (
              <span className="a-term">
                <em>›</em> {s.query}
              </span>
            ) : (
              <span className="a-field">
                <span>{s.number}</span>
                <em>Connected</em>
              </span>
            )}
          </div>
        </div>
        <div className="a-ws a-ws--2" data-dot>
          <i />
          <div>
            <b>{page.steps.items[1].title}</b>
            {s.kind === "node" ? (
              <span className="a-field">
                <span>{s.key}</span>
                <em>Saved</em>
              </span>
            ) : (
              <span className="a-chips">
                {s.checks.slice(0, 3).map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </span>
            )}
          </div>
        </div>
        <div className="a-ws a-ws--3" data-dot>
          <i />
          <div>
            <b>{page.steps.items[2].title}</b>
            <span className="a-done">
              <span>
                <b>{s.kind === "node" ? "First message delivered" : s.done}</b>
                <small>“{s.kind === "node" ? s.msg : s.answer}”</small>
              </span>
              <span className="a-toggle">
                <i />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ page, href }: { page: LandingPage; href: string }) {
  const { hero } = page;
  const swap = hero.variants
    ? `(function(){try{var V=${JSON.stringify(hero.variants)};var q=new URLSearchParams(location.search);var k=q.get("v")||q.get("utm_content");var m=k&&V[k];if(!m)return;window.__lpVariant=k;document.getElementById("hero-h").textContent=m.headline;if(m.sub)document.getElementById("hero-sub").textContent=m.sub;}catch(e){}})();`
    : null;
  // An in-page link (#docs, #how) points at B's overview, which A doesn't draw
  const own = page.cta.secondary?.href.startsWith("#") ? undefined : page.cta.secondary;
  const second = own ?? (page.cta.kind === "call" ? undefined : { label: "Book a setup call", href: LINKS.demo });
  return (
    <section className="a-wrap a-hero" data-section="hero">
      <div className="a-hero-copy">
        <span className="a-pill a-in">
          <Icon name="check" size={14} />
          {hero.eyebrow}
        </span>
        <h1 id="hero-h" className="a-h1 a-in" style={{ animationDelay: ".06s" }} suppressHydrationWarning>
          {hero.headline}
        </h1>
        <p id="hero-sub" className="a-sub a-in" style={{ animationDelay: ".12s" }} suppressHydrationWarning>
          {hero.sub.replace(/\n/g, " ")}
        </p>
        {swap && <script dangerouslySetInnerHTML={{ __html: swap }} />}
        <div className="a-ctas a-in" style={{ animationDelay: ".18s" }} id="hero-cta">
          <Button page={page} href={href} location="hero" />
          {second && (
            <a className="a-btn a-btn--ghost" href={second.href} data-cta="hero-secondary">
              {second.label} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="a-trust a-in" style={{ animationDelay: ".24s" }}>
          <span>
            <Stars />
            <b>Excellent</b> · {FACTS.rating} out of 5 on Trustpilot
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/meta-tech-provider.svg" alt="Official Meta Tech Provider" />
        </div>
      </div>
      <Widget page={page} />
    </section>
  );
}

/* ---------- Proof strip ---------- */

const WORDMARK: Partial<Record<LogoKey, string>> = {
  n8n: "/logos/n8n-wordmark.svg",
  zapier: "/logos/zapier-wordmark.svg",
  pipedrive: "/logos/pipedrive-wordmark.svg",
  monday: "/logos/monday-wordmark.svg",
};

function Proof({ page }: { page: LandingPage }) {
  return (
    <section className="a-strip" data-section="proof">
      <div className="a-wrap a-strip-in">
        <b>{page.proof.line.split(" · ")[0].replace(/\*\*/g, "")}</b>
        <div>
          {page.proof.logos.map((l) =>
            WORDMARK[l] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={l} src={WORDMARK[l]} alt={LOGO_NAME[l]} />
            ) : (
              <span key={l}>
                <Logo name={l} size={22} />
                {l === "claude" ? "Claude Code" : LOGO_NAME[l]}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Feature grid ---------- */

function Card({ t, wide, dark }: { t: Tile; wide?: boolean; dark?: boolean }) {
  const v = t.visual ?? t.side;
  return (
    <article className={`a-card ${wide ? "a-card--wide" : ""} ${dark ? "a-card--dark" : ""}`} data-scrub="view">
      <div className="a-card-copy">
        <span className={dark ? "a-badge" : "a-kicker"}>{t.label}</span>
        <h3>{t.title}</h3>
        {t.text && <p>{t.text}</p>}
      </div>
      {v && (
        <div className={`a-card-vis ${v.type === "orb" || v.type === "handover" ? "a-card-vis--abs" : ""}`}>
          <TileVisual v={v} />
        </div>
      )}
    </article>
  );
}

function Features({ page }: { page: LandingPage }) {
  const tiles = page.bento.tiles;
  const fin = tiles[tiles.length - 1]?.finale ? tiles[tiles.length - 1] : undefined;
  const rest = tiles.slice(1, fin ? -1 : undefined);
  return (
    <section className="a-wrap a-sec" data-section="bento">
      <div className="a-head">
        <div>
          <span className="a-mono">WHAT IT DOES</span>
          <h2 className="a-h2">{page.bento.title.replace(/\n/g, " ")}</h2>
        </div>
        {page.bento.lede && <p>{page.bento.lede}</p>}
      </div>
      <div className="a-grid">
        <Card t={tiles[0]} wide />
        {rest.map((t) => (
          <Card key={t.title} t={t} />
        ))}
        {fin && <Card t={fin} wide dark />}
      </div>
    </section>
  );
}

/* ---------- With / without ---------- */

function Compare({ page, href }: { page: LandingPage; href: string }) {
  const p = page.problem;
  if (!p) return null;
  return (
    <section className="a-wrap a-sec a-sec--tight" data-section="problem">
      <div className="a-head a-head--solo">
        <div>
          <span className="a-mono">{p.label.toUpperCase()}</span>
          <h2 className="a-h2">{COPY[page.group].maze}</h2>
        </div>
      </div>
      <div className="a-compare">
        <div className="a-without">
          <span>WITHOUT WHATSABLE</span>
          {p.items.map((it, i) => (
            <div key={it.title} data-scrub="view" style={{ ["--k" as string]: i }}>
              <span>{it.title}</span>
              <em>{it.mono}</em>
            </div>
          ))}
        </div>
        <div className="a-with" data-scrub="view">
          <span>WITH WHATSABLE</span>
          <a className="a-btn a-btn--lg" href={href} data-cta="compare">
            {page.cta.label}
          </a>
          <p>{p.close}</p>
          <div>
            <span>Official Meta API</span>
            <span>Your own number</span>
            <span>Free setup call</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Mid CTA ---------- */

function MidCta({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="a-wrap a-sec a-sec--tight" data-section="mid-cta">
      <div className="a-band" data-scrub="view">
        <b>{page.midCta.title}</b>
        <a className="a-btn a-btn--ink" href={href} data-cta="mid">
          {page.cta.label}
        </a>
      </div>
    </section>
  );
}

/* ---------- Help: steps + Axel ---------- */

function Help({ page }: { page: LandingPage }) {
  return (
    <section className="a-wrap a-sec a-sec--tight a-help" data-section="steps">
      <div className="a-help-steps" data-scrub="view">
        <b className="a-h3">{page.steps.title}</b>
        {page.steps.items.map((s, i) => (
          <div key={s.title}>
            <span>{i + 1}</span>
            <span>
              <b>{s.title}</b>
              <small>{s.text}</small>
            </span>
          </div>
        ))}
      </div>
      <div className="a-axel" data-scrub="view">
        <span className="a-axel-photo" role="img" aria-label="Axel" />
        <b>{page.group === "ai" ? "“I’ll set up your assistant with you, live, in one call.”" : "“Book a free setup call. We’ll connect it with you.”"}</b>
        <div>
          <span>Axel, founder</span>
          <a className="a-btn a-btn--white" href={LINKS.demo} data-cta="setup-call">
            Pick a day
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Proof: numbers + reviews ---------- */

function Reviews({ page }: { page: LandingPage }) {
  return (
    <section className="a-wrap a-sec a-sec--tight" data-section="results">
      <div className="a-head a-head--row">
        <h2 className="a-h2 a-h2--sm">{page.results.title ?? "Rated Excellent by the people who build with it"}</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/trustpilot.svg" alt="Trustpilot" className="a-tp" />
      </div>
      <div className="a-stats">
        {page.results.stats.map((s) => (
          <div key={s.label} data-scrub="view">
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="a-reviews">
        {page.results.quotes.slice(0, 3).map((q) => (
          <figure key={q.name} data-scrub="view">
            <span aria-label="5 stars">★★★★★</span>
            <blockquote>“{q.quote}”</blockquote>
            <figcaption>
              {q.name} · {q.role.replace(/^Customer, /, "")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Questions ---------- */

function Faq({ page }: { page: LandingPage }) {
  return (
    <section className="a-wrap a-sec a-sec--tight a-faq" data-section="faq">
      <h2 className="a-h2 a-h2--sm">Questions</h2>
      <div>
        {page.faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary data-faq={f.q}>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Final({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="a-wrap a-final-sec" id="start" data-section="final">
      <div className="a-final" data-scrub="view">
        <h2>{page.final.headline.replace(/\n/g, " ")}</h2>
        <div id="final-cta">
          <Button page={page} href={href} location="final" />
        </div>
        <small>{page.cta.note}</small>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export function PageA({ page, labels }: { page: LandingPage; labels?: boolean }) {
  const href = ctaHref(page);
  const ctx: SectionCtx = { look: "a", family: "classic", href, ctaLabel: page.cta.label, path: page.path };
  const F = "src/components/concepts/A.tsx";
  const S = "src/components/sections/Sections.tsx";
  const entries: Entry<ClassicKey>[] = [
    { key: "hero", node: <Hero page={page} href={href} />, file: F, content: "hero, steps.stage" },
    { key: "proof", node: <Proof page={page} />, file: F, content: "proof" },
    { key: "bento", node: <Features page={page} />, file: F, content: "bento" },
    { key: "problem", node: <Compare page={page} href={href} />, file: F, content: "problem" },
    { key: "demo", node: page.demo && <Demo page={page} href={href} />, file: S, content: "demo" },
    { key: "use-cases", node: page.useCases && <UseCases u={page.useCases} />, file: S, content: "useCases" },
    { key: "mid-cta", node: <MidCta page={page} href={href} />, file: F, content: "midCta" },
    { key: "deep", node: page.deep && <Deep d={page.deep} />, file: S, content: "deep" },
    { key: "recipes", node: page.recipes && <Recipes page={page} href={href} />, file: S, content: "recipes" },
    { key: "window", node: page.window && <Window />, file: S, content: "window: true" },
    { key: "steps", node: <Help page={page} />, file: F, content: "steps" },
    { key: "results", node: <Reviews page={page} />, file: F, content: "results" },
    { key: "pricing", node: page.pricing && <Pricing page={page} href={href} />, file: S, content: "pricing: true" },
    { key: "faq", node: <Faq page={page} />, file: F, content: "faq" },
    { key: "final", node: <Final page={page} href={href} />, file: F, content: "final" },
  ];
  return (
    <div className="lp lpa" data-theme="light" data-concept="a" data-group={page.group}>
      <header className="a-nav">
        <div className="a-wrap a-nav-in">
          <a className="a-brand" href="/" aria-label="WhatsAble">
            <Logo name="whatsable" size={30} />
            <b className="wa-word">Whatsable</b>
            {page.partner ? (
              <span className="a-for">
                for <Logo name={page.partner} size={14} /> {LOGO_NAME[page.partner]}
              </span>
            ) : page.lockup ? (
              <span className="a-for">{page.lockup}</span>
            ) : null}
          </a>
          <a className="a-btn a-btn--sm" href={href} data-cta="header">
            {page.cta.label}
          </a>
        </div>
      </header>
      <main>
        <Arrange entries={entries} list={page.sections} ctx={ctx} labels={labels} />
      </main>
      <Footer page={page} />
      <StickyCta page={page} href={href} />
      <Motion />
      <Runtime path={page.path} />
    </div>
  );
}
