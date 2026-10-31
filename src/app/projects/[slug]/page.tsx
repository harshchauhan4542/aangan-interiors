import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { img, ogImage } from "@/lib/data";
import { getProject, nextProject, projects } from "@/lib/projects";
import { SITE } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ParallaxScope } from "@/components/ui/ParallaxScope";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { CheckIcon, StarIcon } from "@/components/ui/Icons";
import { CtaBand } from "@/components/home/CtaBand";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  const description = `${p.summary} ${p.config}, ${p.area} in ${p.locality}, ${p.city}. Designed and built by ${SITE.name} in ${p.duration}.`;
  return {
    title: `${p.title}, ${p.locality} — ${p.config} Interior Design`,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", title: `${p.title} | ${SITE.name}`, description, url: `/projects/${p.slug}`, images: [ogImage(p.hero), ...p.gallery.slice(0, 2).map(ogImage)] },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // Params resolve inside Suspense so navigation can show the shell instantly.
  return (
    <Suspense fallback={<main id="main" aria-busy="true" className="h-[80svh] bg-teal" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const hero = img(p.hero);
  const more = [nextProject(p.slug), nextProject(nextProject(p.slug).slug), nextProject(nextProject(nextProject(p.slug).slug).slug)];

  const ld = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${p.title}, ${p.locality}`,
    url: `${SITE.url}/projects/${p.slug}`,
    description: p.summary,
    about: { "@type": "Residence", name: p.title, address: { "@type": "PostalAddress", addressLocality: p.city } },
    creator: { "@id": `${SITE.url}/#organization` },
    image: [p.hero, ...p.gallery].map((k) => ({ "@type": "ImageObject", contentUrl: img(k).src, description: img(k).alt })),
  };

  const specs = [
    ["Location", `${p.locality}, ${p.city}`],
    ["Configuration", p.config],
    ["Area", p.area],
    ["Timeline", p.duration],
    ["Budget", p.budget],
    ["Completed", String(p.year)],
  ];

  return (
    <ParallaxScope>
      <JsonLd data={ld} />
      <article>
        <header className="relative isolate flex min-h-[78svh] items-end overflow-hidden text-ivory">
          <Image src={hero.src} alt={hero.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-teal via-teal/40 to-transparent" />
          <div className="container-x pb-14 pt-40">
            <nav aria-label="Breadcrumb" className="text-sm text-ivory/75">
              <TransitionLink href="/" className="hover:text-brass-light">Home</TransitionLink>
              <span aria-hidden="true"> / </span>
              <TransitionLink href="/projects" className="hover:text-brass-light">Projects</TransitionLink>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{p.title}</span>
            </nav>
            <p className="mt-6 inline-block rounded-full bg-brass px-4 py-1.5 text-xs font-semibold">{p.type}</p>
            <RevealText as="h1" onScroll={false} delay={0.2} className="mt-5 max-w-4xl text-h1">{p.title}</RevealText>
            <p className="mt-5 max-w-2xl text-lead text-ivory/85">{p.summary}</p>
          </div>
        </header>

        <dl className="jaali-dark text-ivory">
          <div className="container-x grid grid-cols-2 gap-px md:grid-cols-3 lg:grid-cols-6">
            {specs.map(([k, v]) => (
              <div key={k} className="py-7 lg:px-2">
                <dt className="text-xs font-semibold text-brass-light">{k}</dt>
                <dd className="mt-2 font-display text-xl">{v}</dd>
              </div>
            ))}
          </div>
        </dl>

        <section aria-label="The story" className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker">The brief</p>
            <p className="mt-5 font-display text-2xl leading-snug md:text-3xl">{p.brief}</p>
          </div>
          <div className="space-y-6 text-lead text-muted lg:col-span-5 lg:col-start-6">
            {p.story.map((s) => <p key={s.slice(0, 20)}>{s}</p>)}
          </div>
          <aside className="lg:col-span-3">
            <div className="rounded-3xl bg-sand p-7">
              <p className="font-semibold">Highlights</p>
              <ul className="mt-4 space-y-3 text-[0.9375rem]">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3"><CheckIcon className="mt-1 size-4 shrink-0 text-brass" />{h}</li>
                ))}
              </ul>
              <p className="mt-7 font-semibold">Materials</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.materials.map((m) => <li key={m} className="rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold">{m}</li>)}
              </ul>
            </div>
          </aside>
        </section>

        <section aria-label="Photographs" className="container-x">
          <ProjectGallery images={p.gallery.map(img)} title={p.title} />
        </section>

        {p.review && (
          <Reveal as="section" className="container-x py-20 md:py-28" >
            <figure className="jaali-light mx-auto max-w-4xl rounded-[2rem] p-10 text-center md:p-16">
              <span className="flex justify-center text-brass">{Array.from({ length: 5 }, (_, k) => <StarIcon key={k} className="size-5" />)}</span>
              <blockquote className="mt-6 font-display text-2xl leading-snug md:text-4xl">&ldquo;{p.review.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-muted">{p.review.name}, homeowner</figcaption>
            </figure>
          </Reveal>
        )}

        <section aria-label="Start a similar project" className="container-x pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-teal p-8 text-ivory md:flex-row md:items-center md:p-12">
            <div>
              <p className="font-display text-3xl md:text-4xl">Want a home like this one?</p>
              <p className="mt-2 text-ivory/75">Share your floor plan and we will suggest a layout and budget, free.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TransitionLink href="/contact" className="btn btn-brass">Book a consultation</TransitionLink>
              <TransitionLink href="/#estimate" className="btn btn-outline-light">Estimate your cost</TransitionLink>
            </div>
          </div>
        </section>
      </article>

      <section aria-labelledby="more-title" className="bg-sand py-20 md:py-28">
        <div className="container-x">
          <h2 id="more-title" className="text-h2">More projects</h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {more.map((m) => {
              const a = img(m.hero);
              return (
                <li key={m.slug}>
                  <TransitionLink href={`/projects/${m.slug}`} data-cursor="View project" className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                      <Image src={a.src} alt={a.alt} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-105" />
                    </div>
                    <h3 className="mt-5 text-h3 group-hover:text-brass">{m.title}</h3>
                    <p className="mt-1 text-sm text-muted">{m.config}, {m.locality}, {m.city}</p>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand source={`project-${p.slug}`} />
    </ParallaxScope>
  );
}
