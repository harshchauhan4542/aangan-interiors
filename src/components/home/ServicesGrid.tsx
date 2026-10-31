import Image from "next/image";
import { img } from "@/lib/data";
import { SERVICES } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ArrowIcon } from "@/components/ui/Icons";

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="jaali-light py-16 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            kicker="What we design"
            title="Every room, every detail, one team."
            text="Choose a single room or hand us the keys to the whole home. Each service is designed, made and installed by Aangan."
          />
          <TransitionLink href="/services" className="btn btn-outline hidden shrink-0 md:inline-flex">All services</TransitionLink>
        </div>

        <Reveal stagger as="ul" className="rail mt-10 md:mt-16 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const a = img(s.image);
            return (
              <li key={s.slug}>
                <TransitionLink href={`/services#${s.slug}`} className="group block h-full rounded-3xl bg-ivory p-2.5 shadow-[0_18px_40px_-28px_rgb(29_27_24/0.35)] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgb(29_27_24/0.45)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
                    <Image
                      src={a.src}
                      alt={a.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 80vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-3 pb-4 pt-5 md:px-4">
                    <h3 className="text-h3">{s.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{s.text}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brass">
                      Explore <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </TransitionLink>
              </li>
            );
          })}
        </Reveal>
        <TransitionLink href="/services" className="btn btn-outline mt-6 w-full md:hidden">All services</TransitionLink>
      </div>
    </section>
  );
}
