"use client";

import { useEffect, useRef, useState } from "react";
import type { AiKey, ConnectorPage, ContextCase, Face, Industry, Photo } from "@/content/pages/your-ai";
import { Bubble, Icon, Logo, LOGO_NAME } from "@/components/ui";
import { track } from "@/lib/track";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const LAND: Photo[] = ["dinner", "coffee", "morning", "onthego", "together"];

export function Pic({ p, className = "", eager }: { p: Photo; className?: string; eager?: boolean }) {
  const land = LAND.includes(p);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`y-pic y-pic--${p} ${className}`}
      src={`/people/${p}.webp`}
      alt=""
      width={land ? 1400 : 800}
      height={land ? 933 : 1200}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** A small round portrait (Unsplash) for fictional customers and colleagues */
export function FacePic({ f, size = 32, className = "" }: { f: Face; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`y-fc ${className}`} src={`/people/faces/${f}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" style={{ width: size, height: size }} />
  );
}

export function AiLogos({ ais, size = 14, className = "" }: { ais: AiKey[]; size?: number; className?: string }) {
  return (
    <span className={`y-ais ${className}`} aria-hidden="true">
      {ais.map((k) => (
        <span key={k} className="y-app y-app--xs">
          <Logo name={k} size={size} />
        </span>
      ))}
    </span>
  );
}

/** Only runs while its element is on screen */
function useOnScreen<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => setOn(es.some((e) => e.isIntersecting)), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

/* the small model-picker chevron next to "ChatGPT", drawn so it sits on the text's centre line */
function Chev() {
  return (
    <svg className="y-chev" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path d="M3 4.75 6 7.75 9 4.75" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- A ChatGPT-style window: where the owner actually works ---------- */

export function GptWin({ children, className = "", input = "Ask anything" }: { children: React.ReactNode; className?: string; input?: React.ReactNode }) {
  return (
    <div className={`y-gpt ${className}`}>
      <div className="y-gpt-top">
        <b>
          ChatGPT <Chev />
        </b>
        <span className="y-gpt-ic" aria-hidden="true">
          <Icon name="doc" size={15} />
        </span>
      </div>
      <div className="y-gpt-body">{children}</div>
      <div className="y-gpt-input">
        <span className="y-gpt-plus" aria-hidden="true">
          +
        </span>
        <span className="y-gpt-field">{input}</span>
        <span className="y-gpt-mic" aria-hidden="true">
          <Icon name="mic" size={15} />
        </span>
        <span className="y-gpt-send" aria-hidden="true">
          <Icon name="send" size={13} />
        </span>
      </div>
    </div>
  );
}

/* ---------- Hero: you ask your AI → it lands in WhatsApp → the customer answers ---------- */

export const TICKS = (
  <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true">
    <path d="M1 6l3 3 6-7M7.5 8.6L8.5 9.5l6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function HeroLoop({ h, photo }: { h: ConnectorPage["hero"]; photo: boolean }) {
  const [k, setK] = useState(0);
  const [typed, setTyped] = useState("");
  const [step, setStep] = useState(3);
  const [ref, on] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    if (!on || reduced()) return;
    let alive = true;
    (async () => {
      let n = 0;
      while (alive) {
        setK(n % h.ais.length);
        setStep(0);
        setTyped("");
        // First pass: let the headline land and the chat window rise before anything moves.
        await sleep(n === 0 ? 2300 : 900);
        for (let i = 1; i <= h.prompt.length && alive; i++) {
          setTyped(h.prompt.slice(0, i));
          await sleep(32);
        }
        await sleep(380);
        if (!alive) break;
        setStep(1); // sent: the AI uses WhatsAble, the beam fires, the message lands on WhatsApp
        await sleep(1500);
        if (!alive) break;
        setStep(2); // done in the AI, read on WhatsApp, the customer is typing
        await sleep(1600);
        if (!alive) break;
        setStep(3); // the answer + the booking
        await sleep(4200);
        n++;
      }
    })();
    return () => {
      alive = false;
    };
  }, [on, h.prompt, h.ais.length]);

  const ai = h.ais[k];
  const c = h.contact;
  return (
    <div ref={ref} className={`y-hl ${photo ? "y-hl--photo" : ""}`} data-step={step} aria-hidden="true">
      <span className="y-hl-glow" />
      <span className="y-hl-bub y-hl-bub--a" />
      <span className="y-hl-bub y-hl-bub--b" />
      <span className="y-hl-bub y-hl-bub--c" />
      {photo ? (
        <div className="y-hl-photo">
          <Pic p={h.photo ?? "realtor"} eager />
        </div>
      ) : (
        <div className="y-hl-panel" />
      )}

      <div className="y-hl-ai">
        <div className="y-hl-ai-top">
          <span className="y-hl-ai-logo" key={ai}>
            <Logo name={ai} size={18} />
          </span>
          <b key={`n-${ai}`}>{LOGO_NAME[ai]}</b>
          <Chev />
        </div>
        <div className="y-hl-ai-body">
          <div className="y-hl-you">{h.prompt}</div>
          <div className="y-hl-tool">
            <Logo name="whatsable" size={13} /> <span>{step === 1 ? "Using WhatsAble…" : "Used WhatsAble"}</span>
          </div>
          <div className="y-hl-done">
            <span>
              <Icon name="check" size={12} />
            </span>
            {h.done}
          </div>
        </div>
        <div className="y-hl-input">
          <p>
            {step === 0 && typed ? typed : <span className="y-hl-ph">Ask anything</span>}
            {step === 0 && <i className="y-caret" />}
          </p>
          <span className="y-hl-send">
            <Icon name="send" size={13} />
          </span>
        </div>
      </div>

      <svg className="y-hl-beam" viewBox="0 0 600 640" preserveAspectRatio="none">
        <path className="y-hl-beam-bg" d="M318 400 C 350 400, 340 452, 378 452" />
        <path className="y-hl-beam-go" d="M318 400 C 350 400, 340 452, 378 452" pathLength="1" />
      </svg>
      <span className="y-hl-node">
        <Logo name="whatsapp" size={16} />
      </span>

      <div className="y-hl-phone">
        <div className="y-hl-scr">
          <div className="y-hl-status">
            <b>9:41</b>
            <span className="y-hl-island" />
            <span className="y-hl-bars">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="y-hl-head">
            <span className="y-hl-back">‹</span>
            <FacePic f={c.face} size={30} />
            <span className="y-hl-who">
              <b>{c.name}</b>
              <small>{step === 2 ? "typing…" : "online"}</small>
            </span>
            <Icon name="phone" size={15} />
          </div>
          <div className="y-hl-chat">
            <span className="y-hl-day">Today</span>
            <div className="y-hl-msg y-hl-msg--in">
              {c.first}
              <time>{c.time}</time>
            </div>
            <div className="y-hl-msg y-hl-msg--out">
              {h.sent}
              <time>
                21:48 <span className="y-hl-ticks">{TICKS}</span>
              </time>
            </div>
            <div className="y-hl-typing">
              <i />
              <i />
              <i />
            </div>
            <div className="y-hl-msg y-hl-msg--in y-hl-msg--reply">
              {h.reply}
              <time>21:49</time>
            </div>
          </div>
          <div className="y-hl-bar">
            <span>+</span>
            <span className="y-hl-field">Message</span>
            <span>
              <Icon name="mic" size={13} />
            </span>
          </div>
        </div>
      </div>

      <span className="y-hl-booked">
        <Icon name="calendar" size={15} /> {h.booked}
      </span>
    </div>
  );
}

/* ---------- Just ask: a prompt box that types real asks, with the cards below ---------- */

/* "If you can ask it, it's done." The section pins while you scroll; each stretch of scroll is one ask. */
export function AskStage({ items, ais }: { items: NonNullable<ConnectorPage["asks"]>["items"]; ais: AiKey[] }) {
  const n = items.length;
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(items[0].ask);
  const [done, setDone] = useState(true);
  const [prog, setProg] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // scroll position inside the pinned section → which ask is on stage
  useEffect(() => {
    if (reduced()) return;
    const sec = ref.current?.closest("section");
    if (!sec) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setProg(p);
      setIdx(Math.min(n - 1, Math.floor(p * n * 0.999)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  // a new ask: type it, send it, show what happened
  useEffect(() => {
    if (reduced()) return;
    let alive = true;
    const ask = items[idx].ask;
    (async () => {
      setDone(false);
      setTyped("");
      await sleep(120);
      for (let c = 1; c <= ask.length && alive; c++) {
        setTyped(ask.slice(0, c));
        await sleep(20);
      }
      await sleep(280);
      if (alive) setDone(true);
    })();
    return () => {
      alive = false;
    };
  }, [idx, items]);

  const cur = items[idx];
  return (
    <div ref={ref} className="y-askbox" style={{ ["--ap" as string]: prog.toFixed(4) }}>
      <div className={`y-ask-input ${done ? "is-sent" : ""}`}>
        <AiLogos ais={ais} size={16} className="y-ask-ais" />
        <p>
          {typed}
          {!done && <i className="y-caret" />}
        </p>
        <span className="y-ask-send">
          <Icon name="send" size={16} />
        </span>
      </div>
      <div className={`y-ask-result ${done ? "is-on" : ""}`} aria-live="polite">
        <span className="y-ask-tool">
          <Logo name="whatsable" size={14} /> WhatsAble
        </span>
        <b>
          <Icon name="check" size={15} /> {cur.result}
        </b>
      </div>
      <div className="y-ask-rail" aria-hidden="true">
        {items.map((it, i) => (
          <i key={it.ask} className={i < idx ? "is-past" : i === idx ? "is-now" : ""} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Context: a message comes in, your AI looks it up everywhere, then answers ---------- */

export function ContextDemo({ cases }: { cases: ContextCase[] }) {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(99);
  const [run, setRun] = useState(0);
  const pick = useRef(0);
  const [ref, on] = useOnScreen<HTMLDivElement>(0.3);

  useEffect(() => {
    if (!on || reduced()) return;
    let alive = true;
    let n = pick.current;
    (async () => {
      while (alive) {
        setI(n);
        setStep(0);
        const L = cases[n].lookups.length;
        await sleep(900);
        for (let s = 1; s <= L + 1 && alive; s++) {
          setStep(s);
          await sleep(s === L + 1 ? 0 : 850);
        }
        await sleep(4200);
        n = (n + 1) % cases.length;
        pick.current = n;
      }
    })();
    return () => {
      alive = false;
    };
  }, [on, run, cases]);

  const cur = cases[i];
  const L = cur.lookups.length;
  return (
    <div ref={ref} className="y-ctx" data-step={step}>
      <div className="y-tabs y-ctx-tabs" role="tablist" aria-label="Pick an example">
        {cases.map((x, j) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={j === i}
            className={`y-tab ${j === i ? "is-on" : ""}`}
            onClick={() => {
              pick.current = j;
              setI(j);
              setRun((r) => r + 1);
              track("lp_context_tab", { tab: x.key });
            }}
          >
            <FacePic f={x.face} size={28} />
            {x.tab}
          </button>
        ))}
      </div>
      <div className="y-ctx-stage" key={cur.key}>
        <div className="y-ctx-col y-ctx-in">
          <span className="y-ctx-k">
            <Logo name="whatsapp" size={14} /> New message
          </span>
          <div className="y-ctx-msg">
            <FacePic f={cur.face} size={40} />
            <span>
              <small>{cur.name}</small>
              {cur.msg}
            </span>
          </div>
        </div>
        <div className="y-ctx-col y-ctx-mid">
          <span className="y-ctx-k">
            <Icon name="spark" size={14} /> Your AI looks it up
          </span>
          {cur.lookups.map((l, j) => (
            <div key={l.tool} className={`y-ctx-look ${step > j ? "is-on" : ""} ${step === j + 1 ? "is-now" : ""}`}>
              <span className="y-ctx-ic">{l.logo ? <Logo name={l.logo} size={20} /> : <Icon name={l.icon ?? "database"} size={18} />}</span>
              <span>
                <small>{l.tool}</small>
                <b>{l.found}</b>
              </span>
              <i className="y-ctx-tick">
                <Icon name="check" size={12} />
              </i>
            </div>
          ))}
        </div>
        <div className={`y-ctx-col y-ctx-out ${step > L ? "is-on" : ""}`}>
          <span className="y-ctx-k">
            <Icon name="reply" size={14} /> The answer
          </span>
          <div className="y-ctx-reply">{cur.reply}</div>
          <span className="y-ctx-auto">
            <i /> On Autopilot it’s sent in seconds
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- A day in your business ---------- */

export function DayDemo({ industries, photos }: { industries: Industry[]; photos: boolean }) {
  const [k, setK] = useState(industries[0].key);
  const [play, setPlay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const want = (window as unknown as { __yaIndustry?: string }).__yaIndustry;
    if (want && industries.some((x) => x.key === want)) setK(want);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setPlay((p) => (p === 0 ? 1 : p));
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [industries]);

  const cur = industries.find((x) => x.key === k) ?? industries[0];
  const n = cur.chat.length;
  const step = 0.42;

  return (
    <div ref={ref} className={`y-day ${play ? "is-play" : ""}`}>
      <div className="y-tabs" role="tablist" aria-label="Pick your business">
        {industries.map((x) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={x.key === cur.key}
            className={`y-tab ${x.key === cur.key ? "is-on" : ""}`}
            onClick={() => {
              setK(x.key);
              setPlay((p) => p + 1);
              track("lp_demo_tab", { tab: x.key });
            }}
          >
            {photos ? (
              <span className="y-tab-face">
                <Pic p={x.photo} />
              </span>
            ) : (
              <Icon name={x.icon} size={18} />
            )}
            {x.tab}
          </button>
        ))}
      </div>

      <div className={`y-day-grid ${photos ? "y-day-grid--3" : ""}`} key={`${cur.key}-${play}`}>
        {photos && (
          <div className="y-day-owner">
            <Pic p={cur.photo} />
            <span className="y-day-owner-tag">
              <b>{cur.owner}</b>
              <small>{cur.business}</small>
            </span>
          </div>
        )}
        <div className="y-wa">
          <div className="y-wa-top">
            <FacePic f={cur.face} size={40} />
            <span>
              <b>{cur.contact}</b>
              <small>WhatsApp · {cur.business}</small>
            </span>
          </div>
          <div className="y-wa-body">
            {cur.chat.map((m, i) => (
              <div key={i} className="y-anim" style={{ animationDelay: `${0.2 + i * step}s` }}>
                <Bubble m={m} size="sm" />
              </div>
            ))}
          </div>
          <div className="y-wa-foot">
            <Logo name="whatsable" size={14} /> Answered by Autopilot, in your tone
          </div>
        </div>

        <div className="y-day-side">
          <div className="y-did">
            <span className="y-mini-label">What it did</span>
            {cur.did.map((d, i) => (
              <div key={d.label} className="y-did-row y-anim" style={{ animationDelay: `${0.7 + i * 0.55}s` }}>
                <span className="y-did-ic">
                  <Icon name={d.icon} size={16} />
                </span>
                <b>{d.label}</b>
                <small>{d.meta}</small>
              </div>
            ))}
          </div>
          <div className="y-anim" style={{ animationDelay: `${0.5 + n * step}s` }}>
            <GptWin className="y-gpt--check">
              <p className="y-gpt-ai">{cur.check.text}</p>
              <div className="y-gpt-opts">
                {cur.check.options.map((o, i) => (
                  <span key={o} className={`y-gpt-opt ${i === 0 ? "is-on" : ""}`}>
                    {o}
                  </span>
                ))}
              </div>
            </GptWin>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Team inbox: tags, owners and status change as you watch ---------- */

export function TeamInbox({ team }: { team: NonNullable<ConnectorPage["pocket"]>["team"] }) {
  const [s, setS] = useState(3);
  const [ref, on] = useOnScreen<HTMLDivElement>(0.4);
  useEffect(() => {
    if (!on || reduced()) return;
    let alive = true;
    (async () => {
      while (alive) {
        setS(0);
        await sleep(1200);
        if (!alive) break;
        setS(1); // tagged
        await sleep(1000);
        if (!alive) break;
        setS(2); // assigned
        await sleep(1000);
        if (!alive) break;
        setS(3); // status
        await sleep(3800);
      }
    })();
    return () => {
      alive = false;
    };
  }, [on]);

  return (
    <div ref={ref} className="y-team" data-s={s}>
      <div className="y-team-top">
        <b>Inbox</b>
        <span className="y-team-on">
          {team.online.map((f) => (
            <FacePic key={f} f={f} size={24} />
          ))}
          <small>{team.online.length} online</small>
        </span>
      </div>
      {team.rows.map((r, i) => (
        <div key={r.name} className={`y-team-row ${i === 0 ? "y-team-row--live" : ""}`}>
          <FacePic f={r.face} size={38} />
          <span className="y-team-t">
            <b>{r.name}</b>
            <small>{r.text}</small>
          </span>
          <span className="y-team-meta">
            <em className="y-team-tag">
              <Icon name="tag" size={11} /> {r.tag}
            </em>
            <span className="y-team-own">
              {r.owner && <FacePic f={r.owner} size={22} />}
              <em className={`y-team-st y-team-st--${r.status.toLowerCase()}`}>{r.status}</em>
              {r.next && <em className="y-team-st y-team-st--next">{r.next}</em>}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
