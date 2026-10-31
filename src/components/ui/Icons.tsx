type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const CheckIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const ArrowIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const StarIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
  </svg>
);

export const PlusIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/** Six marks for the "why us" list; each draws the idea it stands for. */
export const WhyIcons = [
  // warranty shield
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <path d="M24 5 9 10v12c0 10 6.5 17 15 21 8.5-4 15-11 15-21V10Z" />
      <path d="m17 24 5 5 9-10" />
    </svg>
  ),
  // calendar
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <rect x="7" y="10" width="34" height="31" rx="3" />
      <path d="M7 19h34M16 6v8M32 6v8" />
      <path d="M17 29h4M27 29h4M17 35h4" />
    </svg>
  ),
  // itemised quote
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <path d="M12 5h18l8 8v30H12Z" />
      <path d="M30 5v8h8M18 22h14M18 29h14M18 36h8" />
    </svg>
  ),
  // quality check
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <circle cx="21" cy="21" r="13" />
      <path d="m31 31 11 11M15 21l4 4 8-8" />
    </svg>
  ),
  // project manager
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <circle cx="24" cy="16" r="8" />
      <path d="M9 42c1.5-8 7.5-12 15-12s13.5 4 15 12" />
    </svg>
  ),
  // vastu compass
  (c: string) => (
    <svg viewBox="0 0 48 48" className={c} aria-hidden="true" {...base}>
      <circle cx="24" cy="24" r="18" />
      <path d="m24 10 5 14-5 14-5-14Z" />
      <path d="M24 2v4M24 42v4M2 24h4M42 24h4" />
    </svg>
  ),
];
