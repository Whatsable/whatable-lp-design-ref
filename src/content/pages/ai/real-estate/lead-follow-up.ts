import type { LandingPage } from "../../../types";
import { aiTiles } from "../_shared";
import { page as industry, RE_DEMO, RE_VOCAB } from "./index";

/** Use case: lead follow-up. The real estate page, focused on chasing ad and portal leads. */
export const page: LandingPage = {
  ...industry,
  path: "/ai/real-estate/lead-follow-up",
  name: "Real estate · Lead follow-up",
  blurb: "Every ad and portal lead gets a WhatsApp in seconds, and a nudge until they reply.",
  meta: {
    title: "Follow up every property lead on WhatsApp | WhatsAble",
    description: "Facebook and portal leads get a WhatsApp in seconds. The AI follows up until they reply, qualifies them and books the viewing.",
  },
  hero: {
    ...industry.hero,
    badge: "AI follows up",
    eyebrow: "For estate agents",
    headline: "Every property lead, on WhatsApp in seconds.",
    sub: "Ad and portal leads get a message right away. The AI follows up until they answer, then books the viewing.",
    variants: {
      ads: { headline: "Your Facebook leads, answered before they scroll on.", sub: "A WhatsApp in seconds. A nudge until they reply. A viewing at the end." },
      cold: { headline: "Stop letting property leads go cold.", sub: "The AI follows up on WhatsApp until they answer. It stops the moment they do." },
    },
  },
  problem: {
    label: "Sound familiar?",
    style: "cards",
    items: [
      { mono: "3 calls · no answer", title: "You call the lead. They never pick up." },
      { mono: "1 message · then silence", title: "One reply, then the lead goes cold." },
      { mono: "follow-up · sent anyway", title: "A nudge after they already answered." },
    ],
    close: "Your new assistant fixes all three.",
  },
  useCases: undefined,
  demo: { label: "Try it", title: "Be the lead.", lede: "Tap a question. This is what your leads see.", script: RE_DEMO },
  bento: { ...industry.bento, title: "Every lead answered.\nEvery lead followed up.", tiles: aiTiles(RE_VOCAB, ["follow", "book", "remind"]) },
  midCta: { title: "Answer every lead from next week.", sub: industry.midCta.sub },
  final: { headline: "Every lead deserves a reply." },
  related: ["/ai/real-estate", "/ai/real-estate/viewings", "/automation/zapier", "/ai"],
};
