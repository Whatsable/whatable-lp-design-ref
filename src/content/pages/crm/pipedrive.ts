import type { LandingPage } from "../../types";
import { FAQ, LINKS, QUOTES, TRIAL_NOTE } from "../../shared";

/** Concept B, applied to Pipedrive. Same anatomy and wording style as the n8n page. */
export const page: LandingPage = {
  path: "/crm/pipedrive",
  group: "crm",
  theme: "light",
  concept: "a",
  name: "Pipedrive",
  blurb: "WhatsApp inside every deal. Logged, followed up, answered by AI.",
  partner: "pipedrive",
  meta: {
    title: "WhatsApp for Pipedrive | WhatsAble",
    description: "Chat on WhatsApp from any Pipedrive deal. Every message logs itself, follow-ups stop when they reply, and an AI answers at night.",
  },
  cta: { label: "Get started", kind: "trial", note: TRIAL_NOTE, secondary: { label: "See it in the Marketplace", href: LINKS.pipedriveMarketplace } },

  hero: {
    badge: "Official app",
    eyebrow: "WhatsAble on the Pipedrive Marketplace",
    eyebrowHref: LINKS.pipedriveMarketplace,
    headline: "WhatsApp for Pipedrive",
    sub: "Chat from every deal. Every message logs itself.\nFollow-ups stop the moment they reply.",
    variants: {
      log: { headline: "Stop copying WhatsApp into Pipedrive.", sub: "Every message lands on the deal by itself. Even the ones you send from your phone." },
      followup: { headline: "Follow up on WhatsApp. From Pipedrive.", sub: "Nudge quiet deals on WhatsApp. It stops the second they reply." },
      ai: { headline: "Pipedrive leads, answered at 2 a.m.", sub: "An AI replies, qualifies and books. Your reps get a warm deal in the morning." },
    },
    marquee: ["Chat from the deal", "Every message logged", "Follow-ups", "Templates from deal stages", "Replies from your phone", "AI assistant", "Team inbox", "Many numbers", "Your own number"],
    visual: {
      type: "flow",
      panel: {
        title: "Villa Rosa · Deal",
        logo: "pipedrive",
        kind: "deal",
        rows: [
          { label: "Lena García", icon: "users", meta: "Person" },
          { label: "€1.2M", icon: "card", meta: "Value" },
          { label: "Viewing", icon: "list", meta: "Stage", tone: "on" },
          { label: "Sat 11:00", icon: "calendar", meta: "Next" },
        ],
      },
      foot: { title: "Reply logged", sub: "→ activity on the deal" },
      contact: "Lena García",
      msgs: [
        { from: "them", tag: "→ new deal", text: "Hi! Is the villa still available?", time: "23:14" },
        { from: "us", tag: "Reply · AI", text: "It is. Would Saturday at 11:00 work for a viewing?", time: "23:14" },
        { from: "them", tag: "→ logged", text: "Perfect, see you then" },
        { from: "us", tag: "Template · viewing confirmed", text: "Booked: Saturday 11:00, Villa Rosa. Marta will meet you there." },
      ],
    },
  },

  proof: {
    line: "5.0 on the Pipedrive Marketplace · rated **Excellent, 4.8 out of 5** on Trustpilot",
    logos: ["pipedrive", "make", "zapier", "n8n", "claude"],
  },

  problem: {
    label: "What you skip",
    style: "strike",
    items: [
      { title: "Copying chats into notes", mono: "deal #1182 · last note 9 days ago" },
      { title: "Forgotten follow-ups", mono: "stage: offer · no activity · 14 days" },
      { title: "Monday-morning replies", mono: "enquiry 23:14 · answered 09:40" },
    ],
    close: "WhatsAble puts WhatsApp inside Pipedrive. None of this is your problem.",
  },

  overview: {
    title: "Set it up this morning",
    lede: "One app from the Marketplace. Your deals, your stages, your WhatsApp number.",
    items: [
      { icon: "reply", title: "Chat", text: "Reply from any deal, person or lead." },
      { icon: "database", title: "Log", text: "Every message lands on the deal." },
      { icon: "repeat", title: "Follow up", text: "Only sends if they stayed silent." },
    ],
    panel: {
      type: "rule",
      tabs: [{ label: "Pipedrive", logo: "pipedrive" }, { label: "Make" }, { label: "Zapier" }, { label: "n8n" }],
      title: "Automation · Viewing booked",
      rows: [
        { k: "When", v: "Deal moves to stage “Viewing”" },
        { k: "Send", v: "Template viewing_confirmed · {person}, {date}, {address}" },
        { k: "Then", v: "Follow up in 2 days · stop if they reply" },
        { k: "Log", v: "Every message as an activity on the deal" },
      ],
      action: "Run automation",
      log: ["200 · message.sent · Lena García", "200 · activity.created · deal #1182", "200 · message.read · 40s", "200 · followUp.scheduled · 2 days"],
    },
  },

  bento: {
    title: "Everything your pipeline needs.\nOne app.",
    lede: "Chat, log, follow up. Then let AI answer at night.",
    tiles: [
      {
        label: "Deals · automatic",
        title: "New message? New deal.",
        text: "A first WhatsApp can create the person and the deal. Nobody types anything.",
        visual: {
          type: "rows",
          head: "When this happens → in Pipedrive",
          items: [
            { label: "New chat", meta: "person + deal" },
            { label: "Stage change", meta: "template" },
            { label: "Reply", meta: "activity" },
          ],
        },
        side: {
          type: "phone",
          msgs: [
            { from: "them", text: "Hi! Is the villa still available?" },
            { from: "us", text: "It is! Would you like to see it this week?" },
            { from: "us", kind: "image", text: "Villa Rosa · 4 bed · sea view" },
            { from: "us", kind: "doc", meta: "villa_rosa_brochure.pdf" },
            { from: "them", text: "Saturday works!" },
          ],
        },
      },
      {
        label: "Your phone",
        title: "Keep the WhatsApp app.",
        text: "Reply from your phone as before. It still lands on the deal.",
        visual: { type: "chips", items: ["WhatsApp Business app", "Logged in Pipedrive"] },
      },
      {
        label: "Templates",
        title: "Write first, any time.",
        visual: {
          type: "templates",
          items: [
            { name: "viewing_confirmed", vars: "{person}, {date}, {address}" },
            { name: "offer_followup", vars: "{person}, {deal_title}" },
          ],
        },
      },
      {
        label: "Follow-ups",
        title: "Nudge quiet deals. Stop when they reply.",
        visual: {
          type: "followup",
          steps: [
            { label: "offer sent · Mon 09:00", state: "sent" },
            { label: "+2 days nudge", state: "skipped" },
            { label: "replied · Mon 16:20", state: "replied" },
          ],
        },
      },
      {
        label: "Activity",
        title: "The whole chat on the deal.",
        visual: {
          type: "activity",
          tool: "pipedrive",
          items: [
            { title: "WhatsApp · in", text: "Is the villa still available?" },
            { title: "WhatsApp · AI", text: "Viewing offered: Sat 11:00" },
            { title: "Activity · Viewing", text: "Sat 11:00 · Villa Rosa", on: true },
          ],
        },
      },
      {
        label: "Team",
        title: "One number per team.",
        visual: {
          type: "numbers",
          items: [
            { name: "Sales Spain", number: "+34 612 48 90 17" },
            { name: "Sales UK", number: "+44 7700 900 461" },
          ],
        },
      },
      {
        label: "Team inbox",
        title: "Every chat goes to the deal owner.",
        text: "Assignment, labels, full history. Web, desktop and mobile.",
        visual: {
          type: "inbox",
          items: [
            { name: "Lena García", text: "Can we talk price?", tag: "AI → Marta", on: true },
            { name: "Tom Becker", text: "Contract received, thanks", tag: "Won" },
            { name: "Aisha M.", text: "Is the flat still free?", tag: "AI agent" },
            { name: "Jonas K.", text: "Call me tomorrow?", tag: "Sales" },
          ],
        },
      },
      {
        label: "AI assistant",
        title: "It answers at night. Your reps close in the morning.",
        text: "Replies, qualifies and books the next step. Every line lands in Pipedrive.",
        finale: true,
        visual: {
          type: "orb",
          msgs: [
            { from: "them", text: "What's the price? Can I see it this week?" },
            { from: "us", text: "€1.2M. Thursday 17:00 or Saturday 11:00?" },
            { from: "them", text: "Saturday!" },
            { from: "us", text: "Booked. Marta will meet you there." },
          ],
          chips: [{ label: "Activity logged · 02:09" }, { label: "Deal → Viewing", on: true }],
        },
      },
    ],
  },

  midCta: {
    title: "Put WhatsApp inside your deals today.",
    sub: "No Meta developer account · free setup call · rated Excellent on Trustpilot",
  },

  deep: {
    kind: "loop",
    label: "The sync",
    title: "Every message lands on the deal.",
    lede: "Someone writes. Pipedrive knows.\nNo copy and paste.",
    from: { who: "Lena · 23:14", text: "Is the villa still available?" },
    hub: { label: "WhatsAble", sub: "in Pipedrive" },
    outs: [
      { icon: "users", label: "Create the person and deal" },
      { icon: "database", label: "Log it as an activity" },
      { icon: "repeat", label: "Cancel the follow-up" },
      { icon: "spark", label: "Let the AI reply" },
    ],
  },

  recipes: {
    label: "Start with one job",
    title: "Pick what WhatsApp should do first.",
    lede: "We set it up with you on the call.",
    items: [
      { icon: "bolt", title: "Instant reply to new leads", when: "A new lead lands in Pipedrive", then: ["Send a WhatsApp template in seconds", "Log it on the deal"] },
      { icon: "repeat", title: "Chase quiet deals", when: "A deal sits in a stage for 3 days", then: ["Send a friendly check-in", "Skip it if they already replied"] },
      { icon: "calendar", title: "Confirm meetings", when: "An activity is booked", then: ["Send the time and address", "Remind them 24 hours before"] },
      { icon: "spark", title: "AI answers after hours", when: "A message arrives at night", then: ["AI replies and qualifies", "Hands the warm deal to the owner"] },
    ],
  },

  window: true,

  integrations: {
    title: "Pipedrive first. Everything else too.",
    lede: "Need a step Pipedrive can't do? Add Make, Zapier or n8n on the same number.",
    checks: ["Official Marketplace app", "No code needed", "Make, Zapier and n8n for the rest"],
    outer: ["pipedrive", "make", "zapier", "n8n", "monday", "attio", "facebook"],
    inner: ["claude", "chatgpt", "cursor", "lovable", "webhooks"],
  },

  steps: {
    title: "Live in minutes",
    lede: "Three steps from the Marketplace to a message on someone’s phone.",
    items: [
      { title: "Install the app", text: "Add WhatsAble from the Pipedrive Marketplace." },
      { title: "Connect your number", text: "Link WhatsApp through Meta. No developer account." },
      { title: "Open a deal", text: "Say hi. It logs itself." },
    ],
    stage: {
      kind: "node",
      panel: "Pipedrive · Marketplace",
      query: "whatsable",
      result: "WhatsAble",
      resultSub: "WhatsApp automation with Pipedrive + AI",
      cred: "Settings · WhatsAble",
      key: "wa_live_••••••••7f3a",
      flow: "stage → viewing",
      msg: "Hi Lena, your viewing is booked for Saturday at 11:00.",
    },
    help: { text: "Rather not do it alone?", link: "Book a free setup call" },
  },

  results: {
    stats: [
      { value: "35,000", label: "WhatsApp activities logged in Pipedrive by our customers in 30 days." },
      { value: "5.0", label: "rating on the Pipedrive Marketplace." },
    ],
    quotes: [QUOTES.stanley, QUOTES.omar, QUOTES.jordan],
  },

  pricing: true,

  faq: [
    {
      q: "Pipedrive has its own WhatsApp app. Why WhatsAble?",
      a: "Pipedrive’s app lets you chat. WhatsAble also follows up for you, answers with AI, sends templates from deal stages, logs replies you type on your phone and connects to Make, Zapier and n8n.",
    },
    FAQ.meta,
    FAQ.app,
    FAQ.freeform,
    FAQ.cost,
    FAQ.cancel,
  ],

  final: { headline: "WhatsApp, inside every deal.\nStart selling." },

  related: ["/crm/monday", "/automation/make", "/automation/zapier", "/automation/n8n", "/ai/real-estate"],
};
