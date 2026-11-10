import type { ChatMsg, Faq, IconKey, LogoKey, Testimonial } from "../types";
import { FACTS, FAQ, QUOTES } from "../shared";
import type { CustomSection } from "@/sections/registry";

/**
 * lp.whatsable.app/your-ai
 *
 * The WhatsAble connector (MCP) for ChatGPT, Claude, Gemini and Grok, sold as
 * a SaaS product. Customer-facing it is never called an MCP:
 * "Your AI just learned WhatsApp."
 *
 * One page for every assistant. Its home concept is D ("Lifestyle": real
 * people, photos, warm colours); it also renders in A, B and C at
 * /a/your-ai, /b/your-ai, /c/your-ai for comparing.
 *
 * Rule for this page: every fact appears once. If a visual already says it,
 * the copy next to it doesn't.
 *
 * ?v=real-estate | clinic | manufacturing opens that tab of the day demo.
 *
 * PRICING IS A DRAFT (see `pricing`): free up to N contacts, then a small
 * plan plus usage, with Autopilot as an add-on. Numbers are placeholders.
 */

export type AiKey = "chatgpt" | "claude" | "gemini" | "grok";

/** Photos in /public/people (AI-generated, illustrative people, never tied to a real quote) */
export type Photo =
  | "realtor"
  | "dentist"
  | "workshop"
  | "barber"
  | "baker"
  | "dealer"
  | "ecommerce"
  | "hotel"
  | "dinner"
  | "coffee"
  | "morning"
  | "onthego"
  | "together";

/** Small Unsplash portraits in /public/people/faces, used for fictional customers and colleagues */
export type Face = "ana" | "ben" | "david" | "eva" | "jonas" | "lena" | "leo" | "luca" | "marc" | "marta" | "nina" | "sara" | "sofia" | "tom" | "r-omar" | "r-stanley" | "r-luka";

export type Industry = {
  key: string;
  tab: string;
  icon: IconKey;
  photo: Photo;
  owner: string;
  business: string;
  contact: string;
  face: Face;
  chat: ChatMsg[];
  did: { icon: IconKey; label: string; meta: string }[];
  /** Your AI comes back to you in ChatGPT */
  check: { text: string; options: string[] };
};

export type Lookup = { logo?: LogoKey; icon?: IconKey; tool: string; found: string };

export type ContextCase = {
  key: string;
  tab: string;
  face: Face;
  name: string;
  msg: string;
  lookups: Lookup[];
  reply: string;
};

