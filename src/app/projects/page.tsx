import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { CtaBand } from "@/components/home/CtaBand";
import { ParallaxScope } from "@/components/ui/ParallaxScope";
import { JsonLd } from "@/components/seo/JsonLd";
import { img, ogImage } from "@/lib/data";
import { projects } from "@/lib/projects";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const description = "Completed interior projects by Aangan: apartments and penthouses in Mumbai and Pune, villas in Bengaluru, offices in BKC and a boutique stay in Goa.";
  return {
    title: "Interior Design Projects",
    description,
    alternates: { canonical: "/projects" },
    openGraph: { title: `Projects | ${SITE.name}`, description, url: "/projects", images: [ogImage("villaDusk")] },
  };
}

const gallery = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: `${SITE.name} projects`,
  url: `${SITE.url}/projects`,
  publisher: { "@id": `${SITE.url}/#organization` },
  hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, url: `${SITE.url}/projects/${p.slug}`, locationCreated: `${p.locality}, ${p.city}`, image: img(p.hero).src })),
};

export default function ProjectsPage() {
  return (
    <ParallaxScope>
      <JsonLd data={gallery} />
      <PageHero
        image="villaDusk"
        title="Projects we are proud of."
        text="650 homes and workplaces since 2011. Here are a few, with the budgets, timelines and stories behind them."
        crumbs={[{ href: "/projects", label: "Projects" }]}
      />
      <section aria-label="All projects" className="container-x py-20 md:py-28">
        <ProjectsShowcase />
      </section>
      <CtaBand source="projects" />
    </ParallaxScope>
  );
}
