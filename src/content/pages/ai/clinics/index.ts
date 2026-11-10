import type { ChatDemo, LandingPage } from "../../../types";
import { AI_CTA, AI_INTEGRATIONS, AI_RESULTS, aiFaq, aiProof, aiSteps, aiTiles, phone, type Vocab } from "../_shared";

/** Clinics, in the layout of the canvas board "Real estate · AI books viewings". */

export const CLINIC_DEMO: ChatDemo = {
  title: "Clínica Aura",
  subtitle: "AI assistant",
  opening: [{ from: "us", text: "Hi! I’m Clínica Aura’s assistant. How can I help?", time: "now" }],
  turns: [
    { ask: "How much is a teeth cleaning?", answer: [{ from: "us", text: "A professional cleaning is €75 and takes about 45 minutes. New patients get a free check-up with it.", time: "now" }] },
    { ask: "Can I book for next week?", answer: [{ from: "us", text: "Sure! Here’s what’s free:", kind: "slots", options: ["Mon 09:30", "Wed 13:00", "Thu 17:45"], time: "now" }] },
    {
      ask: "I have a lot of pain right now",
      answer: [
        { from: "us", text: "I’m sorry to hear that. I’ve alerted our team, someone will call you in the next few minutes.", time: "now" },
        { from: "sys", text: "Reception got an urgent notification" },
      ],
    },
  ],
  outro: "Answered, booked, reminded. While your front desk cared for patients.",
};

export const CLINIC_VOCAB: Vocab = {
  book: {
    label: "Booking",
    title: "Books appointments after closing.",
    text: "It sees your free slots by treatment and practitioner, offers two, and books the one they pick.",
    offer: "Wed 13:00 or Thu 17:45?",
    pick: "Wednesday please",
    week: {
      head: "This week · Dr. Ruiz",
      count: "14 patients",
      slots: [
        { time: "Mon 09:30", label: "Cleaning · Paco G." },
        { time: "Mon 11:00", label: "free", state: "free" },
        { time: "Tue 10:00", label: "Check-up · Julia B." },
        { time: "Tue 16:00", label: "Implant · Omar S." },
        { time: "Wed 13:00", label: "Marta V. · whitening", state: "new" },
        { time: "Thu 17:45", label: "free", state: "free" },
        { time: "Fri 09:00", label: "Cleaning · Ines C." },
      ],
    },
  },
  speed: { title: "Answers in seconds. Even at 21:30." },
  qualify: { title: "Asks the right questions first.", qa: [["New patient?", "Yes"], ["Treatment?", "Whitening"], ["Insurance?", "Private"]] },
  remind: { title: "Fewer no-shows.", text: "A reminder the day before. One tap to confirm or move it.", msg: "Reminder: whitening tomorrow at 13:00.", reply: "Confirmed ✓" },
  langs: { title: "Speaks every patient’s language.", items: [{ text: "¿Cuánto cuesta?" }, { text: "Haben Sie morgen Zeit?" }, { text: "هل يوجد موعد اليوم؟", rtl: true }, { text: "Do you take walk-ins?" }] },
  follow: { title: "Brings patients back.", steps: ["last visit · 6 months", "“Time for your check-up?”", "replied · booked Tue 10:00"] },
  crm: {
    tool: "monday",
    items: [
      { title: "WhatsApp · in", text: "Do you do whitening?" },
      { title: "WhatsApp · AI", text: "New patient · whitening" },
      { title: "Appointment booked", text: "Wed 13:00 · Dr. Ruiz", on: true },
      { title: "Reminder sent", text: "Tue 13:00" },
    ],
  },
  hand: {
    title: "Your team takes the chats that need a person.",
    text: "Pain, complaints, anything medical: the AI hands over at once, with the full story.",
    card: "Paco Gil needs a call",
    badge: "Urgent",
    summary: "Toothache since last night. Existing patient, Dr. Ruiz. Asked for the earliest slot today.",
    chip: "AI → Reception",
    msg: "Hi Paco, it’s Lucía from reception. Can you come at 10:30?",
    button: "Call Paco",
  },
};

