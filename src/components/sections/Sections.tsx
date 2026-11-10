import type { LandingPage, LogoKey, Panel, Tile } from "@/content/types";
import { FACTS, LINKS } from "@/content/shared";
import { Bubble, Check, Head, Icon, Logo, LOGO_NAME } from "@/components/ui";
import { TileVisual } from "@/components/visuals/TileVisual";
import { ScrollStory } from "@/components/cro/ScrollStory";
import { Recipes as RecipePicker } from "@/components/cro/Recipes";
import { ChatDemo } from "@/components/cro/ChatDemo";
import { CtaBlock } from "./Hero";

/* ---------- 03 Proof strip ---------- */

/** Brands drawn as icon + word on the canvas (no wordmark file) */
const WORD_LOGO: Partial<Record<LogoKey, string>> = { make: "make", claude: "Claude Code" };
const WORDMARK: Partial<Record<LogoKey, string>> = {
  n8n: "/logos/n8n-wordmark.svg",
  zapier: "/logos/zapier-wordmark.svg",
  pipedrive: "/logos/pipedrive-wordmark.svg",
  monday: "/logos/monday-wordmark.svg",
};

export function Proof({ p }: { p: LandingPage["proof"] }) {
  const [before, rating, after] = p.line.split("**");
  return (
    <section className="b-wrap b-proof" data-section="proof">
      <span className="b-proof-line">
        {before}
        {rating && <b>{rating}</b>}
        {after}
      </span>
      <div className="b-proof-logos">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="b-meta-tp" src="/logos/meta-tech-provider.svg" alt="Official Meta Tech Provider" />
        <span className="b-proof-sep" aria-hidden="true" />
        {p.extra && <span className="b-proof-txt">Works with</span>}
        {p.logos.map((l) =>
          WORD_LOGO[l] ? (
            <span key={l} className="b-proof-word">
              <Logo name={l} size={22} className="logo-f" />
              {WORD_LOGO[l]}
            </span>
          ) : WORDMARK[l] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l} src={WORDMARK[l]} alt={LOGO_NAME[l]} />
          ) : (
            <span key={l} className="b-proof-word">
              <Logo name={l} size={22} className="logo-f" />
              {LOGO_NAME[l]}
            </span>
          ),
        )}
        {p.extra && <span className="b-proof-extra">{p.extra}</span>}
      </div>
    </section>
  );
}

/* ---------- 04 Problem bridge ---------- */

export function Problem({ p }: { p: NonNullable<LandingPage["problem"]> }) {
  return (
    <section className="b-band" data-section="problem">
      <div className={`b-wrap b-band-in ${p.style === "cards" ? "b-band-in--cards" : ""}`}>
        <span className="b-label b-label--muted" style={{ textAlign: "center" }}>
          {p.label}
        </span>
        {p.style === "strike" ? (
          <div className="b-skip">
            {p.items.map((it) => (
              <div key={it.title} className="b-skip-i b-fade">
                <span>
                  <span className="b-strike">{it.title}</span>
                </span>
                <span className="b-mono">{it.mono}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="b-pains">
            {p.items.map((it) => (
              <div key={it.title} className="b-card b-fade">
                <span className="b-mono">{it.mono}</span>
                <span className="b-card-t">{it.title}</span>
              </div>
            ))}
          </div>
        )}
        <p className="b-band-close b-fade">{p.close}</p>
      </div>
    </section>
  );
}

/* ---------- 05 Product overview ---------- */

/** Light syntax colouring for the code panel: // comments, "keys":, "strings", true */
function CodeLine({ line }: { line: string }) {
  if (line.trim().startsWith("//") || line.trim().startsWith("#")) return <span className="c-com">{line}</span>;
  const parts = line.split(/("(?:[^"\\]|\\.)*"\s*:|"(?:[^"\\]|\\.)*"|\btrue\b|\bfalse\b)/g);
  return (
    <span>
      {parts.map((t, i) =>
        /^".*"\s*:$/.test(t) ? (
          <span key={i}>
            <span className="c-key">{t.replace(/\s*:$/, "")}</span>:
          </span>
        ) : /^"/.test(t) || t === "true" || t === "false" ? (
          <span key={i} className="c-str">
            {t}
          </span>
        ) : (
          t
        ),
      )}
    </span>
  );
}

function Tabs({ tabs, label }: { tabs: { label: string; logo?: LogoKey }[]; label: string }) {
  return (
    <div className="b-tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <span key={t.label} role="tab" aria-selected={i === 0} className="b-tab">
          {t.logo && <Logo name={t.logo} size={14} />}
          {t.label}
        </span>
      ))}
    </div>
  );
}

