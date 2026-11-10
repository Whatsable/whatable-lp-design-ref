import type { ReactNode } from "react";
import type { SectionCtx } from "./types";
import { Statement, type StatementProps } from "./statement/Statement";
import { BusyInbox, type BusyInboxProps } from "./busy-inbox/BusyInbox";

/**
 * Custom sections: new building blocks that work on ANY page, in ANY look.
 *
 * Use one on a page by putting it in that page's `sections` list:
 *   sections: ["hero", { type: "statement", text: "…", highlight: "…" }, "pricing"]
 *
 * To add one (see .claude/skills/whatsable-design/references/new-section.md):
 *   1. src/sections/<name>/<Name>.tsx + <name>.css (only --s-* tokens)
 *   2. add its props to CustomSection below
 *   3. add its renderer to CUSTOM and a sample to EXAMPLES
 * It then shows up on /library in all four looks.
 */

export type CustomSection = ({ type: "statement" } & StatementProps) | ({ type: "busy-inbox" } & BusyInboxProps);

type Renderers = { [T in CustomSection["type"]]: (props: Extract<CustomSection, { type: T }>, ctx: SectionCtx) => ReactNode };

export const CUSTOM: Renderers = {
  statement: (p, ctx) => <Statement {...p} ctx={ctx} />,
  "busy-inbox": (p, ctx) => <BusyInbox {...p} ctx={ctx} />,
};

/** One sample per custom section, rendered on /library */
export const EXAMPLES: { file: string; note: string; section: CustomSection }[] = [
  {
    file: "src/sections/statement/Statement.tsx",
    note: "One big sentence, one highlighted phrase. A breather or the page's belief. Max once per page.",
    section: {
      type: "statement",
      text: "Your customers already live in WhatsApp. Now your business does too.",
      highlight: "your business",
      caption: "Every message answered, in your voice, while you get on with your day.",
      cta: true,
    },
  },
  {
    file: "src/sections/busy-inbox/BusyInbox.tsx",
    note: "The same WhatsApp chat list before and after the AI answered. Shows the pain and the relief in one picture. Right after the hero.",
    section: {
      type: "busy-inbox",
      label: "Monday morning",
      title: "Same inbox. Calmer Monday.",
      lede: "Your AI answers the routine chats while you sleep. You open only the ones it saved for you.",
      before: { tag: "Before" },
      after: { tag: "After" },
      rows: [
        { face: "lena", name: "Lena Park", time: "07:58", msg: "Is the flat on Calle Mayor still free?", unread: 2, reply: "Yes! Saturday 11:00 for a viewing?" },
        { face: "ben", name: "Ben Hughes", time: "07:41", msg: "Where’s my order? 😕", unread: 1, reply: "Arrives tomorrow. Here’s 10% off" },
        { face: "eva", name: "Eva Brandt", time: "Yesterday", msg: "Do you deliver on Sundays?", unread: 3, reply: "We do, between 10 and 14." },
        { face: "jonas", name: "Jonas K.", time: "Yesterday", msg: "Can you do 8% off 2,000 units?", unread: 1 },
        { face: "nina", name: "Nina Weber", time: "Sun", msg: "Still open tonight?", unread: 1, reply: "Until 20:00. See you later!" },
      ],
    },
  },
];

export function renderCustom(s: CustomSection, ctx: SectionCtx): ReactNode {
  const render = CUSTOM[s.type] as (p: CustomSection, c: SectionCtx) => ReactNode;
  return render(s, ctx);
}
