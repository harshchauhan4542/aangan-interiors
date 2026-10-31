"use client";

import { useId, useState, useTransition } from "react";
import { submitLead } from "@/app/actions";
import { BUDGETS, LEAD_CITIES, PROPERTY_TYPES, validateLead, type LeadErrors, type LeadInput } from "@/lib/lead";
import { SITE } from "@/lib/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { CheckIcon } from "@/components/ui/Icons";

type Props = {
  source: string;
  /** "compact" for hero and banners, "full" for the contact page */
  variant?: "compact" | "full";
  title?: string;
  className?: string;
};

export function LeadForm({ source, variant = "compact", title, className = "" }: Props) {
  const uid = useId();
  const full = variant === "full";
  const [data, setData] = useState<LeadInput>({ name: "", phone: "", email: "", city: "", property: "", budget: "", possession: "", message: "", whatsapp: true, source });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [done, setDone] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();

  const set = <K extends keyof LeadInput>(k: K, v: LeadInput[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof LeadErrors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-1.5 text-[0.8125rem] text-[#b4452f]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof LeadErrors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? id(`${k}-err`) : undefined });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = validateLead(data);
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setFailed(false);
    start(async () => {
      try {
        const res = await submitLead(data);
        if (res.ok) setDone(res.reference);
        else setErrors(res.errors);
      } catch {
        setFailed(true);
      }
    });
  }

  if (done) {
    return (
      <div className={`rounded-3xl bg-white p-7 text-ink shadow-[0_30px_60px_-30px_rgb(15_59_58/0.45)] md:p-9 ${className}`} role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-teal text-ivory"><CheckIcon className="size-6" /></span>
        <p className="mt-5 font-display text-3xl">Thank you, {data.name.split(" ")[0]}.</p>
        <p className="mt-3 text-muted">
          A designer will call you on {data.phone} within one working day to book your free consultation. Your reference is{" "}
          <span className="font-semibold text-ink">{done}</span>.
        </p>
        <TransitionLink href="/projects" className="btn btn-teal mt-6">Browse our projects</TransitionLink>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className={`rounded-3xl bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgb(15_59_58/0.45)] md:p-8 ${className}`}
      aria-label={title ?? "Book a free consultation"}
    >
      <p className="font-display text-2xl md:text-[1.75rem]">{title ?? "Book a free consultation"}</p>
      <p className="mt-2 text-sm text-muted">Talk to a designer. No obligation, no spam.</p>

      <div className={`mt-6 grid gap-4 ${full ? "md:grid-cols-2" : ""}`}>
        <div>
          <label htmlFor={id("name")} className="sr-only">Your name</label>
          <input id={id("name")} className="field" placeholder="Your name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="sr-only">Mobile number</label>
          <div className="flex">
            <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-sand px-3 text-sm text-muted">+91</span>
            <input id={id("phone")} className="field !rounded-l-none" placeholder="Mobile number" inputMode="tel" autoComplete="tel-national" value={data.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />
          </div>
          {err("phone")}
        </div>
        {full && (
          <div>
            <label htmlFor={id("email")} className="sr-only">Email (optional)</label>
            <input id={id("email")} type="email" className="field" placeholder="Email (optional)" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
            {err("email")}
          </div>
        )}
        <div className={`grid gap-4 ${full ? "" : "grid-cols-2"}`}>
          <div>
            <label htmlFor={id("city")} className="sr-only">City</label>
            <select id={id("city")} className="field" value={data.city} onChange={(e) => set("city", e.target.value)} {...aria("city")}>
              <option value="" disabled>City</option>
              {LEAD_CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            {err("city")}
          </div>
          {!full && (
            <div>
              <label htmlFor={id("property")} className="sr-only">Property type</label>
              <select id={id("property")} className="field" value={data.property} onChange={(e) => set("property", e.target.value)} {...aria("property")}>
                <option value="" disabled>Property</option>
                {PROPERTY_TYPES.map((c) => <option key={c}>{c}</option>)}
              </select>
              {err("property")}
            </div>
          )}
        </div>
        {full && (
          <>
            <div>
              <label htmlFor={id("property")} className="sr-only">Property type</label>
              <select id={id("property")} className="field" value={data.property} onChange={(e) => set("property", e.target.value)} {...aria("property")}>
                <option value="" disabled>Property type</option>
                {PROPERTY_TYPES.map((c) => <option key={c}>{c}</option>)}
              </select>
              {err("property")}
            </div>
            <div>
              <label htmlFor={id("budget")} className="sr-only">Budget</label>
              <select id={id("budget")} className="field" value={data.budget} onChange={(e) => set("budget", e.target.value)}>
                <option value="">Approximate budget</option>
                {BUDGETS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={id("possession")} className="sr-only">Possession</label>
              <select id={id("possession")} className="field" value={data.possession} onChange={(e) => set("possession", e.target.value)}>
                <option value="">When do you get possession?</option>
                <option>Already have possession</option>
                <option>Within 3 months</option>
                <option>3 to 6 months</option>
                <option>More than 6 months</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor={id("message")} className="sr-only">Tell us about your home</label>
              <textarea id={id("message")} rows={4} data-lenis-prevent className="field resize-none" placeholder="Tell us about your home (optional)" value={data.message} onChange={(e) => set("message", e.target.value)} {...aria("message")} />
              {err("message")}
            </div>
          </>
        )}
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm text-muted">
        <input type="checkbox" checked={data.whatsapp} onChange={(e) => set("whatsapp", e.target.checked)} className="size-4 accent-[#b88a3e]" />
        Send me updates on WhatsApp
      </label>

      {failed && (
        <p role="alert" className="mt-4 text-sm text-[#b4452f]">
          Your request could not be sent. Check your connection and try again.
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-brass mt-6 w-full disabled:opacity-60">
        {pending ? "Booking your consultation" : "Book free consultation"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">By submitting, you agree to be contacted by {SITE.name}.</p>
    </form>
  );
}
