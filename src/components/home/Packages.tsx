import { PACKAGES } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/ui/Icons";

export function Packages() {
  return (
    <section aria-labelledby="packages-title" className="container-x py-24 md:py-32">
      <SectionHeading
        id="packages-title"
        align="center"
        kicker="Packages"
        title="Three ways to begin."
        text="Every package includes design, 3D visuals, factory-made furniture, installation and a dedicated project manager. Rates are per square foot of carpet area."
      />
      <Reveal stagger as="ul" className="mt-16 grid gap-6 lg:grid-cols-3">
        {PACKAGES.map((p) => (
          <li
            key={p.name}
            className={`relative flex flex-col rounded-[2rem] p-8 md:p-10 ${p.featured ? "jaali-dark text-ivory lg:-mt-6 lg:pb-16" : "border border-line bg-white"}`}
          >
            {p.featured && <span className="absolute right-8 top-8 rounded-full bg-brass px-3 py-1 text-xs font-semibold text-white">Most chosen</span>}
            <h3 className="font-display text-4xl">{p.name}</h3>
            <p className={`mt-2 text-sm ${p.featured ? "text-ivory/70" : "text-muted"}`}>{p.for}</p>
            <p className="mt-8">
              <span className="text-sm">from </span>
              <span className={`font-display text-5xl ${p.featured ? "text-brass-light" : "text-teal"}`}>₹{p.rate.toLocaleString("en-IN")}</span>
              <span className="text-sm"> / sq ft</span>
            </p>
            <ul className={`mt-8 flex-1 space-y-3 border-t pt-8 ${p.featured ? "border-ivory/15" : "border-line"}`}>
              {p.items.map((it) => (
                <li key={it} className="flex gap-3 text-[0.9375rem]">
                  <CheckIcon className={`mt-1 size-4 shrink-0 ${p.featured ? "text-brass-light" : "text-brass"}`} />
                  {it}
                </li>
              ))}
            </ul>
            <TransitionLink href="/contact" className={`btn mt-10 ${p.featured ? "btn-brass" : "btn-teal"}`}>
              Ask about {p.name}
            </TransitionLink>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
