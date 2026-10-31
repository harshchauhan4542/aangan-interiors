import { WHY } from "@/lib/site";
import { WhyIcons } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { BeforeAfter } from "./BeforeAfter";

/** Dark jaali section: the drawing-to-home study, then the six promises. */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="jaali-dark py-16 text-ivory md:py-32">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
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

        <Reveal stagger as="ul" className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ivory/10 md:mt-24 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <li key={w.title} className="bg-teal p-5 md:p-10">
              {WhyIcons[i]("size-9 text-brass-light md:size-12")}
              <h3 className="mt-4 text-lg leading-snug md:mt-6 md:text-h3">{w.title}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ivory/70 md:mt-3 md:text-base">{w.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
