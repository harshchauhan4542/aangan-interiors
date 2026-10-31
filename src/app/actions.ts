"use server";

import { normalisePhone, validateLead, type LeadInput, type LeadResult } from "@/lib/lead";

export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const errors = validateLead(input);
  if (Object.keys(errors).length) return { ok: false, errors };

  const reference = `AI-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  // Hand-off point for the studio's CRM, email or WhatsApp Business API once one is chosen.
  console.info("[lead]", reference, {
    source: input.source,
    city: input.city,
    property: input.property,
    budget: input.budget,
    phone: `******${normalisePhone(input.phone).slice(-4)}`,
  });
  return { ok: true, reference };
}
