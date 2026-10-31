import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LeadForm } from "@/components/forms/LeadForm";
import { Faq } from "@/components/home/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImage } from "@/lib/data";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const description = `Book a free interior design consultation with ${SITE.name}. Tell us about your home and a designer will get back to you within one working day.`;
  return {
    title: "Book a Free Consultation",
    description,
    alternates: { canonical: "/contact" },
    openGraph: { title: `Free consultation | ${SITE.name}`, description, url: "/contact", images: [ogImage("warmDining")] },
  };
}

const ld = { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE.url}/contact`, mainEntity: { "@id": `${SITE.url}/#organization` } };

const NEXT_STEPS = [
  { title: "We get back to you", text: "A designer reviews your details and reaches out within one working day to understand your home." },
  { title: "Free consultation", text: "Meet at our studio, at your site or on a video call. Bring your floor plan and any ideas you love." },
  { title: "Layout & budget", text: "Within a week you receive a first layout, a mood board and an honest budget range." },
];

export default function ContactPage() {
  return (
    <main id="main">
      <JsonLd data={ld} />
      <PageHero
        image="warmDining"
        title="Let's talk about your home."
        text="Book a free consultation at our studio, at your site, or on a video call. A designer gets back to you within one working day."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section aria-label="Consultation request" className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">What happens next</p>
          <h2 className="mt-5 text-h2">Three simple steps to your first design.</h2>
          <ol className="mt-10 space-y-5">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 rounded-3xl bg-sand p-6">
                <span className="font-display text-4xl leading-none text-brass">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{s.title}</span>
                  <span className="mt-1 block text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            We currently work in {SITE.cities.slice(0, -1).join(", ")} and {SITE.cities.at(-1)}.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="lg:sticky lg:top-28">
            <LeadForm source="contact-page" variant="full" title="Tell us about your home" className="border border-line" />
          </div>
        </div>
      </section>
      <div className="bg-sand"><Faq /></div>
    </main>
  );
}
