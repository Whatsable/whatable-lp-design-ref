import type { LandingPage } from "../../../types";
import { aiTiles } from "../_shared";
import { page as industry, CAR_DEMO, CAR_VOCAB } from "./index";

/** Use case: test drives. The car dealer page, focused on booking. */
export const page: LandingPage = {
  ...industry,
  path: "/ai/car-dealers/test-drives",
  name: "Car dealers · Test drives",
  blurb: "From “is it available?” to a booked test drive, in one WhatsApp chat.",
  meta: {
    title: "AI that books test drives on WhatsApp | WhatsAble",
    description: "An AI answers car enquiries on WhatsApp, qualifies the buyer and books the test drive. Your sales team only meets ready buyers.",
  },
  hero: {
    ...industry.hero,
    badge: "AI books test drives",
    eyebrow: "For car dealers",
    headline: "From “still available?” to the driver’s seat.",
    sub: "An AI answers the enquiry in seconds, checks budget and trade-in, and books the test drive.",
    variants: {
      weekend: { headline: "Fill your Saturday with test drives.", sub: "Buyers book on WhatsApp all week. Your AI does the scheduling." },
    },
  },
  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "21:07 · answered 09:00", title: "Leads lost overnight." },
      { mono: "“Just looking”", title: "Test drives with buyers who never buy." },
      { mono: "Saturday · 10:00", title: "Test drive booked. Nobody came." },
    ],
    close: "Your new assistant fixes all three.",
  },
  useCases: undefined,
  demo: { label: "Try it", title: "Book a test drive. Right here.", lede: "Tap a question. This is what your buyers see.", script: CAR_DEMO },
  bento: { ...industry.bento, title: "Books the test drive.\nYou just hand over the keys.", tiles: aiTiles(CAR_VOCAB, ["book", "remind", "follow"]) },
  final: { headline: "Fill your weekend with test drives." },
  related: ["/ai/car-dealers", "/ai/real-estate", "/crm/pipedrive", "/automation/make"],
};
