import type { TileVisual as TV } from "@/content/types";
import { Bubble, Icon, Logo } from "@/components/ui";

const WORDMARK: Partial<Record<string, string>> = {
  pipedrive: "/logos/pipedrive-wordmark.svg",
  monday: "/logos/monday-wordmark.svg",
};

/** Positions of the finale bubbles (canvas T8) */
const ORB_POS = [
  { left: 0, top: 24 },
  { left: 70, top: 84 },
  { left: 10, top: 164 },
  { left: 90, top: 224 },
];

export function TileVisual({ v }: { v: TV }) {
  switch (v.type) {
    case "chat":
      return (
        <div className="bub-col">
          {v.msgs.map((m, i) => (
            <Bubble key={i} m={m} size="sm" />
          ))}
        </div>
      );

    case "rows":
      return (
        <div className="tv-rows">
          {v.head && <span className="b-mono">{v.head}</span>}
          {v.items.map((r) => (
            <div key={r.label} className="b-metal tv-row">
              <i />
              <span>{r.label}</span>
              {r.meta && <small>{r.meta}</small>}
            </div>
          ))}
        </div>
      );

    case "phone":
      return (
        <div className="tv-phone" aria-hidden="true">
          <div className="tv-phone-in">
            {v.msgs.map((m, i) => (
              <Bubble key={i} m={m} />
            ))}
          </div>
        </div>
      );

    case "week":
      return (
        <div className="b-metal tv-week" aria-hidden="true">
          <div className="tv-week-h">
            <span>{v.head}</span>
            <span className="b-tag">{v.count}</span>
          </div>
          {v.slots.map((s) => (
            <div key={s.time} className={`b-slot ${s.state ? `b-slot--${s.state}` : ""}`}>
              <span>{s.time}</span>
              <b>{s.label}</b>
              {s.state === "new" && <i>New</i>}
            </div>
          ))}
        </div>
      );

    case "receive":
      return (
        <div className="tv-recv">
          <Bubble m={{ from: "them", text: v.msg }} size="sm" />
          <span className="b-mono">↓ {v.event}</span>
          <div className="tv-wrap">
            {v.chips.map((c) => (
              <span key={c} className="b-chip">
                {c}
              </span>
            ))}
          </div>
        </div>
      );

    case "followup":
      return (
        <div className="tv-fu">
          {v.steps.map((s, i) => (
            <div key={i}>
              {i > 0 && <span className={`tv-fu-line ${s.state === "replied" ? "tv-fu-line--go" : ""}`} style={{ display: "block" }} />}
              <div className={`tv-fu-i tv-fu-i--${s.state}`}>
                <i />
                <span className="b-mono">{s.state === "skipped" ? <><s>{s.label}</s> cancelled</> : s.label}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case "clock":
      return (
        <div className="tv-clock" aria-hidden="true">
          <span className="tv-clock-face">
            <i />
            <i />
            <i />
          </span>
          <span>
            <span className="b-mono">{v.time}</span>
            <small>{v.text}</small>
          </span>
        </div>
      );

    case "contact":
      return (
        <div className="b-metal tv-contact">
          <div className="b-who">
            <span className="b-av b-av--green" />
            <span>
              <b>{v.name}</b>
              <small>{v.number}</small>
            </span>
          </div>
          <div className="tv-wrap">
            {v.tags.map((t) => (
              <span key={t.label} className={`tv-tag ${t.tone ? `tv-tag--${t.tone}` : ""}`}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      );

    case "inbox":
      return (
        <div className="tv-inbox">
          {v.items.map((r) => (
            <div key={r.name} className={`tv-ib ${r.on ? "tv-ib--on" : ""}`}>
              <span className={`b-av ${r.on ? "b-av--green" : ""}`} />
              <span>
                <b>{r.name}</b>
                <small>{r.text}</small>
              </span>
              <span className="b-ghost">{r.tag}</span>
            </div>
          ))}
        </div>
      );

    case "stat":
      return (
        <div className="tv-stat">
          <b className="b-chrome">{v.value}</b>
          <small>{v.label}</small>
        </div>
      );

    case "qa":
      return (
        <div className="tv-rows">
          {v.items.map(([q, a]) => (
            <span key={q} className="b-qa">
              {q} <b>{a}</b>
            </span>
          ))}
        </div>
      );

    case "langs":
      return (
        <div className="tv-wrap tv-langs">
          {v.items.map((l) => (
            <span key={l.text} className="bub b-inc" dir={l.rtl ? "rtl" : undefined}>
              {l.text}
            </span>
          ))}
        </div>
      );

    case "activity":
      return (
        <div className="b-metal tv-act">
          <div className="tv-act-h">
            {WORDMARK[v.tool] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={WORDMARK[v.tool]} alt={v.tool} />
            ) : (
              <Logo name={v.tool} size={18} />
            )}
            <span className="b-tag">Activity</span>
          </div>
          {v.items.map((a) => (
            <div key={a.title + a.text} className="b-act">
              <i className={a.on ? "is-on" : ""} />
              <span>
                <b>{a.title}</b>
                {a.text}
              </span>
            </div>
          ))}
        </div>
      );

    case "chips":
      return (
        <div className="tv-wrap">
          {v.items.map((c) => (
            <span key={c} className="b-chip">
              {c}
            </span>
          ))}
        </div>
      );

    case "templates":
      return (
        <div className="tv-tpl">
          {v.items.map((t) => (
            <div key={t.name} className="b-metal tv-tpl-i">
              <b>
                {t.name}
                <em>✓ Approved</em>
              </b>
              <small>{t.vars}</small>
            </div>
          ))}
        </div>
      );

    case "numbers":
      return (
        <div className="tv-rows">
          {v.items.map((n, i) => (
            <div key={n.number} className="b-metal tv-num">
              <span className={`b-av ${i === 0 ? "b-av--green" : ""}`} />
              <span>
                <b>{n.name}</b>
                <small>{n.number}</small>
              </span>
              <span className="b-soft">
                <i />
                Live
              </span>
            </div>
          ))}
        </div>
      );

    case "voice":
      return (
        <div className="tv-rows tv-voice">
          <Bubble m={{ from: "them", kind: "voice", meta: v.duration }} size="sm" />
          <span className="b-mono">↓ transcript</span>
          <span className="b-metal tv-voice-t">“{v.transcript}”</span>
        </div>
      );

    case "batch":
      return (
        <div className="tv-batch">
          {v.msgs.map((m) => (
            <Bubble key={m} m={{ from: "them", text: m }} size="sm" />
          ))}
          <div className="tv-batch-foot">
            <span className="b-ghost">{v.wait}</span>
            <span className="b-ghost" style={{ color: "var(--green-ink)", background: "#4ADE80", borderColor: "transparent" }}>
              1 trigger
            </span>
          </div>
        </div>
      );

    case "status":
      return (
        <div className="tv-status">
          <div className="tv-status-row">
            <span className="tv-st tv-st--from">{v.from}</span>
            <Icon name="arrow-left" size={16} className="flip" />
            <span className="tv-st tv-st--to">{v.to}</span>
          </div>
          <span className="b-mono">↓ sends {v.template}</span>
        </div>
      );

    case "prompt":
      return (
        <div className="tv-prompt">
          <div className="b-metal tv-prompt-in">
            <Logo name={v.app} size={18} />
            <span>{v.prompt}</span>
          </div>
          <span className="b-mono">✓ {v.result}</span>
        </div>
      );

    case "form":
      return (
        <div className="b-metal tv-form">
          <div className="tv-form-h">
            <Logo name="facebook" size={16} />
            {v.source}
          </div>
          {v.fields.map(([k, val]) => (
            <span key={k} className="b-qa">
              {k} <b>{val}</b>
            </span>
          ))}
          <span className="b-mono">↓ {v.sent}</span>
        </div>
      );

    case "knowledge":
      return (
        <div className="tv-know">
          <div className="tv-wrap">
            {v.sources.map((s) => (
              <span key={s} className="b-chip">
                {s}
              </span>
            ))}
          </div>
          <Bubble m={{ from: "us", text: v.answer, by: "AI" }} size="sm" />
        </div>
      );

    case "orb":
      return (
        <div className="tv-orb" aria-hidden="true">
          <span className="b-ai-ring b-ai-ring--1" />
          <span className="b-ai-ring b-ai-ring--2" />
          <span className="b-ai-orb" />
          {v.msgs.map((m, i) => (
            <span
              key={i}
              className={`bub b-ai-m ${m.from === "us" ? "b-out" : "b-inc"}`}
              dir={m.rtl ? "rtl" : undefined}
              style={{ ...ORB_POS[i % ORB_POS.length], transitionDelay: `${0.35 + i * 0.15}s` }}
            >
              {m.text}
            </span>
          ))}
          <span className="b-ai-m b-ai-chips" style={{ left: 0, top: 304, transitionDelay: `${0.35 + v.msgs.length * 0.15}s` }}>
            {v.chips.map((c) => (
              <span key={c.label} className={`b-ghost ${c.on ? "is-on" : ""}`}>
                {c.label}
              </span>
            ))}
          </span>
        </div>
      );

    case "handover":
      return (
        <div className="tv-orb" style={{ height: 340 }} aria-hidden="true">
          <span className="b-ai-ring b-ai-ring--1" style={{ right: 20, width: 340, height: 340 }} />
          <span className="b-ai-orb" style={{ right: 100, top: 80 }} />
          <div className="b-metal tv-hand-card b-ai-m" style={{ left: 0, top: 10, transitionDelay: ".35s" }}>
            <div className="b-fcard-row">
              <b>{v.title}</b>
              <span className="b-badge">{v.badge}</span>
            </div>
            <p>{v.text}</p>
          </div>
          <span className="b-ai-m b-ghost" style={{ left: 0, top: 158, transitionDelay: ".5s" }}>
            {v.chip}
          </span>
          <span className="bub b-out b-ai-m" style={{ left: 0, top: 206, transitionDelay: ".65s", maxWidth: "70%" }}>
            {v.msg}
          </span>
          {v.button && (
            <span className="tv-hand-btn b-ai-m" style={{ left: 0, top: 284, transitionDelay: ".8s" }}>
              {v.button}
            </span>
          )}
        </div>
      );
  }
}
