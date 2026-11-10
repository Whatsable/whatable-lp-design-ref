import type { SectionCtx } from "../types";
import { CtaButton, Frame } from "../kit";
import "./statement.css";

/**
 * Statement · one big sentence with one highlighted phrase, a marker
 * stroke sweeping in as it scrolls into view. A breather between dense
 * sections, or the belief the page is built on. Works in every look.
 *
 * Rules: one sentence, under ~14 words. The highlight is 1-3 words and
 * must appear in `text` exactly. Use it at most once per page.
 */
export type StatementProps = {
  text: string;
  highlight: string;
  caption?: string;
  /** Show the page's CTA under the sentence */
  cta?: boolean;
};

export function Statement({ text, highlight, caption, cta, ctx }: StatementProps & { ctx: SectionCtx }) {
  const at = text.indexOf(highlight);
  const [pre, post] = at < 0 ? [text, ""] : [text.slice(0, at), text.slice(at + highlight.length)];
  return (
    <Frame ctx={ctx} name="statement">
      <div className="s-statement-in" data-scrub="view">
        <p className="s-statement-t">
          {pre}
          {at >= 0 && <mark>{highlight}</mark>}
          {post}
        </p>
        {caption && <p className="s-statement-c">{caption}</p>}
        {cta && <CtaButton ctx={ctx} location="statement" />}
      </div>
    </Frame>
  );
}
