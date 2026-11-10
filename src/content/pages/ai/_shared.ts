import type { ChatMsg, Faq, HeroCard, LandingPage, LogoKey, Tile } from "../../types";
import { CALL_NOTE, FAQ } from "../../shared";

/**
 * Shared parts of every AI page, following the canvas board
 * "Real estate · AI books viewings" (Concept B for owners, no jargon).
 * Industry pages fill in their words; use-case pages reuse their industry
 * and change the hero, the pains and the order of the bento.
 */

export const AI_CTA: LandingPage["cta"] = { label: "Book a free setup call", kind: "call", note: CALL_NOTE };

export const aiProof = (extra = "+ your calendar", logos: LogoKey[] = ["facebook", "pipedrive", "monday", "attio"]): LandingPage["proof"] => ({
  line: "Rated **Excellent, 4.8 out of 5** on Trustpilot · official WhatsApp Business API",
  logos,
  extra,
});

export const AI_INTEGRATIONS: LandingPage["integrations"] = {
  title: "Works with the tools you already use.",
  lede: "Your ads, your calendar, your CRM. We connect them in your setup call.",
  checks: ["Leads from Meta ads and portals", "Bookings in your calendar", "Every chat in your CRM"],
  outer: ["facebook", "pipedrive", "monday", "attio", "calendar", "n8n"],
  inner: ["make", "chatgpt", "zapier", "webhooks"],
};

/** Anonymised results from real WhatsAble AI customers (canvas wording) */
export const AI_RESULTS: LandingPage["results"] = {
  title: "Already selling on WhatsApp",
  lede: "AI assistants built on WhatsAble, in other high-ticket businesses.",
  stats: [
    { value: "27 min", label: "from first message to a booked, paid consultation. A legal advisory firm." },
    { value: "108,000", label: "messages handled by a car dealer’s AI sales assistant." },
    { value: "3%", label: "of chats needed a human. A wholesaler, over 5,400 AI replies." },
  ],
  quotes: [
    { quote: "30 minutes later I hopped on a call with the founder and he solved my problem within 3 minutes.", name: "Luka Scuric", role: "Germany" },
    { quote: "Great support. Made product work within 15 mins.", name: "Max Keur", role: "Netherlands" },
  ],
};

export const aiFaq = (leads = "leads", extra: Faq[] = []): Faq[] => [
  ...extra,
  { q: `Will my ${leads} know it’s AI?`, a: "It writes like a helpful colleague, in your tone. You decide how it introduces itself." },
  FAQ.ai,
  { q: "Can I keep my number and my WhatsApp app?", a: "Yes. You keep your number and keep using WhatsApp on your phone. Every chat also shows up in WhatsAble." },
  { q: "Does it work with my calendar and CRM?", a: "Yes. Bookings go into your calendar and every chat can land in Pipedrive, monday.com or Attio. We connect it in your setup call." },
  { q: "Is this allowed by WhatsApp?", a: "Yes. WhatsAble runs on the official WhatsApp Business API. We are a Meta Tech Provider, so your number is safe." },
  FAQ.price,
  FAQ.cancel,
];

export const aiSteps = (s: { lede: string; teach: string; live: string; checks: string[]; ask: string; answer: string; done: string }): LandingPage["steps"] => ({
  title: "Live after one call",
  lede: s.lede,
  items: [
    { title: "Connect your number", text: "Scan a QR code. Keep using WhatsApp on your phone." },
    { title: "Teach it your business", text: s.teach },
    { title: "Go live", text: s.live },
  ],
  stage: { kind: "assistant", number: "+34 612 ••• 207", checks: s.checks, ask: s.ask, answer: s.answer, done: s.done },
  help: { text: "", quote: "I’ll set up your assistant with you, live, in one call.", by: "Axel, founder" },
});

/** The words one industry uses. The bento is built from these. */
export type Vocab = {
  book: { label: string; title: string; text: string; offer: string; pick: string; week: { head: string; count: string; slots: { time: string; label: string; state?: "free" | "new" }[] } };
  speed: { title: string };
  qualify: { title: string; qa: [string, string][] };
  remind: { title: string; text: string; msg: string; reply: string };
  langs: { title: string; items: { text: string; rtl?: boolean }[] };
  follow: { title: string; steps: string[] };
  crm: { tool: LogoKey; items: { title: string; text: string; on?: boolean }[] };
  hand: { title: string; text: string; card: string; badge: string; summary: string; chip: string; msg: string; button: string };
};

export function aiTiles(v: Vocab, order: ("book" | "remind" | "follow")[] = ["book", "remind", "follow"]): Tile[] {
  const tiles: Record<string, Tile> = {
    book: {
      label: v.book.label,
      title: v.book.title,
      text: v.book.text,
      visual: {
        type: "chat",
        msgs: [
          { from: "us", text: v.book.offer },
          { from: "them", text: v.book.pick },
        ],
      },
      side: { type: "week", ...v.book.week },
    },
    remind: {
      label: "Reminders",
      title: v.remind.title,
      text: v.remind.text,
      visual: {
        type: "chat",
        msgs: [
          { from: "us", text: v.remind.msg },
          { from: "them", text: v.remind.reply },
        ],
      },
    },
    follow: {
      label: "Follow-ups",
      title: v.follow.title,
      text: "Nudges quiet leads. Stops the moment they reply.",
      visual: {
        type: "followup",
        steps: [
          { label: v.follow.steps[0], state: "sent" },
          { label: v.follow.steps[1], state: "next" },
          { label: v.follow.steps[2], state: "replied" },
        ],
      },
    },
  };
  const [first, ...rest] = order;
  if (first === "follow")
    tiles.follow.side = {
      type: "phone",
      msgs: [
        { from: "us", text: v.follow.steps[1].replace(/[“”]/g, "") },
        { from: "them", text: "Yes, still interested!" },
        { from: "us", text: v.book.offer },
        { from: "them", text: v.book.pick },
        { from: "sys", text: "replied · follow-ups stopped" },
      ],
    };
  if (first === "remind")
    tiles.remind.side = { type: "week", ...v.book.week };
  return [
    tiles[first],
    { label: "Speed", title: v.speed.title, visual: { type: "stat", value: "4 s", label: "to first reply" } },
    { label: "Qualifying", title: v.qualify.title, visual: { type: "qa", items: v.qualify.qa } },
    tiles[rest[0]],
    { label: "Languages", title: v.langs.title, visual: { type: "langs", items: v.langs.items } },
    tiles[rest[1]],
    {
      label: "Your CRM",
      title: "Every chat lands in your CRM.",
      text: "Each message and booking logged on the contact. No copy and paste.",
      visual: { type: "activity", tool: v.crm.tool, items: v.crm.items },
    },
    {
      label: "Handover",
      title: v.hand.title,
      text: v.hand.text,
      finale: true,
      visual: { type: "handover", title: v.hand.card, badge: v.hand.badge, text: v.hand.summary, chip: v.hand.chip, msg: v.hand.msg, button: v.hand.button },
    },
  ];
}

export const phone = (contact: string, day: string, msgs: ChatMsg[], cards: [HeroCard, HeroCard]): LandingPage["hero"]["visual"] => ({
  type: "phone",
  contact,
  day,
  msgs,
  cards,
});
