"use client";

import { useRef, useState } from "react";
import { gsap, REDUCED, useGSAP } from "@/lib/gsap";
import { FAQS } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { PlusIcon } from "@/components/ui/Icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const scope = useRef<HTMLDivElement>(null);

  // Animate panel height open and closed; content stays in the DOM for search engines.
  useGSAP(
    () => {
      const reduced = window.matchMedia(REDUCED).matches;
      gsap.utils.toArray<HTMLElement>("[data-panel]", scope.current).forEach((el, i) => {
        gsap.to(el, { height: i === open ? "auto" : 0, duration: reduced ? 0 : 0.6, ease: "atelier" });
      });
    },
    { dependencies: [open], scope }
  );

  return (
    <section aria-labelledby="faq-title" className="container-x grid gap-14 py-16 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="kicker">Questions</p>
        <h2 id="faq-title" className="mt-5 text-h2">Asked by almost every family.</h2>
        <div className="mt-10 rounded-3xl bg-sand p-8">
          <p className="font-display text-2xl">Still deciding?</p>
          <p className="mt-2 text-muted">Talk to a designer today. It costs nothing and you will leave with a clear budget.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TransitionLink href="/contact" className="btn btn-teal">Book a consultation</TransitionLink>
            <TransitionLink href="/#estimate" className="btn btn-outline">Estimate the cost</TransitionLink>
          </div>
        </div>
      </div>
      <div ref={scope} className="lg:col-span-7 lg:col-start-6">
        <ul className="divide-y divide-line border-y border-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <h3 className="font-sans text-base font-normal tracking-normal">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left text-lg font-semibold md:text-xl"
                  >
                    {f.q}
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${isOpen ? "rotate-45 bg-teal text-ivory" : "bg-sand text-teal"}`}>
                      <PlusIcon />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} data-panel className="overflow-hidden" style={{ height: i === 0 ? "auto" : 0 }}>
                  <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
