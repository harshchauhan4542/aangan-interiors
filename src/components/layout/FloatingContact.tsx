import { TransitionLink } from "./TransitionLink";

/** A consultation button on desktop; a two-button action bar pinned to the bottom on phones. */
export function FloatingContact() {
  return (
    <>
      <TransitionLink
        href="/contact"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-teal py-3 pl-3 pr-5 text-ivory shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] transition-transform duration-500 hover:-translate-y-1 md:flex"
      >
        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brass font-display text-lg text-white">A</span>
        <span className="text-sm font-semibold">Book a free consultation</span>
      </TransitionLink>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-ivory text-[0.8125rem] font-semibold md:hidden">
        <TransitionLink href="/contact" className="flex items-center justify-center py-4">Free consultation</TransitionLink>
        <TransitionLink href="/#estimate" className="flex items-center justify-center gap-2 bg-teal py-4 text-ivory">
          <span aria-hidden="true" className="font-display text-lg leading-none">₹</span> Cost estimate
        </TransitionLink>
      </nav>
    </>
  );
}
