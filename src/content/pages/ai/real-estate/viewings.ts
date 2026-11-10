import type { LandingPage } from "../../../types";
import { aiTiles } from "../_shared";
import { page as industry, RE_DEMO, RE_VOCAB } from "./index";

/** Use case: viewings. The real estate page, focused on booking. */
export const page: LandingPage = {
  ...industry,
  path: "/ai/real-estate/viewings",
  name: "Real estate · Viewings",
  blurb: "AI answers the enquiry, qualifies, and books the viewing on WhatsApp.",
  meta: {
    title: "AI that books property viewings on WhatsApp | WhatsAble",
    description: "An AI assistant answers property enquiries on WhatsApp, qualifies the lead and books the viewing. Day and night, from your own number.",
  },
  hero: {
    ...industry.hero,
    badge: "AI books viewings",
    eyebrow: "For estate agents",
    headline: "Viewings booked at 11 p.m. While you sleep.",
    sub: "The AI answers the enquiry, asks your questions and books the slot in your calendar. Then reminds them the day before.",
    variants: {
      noshow: { headline: "Fewer wasted viewings. More serious buyers.", sub: "The AI qualifies first, books second, and reminds them the day before." },
    },
  },
  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "10 messages · 1 time slot", title: "Agreeing a viewing time takes all afternoon." },
      { mono: "“What’s your budget?”", title: "Viewings with people who can’t afford it." },
      { mono: "Saturday · 11:00", title: "Viewing booked. Nobody came." },
    ],
    close: "Your new assistant fixes all three.",
  },
  useCases: undefined,
  demo: { label: "Try it", title: "Book a viewing. Right here.", lede: "Tap a question. This is what your buyers see.", script: RE_DEMO },
  bento: { ...industry.bento, title: "Books the viewing.\nYou just show up.", tiles: aiTiles(RE_VOCAB, ["book", "remind", "follow"]) },
  related: ["/ai/real-estate", "/ai/real-estate/lead-follow-up", "/crm/pipedrive", "/ai"],
};
