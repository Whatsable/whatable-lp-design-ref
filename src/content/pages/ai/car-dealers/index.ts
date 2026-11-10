import type { ChatDemo, LandingPage } from "../../../types";
import { AI_CTA, AI_INTEGRATIONS, AI_RESULTS, aiFaq, aiProof, aiSteps, aiTiles, phone, type Vocab } from "../_shared";

/** Car dealers, in the layout of the canvas board "Real estate · AI books viewings". */

export const CAR_DEMO: ChatDemo = {
  title: "Norte Motors",
  subtitle: "AI assistant",
  opening: [
    { from: "them", text: "Hi, is the white Tiguan from the ad still there?", time: "21:07" },
    { from: "us", text: "Yes! 2022 Tiguan, 38,000 km, automatic. €27,900.", time: "21:07" },
  ],
  turns: [
    { ask: "Can I test drive it?", answer: [{ from: "us", text: "Of course. Bring your licence. Pick a time:", kind: "slots", options: ["Sat 10:00", "Sat 12:30", "Mon 17:00"], time: "now" }] },
    { ask: "Do you take trade-ins?", answer: [{ from: "us", text: "We do. Send me the make, year and km of your car and a photo, and we’ll give you an estimate.", time: "now" }] },
    {
      ask: "What’s your best price?",
      answer: [
        { from: "us", text: "Let me get Javier from sales for that, he’ll write you here shortly.", time: "now" },
        { from: "sys", text: "Javier got a notification on his phone" },
      ],
    },
  ],
  outro: "Answered, qualified, booked. Before the showroom opened.",
};

export const CAR_VOCAB: Vocab = {
  book: {
    label: "Booking",
    title: "Books test drives while you sleep.",
    text: "It sees free slots per car and salesperson, offers two, and books the one they pick.",
    offer: "Sat 10:00 or Sat 12:30?",
    pick: "Sat 10:00 please",
    week: {
      head: "This week",
      count: "9 test drives",
      slots: [
        { time: "Thu 17:00", label: "Golf GTI · Ana R." },
        { time: "Thu 18:30", label: "free", state: "free" },
        { time: "Fri 16:00", label: "T-Roc · Sam K." },
        { time: "Fri 18:00", label: "free", state: "free" },
        { time: "Sat 10:00", label: "Carlos M. · Tiguan", state: "new" },
        { time: "Sat 12:30", label: "Polo · Lea M." },
        { time: "Mon 17:00", label: "Passat · Ben O." },
      ],
    },
  },
  speed: { title: "First to answer wins. Even at 21:07." },
  qualify: { title: "Asks your questions. Every time.", qa: [["Cash or finance?", "Finance"], ["Trade-in?", "2015 Golf"], ["Budget?", "€30k"]] },
  remind: { title: "Fewer no-shows.", text: "A reminder the day before, with the address.", msg: "See you tomorrow at 10:00 for the Tiguan. Bring your licence!", reply: "Confirmed ✓" },
  langs: { title: "Speaks every buyer’s language.", items: [{ text: "¿Sigue disponible?" }, { text: "Ist der noch da?" }, { text: "هل السيارة متاحة؟", rtl: true }, { text: "Any service history?" }] },
  follow: { title: "Wakes up quiet buyers.", steps: ["no reply · 2 days", "“Still looking? Price just dropped.”", "replied · test drive booked"] },
  crm: {
    tool: "pipedrive",
    items: [
      { title: "WhatsApp · in", text: "Is the Tiguan still there?" },
      { title: "WhatsApp · AI", text: "Finance · trade-in Golf" },
      { title: "Test drive booked", text: "Sat 10:00 · Tiguan", on: true },
      { title: "Reminder sent", text: "Fri 10:00" },
    ],
  },
  hand: {
    title: "Your salesperson meets a ready buyer.",
    text: "Price talk and offers go to your team, with the full story: car, budget, trade-in.",
    card: "Carlos Méndez is ready",
    badge: "Hot",
    summary: "Drove the Tiguan on Saturday. Wants an offer. Trade-in: 2015 Golf. Financing over 48 months.",
    chip: "AI → Javier",
    msg: "Hi Carlos, it’s Javier. Let’s talk numbers on the Tiguan.",
    button: "Call Carlos",
  },
};

