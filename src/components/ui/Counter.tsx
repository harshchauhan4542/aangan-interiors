"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const fmt = (n: number, decimals: number) => n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** A number that counts up from zero when it first comes into view. */
export function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const el = ref.current!;
      const state = { n: 0 };
      el.textContent = fmt(0, decimals);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () =>
          gsap.to(state, {
            n: value,
            duration: 2.2,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = fmt(state.n, decimals);
            },
          }),
      });
      return () => {
        st.kill();
        el.textContent = fmt(value, decimals);
      };
    });
  });

  return (
    <>
      <span ref={ref}>{fmt(value, decimals)}</span>
      {suffix}
    </>
  );
}
