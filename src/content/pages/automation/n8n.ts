import type { LandingPage } from "../../types";
import { FAQ, LINKS, TRIAL_NOTE } from "../../shared";

/**
 * Concept B on the canvas ("n8n-b-night"), word for word.
 * Anything not on the canvas is listed as a proposal, not added here.
 */
export const page: LandingPage = {
  path: "/automation/n8n",
  group: "automation",
  theme: "dark",
  name: "n8n",
  blurb: "The verified WhatsAble node. Send, reply and receive in your workflows.",
  partner: "n8n",
  meta: {
    title: "WhatsApp for n8n | WhatsAble",
    description: "WhatsAble connects your n8n workflows to WhatsApp. Send, reply and receive on the official Meta API, with one verified node.",
  },
  cta: { label: "Get started", kind: "trial", note: TRIAL_NOTE, secondary: { label: "Documentation", href: "#docs" } },

  hero: {
    badge: "Verified",
    eyebrow: "The WhatsAble node on n8n.io",
    eyebrowHref: LINKS.n8nNode,
    headline: "WhatsApp for n8n",
    sub: "WhatsAble connects your n8n workflows to WhatsApp.\nSend, reply and receive on the official Meta API.",
    marquee: ["Send templates", "Reply in the chat", "Receive every message", "Images, PDFs, voice notes", "Schedule", "Follow-ups", "Contacts and labels", "AI agent", "Team inbox", "Your own number"],
    visual: {
      type: "flow",
      panel: {
        title: "Your n8n workflows",
        logo: "n8n",
        rows: [
          { label: "New lead", icon: "user-plus" },
          { label: "Payment received", icon: "card" },
          { label: "Booking made", icon: "calendar" },
          { label: "Deal won", icon: "check" },
        ],
      },
      foot: { title: "Reply received", sub: "→ your webhook" },
      contact: "Lena Park",
      msgs: [
        { from: "us", tag: "Template · payment received", text: "Hi Lena, payment received. Your viewing is on Thursday at 15:00.", time: "09:02" },
        { from: "them", tag: "→ webhook", text: "Can I bring my partner?" },
        { from: "us", tag: "Reply · free text", text: "Of course. See you both!" },
        { from: "them", kind: "typing" },
      ],
    },
  },

  proof: {
    line: "Trusted by 1,100+ n8n builders · rated **Excellent, 4.8 out of 5** on Trustpilot",
    logos: ["n8n", "make", "zapier", "pipedrive", "claude"],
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
    lede: "One verified node, one credential. Everything WhatsApp can do, inside your workflow.",
    items: [
      { icon: "send", title: "Send", text: "Templates the second something happens." },
      { icon: "reply", title: "Reply", text: "Free text, right in the chat." },
      { icon: "users", title: "Receive", text: "Every message hits your workflow." },
    ],
    panel: {
      type: "code",
      tabs: [{ label: "n8n node", logo: "n8n" }, { label: "npm" }, { label: "HTTP Request" }, { label: "Make" }, { label: "Zapier" }],
      lines: [
        "// WhatsAble · Send message",
        "{",
        '  "operation": "sendTemplate",',
        '  "to": "={{ $json.phone }}",',
        '  "template": "booking_confirmed",',
        '  "variables": ["Lena", "Thursday 15:00"],',
        '  "followUp": { "after": "48h", "cancelOnReply": true }',
        "}",
      ],
      action: "Execute step",
      log: ["200 · message.sent · wamid.HBgM…7f3a", "200 · message.delivered · 0.8s", "200 · message.read · 12s", "200 · followUp.scheduled · 48h"],
    },
  },

  bento: {
    title: "Everything WhatsApp does.\nOne node.",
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
        label: "Receive · webhook",
        title: "Every message hits your workflow.",
        visual: { type: "receive", msg: "Can I pay by card?", event: "message.received", chips: ["Reply", "Run a flow", "Save data", "Ask AI"] },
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
          tags: [{ label: "Hot lead" }, { label: "Viewing booked", tone: "on" }, { label: "+ set by n8n", tone: "dash" }],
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
    title: "Ship your first WhatsApp flow today.",
    sub: "No Meta developer account · free setup call · rated Excellent on Trustpilot",
  },

  deep: {
    kind: "loop",
    label: "Receive",
    title: "Every message is a trigger.",
    lede: "Someone writes. Your workflow runs.\nDo anything next.",
    from: { who: "Lena · 11:42", text: "Is Friday still free?" },
    hub: { label: "WhatsAble Trigger", sub: "in n8n" },
    outs: [
      { icon: "reply", label: "Reply in the chat" },
      { icon: "play", label: "Run another workflow" },
      { icon: "database", label: "Save it to your CRM" },
      { icon: "spark", label: "Ask your AI agent" },
    ],
  },

  integrations: {
    title: "Plugs into your whole stack.",
    lede: "n8n, Make, Zapier, your CRM, your AI. Or anything with a webhook.",
    checks: ["Plug and play", "No code needed", "API and webhooks for the rest"],
    outer: ["n8n", "make", "zapier", "pipedrive", "monday", "attio", "facebook"],
    inner: ["claude", "chatgpt", "cursor", "lovable", "webhooks"],
  },

  steps: {
    title: "Live in minutes",
    lede: "Three steps from an empty workflow to a message on someone’s phone.",
    items: [
      { title: "Add the node", text: "Search “WhatsAble” in the nodes panel, or npm install on self-hosted." },
      { title: "Paste your API key", text: "One credential covers sending, triggers and contacts." },
      { title: "Activate", text: "Switch the workflow on. The first message is on its way." },
    ],
    stage: {
      kind: "node",
      panel: "n8n · Nodes panel",
      query: "whatsable",
      result: "WhatsAble",
      resultSub: "Send, trigger, contacts",
      cred: "Credential · WhatsAble API",
      key: "wa_live_••••••••7f3a",
      flow: "lead-welcome",
      msg: "Hi Lena, thanks for your enquiry! When suits you for a quick call?",
    },
    help: { text: "Rather not do it alone?", link: "Book a free setup call" },
  },

  results: {
    stats: [
      { value: "108,000", label: "messages handled by a car dealer’s AI sales agents, built in n8n." },
      { value: "82,000", label: "login codes and feedback messages sent from a SaaS’s automations in four months." },
    ],
    quotes: [
      { quote: "30 minutes later I hopped on a call with the founder and he solved my problem within 3 minutes.", name: "Luka Scuric", role: "Germany" },
      { quote: "I’ve used it twice with Make and it was easy to set up, and it worked.", name: "Mayra Vicente", role: "Spain" },
      { quote: "Great support. Made product work within 15 mins.", name: "Max Keur", role: "Netherlands" },
    ],
  },

  faq: [
    FAQ.meta,
    {
      q: "Does it work with self-hosted n8n?",
      a: "Yes. The WhatsAble node runs on n8n Cloud and self-hosted. Install it from the community nodes, or with npm install n8n-nodes-whatsable.",
    },
    FAQ.app,
    FAQ.freeform,
    FAQ.cost,
    FAQ.cancel,
  ],

  final: { headline: "WhatsApp, wired into n8n.\nStart automating." },

  related: ["/automation/make", "/automation/zapier", "/crm/pipedrive", "/crm/monday", "/ai"],
};
