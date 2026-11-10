import type { LandingPage } from "@/content/types";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { BotForm } from "@/components/cro/BotForm";

/** The CTA in its full form: a website field for bot pages, a button otherwise. */
export function Cta({ page, href, location, id }: { page: LandingPage; href: string; location: string; id?: string }) {
  if (page.cta.kind === "bot") return <BotForm href={href} label={page.cta.label} location={location} id={id} />;
  return (
    <a className="b-btn" href={href} data-cta={location} id={id}>
      {page.cta.label} <span aria-hidden="true">→</span>
    </a>
  );
}

/** Button + quiet secondary link + one-line risk reversal */
export function CtaBlock({ page, href, location, id }: { page: LandingPage; href: string; location: string; id?: string }) {
  const s = page.cta.secondary;
  return (
    <div className="b-cta-block" id={id}>
      <div className="b-ctas">
        <Cta page={page} href={href} location={location} />
        {s && (
          <a className="b-link" href={s.href} data-cta={`${location}-secondary`}>
            {s.label} <span aria-hidden="true">›</span>
          </a>
        )}
      </div>
      <span className="b-note">{page.cta.note}</span>
    </div>
  );
}

export function Hero({ page, href }: { page: LandingPage; href: string }) {
  const { hero } = page;
  const swap = hero.variants
    ? `(function(){try{var V=${JSON.stringify(hero.variants)};var q=new URLSearchParams(location.search);var k=q.get("v")||q.get("utm_content");var m=k&&V[k];if(!m)return;window.__lpVariant=k;document.getElementById("hero-h").textContent=m.headline;if(m.sub)document.getElementById("hero-sub").textContent=m.sub;}catch(e){}})();`
    : null;
  const long = hero.headline.length > 22;
  const Eyebrow = hero.eyebrowHref ? "a" : "span";
  const marquee = hero.marquee ?? [];

  return (
    <section className="b-hero" data-section="hero">
      <div className="b-wrap b-hero-in">
        <Eyebrow className="b-eyebrow b-in" {...(hero.eyebrowHref ? { href: hero.eyebrowHref, target: "_blank", rel: "noopener" } : {})}>
          <span>
            <i />
            {hero.badge}
          </span>
          {hero.eyebrow}
          {hero.eyebrowHref && <span aria-hidden="true"> →</span>}
        </Eyebrow>
        <h1 id="hero-h" className={`b-h1 b-in ${long ? "b-h1--long" : ""}`} style={{ animationDelay: ".08s" }} suppressHydrationWarning>
          {hero.headline}
        </h1>
        <p id="hero-sub" className="b-lede b-hero-sub b-in" style={{ animationDelay: ".16s" }} suppressHydrationWarning>
          {hero.sub}
        </p>
        {swap && <script dangerouslySetInnerHTML={{ __html: swap }} />}
        <div className="b-in" style={{ animationDelay: ".24s" }} id="hero-cta">
          <CtaBlock page={page} href={href} location="hero" />
        </div>
      </div>

      {marquee.length > 0 && (
        <div className="b-marquee b-in" style={{ animationDelay: ".32s" }}>
          <div className="b-marq">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="b-pill" aria-hidden={i >= marquee.length}>
                <i />
                {m}
              </span>
            ))}
          </div>
        </div>
      )}

      <HeroVisual v={hero.visual} />
    </section>
  );
}
