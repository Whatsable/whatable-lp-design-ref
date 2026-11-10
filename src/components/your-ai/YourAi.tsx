import type { ConnectorKey, ConnectorPage } from "@/content/pages/your-ai";
import { Arrange, type Entry } from "@/sections/arrange";
import type { SectionCtx } from "@/sections/types";
import type { LandingPage, LogoKey } from "@/content/types";
import { LINKS, FACTS } from "@/content/shared";
import { pageByPath } from "@/content/registry";
import { ctaHref } from "@/lib/cta";
import { Icon, Logo, LOGO_NAME } from "@/components/ui";
import { Motion } from "@/components/motion/Motion";
import { Runtime } from "@/components/cro/Runtime";
import { AskStage, ContextDemo, DayDemo, FacePic, GptWin, HeroLoop, Pic, TeamInbox, TICKS } from "./Live";

/**
 * lp.whatsable.app/your-ai · "Your AI just learned WhatsApp."
 *
 * One page, four looks. The same sections render in:
 *   a  Product-true  calm warm white, product UI
 *   b  Resend        dark metal, chrome type, green glow
 *   c  Pocket        bold green, 900-weight statements
 *   d  Lifestyle     real people, photos, oat + coral (home concept)
 * Tokens live in your-ai.css (.lpy--a … .lpy--d). Where a section tells its
 * story with people, Concept D shows photos and A, B, C show product UI.
 *
 * Every fact is said once: when a visual shows it, the copy beside it doesn't.
 */

export type YConcept = "a" | "b" | "c" | "d";

/** A section component only runs when its content exists (see the entries in YourAi). */
type Full = Required<ConnectorPage>;

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Cta({ page, href, location, tone }: { page: ConnectorPage; href: string; location: string; tone?: "green" | "white" }) {
  return (
    <a className={`c-btn ${tone ? `c-btn--${tone}` : ""}`} href={href} data-cta={location}>
      {page.cta.label} <span aria-hidden="true">→</span>
    </a>
  );
}

/** "WhatsApp" as a little app chip inside a headline */
function WaChip() {
  return (
    <span className="y-nw">
      <span className="y-wachip">
        <span className="y-wachip-ic">
          <Logo name="whatsapp" size={64} />
        </span>
        WhatsApp
      </span>
      .
    </span>
  );
}

/** A highlighter stroke behind words; it sweeps in as it scrolls into view */
function Mark({ children }: { children: React.ReactNode }) {
  return <span className="y-mark">{children}</span>;
}

