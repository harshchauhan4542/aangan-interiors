"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Every `[data-parallax]` photograph inside drifts gently within its crop while it crosses the screen. */
export function ParallaxScope({ children, className }: { children: React.ReactNode; className?: string }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope.current).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
    },
    { scope }
  );

  return (
    <main ref={scope} id="main" className={className}>
      {children}
    </main>
  );
}
