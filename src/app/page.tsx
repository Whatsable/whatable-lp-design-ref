import { CONNECTOR_PAGES, GROUPS, PAGES } from "@/content/registry";
import { Logo } from "@/components/ui";

export const metadata = { title: "Hey Axel · WhatsAble landing pages" };

/** A drawn waving hand (no emoji) */
function Hand({ className = "" }: { className?: string }) {
  return (
    <svg className={`hw-hand ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="#FFC83D" stroke="#B7791F" strokeWidth="1.6" strokeLinejoin="round">
        <rect x="21" y="10" width="7" height="26" rx="3.5" />
        <rect x="28.5" y="6" width="7" height="30" rx="3.5" />
        <rect x="36" y="9" width="7" height="27" rx="3.5" />
        <rect x="43.5" y="15" width="6.5" height="22" rx="3.25" />
        <path d="M14 33c-2.6-3.4-1-7 2.3-6.6 2 .3 3.4 2.4 4.7 4.5V30h29v12c0 9-7 15-15.5 15-6 0-10-3-13.5-8.2z" />
      </g>
      <g stroke="#25D366" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M8 14c-2.2 2.6-3.2 5.6-3 9" />
        <path d="M13 9c-1.6 1.3-2.8 2.9-3.6 4.8" />
        <path d="M56 46c2.2-2.6 3.2-5.6 3-9" />
      </g>
    </svg>
  );
}

const HELLOS = [
  { text: "Hola Axel!", cls: "hw-b1", out: false },
  { text: "Hallo Axel!", cls: "hw-b2", out: true },
  { text: "Is the founder still available?", cls: "hw-b3", out: false },
  { text: "Salut Axel!", cls: "hw-b4", out: true },
  { text: "Answered in 4 seconds. Unlike your inbox.", cls: "hw-b5", out: false },
  { text: "Olá Axel!", cls: "hw-b6", out: true },
];

const CONCEPTS = [
  { k: "a", name: "Product-true", d: "Calm and literal. The product UI does the talking: a setup widget, a plain feature grid, with and without.", try: "/automation/make" },
  { k: "b", name: "Resend-confident", d: "Dark metal and glow. A bento that lights up tile by tile, a timeline that fills as you scroll.", try: "/automation/n8n" },
  { k: "c", name: "Pocket", d: "Bold green, huge statements. The old way flies in card by card, then one feature at a time.", try: "/crm/monday" },
  { k: "d", name: "Lifestyle", d: "Real people and warm colours. Owners at work, chats floating over photos, a feed of faces. New, on /your-ai for now.", try: "/your-ai" },
];

const HOW: { n: string; t: string; d: React.ReactNode }[] = [
  { n: "01", t: "Pick a folder", d: <>Three reasons people click an ad. <code>/crm</code> for CRM users, <code>/automation</code> for builders, <code>/ai</code> for business owners.</> },
  { n: "02", t: "Compare the concepts", d: <>Every page has a home concept. Put <code>/a</code>, <code>/b</code> or <code>/c</code> in front of any path to see it in another one.</> },
  { n: "03", t: "Flip the lights", d: <>Add <code>?theme=light</code> or <code>?theme=dark</code> to any page. Same page, other palette.</> },
  { n: "04", t: "Match the ad", d: <>Add <code>?v=</code> to swap the headline for one ad. Try it on <a href="/ai/real-estate?v=speed"><code>/ai/real-estate?v=speed</code></a>.</> },
];

/** The hub: a hello for Axel, then every page in the system, grouped by folder. Internal, not advertised. */
export default function Hub() {
  return (
    <div className="lp" data-theme="dark">
      <header className="b-hdr">
        <div className="b-wrap b-hdr-in">
          <span className="b-lockup">
            <Logo name="whatsable" size={28} />
            <b>WhatsAble</b>
            <span className="b-lockup-sep" aria-hidden="true" />
            <span className="b-lockup-for">Landing pages</span>
          </span>
          <a className="b-tag" href="/library/">
            Design system →
          </a>
        </div>
      </header>

      <section className="hw">
        <div className="hw-confetti" aria-hidden="true">
          {Array.from({ length: 22 }).map((_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * -1.3}s`, animationDuration: `${7 + (i % 5)}s` }} />
          ))}
        </div>

        <div className="b-wrap hw-in">
          <span className="b-eyebrow b-in">
            <span>
              <i />
              Presented by Christian
            </span>
            For Axel, with love and too much CSS
          </span>

          <div className="hw-stage b-in" style={{ animationDelay: ".15s" }}>
            <div className="hw-photo">
              <span className="hw-ring" aria-hidden="true" />
              <span className="hw-face" role="img" aria-label="Axel" />
              <span className="hw-tag">Founder · WhatsAble</span>
            </div>
            <Hand className="hw-hand--l" />
            <Hand className="hw-hand--r" />
            {HELLOS.map((h) => (
              <span key={h.text} className={`bub ${h.out ? "b-out" : "b-inc"} hw-bub ${h.cls}`} aria-hidden="true">
                {h.text}
              </span>
            ))}
            <span className="hw-typing b-inc" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>

          <h1 className="b-h1 b-in hw-h1" style={{ animationDelay: ".3s" }}>
            Hey Axel.
            <br />
            Your pages are live.
          </h1>
          <p className="b-lede hw-sub b-in" style={{ animationDelay: ".4s" }}>
            Really live, just not public yet. {PAGES.length + CONNECTOR_PAGES.length} landing pages, one system, a page for every ad. Here is how to find your way around.
          </p>
        </div>

        <div className="b-wrap hw-how">
          {HOW.map((h) => (
            <div key={h.n} className="b-card hw-step b-rise">
              <span className="b-mono">{h.n}</span>
              <b>{h.t}</b>
              <small>{h.d}</small>
            </div>
          ))}
        </div>

        <div className="b-wrap hw-concepts">
          {CONCEPTS.map((c) => (
            <a key={c.k} href={c.try} className={`hw-concept hw-concept--${c.k} b-rise`}>
              <span className="hw-concept-k">{c.k.toUpperCase()}</span>
              <b>{c.name}</b>
              <small>{c.d}</small>
              <code>See it on {c.try} →</code>
            </a>
          ))}
        </div>

        <div className="b-wrap hw-sign b-fade">
          <span className="hw-cs" aria-hidden="true">
            CS
          </span>
          <span>
            <b>“Scroll down, click around, break things. Then tell me what to change.”</b>
            <small>Christian · your landing page person</small>
          </span>
        </div>
      </section>

      <main className="b-wrap hubp">
        <section className="hubp-group" id="your-ai">
          <div className="hubp-gh">
            <span className="b-label">/your-ai</span>
            <b>Your AI</b>
            <small>WhatsApp inside ChatGPT, Claude, Gemini and Grok. Free to start. New.</small>
          </div>
          <div className="hubp-grid">
            {CONNECTOR_PAGES.map((p) => (
              <div key={p.path} className="b-card hubp-card">
                <a className="hubp-main" href={p.path}>
                  <span className="hubp-top">
                    <span className="hubp-ais">
                      {p.hero.ais.map((ai) => (
                        <Logo key={ai} name={ai} size={22} />
                      ))}
                    </span>
                    <span className="b-ghost">Concept D</span>
                  </span>
                  <b>{p.name}</b>
                  <small>{p.blurb}</small>
                  <code>{p.path}</code>
                </a>
                <span className="hubp-cmp">
                  Compare
                  {(["a", "b", "c", "d"] as const).map((k) => (
                    <a key={k} href={`/${k}${p.path}`} className={k === "d" ? "is-home" : ""}>
                      {k.toUpperCase()}
                    </a>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </section>
        {GROUPS.map((g) => {
          const pages = PAGES.filter((p) => p.group === g.id);
          if (!pages.length) return null;
          return (
            <section key={g.id} className="hubp-group" id={g.id}>
              <div className="hubp-gh">
                <span className="b-label">/{g.id}</span>
                <b>{g.title}</b>
                <small>{g.text}</small>
              </div>
              <div className="hubp-grid">
                {pages.map((p) => {
                  const depth = p.path.split("/").filter(Boolean).length;
                  return (
                    <div key={p.path} className={`b-card hubp-card ${depth > 2 ? "hubp-card--sub" : ""}`}>
                      <a className="hubp-main" href={p.path}>
                        <span className="hubp-top">
                          <Logo name={p.partner ?? "whatsable"} size={26} />
                          <span className="b-ghost">Concept {(p.concept ?? "b").toUpperCase()}</span>
                        </span>
                        <b>{p.name}</b>
                        <small>{p.blurb}</small>
                        <code>{p.path}</code>
                      </a>
                      <span className="hubp-cmp">
                        Compare
                        {(["a", "b", "c"] as const).map((k) => (
                          <a key={k} href={`/${k}${p.path}`} className={(p.concept ?? "b") === k ? "is-home" : ""}>
                            {k.toUpperCase()}
                          </a>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
