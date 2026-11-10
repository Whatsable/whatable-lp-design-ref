import type { ChatMsg, ClassicKey, LandingPage, LogoKey } from "@/content/types";
import { Arrange, type Entry } from "@/sections/arrange";
import type { SectionCtx } from "@/sections/types";
import { LINKS } from "@/content/shared";
import { ctaHref } from "@/lib/cta";
import { Icon, Logo, LOGO_NAME } from "@/components/ui";
import { BotForm } from "@/components/cro/BotForm";
import { Runtime } from "@/components/cro/Runtime";
import { Motion } from "@/components/motion/Motion";
import { Story } from "@/components/motion/Story";
import { Footer, StickyCta } from "@/components/sections/Chrome";
import { Demo, Pricing, Recipes, UseCases, Window } from "@/components/sections/Sections";

/**
 * Concept C · "Pocket" (canvas board n8n-c-pocket).
 * Bold green, giant statements that zoom in, a pinned maze where the old way
 * flies in card by card, then the chapter story: one feature at a time.
 */

/** Words that change with the folder. Everything else comes from the page. */
const COPY = {
  automation: {
    pre: "Skip the",
    hot: "Meta",
    post: "maze.",
    pill: "The Meta maze · 2+ weeks",
    h: "Weeks of setup before your first message.",
    p: "Create a Meta app, then wait for review. Wire tokens and webhooks yourself. Get every template approved alone. Unofficial tools that get numbers banned.",
    way: "under an hour",
    help: "Stuck on a flow? I’ll get it live with you in 15 minutes.",
    live: "Live in under an hour.",
  },
  crm: {
    pre: "Skip the",
    hot: "copy and paste",
    post: ".",
    pill: "The old way · every day",
    h: "The deal lives in your CRM. The talking happens on WhatsApp.",
    p: "Chats copied into notes by hand. Follow-ups forgotten. Late enquiries waiting until Monday.",
    way: "one afternoon",
    help: "I’ll connect your CRM and your number with you, live.",
    live: "Live this afternoon.",
  },
  ai: {
    pre: "Leads don’t",
    hot: "wait",
    post: ".",
    pill: "Sound familiar?",
    h: "They write when you can’t answer.",
    p: "At night, at a viewing, on the phone. By the time you reply, they’ve gone to someone else.",
    way: "one call",
    help: "I’ll set up your assistant with you, live, in one call.",
    live: "Live after one call.",
  },
} as const;

const TONES = ["white", "sun", "ink", "green", "mint", "white", "sun", "ink"];

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Button({ page, href, location, id }: { page: LandingPage; href: string; location: string; id?: string }) {
  if (page.cta.kind === "bot") return <BotForm href={href} label={page.cta.label} location={location} id={id} />;
  return (
    <a className="c-btn" href={href} data-cta={location} id={id}>
      {page.cta.label} <span aria-hidden="true">→</span>
    </a>
  );
}

/* ---------- Hero ---------- */

function heroMsgs(page: LandingPage): ChatMsg[] {
  const v = page.hero.visual;
  return v.msgs.filter((m) => m.kind !== "typing" && m.from !== "sys" && m.text).slice(0, 4);
}

function Stickers({ page }: { page: LandingPage }) {
  const v = page.hero.visual;
  if (v.type === "flow")
    return (
      <>
        <div className="c-sticker c-sticker--a">
          <small>
            {v.panel.logo && <Logo name={v.panel.logo} size={14} />}
            {v.panel.title}
          </small>
          <b>WhatsAble · Send</b>
        </div>
        <div className="c-sticker c-sticker--b">
          <i />
          Delivered in 0.8 s
        </div>
      </>
    );
  const [lead, booked] = v.cards;
  return (
    <>
      <div className="c-sticker c-sticker--a">
        <small>{lead.tag}</small>
        <b>{lead.type === "lead" ? lead.badge : lead.title}</b>
      </div>
      <div className="c-sticker c-sticker--b">
        <i />
        {booked.title}
      </div>
    </>
  );
}

