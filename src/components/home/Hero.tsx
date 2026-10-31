"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { whenRevealed } from "@/lib/transition-state";
import { img } from "@/lib/data";
import { getProject } from "@/lib/projects";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { LeadForm } from "@/components/forms/LeadForm";
import { StarIcon } from "@/components/ui/Icons";

const SLIDES = ["malabar-hill-sea-view-residence", "whitefield-lakeside-villa", "koregaon-park-family-home", "bandra-gallery-penthouse"].map(
  (s) => getProject(s)!
);
const HOLD = 6.5;

export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const timer = useRef<gsap.core.Tween | null>(null);
  // False while the hero is unmounted or hidden (Next keeps visited pages alive in the background).
  const live = useRef(false);
  // Lets the intro timeline start the autoplay without referencing it before it is declared.
  const startAutoplay = useRef<() => void>(() => {});

  const slideEls = () => Array.from(scope.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  /** Stops the autoplay and any slide transition still in flight. */
  function stopAutoplay() {
    timer.current?.kill();
    timer.current = null;
    const root = scope.current;
    if (root) gsap.killTweensOf([...slideEls(), ...root.querySelectorAll("[data-slide] img"), ...root.querySelectorAll("[data-bar]")]);
  }

  // Runs on mount and when Next shows the page again; cleans up on unmount and when it is hidden.
  useEffect(() => {
    live.current = true;
    const root = scope.current;
    const t = timer;
    return () => {
      live.current = false;
      t.current?.kill();
      t.current = null;
      if (root) gsap.killTweensOf([...root.querySelectorAll("[data-slide]"), ...root.querySelectorAll("[data-slide] img"), ...root.querySelectorAll("[data-bar]")]);
    };
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const slides = slideEls();
      // Resume on whichever slide was showing (the page may be returning from the back button).
      gsap.set(slides, { autoAlpha: 0, zIndex: 1 });
      gsap.set(slides[current.current], { autoAlpha: 1, zIndex: 2 });
      gsap.set(q("[data-bar]"), { scaleX: 0 });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, (_ctx, contextSafe) => {
        let alive = true;
        let cancel = () => {};
        document.fonts.ready.then(
          contextSafe!(() => {
            if (!alive || !scope.current) return;
            const split = SplitText.create(q("h1")[0], { type: "lines,words", mask: "lines" });
            gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
            const tl = gsap
              .timeline({ paused: true })
              .from(slides[current.current].querySelector("img"), { scale: 1.18, duration: 2.6 }, 0)
              .from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.2)
              .from(q("[data-hero-fade]"), { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.7)
              .from(q("[data-hero-form]"), { y: 60, autoAlpha: 0, duration: 1.3 }, 0.6)
              .call(() => alive && startAutoplay.current(), [], 1.2);
            cancel = whenRevealed(() => tl.play());
          }) as () => void
        );
        return () => {
          alive = false;
          cancel();
        };
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
      });
      return () => stopAutoplay();
    },
    { scope }
  );

  // Progress bar fills over the hold time, then the next slide takes over.
  function schedule() {
    timer.current?.kill();
    const bar = scope.current?.querySelector(`[data-bar="${current.current}"]`);
    if (!live.current || !bar) return;
    timer.current = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: "none", onComplete: () => go(current.current + 1) });
  }

  function go(to: number) {
    const slides = slideEls();
    const next = (to + SLIDES.length) % SLIDES.length;
    const prev = current.current;
    if (!live.current || next === prev || !slides[next] || !slides[prev]) return;
    current.current = next;
    setActive(next);
    gsap.set(scope.current!.querySelectorAll("[data-bar]"), { scaleX: 0 });
    gsap.set(slides[next], { zIndex: 2 });
    gsap.set(slides[prev], { zIndex: 1 });
    gsap.fromTo(slides[next], { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.inOut", onComplete: () => gsap.set(slides[prev], { autoAlpha: 0 }) });
    const image = slides[next].querySelector("img");
    if (image) gsap.fromTo(image, { scale: 1.14 }, { scale: 1, duration: HOLD + 1.4, ease: "none" });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) schedule();
  }

  useEffect(() => {
    startAutoplay.current = schedule;
  });

  const slide = SLIDES[active];

  return (
    <section ref={scope} aria-label="Introduction" className="relative isolate overflow-hidden bg-teal text-ivory">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {SLIDES.map((p, i) => {
          const a = img(p.hero);
          return (
            <div key={p.slug} data-slide className="absolute inset-0">
              <Image src={a.src} alt="" fill sizes="100vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="object-cover" />
            </div>
          );
        })}
        {/* Neutral scrim (not a colour wash): photographs keep their true colours, text stays legible. */}
        <div className="absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgb(20_18_15/0.92)_0%,rgb(20_18_15/0.78)_45%,rgb(20_18_15/0.4)_72%,rgb(20_18_15/0.1)_100%)] lg:bg-[linear-gradient(90deg,rgb(20_18_15/0.86)_0%,rgb(20_18_15/0.66)_40%,rgb(20_18_15/0.22)_68%,rgb(20_18_15/0.08)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 z-[3] hidden h-48 bg-gradient-to-t from-[rgb(20_18_15/0.55)] to-transparent lg:block" />
      </div>

      <div className="container-x grid min-h-[calc(100svh-9rem)] items-end gap-12 pb-10 pt-40 md:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <p className="kicker !text-brass-light" data-hero-fade data-reveal>
            <span className="md:hidden">Interiors & turnkey build since 2011</span>
            <span className="hidden md:inline">Interior design & turnkey build, Mumbai since 2011</span>
          </p>
          <h1 className="mt-5 max-w-[14ch] text-[2.6rem] leading-[1.02] md:mt-6 md:text-h1" data-reveal>
            Homes designed around the way India lives.
          </h1>
          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ivory/85 md:mt-7 md:text-lead" data-hero-fade data-reveal>
            We design, manufacture and install your entire home with one team, one fixed quote and a 10-year warranty.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:flex md:mt-9" data-hero-fade data-reveal>
            <TransitionLink href="/#estimate" className="btn btn-brass !px-4 md:!px-7">Free estimate</TransitionLink>
            <TransitionLink href="/projects" className="btn btn-outline-light !px-4 md:!px-7">Our projects</TransitionLink>
          </div>
          <ul className="mt-7 flex flex-wrap items-center gap-2 text-xs text-ivory/90 md:mt-10 md:gap-x-8 md:gap-y-4 md:text-sm" data-hero-fade data-reveal>
            <li className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur md:bg-transparent md:p-0 md:backdrop-blur-none">
              <span className="flex text-brass-light">{Array.from({ length: 5 }, (_, i) => <StarIcon key={i} className="size-3.5 md:size-4" />)}</span>
              4.9 Google rating
            </li>
            <li className="rounded-full bg-white/10 px-3 py-1.5 backdrop-blur md:bg-transparent md:p-0 md:backdrop-blur-none">10-year warranty</li>
            <li className="rounded-full bg-white/10 px-3 py-1.5 backdrop-blur md:bg-transparent md:p-0 md:backdrop-blur-none">45-day delivery</li>
          </ul>
        </div>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block" data-hero-form data-reveal>
          <LeadForm source="home-hero" title="Get a free design consultation" />
        </div>
      </div>

      <div className="container-x relative z-10 flex items-end justify-between gap-5 border-t border-white/15 pb-20 pt-5 md:border-0 md:pb-8 md:pt-0">
        <p className="min-w-0 text-xs text-ivory/75 md:text-sm" aria-live="polite">
          <span className="block truncate font-display text-base text-ivory md:text-xl">{slide.title}</span>
          <span className="block truncate">{slide.config}, {slide.locality}</span>
        </p>
        <div className="flex shrink-0 items-center gap-2 pb-1 md:gap-3">
          {SLIDES.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${p.title}`}
              aria-current={i === active ? "true" : undefined}
              className="group relative h-1 w-7 overflow-hidden rounded-full bg-ivory/25 before:absolute before:-inset-3 before:content-[''] md:w-14"
            >
              <span data-bar={i} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-brass-light" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
