import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Insights } from "@/components/home/Insights";
import { CtaBand } from "@/components/home/CtaBand";
import { ogImage } from "@/lib/data";
import { articles } from "@/lib/journal";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const description = "Practical interior design advice for Indian homes: false ceilings, kitchen chimneys, wardrobe lighting and Vastu for apartments.";
  return {
    title: "Design Insights Journal",
    description,
    alternates: { canonical: "/journal" },
    openGraph: { title: `Journal | ${SITE.name}`, description, url: "/journal", images: [ogImage("clerestoryLiving")] },
  };
}

export default function JournalPage() {
  return (
    <main id="main">
      <PageHero
        image="clerestoryLiving"
        title="Design insights for Indian homes."
        text="Short, practical notes from our designers and site engineers, written for families planning their interiors."
        crumbs={[{ href: "/journal", label: "Journal" }]}
      />
      <Insights limit={articles.length} rail={false} />
      <CtaBand source="journal" />
    </main>
  );
}
