import type { ChatDemo, LandingPage } from "../../../types";
import { AI_CTA, AI_INTEGRATIONS, AI_RESULTS, aiFaq, aiProof, aiSteps, aiTiles, phone, type Vocab } from "../_shared";

/**
 * The canvas board "Real estate · AI books viewings", word for word.
 * The interactive demo and the use-case links are additions (see proposals).
 */

export const RE_DEMO: ChatDemo = {
  title: "Casa Norte Realty",
  subtitle: "AI assistant",
  opening: [
    { from: "them", text: "Hi! Is the 2-bed flat on Calle Mayor still available?", time: "23:14" },
    { from: "us", text: "Hi! Yes, it is. €385,000, 84 m², balcony. Are you looking to buy?", time: "23:14" },
  ],
  turns: [
    { ask: "Can I see it on Saturday?", answer: [{ from: "us", text: "Yes! Pick a time:", kind: "slots", options: ["Sat 11:00", "Sat 13:00"], time: "now" }] },
    { ask: "Does it have parking?", answer: [{ from: "us", text: "Yes, one space in the garage, included in the price.", time: "now" }] },
    {
      ask: "Is the price negotiable?",
      answer: [
        { from: "us", text: "Good question for Marta, our agent. I’ve passed it on, she’ll reply here shortly.", time: "now" },
        { from: "sys", text: "Marta got a notification on her phone" },
      ],
    },
  ],
  outro: "Answered, qualified, booked. Before your agent woke up.",
};

export const RE_VOCAB: Vocab = {
  book: {
    label: "Booking",
    title: "Books viewings while you sleep.",
    text: "It sees your free slots, offers two, and books the one they pick.",
    offer: "Thu 17:00 or Sat 11:00?",
    pick: "Sat 11:00 please",
    week: {
      head: "This week",
      count: "5 viewings",
      slots: [
        { time: "Mon 10:00", label: "Viewing · Calle Sol 4" },
        { time: "Tue 18:00", label: "free", state: "free" },
        { time: "Wed 12:30", label: "Viewing · Av. Mar 18" },
        { time: "Thu 17:00", label: "Viewing · Calle Luna 2" },
        { time: "Fri 09:00", label: "free", state: "free" },
        { time: "Sat 11:00", label: "Lena Park · Calle Mayor 12", state: "new" },
        { time: "Sat 13:00", label: "Viewing · Plaza Nueva 7" },
      ],
    },
  },
  speed: { title: "Answers in seconds. Even at 23:14." },
  qualify: { title: "Asks your questions. Every time.", qa: [["Buy or rent?", "Buy"], ["Budget?", "€400k"], ["Mortgage?", "Pre-approved"]] },
  remind: { title: "Fewer no-shows.", text: "A reminder the day before. One tap to confirm.", msg: "See you tomorrow at 11:00!", reply: "Confirmed ✓" },
  langs: { title: "Speaks every buyer’s language.", items: [{ text: "¿Tiene terraza?" }, { text: "Hat sie Parkplatz?" }, { text: "هل الشقة متاحة؟", rtl: true }, { text: "Is it pet friendly?" }] },
  follow: { title: "Wakes up quiet leads.", steps: ["no reply · 2 days", "“Still looking? New flat just in.”", "replied · viewing booked"] },
  crm: {
    tool: "pipedrive",
    items: [
      { title: "WhatsApp · in", text: "Is it still available?" },
      { title: "WhatsApp · AI", text: "Qualified: buy, €400k" },
      { title: "Viewing booked", text: "Sat 11:00 · Calle Mayor 12", on: true },
      { title: "Reminder sent", text: "Fri 11:00" },
    ],
  },
  hand: {
    title: "You only take the calls that close.",
    text: "When a buyer is ready, it hands the chat to you, with everything you need to know.",
    card: "Lena Park is ready",
    badge: "Hot",
    summary: "Viewed Calle Mayor 12 on Saturday. Wants to make an offer. Pre-approved up to €400k. Needs parking.",
    chip: "AI → Marta",
    msg: "Hi Lena, it’s Marta. Let’s talk about your offer.",
    button: "Call Lena",
  },
};

