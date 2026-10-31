import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { CheckIcon } from "@/components/ui/Icons";

const POINTS = ["Architects, designers and site engineers under one roof", "Our own joinery factory in Bhiwandi", "Itemised quotes with no hidden charges", "Weekly site updates on WhatsApp"];

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="container-x grid items-center gap-16 py-24 md:py-32 lg:grid-cols-12">
      <div className="relative lg:col-span-6">
        <Frame asset="velvetDining" ratio={4 / 5} sizes="(min-width: 1024px) 38vw, 90vw" boxClassName="arch" className="w-[82%]" parallax />
        <Frame
          asset="carvedDoor"
          ratio={3 / 4}
          sizes="(min-width: 1024px) 18vw, 40vw"
          boxClassName="arch border-[6px] border-ivory"
          className="absolute -bottom-10 right-0 w-[42%]"
          focus="50% 30%"
        />
        <div className="absolute left-[60%] top-10 hidden rounded-2xl bg-teal p-5 text-ivory shadow-xl md:block">
          <p className="font-display text-4xl">15</p>
          <p className="text-xs text-ivory/70">years of homes</p>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="kicker">About the studio</p>
        <RevealText as="h2" id="intro-title" className="mt-5 text-h2">
          Design you can live in, built by the people who drew it.
        </RevealText>
        <Reveal stagger className="mt-7 space-y-5 text-lead text-muted">
          <p>
            Aangan means courtyard: the open heart of a traditional Indian home, where the family gathers. We bring that
            feeling into modern apartments and villas, with layouts that work for joint families, festivals and everyday
            cooking.
          </p>
          <p>Because we design and build, the home you approve in 3D is the home you receive.</p>
        </Reveal>
        <Reveal stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p} className="flex gap-3 text-[0.9375rem]">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sand text-brass"><CheckIcon className="size-3.5" /></span>
              {p}
            </li>
          ))}
        </Reveal>
        <TransitionLink href="/about" className="btn btn-teal mt-10">Meet the studio</TransitionLink>
      </div>
    </section>
  );
}
