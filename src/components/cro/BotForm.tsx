"use client";

import { useState } from "react";
import { track } from "@/lib/track";

/**
 * CRO: a one-field start. The visitor gives their website and the signup
 * opens with it (?website=), so onboarding can pre-build their bot.
 * Typing one field is a small yes before the big one.
 */
export function BotForm({ href, label, id, location }: { href: string; label: string; id?: string; location: string }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function go(website: string | null) {
    const url = new URL(href);
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (k.startsWith("utm_") || k === "fbclid") url.searchParams.set(k, v);
    });
    if (website) url.searchParams.set("website", website);
    track("lp_cta_click", { lp: url.searchParams.get("lp") ?? "", location, has_website: Boolean(website) });
    window.location.href = url.toString();
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = value.trim();
    if (!raw) return go(null);
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const u = new URL(withProto);
      if (!u.hostname.includes(".")) throw new Error("no tld");
      setError(false);
      go(u.toString());
    } catch {
      setError(true);
    }
  }

  return (
    <form className={`b-botform ${error ? "has-error" : ""}`} onSubmit={submit} id={id} noValidate>
      <label>
        <span className="sr">Your website</span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <input
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="yourwebsite.com"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(false);
          }}
          aria-invalid={error}
          aria-describedby={error ? `${id ?? location}-err` : undefined}
        />
      </label>
      <button type="submit" className="b-btn">
        {label} <span aria-hidden="true">→</span>
      </button>
      {error && (
        <span className="b-botform-err" id={`${id ?? location}-err`} role="alert">
          That doesn&apos;t look like a website. Try yourname.com
        </span>
      )}
    </form>
  );
}

