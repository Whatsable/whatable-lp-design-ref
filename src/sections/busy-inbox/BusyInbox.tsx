import type { CSSProperties } from "react";
import type { Face } from "@/content/pages/your-ai";
import { FacePic, TICKS } from "@/components/your-ai/Live";
import type { SectionCtx } from "../types";
import { CtaButton, Frame, Heading } from "../kit";
import "./busy-inbox.css";

/**
 * Busy inbox · the same WhatsApp Business chat list twice. Before: unread
 * badges everywhere. After: your AI has answered (blue ticks, its reply as
 * the preview), and only the chats it left for you still wait.
 *
 * Eye path (scroll-driven, final state without JS or with reduced motion):
 * heading → the busy list rises in → the calm list slides over it → its
 * rows turn answered one by one → the "for you" pill lands last.
 *
 * Rules: 4–5 rows, the same people in both lists. A row without `reply`
 * is one the AI leaves for you. Fictional names and faces only.
 */
export type BusyInboxProps = {
  label?: string;
  title: string;
  lede?: string;
  /** Small tag above each list, e.g. "Before" / "After" */
  before: { tag: string; note?: string };
  after: { tag: string; note?: string; youTag?: string };
  rows: {
    face: Face;
    name: string;
    time: string;
    /** Their last message (the preview in the busy list) */
    msg: string;
    unread: number;
    /** What your AI answered. Leave it out when the chat waits for you */
    reply?: string;
  }[];
  /** Show the page's CTA under the lists */
  cta?: boolean;
};

export function BusyInbox({ label, title, lede, before, after, rows, cta, ctx }: BusyInboxProps & { ctx: SectionCtx }) {
  const unread = rows.reduce((n, r) => n + r.unread, 0);
  const waiting = rows.filter((r) => !r.reply).length;
  const youTag = after.youTag ?? "For you";
  return (
    <Frame ctx={ctx} name="busy-inbox">
      <Heading ctx={ctx} label={label} title={title} lede={lede} />
      <div className="s-busy-inbox-stage" data-scrub="view">
        <span className="s-busy-inbox-blob" aria-hidden="true" />

        <figure className="s-busy-inbox-side s-busy-inbox-side--before">
          <figcaption className="s-busy-inbox-tag">{before.tag}</figcaption>
          <div className="s-busy-inbox-list">
            <div className="s-busy-inbox-head">
              <b>Chats</b>
              <span>{before.note ?? `${unread} unread`}</span>
            </div>
            <ul>
              {rows.map((r, i) => (
                <li key={r.name} className="s-busy-inbox-row is-unread" style={{ "--i": i } as CSSProperties}>
                  <FacePic f={r.face} size={44} className="s-busy-inbox-face" />
                  <span className="s-busy-inbox-txt">
                    <b>{r.name}</b>
                    <span>{r.msg}</span>
                  </span>
                  <span className="s-busy-inbox-meta">
                    <time>{r.time}</time>
                    <i className="s-busy-inbox-badge">{r.unread}</i>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </figure>

        <figure className="s-busy-inbox-side s-busy-inbox-side--after">
          <figcaption className="s-busy-inbox-tag s-busy-inbox-tag--after">{after.tag}</figcaption>
          <div className="s-busy-inbox-list">
            <div className="s-busy-inbox-head">
              <b>Chats</b>
              <span className="s-busy-inbox-calm">{after.note ?? (waiting ? `${waiting} ${waiting === 1 ? "needs" : "need"} you` : "All answered")}</span>
            </div>
            <ul>
              {rows.map((r, i) => (
                <li key={r.name} className={`s-busy-inbox-row ${r.reply ? "is-done" : "is-yours"}`} style={{ "--i": i } as CSSProperties}>
                  <FacePic f={r.face} size={44} className="s-busy-inbox-face" />
                  <span className="s-busy-inbox-txt">
                    <b>{r.name}</b>
                    {r.reply ? (
                      <span>
                        <i className="s-busy-inbox-ticks">{TICKS}</i>
                        <em className="s-busy-inbox-clip">{r.reply}</em>
                      </span>
                    ) : (
                      <span>{r.msg}</span>
                    )}
                  </span>
                  <span className="s-busy-inbox-meta">
                    <time>{r.time}</time>
                    {!r.reply && <i className="s-busy-inbox-you">{youTag}</i>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
      {cta && (
        <div className="s-busy-inbox-cta">
          <CtaButton ctx={ctx} location="busy-inbox" />
        </div>
      )}
    </Frame>
  );
}