export const page: LandingPage = {
  path: "/ai/clinics",
  group: "ai",
  theme: "light",
  concept: "a",
  name: "Clinics",
  blurb: "AI answers patients on WhatsApp, books appointments and cuts no-shows.",
  lockup: "for clinics",
  meta: {
    title: "AI receptionist for clinics on WhatsApp | WhatsAble",
    description: "An AI answers patients on WhatsApp in seconds, books appointments in your calendar and sends reminders that cut no-shows.",
  },
  cta: AI_CTA,

  hero: {
    badge: "AI assistant",
    eyebrow: "For clinics and practices",
    headline: "Your WhatsApp books the appointments.",
    sub: "An AI assistant answers every patient in seconds, books the right slot and sends the reminder. Even after closing.",
    variants: {
      noshow: { headline: "Fewer no-shows. Without a single reminder call.", sub: "Patients confirm on WhatsApp. Cancellations free the slot for someone else." },
      phone: { headline: "Your phone rings less. Your calendar fills up.", sub: "Patients book on WhatsApp with an AI that knows your prices and hours." },
    },
    visual: phone(
      "Marta Vidal",
      "Today · 20:31",
      [
        { from: "them", text: "Hi, do you do teeth whitening?" },
        { from: "us", text: "We do! In-clinic whitening is €290, about 60 minutes. Are you a new patient?" },
        { from: "them", text: "Yes, first time" },
        { from: "us", text: "Welcome! Next week: Wed 13:00 or Thu 17:45?" },
        { from: "them", text: "Wednesday please" },
        { from: "us", text: "Booked! Wednesday 13:00 with Dr. Ruiz. I’ll send a reminder the day before.", time: "20:33" },
      ],
      [
        { type: "lead", tag: "New patient · from Instagram", photo: "clinic", title: "Whitening · in-clinic", sub: "€290 · 60 min · Dr. Ruiz", badge: "Answered in 4 seconds" },
        { type: "booked", tag: "Your calendar", dow: "WED", day: "18", title: "Whitening · 13:00", where: "Clínica Aura · Room 2", lines: ["Marta Vidal · new patient", "Reminder · Tue 13:00"] },
      ],
    ),
  },

  proof: aiProof("+ your booking system", ["facebook", "monday", "pipedrive", "attio"]),

  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "20:31 · new message", title: "You answer the next morning. They booked elsewhere." },
      { mono: "“How much is a cleaning?”", title: "The same questions, all day long. Instead of patients." },
      { mono: "Wednesday · 13:00", title: "Appointment booked. Chair empty." },
    ],
    close: "Your new assistant fixes all three.",
  },

  overview: {
    title: "Meet your new receptionist",
    lede: "It lives on your WhatsApp number. Your patients just write, like they always do.",
    items: [
      { icon: "chat", title: "Answers", text: "Prices, hours and treatments, in seconds." },
      { icon: "list", title: "Qualifies", text: "New or existing, treatment, practitioner." },
      { icon: "calendar", title: "Books", text: "Appointments straight into your calendar." },
    ],
    panel: {
      type: "lead",
      tag: "Conversation · handled by AI",
      msgs: [
        { from: "them", text: "Does whitening hurt?" },
        { from: "us", text: "Most patients feel little or nothing. Dr. Ruiz checks first." },
        { from: "them", text: "Ok. Can I pay in two parts?" },
        { from: "us", text: "Yes, I’ve noted it for reception." },
      ],
      name: "Marta Vidal",
      sub: "Patient summary · written by AI",
      badge: "New",
      fields: [
        ["Patient", "New"],
        ["Treatment", "Whitening"],
        ["Practitioner", "Dr. Ruiz"],
        ["Payment", "Two parts"],
        ["Language", "Spanish"],
        ["Appointment", "Wed 13:00 ✓"],
      ],
    },
  },

  useCases: {
    label: "Pick your use case",
    title: "Start with one job.",
    items: [
      { path: "/ai/clinics/appointments", icon: "calendar", title: "Book appointments", text: "Patients ask, the AI answers and books the slot." },
      { path: "/ai/clinics/reminders", icon: "bell", title: "Cut no-shows", text: "Reminders on WhatsApp. Confirm or reschedule in one tap." },
    ],
  },

  bento: {
    title: "Your best receptionist.\nAwake at 3 a.m.",
    lede: "Everything between “How much is it?” and a patient in the chair.",
    tiles: aiTiles(CLINIC_VOCAB),
  },

  midCta: { title: "Fill more chairs from next week.", sub: "Set up with you in one call · keep your number · rated Excellent on Trustpilot" },

  deep: {
    kind: "timeline",
    label: "One patient, start to finish",
    title: "From first message to the chair.\nIn two minutes.",
    lede: "Example conversation. All of it on WhatsApp, none of it by your front desk.",
    steps: [
      { time: "20:31", title: "Writes on WhatsApp", text: "“Do you do whitening?”" },
      { time: "20:31", title: "Gets an answer", text: "In 4 seconds" },
      { time: "20:32", title: "Qualified", text: "New patient · whitening" },
      { time: "20:33", title: "Appointment booked", text: "Wed 13:00, in your calendar", on: true },
      { time: "Tue 13:00", title: "Reminder", text: "Confirmed ✓" },
      { time: "Wed 13:00", title: "Marta arrives", text: "Your first touch" },
    ],
  },

  integrations: AI_INTEGRATIONS,

  steps: aiSteps({
    lede: "We set it up with you. You just bring your price list.",
    teach: "Your treatments, prices, hours and calendar. We do it together.",
    live: "Your next patient gets answered, and booked.",
    checks: ["New or existing patient?", "Which treatment?", "Preferred practitioner?", "Calendar · connected", "Price list · imported"],
    ask: "Hi, can I book a cleaning?",
    answer: "Of course! Mon 09:30 or Wed 13:00?",
    done: "Appointment booked",
  }),

  results: AI_RESULTS,

  faq: aiFaq("patients"),

  final: { headline: "Never miss a patient again." },

  related: ["/ai", "/ai/real-estate", "/ai/car-dealers", "/crm/monday"],
};
