/**
 * The content model for every landing page.
 *
 * One page = one file under src/content/pages/, at the same path as its URL:
 *   src/content/pages/crm/pipedrive.ts        -> lp.whatsable.app/crm/pipedrive
 *   src/content/pages/ai/real-estate/viewings  -> lp.whatsable.app/ai/real-estate/viewings
 *
 * Pages only hold words and picks. Layout, motion and visuals live in components,
 * and they all follow Concept B ("Resend-confident") from the design canvas.
 */

import type { CustomSection } from "@/sections/registry";

export type Theme = "light" | "dark";

/**
 * Section keys for classic pages. One name per content block, shared by the
 * looks: "bento" is the bento in B, the feature grid in A and the scroll
 * story in C. See /library for what each key draws in each look.
 */
export const CLASSIC_KEYS = [
  "hero",
  "proof",
  "problem",
  "overview",
  "demo",
  "use-cases",
  "bento",
  "mid-cta",
  "deep",
  "recipes",
  "window",
  "integrations",
  "people",
  "steps",
  "results",
  "pricing",
  "faq",
  "final",
] as const;
export type ClassicKey = (typeof CLASSIC_KEYS)[number];

/**
 * The three design concepts from the canvas.
 * a = "Product-true" (calm, product UI, light)
 * b = "Resend-confident" (dark/light metal, the default)
 * c = "Pocket" (bold green, big statements, scroll story)
 */
export type Concept = "a" | "b" | "c";

/** The three folders. Each answers "why did this person click the ad?" */
export type Group = "crm" | "automation" | "ai";

export type LogoKey =
  | "whatsable"
  | "pipedrive"
  | "monday"
  | "n8n"
  | "make"
  | "zapier"
  | "attio"
  | "chatgpt"
  | "claude"
  | "facebook"
  | "webhooks"
  | "lovable"
  | "cursor"
  | "meta"
  | "gemini"
  | "grok"
  | "copilot"
  | "mistral"
  | "perplexity"
  | "whatsapp"
  | "gcal"
  | "gmail"
  | "gsheets"
  | "gdrive"
  | "shopify"
  | "hubspot"
  | "notion"
  | "slack"
  | "airtable";

/** Icons drawn inline (no emoji). */
export type IconKey =
  | "send"
  | "reply"
  | "inbox"
  | "bolt"
  | "clock"
  | "calendar"
  | "repeat"
  | "users"
  | "user-plus"
  | "card"
  | "spark"
  | "shield"
  | "phone"
  | "check"
  | "link"
  | "database"
  | "play"
  | "mic"
  | "image"
  | "doc"
  | "globe"
  | "bell"
  | "tag"
  | "hand"
  | "filter"
  | "stack"
  | "x"
  | "home"
  | "car"
  | "heart"
  | "chart"
  | "chat"
  | "list"
  | "arrow-left";

/* ---------- Chat ---------- */

export type ChatMsg = {
  /** them = the customer, us = the business (AI or human), sys = small centered note */
  from: "them" | "us" | "sys";
  text?: string;
  time?: string;
  /** Optional rich bubble */
  kind?: "voice" | "image" | "doc" | "map" | "slots" | "template" | "typing";
  /** voice: duration · doc: file name · template: template name */
  meta?: string;
  /** slots: the options shown as buttons */
  options?: string[];
  /** Small mono tag next to the bubble, e.g. "Reply · free text" or "→ webhook" */
  tag?: string;
  /** Who wrote it, e.g. "AI" or "Marta" */
  by?: string;
  rtl?: boolean;
};

/** Scripted demo. The visitor taps a question, the assistant answers. */
export type ChatDemo = {
  title: string;
  subtitle: string;
  opening: ChatMsg[];
  turns: { ask: string; answer: ChatMsg[] }[];
  outro: string;
};

/* ---------- Hero scene ---------- */

/** One row in a metal panel: a trigger, a deal fact, a board item */
export type Row = { label: string; logo?: LogoKey; icon?: IconKey; meta?: string; tone?: "done" | "work" | "stuck" | "new" | "on" };

