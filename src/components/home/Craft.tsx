import { CRAFT } from "@/lib/site";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";

/** The Indian craft the studio commissions, set in arched frames like a row of mehrabs. */
export function Craft() {
  return (
    <section aria-labelledby="craft-title" className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">Rooted in Indian craft</p>
          <RevealText as="h2" id="craft-title" className="mt-5 text-h2">
            Modern homes, made with hands that remember.
          </RevealText>
        </div>
        <p className="text-lead text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
          We work with carvers, stone polishers, block printers and brass smiths across India, so a modern apartment can still
          carry something only a craftsperson could make.
        </p>
      </div>

      <Reveal stagger as="ul" className="container-x mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CRAFT.map((c, i) => (
          <li key={c.title} className={i % 2 ? "lg:mt-16" : ""}>
            <Frame asset={c.image} ratio={3 / 4} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" boxClassName="arch" />
            <h3 className="mt-6 text-h3">{c.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
          </li>
        ))}
      </Reveal>

      <div className="container-x mt-20">
        <div className="relative overflow-hidden rounded-[2rem]">
          <Frame asset="sandstoneCourt" ratio={21 / 8} sizes="100vw" parallax focus="50% 60%" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-teal/85 via-teal/20 to-transparent p-8 md:p-12">
            <p className="max-w-xl font-display text-2xl text-ivory md:text-4xl">
              &ldquo;Every home should have one thing in it that took someone a month to make.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
