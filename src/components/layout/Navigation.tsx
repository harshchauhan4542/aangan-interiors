"use client";

import { Suspense, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { NAV, SITE } from "@/lib/site";
import { TransitionLink } from "./TransitionLink";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopLinks() {
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {NAV.map((l) => {
        const active = isActive(pathname, l.href);
        return (
          <li key={l.href}>
            <TransitionLink
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300 ${
                active ? "bg-sand text-ink" : "text-ink/75 hover:text-ink"
              }`}
            >
              {l.label}
            </TransitionLink>
          </li>
        );
      })}
    </ul>
  );
}

function Logo({ light }: { light?: boolean }) {
  return (
    <TransitionLink href="/" className="group flex items-center gap-3" aria-label={`${SITE.name}, home`}>
      <svg viewBox="0 0 40 48" className={`h-10 w-8 ${light ? "text-brass-light" : "text-brass"}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 46V20a16 16 0 0 1 32 0v26" />
        <path d="M11 46V22a9 9 0 0 1 18 0v24" />
        <path d="M20 4v6M4 46h32" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-[1.65rem] font-semibold tracking-tight ${light ? "text-ivory" : "text-ink"}`}>{SITE.short}</span>
        <span className={`mt-1 block text-[0.6875rem] font-semibold tracking-[0.08em] ${light ? "text-ivory/60" : "text-muted"}`}>Interiors & Build</span>
      </span>
    </TransitionLink>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Lift a hairline shadow under the header once the page moves.
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 40,
      end: "max",
      onToggle: (self) => header.current?.toggleAttribute("data-scrolled", self.isActive),
    });
    return () => st.kill();
  });

  const { contextSafe } = useGSAP({ scope: menu });

  const toggle = (next: boolean) =>
    contextSafe(() => {
      setOpen(next);
      document.documentElement.style.overflow = next ? "hidden" : "";
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (next) {
          gsap.fromTo(menu.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "curtain" });
          gsap.from(menu.current!.querySelectorAll("[data-menu-item]"), { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.06, delay: 0.25 });
        }
      });
    })();

  return (
    <>
      <header
        ref={header}
        className="sticky top-0 z-50 border-b border-transparent bg-ivory/95 backdrop-blur-md transition-[border-color,box-shadow] duration-500 data-[scrolled]:border-line data-[scrolled]:shadow-[0_10px_30px_-20px_rgb(29_27_24/0.35)]"
      >
        <nav aria-label="Primary" className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />
          <Suspense fallback={null}>
            <DesktopLinks />
          </Suspense>
          <div className="flex items-center gap-3">
            <TransitionLink href="/contact" className="btn btn-brass hidden sm:inline-flex">
              Free consultation
            </TransitionLink>
            <button
              type="button"
              onClick={() => toggle(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-full bg-teal text-ivory lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menu}
        hidden={!open}
        className="jaali-dark fixed inset-0 z-[60] overflow-y-auto px-6 pb-10 pt-6 text-ivory lg:hidden"
      >
        <div className="flex items-center justify-between">
          <Logo light />
          <button type="button" onClick={() => toggle(false)} className="flex size-11 items-center justify-center rounded-full bg-ivory text-teal">
            <span className="sr-only">Close menu</span>
            <span aria-hidden="true" className="text-2xl leading-none">×</span>
          </button>
        </div>
        <ul className="mt-14 space-y-2">
          {NAV.map((l) => (
            <li key={l.href} data-menu-item>
              <TransitionLink href={l.href} onClick={() => toggle(false)} className="block py-2 font-display text-5xl">
                {l.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
        <div className="mt-12 space-y-4 text-ivory/80" data-menu-item>
          <TransitionLink href="/contact" onClick={() => toggle(false)} className="btn btn-brass mt-6 w-full">
            Book a free consultation
          </TransitionLink>
        </div>
      </div>
    </>
  );
}
