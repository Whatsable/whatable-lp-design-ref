import type { LandingPage } from "../../types";
import { AI_CTA, AI_INTEGRATIONS, AI_RESULTS, aiFaq, aiProof, aiSteps, aiTiles, phone, type Vocab } from "./_shared";

/**
 * The general AI page (next week's ads). Layout of the canvas board
 * "Real estate · AI books viewings", with words for any business.
 */

const VOCAB: Vocab = {
  book: {
    label: "Booking",
    title: "Books appointments while you sleep.",
    text: "It sees your free slots, offers two, and books the one they pick.",
    offer: "Thu 10:00 or Fri 16:30?",
    pick: "Friday please",
    week: {
      head: "This week",
      count: "6 bookings",
      slots: [
        { time: "Mon 10:00", label: "Consultation · Ana P." },
        { time: "Tue 14:00", label: "free", state: "free" },
        { time: "Wed 11:30", label: "Fitting · Leo M." },
        { time: "Thu 10:00", label: "Call · Ben O." },
        { time: "Fri 16:30", label: "Sofia R. · consultation", state: "new" },
        { time: "Sat 10:00", label: "free", state: "free" },
        { time: "Sat 12:00", label: "Visit · Ines C." },
      ],
    },
  },
  speed: { title: "Answers in seconds. Even at 22:48." },
  qualify: { title: "Asks your questions. Every time.", qa: [["What do you need?", "Kitchen design"], ["Budget?", "€15k"], ["When?", "This spring"]] },
  remind: { title: "Fewer no-shows.", text: "A reminder the day before. One tap to confirm.", msg: "See you tomorrow at 16:30!", reply: "Confirmed ✓" },
  langs: { title: "Speaks every customer’s language.", items: [{ text: "¿Abren el sábado?" }, { text: "Was kostet das?" }, { text: "هل لديكم موعد؟", rtl: true }, { text: "Do you deliver?" }] },
  follow: { title: "Wakes up quiet leads.", steps: ["no reply · 2 days", "“Still thinking about it?”", "replied · booked Fri 16:30"] },
  crm: {
    tool: "pipedrive",
    items: [
      { title: "WhatsApp · in", text: "Do you have time this week?" },
      { title: "WhatsApp · AI", text: "Qualified: kitchen, €15k" },
      { title: "Booked", text: "Fri 16:30 · consultation", on: true },
      { title: "Reminder sent", text: "Thu 16:30" },
    ],
  },
  hand: {
    title: "You only take the chats that need you.",
    text: "When a customer is ready, or asks for a person, it hands the chat to you, with everything you need to know.",
    card: "Sofia Romero is ready",
    badge: "Hot",
    summary: "Wants a full kitchen redesign this spring. Budget around €15k. Asked about payment in parts.",
    chip: "AI → Ana",
    msg: "Hi Sofia, it’s Ana. Let’s plan your kitchen.",
    button: "Call Sofia",
  },
};