export const page: LandingPage = {
  path: "/ai/car-dealers",
  group: "ai",
  theme: "dark",
  concept: "c",
  name: "Car dealers",
  blurb: "AI answers stock questions on WhatsApp and books test drives.",
  lockup: "for car dealers",
  meta: {
    title: "AI sales assistant for car dealers on WhatsApp | WhatsAble",
    description: "An AI that knows your stock answers buyers on WhatsApp in seconds, qualifies them and books the test drive.",
  },
  cta: AI_CTA,

  hero: {
    badge: "AI assistant",
    eyebrow: "For car dealers",
    headline: "Your WhatsApp books the test drives.",
    sub: "An AI assistant answers every car enquiry in seconds, qualifies the buyer and books the test drive. Day and night.",
    variants: {
      leads: { headline: "Your ad leads, answered while they’re still on the couch.", sub: "The AI replies in seconds, qualifies and books the test drive." },
    },
    visual: phone(
      "Carlos Méndez",
      "Today · 21:07",
      [
        { from: "them", text: "Hi! Is the white Tiguan still for sale?" },
        { from: "us", text: "It is! 2022, 38,000 km, automatic. Paying cash or with finance?" },
        { from: "them", text: "Finance, and I’d trade in my Golf." },
        { from: "us", text: "Perfect. Test drive: Sat 10:00 or Sat 12:30?" },
        { from: "them", text: "Sat 10:00" },
        { from: "us", text: "Booked! Saturday 10:00. Bring your licence, I’ll remind you the day before.", time: "21:09" },
      ],
      [
        { type: "lead", tag: "New lead · from your ad", photo: "car", title: "VW Tiguan 2022 · white", sub: "€27,900 · 38,000 km · automatic", badge: "Answered in 4 seconds" },
        { type: "booked", tag: "Your calendar", dow: "SAT", day: "14", title: "Test drive · 10:00", where: "Norte Motors · Calle 5", lines: ["Carlos Méndez · finance", "Trade-in · 2015 Golf"] },
      ],
    ),
  },

  proof: aiProof("+ your stock list"),

  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "21:07 · new enquiry", title: "You reply at 9:00. They bought from the dealer next door." },
      { mono: "“Is it still available?”", title: "The same questions, all day long. Instead of selling." },
      { mono: "Saturday · 10:00", title: "Test drive booked. Nobody came." },
    ],
    close: "Your new assistant fixes all three.",
  },

  overview: {
    title: "Meet your new salesperson",
    lede: "It lives on your WhatsApp number. Your buyers just write, like they always do.",
    items: [
      { icon: "chat", title: "Answers", text: "Price, km and extras, from your stock." },
      { icon: "list", title: "Qualifies", text: "Budget, trade-in, financing." },
      { icon: "calendar", title: "Books", text: "Test drives straight into your calendar." },
    ],
    panel: {
      type: "lead",
      tag: "Conversation · handled by AI",
      msgs: [
        { from: "them", text: "Does it have a tow bar?" },
        { from: "us", text: "Yes, factory fitted, and a full service history." },
        { from: "them", text: "Can I pay over 4 years?" },
        { from: "us", text: "Yes. I’ve noted it for Javier." },
      ],
      name: "Carlos Méndez",
      sub: "Lead summary · written by AI",
      badge: "Hot",
      fields: [
        ["Car", "Tiguan 2022"],
        ["Budget", "up to €30k"],
        ["Payment", "Finance · 48 mo"],
        ["Trade-in", "2015 Golf"],
        ["Must have", "Tow bar"],
        ["Test drive", "Sat 10:00 ✓"],
      ],
    },
  },

  useCases: {
    label: "Pick your use case",
    title: "Start with test drives.",
    items: [{ path: "/ai/car-dealers/test-drives", icon: "car", title: "Book test drives", text: "From “is it available?” to a booked test drive, in one chat." }],
  },

  bento: {
    title: "Your best salesperson.\nAwake at 3 a.m.",
    lede: "Everything between “Is it still available?” and a signed contract.",
    tiles: aiTiles(CAR_VOCAB),
  },

  midCta: { title: "Book more test drives from next week.", sub: "Set up with you in one call · keep your number · rated Excellent on Trustpilot" },

  deep: {
    kind: "timeline",
    label: "One buyer, start to finish",
    title: "From ad click to test drive.\nIn two minutes.",
    lede: "Example conversation. All of it on WhatsApp, none of it by your team.",
    steps: [
      { time: "21:07", title: "Clicks your ad", text: "“White Tiguan 2022”" },
      { time: "21:07", title: "Gets an answer", text: "In 4 seconds" },
      { time: "21:08", title: "Qualified", text: "Finance · trade-in Golf" },
      { time: "21:09", title: "Test drive booked", text: "Sat 10:00, in your calendar", on: true },
      { time: "Fri 10:00", title: "Reminder", text: "Confirmed ✓" },
      { time: "Sat 10:00", title: "You meet Carlos", text: "Your first touch" },
    ],
  },

  integrations: AI_INTEGRATIONS,

  steps: aiSteps({
    lede: "We set it up with you. You just bring your stock list.",
    teach: "Your stock, your questions, your calendar. We do it together.",
    live: "Your next enquiry gets answered, and booked.",
    checks: ["Cash or finance?", "Trade-in?", "Budget?", "Calendar · connected", "64 cars · imported"],
    ask: "Hi, can I test drive the Polo?",
    answer: "Of course! Sat 12:30 or Mon 17:00?",
    done: "Test drive booked",
  }),

  results: {
    ...AI_RESULTS,
    title: "Already selling cars on WhatsApp",
    stats: [
      { value: "108,000", label: "messages handled by one car dealer’s AI sales assistant." },
      { value: "3%", label: "of chats needed a human. The AI handled the rest." },
      { value: "27 min", label: "from first message to a booked, paid consultation. A legal advisory firm." },
    ],
  },

  faq: aiFaq("buyers"),

  final: { headline: "Never miss a buyer again." },

  related: ["/ai", "/ai/real-estate", "/ai/clinics", "/crm/pipedrive"],
};
