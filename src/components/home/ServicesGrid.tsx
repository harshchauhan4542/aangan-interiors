import Image from "next/image";
import { img } from "@/lib/data";
import { SERVICES } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ArrowIcon } from "@/components/ui/Icons";

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="jaali-light py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            kicker="What we design"
            title="Every room, every detail, one team."
            text="Choose a single room or hand us the keys to the whole home. Each service is designed, made and installed by Aangan."
          />
          <TransitionLink href="/services" className="btn btn-outline shrink-0">All services</TransitionLink>
        </div>

        <Reveal stagger as="ul" className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const a = img(s.image);
            return (
              <li key={s.slug}>
                <TransitionLink href={`/services#${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-teal text-ivory">
                  <Image
                    src={a.src}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal via-teal/30 to-transparent transition-opacity duration-700 group-hover:from-teal group-hover:via-teal/70" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="text-h3">{s.title}</h3>
                    <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/80 opacity-0 transition-all duration-700 ease-[var(--ease-atelier)] group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100">
                      {s.text}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brass-light">
                      Explore <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </TransitionLink>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
