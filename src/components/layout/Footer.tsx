import { NAV, SERVICES, SITE } from "@/lib/site";
import { projects } from "@/lib/projects";
import { TransitionLink } from "./TransitionLink";

export function Footer() {
  return (
    <footer className="jaali-dark pb-20 text-ivory/75 md:pb-0">
      <div className="container-x grid gap-14 pb-14 pt-24 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-4xl text-ivory">{SITE.name}</p>
          <p className="mt-5 max-w-sm leading-relaxed">
            An interior design and turnkey build studio. We design, make and install everything from the false ceiling to the
            last cushion, with one team and one fixed quote.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TransitionLink href="/contact" className="btn btn-brass">Book a free consultation</TransitionLink>
            <TransitionLink href="/#estimate" className="btn btn-outline-light">Estimate your cost</TransitionLink>
          </div>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <p className="font-semibold text-ivory">Services</p>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <TransitionLink href={`/services#${s.slug}`} className="transition-colors hover:text-brass-light">{s.title}</TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Recent projects" className="lg:col-span-3">
          <p className="font-semibold text-ivory">Recent projects</p>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {projects.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <TransitionLink href={`/projects/${p.slug}`} className="transition-colors hover:text-brass-light">
                  {p.title}, {p.locality}
                </TransitionLink>
              </li>
            ))}
            <li>
              <TransitionLink href="/journal" className="transition-colors hover:text-brass-light">Design insights journal</TransitionLink>
            </li>
          </ul>
        </nav>

        <nav aria-label="Studio" className="lg:col-span-2">
          <p className="font-semibold text-ivory">Studio</p>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {NAV.map((l) => (
              <li key={l.href}>
                <TransitionLink href={l.href} className="transition-colors hover:text-brass-light">{l.label}</TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-x border-t border-ivory/15 py-8">
        <p className="text-sm">
          <span className="text-ivory">Cities we serve: </span>
          {SITE.cities.join(", ")}
        </p>
        <div className="mt-6 flex flex-col justify-between gap-4 text-sm md:flex-row">
          <p>© {SITE.founded}–2026 {SITE.name}. All rights reserved.</p>
          <TransitionLink href="/about#credits" className="hover:text-brass-light">Image credits</TransitionLink>
        </div>
      </div>
    </footer>
  );
}
