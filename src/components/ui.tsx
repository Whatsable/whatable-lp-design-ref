import type { ChatMsg, IconKey, LogoKey } from "@/content/types";

/* ---------- Icon ---------- */

const ICONS: Record<IconKey, React.ReactNode> = {
  send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  reply: <path d="M9 14L4 9l5-5M20 20v-7a4 4 0 0 0-4-4H4" />,
  inbox: <path d="M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />,
  bolt: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
  clock: (<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>),
  calendar: (<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>),
  repeat: <path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />,
  users: (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /><circle cx="9" cy="7" r="4" /></>),
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />,
  shield: (<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>),
  phone: (<><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></>),
  check: <path d="M20 6L9 17l-5-5" />,
  link: (<><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>),
  database: (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>),
  play: <path d="M5 3l14 9-14 9V3z" />,
  mic: <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />,
  image: (<><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></>),
  doc: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8" />,
  globe: (<><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>),
  bell: <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />,
  tag: <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />,
  hand: <path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />,
  filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />,
  stack: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />,
  x: <path d="M18 6L6 18M6 6l12 12" />,
  home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />,
  car: (<><path d="M3 16v-4l2.2-5.2A2 2 0 0 1 7 5.5h10a2 2 0 0 1 1.8 1.3L21 12v4a1 1 0 0 1-1 1h-1M5 17H4a1 1 0 0 1-1-1M3 12h18M9 17h6" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>),
  heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />,
  chart: <path d="M18 20V10M12 20V4M6 20v-6" />,
  "user-plus": (<><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" /></>),
  card: (<><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20" /></>),
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  list: <path d="M4 6h16M7 12h10M10 18h4" />,
  "arrow-left": <path d="M20 12H5M11 6l-6 6 6 6" />,
};

export function Icon({ name, size = 18, className }: { name: IconKey; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ---------- Logo ---------- */

const LOGO_FILE: Record<LogoKey, string> = {
  whatsable: "whatsable.svg",
  pipedrive: "pipedrive.svg",
  monday: "monday.svg",
  n8n: "n8n.svg",
  make: "make.svg",
  zapier: "zapier.svg",
  attio: "attio.svg",
  chatgpt: "chatgpt.svg",
  claude: "claude.svg",
  facebook: "facebook.svg",
  webhooks: "webhooks.svg",
  lovable: "lovable.svg",
  cursor: "cursor.svg",
  meta: "meta.svg",
  gemini: "gemini.svg",
  grok: "grok.svg",
  copilot: "copilot.svg",
  mistral: "mistral.svg",
  perplexity: "perplexity.svg",
  whatsapp: "whatsapp.svg",
  gcal: "google-calendar.svg",
  gmail: "gmail.svg",
  gsheets: "google-sheets.svg",
  gdrive: "google-drive.svg",
  shopify: "shopify.svg",
  hubspot: "hubspot.svg",
  notion: "notion.svg",
  slack: "slack.svg",
  airtable: "airtable.svg",
};

export const LOGO_NAME: Record<LogoKey, string> = {
  whatsable: "WhatsAble",
  pipedrive: "Pipedrive",
  monday: "monday.com",
  n8n: "n8n",
  make: "Make",
  zapier: "Zapier",
  attio: "Attio",
  chatgpt: "ChatGPT",
  claude: "Claude",
  facebook: "Facebook lead ads",
  webhooks: "Webhooks",
  lovable: "Lovable",
  cursor: "Cursor",
  meta: "Meta",
  gemini: "Gemini",
  grok: "Grok",
  copilot: "Copilot",
  mistral: "Le Chat",
  perplexity: "Perplexity",
  whatsapp: "WhatsApp",
  gcal: "Google Calendar",
  gmail: "Gmail",
  gsheets: "Google Sheets",
  gdrive: "Google Drive",
  shopify: "Shopify",
  hubspot: "HubSpot",
  notion: "Notion",
  slack: "Slack",
  airtable: "Airtable",
};

/** Logos that are black glyphs and need inverting on dark surfaces */
const MONO = new Set<LogoKey>(["chatgpt", "cursor", "webhooks", "attio", "n8n", "grok", "notion"]);

export function Logo({ name, size = 24, className = "", alt }: { name: LogoKey; size?: number; className?: string; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/logos/${LOGO_FILE[name]}`}
      alt={alt ?? ""}
      width={size}
      height={size}
      className={`logo ${MONO.has(name) ? "logo--mono" : ""} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/* ---------- Chat bubble (Concept B) ---------- */

const WAVE = [8, 16, 22, 12, 18, 9, 20, 14, 8, 16, 11, 6];

export function Bubble({ m, size, className = "", style }: { m: ChatMsg; size?: "sm"; className?: string; style?: React.CSSProperties }) {
  if (m.from === "sys") {
    return (
      <span className={`bub-sys ${className}`} style={style}>
        {m.text}
      </span>
    );
  }
  const out = m.from === "us";
  if (m.kind === "typing") {
    return (
      <div className={`bub-row ${className}`} style={style}>
        <span className="b-inc bub-typing" aria-label="typing">
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  }
  const body = (
    <div className={`bub ${out ? "b-out" : "b-inc bub--in"} ${size === "sm" ? "bub--sm" : ""}`} dir={m.rtl ? "rtl" : undefined}>
      {m.kind === "image" && <span className="bub-media" aria-hidden="true" />}
      {m.kind === "map" && <span className="bub-map" aria-hidden="true" />}
      {m.kind === "doc" && (
        <span className="bub-doc">
          <span className="bub-doc-ic" aria-hidden="true" />
          <span>
            <b>{m.meta}</b>
            <small>1 page · 84 KB</small>
          </span>
        </span>
      )}
      {m.kind === "voice" && (
        <span className="bub-voice">
          <span className="bub-play" aria-hidden="true" />
          <span className="bub-wave" aria-hidden="true">
            {WAVE.map((h, i) => (
              <i key={i} style={{ height: h }} />
            ))}
          </span>
          <span className="bub-dur">{m.meta}</span>
        </span>
      )}
      {m.text && <span>{m.text}</span>}
      {m.kind === "slots" && m.options && (
        <span className="bub-slots">
          {m.options.map((o) => (
            <span key={o} className="bub-slot">
              {o}
            </span>
          ))}
        </span>
      )}
      {m.time && (
        <span className="bub-meta">
          {m.time}
          {out ? " ✓✓" : ""}
        </span>
      )}
    </div>
  );
  const tag = m.tag ?? (m.kind === "template" ? `Template · ${m.meta?.replace(/_/g, " ")}` : undefined);
  return (
    <div className={`bub-row ${out ? "bub-row--out" : ""} ${className}`} style={style}>
      {out && tag && <span className="b-tag">{tag}</span>}
      {!out && tag ? (
        <span className="bub-line">
          {body}
          <span className="b-tag bub-tag-in">{tag}</span>
        </span>
      ) : (
        body
      )}
      {m.by && <span className="bub-by">{m.by}</span>}
    </div>
  );
}

export function Check() {
  return (
    <span className="b-check" aria-hidden="true">
      <Icon name="check" size={12} />
    </span>
  );
}

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}

/** Centered section head: optional label, gradient h2, lede */
export function Head({ label, title, lede, xl, className = "" }: { label?: string; title: string; lede?: string; xl?: boolean; className?: string }) {
  return (
    <div className={`b-head b-fade ${className}`}>
      {label && <span className="b-label">{label}</span>}
      <h2 className={`b-h2 ${xl ? "b-h2--xl" : ""}`}>{title}</h2>
      {lede && <p className="b-lede">{lede}</p>}
    </div>
  );
}

/** A logo or a drawn icon, for rows that take either */
export function Mark({ logo, icon, size = 16 }: { logo?: LogoKey; icon?: IconKey; size?: number }) {
  if (logo) return <Logo name={logo} size={size + 2} />;
  return <Icon name={icon ?? "bolt"} size={size} />;
}