export type ConnectorPage = {
  path: string;
  name: string;
  blurb: string;
  meta: { title: string; description: string };
  cta: { label: string; short: string; kind: "trial"; note: string; secondary: { label: string; href: string } };

  hero: {
    /**
     * Hero: headline[0] is printed word by word and always ends on the
     * "WhatsApp." chip; headline[1] is not shown in the hero. Look D sets
     * very large type: keep headline[0] to 2–4 words.
     */
    headline: [string, string];
    sub: string;
    ais: AiKey[];
    prompt: string;
    done: string;
    contact: { name: string; face: Face; first: string; time: string };
    sent: string;
    reply: string;
    booked: string;
    /** Look D: the photo inside the hero blob. Default "realtor". */
    photo?: Photo;
  };

  faces?: { title: string; items: { photo: Photo; trade: string; bubble: string }[] };

  works?: { label: string; title: string; lede: string; proof: { faces: Face[]; line: string } };

  /**
   * The pinned prompt box. Only the first 3 items are shown (PINNED_ASKS in
   * YourAi.tsx, which keeps the pin to about three scrolls); `ask` is typed
   * into the box and `result` lands under it. `photo`, `who` and `icon` are
   * kept for other looks/uses and aren't drawn in the pinned version.
   */
  asks?: {
    label: string;
    title: string;
    lede: string;
    items: { photo: Photo; who: string; ask: string; result: string; icon: IconKey }[];
  };

  setup?: {
    label: string;
    title: [string, string];
    lede: string;
    steps: { title: string; text: string }[];
    /** `icon`: the account avatar in the Meta pop-up. Default "home". */
    popup: { account: string; number: string; keep: string; button: string; icon?: IconKey };
    linked: { title: string; rows: string[]; note: string };
    hello: { you: string; ai: string; chips: string[] };
    help: string;
  };

  mid?: string;

  together?: {
    label: string;
    title: string;
    lede: string;
    you: { title: string; text: string; asks: string[] };
    hand: { title: string; text: string; rows: { type: string; to: "auto" | "you" }[]; rules: string[] };
    dinner: { title: string; summary: string; chats: { face: Face; text: string }[] };
    morning: { title: string; hello: string; rows: { n: string; label: string; need?: boolean }[]; button: string };
  };

  context?: { label: string; title: string; lede: string; cases: ContextCase[]; strip: LogoKey[]; stripNote: string };

  day?: { label: string; title: string; industries: Industry[] };

  tweak?: { title: string; lede: string; ask: string; tool: string; answer: string; button: string; examples: string[] };

  manners?: {
    label: string;
    title: string;
    lede: string;
    book: string;
    rules: { title: string; text: string }[];
    voice: { title: string; text: string; past: { text: string; when: string }[]; reading: string; done: string };
  };

  pocket?: {
    label: string;
    title: string;
    lede: string;
    voice: { title: string; text: string; you: string; ai: string };
    number: { title: string; text: string };
    team: {
      title: string;
      text: string;
      online: Face[];
      rows: { face: Face; name: string; text: string; tag: string; owner?: Face; status: string; next?: string }[];
    };
  };

  help?: string;
  /** Real Trustpilot reviews. `face` is a STAND-IN portrait until we have the reviewers' own photos */
  quotes?: (Testimonial & { face: Face })[];

  pricing?: {
    label: string;
    title: string;
    lede: string;
    plans: { key: string; name: string; price: string; per: string; for: string; includes: string[]; cta: string; hot?: boolean }[];
    addon: { name: string; price: string; per: string; text: string; cta: string };
    note: string;
  };

  faq?: Faq[];
  /**
   * Closing headline. headline[0] is the first line; headline[1] is printed
   * before the WhatsApp chip on the second line (the hero, by contrast,
   * prints headline[0] and always ends on the chip, ignoring headline[1]).
   */
  final: { headline: [string, string]; sub: string };

  /** Footer "Also works with" links (paths of classic pages). Default: the automation and CRM pages. */
  related?: string[];

  /**
   * Optional: which sections this page shows, in which order. Leave it out
   * for the default order. Every block above except hero and final is
   * optional; a section without content is skipped. Objects are custom
   * sections from src/sections/registry.tsx.
   */
  sections?: (ConnectorKey | CustomSection)[];
};

/** Section keys for connector pages. See /library/d for what each one draws. */
export const CONNECTOR_KEYS = ["hero", "faces", "works", "asks", "setup", "mid-cta", "together", "context", "day", "tweak", "manners", "pocket", "people", "pricing", "faq", "final"] as const;
export type ConnectorKey = (typeof CONNECTOR_KEYS)[number];

const AIS: AiKey[] = ["chatgpt", "claude", "gemini", "grok"];

