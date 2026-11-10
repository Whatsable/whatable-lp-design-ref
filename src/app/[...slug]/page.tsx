import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Concept } from "@/content/types";
import { CONNECTOR_PAGES, PAGES, connectorByPath, pageByPath } from "@/content/registry";
import { Page } from "@/components/Page";
import { YourAi, type YConcept } from "@/components/your-ai/YourAi";

type Params = { slug: string[] };

export const dynamicParams = false;

const CLASSIC_LOOKS: Concept[] = ["a", "b", "c"];
const CONNECTOR_LOOKS: YConcept[] = ["a", "b", "c", "d"];

const parts = (path: string) => path.split("/").filter(Boolean);

/**
 * Every page at its own URL, in its home look.
 * Every page again at /a/…, /b/…, /c/… (and /d/… for connector pages),
 * so the looks can be compared on the same content.
 */
export function generateStaticParams(): Params[] {
  const classic = PAGES.map((p) => parts(p.path));
  const connector = CONNECTOR_PAGES.map((p) => parts(p.path));
  return [
    ...classic,
    ...CLASSIC_LOOKS.flatMap((c) => classic.map((s) => [c, ...s])),
    ...connector,
    ...CONNECTOR_LOOKS.flatMap((c) => connector.map((s) => [c, ...s])),
  ].map((slug) => ({ slug }));
}

function resolve(slug: string[]) {
  const [head, ...rest] = slug;
  const look = rest.length && (CONNECTOR_LOOKS as string[]).includes(head) ? (head as YConcept) : undefined;
  const sub = `/${rest.join("/")}`;
  const own = `/${slug.join("/")}`;

  const conn = (look && connectorByPath(sub)) || connectorByPath(own);
  if (conn) return { kind: "connector" as const, page: conn, look: (conn === connectorByPath(own) ? "d" : look) as YConcept };

  const page = (look && look !== "d" && pageByPath(sub)) || pageByPath(own);
  if (page) return { kind: "classic" as const, page, look: page === pageByPath(own) ? undefined : (look as Concept) };
  return null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) return {};
  const { meta } = r.page;
  return { title: meta.title, description: meta.description, openGraph: { title: meta.title, description: meta.description } };
}

export default async function LandingRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) notFound();
  if (r.kind === "connector") return <YourAi page={r.page} concept={r.look} />;
  return <Page page={r.page} concept={r.look} />;
}
