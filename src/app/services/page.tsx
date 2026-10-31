import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxScope } from "@/components/ui/ParallaxScope";
import { Packages } from "@/components/home/Packages";
import { ProcessScroll } from "@/components/home/ProcessScroll";
import { KitchenCollections } from "@/components/home/KitchenCollections";
import { CtaBand } from "@/components/home/CtaBand";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { CheckIcon } from "@/components/ui/Icons";
import { ogImage } from "@/lib/data";
import { SERVICES, SERVICE_DETAILS, SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const description = "Full home interiors, modular kitchens, wardrobes, pooja units, bathrooms, renovation and office interiors in Mumbai, Pune and Bengaluru, with starting prices.";
  return {
    title: "Interior Design Services & Prices",
    description,
    alternates: { canonical: "/services" },
    openGraph: { title: `Services | ${SITE.name}`, description, url: "/services", images: [ogImage("greenKitchen")] },
  };
}

const ld = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": `${SITE.url}/#organization` }, url: `${SITE.url}/services#${s.slug}` },
  })),
};

export default function ServicesPage() {
  return (
    <ParallaxScope>
      <JsonLd data={ld} />
      <PageHero
        image="greenKitchen"
        title="Interior services for every room in the house."
        text="Choose one room or the whole home. Every service is designed in our studio, made in our factory and installed by our own teams."
        crumbs={[{ href: "/services", label: "Services" }]}
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="block rounded-full border border-ivory/30 px-4 py-2 text-sm transition-colors hover:border-brass-light hover:text-brass-light">{s.title}</a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-x space-y-28 py-24 md:space-y-40 md:py-32">
        {SERVICES.map((s, i) => {
          const d = SERVICE_DETAILS[s.slug];
          const flip = i % 2 === 1;
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-12">
              <Frame
                asset={s.image}
                ratio={4 / 5}
                sizes="(min-width: 1024px) 38vw, 90vw"
                boxClassName={i % 3 === 0 ? "arch" : "rounded-[2rem]"}
                parallax
                className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}
              />
              <Reveal className={`lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
                <h2 id={`${s.slug}-title`} className="text-h2">{s.title}</h2>
                <p className="mt-6 text-lead text-muted">{s.text}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {d.includes.map((it) => (
                    <li key={it} className="flex gap-3 text-[0.9375rem]"><CheckIcon className="mt-1 size-4 shrink-0 text-brass" />{it}</li>
                  ))}
                </ul>
                <p className="mt-8 text-sm text-muted">Starting from <span className="font-display text-2xl text-teal">{d.from}</span></p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <TransitionLink href="/contact" className="btn btn-teal">Get a quote</TransitionLink>
                  <TransitionLink href="/contact" className="btn btn-outline">Book a site visit</TransitionLink>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      <KitchenCollections />
      <ProcessScroll />
      <div className="bg-sand"><Packages /></div>
      <CtaBand source="services" />
    </ParallaxScope>
  );
}