function Run({ action, log }: { action: string; log: string[] }) {
  return (
    <div className="b-run">
      <div className="b-run-h">
        <span>{action}</span>
        <span className="b-run-btn">Send</span>
      </div>
      {log.map((l) => {
        const [code, ...rest] = l.split(" · ");
        return (
          <div key={l} className="b-log b-fade">
            <b>{code}</b> · {rest.join(" · ")}
          </div>
        );
      })}
    </div>
  );
}

function PanelShot({ p }: { p: Panel }) {
  if (p.type === "code")
    return (
      <div className="b-shot b-rise">
        <Tabs tabs={p.tabs} label="Integration method" />
        <div className="b-shot-body">
          <div className="b-code">
            {p.lines.map((l, i) => (
              <div key={i} className="b-code-l">
                <span>{i + 1}</span>
                <CodeLine line={l} />
              </div>
            ))}
          </div>
          <Run action={p.action} log={p.log} />
        </div>
      </div>
    );
  if (p.type === "rule")
    return (
      <div className="b-shot b-rise">
        <Tabs tabs={p.tabs} label="Where you set it up" />
        <div className="b-shot-body">
          <div className="b-rule">
            <span className="b-rule-t">{p.title}</span>
            {p.rows.map((r) => (
              <div key={r.k} className="b-metal b-rule-row">
                <span>{r.k}</span>
                <span>{r.v}</span>
              </div>
            ))}
          </div>
          <Run action={p.action} log={p.log} />
        </div>
      </div>
    );
  return (
    <div className="b-shot b-shot--lead b-rise">
      <div className="b-shot-chat">
        <span className="b-tag">{p.tag}</span>
        {p.msgs.map((m, i) => (
          <Bubble key={i} m={m} size="sm" />
        ))}
      </div>
      <div className="b-shot-rec">
        <div className="b-fcard-row">
          <span className="b-who">
            <span className="b-av" />
            <span>
              <b>{p.name}</b>
              <small>{p.sub}</small>
            </span>
          </span>
          <span className="b-badge">{p.badge}</span>
        </div>
        <div className="b-fields">
          {p.fields.map(([k, v]) => (
            <div key={k} className="b-field">
              <span>{k}</span>
              <b className={v.endsWith("✓") ? "is-on" : ""}>{v}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Overview({ o }: { o: NonNullable<LandingPage["overview"]> }) {
  return (
    <section className="b-ov" id={o.id} data-section="overview">
      <div className="b-wrap b-ov-in">
        <div className="b-head b-ov-head b-fade">
          <h2 className="b-h2 b-h2--xl">{o.title}</h2>
          <p className="b-lede">{o.lede}</p>
        </div>
        <div className="b-points b-fade">
          {o.items.map((it) => (
            <div key={it.title} className="b-point">
              <span className="b-metal b-point-ic">
                <Icon name={it.icon} size={18} />
              </span>
              <span>
                <b>{it.title}</b>
                <small>{it.text}</small>
              </span>
            </div>
          ))}
        </div>
        {o.panel && <PanelShot p={o.panel} />}
      </div>
    </section>
  );
}

/* ---------- 06 Bento ---------- */

/** Canvas grid: hero 4x2 + two 2x1 beside it, rows of three, then the finale. */
function layout(tiles: Tile[]) {
  const fin = tiles[tiles.length - 1]?.finale ? tiles.length - 1 : -1;
  const middle = tiles.map((_, i) => i).filter((i) => i > 2 && i !== fin);
  const rest = middle.length % 3;
  return tiles.map((t, i) => {
    if (i === 0) return "t-hero";
    if (i === fin) return rest === 1 ? "t-fin" : "t-fin t-fin--wide";
    if (i < 3) return "t-s";
    const k = middle.indexOf(i);
    if (rest === 1 && k === middle.length - 1) return "t-tall";
    if (rest === 2 && k >= middle.length - 2) return "t-half t-row";
    return "t-s t-row";
  });
}

function TileCard({ t, cls }: { t: Tile; cls: string }) {
  const absolute = t.visual?.type === "orb" || t.visual?.type === "handover";
  return (
    <article className={`b-card b-rise ${cls}`}>
      <span className="b-label">{t.label}</span>
      <h3 className="b-card-t">{t.title}</h3>
      {t.text && <p className="b-card-p">{t.text}</p>}
      {t.visual && (absolute ? <TileVisual v={t.visual} /> : <div className="t-vis">{<TileVisual v={t.visual} />}</div>)}
      {t.side && (
        <div className={`t-side ${t.side.type === "week" ? "t-side--panel" : ""}`}>
          <TileVisual v={t.side} />
        </div>
      )}
    </article>
  );
}

export function Bento({ b }: { b: LandingPage["bento"] }) {
  const cls = layout(b.tiles);
  return (
    <section className="b-bento-sec" data-section="bento">
      <div className="b-wrap b-bento-in">
        <div className="b-head b-fade">
          <h2 className="b-h2" style={{ whiteSpace: "pre-line" }}>
            {b.title}
          </h2>
          {b.lede && <p className="b-lede">{b.lede}</p>}
        </div>
        <ScrollStory count={b.tiles.length}>
          {b.tiles.map((t, i) => (
            <TileCard key={t.title} t={t} cls={cls[i]} />
          ))}
        </ScrollStory>
      </div>
    </section>
  );
}

/* ---------- 07 Mid CTA ---------- */

export function MidCta({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="b-wrap b-mid" data-section="mid-cta">
      <div className="b-metal b-sheen b-rise b-mid-bar">
        <span>
          <b>{page.midCta.title}</b>
          <small>{page.midCta.sub}</small>
        </span>
        <a className="b-btn" href={href} data-cta="mid">
          {page.cta.label} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

/* ---------- 08 Signature deep-dive ---------- */

export function Deep({ d }: { d: NonNullable<LandingPage["deep"]> }) {
  if (d.kind === "timeline")
    return (
      <section className="b-tl-pin" data-scrub="pin" data-pin data-section="deep">
        <div className="b-wrap b-deep b-tl-stage">
          <div className="b-head b-fade">
            <span className="b-label">{d.label}</span>
            <h2 className="b-h2" style={{ whiteSpace: "pre-line" }}>
              {d.title}
            </h2>
            <p className="b-lede">{d.lede}</p>
          </div>
          <div className="b-metal b-sheen b-tl">
            <div className="b-steps">
              {d.steps.map((s) => (
                <div key={s.title} className={`b-step ${s.on ? "b-step--on" : ""}`} data-dot>
                  <i />
                  <span className="b-mono">{s.time}</span>
                  <b>{s.title}</b>
                  <small>{s.text}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );

  const n = d.outs.length;
  const h = n * 64 - 12;
  const mid = h / 2;
  const ys = d.outs.map((_, i) => 26 + i * 64);
  return (
    <section className="b-wrap b-deep" data-section="deep">
      <div className="b-head b-fade">
        <span className="b-label">{d.label}</span>
        <h2 className="b-h2">{d.title}</h2>
        <p className="b-lede" style={{ whiteSpace: "pre-line" }}>
          {d.lede}
        </p>
      </div>
      <div className="b-metal b-sheen b-rise b-loop">
        <div className="b-loop-in">
          <span className="b-mono">{d.from.who}</span>
          {d.from.event ? (
            <span className="b-metal b-loop-event">{d.from.text}</span>
          ) : (
            <span className="bub b-inc">{d.from.text}</span>
          )}
        </div>
        <svg aria-hidden="true" width="100%" height={h} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" fill="none">
          <path className="b-wire" d={`M0 ${mid} H100`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path className="b-flow" d={`M0 ${mid} H100`} stroke="#25D366" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="b-loop-hub">
          <span>
            <Logo name="whatsable" size={46} />
          </span>
          <span>
            <b>{d.hub.label}</b>
            <small>{d.hub.sub}</small>
          </span>
        </div>
        <svg aria-hidden="true" width="140" height={h} viewBox={`0 0 140 ${h}`} fill="none">
          {ys.map((y) => (
            <path key={y} className="b-wire" d={`M0 ${mid} C 70 ${mid}, 70 ${y}, 140 ${y}`} strokeWidth="2" />
          ))}
          {ys.map((y, i) => (
            <path key={`f${y}`} className="b-flow" d={`M0 ${mid} C 70 ${mid}, 70 ${y}, 140 ${y}`} stroke="#25D366" strokeWidth="2" style={{ animationDelay: `${-i * 0.3}s` }} />
          ))}
        </svg>
        <div className="b-loop-outs">
          {d.outs.map((o) => (
            <div key={o.label} className="b-out-row">
              <Icon name={o.icon} size={16} />
              {o.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Recipes (pick your first job) ---------- */

export function Recipes({ page, href }: { page: LandingPage; href: string }) {
  const r = page.recipes!;
  return (
    <section className="b-wrap b-sec" data-section="recipes">
      <Head label={r.label} title={r.title} lede={r.lede} />
      <div className="b-rise">
        <RecipePicker recipes={r} href={href} label={page.cta.label} path={page.path} />
      </div>
    </section>
  );
}

/* ---------- Demo (AI pages) ---------- */

export function Demo({ page, href }: { page: LandingPage; href: string }) {
  const d = page.demo!;
  return (
    <section className="b-wrap b-sec" data-section="demo" id="demo">
      <Head label={d.label} title={d.title} lede={d.lede} />
      <ChatDemo script={d.script} path={page.path} ctaHref={href} ctaLabel={page.cta.label} />
    </section>
  );
}

/* ---------- 24-hour window ---------- */

export function Window() {
  return (
    <section className="b-wrap b-sec" data-section="window">
      <Head label="How WhatsApp works" title="Two kinds of messages. We handle both." lede="WhatsApp has one rule. Here it is." />
      <div className="b-metal b-sheen b-rise b-win">
        <div className="b-win-col">
          <span className="b-mono">11:42 · they write</span>
          <b>The clock starts</b>
          <small>Any message from your customer opens a window.</small>
        </div>
        <div className="b-win-col b-win-col--free">
          <span className="b-mono">Next 24 hours</span>
          <b>Reply with anything</b>
          <small>Text, voice, photos, PDFs. Free-form.</small>
        </div>
        <div className="b-win-col">
          <span className="b-mono">Any time</span>
          <b>Write first with a template</b>
          <small>Approved by Meta, filled with your data.</small>
        </div>
      </div>
    </section>
  );
}

/* ---------- Use cases (industry pages) ---------- */

export function UseCases({ u }: { u: NonNullable<LandingPage["useCases"]> }) {
  return (
    <section className="b-wrap b-sec" data-section="use-cases">
      <Head label={u.label} title={u.title} />
      <div className={`b-ucs ${u.items.length === 1 ? "b-ucs--one" : ""}`}>
        {u.items.map((it) => (
          <a key={it.path} href={it.path} className="b-card b-uc b-rise">
            <span className="b-metal b-point-ic">
              <Icon name={it.icon} size={18} />
            </span>
            <span className="b-card-t">{it.title}</span>
            <span className="b-card-p">{it.text}</span>
            <span className="b-uc-go">
              See how it works <span aria-hidden="true">→</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 08b Integrations ---------- */

function OrbItem({ k, size }: { k: LogoKey | "calendar"; size: number }) {
  if (k === "calendar") return <Icon name="calendar" size={30} />;
  return <Logo name={k} size={size} />;
}

export function Integrations({ i }: { i: LandingPage["integrations"] }) {
  const all = [...i.outer, ...i.inner].map((k) => (k === "calendar" ? "your calendar" : LOGO_NAME[k]));
  return (
    <section className="b-int" data-section="integrations">
      <div className="b-wrap b-int-in">
        <div className="b-int-copy b-fade">
          <span className="b-label">Integrations</span>
          <h2 className="b-h2">{i.title}</h2>
          <p className="b-lede">{i.lede}</p>
          <ul className="b-int-checks">
            {i.checks.map((c) => (
              <li key={c}>
                <Check />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="b-int-vis b-fade">
          <div className="b-orbit" role="img" aria-label={`Works with ${all.join(", ")}`}>
            <span className="b-orbit-glow" />
            <div className="b-ring b-ring--out">
              {i.outer.map((k, n) => {
                const a = (360 / i.outer.length) * n;
                return (
                  <span key={k} className="b-orb" style={{ transform: `rotate(${a}deg) translateX(248px) rotate(${-a}deg)` }}>
                    <span className="b-orb-tile">
                      <OrbItem k={k} size={30} />
                    </span>
                  </span>
                );
              })}
            </div>
            <div className="b-ring b-ring--in">
              {i.inner.map((k, n) => {
                const a = 18 + (360 / i.inner.length) * n;
                return (
                  <span key={k} className="b-orb" style={{ transform: `rotate(${a}deg) translateX(160px) rotate(${-a}deg)` }}>
                    <span className="b-orb-tile">
                      <OrbItem k={k} size={28} />
                    </span>
                  </span>
                );
              })}
            </div>
            <span className="b-orbit-hub">
              <Logo name="whatsable" size={70} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 09 How it works · live sequence ---------- */

function Stage({ s }: { s: LandingPage["steps"]["stage"] }) {
  if (s.kind === "node")
    return (
      <div className="b-stage" aria-hidden="true">
        <div className="b-sc">
          <span className="b-mono">{s.panel}</span>
          <div className="b-search">
            <Icon name="filter" size={16} />
            <span className="b-type" style={{ ["--ch" as string]: `${s.query.length}ch`, width: `${s.query.length}ch`, animation: `b-type1 9s steps(${s.query.length}, end) infinite` }}>
              {s.query}
            </span>
            <span className="b-caret" />
          </div>
          <div className="b-res">
            <span>
              <Logo name="whatsable" size={24} />
            </span>
            <span>
              <b>{s.result}</b>
              <small>{s.resultSub}</small>
            </span>
            <em>✓ Verified</em>
          </div>
          <div className="b-res b-res--ghost">
            <span />
            <span style={{ gap: 6 }}>
              <i style={{ height: 8, width: "40%" }} />
              <i style={{ height: 6, width: "60%" }} />
            </span>
          </div>
        </div>
        <div className="b-sc">
          <span className="b-mono">{s.cred}</span>
          <div className="b-metal b-cred">
            <b>Connect WhatsAble</b>
            <small>API key</small>
            <div className="b-cred-in">
              <span className="b-type">{s.key}</span>
            </div>
            <span className="b-ok b-ok--2">✓ Connection tested successfully</span>
          </div>
        </div>
        <div className="b-sc">
          <div className="b-act-h">
            <span className="b-mono">{s.flow}</span>
            <span className="b-toggle">
              Active
              <span>
                <i />
              </span>
            </span>
          </div>
          <div className="b-mini-flow">
            <span className="b-metal b-mini-node">
              <Icon name="doc" size={20} />
            </span>
            <span className="b-mini-wire" />
            <span className="b-mini-node b-mini-node--wa">
              <Logo name="whatsable" size={32} />
            </span>
            <span className="b-mini-wire" />
            <span className="b-metal b-mini-node">
              <Icon name="clock" size={20} />
            </span>
          </div>
          <div className="bub-row bub-row--out b-msg3">
            <div className="bub b-out">
              {s.msg}
              <span className="bub-meta b-tick3">delivered ✓✓</span>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="b-stage" aria-hidden="true">
      <div className="b-sc b-sc--center">
        <span className="b-mono">Connect WhatsApp</span>
        <div className="b-qr" />
        <span className="b-ok b-ok--1">✓ {s.number} connected</span>
      </div>
      <div className="b-sc">
        <span className="b-mono">Your assistant</span>
        <div className="b-metal b-asst">
          <b>Ask every lead</b>
          {s.checks.map((c, i) => (
            <span key={c} className="b-tick" style={{ animationDelay: `${3.3 + i * 0.3}s` }}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="b-sc">
        <span className="b-mono">Live</span>
        <div className="bub-row b-msg3a">
          <div className="bub b-inc">{s.ask}</div>
        </div>
        <div className="bub-row bub-row--out b-msg3b">
          <div className="bub b-out">{s.answer}</div>
        </div>
        <span className="b-ok b-tick3" style={{ alignSelf: "center" }}>
          ✓ {s.done}
        </span>
      </div>
    </div>
  );
}

export function Steps({ s, demoHref }: { s: LandingPage["steps"]; demoHref: string }) {
  return (
    <section className="b-how" data-section="steps">
      <div className="b-wrap b-how-in">
        <div className="b-head b-fade">
          <h2 className="b-h2 b-h2--xl">{s.title}</h2>
          <p className="b-lede">{s.lede}</p>
        </div>
        <div className="b-metal b-sheen b-rise b-live-box">
          <div className="b-live-steps">
            {s.items.map((it, i) => (
              <div key={it.title} className="b-live-step">
                <span className="b-mono">0{i + 1}</span>
                <b>{it.title}</b>
                <small>{it.text}</small>
                <span className="b-live-bar">
                  <span />
                </span>
              </div>
            ))}
          </div>
          <Stage s={s.stage} />
        </div>
        {s.help.quote ? (
          <div className="b-founder b-rise">
            <span aria-hidden="true">AX</span>
            <span>
              <b>“{s.help.quote}”</b>
              <small>{s.help.by}</small>
            </span>
          </div>
        ) : (
          <p className="b-help b-fade">
            {s.help.text}{" "}
            <a href={demoHref} data-cta="setup-call">
              {s.help.link}
            </a>{" "}
            and we’ll connect it with you.
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------- 10 Results ---------- */

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Results({ r }: { r: LandingPage["results"] }) {
  return (
    <section className="b-wrap b-res-sec" data-section="results">
      {r.title && <Head title={r.title} lede={r.lede} />}
      <div className={`b-stats ${r.stats.length > 2 ? "b-stats--3" : ""}`}>
        {r.stats.map((s) => (
          <div key={s.label} className="b-card b-rise b-stat">
            <b className="b-chrome">{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className={`b-quotes ${r.quotes.length === 2 ? "b-quotes--2" : ""}`}>
        {r.quotes.map((q) => (
          <figure key={q.name} className="b-quote b-rise">
            <blockquote>“{q.quote}”</blockquote>
            <figcaption>
              <span>{initials(q.name)}</span>
              {q.name} · {q.role.replace(/^Customer, /, "")}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */

export function Pricing({ page, href }: { page: LandingPage; href: string }) {
  const inc = [
    "Unlimited messages from your own number",
    page.group === "ai" ? "AI assistant trained on your business" : "Make, Zapier, n8n, Pipedrive and monday.com",
    "Team inbox with iOS and Android apps",
    "Follow-ups that stop when they reply",
    `Free setup help, worth ${FACTS.setupValue}`,
    "Meta fees at cost, 0% markup",
  ];
  return (
    <section className="b-wrap b-sec" data-section="pricing">
      <Head label="Pricing" title="One plan. No surprises." lede="You pay per contact, not per message." />
      <div className="b-metal b-sheen b-rise b-price">
        <div className="b-price-main">
          <span className="b-label">Pro</span>
          <span className="b-price-n">
            <b className="b-chrome">{FACTS.proPrice}</b>
            <small>/ month</small>
          </span>
          <small>
            {FACTS.proContacts} contacts a month. Then {FACTS.overage}.
          </small>
          <a className="b-btn" href={href} data-cta="pricing" style={{ marginTop: 8 }}>
            {page.cta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
        <ul className="b-price-list">
          {inc.map((x) => (
            <li key={x}>
              <Check />
              {x}
            </li>
          ))}
        </ul>
      </div>
      <p className="b-price-more">
        Many numbers or clients? The Agency plan covers up to 100 numbers. <a href={LINKS.pricing}>See all plans</a>
      </p>
    </section>
  );
}

/* ---------- 11 Questions ---------- */

export function Faq({ items }: { items: LandingPage["faq"] }) {
  return (
    <section className="b-wrap b-faq" data-section="faq">
      <h2 className="b-h2">Questions</h2>
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary data-faq={f.q}>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}

/* ---------- 12 Final CTA ---------- */

export function FinalCta({ page, href }: { page: LandingPage; href: string }) {
  return (
    <section className="b-final" id="start" data-section="final">
      <div className="b-wrap b-final-in">
        <h2 className="b-final-h b-fade">{page.final.headline}</h2>
        <div className="b-fade" id="final-cta">
          <CtaBlock page={{ ...page, cta: { ...page.cta, secondary: page.cta.kind === "call" ? undefined : { label: "Book a setup call", href: LINKS.demo } } }} href={href} location="final" />
        </div>
      </div>
    </section>
  );
}
