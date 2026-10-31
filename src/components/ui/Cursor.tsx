"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A quiet disc that appears only over elements marked `data-cursor="Label"`.
 * Fine pointers only; the native cursor is untouched everywhere else.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!;
      const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
      let active: Element | null = null;

      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        const target = (e.target as Element | null)?.closest?.("[data-cursor]") ?? null;
        if (target === active) return;
        active = target;
        if (target) {
          label.current!.textContent = target.getAttribute("data-cursor");
          gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.7, ease: "atelier" });
        } else {
          gsap.to(el, { scale: 0.2, autoAlpha: 0, duration: 0.5, ease: "atelier" });
        }
      };
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.2, autoAlpha: 0 });
      window.addEventListener("pointermove", move, { passive: true });
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none invisible fixed left-0 top-0 z-[80] flex size-28 items-center justify-center rounded-full bg-brass/90 text-center"
    >
      <span ref={label} className="px-4 font-display text-[1.0625rem] italic leading-tight text-white" />
    </div>
  );
}
