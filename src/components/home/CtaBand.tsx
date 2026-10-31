import Image from "next/image";
import { img } from "@/lib/data";
import { LeadForm } from "@/components/forms/LeadForm";
import { CheckIcon } from "@/components/ui/Icons";

const PROMISES = [
  { title: "Free consultation", text: "At our studio, your site or on a video call" },
  { title: "Layout in a week", text: "A first plan and mood board for your home" },
  { title: "Honest budget", text: "A fixed, itemised quote with no surprises" },
];

/** "Planning your next space?" Closing call to action: what a consultation gives you, and the form. */
export function CtaBand({ source = "cta-band" }: { source?: string }) {
  const a = img("havaliCourt");
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden text-ivory">
      <Image src={a.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-teal/85" />
      <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="kicker !text-brass-light">Planning your next space?</p>
          <h2 id="cta-title" className="mt-5 text-h2">Let&rsquo;s design a home your family will love coming back to.</h2>
          <p className="mt-6 max-w-lg text-lead text-ivory/75">
            Book a free consultation at our studio, at your site, or on a video call. You will leave with a layout
            idea and an honest budget.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex h-full flex-col gap-3 rounded-2xl bg-ivory/10 p-5 backdrop-blur">
                <CheckIcon className="size-6 text-brass-light" />
                <span className="font-semibold">{p.title}</span>
                <span className="text-sm text-ivory/70">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <LeadForm source={source} />
        </div>
      </div>
    </section>
  );
}