/**
 * The hero scene under the headline.
 * flow  = panel of triggers -> WhatsAble -> chat (automation, CRM)
 * phone = metal phone in the middle, two floating cards (AI pages)
 */
export type HeroVisual =
  | {
      type: "flow";
      panel: { title: string; logo?: LogoKey; rows: Row[]; kind?: "triggers" | "deal" | "board" };
      foot?: { title: string; sub: string };
      hub?: string;
      contact: string;
      msgs: ChatMsg[];
    }
  | { type: "phone"; contact: string; day?: string; msgs: ChatMsg[]; cards: [HeroCard, HeroCard] };

export type HeroCard =
  | { type: "lead"; tag: string; title: string; sub: string; badge: string; photo?: "house" | "car" | "clinic" | "studio" }
  | { type: "booked"; tag: string; dow: string; day: string; title: string; where: string; lines: string[] };

/* ---------- Product panel (section 05) ---------- */

export type Panel =
  /** Code tabs + execute log (automation pages) */
  | { type: "code"; tabs: { label: string; logo?: LogoKey }[]; lines: string[]; action: string; log: string[] }
  /** A rule builder + log (CRM pages) */
  | { type: "rule"; tabs: { label: string; logo?: LogoKey }[]; title: string; rows: { k: string; v: string }[]; action: string; log: string[] }
  /** Conversation + AI lead summary (AI pages) */
  | { type: "lead"; tag: string; msgs: ChatMsg[]; name: string; sub: string; badge: string; fields: [string, string][] };

/* ---------- Bento ---------- */

export type TileVisual =
  | { type: "chat"; msgs: ChatMsg[] }
  | { type: "rows"; head?: string; items: { label: string; meta?: string }[] }
  | { type: "phone"; msgs: ChatMsg[] }
  | { type: "week"; head: string; count: string; slots: { time: string; label: string; state?: "free" | "new" }[] }
  | { type: "receive"; msg: string; event: string; chips: string[] }
  | { type: "followup"; steps: { label: string; state: "sent" | "skipped" | "replied" | "next" }[] }
  | { type: "clock"; time: string; text: string }
  | { type: "contact"; name: string; number: string; tags: { label: string; tone?: "on" | "dash" }[] }
  | { type: "inbox"; items: { name: string; text: string; tag: string; on?: boolean }[] }
  | { type: "stat"; value: string; label: string }
  | { type: "qa"; items: [string, string][] }
  | { type: "langs"; items: { text: string; rtl?: boolean }[] }
  | { type: "activity"; tool: LogoKey; items: { title: string; text: string; on?: boolean }[] }
  | { type: "chips"; items: string[] }
  | { type: "templates"; items: { name: string; vars: string }[] }
  | { type: "numbers"; items: { name: string; number: string }[] }
  | { type: "voice"; duration: string; transcript: string }
  | { type: "batch"; msgs: string[]; wait: string }
  | { type: "status"; from: string; to: string; template: string }
  | { type: "prompt"; app: LogoKey; prompt: string; result: string }
  | { type: "form"; source: string; fields: [string, string][]; sent: string }
  | { type: "knowledge"; sources: string[]; answer: string }
  /** Finale: orb + messages popping in */
  | { type: "orb"; msgs: ChatMsg[]; chips: { label: string; on?: boolean }[] }
  /** Finale: handover card + orb */
  | { type: "handover"; title: string; badge: string; text: string; chip: string; msg: string; button?: string };

export type Tile = {
  label: string;
  title: string;
  text?: string;
  /** Bottom of the tile */
  visual?: TileVisual;
  /** First tile only: the big panel on the right (phone, week) */
  side?: TileVisual;
  /** The closing tile gets the big entrance */
  finale?: boolean;
};

/* ---------- Sections ---------- */

export type Faq = { q: string; a: string };

export type Testimonial = { quote: string; name: string; role: string };

