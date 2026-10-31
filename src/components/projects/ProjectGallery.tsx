"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, REDUCED } from "@/lib/gsap";
import type { Asset } from "@/lib/data";
import { ArrowIcon } from "@/components/ui/Icons";

// A wide opening frame, then pairs whose heights match (5 cols at 4:5 equals 7 cols at 28:25).
const LAYOUT = ["md:col-span-12 aspect-[16/9]", "md:col-span-5 aspect-[4/5]", "md:col-span-7 aspect-[4/5] md:aspect-[28/25]", "md:col-span-7 aspect-[4/5] md:aspect-[28/25]", "md:col-span-5 aspect-[4/5]"];

/** Editorial gallery; any photograph opens full-screen with keyboard and swipe-free arrow navigation. */
export function ProjectGallery({ images, title }: { images: Asset[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = dialog.current!;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    if (open !== null && !window.matchMedia(REDUCED).matches) {
      gsap.fromTo(stage.current, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "atelier" });
    }
  }, [open]);

  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length));
  const current = open === null ? null : images[open];

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-12">
        {images.map((a, i) => (
          <li key={a.key} className={`relative overflow-hidden rounded-3xl bg-sand ${LAYOUT[i % LAYOUT.length]}`}>
            <button type="button" onClick={() => setOpen(i)} className="group absolute inset-0 block size-full" data-cursor="Enlarge">
              <span className="sr-only">Enlarge photograph: {a.alt}</span>
              <Image src={a.src} alt={a.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-atelier)] group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={`${title} photographs`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-teal/95 p-0 text-ivory backdrop:bg-ink/60"
        data-lenis-prevent
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-5 text-sm">
              <span>{(open ?? 0) + 1} of {images.length}</span>
              <button type="button" onClick={() => setOpen(null)} className="rounded-full bg-ivory px-5 py-2.5 font-semibold text-teal" autoFocus>
                Close
              </button>
            </div>
            <div ref={stage} className="relative mx-5 flex-1">
              <Image key={current.key} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-6 p-5">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ivory/40">
                <ArrowIcon className="size-4 rotate-180" />
              </button>
              <p className="text-center text-sm text-ivory/80">{current.alt}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ivory/40">
                <ArrowIcon className="size-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
