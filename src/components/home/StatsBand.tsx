import { SERVICES, STATS } from "@/lib/site";
import { Counter } from "@/components/ui/Counter";

/** Animated trust numbers, followed by a slow marquee of everything we design. */
export function StatsBand() {
  const words = [...SERVICES.map((s) => s.title), "Pooja mandirs", "Kids' rooms", "False ceilings", "Lighting design"];
  return (
    <section aria-label="Aangan in numbers" className="bg-ivory">
      <div className="container-x grid grid-cols-2 gap-y-10 py-16 md:py-20 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className={`px-2 lg:px-8 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <p className="font-display text-5xl text-teal md:text-6xl">
              <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-sm font-medium text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="marquee overflow-hidden border-y border-line bg-sand py-6" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-3xl italic text-teal md:text-4xl">
          {[...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w}
              <svg viewBox="0 0 20 20" className="size-4 text-brass" fill="currentColor"><path d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6Z" /></svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
