import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { Counter } from "@/components/ui/Counter";
import { ParallaxScope } from "@/components/ui/ParallaxScope";
import { Craft } from "@/components/home/Craft";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { allImages, ogImage } from "@/lib/data";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const description = `The story of ${SITE.name}: a Mumbai design and build studio founded in 2011, with its own joinery factory, 180 people and 650 homes delivered.`;
  return {
    title: "About the Studio",
    description,
    alternates: { canonical: "/about" },
    openGraph: { title: `About | ${SITE.name}`, description, url: "/about", images: [ogImage("havaliCourt")] },
  };
}

const MILESTONES = [
  { year: "2011", text: "Meera Iyer and Kabir Malhotra open a two-desk studio in Mumbai." },
  { year: "2014", text: "Our own joinery workshop opens in Bhiwandi, so every kitchen is made in-house." },
  { year: "2017", text: "A second studio opens in Koregaon Park, Pune." },
  { year: "2020", text: "Video consultations and WhatsApp site updates become standard for every client." },
  { year: "2023", text: "The factory expands to 40,000 sq ft with CNC and edge-banding lines." },
  { year: "2026", text: "650 homes and workplaces delivered across eight cities." },
];

const TEAM = [
  { value: 42, label: "Interior designers & architects" },
  { value: 28, label: "Site engineers & project managers" },
  { value: 110, label: "Carpenters, polishers & installers" },
];

const ld = { "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE.url}/about`, mainEntity: { "@id": `${SITE.url}/#organization` } };

export default function AboutPage() {
  return (
    <ParallaxScope>
      <JsonLd data={ld} />
      <PageHero
        image="havaliCourt"
        title="A courtyard at the heart of every home."
        text="Aangan is a design and build studio of 180 people. We started with one belief: the family who approves a design should receive exactly that home."
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section aria-labelledby="story-title" className="container-x grid items-center gap-16 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="kicker">Our story</p>
          <RevealText as="h2" id="story-title" className="mt-5 text-h2">An architect and a site engineer, tired of excuses.</RevealText>
          <Reveal stagger className="mt-8 space-y-5 text-lead text-muted">
            <p>
              Meera trained as an architect at the JJ School of Architecture; Kabir spent ten years running sites for Mumbai
              developers. Both had watched beautiful drawings fall apart in execution, with three contractors blaming each
              other and the client paying for it.
            </p>
            <p>
              So they built a studio that does everything: design, civil work, our own factory for furniture, and a project
              manager who answers the phone. Fifteen years later that is still the whole idea.
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:col-span-5 lg:col-start-8">
          <Frame asset="drafting" ratio={3 / 4} sizes="(min-width: 1024px) 20vw, 45vw" boxClassName="arch" parallax />
          <Frame asset="site" ratio={3 / 4} sizes="(min-width: 1024px) 20vw, 45vw" boxClassName="rounded-[2rem]" className="mt-16" parallax />
        </div>
      </section>

      <section aria-labelledby="team-title" className="jaali-dark py-24 text-ivory md:py-32">
        <div className="container-x">
          <h2 id="team-title" className="max-w-3xl text-h2">180 people, one team, from the first sketch to the last screw.</h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {TEAM.map((t) => (
              <li key={t.label} className="border-t border-ivory/20 pt-6">
                <p className="font-display text-6xl text-brass-light"><Counter value={t.value} /></p>
                <p className="mt-3 text-ivory/75">{t.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="timeline-title" className="container-x py-24 md:py-32">
        <p className="kicker">Fifteen years</p>
        <h2 id="timeline-title" className="mt-5 text-h2">How we got here.</h2>
        <Reveal stagger as="ol" className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line md:grid-cols-2 lg:grid-cols-3">
          {MILESTONES.map((m) => (
            <li key={m.year} className="bg-ivory p-8 md:p-10">
              <p className="font-display text-5xl text-brass">{m.year}</p>
              <p className="mt-4 leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="factory-title" className="bg-sand py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Frame asset="walnut" ratio={4 / 3} sizes="(min-width: 1024px) 50vw, 100vw" boxClassName="rounded-[2rem]" parallax className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="kicker">The Bhiwandi factory</p>
            <h2 id="factory-title" className="mt-5 text-h2">40,000 sq ft where your furniture is made.</h2>
            <p className="mt-6 text-lead text-muted">
              CNC cutting, automatic edge-banding, PU and veneer polishing and a 146-point quality check. Clients are welcome
              to visit and see their kitchen before it leaves.
            </p>
          </div>
        </div>
      </section>

      <Craft />
      <Testimonials />

      <section id="credits" aria-labelledby="credits-title" className="container-x scroll-mt-28 py-20">
        <h2 id="credits-title" className="font-sans text-base font-semibold tracking-normal">Image credits</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Photography on this site is library imagery from Unsplash and Wikimedia Commons, used under the licences below, and
          will be replaced with the studio&rsquo;s own project photography.
        </p>
        <ul className="mt-6 grid gap-x-10 gap-y-2 text-xs text-muted md:grid-cols-2 lg:grid-cols-3">
          {allImages.map((c) => (
            <li key={c.key}>
              <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{c.alt.split(",")[0]}</a>
              {", "}{c.credit}{c.license ? `, ${c.license}` : ""}
            </li>
          ))}
        </ul>
      </section>
      <CtaBand source="about" />
    </ParallaxScope>
  );
}
