import { Fragment, type ReactNode } from "react";
import type { SectionCtx } from "./types";
import { EXAMPLES, renderCustom, type CustomSection } from "./registry";

/**
 * One section a look knows how to draw.
 * `node` is false/null when the page has no content for it (then it is skipped).
 */
export type Entry<K extends string> = { key: K; node: ReactNode; file: string; content?: string };

/**
 * Renders a page's sections in order.
 *
 *  - no `list`: the look's default order (`entries` as given)
 *  - a `list`: exactly those sections, in that order. Keys this look doesn't
 *    have are skipped (so compare views like /a/… still render). Objects are
 *    custom sections from src/sections/registry.tsx.
 *  - `labels`: the /library view, a tag above every section.
 */
export function Arrange<K extends string>({
  entries,
  list,
  ctx,
  labels,
}: {
  entries: Entry<K>[];
  list?: readonly (K | CustomSection)[];
  ctx: SectionCtx;
  labels?: boolean;
}) {
  const byKey = new Map(entries.map((e) => [e.key as string, e]));
  const items: { id: string; node: ReactNode; tag?: ReactNode }[] = [];
  // On /library the default order is followed by every custom section
  const source: readonly (K | CustomSection)[] = list ?? [...entries.map((e) => e.key), ...(labels ? EXAMPLES.map((e) => e.section) : [])];
  source.forEach((item, i) => {
    if (typeof item === "string") {
      const e = byKey.get(item);
      if (!e || !e.node) return;
      items.push({
        id: `${item}-${i}`,
        node: e.node,
        tag: (
          <>
            <b>{item}</b>
            <span>{e.file}</span>
            {e.content && <span>content: {e.content}</span>}
          </>
        ),
      });
    } else {
      items.push({
        id: `${item.type}-${i}`,
        node: renderCustom(item, ctx),
        tag: (
          <>
            <b>{`{ type: "${item.type}" }`}</b>
            <span>src/sections/{item.type}/</span>
          </>
        ),
      });
    }
  });
  return (
    <>
      {items.map((it) => (
        <Fragment key={it.id}>
          {labels && <div className="lib-tag">{it.tag}</div>}
          {it.node}
        </Fragment>
      ))}
    </>
  );
}
