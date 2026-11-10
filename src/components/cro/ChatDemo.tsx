"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatDemo as Script, ChatMsg } from "@/content/types";
import { Bubble } from "@/components/ui";
import { track } from "@/lib/track";

/**
 * CRO: an interactive demo. Visitors tap a question and watch the assistant
 * answer, inside a WhatsApp-style chat. If they do nothing, the first
 * question plays by itself once the phone is on screen.
 */
export function ChatDemo({ script, path, ctaHref, ctaLabel }: { script: Script; path: string; ctaHref: string; ctaLabel: string }) {
  const [msgs, setMsgs] = useState<ChatMsg[]>(script.opening);
  const [left, setLeft] = useState(script.turns.map((_, i) => i));
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const busy = useRef(false);
  const touched = useRef(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chatRef.current?.querySelector(".b-phone-body");
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  function ask(i: number, auto = false) {
    if (busy.current) return;
    busy.current = true;
    if (!auto) touched.current = true;
    const turn = script.turns[i];
    track("lp_demo_tap", { lp: path, ask: turn.ask, auto });
    setLeft((l) => l.filter((x) => x !== i));
    setMsgs((m) => [...m, { from: "them", text: turn.ask, time: "now" }]);
    let t = 500;
    turn.answer.forEach((a, k) => {
      setTimeout(() => setTyping(true), t);
      t += 1100 + Math.min(900, (a.text?.length ?? 20) * 9);
      setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, a]);
        if (k === turn.answer.length - 1) {
          busy.current = false;
          setLeft((l) => {
            if (l.length === 0) setDone(true);
            return l;
          });
        }
      }, t);
      t += 250;
    });
  }

  /* Autoplay the first question once, if the visitor has not tapped yet */
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = setTimeout(() => {
            if (!touched.current) ask(0, true);
          }, 1800);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="b-metal b-sheen b-rise b-demo" ref={boxRef}>
      <div className="b-phone" ref={chatRef}>
        <div className="b-phone-screen">
          <div className="b-phone-top">
            <span className="b-av b-av--green" />
            <span>
              <b>{script.title}</b>
              <small>{typing ? "typing…" : script.subtitle}</small>
            </span>
          </div>
          <div className="b-phone-body">
            {msgs.map((m, i) => (
              <Bubble key={i} m={m} className="pop" />
            ))}
            {typing && <Bubble m={{ from: "them", kind: "typing" }} />}
          </div>
        </div>
      </div>
      <div className="b-demo-side">
        <p className="b-demo-try">
          <i aria-hidden="true" />
          {done ? "That was the whole demo." : "Tap a question. Watch it answer."}
        </p>
        {left.map((i) => (
          <button key={i} type="button" className="b-demo-ask" onClick={() => ask(i)} disabled={typing}>
            {script.turns[i].ask}
          </button>
        ))}
        <div className={`b-demo-out ${done ? "is-on" : ""}`}>
          <p>{script.outro}</p>
          <a className="b-btn" href={ctaHref} data-cta="demo">
            {ctaLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
