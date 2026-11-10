import type { Faq, Testimonial } from "./types";

/**
 * Facts every page can reuse. Each one is taken from whatsable.app
 * (src/content in whatsable-landing) or from Axel's customer data doc.
 * Change a fact here and every page updates.
 */

export const LINKS = {
  /** Signup / console. UTM and page params are added at click time. */
  signup: "https://notifyer.whatsable.app/",
  demo: "https://tidycal.com/axelmeta/whatsapp-notifications-by-whatsable-websitehome",
  docs: "https://docs.whatsable.app",
  trustpilot: "https://www.trustpilot.com/review/whatsable.app",
  site: "https://whatsable.app",
  pricing: "https://whatsable.app/pricing",
  privacy: "https://whatsable.app/privacy",
  terms: "https://whatsable.app/terms",
  pipedriveMarketplace:
    "https://www.pipedrive.com/en/marketplace/app/whats-able-whats-app-automation-with-pipedrive-ai/3be2f03344cc1c9f",
  n8nNode: "https://www.npmjs.com/package/n8n-nodes-whatsable",
};

export const FACTS = {
  businesses: "1,000+",
  delivery: "99.2%",
  setup: "6 min",
  trialDays: 7,
  proPrice: "$49",
  proContacts: "500",
  overage: "$13 per extra 100 contacts",
  setupValue: "$600",
  rating: "4.8",
  reviews: "69",
  replied: "85%",
};

/** Risk reversal under every CTA (Concept B wording) */
export const TRIAL_NOTE = "No Meta developer account · free setup call · cancel anytime";
export const CALL_NOTE = "Set up with you in one call · keep your number · cancel anytime";

/** Real Trustpilot reviews (names as published on whatsable.app) */
export const QUOTES: Record<string, Testimonial> = {
  stanley: {
    quote: "In less than 24 hours, our business WhatsApp was fully automated and working exactly the way we needed it.",
    name: "Stanley B.",
    role: "Stanbert LLC, Texas",
  },
  mayra: {
    quote: "I've used it twice with Make and it was easy to set up and it worked.",
    name: "Mayra Vicente",
    role: "Customer, Spain",
  },
  luka: {
    quote: "They helped me instantly, 30 minutes later I hopped on a call with the founder and he solved my problem within 3 minutes.",
    name: "Luka Scuric",
    role: "Customer, Germany",
  },
  jordan: {
    quote: "This tool is great, not only from a functionality perspective but the founder and support have been absolutely amazing, 1 minute answer times and clear help.",
    name: "Jordan Quinlan",
    role: "Customer, Spain",
  },
  giovanna: {
    quote: "Axel and his team helped me SO much with Zapier and my automations, even problems that weren't related to Whatsable.",
    name: "Giovanna Vaz",
    role: "Customer, Spain",
  },
  omar: {
    quote: "The software itself is user-friendly and very easy to set up, even if you're not super tech-savvy.",
    name: "Omar Malik",
    role: "Customer, Italy",
  },
  max: {
    quote: "Great support. Made product work within 15 mins.",
    name: "Max Keur",
    role: "Customer, Netherlands",
  },
  german: {
    quote: "Great product, easy to integrate and good customer support!",
    name: "German Peralta",
    role: "Customer, US",
  },
  mathyas: {
    quote: "Since we use a lot of WhatsApp for our business it was critical, the support team was great.",
    name: "Mathyas Lopez",
    role: "Customer, Germany",
  },
};

/** FAQs every page can append */
export const FAQ: Record<string, Faq> = {
  number: {
    q: "Can I keep my WhatsApp number?",
    a: "Yes. You connect your own number through Meta. You can keep using the WhatsApp Business app on your phone at the same time.",
  },
  ban: {
    q: "Will my number get banned?",
    a: "WhatsAble runs on the official WhatsApp Business API. We are a Meta Tech Provider, so there are no unofficial workarounds that put your number at risk.",
  },
  meta: {
    q: "Do I need a Meta developer account?",
    a: "No. Meta’s official signup opens from WhatsAble in one click, and we run the API for you.",
  },
  app: {
    q: "Can I keep using the WhatsApp Business app?",
    a: "Yes. Your number stays on your phone. Messages you send from the app show up in WhatsAble too.",
  },
  freeform: {
    q: "When can I send free-form messages instead of templates?",
    a: "For 24 hours after someone writes to you. Outside that window, you start with a template Meta has approved. WhatsAble shows you which one applies.",
  },
  cost: {
    q: "What will I pay, Meta fees included?",
    a: "Pro is $49 a month for 500 contacts, unlimited messages. Meta charges its message fees at cost, with 0% markup from us. Pro starts with 7 days free.",
  },
  cancel: {
    q: "Can I cancel anytime?",
    a: "Yes. Monthly plans, no contract. Cancel in your account in two clicks.",
  },
  price: {
    q: "What does it cost?",
    a: "Pro starts at $49 a month for 500 contacts, with unlimited messages. Meta charges its own message fees at cost. We add 0% markup. Pro starts with 7 days free.",
  },
  setup: {
    q: "Do you help me set it up?",
    a: "Yes. Pro and Agency include free setup help, up to 3 hours with our team (worth $600). Most people are live after one call.",
  },
  window: {
    q: "What is the 24-hour rule?",
    a: "WhatsApp lets you reply freely for 24 hours after a customer writes to you. To start a conversation or write later, you send a template Meta has approved. WhatsAble shows you which one applies.",
  },
  numbers: {
    q: "Can I connect more than one number?",
    a: "Yes. Connect several WhatsApp numbers to one account, for each location, brand or client. The Agency plan covers up to 100 numbers.",
  },
  ai: {
    q: "What if the AI does not know an answer?",
    a: "It only answers from what you taught it and never makes up a price. When it is unsure, or the customer asks for a person, it hands the chat to your team and the app pings you.",
  },
};

/** Logos for the "works with" strip */
export const STACK = ["n8n", "make", "zapier", "pipedrive", "monday", "attio", "facebook", "chatgpt", "claude", "lovable", "cursor", "webhooks"] as const;
