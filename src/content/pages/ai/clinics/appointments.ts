import type { LandingPage } from "../../../types";
import { aiTiles } from "../_shared";
import { page as industry, CLINIC_DEMO, CLINIC_VOCAB } from "./index";

/** Use case: appointments. The clinics page, focused on booking. */
export const page: LandingPage = {
  ...industry,
  path: "/ai/clinics/appointments",
  name: "Clinics · Appointments",
  blurb: "Patients book on WhatsApp with an AI that knows your treatments.",
  meta: {
    title: "AI that books clinic appointments on WhatsApp | WhatsAble",
    description: "Patients ask on WhatsApp, an AI answers with your prices and books the appointment. Day and night, from your clinic's number.",
  },
  hero: {
    ...industry.hero,
    badge: "AI books appointments",
    eyebrow: "For clinics and practices",
    headline: "Patients book on WhatsApp. Even at 10 p.m.",
    sub: "It answers questions about treatments and prices, then books the right slot with the right practitioner.",
    variants: {
      aesthetic: { headline: "Turn Instagram DMs into booked treatments.", sub: "Your ad sends them to WhatsApp. The AI answers and books." },
    },
  },
  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "20:31 · answered 09:10", title: "Messages answered the next morning." },
      { mono: "6 messages · 1 appointment", title: "Ping-pong to find a time." },
      { mono: "line 1 · busy", title: "The front desk is stuck on the phone." },
    ],
    close: "Your new assistant fixes all three.",
  },
  useCases: undefined,
  demo: { label: "Try it", title: "Be the patient.", lede: "Tap a question. This is what your patients see.", script: CLINIC_DEMO },
  bento: { ...industry.bento, title: "Books the appointment.\nYou just treat.", tiles: aiTiles(CLINIC_VOCAB, ["book", "remind", "follow"]) },
  final: { headline: "Let patients book while you treat." },
  related: ["/ai/clinics", "/ai/clinics/reminders", "/crm/monday", "/ai"],
};
