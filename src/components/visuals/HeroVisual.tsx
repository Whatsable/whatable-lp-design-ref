import type { HeroCard, HeroVisual as HV } from "@/content/types";
import { Bubble, Icon, Logo, Mark } from "@/components/ui";

/** Wires from the panel rows into the hub, and a reply wire back to the foot chip */
function Wires({ rows, foot }: { rows: number; foot: boolean }) {
  const ys = Array.from({ length: rows }, (_, i) => 120 + i * 56);
  return (
    <svg aria-hidden="true" width="150" height="540" viewBox="0 0 150 540" fill="none">
      {ys.map((y) => (
        <path key={y} className="b-wire" d={`M0 ${y} C 28 ${y}, 22 204, 47 204`} strokeWidth="2" />
      ))}
      {ys
        .filter((_, i) => i % 2 === 1)
        .map((y, i) => (
          <path key={`f${y}`} className="b-flow" d={`M0 ${y} C 28 ${y}, 22 204, 47 204`} stroke="#25D366" strokeWidth="2" style={{ animationDelay: `${-i * 0.6}s` }} />
        ))}
      <path className="b-flow" d="M103 204 H150" stroke="#25D366" strokeWidth="2" />
      {foot && (
        <>
          <path className="b-wire" d={`M150 300 C 118 300, 112 ${ys[ys.length - 1] + 88}, 60 ${ys[ys.length - 1] + 88} H0`} strokeWidth="2" />
          <path className="b-flow b-flow--grey" d={`M150 300 C 118 300, 112 ${ys[ys.length - 1] + 88}, 60 ${ys[ys.length - 1] + 88} H0`} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function FlowScene({ v }: { v: Extract<HV, { type: "flow" }> }) {
  return (
    <div className="b-scene-wrap" aria-hidden="true">
      <div className="b-scene-grid b-tilt">
        <div className="b-scene-left">
          <div className="b-metal b-panel">
            <div className="b-panel-h">
              {v.panel.logo && <Logo name={v.panel.logo} size={18} />}
              {v.panel.title}
            </div>
            {v.panel.rows.map((r) => (
              <div key={r.label} className={`b-trig ${r.tone === "on" ? "b-trig--on" : ""}`}>
                {(r.logo || r.icon) && <Mark logo={r.logo} icon={r.icon} />}
                <span>{r.label}</span>
                {r.meta && r.tone && r.tone !== "on" ? (
                  <span className={`b-trig-st b-trig-st--${r.tone}`}>{r.meta}</span>
                ) : r.meta ? (
                  <span className="b-trig-meta">{r.meta}</span>
                ) : null}
              </div>
            ))}
          </div>
          {v.foot && (
            <div className="b-metal b-foot">
              <Icon name="arrow-left" size={16} />
              <span>
                <b>{v.foot.title}</b>
                <small>{v.foot.sub}</small>
              </span>
            </div>
          )}
        </div>

        <div className="b-scene-mid">
          <Wires rows={v.panel.rows.length} foot={Boolean(v.foot)} />
          <div className="b-hubtile">
            <Logo name="whatsable" size={36} />
          </div>
          <div className="b-hublabel">
            <b>WhatsAble</b>
            <small>{v.hub ?? "in between"}</small>
          </div>
        </div>

        <div className="b-metal b-sheen b-chat">
          <div className="b-chat-top">
            <span className="b-av b-av--green" />
            <span className="b-chat-who">
              <b>{v.contact}</b>
              <small>online</small>
            </span>
            <span className="b-live">
              <i />
              Official API
            </span>
          </div>
          <div className="b-chat-body">
            {v.msgs.map((m, i) => (
              <Bubble key={i} m={m} className="b-in" style={{ animationDelay: `${0.5 + i * 0.6}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatCard({ c, side }: { c: HeroCard; side: "l" | "r" }) {
  return (
    <div className={`b-float b-float--${side} b-bob`}>
      {c.type === "lead" ? (
        <div className="b-metal b-fcard b-in" style={{ animationDelay: ".9s" }}>
          <span className="b-tag">{c.tag}</span>
          {c.photo && <div className={`b-photo b-photo--${c.photo}`} />}
          <div className="b-fcard-t">
            <b>{c.title}</b>
            <small>{c.sub}</small>
          </div>
          <span className="b-soft" style={{ alignSelf: "flex-start" }}>
            <i />
            {c.badge}
          </span>
        </div>
      ) : (
        <div className="b-metal b-fcard b-fcard--glow b-in" style={{ animationDelay: "4.1s" }}>
          <div className="b-fcard-row">
            <span className="b-tag">{c.tag}</span>
            <span className="b-badge">Booked</span>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="b-cal">
              <small>{c.dow}</small>
              <b>{c.day}</b>
            </span>
            <div className="b-fcard-t">
              <b>{c.title}</b>
              <small>{c.where}</small>
            </div>
          </div>
          <div className="b-fcard-lines">
            {c.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PhoneScene({ v }: { v: Extract<HV, { type: "phone" }> }) {
  return (
    <div className="b-pscene" aria-hidden="true">
      <div className="b-phone b-in" style={{ animationDelay: ".3s" }}>
        <div className="b-phone-screen">
          <div className="b-phone-top">
            <span className="b-av" />
            <span>
              <b>{v.contact}</b>
              <small>online</small>
            </span>
          </div>
          <div className="b-phone-body">
            {v.day && <span className="b-tag b-phone-day">{v.day}</span>}
            {v.msgs.map((m, i) => (
              <Bubble key={i} m={m} className="b-in" style={{ animationDelay: `${0.7 + i * 0.6}s` }} />
            ))}
          </div>
        </div>
      </div>
      <FloatCard c={v.cards[0]} side="l" />
      <FloatCard c={v.cards[1]} side="r" />
    </div>
  );
}

export function HeroVisual({ v }: { v: HV }) {
  return v.type === "flow" ? <FlowScene v={v} /> : <PhoneScene v={v} />;
}
