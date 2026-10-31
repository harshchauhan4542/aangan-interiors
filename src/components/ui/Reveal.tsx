"use client";

import { useRef, type ElementType } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  className?: string;
  children: React.ReactNode;
  /** Animate direct children one after another instead of the wrapper as a whole */
  stagger?: boolean;
  y?: number;
  id?: string;
};

/** Rises content into place the first time it scrolls into view. */
export function Reveal({ as, className = "", children, stagger, y = 40, id }: Props) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = stagger ? Array.from(el.children) : [el];
        gsap.set(el, { autoAlpha: 1 });
        gsap.from(targets, {
          autoAlpha: 0,
          y,
          duration: 1.1,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} data-reveal="" id={id}>
      {children}
    </Tag>
  );
}
