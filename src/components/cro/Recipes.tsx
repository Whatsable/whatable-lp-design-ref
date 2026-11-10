"use client";

import { useState } from "react";
import type { LandingPage } from "@/content/types";
import { Icon } from "@/components/ui";
import { track } from "@/lib/track";

/**
 * CRO + activation: "pick your first job". Customers who stay signed up with
 * one clear job; the ones who leave came with a vague goal. The picked recipe
 * travels into signup as ?recipe= so onboarding can start there.
 */
export function Recipes({ recipes, href, label, path }: { recipes: NonNullable<LandingPage["recipes"]>; href: string; label: string; path: string }) {
  const [on, setOn] = useState(0);
  const r = recipes.items[on];
  const slug = r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const url = new URL(href);
  url.searchParams.set("recipe", slug);

  return (
    <div className="b-metal b-sheen b-recipes">
      <div className="b-recipe-tabs" role="tablist" aria-label="Pick your first automation">
        {recipes.items.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            type="button"
            aria-selected={i === on}
            className="b-recipe-tab"
            onClick={() => {
              setOn(i);
              track("lp_recipe_pick", { lp: path, recipe: it.title });
            }}
          >
            <Icon name={it.icon} size={18} />
            {it.title}
          </button>
        ))}
      </div>
      <div className="b-recipe-card" role="tabpanel" key={on}>
        <div className="b-recipe-step">
          <span className="b-mono">When</span>
          <span className="b-out-row">
            <Icon name="bolt" size={16} />
            {r.when}
          </span>
        </div>
        {r.then.map((t, i) => (
          <div key={t} className="b-recipe-step" style={{ animationDelay: `${0.12 + i * 0.12}s` }}>
            <span className="b-mono">{i === 0 ? "Then" : "And"}</span>
            <span className="b-out-row">
              <Icon name={i === 0 ? "send" : "check"} size={16} />
              {t}
            </span>
          </div>
        ))}
        <div className="b-recipe-foot">
          <a className="b-btn" href={url.toString()} data-cta="recipe">
            {label} <span aria-hidden="true">→</span>
          </a>
          <small>We set this one up with you on your free setup call.</small>
        </div>
      </div>
    </div>
  );
}
