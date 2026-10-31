import Image from "next/image";
import { img } from "@/lib/data";
import { articles } from "@/lib/journal";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { Reveal } from "@/components/ui/Reveal";

const date = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export function Insights({ limit = 3 }: { limit?: number }) {
  return (
    <section aria-labelledby="insights-title" className="container-x py-24 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="kicker">Design insights</p>
          <h2 id="insights-title" className="mt-5 text-h2">Practical advice from our designers.</h2>
        </div>
        <TransitionLink href="/journal" className="btn btn-outline shrink-0">Read the journal</TransitionLink>
      </div>
      <Reveal stagger as="ul" className="mt-14 grid gap-8 md:grid-cols-3">
        {articles.slice(0, limit).map((a) => {
          const im = img(a.image);
          return (
            <li key={a.slug}>
              <TransitionLink href={`/journal/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
                  <Image src={im.src} alt={im.alt} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-105" />
                </div>
                <p className="mt-5 flex gap-3 text-sm text-muted">
                  <span className="font-semibold text-brass">{a.category}</span>
                  <span>{a.minutes} min read</span>
                  <time dateTime={a.date} className="hidden sm:inline">{date(a.date)}</time>
                </p>
                <h3 className="mt-2 text-h3 transition-colors group-hover:text-brass">{a.title}</h3>
              </TransitionLink>
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