export const page: LandingPage = {
  path: "/ai",
  group: "ai",
  theme: "dark",
  name: "AI assistant",
  blurb: "An AI that answers your WhatsApp, follows up and books. For any business.",
  lockup: "AI assistant",
  meta: {
    title: "An AI assistant for your WhatsApp | WhatsAble",
    description: "An AI assistant answers every WhatsApp message in seconds, qualifies the customer and books the appointment in your calendar. Day and night.",
  },
  cta: AI_CTA,

  hero: {
    badge: "AI assistant",
    eyebrow: "For businesses that sell on WhatsApp",
    headline: "Your WhatsApp, answered by AI.",
    sub: "An AI assistant answers every customer in seconds, follows up and books the appointment in your calendar. Day and night.",
    variants: {
      missed: { headline: "Stop losing customers to slow replies.", sub: "An AI answers in seconds, follows up, and books. You only take the chats that need you." },
      night: { headline: "It’s 11 p.m. Your WhatsApp still answers.", sub: "An AI assistant on your own number. We set it up with you in one call." },
    },
    visual: phone(
      "Sofia Romero",
      "Today · 22:48",
      [
        { from: "them", text: "Hi! Do you have time this week for a kitchen consultation?" },
        { from: "us", text: "Hi Sofia! Yes. Is it a full redesign or a few changes?" },
        { from: "them", text: "Full redesign, budget around 15k" },
        { from: "us", text: "Perfect. Thursday 10:00 or Friday 16:30?" },
        { from: "them", text: "Friday please" },
        { from: "us", text: "Booked! Friday 16:30 at our studio. I’ll send a reminder the day before.", time: "22:50" },
      ],
      [
        { type: "lead", tag: "New lead · from your ad", photo: "studio", title: "Kitchen redesign", sub: "Budget ~€15k · this spring", badge: "Answered in 4 seconds" },
        { type: "booked", tag: "Your calendar", dow: "FRI", day: "13", title: "Consultation · 16:30", where: "Studio Lumen", lines: ["Sofia Romero · full redesign", "Budget · around €15k"] },
      ],
    ),
  },

  proof: aiProof(),

  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "22:48 · new message", title: "You reply the next day. They already went elsewhere." },
      { mono: "“How much is it?”", title: "The same questions, all day long. Instead of selling." },
      { mono: "Friday · 16:30", title: "Appointment booked. Nobody came." },
    ],
    close: "Your new assistant fixes all three.",
  },

  overview: {
    title: "Meet your new assistant",
    lede: "It lives on your WhatsApp number. Your customers just write, like they always do.",
    items: [
      { icon: "chat", title: "Answers", text: "Every message in seconds. In their language." },
      { icon: "list", title: "Qualifies", text: "Asks your questions, every time." },
      { icon: "calendar", title: "Books", text: "Appointments straight into your calendar." },
    ],
    panel: {
      type: "lead",
      tag: "Conversation · handled by AI",
      msgs: [
        { from: "them", text: "Can I pay in parts?" },
        { from: "us", text: "Yes, in up to three payments." },
        { from: "them", text: "Great. We’d like to start in spring." },
        { from: "us", text: "That works. I’ve noted it for Ana." },
      ],
      name: "Sofia Romero",
      sub: "Lead summary · written by AI",
      badge: "Hot",
      fields: [
        ["Looking for", "Kitchen redesign"],
        ["Budget", "around €15k"],
        ["Payment", "In parts"],
        ["Start", "This spring"],
        ["Source", "Instagram ad"],
        ["Booked", "Fri 16:30 ✓"],
      ],
    },
  },

  useCases: {
    label: "Made for your business",
    title: "See it in your industry.",
    items: [
      { path: "/ai/real-estate", icon: "home", title: "Real estate", text: "Answers property enquiries and books viewings." },
      { path: "/ai/clinics", icon: "heart", title: "Clinics", text: "Books appointments and cuts no-shows." },
      { path: "/ai/car-dealers", icon: "car", title: "Car dealers", text: "Qualifies buyers and books test drives." },
    ],
  },

  bento: {
    title: "Your best employee.\nAwake at 3 a.m.",
    lede: "Everything between “How much is it?” and a booked appointment.",
    tiles: aiTiles(VOCAB),
  },

  midCta: { title: "Answer every customer from next week.", sub: "Set up with you in one call · keep your number · rated Excellent on Trustpilot" },

  deep: {
    kind: "timeline",
    label: "One customer, start to finish",
    title: "From ad click to booked.\nIn two minutes.",
    lede: "Example conversation. All of it on WhatsApp, none of it by you.",
    steps: [
      { time: "22:48", title: "Clicks your ad", text: "“Kitchen consultation”" },
      { time: "22:48", title: "Gets an answer", text: "In 4 seconds" },
      { time: "22:49", title: "Qualified", text: "Full redesign · €15k" },
      { time: "22:50", title: "Booked", text: "Fri 16:30, in your calendar", on: true },
      { time: "Thu 16:30", title: "Reminder", text: "Confirmed ✓" },
      { time: "Fri 16:30", title: "You meet Sofia", text: "Your first touch" },
    ],
  },

  integrations: AI_INTEGRATIONS,

  steps: aiSteps({
    lede: "We set it up with you. You just bring your website.",
    teach: "Your website, your prices, your questions, your calendar. We do it together.",
    live: "Your next customer gets answered, and booked.",
    checks: ["What do you need?", "Budget?", "When?", "Calendar · connected", "Website · imported"],
    ask: "Hi, do you have time on Saturday?",
    answer: "Yes! Saturday 10:00 or 12:00?",
    done: "Appointment booked",
  }),

  results: AI_RESULTS,

  faq: aiFaq("customers"),

  final: { headline: "Never miss a customer again." },

  related: ["/ai/real-estate", "/ai/clinics", "/ai/car-dealers", "/crm/pipedrive", "/automation/n8n"],
};
