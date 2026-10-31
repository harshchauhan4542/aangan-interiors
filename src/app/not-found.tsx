import { TransitionLink } from "@/components/layout/TransitionLink";

export default function NotFound() {
  return (
    <main id="main" className="jaali-light">
      <div className="container-x flex min-h-[70svh] flex-col justify-center py-32">
        <p className="kicker">Page not found</p>
        <h1 className="mt-5 max-w-[18ch] text-h1">This room isn&rsquo;t part of the house.</h1>
        <p className="mt-6 max-w-xl text-lead text-muted">The link may have changed. Try our projects, or talk to a designer directly.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <TransitionLink href="/projects" className="btn btn-teal">See our projects</TransitionLink>
          <TransitionLink href="/contact" className="btn btn-outline">Contact us</TransitionLink>
        </div>
      </div>
    </main>
  );
}