export const page: LandingPage = {
  path: "/ai/real-estate",
  group: "ai",
  theme: "dark",
  name: "Real estate",
  blurb: "AI answers property enquiries on WhatsApp and books viewings.",
  lockup: "for real estate",
  meta: {
    title: "AI assistant for real estate on WhatsApp | WhatsAble",
    description: "An AI assistant answers every property enquiry on WhatsApp in seconds, qualifies the buyer and books the viewing in your calendar. Day and night.",
  },
  cta: AI_CTA,

  hero: {
    badge: "AI assistant",
    eyebrow: "For real estate agents",
    headline: "Your WhatsApp books the viewings.",
    sub: "An AI assistant answers every property enquiry in seconds, qualifies the buyer and books the viewing in your calendar. Day and night.",
    variants: {
      speed: { headline: "Answer property leads before the agency next door.", sub: "An AI replies on WhatsApp in seconds, qualifies the buyer and books the viewing. Even at 11 p.m." },
    },
    visual: phone(
      "Lena Park",
      "Today · 23:14",
      [
        { from: "them", text: "Hi! Is the 2-bed flat on Calle Mayor still available?" },
        { from: "us", text: "Hi Lena! Yes, it is. Are you looking to buy, and is your mortgage already approved?" },
        { from: "them", text: "Buying. Pre-approved up to 400k." },
        { from: "us", text: "Perfect. Viewings this week: Thu 17:00 or Sat 11:00?" },
        { from: "them", text: "Sat 11:00 works" },
        { from: "us", text: "Booked! Saturday 11:00 at Calle Mayor 12. I’ll send a reminder the day before.", time: "23:17" },
      ],
      [
        { type: "lead", tag: "New lead · from your ad", photo: "house", title: "2-bed flat · Calle Mayor 12", sub: "€385,000 · 84 m² · balcony", badge: "Answered in 4 seconds" },
        { type: "booked", tag: "Your calendar", dow: "SAT", day: "14", title: "Viewing · 11:00", where: "Calle Mayor 12", lines: ["Lena Park · buying", "Pre-approved · up to €400k"] },
      ],
    ),
  },

  proof: aiProof(),

  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "22:40 · new enquiry", title: "You reply at 8:10. They already booked with another agent." },
      { mono: "“Is it still available?”", title: "The same questions, all day long. Instead of selling." },
      { mono: "Saturday · 11:00", title: "Viewing booked. Nobody came." },
    ],
    close: "Your new assistant fixes all three.",
  },

  overview: {
    title: "Meet your new assistant",
    lede: "It lives on your WhatsApp number. Your leads just write, like they always do.",
    items: [
      { icon: "chat", title: "Answers", text: "Every enquiry in seconds. In their language." },
      { icon: "list", title: "Qualifies", text: "Budget, area, timing, financing." },
      { icon: "calendar", title: "Books", text: "Viewings straight into your calendar." },
    ],
    panel: {
      type: "lead",
      tag: "Conversation · handled by AI",
      msgs: [
        { from: "them", text: "Does it have parking?" },
        { from: "us", text: "Yes, one space in the garage, included in the price." },
        { from: "them", text: "Great. We want to move in by March." },
        { from: "us", text: "That works. I’ve noted it for your agent." },
      ],
      name: "Lena Park",
      sub: "Lead summary · written by AI",
      badge: "Hot",
      fields: [
        ["Looking to", "Buy"],
        ["Budget", "up to €400k"],
        ["Financing", "Pre-approved ✓"],
        ["Move-in", "By March"],
        ["Must have", "Parking"],
        ["Viewing", "Sat 11:00 ✓"],
      ],
    },
  },

  useCases: {
    label: "Pick your use case",
    title: "Start with one job.",
    items: [
      { path: "/ai/real-estate/viewings", icon: "calendar", title: "Book viewings", text: "From “is it available?” to a booked viewing, in one chat." },
      { path: "/ai/real-estate/lead-follow-up", icon: "repeat", title: "Follow up every lead", text: "Portal and ad leads answered in seconds, chased until they reply." },
    ],
  },

  bento: {
    title: "Your best agent.\nAwake at 3 a.m.",
    lede: "Everything between “Is it still available?” and a signed offer.",
    tiles: aiTiles(RE_VOCAB),
  },

  midCta: { title: "Book more viewings from next week.", sub: "Set up with you in one call · keep your number · rated Excellent on Trustpilot" },

  deep: {
    kind: "timeline",
    label: "One lead, start to finish",
    title: "From ad click to viewing.\nIn three minutes.",
    lede: "Example conversation. All of it on WhatsApp, none of it by you.",
    steps: [
      { time: "23:14", title: "Clicks your ad", text: "“2-bed flat, Calle Mayor”" },
      { time: "23:14", title: "Gets an answer", text: "In 4 seconds" },
      { time: "23:16", title: "Qualified", text: "Buy · €400k · pre-approved" },
      { time: "23:17", title: "Viewing booked", text: "Sat 11:00, in your calendar", on: true },
      { time: "Fri 11:00", title: "Reminder", text: "Confirmed ✓" },
      { time: "Sat 11:00", title: "You meet Lena", text: "Your first touch" },
    ],
  },

  integrations: AI_INTEGRATIONS,

  steps: aiSteps({
    lede: "We set it up with you. You just bring your listings.",
    teach: "Your listings, your questions, your calendar. We do it together.",
    live: "Your next enquiry gets answered, and booked.",
    checks: ["Buy or rent?", "Budget and area?", "Mortgage approved?", "Calendar · connected", "32 listings · imported"],
    ask: "Hi, can I see the flat on Calle Sol?",
    answer: "Of course! Thu 17:00 or Sat 11:00?",
    done: "Viewing booked",
  }),

  results: AI_RESULTS,

  faq: aiFaq("leads"),

  final: { headline: "Never miss a viewing again." },

  related: ["/ai", "/ai/clinics", "/ai/car-dealers", "/crm/pipedrive"],
};
