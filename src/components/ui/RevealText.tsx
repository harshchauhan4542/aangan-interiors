"use client";

import { useRef, type ElementType } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { whenRevealed } from "@/lib/transition-state";

type Props<T extends ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
  id?: string;
  /** Start the reveal on scroll (default) or immediately */
  onScroll?: boolean;
  delay?: number;
};

/** Headline that rises line by line from behind a mask the first time it enters view. */
export function RevealText<T extends ElementType = "h2">({
  as,
  className = "",
  children,
  id,
  onScroll = true,
  delay = 0,
}: Props<T>) {
  const Tag = (as ?? "h2") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, (_ctx, contextSafe) => {
        const el = ref.current!;
        let split: SplitText | undefined;
        let cancelled = false;
        let cancelReveal = () => {};
        // contextSafe keeps the async-created split, tween and trigger inside this context for cleanup
        document.fonts.ready.then((contextSafe!(() => {
          if (cancelled) return;
          split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "line" });
          gsap.set(el, { autoAlpha: 1 });
          const tween = gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.4,
            stagger: 0.1,
            delay,
            paused: !onScroll,
            scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
          });
          // Intro headlines wait for the page curtain to lift
          if (!onScroll) cancelReveal = whenRevealed(() => tween.play());
        }) as () => void));
        return () => {
          cancelled = true;
          cancelReveal();
          split?.revert();
        };
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
