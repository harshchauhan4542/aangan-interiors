import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Frame } from "@/components/ui/Frame";
import { CtaBand } from "@/components/home/CtaBand";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { img, ogImage } from "@/lib/data";
import { articles, getArticle } from "@/lib/journal";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, url: `/journal/${a.slug}`, publishedTime: a.date, images: [ogImage(a.image)] },
  };
}

export default function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <Suspense fallback={<main id="main" aria-busy="true" className="h-[60svh] bg-teal" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    image: img(a.image).src,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: `${SITE.url}/journal/${a.slug}`,
  };

  return (
    <main id="main">
      <JsonLd data={ld} />
      <PageHero image={a.image} title={a.title} text={a.excerpt} crumbs={[{ href: "/journal", label: "Journal" }, { href: `/journal/${a.slug}`, label: a.category }]}>
        <p className="mt-8 text-sm text-ivory/70">
          {a.minutes} min read, <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>
        </p>
      </PageHero>
      <article className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-2">
          {a.sections.map((s) => (
            <section key={s.heading} className="mb-12">
              <h2 className="text-h3 md:text-[2rem]">{s.heading}</h2>
              {s.body.map((b) => (
                <p key={b.slice(0, 24)} className="mt-5 max-w-[65ch] text-lead text-muted">{b}</p>
              ))}
            </section>
          ))}
        </div>
        <aside className="lg:col-span-3 lg:col-start-10">
          <div className="sticky top-28 space-y-8">
            <Frame asset={a.image} ratio={3 / 4} sizes="(min-width: 1024px) 22vw, 90vw" boxClassName="arch" />
            <div>
              <p className="font-semibold">Keep reading</p>
              <ul className="mt-4 space-y-4">
                {others.map((o) => (
                  <li key={o.slug}>
                    <TransitionLink href={`/journal/${o.slug}`} className="font-display text-xl leading-snug hover:text-brass">{o.title}</TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </article>
      <CtaBand source={`journal-${a.slug}`} />
    </main>
  );
}
