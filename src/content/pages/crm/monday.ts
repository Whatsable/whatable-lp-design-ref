import type { LandingPage } from "../../types";
import { FAQ, QUOTES, TRIAL_NOTE } from "../../shared";

/** Concept B, applied to monday.com. */
export const page: LandingPage = {
  path: "/crm/monday",
  group: "crm",
  theme: "light",
  concept: "c",
  name: "monday.com",
  blurb: "Status changes send the WhatsApp. Chats live on the item.",
  partner: "monday",
  meta: {
    title: "WhatsApp for monday.com | WhatsAble",
    description: "Send WhatsApp messages when a monday.com status changes, create items from new chats and reply from the item. Official WhatsApp API.",
  },
  cta: { label: "Get started", kind: "trial", note: TRIAL_NOTE, secondary: { label: "How it works", href: "#how" } },

  hero: {
    badge: "Integration",
    eyebrow: "WhatsAble for monday.com boards",
    headline: "WhatsApp for monday.com",
    sub: "Change a status. The WhatsApp goes out.\nNew chats create items. Replies land on the item.",
    variants: {
      status: { headline: "Change the status. WhatsApp sends itself.", sub: "Shipped, booked, ready: your customer hears it the moment the board says so." },
      leads: { headline: "Every WhatsApp lead, a monday.com item.", sub: "The first message creates the item. The whole chat stays on it." },
    },
    marquee: ["Status sends the message", "Items from new chats", "Live Chat on every item", "Templates with column values", "Follow-ups", "AI assistant", "Team inbox", "Your own number"],
    visual: {
      type: "flow",
      panel: {
        title: "Orders · This week",
        logo: "monday",
        kind: "board",
        rows: [
          { label: "Sofa Oslo · Jonas", meta: "Shipped", tone: "done" },
          { label: "Lamp Fjord · Amira", meta: "Working", tone: "work" },
          { label: "Table Bergen · Leo", meta: "Stuck", tone: "stuck" },
          { label: "Chair Lund · Ines", meta: "New", tone: "new" },
        ],
      },
      foot: { title: "Reply received", sub: "→ item updates" },
      contact: "Jonas Weber",
      msgs: [
        { from: "us", tag: "Template · order shipped", text: "Hi Jonas, your Sofa Oslo is on its way. Track it: dhl.de/7HX2", time: "14:02" },
        { from: "them", tag: "→ updates", text: "Amazing, thank you! Can you deliver after 6?" },
        { from: "us", tag: "Reply · free text", text: "Yes, the driver will come after 18:00." },
        { from: "them", kind: "typing" },
      ],
    },
  },

  proof: {
    line: "Trusted by 1,000+ businesses · rated **Excellent, 4.8 out of 5** on Trustpilot",
    logos: ["monday", "make", "zapier", "n8n", "pipedrive"],
  },

  problem: {
    label: "What you skip",
    style: "strike",
    items: [
      { title: "Update, then text", mono: "status: shipped · customer: not told" },
      { title: "Chats on someone’s phone", mono: "item #204 · no updates · 6 days" },
      { title: "Leads typed in by hand", mono: "new chat 21:40 · item created 09:15" },
    ],
    close: "WhatsAble connects your board to WhatsApp. None of this is your problem.",
  },

  overview: {
    id: "how",
    title: "Map one status this morning",
    lede: "Pick a status, pick an approved template. Your columns fill it in.",
    items: [
      { icon: "bolt", title: "Send", text: "A status change sends the template." },
      { icon: "inbox", title: "Reply", text: "Live Chat on every item." },
      { icon: "stack", title: "Create", text: "New chats become new items." },
    ],
    panel: {
      type: "rule",
      tabs: [{ label: "monday.com", logo: "monday" }, { label: "Make" }, { label: "Zapier" }, { label: "n8n" }],
      title: "Automation · Order shipped",
      rows: [
        { k: "When", v: "Status changes to “Shipped”" },
        { k: "Send", v: "Template order_shipped · {name}, {item}, {tracking}" },
        { k: "Then", v: "Post the chat to the item’s Updates" },
        { k: "Reply", v: "Matched to the item by phone number" },
      ],
      action: "Run automation",
      log: ["200 · message.sent · Jonas Weber", "200 · update.posted · item #204", "200 · message.read · 3 min", "200 · reply.matched · item #204"],
    },
  },

  bento: {
    title: "Everything your board needs.\nOne integration.",
    lede: "Three triggers. Zero copy and paste.",
    tiles: [
      {
        label: "Status → WhatsApp",
        title: "The board talks to your customers.",
        text: "Move an item to Shipped, Booked or any status. The template goes out with your column values.",
        visual: { type: "status", from: "Working on it", to: "Shipped", template: "order_shipped" },
        side: {
          type: "phone",
          msgs: [
            { from: "us", kind: "image", text: "Your Sofa Oslo is on its way." },
            { from: "us", kind: "doc", meta: "invoice_204.pdf" },
            { from: "them", text: "Amazing, thank you!" },
            { from: "them", text: "Can you deliver after 6?" },
            { from: "us", text: "Yes, after 18:00." },
          ],
        },
      },
      {
        label: "New contact",
        title: "First message, new item.",
        visual: { type: "chips", items: ["They write first", "You write first", "Item created"] },
      },
      {
        label: "Updates",
        title: "The whole chat on the item.",
        visual: {
          type: "chat",
          msgs: [
            { from: "them", text: "Can I change the color?" },
            { from: "us", text: "Sure, oak or walnut?" },
          ],
        },
      },
      {
        label: "Follow-ups",
        title: "Nudge. Stop if they reply.",
        visual: {
          type: "followup",
          steps: [
            { label: "quote sent · Tue 10:00", state: "sent" },
            { label: "+3 days reminder", state: "skipped" },
            { label: "replied · Tue 15:12", state: "replied" },
          ],
        },
      },
      {
        label: "Templates",
        title: "Column values fill them in.",
        visual: {
          type: "templates",
          items: [
            { name: "order_shipped", vars: "{name}, {item}, {tracking}" },
            { name: "install_booked", vars: "{name}, {date}" },
          ],
        },
      },
      {
        label: "Schedule",
        title: "Remind them the day before.",
        visual: { type: "clock", time: "Thu 18:00", text: "Delivery reminder, from the date column" },
      },
      {
        label: "My Work",
        title: "Every open chat, one list.",
        text: "See which threads need you, across all boards.",
        visual: {
          type: "inbox",
          items: [
            { name: "Amira Haddad", text: "Can I change the color?", tag: "Orders", on: true },
            { name: "Leo Martins", text: "Thanks, see you Friday", tag: "Install" },
            { name: "Ines Costa", text: "Still waiting on the invoice", tag: "Billing" },
            { name: "Jonas Weber", text: "Amazing, thank you!", tag: "Closed" },
          ],
        },
      },
      {
        label: "AI assistant",
        title: "Questions answered before your team logs in.",
        text: "Replies from what you teach it. Hands over when a person is needed. Every word lands on the item.",
        finale: true,
        visual: {
          type: "orb",
          msgs: [
            { from: "them", text: "When will my lamp arrive?" },
            { from: "us", text: "It ships Thursday and arrives Friday or Monday." },
            { from: "them", text: "Wann kommt der Tisch?" },
            { from: "us", text: "Am Freitag, zwischen 9 und 12 Uhr." },
          ],
          chips: [{ label: "Posted to Updates" }, { label: "Handed to Leo", on: true }],
        },
      },
    ],
  },

  midCta: {
    title: "Let your board do the texting.",
    sub: "No Meta developer account · free setup call · rated Excellent on Trustpilot",
  },

  deep: {
    kind: "loop",
    label: "How it works",
    title: "Change the status. That’s the whole job.",
    lede: "The board moves. WhatsApp follows.\nReplies come back to the item.",
    from: { who: "Item #204 · 14:02", text: "Status → Shipped", event: true },
    hub: { label: "WhatsAble", sub: "in monday.com" },
    outs: [
      { icon: "send", label: "Send the shipping template" },
      { icon: "inbox", label: "Post it to Updates" },
      { icon: "reply", label: "Match the reply to the item" },
      { icon: "spark", label: "Let the AI answer questions" },
    ],
  },

  recipes: {
    label: "Start with one job",
    title: "Pick what your board should send first.",
    lede: "We set it up with you on the call.",
    items: [
      { icon: "send", title: "Order updates", when: "Status changes to Shipped", then: ["Send the tracking template", "Post it to the item’s Updates"] },
      { icon: "calendar", title: "Appointment reminders", when: "A date column is tomorrow", then: ["Send a reminder template", "Log the reply on the item"] },
      { icon: "stack", title: "Lead capture", when: "Someone new writes on WhatsApp", then: ["Create an item on the Leads board", "Assign it to the owner"] },
      { icon: "repeat", title: "Quote follow-up", when: "A quote goes out", then: ["Remind them in 3 days", "Skip it if they replied"] },
    ],
  },

  window: true,

  integrations: {
    title: "monday.com first. Everything else too.",
    lede: "Need more steps? Add Make, Zapier or n8n on the same number.",
    checks: ["Works on any board", "No code needed", "Make, Zapier and n8n for the rest"],
    outer: ["monday", "make", "zapier", "n8n", "pipedrive", "attio", "facebook"],
    inner: ["claude", "chatgpt", "cursor", "lovable", "webhooks"],
  },

  steps: {
    title: "Live in minutes",
    lede: "Three steps from your board to a message on someone’s phone.",
    items: [
      { title: "Add the integration", text: "Install WhatsAble in monday.com and sign in." },
      { title: "Connect your number", text: "Link WhatsApp through Meta. No developer account." },
      { title: "Map your first status", text: "Pick a status, pick a template. Done." },
    ],
    stage: {
      kind: "node",
      panel: "monday.com · Integrations",
      query: "whatsable",
      result: "WhatsAble",
      resultSub: "Status, items, Live Chat",
      cred: "Connect · WhatsAble account",
      key: "wa_live_••••••••7f3a",
      flow: "status → shipped",
      msg: "Hi Jonas, your Sofa Oslo is on its way. Track it: dhl.de/7HX2",
    },
    help: { text: "Rather not do it alone?", link: "Book a free setup call" },
  },

  results: {
    stats: [
      { value: "1,000+", label: "businesses run their WhatsApp on WhatsAble." },
      { value: "99.2%", label: "of messages delivered." },
    ],
    quotes: [QUOTES.giovanna, QUOTES.omar, QUOTES.mathyas],
  },

  pricing: true,

  faq: [
    {
      q: "Where do I see the chat in monday.com?",
      a: "In a WhatsAble Live Chat tab on every item, next to Updates. Every message also posts to Updates with time and sender.",
    },
    {
      q: "How does a reply find the right item?",
      a: "By phone number. Put the number in a phone column and replies land on that item.",
    },
    FAQ.meta,
    FAQ.app,
    FAQ.cost,
    FAQ.cancel,
  ],

  final: { headline: "WhatsApp, wired into your board.\nStart automating." },

  related: ["/crm/pipedrive", "/automation/make", "/automation/zapier", "/automation/n8n", "/ai"],
};
