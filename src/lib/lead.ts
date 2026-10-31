export const PROPERTY_TYPES = ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Villa / Bungalow", "Office / Commercial"];
export const BUDGETS = ["Under ₹10 lakh", "₹10–25 lakh", "₹25–50 lakh", "₹50 lakh–1 crore", "Above ₹1 crore"];
export const LEAD_CITIES = ["Mumbai", "Thane", "Navi Mumbai", "Pune", "Bengaluru", "Hyderabad", "Goa", "Other"];

export type LeadInput = {
  name: string;
  phone: string;
  email?: string;
  city: string;
  property: string;
  budget?: string;
  possession?: string;
  message?: string;
  whatsapp?: boolean;
  source: string;
};

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;
export type LeadResult = { ok: true; reference: string } | { ok: false; errors: LeadErrors };

/** Indian mobile: optional +91 / 0, then 10 digits starting 6–9. */
export const normalisePhone = (raw: string) => raw.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
export const validPhone = (raw: string) => /^[6-9]\d{9}$/.test(normalisePhone(raw));

export function validateLead(d: LeadInput): LeadErrors {
  const e: LeadErrors = {};
  if (d.name.trim().length < 2) e.name = "Enter your name.";
  if (!validPhone(d.phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Enter an email address, like name@domain.com.";
  if (!LEAD_CITIES.includes(d.city)) e.city = "Choose your city.";
  if (!PROPERTY_TYPES.includes(d.property)) e.property = "Choose your property type.";
  if ((d.message ?? "").length > 2000) e.message = "Keep the message under 2,000 characters.";
  return e;
}
