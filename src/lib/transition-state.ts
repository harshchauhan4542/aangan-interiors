"use client";

// Tiny shared stores so pages, the curtain and the navigation can coordinate without
// re-rendering the whole tree.

type Listener = () => void;

/* ---------- curtain: pages wait for it before playing their intro ---------- */

let pending = false;
const revealQueue = new Set<Listener>();

export function markTransitionPending() {
  pending = true;
}

export function flushReveal() {
  pending = false;
  revealQueue.forEach((fn) => fn());
  revealQueue.clear();
}

/** Run `fn` once the curtain has lifted (immediately on first load). Returns a canceller. */
export function whenRevealed(fn: Listener) {
  if (!pending) {
    fn();
    return () => {};
  }
  revealQueue.add(fn);
  return () => revealQueue.delete(fn);
}
