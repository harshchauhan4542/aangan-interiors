"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { img } from "@/lib/data";
import { KITCHEN_COLLECTIONS } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckIcon } from "@/components/ui/Icons";

/** Four named kitchen styles; choosing one cross-fades the photograph and its specification. */
export function KitchenCollections() {
  const [active, setActive] = useState(0);
  const scope = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope });

  const pick = (i: number) =>
    contextSafe(() => {
      if (i === active) return;
      setActive(i);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        requestAnimationFrame(() => {
          gsap.fromTo("[data-k-image]", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.1, ease: "curtain" });
          gsap.from("[data-k-spec] > *", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06 });
        });
      });
    })();

  const k = KITCHEN_COLLECTIONS[active];
  const a = img(k.image);

  return (
    <section aria-labelledby="kitchens-title" className="py-16 md:py-32">
      <div ref={scope} className="container-x">
        <SectionHeading
          id="kitchens-title"
          kicker="Modular kitchen collections"
          title="Four kitchens, endlessly made your own."
          text="Start from a collection, then change any finish, handle or layout. Every kitchen is made in our factory with BWP plywood and a 10-year warranty."
        />

        <div role="tablist" aria-label="Kitchen collections" className="chip-row mt-8 md:mt-12">
          {KITCHEN_COLLECTIONS.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              type="button"
              id={`k-tab-${i}`}
              aria-selected={i === active}
              aria-controls="k-panel"
              onClick={() => pick(i)}
              className={`rounded-full px-5 py-2.5 font-display text-base md:px-6 md:py-3 md:text-lg transition-colors duration-300 ${
                i === active ? "bg-teal text-ivory" : "bg-sand text-ink hover:bg-sand-deep"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div id="k-panel" role="tabpanel" aria-labelledby={`k-tab-${active}`} className="mt-8 grid overflow-hidden rounded-[2rem] bg-sand lg:grid-cols-12">
          <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[560px]" data-k-image>
            <Image key={a.key} src={a.src} alt={a.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-6 md:p-12 lg:col-span-5" data-k-spec>
            <p className="text-sm font-semibold text-brass">{k.layout}</p>
            <h3 className="mt-2 font-display text-3xl md:mt-3 md:text-5xl">{k.name}</h3>
            <ul className="mt-6 grid gap-3 text-[0.9375rem] md:mt-8 md:gap-4 md:text-base">
              {k.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal text-ivory"><CheckIcon className="size-3.5" /></span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex md:mt-10">
              <TransitionLink href="/contact" className="btn btn-teal !px-4">Enquire now</TransitionLink>
              <a href="#estimate" className="btn btn-outline !px-4">Estimate cost</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
