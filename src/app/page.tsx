import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { StatsBand } from "@/components/home/StatsBand";
import { Intro } from "@/components/home/Intro";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { KitchenCollections } from "@/components/home/KitchenCollections";
import { WhyUs } from "@/components/home/WhyUs";
import { ProcessScroll } from "@/components/home/ProcessScroll";
import { CostEstimator } from "@/components/home/CostEstimator";
import { Packages } from "@/components/home/Packages";
import { Craft } from "@/components/home/Craft";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { Insights } from "@/components/home/Insights";
import { CtaBand } from "@/components/home/CtaBand";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ParallaxScope } from "@/components/ui/ParallaxScope";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImage } from "@/lib/data";
import { FAQS, SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: `${SITE.name} — Interior Designers in Mumbai, Pune & Bengaluru` },
    description: SITE.description,
    alternates: { canonical: "/" },
    openGraph: { title: `${SITE.name} — Interior design & turnkey build`, description: SITE.description, url: "/", images: [ogImage("archLiving")] },
  };
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <ParallaxScope>
      <JsonLd data={faqLd} />
      <Hero />
      <StatsBand />
      <Intro />
      <ServicesGrid />
      <section aria-labelledby="work-title" className="container-x py-16 md:py-32">
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-12 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            kicker="Featured projects"
            title="Homes we have handed over."
            text="Apartments, villas, offices and boutique stays across India, each delivered on a fixed quote."
          />
          <TransitionLink href="/projects" className="btn btn-teal hidden shrink-0 md:inline-flex">See all projects</TransitionLink>
        </div>
        <ProjectsShowcase limit={4} rail />
        <TransitionLink href="/projects" className="btn btn-teal mt-6 w-full md:hidden">See all projects</TransitionLink>
      </section>
      <WhyUs />
      <KitchenCollections />
      <ProcessScroll />
      <CostEstimator />
      <Packages />
      <Craft />
      <Testimonials />
      <Faq />
      <Insights />
      <CtaBand source="home-footer" />
    </ParallaxScope>
  );
}
