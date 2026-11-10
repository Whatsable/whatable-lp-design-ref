import type { LandingPage } from "../../types";
import { FAQ, LINKS, TRIAL_NOTE } from "../../shared";

/** Concept B, applied to Zapier. Same anatomy and wording as the n8n page. */
export const page: LandingPage = {
  path: "/automation/zapier",
  group: "automation",
  theme: "light",
  concept: "c",
  name: "Zapier",
  blurb: "WhatsApp as a Zapier action and trigger. Any app in, WhatsApp out.",
  partner: "zapier",
  meta: {
    title: "WhatsApp for Zapier | WhatsAble",
    description: "WhatsAble connects your Zaps to WhatsApp. Send, follow up and receive on the official Meta API. No code, no Meta setup.",
  },
  cta: { label: "Get started", kind: "trial", note: TRIAL_NOTE, secondary: { label: "Documentation", href: "#docs" } },

  hero: {
    badge: "App",
    eyebrow: "The WhatsAble app on Zapier",
    headline: "WhatsApp for Zapier",
    sub: "WhatsAble connects your Zaps to WhatsApp.\nSend, follow up and receive on the official Meta API.",
    variants: {
      leads: { headline: "Facebook leads, on WhatsApp in seconds.", sub: "A Zap sends the first message. A follow-up chases the quiet ones." },
      nocode: { headline: "WhatsApp automation. No code.", sub: "If you can build a Zap, you can send WhatsApp." },
    },
    marquee: ["Send templates", "Reply in the chat", "Receive every message", "Images, PDFs, voice notes", "Schedule", "Follow-ups", "Contacts and labels", "AI agent", "Team inbox", "Your own number"],
    visual: {
      type: "flow",
      panel: {
        title: "Your Zaps",
        logo: "zapier",
        rows: [
          { label: "Facebook lead", logo: "facebook" },
          { label: "New form entry", icon: "doc" },
          { label: "New sheet row", icon: "database" },
          { label: "Event booked", icon: "calendar" },
        ],
      },
      foot: { title: "Reply received", sub: "→ runs a Zap" },
      contact: "Lena Park",
      msgs: [
        { from: "us", tag: "Template · new lead", text: "Hi Lena, thanks for your request! When is a good time for a quick call?", time: "10:03" },
        { from: "them", tag: "→ Zap", text: "Tomorrow after 3 works" },
        { from: "us", tag: "Reply · free text", text: "Perfect, Marta will call you at 15:00." },
        { from: "them", kind: "typing" },
      ],
    },
  },

  proof: {
    line: "Trusted by 1,000+ businesses · rated **Excellent, 4.8 out of 5** on Trustpilot",
    logos: ["zapier", "make", "n8n", "pipedrive", "claude"],
  },

  problem: {
    label: "What you skip",
    style: "strike",
    items: [
      { title: "Meta app review", mono: "day 14 · still pending" },
      { title: "Expiring tokens", mono: "401 · flow failed at 02:13" },
      { title: "Banned numbers", mono: "unofficial tool · number restricted" },
    ],
    close: "WhatsAble runs the official Meta API for you. None of this is your problem.",
  },

  overview: {
    id: "docs",
    title: "Integrate this morning",
    lede: "One app, one API key. Everything WhatsApp can do, inside your Zap.",
    items: [
      { icon: "send", title: "Send", text: "Templates the second something happens." },
      { icon: "reply", title: "Reply", text: "Free text, right in the chat." },
      { icon: "users", title: "Receive", text: "Every message runs a Zap." },
    ],
    panel: {
      type: "code",
      tabs: [{ label: "Zapier action", logo: "zapier" }, { label: "Webhooks" }, { label: "Make" }, { label: "n8n" }],
      lines: [
        "// Action · WhatsAble · Send template",
        "{",
        '  "app": "WhatsAble",',
        '  "to": "{{Facebook: Phone}}",',
        '  "template": "new_lead",',
        '  "variables": ["Lena", "Thursday 15:00"],',
        '  "followUp": { "after": "48h", "cancelOnReply": true }',
        "}",
      ],
      action: "Test step",
      log: ["200 · message.sent · wamid.HBgM…7f3a", "200 · message.delivered · 0.8s", "200 · message.read · 12s", "200 · followUp.scheduled · 48h"],
    },
  },

  bento: {
    title: "Everything WhatsApp does.\nOne app.",
    lede: "Send, reply, receive. Then automate everything around it.",
    tiles: [
      {
        label: "Send · templates",
        title: "Send automated messages.",
        text: "Out the second something happens. Text, images, PDFs, voice notes.",
        visual: {
          type: "rows",
          head: "When this happens → send",
          items: [
            { label: "New lead", meta: "lead_welcome" },
            { label: "Payment received", meta: "receipt" },
            { label: "Booking made", meta: "booking_confirmed" },
          ],
        },
        side: {
          type: "phone",
          msgs: [
            { from: "us", kind: "image", text: "Hi Lena, your viewing is booked for Thursday 15:00." },
            { from: "us", kind: "doc", meta: "receipt_0042.pdf" },
            { from: "us", kind: "voice", meta: "0:14" },
            { from: "them", text: "Thanks! Got everything." },
            { from: "them", kind: "map", text: "Showroom · Calle 5" },
          ],
        },
      },
      {
        label: "Reply · free text",
        title: "Reply in the chat.",
        text: "Send anything within 24 h of their message.",
        visual: {
          type: "chat",
          msgs: [
            { from: "them", text: "Is Friday still free?" },
            { from: "us", text: "Yes! 10:00 or 14:00?" },
          ],
        },
      },
      {
        label: "Receive · trigger",
        title: "Every message runs a Zap.",
        visual: { type: "receive", msg: "Can I pay by card?", event: "new message", chips: ["Reply", "Filter", "Google Sheets", "Ask AI"] },
      },
      {
        label: "Follow-ups",
        title: "Nudge quiet leads. Stop when they reply.",
        visual: {
          type: "followup",
          steps: [
            { label: "sent · Mon 09:00", state: "sent" },
            { label: "+48h follow-up", state: "skipped" },
            { label: "replied · Mon 11:42", state: "replied" },
          ],
        },
      },
      {
        label: "Schedule",
        title: "Send at the right moment.",
        visual: { type: "clock", time: "Thu 09:00", text: "Reminder, 2 h before the viewing" },
      },
      {
        label: "Contacts",
        title: "Contacts that update themselves.",
        visual: {
          type: "contact",
          name: "Lena Park",
          number: "+49 151 ••• 2207",
          tags: [{ label: "Hot lead" }, { label: "Viewing booked", tone: "on" }, { label: "+ set by Zapier", tone: "dash" }],
        },
      },
      {
        label: "Team inbox",
        title: "Your team takes over when it matters.",
        text: "Labels, assignment, full history. Web, desktop and mobile.",
        visual: {
          type: "inbox",
          items: [
            { name: "Lena Park", text: "Can I bring my partner?", tag: "AI → Marta", on: true },
            { name: "Jonas K.", text: "Is Friday still free?", tag: "AI agent" },
            { name: "Aisha M.", text: "Thanks, received!", tag: "Closed" },
            { name: "Tom R.", text: "Price for 3 units?", tag: "Sales" },
          ],
        },
      },
      {
        label: "AI agent",
        title: "An AI agent that never lets a lead go cold.",
        text: "Answers in their language. Follows up. Hands over to your team.",
        finale: true,
        visual: {
          type: "orb",
          msgs: [
            { from: "them", text: "¿Tienen disponibilidad el sábado?" },
            { from: "us", text: "¡Sí! Sábado a las 11:00 o 13:00." },
            { from: "them", text: "هل السيارة متاحة للتجربة؟", rtl: true },
            { from: "us", text: "نعم، متاحة اليوم.", rtl: true },
          ],
          chips: [{ label: "Follow-up sent · 24 h" }, { label: "Handed to Marta", on: true }],
        },
      },
    ],
  },

  midCta: {
    title: "Ship your first WhatsApp Zap today.",
    sub: "No Meta developer account · free setup call · rated Excellent on Trustpilot",
  },

  deep: {
    kind: "loop",
    label: "Receive",
    title: "When they write back, a Zap runs.",
    lede: "Someone writes. Your Zap runs.\nDo anything next.",
    from: { who: "Lena · 11:42", text: "Is Friday still free?" },
    hub: { label: "New message", sub: "in Zapier" },
    outs: [
      { icon: "reply", label: "Reply in the chat" },
      { icon: "play", label: "Run another Zap" },
      { icon: "database", label: "Save it to your CRM" },
      { icon: "spark", label: "Ask your AI agent" },
    ],
  },

  integrations: {
    title: "Plugs into your whole stack.",
    lede: "n8n, Make, Zapier, your CRM, your AI. Or anything with a webhook.",
    checks: ["Plug and play", "No code needed", "API and webhooks for the rest"],
    outer: ["zapier", "make", "n8n", "pipedrive", "monday", "attio", "facebook"],
    inner: ["claude", "chatgpt", "cursor", "lovable", "webhooks"],
  },

  steps: {
    title: "Live in minutes",
    lede: "Three steps from an empty Zap to a message on someone’s phone.",
    items: [
      { title: "Add the app", text: "Pick WhatsAble as an action in any Zap." },
      { title: "Paste your API key", text: "One connection covers sending, follow-ups and triggers." },
      { title: "Publish", text: "Turn the Zap on. The first message is on its way." },
    ],
    stage: {
      kind: "node",
      panel: "Zapier · Choose an app",
      query: "whatsable",
      result: "WhatsAble",
      resultSub: "Send, follow up, new message",
      cred: "Connect · WhatsAble account",
      key: "wa_live_••••••••7f3a",
      flow: "facebook-lead → whatsapp",
      msg: "Hi Lena, thanks for your enquiry! When suits you for a quick call?",
    },
    help: { text: "Rather not do it alone?", link: "Book a free setup call" },
  },

  results: {
    stats: [
      { value: "1,000+", label: "businesses run their WhatsApp on WhatsAble." },
      { value: "99.2%", label: "of messages delivered." },
    ],
    quotes: [
      { quote: "Axel and his team helped me SO much with Zapier and my automations, even problems that weren't related to Whatsable.", name: "Giovanna Vaz", role: "Spain" },
      { quote: "I’ve used it twice with Make and it was easy to set up, and it worked.", name: "Mayra Vicente", role: "Spain" },
      { quote: "Great support. Made product work within 15 mins.", name: "Max Keur", role: "Netherlands" },
    ],
  },

  faq: [
    FAQ.meta,
    {
      q: "Does it work in multi-step Zaps?",
      a: "Yes. Use WhatsAble with paths, delays and filters, as an action or as the trigger.",
    },
    FAQ.app,
    FAQ.freeform,
    FAQ.cost,
    FAQ.cancel,
  ],

  final: { headline: "WhatsApp, wired into Zapier.\nStart automating." },

  related: ["/automation/make", "/automation/n8n", "/crm/pipedrive", "/crm/monday", "/ai"],
};