export type LandingPage = {
  /** URL path, also the file path under src/content/pages */
  path: string;
  group: Group;
  theme: Theme;
  /** Which canvas concept renders this page. Every page also exists at /a, /b and /c for comparing. */
  concept?: Concept;
  /** Short name used in the hub and in cross links */
  name: string;
  /** One line for the hub card */
  blurb: string;
  /** Logo shown next to WhatsAble in the header lockup */
  partner?: LogoKey;
  /** Text in the header lockup when there is no partner logo, e.g. "for real estate" */
  lockup?: string;
  meta: { title: string; description: string };

  /** One action, one name. The label is the same everywhere on the page. */
  cta: {
    label: string;
    /** trial = signup · call = book the setup call · bot = website field, then signup */
    kind: "trial" | "call" | "bot";
    /** Risk reversal under every CTA, one line */
    note: string;
    /** Quiet text link next to the hero and final buttons */
    secondary?: { label: string; href: string };
  };

  hero: {
    /** Green tag in the pill above the headline, e.g. "Verified" */
    badge: string;
    eyebrow: string;
    eyebrowHref?: string;
    headline: string;
    sub: string;
    /**
     * Message match: ad variants keyed by ?v= (or utm_content).
     * The default headline is in the HTML; a variant swaps in before paint.
     */
    variants?: Record<string, { headline: string; sub?: string }>;
    /** Capability pills under the CTA */
    marquee?: string[];
    visual: HeroVisual;
  };

  /** The proof line above the logo row */
  proof: { line: string; logos: LogoKey[]; extra?: string };

  /**
   * "What you skip" (strike) or "Sound familiar?" (cards).
   * mono = the failure moment, e.g. "401 · flow failed at 02:13"
   */
  problem?: {
    label: string;
    style: "strike" | "cards";
    items: { title: string; mono: string }[];
    close: string;
  };

  /** Product overview: three short points and a product shot */
  overview?: {
    title: string;
    lede: string;
    items: { icon: IconKey; title: string; text: string }[];
    panel?: Panel;
    id?: string;
  };

  bento: {
    title: string;
    lede?: string;
    tiles: Tile[];
  };

  midCta: { title: string; sub: string };

  /** CRO: "pick your first job" recipes */
  recipes?: {
    label: string;
    title: string;
    lede?: string;
    items: { title: string; when: string; then: string[]; icon: IconKey }[];
  };

  /** Interactive phone demo (AI pages) */
  demo?: { label: string; title: string; lede: string; script: ChatDemo };

  /** Signature deep-dive */
  deep?:
    | {
        kind: "loop";
        label: string;
        title: string;
        lede: string;
        from: { who: string; text: string; event?: boolean };
        hub: { label: string; sub: string };
        outs: { icon: IconKey; label: string }[];
      }
    | {
        kind: "timeline";
        label: string;
        title: string;
        lede: string;
        steps: { time: string; title: string; text: string; on?: boolean }[];
      };

  /** Industry pages list their use-case pages */
  useCases?: { label: string; title: string; items: { path: string; title: string; text: string; icon: IconKey }[] };

  integrations: { title: string; lede: string; checks: string[]; outer: (LogoKey | "calendar")[]; inner: (LogoKey | "calendar")[] };

  steps: {
    title: string;
    lede: string;
    items: { title: string; text: string }[];
    /** The three animated scenes on the right */
    stage:
      | { kind: "node"; panel: string; query: string; result: string; resultSub: string; cred: string; key: string; flow: string; msg: string }
      | { kind: "assistant"; number: string; checks: string[]; ask: string; answer: string; done: string };
    /** Done-with-you line */
    help: { text: string; link?: string; quote?: string; by?: string };
  };

  /** The 24-hour rule, drawn as one simple timeline */
  window?: boolean;

  results: {
    title?: string;
    lede?: string;
    stats: { value: string; label: string }[];
    quotes: Testimonial[];
  };

  pricing?: boolean;

  faq: Faq[];

  final: { headline: string };

  /** Cross links in the footer ("WhatsAble also works with …") */
  related: string[];

  /**
   * Optional: which sections this page shows, in which order. Leave it out
   * for the look's default order. Strings are built-in sections (ClassicKey),
   * objects are custom sections from src/sections/registry.tsx.
   */
  sections?: (ClassicKey | CustomSection)[];
};