function Hero({ page, href }: { page: LandingPage; href: string }) {
  const { hero } = page;
  const swap = hero.variants
    ? `(function(){try{var V=${JSON.stringify(hero.variants)};var q=new URLSearchParams(location.search);var k=q.get("v")||q.get("utm_content");var m=k&&V[k];if(!m)return;window.__lpVariant=k;document.getElementById("hero-h").textContent=m.headline;if(m.sub)document.getElementById("hero-sub").textContent=m.sub;}catch(e){}})();`
    : null;
  return (
    <section className="c-wrap c-hero-wrap" data-section="hero">
      <div className="c-hero">
        <div className="c-hero-copy">
          <span className="c-hero-pill c-in">
            {page.partner ? (
              <>
                WhatsApp for <Logo name={page.partner} size={16} /> {LOGO_NAME[page.partner]}
                <span className="c-hide-m"> · official Meta API</span>
              </>
            ) : (
              <>
                {hero.badge} · {hero.eyebrow}
              </>
            )}
          </span>
          <h1 id="hero-h" className="c-h1 c-in" style={{ animationDelay: ".08s" }} suppressHydrationWarning>
            {hero.headline}
          </h1>
          <p id="hero-sub" className="c-hero-sub c-in" style={{ animationDelay: ".16s" }} suppressHydrationWarning>
            {hero.sub.replace(/\n/g, " ")}
          </p>
          {swap && <script dangerouslySetInnerHTML={{ __html: swap }} />}
          <div className="c-hero-cta c-in" style={{ animationDelay: ".24s" }} id="hero-cta">
            <Button page={page} href={href} location="hero" />
            {/* In-page links (#docs, #how) point at B's overview, which C doesn't draw */}
            {page.cta.secondary && !page.cta.secondary.href.startsWith("#") && (
              <a className="c-link" href={page.cta.secondary.href} data-cta="hero-secondary">
                {page.cta.secondary.label} ↗
              </a>
            )}
          </div>
          <span className="c-hero-note c-in" style={{ animationDelay: ".3s" }}>
            {page.cta.note}
          </span>
        </div>
        <div className="c-hero-vis" aria-hidden="true">
          <div className="c-phone">
            <div className="c-phone-in">
              <div className="c-phone-top">
                <span>
                  <Logo name="whatsable" size={24} />
                </span>
                <span>
                  <b>{page.lockup ? `Your business ${page.lockup.replace(/^for /, "· ")}` : "Your business"}</b>
                  <small>Business account</small>
                </span>
              </div>
              {heroMsgs(page).map((m, i) => (
                <div key={i} className={`c-pb ${m.from === "us" ? "c-pb--biz" : "c-pb--me"}`} style={{ animationDelay: `${0.6 + i * 0.7}s` }}>
                  {m.text}
                </div>
              ))}
            </div>
          </div>
          <Stickers page={page} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Faces + logos ---------- */

const WORDMARK: Partial<Record<LogoKey, string>> = {
  n8n: "/logos/n8n-wordmark.svg",
  zapier: "/logos/zapier-wordmark.svg",
  pipedrive: "/logos/pipedrive-wordmark.svg",
  monday: "/logos/monday-wordmark.svg",
};

function Faces({ page }: { page: LandingPage }) {
  const line = page.proof.line.replace(/\*\*/g, "");
  const tones = ["green", "sun", "ink", "mint"];
  return (
    <section className="c-wrap c-faces" data-section="proof">
      <div className="c-faces-row" data-scrub="view">
        <div className="c-avatars">
          {page.results.quotes.slice(0, 4).map((q, i) => (
            <span key={q.name} className={`c-av c-av--${tones[i % 4]}`}>
              {initials(q.name)}
            </span>
          ))}
          <span className="c-av c-av--green">4.8</span>
        </div>
        <span className="c-faces-t">{line}</span>
      </div>
      <div className="c-logos">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="c-logo-meta" src="/logos/meta-tech-provider.svg" alt="Official Meta Tech Provider" />
        {page.proof.logos.map((l) =>
          WORDMARK[l] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l} src={WORDMARK[l]} alt={LOGO_NAME[l]} />
          ) : (
            <span key={l} className="c-logo-word">
              <Logo name={l} size={24} />
              {l === "claude" ? "Claude Code" : LOGO_NAME[l]}
            </span>
          ),
        )}
      </div>
    </section>
  );
}

/* ---------- Statement (zooms in with the scroll) ---------- */

function Statement({ pre, hot, post, tone = "red" }: { pre: string; hot: string; post: string; tone?: "red" | "green" }) {
  return (
    <section className="c-wrap c-statement" data-scrub="view">
      <h2 className="c-zoom">
        {pre} <span className={`c-hot c-hot--${tone}`}>{hot}</span>
        {post.startsWith(".") ? post : ` ${post}`}
      </h2>
    </section>
  );
}

/* ---------- The maze: sticky words, flying cards ---------- */