function Head({ label, title, lede, className = "" }: { label?: string; title: React.ReactNode; lede?: string; className?: string }) {
  return (
    <div className={`c-sec-head y-head ${className}`} data-scrub="view">
      {label && <span className="y-label">{label}</span>}
      <h2 className="c-h2 y-h2">{title}</h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}

function Switch({ on }: { on?: boolean }) {
  return (
    <span className={`y-switch ${on ? "is-on" : ""}`} aria-hidden="true">
      <i />
    </span>
  );
}

/* ---------- Hero ---------- */

function Hero({ page, href, c }: { page: ConnectorPage; href: string; c: YConcept }) {
  const h = page.hero;
  const pin = `(function(){try{var q=new URLSearchParams(location.search);var k=q.get("v")||q.get("utm_content");if(!k)return;var I=${JSON.stringify((page.day?.industries ?? []).map((x) => x.key))};if(I.indexOf(k)>-1){window.__lpVariant=k;window.__yaIndustry=k;}}catch(e){}})();`;
  const copy = (
    <div className="c-hero-copy y-hero-copy">
      <h1 className="c-h1 y-h1 y-h1--words">
        {h.headline[0].split(" ").map((w, i) => (
          <span key={i} className="y-w" style={{ "--i": i } as React.CSSProperties}>
            {w}{" "}
          </span>
        ))}
        <WaChip />
      </h1>
      <script dangerouslySetInnerHTML={{ __html: pin }} />
      <p className="c-hero-sub c-in" style={{ animationDelay: ".95s" }}>
        {h.sub}
      </p>
      <div className="c-hero-cta c-in" style={{ animationDelay: "1.05s" }} id="hero-cta">
        <Cta page={page} href={href} location="hero" />
      </div>
    </div>
  );

  if (c === "d")
    return (
      <section className="c-wrap y-hd" data-section="hero">
        {copy}
        <HeroLoop h={h} photo />
      </section>
    );

  return (
    <section className="c-wrap c-hero-wrap" data-section="hero">
      <div className="c-hero y-hero">
        {copy}
        <div className="y-hero-vis">
          <HeroLoop h={h} photo={false} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Faces (D): every kind of business, drifting by ---------- */

function Faces({ page }: { page: Full }) {
  const row = [...page.faces.items, ...page.faces.items];
  return (
    <section className="y-faces" data-section="faces" aria-label={page.faces.title}>
      <p className="y-faces-t">{page.faces.title}</p>
      <div className="y-faces-track">
        {row.map((f, i) => (
          <figure key={i} className="y-face" aria-hidden={i >= page.faces.items.length}>
            <Pic p={f.photo} />
            <span className="y-face-bub">{f.bubble}</span>
            <figcaption>{f.trade}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Works with every AI: WhatsApp clicks onto each one ---------- */

function Works({ page }: { page: Full }) {
  const w = page.works;
  return (
    <section className="c-wrap y-works" data-section="works">
      <Head label={w.label} title={w.title} lede={w.lede} />
      <div className="y-works-tiles" data-scrub="view">
        {page.hero.ais.map((k) => (
          <div key={k} className={`y-ai-tile y-ai-tile--${k}`} data-dot="">
            <span className="y-ai-tile-app">
              <span className="y-app y-app--lg">
                <Logo name={k} size={46} />
              </span>
              <span className="y-ai-tile-wa">
                <Logo name="whatsapp" size={24} />
              </span>
            </span>
            <b>{LOGO_NAME[k]}</b>
          </div>
        ))}
      </div>
      <div className="y-proof" data-scrub="view">
        <span className="y-proof-faces">
          {w.proof.faces.map((f) => (
            <FacePic key={f} f={f} size={40} />
          ))}
        </span>
        <span className="y-proof-rate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="y-tp" src="/logos/trustpilot.svg" alt={`Rated ${FACTS.rating} out of 5 on Trustpilot`} />
          <small>{w.proof.line}</small>
        </span>
        <i className="y-proof-sep" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="y-meta" src="/logos/meta-tech-provider.svg" alt="Official Meta Tech Provider" />
      </div>
    </section>
  );
}

/* ---------- Just ask ---------- */

// One ask per scroll, three in all: the pin should feel like a beat, never like the page is stuck.
const PINNED_ASKS = 3;

function Asks({ page }: { page: Full }) {
  const a = page.asks;
  return (
    <section className="y-asks y-asks--pin" data-pin id="asks" data-section="asks" style={{ ["--n" as string]: PINNED_ASKS }}>
      <div className="y-asks-stage">
        <div className="c-wrap y-asks-in">
          <Head label={a.label} title={a.title} lede={a.lede} />
          <AskStage items={a.items.slice(0, PINNED_ASKS)} ais={page.hero.ais} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Setup, as a short story ---------- */

function Setup({ page, c }: { page: Full; c: YConcept }) {
  const s = page.setup;
  return (
    <section className="c-wrap y-setup" data-section="steps" id="setup">
      <Head
        label={s.label}
        title={
          <>
            {s.title[0]} <Mark>{s.title[1]}</Mark>
          </>
        }
        lede={s.lede}
      />
      {c === "d" && (
        <div className="y-setup-photo" data-scrub="view">
          <Pic p="coffee" />
        </div>
      )}
      <div className="y-story" data-scrub="view">
        <span className="y-story-line" aria-hidden="true">
          <i />
        </span>

        <div className="y-story-step" data-dot="">
          <span className="y-story-n">1</span>
          <div className="y-story-vis" aria-hidden="true">
            <div className="y-sign">
              <div className="y-sign-top">
                <Logo name="whatsapp" size={26} />
                <b>WhatsApp Business</b>
              </div>
              <div className="y-sign-acc">
                <span className="y-sign-av">
                  <Icon name={s.popup.icon ?? "home"} size={16} />
                </span>
                <span className="y-sign-who">
                  <b>{s.popup.account}</b>
                  <small>{s.popup.number}</small>
                </span>
                <span className="y-sign-radio">
                  <i />
                </span>
              </div>
              <div className="y-sign-keep">
                <span>{s.popup.keep}</span>
                <Switch on />
              </div>
              <span className="y-sign-btn">{s.popup.button}</span>
            </div>
          </div>
          <b className="y-story-t">{s.steps[0].title}</b>
          <p>{s.steps[0].text}</p>
        </div>

        <div className="y-story-step" data-dot="">
          <span className="y-story-n">2</span>
          <div className="y-story-vis" aria-hidden="true">
            <div className="y-linked">
              <div className="y-linked-pair">
                <span className="y-appicon y-appicon--wa">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="y-appicon-glyph" src="/logos/whatsapp-glyph.svg" alt="" width={30} height={30} />
                </span>
                <span className="y-linked-line">
                  <i />
                </span>
                <span className="y-appicon">
                  <Logo name="whatsable" size={30} />
                </span>
              </div>
              <b>{s.linked.title}</b>
              {s.linked.rows.map((r) => (
                <span key={r} className="y-linked-row">
                  <i>
                    <Icon name="check" size={12} />
                  </i>
                  {r}
                </span>
              ))}
              <small>{s.linked.note}</small>
            </div>
          </div>
          <b className="y-story-t">{s.steps[1].title}</b>
          <p>{s.steps[1].text}</p>
        </div>

        <div className="y-story-step" data-dot="">
          <span className="y-story-n">3</span>
          <div className="y-story-vis" aria-hidden="true">
            <GptWin className="y-gpt--hello">
              <div className="y-gpt-you">{s.hello.you}</div>
              <p className="y-gpt-ai">{s.hello.ai}</p>
              <div className="y-gpt-opts">
                {s.hello.chips.map((x, i) => (
                  <span key={x} className={`y-gpt-opt ${i === 0 ? "is-on" : ""}`}>
                    {x}
                  </span>
                ))}
              </div>
            </GptWin>
          </div>
          <b className="y-story-t">{s.steps[2].title}</b>
          <p>{s.steps[2].text}</p>
        </div>
      </div>
      <a className="y-help" href={LINKS.demo} data-cta="setup-call">
        <span className="c-axel-photo y-help-photo" role="img" aria-label="Axel" />
        <span>{s.help}</span>
        <b>Book a free call →</b>
      </a>
    </section>
  );
}

/* ---------- Every day: you + your AI, and what you hand over ---------- */

function Together({ page, c }: { page: Full; c: YConcept }) {
  const t = page.together;
  const d = c === "d";
  return (
    <section className="c-wrap y-tog" data-section="modes">
      <Head label={t.label} title={t.title} lede={t.lede} />
      <div className="y-tog-grid">
        <div className={`y-tog-card y-tog-you ${d ? "y-tog-card--photo" : ""}`} data-scrub="view">
          {d && <Pic p="together" className="y-tog-bg" />}
          <div className="y-tog-asks" aria-hidden="true">
            {t.you.asks.map((a) => (
              <span key={a} className="y-tog-ask" data-dot="">
                {a}
              </span>
            ))}
          </div>
          <div className="y-tog-copy">
            <b>{t.you.title}</b>
            <p>{t.you.text}</p>
          </div>
        </div>

        <div className="y-tog-card y-tog-hand" data-scrub="view">
          <div className="y-tog-copy">
            <b>{t.hand.title}</b>
            <p>{t.hand.text}</p>
          </div>
          <div className="y-hand-rows">
            {t.hand.rows.map((r) => (
              <div key={r.type} className={`y-hand-row y-hand-row--${r.to}`} data-dot="">
                <span>{r.type}</span>
                <span className="y-hand-to">
                  <em>{r.to === "auto" ? "Autopilot" : "You"}</em>
                  <Switch on={r.to === "auto"} />
                </span>
              </div>
            ))}
          </div>
          <div className="y-hand-rules">
            {t.hand.rules.map((x) => (
              <span key={x}>
                <Icon name="check" size={13} />
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className={`y-tog-card y-tog-dinner ${d ? "y-tog-card--photo" : ""}`} data-scrub="view">
          {d && <Pic p="dinner" className="y-tog-bg" />}
          <div className="y-tog-chats" aria-hidden="true">
            {t.dinner.chats.map((x) => (
              <span key={x.face} className="y-tog-chat" data-dot="">
                <FacePic f={x.face} size={30} />
                <span>{x.text}</span>
                <em>
                  <Icon name="check" size={11} /> Answered
                </em>
              </span>
            ))}
          </div>
          <div className="y-tog-copy">
            <span className="y-tog-sum">
              <Logo name="whatsable" size={16} /> {t.dinner.summary}
            </span>
            <b>{t.dinner.title}</b>
          </div>
        </div>

        <div className={`y-tog-card y-tog-morning ${d ? "y-tog-card--photo" : ""}`} data-scrub="view">
          {d && <Pic p="morning" className="y-tog-bg" />}
          <div className="y-brief" aria-hidden="true">
            <span className="y-brief-top">
              <Logo name="chatgpt" size={14} /> 07:30
            </span>
            <b>{t.morning.hello}</b>
            <div className="y-brief-rows">
              {t.morning.rows.map((r) => (
                <span key={r.label} className={`y-brief-row ${r.need ? "is-need" : ""}`} data-dot="">
                  <b>{r.n}</b> {r.label}
                </span>
              ))}
            </div>
            <span className="y-brief-btn">{t.morning.button} →</span>
          </div>
          <div className="y-tog-copy">
            <b>{t.morning.title}</b>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- The bigger idea: your AI already has the context ---------- */

function Context({ page }: { page: Full }) {
  const x = page.context;
  return (
    <section className="c-wrap y-context" id="context" data-section="context">
      <Head label={x.label} title={x.title} lede={x.lede} />
      <ContextDemo cases={x.cases} />
      <div className="y-strip" data-scrub="view">
        <span className="y-strip-logos">
          {x.strip.map((l) => (
            <span key={l} className="y-app y-app--sm" title={LOGO_NAME[l]}>
              <Logo name={l} size={18} alt={LOGO_NAME[l]} />
            </span>
          ))}
        </span>
        <small>{x.stripNote}</small>
      </div>
    </section>
  );
}

/* ---------- Change it by saying so ---------- */

function Tweak({ page }: { page: Full }) {
  const t = page.tweak;
  return (
    <section className="c-wrap y-tweak" data-section="tweak">
      <div className="y-tweak-copy" data-scrub="view">
        <h2 className="c-h2 y-h2 y-h2--l">{t.title}</h2>
        <p>{t.lede}</p>
        <div className="y-quotes">
          {t.examples.map((e) => (
            <span key={e}>{e}</span>
          ))}
        </div>
      </div>
      <div className="y-tweak-win" data-scrub="view">
        <GptWin className="y-gpt--tweak">
          <div className="y-gpt-you y-msg" data-dot="">
            {t.ask}
          </div>
          <span className="y-gpt-tool y-msg" data-dot="">
            <Logo name="whatsable" size={13} /> {t.tool}
          </span>
          <p className="y-gpt-ai y-msg" data-dot="">
            {t.answer}
          </p>
          <div className="y-gpt-opts y-msg" data-dot="">
            <span className="y-gpt-opt is-on">{t.button}</span>
          </div>
        </GptWin>
      </div>
    </section>
  );
}

/* ---------- Manners ---------- */

function Manners({ page }: { page: Full }) {
  const m = page.manners;
  return (
    <section className="c-wrap y-manners" data-section="skills">
      <Head label={m.label} title={m.title} lede={m.lede} />
      <div className="y-mn-grid">
        <div className="y-book" data-scrub="view">
          <div className="y-book-cover">
            <small>Vol. 1</small>
            <b>{m.book}</b>
            <span>Every rule, built in</span>
          </div>
          <ol className="y-book-rules">
            {m.rules.map((r, i) => (
              <li key={r.title} data-dot="">
                <span className="y-book-n">§{i + 1}</span>
                <span>
                  <b>{r.title}</b>
                  <small>{r.text}</small>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="y-voice" data-scrub="view">
          <b className="y-voice-t">{m.voice.title}</b>
          <p>{m.voice.text}</p>
          <div className="y-voice-chat" aria-hidden="true">
            {m.voice.past.map((p) => (
              <span key={p.text} className="y-vb" data-dot="">
                {p.text}
                <time>
                  {p.when} <span className="y-vb-ticks">{TICKS}</span>
                </time>
              </span>
            ))}
            <i className="y-voice-scan" />
          </div>
          <span className="y-voice-status">
            <Icon name="spark" size={14} />
            <span className="y-voice-status-l">
              <span className="y-voice-status-a">{m.voice.reading}</span>
              <span className="y-voice-status-b">{m.voice.done}</span>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- On the go: voice, your phone, your team ---------- */

const HOME: { k: LogoKey; n: string }[] = [
  { k: "chatgpt", n: "ChatGPT" },
  { k: "claude", n: "Claude" },
  { k: "gemini", n: "Gemini" },
  { k: "gcal", n: "Calendar" },
  { k: "gmail", n: "Gmail" },
  { k: "gdrive", n: "Drive" },
  { k: "gsheets", n: "Sheets" },
];

function Pocket({ page, c }: { page: Full; c: YConcept }) {
  const p = page.pocket;
  const d = c === "d";
  return (
    <section className="c-wrap y-pocket" data-section="number-team">
      <Head label={p.label} title={p.title} lede={p.lede} />
      <div className="y-pk-grid">
        <div className={`y-pk-card y-pk-voice ${d ? "y-pk-card--photo" : ""}`} data-scrub="view">
          {d && <Pic p="onthego" className="y-tog-bg" />}
          <div className="y-vm" aria-hidden="true">
            <span className="y-vm-top">
              <Logo name="chatgpt" size={13} /> Voice
            </span>
            <span className="y-vm-orb">
              <i />
            </span>
            <span className="y-vm-you" data-dot="">
              “{p.voice.you}”
            </span>
            <span className="y-vm-ai" data-dot="">
              {p.voice.ai}
            </span>
            <span className="y-vm-ctl">
              <i>
                <Icon name="mic" size={14} />
              </i>
              <i className="y-vm-x">
                <Icon name="x" size={14} />
              </i>
            </span>
          </div>
          <div className="y-tog-copy">
            <b>{p.voice.title}</b>
            <p>{p.voice.text}</p>
          </div>
        </div>

        <div className="y-pk-card y-pk-number" data-scrub="view">
          <div className="y-home" aria-hidden="true">
            <span className="y-home-app">
              <span className="y-appicon y-appicon--wa">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="y-appicon-glyph" src="/logos/whatsapp-glyph.svg" alt="" width={28} height={28} />
                <em className="y-home-badge">3</em>
              </span>
              <small>WA Business</small>
            </span>
            {HOME.map((a) => (
              <span key={a.k} className="y-home-app">
                <span className="y-appicon">
                  <Logo name={a.k} size={28} />
                </span>
                <small>{a.n}</small>
              </span>
            ))}
          </div>
          <div className="y-tog-copy">
            <b>{p.number.title}</b>
            <p>{p.number.text}</p>
          </div>
        </div>

        <div className="y-pk-card y-pk-team" data-scrub="view">
          <TeamInbox team={p.team} />
          <div className="y-tog-copy">
            <b>{p.team.title}</b>
            <p>{p.team.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- People ---------- */

function People({ page }: { page: Full }) {
  return (
    <section className="c-wrap c-people" data-section="people">
      <div className="c-axel" data-scrub="view">
        <span className="c-axel-photo" role="img" aria-label="Axel" />
        <b>“{page.help}”</b>
        <div>
          <span>Axel, founder</span>
          <a className="c-btn c-btn--white" href={LINKS.demo} data-cta="setup-call">
            Book 15 minutes
          </a>
        </div>
      </div>
      <div className="c-quotes y-reviews">
        {page.quotes.map((q) => (
          <figure key={q.name} className="c-quote y-review" data-scrub="view">
            <figcaption>
              <FacePic f={q.face} size={52} />
              <span>
                <b>{q.name}</b>
                <small>{q.role.replace(/^Customer, /, "")}</small>
              </span>
              <i className="y-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </i>
            </figcaption>
            <blockquote>“{q.quote}”</blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */

function Pricing({ page, href }: { page: Full; href: string }) {
  const p = page.pricing;
  const a = p.addon;
  return (
    <section className="c-wrap y-pricing" id="pricing" data-section="pricing">
      <Head label={p.label} title={p.title} lede={p.lede} />
      <div className="y-plans3">
        {p.plans.map((pl, i) => (
          <div key={pl.key} className={`y-plan3 ${pl.hot ? "y-plan3--hot" : ""}`} data-scrub="view" style={{ ["--k" as string]: i }}>
            {pl.hot && <span className="y-plan3-badge">Most popular</span>}
            <span className="y-plan3-name">{pl.name}</span>
            <span className="y-plan3-price">
              <b>{pl.price}</b>
              <small>{pl.per}</small>
            </span>
            <p>{pl.for}</p>
            <a className={`c-btn ${pl.hot ? "c-btn--green" : ""}`} href={href} data-cta={`plan-${pl.key}`}>
              {pl.cta}
            </a>
            <ul>
              {pl.includes.map((x) => (
                <li key={x}>
                  <i>✓</i>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="y-addon" data-scrub="view">
        <span className="y-addon-ic" aria-hidden="true">
          <Icon name="spark" size={18} />
        </span>
        <span className="y-addon-t">
          <b>
            Add-on: {a.name} <em>{a.price}</em> <small>{a.per}</small>
          </b>
          <small>{a.text}</small>
        </span>
        <span className="y-addon-cta">{a.cta}</span>
      </div>
      <p className="y-price-note">{p.note}</p>
    </section>
  );
}

function Faq({ page }: { page: Full }) {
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

function Final({ page, href, c, faces }: { page: ConnectorPage; href: string; c: YConcept; faces: boolean }) {
  return (
    <section className="c-wrap c-final-sec" id="start" data-scrub="view" data-section="final">
      <div className="c-final c-zoom-box">
        {c === "d" && faces && page.faces && (
          <span className="y-final-faces" aria-hidden="true">
            {page.faces.items.slice(0, 6).map((f) => (
              <span key={f.photo}>
                <Pic p={f.photo} />
              </span>
            ))}
          </span>
        )}
        <h2>
          {page.final.headline[0]}{" "}
          <span>
            {page.final.headline[1]} <WaChip />
          </span>
        </h2>
        <p>{page.final.sub}</p>
        <div className="c-final-cta" id="final-cta">
          <Cta page={page} href={href} location="final" />
        </div>
      </div>
    </section>
  );
}

const RELATED = ["/ai", "/automation/n8n", "/automation/make", "/automation/zapier", "/crm/pipedrive"];

function Foot({ links = RELATED }: { links?: string[] }) {
  const related = links.map((p) => pageByPath(p)).filter(Boolean) as LandingPage[];
  return (
    <footer className="b-ftr">
      <div className="b-wrap b-ftr-rel">
        <span className="b-label">Also works with</span>
        {related.map((r) => (
          <a key={r.path} href={r.path}>
            <Logo name={(r.partner ?? "whatsable") as LogoKey} size={16} />
            {r.name}
          </a>
        ))}
      </div>
      <div className="b-wrap b-ftr-base">
        <span>© 2026 WhatsAble</span>
        <nav aria-label="Legal">
          <a href={LINKS.privacy}>Privacy</a>
          <a href={LINKS.terms}>Terms</a>
          <a href={LINKS.site}>whatsable.app</a>
        </nav>
      </div>
      <p className="b-wrap b-ftr-legal">
        WhatsApp is a trademark of Meta Platforms, Inc. ChatGPT, Claude, Gemini, Grok and the other product names shown are trademarks of their owners. WhatsAble is not affiliated with or endorsed by OpenAI, Anthropic, Google or xAI. Interfaces shown are illustrations. People shown are illustrative; portraits from Unsplash. WhatsAble is an independent Meta Tech Provider.
      </p>
    </footer>
  );
}

/* ---------- Page ---------- */

export function YourAi({ page, concept = "d", labels }: { page: ConnectorPage; concept?: YConcept; labels?: boolean }) {
  const c = concept;
  const href = ctaHref(page);
  const full = page as Full;
  const ctx: SectionCtx = { look: c, family: "connector", href, ctaLabel: page.cta.label, path: page.path };
  const F = "src/components/your-ai/YourAi.tsx";
  /** Is this section on the page? (nav links and the final faces row depend on it) */
  const shows = (k: ConnectorKey) => (!page.sections || page.sections.includes(k)) && (k === "faces" ? !!page.faces : k === "asks" ? !!page.asks : k === "pricing" ? !!page.pricing : true);
  const entries: Entry<ConnectorKey>[] = [
    { key: "hero", node: <Hero page={page} href={href} c={c} />, file: F, content: "hero" },
    { key: "faces", node: c === "d" && page.faces && <Faces page={full} />, file: F, content: "faces (look D only)" },
    { key: "works", node: page.works && <Works page={full} />, file: F, content: "works" },
    { key: "asks", node: page.asks && <Asks page={full} />, file: F, content: "asks · pinned" },
    { key: "setup", node: page.setup && <Setup page={full} c={c} />, file: F, content: "setup" },
    {
      key: "mid-cta",
      node: page.mid && (
        <section className="c-wrap c-mid-sec" data-scrub="view" data-section="mid-cta">
          <div className="c-mid c-zoom-box">
            <b>{page.mid}</b>
            <a className="c-btn c-btn--green" href={href} data-cta="mid">
              {page.cta.label}
            </a>
          </div>
        </section>
      ),
      file: F,
      content: "mid",
    },
    { key: "together", node: page.together && <Together page={full} c={c} />, file: F, content: "together" },
    { key: "context", node: page.context && <Context page={full} />, file: F, content: "context" },
    {
      key: "day",
      node: page.day && (
        <section className="c-wrap y-daysec" id="day" data-section="demo">
          <Head label={page.day.label} title={page.day.title} />
          <DayDemo industries={page.day.industries} photos={c === "d"} />
        </section>
      ),
      file: "src/components/your-ai/Live.tsx",
      content: "day",
    },
    { key: "tweak", node: page.tweak && <Tweak page={full} />, file: F, content: "tweak" },
    { key: "manners", node: page.manners && <Manners page={full} />, file: F, content: "manners" },
    { key: "pocket", node: page.pocket && <Pocket page={full} c={c} />, file: F, content: "pocket" },
    { key: "people", node: page.quotes && <People page={full} />, file: F, content: "quotes, help" },
    { key: "pricing", node: page.pricing && <Pricing page={full} href={href} />, file: F, content: "pricing" },
    { key: "faq", node: page.faq && <Faq page={full} />, file: F, content: "faq" },
    { key: "final", node: <Final page={page} href={href} c={c} faces={shows("faces")} />, file: F, content: "final" },
  ];
  return (
    <div className={`lp lpc lpy lpy--${c}`} data-theme={c === "b" ? "dark" : "light"} data-concept={c} data-group="ai">
      <div className="c-wrap c-nav-wrap">
        <header className="c-nav">
          <a className="c-brand" href="/" aria-label="WhatsAble">
            <Logo name="whatsable" size={32} />
            <b className="wa-word">Whatsable</b>
          </a>
          <nav className="y-nav-links c-hide-m" aria-label="Page">
            {shows("asks") && <a href="#asks">How it works</a>}
            {shows("pricing") && <a href="#pricing">Pricing</a>}
          </nav>
          <a className="c-btn c-btn--sm" href={href} data-cta="header">
            <span className="c-hide-m">{page.cta.label}</span>
            <span className="y-show-m">{page.cta.short}</span>
          </a>
        </header>
      </div>
      <main>
        <Arrange entries={entries} list={page.sections} ctx={ctx} labels={labels} />
      </main>
      <Foot links={page.related} />
      <div className="b-sticky-cta">
        <a className="b-btn" href={href} data-cta="sticky">
          {page.cta.label} <span aria-hidden="true">→</span>
        </a>
      </div>
      <Motion />
      <Runtime path={page.path} />
    </div>
  );
}