export const yourAi: ConnectorPage = {
  path: "/your-ai",
  name: "WhatsApp for your AI",
  blurb: "Connect WhatsApp to ChatGPT, Claude, Gemini or Grok.",
  meta: {
    title: "Your AI just learned WhatsApp · WhatsAble",
    description:
      "Connect your WhatsApp Business to ChatGPT, Claude, Gemini or Grok. Ask it to reply, send files, find contacts and follow up, or hand chats over to Autopilot.",
  },
  cta: {
    label: "Connect WhatsApp",
    short: "Connect",
    kind: "trial",
    note: "Live in minutes · keep your number and the WhatsApp app",
    secondary: { label: "See it in action", href: "#asks" },
  },

  hero: {
    headline: ["Your AI just learned", "WhatsApp"],
    sub: "Connect your WhatsApp Business to the AI you already use. Then just ask: reply to a customer, send the price list, follow up tomorrow. Same number, same app.",
    ais: AIS,
    prompt: "Reply to Lena and offer her Saturday at 11:00.",
    done: "Sent to Lena on WhatsApp",
    contact: { name: "Lena Park", face: "lena", first: "Hi! Can I still see the flat this weekend?", time: "21:46" },
    sent: "Hi Lena! Saturday at 11:00 works. See you at Calle Mayor 12 👋",
    reply: "Perfect, see you Saturday! 🙌",
    booked: "+1 viewing booked",
  },

  faces: {
    title: "For every business where WhatsApp never stops",
    items: [
      { photo: "realtor", trade: "Estate agents", bubble: "Is the flat still available?" },
      { photo: "ecommerce", trade: "Online shops", bubble: "Where’s my order?" },
      { photo: "dentist", trade: "Clinics", bubble: "Can I move my appointment?" },
      { photo: "hotel", trade: "Hotels", bubble: "Any room free this weekend?" },
      { photo: "workshop", trade: "Manufacturers", bubble: "Price for 2,000 units?" },
      { photo: "barber", trade: "Salons", bubble: "Any slot on Saturday?" },
      { photo: "dealer", trade: "Car dealers", bubble: "Is the silver one still for sale?" },
      { photo: "baker", trade: "Local shops", bubble: "Can I order a cake for Sunday?" },
    ],
  },

  works: {
    label: "Works with",
    title: "Use the AI you already love.",
    lede: "One WhatsApp connection. Pick your favourite, or use them all.",
    proof: { faces: ["ana", "marc", "sofia"], line: `${FACTS.businesses} businesses` },
  },

  asks: {
    label: "Just ask",
    title: "If you can ask it, it’s done.",
    lede: "Talk to your AI like you’d talk to an assistant. It reads your chats, writes back, sends the file and books the follow-up.",
    items: [
      { photo: "realtor", who: "Estate agent", ask: "Send everyone who asked about Calle Mayor the new photos.", result: "Sent to 7 people. 2 already replied.", icon: "image" },
      { photo: "ecommerce", who: "Online shop", ask: "Who asked about a delayed order this week? Send them a 10% code.", result: "11 customers. Codes sent, 4 said thanks.", icon: "send" },
      { photo: "dentist", who: "Dental clinic", ask: "Remind tomorrow’s patients and ask them to confirm.", result: "12 reminders sent. 9 confirmed.", icon: "bell" },
      { photo: "hotel", who: "Boutique hotel", ask: "Tell this weekend’s guests the pool opens at 9.", result: "Sent to 18 guests.", icon: "calendar" },
      { photo: "workshop", who: "Metal workshop", ask: "Who is still waiting for a quote from us?", result: "3 people. Bauer GmbH has waited 2 days. Draft ready.", icon: "doc" },
      { photo: "dealer", who: "Car dealer", ask: "Follow up with everyone who test-drove last week.", result: "6 follow-ups set for 10:00 tomorrow.", icon: "repeat" },
    ],
  },

  setup: {
    label: "Setup",
    title: ["Live before your", "coffee gets cold."],
    lede: "No forms, no developer. Three steps, and the last one is a chat.",
    steps: [
      { title: "Connect your number", text: "A short pop-up from Meta. Pick your account and keep using the WhatsApp Business app on your phone." },
      { title: "You’re connected", text: "Your number now works in the app and in the cloud, side by side." },
      { title: "Just ask. Anything.", text: "Add WhatsAble to your AI and chat like you always do. Now it can do it on WhatsApp too." },
    ],
    popup: {
      account: "Calle Mayor Homes",
      number: "+34 612 48 •• ••",
      keep: "Keep using the app on my phone",
      button: "Continue",
    },
    linked: { title: "You’re good to go", rows: ["WhatsApp connected", "WhatsAble connected"], note: "Same number on your phone and in your AI" },
    hello: {
      you: "What can you do with my WhatsApp?",
      ai: "I’m connected to Calle Mayor Homes. I can read and answer chats, find contacts, send files and follow up. Want a quick look at today?",
      chips: ["Summarise today", "Who’s waiting?"],
    },
    help: "Rather do it together? Axel sets it up with you on a free call.",
  },

  mid: "Your next customer is typing. Be ready.",

  together: {
    label: "Every day",
    title: "Work with your AI. Hand it the rest.",
    lede: "Sit down with your AI and go through WhatsApp together. Whatever keeps coming back, hand over: Autopilot answers it on its own, by your rules, and passes the tricky ones back to you.",
    you: {
      title: "You and your AI",
      text: "Stats, contacts, tags, replies, broadcasts, templates. Your AI does the clicking. You make the calls.",
      asks: ["How many new enquiries this week?", "Tag everyone who asked about whitening.", "Send the price list to the 4 new ones.", "Who hasn’t replied since Monday?"],
    },
    hand: {
      title: "Hand over what you like",
      text: "Pick the kinds of chats Autopilot answers. Everything else stays with you.",
      rows: [
        { type: "New enquiries", to: "auto" },
        { type: "Opening hours and prices", to: "auto" },
        { type: "Booking and rescheduling", to: "auto" },
        { type: "Discounts and complaints", to: "you" },
        { type: "Your VIP customers", to: "you" },
      ],
      rules: ["Hand over by label, number or customer", "Take any chat back in one tap", "Quiet hours you choose"],
    },
    dinner: {
      title: "Phone down. Still answered.",
      summary: "3 chats answered while you ate",
      chats: [
        { face: "nina", text: "Can I come Thursday?" },
        { face: "jonas", text: "Do you deliver to Hamburg?" },
        { face: "eva", text: "Still open tonight?" },
      ],
    },
    morning: {
      title: "Coffee first. Then the two chats that need you.",
      hello: "Good morning! While you were off:",
      rows: [
        { n: "14", label: "chats answered" },
        { n: "3", label: "bookings made" },
        { n: "2", label: "waiting for you", need: true },
      ],
      button: "Go through them",
    },
  },

  context: {
    label: "The bigger idea",
    title: "Your AI already knows your business.",
    lede: "Your ChatGPT or Claude can reach your calendar, your sheets, your inbox and the software you run your business on. Connect WhatsApp, and every customer gets an answer with all of that in mind. Nothing to integrate. It just looks it up.",
    cases: [
      {
        key: "clinic",
        tab: "Clinic",
        face: "nina",
        name: "Nina Weber",
        msg: "Hi! Can I move my cleaning to Friday?",
        lookups: [
          { icon: "heart", tool: "Your clinic software", found: "Nina Weber · patient since 2021 · cleaning due" },
          { logo: "gcal", tool: "Google Calendar", found: "Friday 10:30 and 15:00 are free" },
          { logo: "gsheets", tool: "Price sheet", found: "Cleaning €89 · covered by her plan" },
        ],
        reply: "Hi Nina! Friday works: 10:30 or 15:00 with Anna. Your plan covers it. Which one suits you?",
      },
      {
        key: "shop",
        tab: "Online shop",
        face: "ben",
        name: "Ben Hughes",
        msg: "Where’s my order? It was meant to arrive yesterday 😕",
        lookups: [
          { logo: "shopify", tool: "Shopify", found: "Order #4821 · shipped Tuesday" },
          { logo: "gmail", tool: "Gmail", found: "Courier: delayed, arrives tomorrow" },
          { logo: "notion", tool: "Your shop handbook", found: "Late orders get a 10% code" },
        ],
        reply: "So sorry, Ben! Order #4821 is with the courier and arrives tomorrow. Here’s 10% off your next one: SORRY10",
      },
      {
        key: "agency",
        tab: "Estate agency",
        face: "lena",
        name: "Lena Park",
        msg: "Anything with a terrace under €450k?",
        lookups: [
          { logo: "hubspot", tool: "Your CRM", found: "Lena Park · buyer · budget €400–450k" },
          { logo: "gdrive", tool: "Listings folder", found: "2 match: Calle Mayor 12, Plaza Sol 3" },
          { logo: "gcal", tool: "Google Calendar", found: "Viewings free Saturday 11:00" },
        ],
        reply: "Hi Lena! Two match: Calle Mayor 12 (terrace, €429k) and Plaza Sol 3 (€445k). Shall I book Saturday 11:00 for both?",
      },
    ],
    strip: ["gcal", "gmail", "gsheets", "gdrive", "shopify", "hubspot", "pipedrive", "notion", "slack", "airtable"],
    stripNote: "and the software you run your business on",
  },

  day: {
    label: "A day in your business",
    title: "See what Autopilot does while you work.",
    industries: [
      {
        key: "real-estate",
        tab: "Real estate",
        icon: "home",
        photo: "realtor",
        owner: "Example · estate agent",
        business: "Your agency",
        contact: "Lena Park",
        face: "lena",
        chat: [
          { from: "them", text: "Hi, is the 3-bed on Calle Mayor still available?", time: "21:47" },
          { from: "us", text: "Hi Lena! Yes, it is. Here are the floor plan and photos.", time: "21:47" },
          { from: "us", kind: "doc", meta: "Calle-Mayor-12.pdf" },
          { from: "us", kind: "slots", text: "Viewings this week:", options: ["Thu 17:00", "Sat 11:00"] },
          { from: "them", text: "Sat 11:00!", time: "21:49" },
          { from: "us", text: "Booked. I’ll send you the address on Saturday morning.", time: "21:49" },
        ],
        did: [
          { icon: "user-plus", label: "Saved Lena Park", meta: "buyer · budget €400k" },
          { icon: "doc", label: "Sent the floor plan", meta: "Calle-Mayor-12.pdf" },
          { icon: "calendar", label: "Booked a viewing", meta: "Sat 11:00" },
          { icon: "bell", label: "Set a reminder", meta: "Sat 09:00" },
        ],
        check: { text: "Lena asks if the owner would take €385k. That’s below what you told me. How should I answer?", options: ["I’ll call her", "Say we’re open to offers"] },
      },
      {
        key: "clinic",
        tab: "Clinic",
        icon: "heart",
        photo: "dentist",
        owner: "Example · dental clinic",
        business: "Your clinic",
        contact: "Sofia R.",
        face: "sofia",
        chat: [
          { from: "them", text: "Hello, I need to move my cleaning on Friday.", time: "07:12" },
          { from: "us", kind: "slots", text: "Morning Sofia! No problem. Free slots:", options: ["Mon 09:30", "Tue 16:00", "Wed 12:15"] },
          { from: "them", text: "Tue 16:00", time: "07:13" },
          { from: "us", text: "Done: Tuesday 16:00 with the hygienist. I’ll remind you the day before.", time: "07:13" },
          { from: "them", text: "How much is whitening?", time: "07:14" },
          { from: "us", kind: "doc", meta: "Price-list-2026.pdf", text: "Here’s our price list. Whitening starts at €290." },
        ],
        did: [
          { icon: "calendar", label: "Moved the appointment", meta: "Fri → Tue 16:00" },
          { icon: "doc", label: "Sent the price list", meta: "Price-list-2026.pdf" },
          { icon: "bell", label: "Set a reminder", meta: "Mon 16:00" },
          { icon: "tag", label: "Added a label", meta: "interested in whitening" },
        ],
        check: { text: "Sofia has asked about whitening twice. Want me to offer her the spring discount?", options: ["Yes, offer 10%", "Not now"] },
      },
      {
        key: "manufacturing",
        tab: "Manufacturing",
        icon: "stack",
        photo: "workshop",
        owner: "Example · metal workshop",
        business: "Your workshop",
        contact: "Jonas · Bauer GmbH",
        face: "jonas",
        chat: [
          { from: "them", text: "Hi, we need 2,000 M8 brackets by March. What’s your price?", time: "10:03" },
          { from: "us", text: "Hi Jonas, thanks! Here are the spec sheet and our volume prices.", time: "10:03" },
          { from: "us", kind: "doc", meta: "M8-bracket-specs.pdf" },
          { from: "us", text: "Delivery to Hamburg, or another site?", time: "10:03" },
          { from: "them", text: "Hamburg. Can you do 8% off?", time: "10:06" },
          { from: "us", text: "Let me check with the team. You’ll have an answer today.", time: "10:06" },
        ],
        did: [
          { icon: "user-plus", label: "Saved Bauer GmbH", meta: "Jonas · 2,000 units" },
          { icon: "doc", label: "Sent the spec sheet", meta: "and volume prices" },
          { icon: "chart", label: "Logged the quote", meta: "€18,400 · March" },
          { icon: "clock", label: "Set a follow-up", meta: "today 16:00" },
        ],
        check: { text: "Jonas from Bauer GmbH wants 8% off 2,000 M8 brackets. Your usual limit is 5%. What should I tell him?", options: ["Counter at 5%", "Approve 8%", "I’ll call him"] },
      },
    ],
  },

  tweak: {
    title: "Change it by saying so.",
    lede: "No agency, no flowcharts, no dashboard to learn. Just tell your AI, like you’d tell a colleague.",
    ask: "From now on, don’t quote prices on WhatsApp. Offer a quick call instead.",
    tool: "Used WhatsAble",
    answer: "Done. When someone asks for a price, Autopilot now offers a 15-minute call. Two people asked today. Shall I message them?",
    button: "Yes, message them",
    examples: ["“We’re closed 24 to 26 December.”", "“Send the new catalogue to everyone who asked in May.”", "“Be more formal with companies.”", "“Anything about invoices goes to Marta.”"],
  },

  manners: {
    label: "WhatsApp etiquette, built in",
    title: "Any AI can send a WhatsApp. Ours has manners.",
    lede: "Plug an AI straight into the WhatsApp API and you’ve sent a robot to a dinner party. WhatsAble is its etiquette coach. In German there’s a word for the rulebook of good manners: Knigge. This is the Knigge for WhatsApp.",
    book: "The WhatsApp Book of Manners",
    rules: [
      { title: "Never sends a wall of text.", text: "Short, human messages. A button when a button is quicker." },
      { title: "Takes a breath before replying.", text: "A short pause and a typing bubble, like a person." },
      { title: "Doesn’t make things up.", text: "Answers from what you gave it. Not sure? It says it’ll check, and asks you." },
      { title: "Never texts at 3 am.", text: "Follow-ups land in business hours and stop after a few polite nudges." },
      { title: "Knows the house rules.", text: "The 24-hour window, approved templates, opt-ins. Handled, so your number stays safe." },
      { title: "Speaks their language.", text: "Spanish, German, Arabic. It answers in whatever they wrote in." },
    ],
    voice: {
      title: "It writes like you, because it learned from you.",
      text: "It reads the messages you’ve already sent and picks up your tone, your words, even your emoji.",
      past: [
        { text: "Hey Ana! 😊 Sure thing", when: "Mon" },
        { text: "No worries at all!", when: "Mon" },
        { text: "Perfect, see you then 👋", when: "Tue" },
        { text: "Ha, love it. Saturday it is 🙌", when: "Thu" },
        { text: "Thanks Marc, speak soon!", when: "Fri" },
      ],
      reading: "Reading your sent messages",
      done: "Your style, learned",
    },
  },

  pocket: {
    label: "On the go",
    title: "Your whole WhatsApp, in your pocket.",
    lede: "Your AI is already on your phone, and WhatsAble runs in the cloud. So you can handle WhatsApp from anywhere: type it, or just say it.",
    voice: {
      title: "Just ask out loud.",
      text: "Voice mode works too. Ask while you walk, drive or wait in line.",
      you: "What’s happening on WhatsApp today?",
      ai: "Busy one: 23 new chats across your 3 numbers. Sara has 2 waiting over an hour. Want me to answer them?",
    },
    number: { title: "Keep your number and the app.", text: "Jump into any chat yourself. Your phone and your AI share one number and stay in sync." },
    team: {
      title: "Got a team? Everyone’s in.",
      text: "One shared inbox on web, iOS and Android, with a tag, an owner and a status on every chat.",
      online: ["marta", "tom", "sara"],
      rows: [
        { face: "lena", name: "Lena Park", text: "Can I bring my partner on Saturday?", tag: "Viewing", owner: "marta", status: "New", next: "Assigned" },
        { face: "jonas", name: "Jonas K.", text: "Spec sheet received, thanks", tag: "Quote", owner: "tom", status: "Waiting" },
        { face: "sofia", name: "Sofia R.", text: "See you Tuesday!", tag: "Booked", status: "Autopilot" },
      ],
    },
  },

  help: "I’ll connect your number and your AI with you, live.",
  quotes: [
    { ...QUOTES.omar, face: "r-omar" },
    { ...QUOTES.stanley, face: "r-stanley" },
    { ...QUOTES.luka, face: "r-luka" },
  ],

  pricing: {
    label: "Pricing",
    title: "Pick the plan that fits.",
    lede: "Start small. Move up when WhatsApp gets busy.",
    plans: [
      {
        key: "free",
        name: "Free",
        price: "$0",
        per: "a month",
        for: "To try it with your own number",
        includes: ["Up to 15 contacts a month", "1 WhatsApp number", "ChatGPT, Claude, Gemini or Grok", "Replies, files and contacts"],
        cta: "Start free",
      },
      {
        key: "starter",
        name: "Starter",
        price: "$19",
        per: "a month",
        for: "For a small business on WhatsApp",
        includes: ["Up to 150 contacts a month", "Everything in Free", "Broadcasts and templates", "Scheduled follow-ups", "Team inbox for 2"],
        cta: "Choose Starter",
      },
      {
        key: "pro",
        name: "Pro",
        price: FACTS.proPrice,
        per: "a month",
        for: "For busy teams and several numbers",
        includes: [`Up to ${FACTS.proContacts} contacts, then ${FACTS.overage}`, "Everything in Starter", "Up to 3 WhatsApp numbers", "Unlimited team seats", "Free setup call with Axel"],
        cta: "Choose Pro",
        hot: true,
      },
    ],
    addon: {
      name: "Autopilot",
      price: "+$29",
      per: "a month",
      text: "Add it to any paid plan: it answers the chats you hand over, by your rules.",
      cta: "7 days free",
    },
    note: "A contact is a customer you chat with in a month. Replies within 24 hours of a customer’s message are free from Meta. Messages you start cost Meta’s own fee, passed on at cost.",
  },

  faq: [
    {
      q: "How much does it cost?",
      a: "You can start free for up to 15 contacts a month. Starter is $19 a month and Pro is $49, and Autopilot is an add-on for $29 a month on top of either.",
    },
    {
      q: "What is Autopilot?",
      a: "You hand over the kinds of chats you choose, and it answers them on its own, around the clock, in your tone. You set it up by chatting with your AI. No agency, no flowcharts. Switch it off anytime.",
    },
    {
      q: "Which AI do I need?",
      a: "ChatGPT, Claude, Gemini or Grok, on a plan that lets you add connectors. Not sure about yours? We check it with you on a free call.",
    },
    {
      q: "Does my AI app have to stay open?",
      a: "No. Autopilot runs on WhatsAble, around the clock. Your AI is where you ask, check in and change things.",
    },
    {
      q: "Will it send things I didn’t approve?",
      a: "Only in the chats you handed to Autopilot, and only from what you gave it. Everything else goes out when you say so, and discounts and other big calls always come to you.",
    },
    {
      q: "Can I keep using WhatsApp on my phone?",
      a: "Yes. Your number stays in the WhatsApp Business app. You and your AI share it, and chats you answer on your phone stay in sync.",
    },
    {
      q: "Who can see my customers’ messages?",
      a: "Messages run on the official WhatsApp Business API through WhatsAble. Your AI reaches them only through WhatsAble, with the access you give it, and you can disconnect it in one click.",
    },
    {
      q: "Can I message customers who haven’t written lately?",
      a: "Yes, with a template Meta has approved, and only to people who agreed to hear from you. Your AI picks the right template, and we help you set them up.",
    },
    {
      q: "Will my number get banned?",
      a: "WhatsAble runs on the official WhatsApp Business API as a Meta Tech Provider, with no unofficial workarounds. Follow WhatsApp’s policies and your number stays safe, and we help you with that.",
    },
    FAQ.cancel,
  ],

  final: {
    headline: ["Your AI is ready.", "Give it"],
    sub: "Live in minutes. Phone down by dinner.",
  },
};
