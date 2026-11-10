import { CLASSIC_KEYS } from "@/content/types";
import { CONNECTOR_KEYS } from "@/content/pages/your-ai";
import { CONNECTOR_PAGES, PAGES } from "@/content/registry";
import { EXAMPLES } from "@/sections/registry";
import { Logo } from "@/components/ui";
import "./library.css";

export const metadata = { title: "Design system · Whatsable landing pages" };

const LOOKS = [
  {
    k: "a",
    name: "Product-true",
    line: "Calm and literal. The product UI does the talking.",
    wrap: "lp lpa",
    theme: "light",
    family: "Classic pages",
    try: "/a/automation/make",
  },
  {
    k: "b",
    name: "Resend-confident",
    line: "Dark metal and glow. Bento that lights up, timelines that fill.",
    wrap: "lp",
    theme: "dark",
    family: "Classic pages",
    try: "/automation/n8n",
  },
  {
    k: "c",
    name: "Pocket",
    line: "Bold, huge statements. The old way flies in card by card.",
    wrap: "lp lpc",
    theme: "light",
    family: "Classic pages",
    try: "/crm/monday",
  },
  {
    k: "d",
    name: "Lifestyle",
    line: "Real people, warm oat and coral, chats floating over photos.",
    wrap: "lp lpc lpy lpy--d",
    theme: "light",
    family: "Connector pages",
    try: "/your-ai",
  },
] as const;

const SWATCHES = ["page", "card", "fill", "ink", "muted", "accent", "label", "highlight", "line"];

/** The design system, live: every look's tokens, type and section list, rendered by the real CSS. */
export default function Library() {
  return (
    <div className="lib">
      <header className="lib-hd">
        <span className="lib-brand">
          <Logo name="whatsable" size={26} />
          <b className="wa-word">Whatsable</b>
        </span>
        <a href="/">All pages →</a>
      </header>

      <section className="lib-intro">
        <span className="lib-eyebrow">Landing page design system</span>
        <h1>Four looks, one way of building.</h1>
        <p>
          Every page is a list of sections. Every look knows how to draw them. New sections are built once from the shared tokens below and work in all four looks. Open a look to see each of its sections with its key and file.
        </p>
      </section>

      <section className="lib-looks">
        {LOOKS.map((l) => (
          <article key={l.k} className={`lib-look ${l.wrap}`} data-theme={l.theme}>
            <div className="lib-look-top">
              <span className="lib-look-k">{l.k.toUpperCase()}</span>
              <span>
                <b>{l.name}</b>
                <small>{l.family}</small>
              </span>
            </div>
            <p className="lib-look-spec">Every message answered.</p>
            <p className="lib-look-line">{l.line}</p>
            <div className="lib-sw">
              {SWATCHES.map((s) => (
                <span key={s} title={`--s-${s}`}>
                  <i style={{ background: `var(--s-${s})` }} />
                  {s}
                </span>
              ))}
            </div>
            <div className="lib-look-links">
              <a href={`/library/${l.k}/`}>All sections →</a>
              <a href={l.try}>A real page</a>
            </div>
          </article>
        ))}
      </section>

      <section className="lib-cols">
        <div>
          <h2>Classic pages</h2>
          <p>
            Looks A, B, C. {PAGES.length} pages: CRM, automation and AI. Content model <code>LandingPage</code> in <code>src/content/types.ts</code>.
          </p>
          <ul className="lib-keys">
            {CLASSIC_KEYS.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Connector pages</h2>
          <p>
            Looks A, B, C, D (home: D). {CONNECTOR_PAGES.length} page{CONNECTOR_PAGES.length > 1 ? "s" : ""}. Content model <code>ConnectorPage</code> in <code>src/content/pages/your-ai.ts</code>.
          </p>
          <ul className="lib-keys">
            {CONNECTOR_KEYS.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Custom sections</h2>
          <p>
            Built from the kit in <code>src/sections</code>. They work on any page, in any look.
          </p>
          <ul className="lib-custom">
            {EXAMPLES.map((e) => (
              <li key={e.section.type}>
                <b>{e.section.type}</b>
                <small>{e.note}</small>
                <code>{e.file}</code>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lib-how">
        <h2>Change a page</h2>
        <pre>{`// src/content/pages/crm/pipedrive.ts
sections: [
  "hero",
  "proof",
  { type: "statement", text: "…", highlight: "…" },
  "bento",
  "pricing",
  "faq",
  "final",
],`}</pre>
        <p>Leave sections out to use the look's default order. Keys a look doesn't have are skipped in the compare views.</p>
      </section>
    </div>
  );
}
