"use client";

import { useRef, useState } from "react";
import { gsap, REDUCED, useGSAP } from "@/lib/gsap";
import { TESTIMONIALS } from "@/lib/site";
import { ArrowIcon, StarIcon } from "@/components/ui/Icons";

const initials = (n: string) => n.split(/\s|&/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

export function Testimonials() {
  const [i, setI] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: card });

  const go = (d: number) =>
    contextSafe(() => {
      const next = (i + d + TESTIMONIALS.length) % TESTIMONIALS.length;
      const reduced = window.matchMedia(REDUCED).matches;
      gsap.to(card.current, {
        autoAlpha: 0,
        x: reduced ? 0 : -30 * d,
        duration: reduced ? 0 : 0.35,
        ease: "power2.in",
        onComplete: () => {
          setI(next);
          gsap.fromTo(card.current, { autoAlpha: 0, x: reduced ? 0 : 40 * d }, { autoAlpha: 1, x: 0, duration: reduced ? 0 : 0.7 });
        },
      });
    })();

  const t = TESTIMONIALS[i];

  return (
    <section aria-labelledby="reviews-title" className="jaali-light py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">Client stories</p>
          <h2 id="reviews-title" className="mt-5 text-h2">Rated 4.9 by 480 families.</h2>
          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <span className="font-display text-5xl text-teal">4.9</span>
            <span>
              <span className="flex text-brass">{Array.from({ length: 5 }, (_, k) => <StarIcon key={k} className="size-5" />)}</span>
              <span className="mt-1 block text-sm text-muted">480 reviews on Google</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div ref={card} className="relative rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-40px_rgb(15_59_58/0.5)] md:p-14" aria-live="polite">
            <span aria-hidden="true" className="absolute right-10 top-4 font-display text-[9rem] leading-none text-sand">&rdquo;</span>
            <span className="flex text-brass">{Array.from({ length: 5 }, (_, k) => <StarIcon key={k} className="size-4" />)}</span>
            <blockquote className="relative mt-6 font-display text-2xl leading-snug md:text-[2rem]">{t.quote}</blockquote>
            <div className="mt-10 flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-teal font-semibold text-ivory">{initials(t.name)}</span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-sm text-muted">{t.place}</span>
              </span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted">{i + 1} of {TESTIMONIALS.length}</p>
            <div className="flex gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex size-12 items-center justify-center rounded-full border border-teal text-teal transition-colors hover:bg-teal hover:text-ivory">
                <ArrowIcon className="size-4 rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex size-12 items-center justify-center rounded-full bg-teal text-ivory transition-colors hover:bg-teal-soft">
                <ArrowIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
