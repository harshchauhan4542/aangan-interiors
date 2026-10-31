import { WHY } from "@/lib/site";
import { WhyIcons } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { BeforeAfter } from "./BeforeAfter";

/** Dark jaali section: the drawing-to-home study, then the six promises. */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="jaali-dark py-24 text-ivory md:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker !text-brass-light">Why families choose Aangan</p>
            <RevealText as="h2" id="why-title" className="mt-5 text-h2">
              The home you approve is the home you receive.
            </RevealText>
            <p className="mt-6 text-lead text-ivory/75">
              Every project starts as a measured drawing and a 3D model you sign off. Then our own teams build it, exactly. Drag
              across the villa to see the drawing become the room.
            </p>
          </div>
          <div className="lg:col-span-8">
            <BeforeAfter />
          </div>
        </div>

        <Reveal stagger as="ul" className="mt-24 grid gap-px overflow-hidden rounded-3xl bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <li key={w.title} className="bg-teal p-8 md:p-10">
              {WhyIcons[i]("size-12 text-brass-light")}
              <h3 className="mt-6 text-h3">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/70">{w.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
