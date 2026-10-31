"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { PROCESS } from "@/lib/site";
import { Frame } from "@/components/ui/Frame";

const STEP_IMAGES = ["warmDining", "drafting", "archLiving", "carvedDoor", "site", "chandelierBedroom"];

/**
 * Six steps from first call to move-in. On large screens the section pins and the steps travel
 * sideways as you scroll; elsewhere they simply stack.
 */
export function ProcessScroll() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to("[data-process-bar]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
        return () => {
          tween.scrollTrigger?.kill();
          ScrollTrigger.refresh();
        };
      });
    },
    { scope: section }
  );

  return (
    <section ref={section} aria-labelledby="process-title" className="overflow-hidden bg-ivory py-16 md:py-32 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="kicker">How it works</p>
          <h2 id="process-title" className="mt-5 max-w-2xl text-h2">From first call to move&#8209;in, in six steps.</h2>
        </div>
        <p className="max-w-sm text-muted">A typical 3 BHK moves from consultation to handover in 10 to 14 weeks.</p>
      </div>
      <div className="container-x mt-6 hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-line">
          <div data-process-bar className="h-px origin-left scale-x-0 bg-brass" />
        </div>
      </div>
      <ol ref={track} className="container-x rail-inset mt-8 md:mt-12 md:grid-cols-2 md:gap-6 lg:flex lg:w-max lg:max-w-none lg:gap-8">
        {PROCESS.map((s, i) => (
          <li key={s.title} className="flex flex-col overflow-hidden rounded-3xl bg-sand lg:w-[26rem]">
            <Frame asset={STEP_IMAGES[i]} ratio={16 / 10} sizes="(min-width: 1024px) 26rem, (min-width: 768px) 45vw, 90vw" />
            <div className="flex flex-1 flex-col p-5 md:p-7">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl text-brass md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-teal">{s.time}</span>
              </div>
              <h3 className="mt-3 text-h3 md:mt-5">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted md:mt-3 md:text-base">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