function Maze({ page }: { page: LandingPage }) {
  const c = COPY[page.group];
  const items = page.problem?.items ?? [];
  const strike = page.problem?.style === "strike";
  return (
    <section className="c-wrap c-maze" data-section="problem">
      <div className="c-maze-copy">
        <span className="c-chip">{c.pill}</span>
        <h3>{c.h}</h3>
        <p>{c.p}</p>
      </div>
      <div className="c-maze-cards">
        {items.map((it, i) => (
          <div key={it.title} className={`c-fly c-fly--${i % 2 ? "r" : "l"} ${i === items.length - 1 ? "c-fly--dark" : ""}`} data-scrub="view" style={{ ["--r" as string]: `${[-3, 2.5, -1.5, 3, -2][i % 5]}deg` }}>
            {strike ? (
              <>
                <small>The old way</small>
                <b>{it.title}</b>
                <span className="c-bad">{it.mono}</span>
              </>
            ) : (
              <>
                <small>{it.mono}</small>
                <b>{it.title}</b>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Or, this. ---------- */

function Way({ page }: { page: LandingPage }) {
  const c = COPY[page.group];
  return (
    <section className="c-wrap c-way-sec">
      <Statement pre="Or," hot="this" post="." tone="green" />
      <div className="c-way" data-scrub="view">
        <div className="c-way-h">
          <b>The WhatsAble way</b>
          <span>{c.way}</span>
        </div>
        {page.steps.items.map((s, i) => (
          <div key={s.title} className="c-way-row" style={{ ["--i" as string]: i }}>
            <i>✓</i>
            <span>{s.title}</span>
            {i === 1 && page.partner && <Logo name={page.partner} size={22} />}
          </div>
        ))}
        <div className="c-way-row c-way-row--on" style={{ ["--i" as string]: page.steps.items.length }}>
          <i>✓</i>
          <span>Official API, your number stays safe</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/meta-tech-provider.svg" alt="Official Meta Tech Provider" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Mid CTA ---------- */

function MidCta({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="c-wrap c-mid-sec" data-scrub="view" data-section="mid-cta">
      <div className="c-mid c-zoom-box">
        <b>{page.midCta.title}</b>
        <a className="c-btn c-btn--green" href={href} data-cta="mid">
          {page.cta.label}
        </a>
      </div>
    </section>
  );
}

/* ---------- Deep: one conversation, card by card ---------- */

function Deep({ page }: { page: LandingPage }) {
  const d = page.deep;
  if (!d) return null;
  const tags = ["sun", "mint", "ink", "green", "sun", "mint"];
  return (
    <section className="c-wrap c-deep" data-section="deep">
      <div className="c-sec-head" data-scrub="view">
        <h2 className="c-h2">{d.title.replace(/\n/g, " ")}</h2>
        <p>{d.lede.replace(/\n/g, " ")}</p>
      </div>
      <div className="c-deep-cards">
        {d.kind === "timeline"
          ? d.steps.map((s, i) => (
              <div key={s.title} className="c-deep-card" data-scrub="view" style={{ ["--k" as string]: i % 3 }}>
                <span className={`c-tag c-tag--${tags[i]}`}>
                  {i + 1} · {s.time}
                </span>
                <b>{s.title}</b>
                <small>{s.text}</small>
              </div>
            ))
          : [
              <div key="from" className="c-deep-card" data-scrub="view" style={{ ["--k" as string]: 0 }}>
                <span className="c-tag c-tag--sun">1 · {d.from.who}</span>
                <span className="c-pb c-pb--biz c-pb--static">{d.from.text}</span>
              </div>,
              ...d.outs.map((o, i) => (
                <div key={o.label} className="c-deep-card" data-scrub="view" style={{ ["--k" as string]: (i + 1) % 3 }}>
                  <span className={`c-tag c-tag--${tags[i + 1]}`}>
                    {i + 2} · {d.hub.label}
                  </span>
                  <span className="c-deep-ic">
                    <Icon name={o.icon} size={18} />
                  </span>
                  <b>{o.label}</b>
                </div>
              )),
            ]}
      </div>
    </section>
  );
}

/* ---------- People ---------- */

function People({ page }: { page: LandingPage }) {
  const c = COPY[page.group];
  return (
    <section className="c-wrap c-people" data-section="people">
      <div className="c-axel" data-scrub="view">
        <span className="c-axel-photo" role="img" aria-label="Axel" />
        <b>“{c.help}”</b>
        <div>
          <span>Axel, founder</span>
          <a className="c-btn c-btn--white" href={LINKS.demo} data-cta="setup-call">
            Book 15 minutes
          </a>
        </div>
      </div>
      <div className="c-quotes">
        {page.results.quotes.slice(0, 2).map((q, i) => (
          <figure key={q.name} className="c-quote" data-scrub="view">
            <blockquote>“{q.quote}”</blockquote>
            <figcaption>
              <span className={`c-av c-av--${i ? "mint" : "green"}`}>{initials(q.name)}</span>
              {q.name} · {q.role.replace(/^Customer, /, "")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Setup ---------- */

function Setup({ page }: { page: LandingPage }) {
  const c = COPY[page.group];
  const tone = ["green", "sun", "ink"];
  return (
    <section className="c-wrap c-setup" data-section="steps">
      <Statement pre={c.live.split(" ").slice(0, -2).join(" ")} hot={c.live.split(" ").slice(-2).join(" ").replace(".", "")} post="." tone="green" />
      <div className="c-setup-grid">
        {page.steps.items.map((s, i) => (
          <div key={s.title} className="c-step" data-scrub="view" style={{ ["--k" as string]: i }}>
            <span className={`c-num c-num--${tone[i]}`}>{i + 1}</span>
            <b>{s.title}</b>
            <small>{s.text}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Results ---------- */

function Results({ page }: { page: LandingPage }) {
  const tone = ["green", "sun", "ink"];
  return (
    <section className="c-wrap c-results" data-section="results">
      {page.results.stats.map((s, i) => (
        <div key={s.label} className={`c-stat c-stat--${tone[i % 3]}`} data-scrub="view">
          <b>{s.value}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq({ page }: { page: LandingPage }) {
  return (
    <section className="c-wrap c-faq" data-section="faq">
      <h2 className="c-h2">Good questions</h2>
      {page.faq.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary data-faq={f.q}>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}

/* ---------- Final ---------- */

function Final({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="c-wrap c-final-sec" id="start" data-scrub="view" data-section="final">
      <div className="c-final c-zoom-box">
        <h2>{page.final.headline.replace(/\n/g, " ")}</h2>
        <p>{page.blurb}</p>
        <div className="c-final-cta" id="final-cta">
          <Button page={page} href={href} location="final" />
          {page.cta.kind !== "call" && (
            <a className="c-link" href={LINKS.demo} data-cta="final-secondary">
              or book a free setup call
            </a>
          )}
        </div>
        <small>{page.cta.note}</small>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export function PageC({ page, labels }: { page: LandingPage; labels?: boolean }) {
  const href = ctaHref(page);
  const c = COPY[page.group];
  const ctx: SectionCtx = { look: "c", family: "classic", href, ctaLabel: page.cta.label, path: page.path };
  const F = "src/components/concepts/C.tsx";
  const S = "src/components/sections/Sections.tsx";
  const entries: Entry<ClassicKey>[] = [
    { key: "hero", node: <Hero page={page} href={href} />, file: F, content: "hero" },
    { key: "proof", node: <Faces page={page} />, file: F, content: "proof, results.quotes" },
    {
      key: "problem",
      node: page.problem && (
        <>
          <Statement pre={c.pre} hot={c.hot} post={c.post} />
          <Maze page={page} />
          <Way page={page} />
        </>
      ),
      file: F,
      content: "problem, steps.items",
    },
    { key: "demo", node: page.demo && <Demo page={page} href={href} />, file: S, content: "demo" },
    { key: "use-cases", node: page.useCases && <UseCases u={page.useCases} />, file: S, content: "useCases" },
    {
      key: "bento",
      node: <Story className="st--c" label={page.bento.lede} title={page.bento.title.replace(/\n/g, " ")} tiles={page.bento.tiles} tones={TONES} />,
      file: "src/components/motion/Story.tsx",
      content: "bento",
    },
    { key: "mid-cta", node: <MidCta page={page} href={href} />, file: F, content: "midCta" },
    { key: "deep", node: <Deep page={page} />, file: F, content: "deep" },
    { key: "recipes", node: page.recipes && <Recipes page={page} href={href} />, file: S, content: "recipes" },
    { key: "window", node: page.window && <Window />, file: S, content: "window: true" },
    { key: "people", node: <People page={page} />, file: F, content: "results.quotes" },
    { key: "steps", node: <Setup page={page} />, file: F, content: "steps" },
    { key: "results", node: <Results page={page} />, file: F, content: "results.stats" },
    { key: "pricing", node: page.pricing && <Pricing page={page} href={href} />, file: S, content: "pricing: true" },
    { key: "faq", node: <Faq page={page} />, file: F, content: "faq" },
    { key: "final", node: <Final page={page} href={href} />, file: F, content: "final" },
  ];
  return (
    <div className="lp lpc" data-theme="light" data-concept="c" data-group={page.group}>
      <div className="c-wrap c-nav-wrap">
        <header className="c-nav">
          <a className="c-brand" href="/" aria-label="WhatsAble">
            <Logo name="whatsable" size={32} />
            <b className="wa-word">Whatsable</b>
            {page.lockup && <small>{page.lockup}</small>}
          </a>
          <a className="c-btn c-btn--sm" href={href} data-cta="header">
            {page.cta.label}
          </a>
        </header>
      </div>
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
