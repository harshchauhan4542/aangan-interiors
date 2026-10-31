"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Flip, gsap, REDUCED, useGSAP } from "@/lib/gsap";
import { img } from "@/lib/data";
import { PROJECT_TYPES, projects, type ProjectType } from "@/lib/projects";
import { TransitionLink } from "@/components/layout/TransitionLink";

type Filter = "All" | ProjectType;
const FILTERS: Filter[] = ["All", ...PROJECT_TYPES];

/**
 * Filterable project grid. `limit` shows the first n matches (homepage); omit for the full archive.
 * `rail` turns the list into a swipeable row on phones.
 */
export function ProjectsShowcase({ limit, rail }: { limit?: number; rail?: boolean }) {
  const [filter, setFilter] = useState<Filter>("All");
  const scope = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const matches = projects.filter((p) => filter === "All" || p.type === filter);
  const visible = limit ? matches.slice(0, limit) : matches;

  function choose(next: Filter) {
    if (next === filter) return;
    flipState.current = Flip.getState(gsap.utils.toArray<HTMLElement>("[data-card]", scope.current));
    setFilter(next);
  }

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      const reduced = window.matchMedia(REDUCED).matches;
      Flip.from(state, {
        targets: gsap.utils.toArray<HTMLElement>("[data-card]", scope.current),
        duration: reduced ? 0 : 0.9,
        ease: "atelier",
        absolute: true,
        scale: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: reduced ? 0 : 0.8, delay: 0.15 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.94, duration: reduced ? 0 : 0.4 }),
      });
    },
    { dependencies: [filter], scope }
  );

  return (
    <div ref={scope}>
      <div role="group" aria-label="Filter projects" className={rail ? "chip-row" : "flex flex-wrap gap-2"}>
        {FILTERS.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.type === f).length;
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => choose(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                on ? "border-teal bg-teal text-ivory" : "border-line bg-white text-ink hover:border-teal"
              }`}
            >
              {f} <span className={on ? "text-brass-light" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">Showing {visible.length} projects</p>

      <ul className={`${rail ? "rail mt-8 md:mt-12" : "mt-12 grid"} gap-6 md:grid-cols-2 lg:grid-cols-12`}>
        {projects.map((p) => {
          const pos = visible.indexOf(p);
          // Rows alternate wide/narrow and narrow/wide so the grid never leaves a gap
          const wide = pos >= 0 && (pos % 2 === 0) === (Math.floor(pos / 2) % 2 === 0);
          const a = img(p.hero);
          return (
            <li
              key={p.slug}
              data-card
              data-flip-id={p.slug}
              hidden={pos === -1}
              className={wide ? "md:col-span-2 lg:col-span-7" : "lg:col-span-5"}
            >
              <TransitionLink href={`/projects/${p.slug}`} data-cursor="View project" className="group block">
                <div className={`relative overflow-hidden rounded-3xl bg-sand ${wide ? (rail ? "aspect-[4/5] md:aspect-[16/10]" : "aspect-[16/10]") : "aspect-[4/5] lg:aspect-[8/7]"}`}>
                  <Image
                    src={a.src}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, (min-width: 768px) 90vw, 95vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-ivory/90 px-4 py-1.5 text-xs font-semibold text-teal backdrop-blur">{p.type}</span>
                </div>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-h3 transition-colors group-hover:text-brass">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted">{p.locality}, {p.city}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 text-xs font-semibold">
                    <li className="rounded-full bg-sand px-3 py-1.5">{p.config}</li>
                    <li className="rounded-full bg-sand px-3 py-1.5">{p.area}</li>
                    <li className="rounded-full bg-sand px-3 py-1.5">{p.duration}</li>
                  </ul>
                </div>
              </TransitionLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
