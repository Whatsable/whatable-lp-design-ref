import type { LandingPage } from "../../../types";
import { aiTiles } from "../_shared";
import { page as industry, CLINIC_DEMO, CLINIC_VOCAB } from "./index";

/** Use case: no-shows. The clinics page, focused on reminders. */
export const page: LandingPage = {
  ...industry,
  path: "/ai/clinics/reminders",
  name: "Clinics · No-shows",
  blurb: "WhatsApp reminders patients read. Confirm or reschedule in one tap.",
  meta: {
    title: "Cut no-shows with WhatsApp reminders | WhatsAble",
    description: "Appointment reminders on WhatsApp that patients actually read. They confirm or reschedule in the chat, and the AI fills the free slot.",
  },
  hero: {
    ...industry.hero,
    badge: "Reminders + AI",
    eyebrow: "For clinics and practices",
    headline: "Empty chairs, filled again.",
    sub: "Reminders on WhatsApp. Patients confirm or reschedule in one tap. The AI offers the free slot to someone else.",
    variants: {
      sms: { headline: "They ignore SMS. They read WhatsApp.", sub: "Move your reminders to the app your patients open all day." },
      calls: { headline: "Stop calling patients to confirm.", sub: "WhatsApp reminders confirm themselves. You only see the changes." },
    },
  },
  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "reminder call · no answer", title: "Nobody picks up the reminder call." },
      { mono: "cancelled · 08:55", title: "Cancellations at the last minute." },
      { mono: "Thu 17:45 · free", title: "The freed slot stays empty." },
    ],
    close: "Your new assistant fixes all three.",
  },
  useCases: undefined,
  demo: { label: "Try it", title: "Be the patient.", lede: "Tap a question. This is what your patients see.", script: CLINIC_DEMO },
  bento: { ...industry.bento, title: "Every patient reminded.\nEvery slot filled.", tiles: aiTiles(CLINIC_VOCAB, ["remind", "book", "follow"]) },
  midCta: { title: "Fewer no-shows, starting this week.", sub: industry.midCta.sub },
  final: { headline: "Fewer no-shows, starting this week." },
  related: ["/ai/clinics", "/ai/clinics/appointments", "/crm/monday", "/ai"],
};
