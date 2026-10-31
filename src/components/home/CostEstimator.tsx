"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HOME_TYPES, PACKAGES, SCOPES } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";

/** ₹ in lakh or crore, the way Indian clients read budgets. */
export function inr(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  return `₹${(n / 1e5).toFixed(1)} L`;
}

const SPLIT = [
  { label: "Modular furniture & joinery", share: 0.46 },
  { label: "Civil, electrical & plumbing", share: 0.22 },
  { label: "Ceilings, paint & lighting", share: 0.18 },
  { label: "Décor, soft furnishings & styling", share: 0.14 },
];

function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brass ${
              o === value ? "border-teal bg-teal text-ivory" : "border-line bg-white hover:border-teal"
            }`}
          >
            <input type="radio" className="sr-only" name={label} value={o} checked={o === value} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CostEstimator() {
  const [home, setHome] = useState("3 BHK");
  const [area, setArea] = useState(1400);
  const [scope, setScope] = useState("Full home");
  const [pkg, setPkg] = useState("Signature");
  const lowRef = useRef<HTMLSpanElement>(null);
  const highRef = useRef<HTMLSpanElement>(null);
  const shown = useRef({ low: 0, high: 0 });
  const box = useRef<HTMLDivElement>(null);

  const rate = PACKAGES.find((p) => p.name === pkg)!.rate;
  const factor = SCOPES.find((s) => s.label === scope)!.factor;
  const base = area * rate * factor;
  const low = Math.round(base * 0.9);
  const high = Math.round(base * 1.12);

  // Figures roll smoothly to each new estimate rather than jumping.
  useGSAP(
    () => {
      gsap.to(shown.current, {
        low,
        high,
        duration: shown.current.low === 0 ? 0 : 0.8,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          if (lowRef.current) lowRef.current.textContent = inr(shown.current.low);
          if (highRef.current) highRef.current.textContent = inr(shown.current.high);
        },
      });
    },
    { dependencies: [low, high], scope: box }
  );


  return (
    <section id="estimate" aria-labelledby="estimate-title" className="scroll-mt-24 bg-sand py-16 md:py-32">
      <div ref={box} className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">Interior cost estimator</p>
          <h2 id="estimate-title" className="mt-5 text-h2">What will your home cost?</h2>
          <p className="mt-6 text-lead text-muted">
            A quick, honest range based on hundreds of homes we have delivered. Your designer gives you a fixed, itemised quote
            after measuring the site.
          </p>

          <div className="mt-8 space-y-7 md:mt-10 md:space-y-8">
            <Chips
              label="Home type"
              options={HOME_TYPES.map((h) => h.label)}
              value={home}
              onChange={(v) => {
                setHome(v);
                setArea(HOME_TYPES.find((h) => h.label === v)!.area);
              }}
            />
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="area" className="text-sm font-semibold">Carpet area</label>
                <span className="font-display text-2xl text-teal">{area.toLocaleString("en-IN")} sq ft</span>
              </div>
              <input
                id="area"
                type="range"
                min={400}
                max={6000}
                step={50}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="mt-4 w-full accent-[#0f3b3a]"
              />
            </div>
            <Chips label="Scope of work" options={SCOPES.map((s) => s.label)} value={scope} onChange={setScope} />
            <Chips label="Package" options={PACKAGES.map((p) => p.name)} value={pkg} onChange={setPkg} />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="jaali-dark overflow-hidden rounded-[2rem] p-6 text-ivory md:p-12 lg:sticky lg:top-28" aria-live="polite">
            <p className="text-sm text-ivory/70">Estimated investment</p>
            <p className="mt-3 font-display text-[2.1rem] leading-tight sm:text-5xl md:text-6xl">
              <span ref={lowRef} className="whitespace-nowrap">{inr(low)}</span>
              <span className="mx-2 text-[0.6em] text-brass-light md:mx-3">to</span>
              <span ref={highRef} className="whitespace-nowrap">{inr(high)}</span>
            </p>
            <p className="mt-3 text-sm text-ivory/70">
              {home}, {area.toLocaleString("en-IN")} sq ft, {scope.toLowerCase()}, {pkg} finishes at about ₹{rate.toLocaleString("en-IN")} per sq ft
            </p>

            <ul className="mt-8 space-y-4 md:mt-10 md:space-y-5">
              {SPLIT.map((s) => (
                <li key={s.label}>
                  <div className="flex justify-between text-sm">
                    <span>{s.label}</span>
                    <span className="text-ivory/70">{inr(base * s.share)}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ivory/10">
                    <div className="h-full origin-left rounded-full bg-brass-light" style={{ transform: `scaleX(${s.share / 0.46})` }} />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:flex md:mt-10">
              <TransitionLink href="/contact" className="btn btn-brass">Get my exact quote</TransitionLink>
              <TransitionLink href="/projects" className="btn btn-outline-light">See homes in this range</TransitionLink>
            </div>
            <p className="mt-6 text-xs text-ivory/50">Indicative range including GST. Excludes appliances, loose furniture and structural changes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
