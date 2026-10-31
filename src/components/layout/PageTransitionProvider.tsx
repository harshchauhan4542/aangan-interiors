"use client";

import { createContext, Suspense, useCallback, useContext, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger, REDUCED } from "@/lib/gsap";
import { flushReveal, markTransitionPending } from "@/lib/transition-state";

type TransitionApi = { navigate: (href: string) => void };

const TransitionContext = createContext<TransitionApi>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useReducedMotion = () =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);

/** Keeps ScrollTrigger in step with Lenis' virtual scroll position. */
function ScrollSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

/** Isolated so `usePathname` can suspend without taking the layout with it. */
function RouteWatcher({ onChange }: { onChange: (pathname: string) => void }) {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    onChange(pathname);
  }, [pathname, onChange]);
  return null;
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const lenisRef = useRef<LenisRef>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pendingHash = useRef<string | null>(null);
  const reduced = useReducedMotion();

  // GSAP's ticker drives Lenis so both share one animation frame.
  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      const lenis = lenisRef.current?.lenis;
      if (url.pathname === window.location.pathname) {
        lenis?.scrollTo(url.hash || 0, { offset: -96 });
        if (url.hash) history.replaceState(null, "", url.hash);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      pendingHash.current = url.hash || null;
      markTransitionPending();
      lenis?.stop();

      const curtain = curtainRef.current;
      gsap
        .timeline()
        .set(curtain, { autoAlpha: 1, yPercent: 100 })
        .to(curtain, { yPercent: 0, duration: reduced ? 0.01 : 0.85, ease: "curtain" })
        .call(() => router.push(url.pathname + url.search + url.hash, { scroll: false }));
    },
    [router, reduced]
  );

  const onRouteChange = useCallback(() => {
    const lenis = lenisRef.current?.lenis;
    if (!busy.current) {
      // Browser back/forward: no curtain, just re-measure.
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (pendingHash.current) {
        lenis?.scrollTo(pendingHash.current, { immediate: true, force: true, offset: -96 });
      }
      lenis?.start();
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false;
            gsap.set(curtainRef.current, { autoAlpha: 0 });
          },
        })
        .to(curtainRef.current, { yPercent: -100, duration: reduced ? 0.01 : 1, ease: "curtain" })
        .call(flushReveal, [], reduced ? 0 : 0.35);
    });
  }, [reduced]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      <ReactLenis
        root
        ref={lenisRef}
        options={{ autoRaf: false, lerp: reduced ? 1 : 0.085, smoothWheel: !reduced }}
      >
        <ScrollSync />
      </ReactLenis>
      <Suspense fallback={null}>
        <RouteWatcher onChange={onRouteChange} />
      </Suspense>
      {children}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="jaali-dark pointer-events-none invisible fixed inset-0 z-[90] flex items-center justify-center"
      >
        <span className="text-center">
          <span className="block font-display text-5xl text-ivory md:text-7xl">Aangan</span>
          <span className="mt-3 block text-sm font-semibold text-brass-light">Interiors & Build</span>
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
