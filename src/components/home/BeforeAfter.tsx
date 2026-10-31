"use client";

import { useRef, useState } from "react";
import { Draggable, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { Frame } from "@/components/ui/Frame";

/** Survey drawing of the room in one-point perspective, laid over the photograph. */
function SurveyDrawing() {
  const ink = "#0f3b3a";
  const note = "#b88a3e";
  return (
    <svg viewBox="0 0 1500 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <rect width="1500" height="1000" fill="#efe5d5" />
      <g fill="none" stroke={ink} strokeWidth="1.5" vectorEffect="non-scaling-stroke" transform="translate(1500 0) scale(-1 1)">
        <rect x="520" y="330" width="540" height="370" />
        <path d="M0 0 520 330M1500 0 1060 330M0 1000 520 700M1500 1000 1060 700" />
        <path d="M140 88.8V919.2M300 190.4V826.9M420 266.5V757.7" />
        <path d="M80 50.8V955.4M220 139.6V873M360 228.5V792.3M470 298.3V728.8" strokeOpacity="0.35" />
        <path d="M1150 262.5V761.4M1260 180V836.4M1390 82.5V925" />
        <path d="M630 612h300v62H630zM630 612l-18-22h336l-18 22M612 590v66l18 18M948 590v66l-18 18" />
        <path d="M700 735h170l30 30H670z" />
        <ellipse cx="790" cy="150" rx="24" ry="7" />
        <ellipse cx="790" cy="245" rx="18" ry="5" />
        <path d="M640 700 520 1000M790 700V1000M940 700l120 300" strokeOpacity="0.3" />
      </g>
      <g stroke={note} strokeWidth="1" fill={note} vectorEffect="non-scaling-stroke" fontFamily="var(--font-manrope)" fontSize="22">
        <path d="M440 312h540M440 304v16M980 304v16" fill="none" />
        <text x="710" y="294" textAnchor="middle" stroke="none">14&apos; 0&quot;</text>
        <text x="1120" y="980" stroke="none">Walnut panelling, full height</text>
        <text x="60" y="160" stroke="none">Glazing, 10&apos; 6&quot;</text>
        <text x="470" y="390" stroke="none">Lime plaster</text>
      </g>
    </svg>
  );
}

export function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const ratio = useRef(0.5);
  const target = useRef(0.5);
  const tweenProxy = useRef({ r: 0.5 });
  const [value, setValue] = useState(50);

  const paint = (r: number) => {
    const w = box.current!.offsetWidth;
    ratio.current = r;
    gsap.set(handle.current, { x: r * w });
    gsap.set(before.current, { clipPath: `inset(0 ${w - r * w}px 0 0)` });
    setValue(Math.round(r * 100));
  };

  const { contextSafe } = useGSAP(
    () => {
      paint(ratio.current);
      const [drag] = Draggable.create(handle.current, {
        type: "x",
        bounds: box.current,
        cursor: "ew-resize",
        onDrag() {
          paint(this.x / box.current!.offsetWidth);
          target.current = ratio.current;
        },
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const p = { r: 0.5 };
        gsap
          .timeline({ scrollTrigger: { trigger: box.current, start: "top 65%", once: true } })
          .to(p, { r: 0.72, duration: 1.4, onUpdate: () => paint(p.r) })
          .to(p, { r: 0.5, duration: 1.6, onUpdate: () => paint(p.r) });
      });

      const onResize = () => paint(ratio.current);
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        drag.kill();
      };
    },
    { scope: box }
  );

  const nudge = (delta: number) =>
    contextSafe(() => {
      const next = Math.min(1, Math.max(0, target.current + delta));
      target.current = next;
      const p = tweenProxy.current;
      p.r = ratio.current;
      gsap.to(p, { r: next, duration: 0.5, overwrite: true, onUpdate: () => paint(p.r) });
    })();

  return (
    <figure>
      <div ref={box} className="relative w-full select-none overflow-hidden rounded-3xl" style={{ aspectRatio: 3 / 2 }}>
        <Frame asset="walnutLiving" ratio={3 / 2} sizes="(min-width: 1024px) 60vw, 100vw" className="absolute inset-0" />
        <div ref={before} className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
          <SurveyDrawing />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-ivory">Design drawing</span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-teal">Finished home</span>
        <button
          ref={handle}
          type="button"
          role="slider"
          aria-label="Compare the design drawing with the finished room"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value}% drawing`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); nudge(-0.05); }
            if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); nudge(0.05); }
            if (e.key === "Home") { e.preventDefault(); nudge(-1); }
            if (e.key === "End") { e.preventDefault(); nudge(1); }
          }}
          className="absolute inset-y-0 left-0 z-10 -ml-7 flex w-14 cursor-ew-resize items-center justify-center"
        >
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ivory" />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-brass text-white shadow-lg">
            <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 1 1 6l5 5M18 1l5 5-5 5" />
            </svg>
          </span>
        </button>
      </div>
      <figcaption className="mt-4 text-sm text-ivory/70">Lakeside Villa, Whitefield. Drag or use the arrow keys to compare.</figcaption>
    </figure>
  );
}
