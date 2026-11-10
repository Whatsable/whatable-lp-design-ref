import type { Tile } from "@/content/types";
import { TileVisual } from "@/components/visuals/TileVisual";

/**
 * The chapter story: the stage pins, and one feature at a time takes the
 * centre. Its words rise in from below and its product shot swings in
 * beside them; the previous chapter lifts away and blurs out. Dots and a
 * progress line show where you are. Driven by <Motion /> (data-scrub="pin").
 *
 * Without motion it falls back to a plain list of chapters.
 */
export function Story({
  label,
  title,
  lede,
  tiles,
  tones,
  visuals,
  className = "",
}: {
  label?: string;
  title: string;
  lede?: string;
  tiles: Tile[];
  /** One background per chapter card, cycled */
  tones: string[];
  /** Optional bespoke product shots, one per chapter, used instead of the tile visual */
  visuals?: React.ReactNode[];
  className?: string;
}) {
  const n = tiles.length;
  const pad = (k: number) => String(k).padStart(2, "0");
  return (
    <section className={`st ${className}`} data-scrub="pin" data-pin data-section="story" style={{ ["--n" as string]: n }}>
      <div className="st-stage">
        <div className="st-head">
          {label && <span className="st-label">{label}</span>}
          <h2 className="st-title">{title}</h2>
          {lede && <p className="st-lede">{lede}</p>}
        </div>

        <div className="st-chs">
          {tiles.map((t, i) => {
            const v = t.visual ?? t.side;
            return (
              <article key={t.title} className="st-ch" data-chapter={i}>
                <div className="st-ch-text">
                  <span className="st-count">
                    {pad(i + 1)} <i>/ {pad(n)}</i>
                  </span>
                  <span className="st-ch-label">{t.label}</span>
                  <h3 className="st-ch-title">{t.title}</h3>
                  {t.text && <p className="st-ch-p">{t.text}</p>}
                </div>
                <div className="st-ch-vis">
                  <div className={`st-card st-card--${tones[i % tones.length]}`}>
                    {visuals?.[i] ? (
                      <div className="st-card-in st-card-in--own">{visuals[i]}</div>
                    ) : v && (
                      <div className={`st-card-in ${v.type === "orb" || v.type === "handover" ? "st-card-in--abs" : ""}`}>
                        <TileVisual v={v} />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="st-nav" aria-hidden="true">
          <div className="st-dots">
            {tiles.map((t) => (
              <i key={t.title} data-dot />
            ))}
          </div>
          <div className="st-bar">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
