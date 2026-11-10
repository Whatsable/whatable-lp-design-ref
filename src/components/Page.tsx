import type { ClassicKey, Concept, LandingPage } from "@/content/types";
import { Arrange, type Entry } from "@/sections/arrange";
import type { SectionCtx } from "@/sections/types";
import { PageA } from "./concepts/A";
import { PageC } from "./concepts/C";
import { Motion } from "./motion/Motion";
import { LINKS } from "@/content/shared";
import { ctaHref } from "@/lib/cta";
import { Runtime } from "@/components/cro/Runtime";
import { Header, Footer, StickyCta } from "./sections/Chrome";
import { Hero } from "./sections/Hero";
import {
  Proof,
  Problem,
  Overview,
  Demo,
  UseCases,
  Bento,
  MidCta,
  Deep,
  Recipes,
  Window,
  Integrations,
  Steps,
  Results,
  Pricing,
  Faq,
  FinalCta,
} from "./sections/Sections";

/**
 * Concept B, section by section (see the canvas):
 * 01 header · 02 hero · 03 proof · 04 problem · 05 overview · 06 bento ·
 * 07 mid CTA · 08 deep-dive · 08b integrations · 09 how it works ·
 * 10 results · 11 questions · 12 final CTA · 13 footer.
 * Optional extras (demo, use cases, recipes, 24h window, pricing) slot in
 * where they help and are skipped when a page leaves them out.
 */
const F = "src/components/sections/Sections.tsx";

export function Page({ page, concept, labels }: { page: LandingPage; concept?: Concept; labels?: boolean }) {
  const c = concept ?? page.concept ?? "b";
  if (c === "a") return <PageA page={page} labels={labels} />;
  if (c === "c") return <PageC page={page} labels={labels} />;
  const href = ctaHref(page);
  const ctx: SectionCtx = { look: "b", family: "classic", href, ctaLabel: page.cta.label, path: page.path };
  const entries: Entry<ClassicKey>[] = [
    { key: "hero", node: <Hero page={page} href={href} />, file: "src/components/sections/Hero.tsx", content: "hero" },
    { key: "proof", node: <Proof p={page.proof} />, file: F, content: "proof" },
    { key: "problem", node: page.problem && <Problem p={page.problem} />, file: F, content: "problem" },
    { key: "overview", node: page.overview && <Overview o={page.overview} />, file: F, content: "overview" },
    { key: "demo", node: page.demo && <Demo page={page} href={href} />, file: F, content: "demo" },
    { key: "use-cases", node: page.useCases && <UseCases u={page.useCases} />, file: F, content: "useCases" },
    { key: "bento", node: <Bento b={page.bento} />, file: F, content: "bento" },
    { key: "mid-cta", node: <MidCta page={page} href={href} />, file: F, content: "midCta" },
    { key: "deep", node: page.deep && <Deep d={page.deep} />, file: F, content: "deep" },
    { key: "recipes", node: page.recipes && <Recipes page={page} href={href} />, file: F, content: "recipes" },
    { key: "window", node: page.window && <Window />, file: F, content: "window: true" },
    { key: "integrations", node: <Integrations i={page.integrations} />, file: F, content: "integrations" },
    { key: "steps", node: <Steps s={page.steps} demoHref={LINKS.demo} />, file: F, content: "steps" },
    { key: "results", node: <Results r={page.results} />, file: F, content: "results" },
    { key: "pricing", node: page.pricing && <Pricing page={page} href={href} />, file: F, content: "pricing: true" },
    { key: "faq", node: <Faq items={page.faq} />, file: F, content: "faq" },
    { key: "final", node: <FinalCta page={page} href={href} />, file: F, content: "final" },
  ];
  const themeScript = `(function(){try{var t=new URLSearchParams(location.search).get("theme");if(t==="light"||t==="dark")document.currentScript.parentElement.dataset.theme=t;}catch(e){}})();`;

  return (
    <div className="lp" data-theme={page.theme} data-group={page.group} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <Header page={page} href={href} />
      <main>
        <Arrange entries={entries} list={page.sections} ctx={ctx} labels={labels} />
      </main>
      <Footer page={page} />
      <StickyCta page={page} href={href} />
      <Motion />
      <Runtime path={page.path} />
    </div>
  );
}
