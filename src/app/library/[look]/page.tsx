import { notFound } from "next/navigation";
import { Page } from "@/components/Page";
import { YourAi } from "@/components/your-ai/YourAi";
import { yourAi } from "@/content/pages/your-ai";
import { SAMPLE } from "../sample";

type Params = { look: string };

export const dynamicParams = false;
export const metadata = { title: "Section library · Whatsable" };

export function generateStaticParams(): Params[] {
  return ["a", "b", "c", "d"].map((look) => ({ look }));
}

/** Every section of one look, in its default order, each with a tag naming its key and file. */
export default async function LookLibrary({ params }: { params: Promise<Params> }) {
  const { look } = await params;
  if (look === "d") return <YourAi page={yourAi} concept="d" labels />;
  if (look === "a" || look === "b" || look === "c") return <Page page={SAMPLE} concept={look} labels />;
  notFound();
}
