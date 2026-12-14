import { z } from "zod";

export const SPECIALTIES = [
  "Orthopaedics and joint care",
  "Cardiology and heart surgery",
  "Oncology (cancer care)",
  "Neurology and neurosurgery",
  "Gastroenterology",
  "Ophthalmology (eye care)",
  "Dental care",
  "Rehabilitation and recovery",
  "Health check-up",
  "Not sure yet",
] as const;

export const CONTACT_METHODS = ["WhatsApp", "Email", "Phone call"] as const;
export const LANGUAGES = ["English", "Arabic", "Dhivehi", "Hindi", "Malayalam", "Other"] as const;
export const BUDGETS = ["Prefer not to say", "Under US$2,000", "US$2,000–5,000", "US$5,000–10,000", "Over US$10,000"] as const;

export const CONSENT_VERSION = "2026-12-14.v1";

const trimmed = (min: number, max: number, msg: string) =>
  z.string().trim().min(min, msg).max(max, `Please keep this under ${max} characters.`);

export const enquirySchema = z
  .object({
    name: trimmed(2, 80, "Please enter your name."),
    country: trimmed(2, 60, "Please enter your country of residence."),
    contactMethod: z.enum(CONTACT_METHODS, { message: "Choose how we should contact you." }),
    contactValue: trimmed(5, 120, "Please enter your email or phone number."),
    specialty: z.enum(SPECIALTIES, { message: "Choose a treatment area." }),
    message: trimmed(10, 1000, "Tell us briefly what you need help with (at least 10 characters)."),
    travelWindow: z.string().trim().max(60).optional().default(""),
    budget: z.enum(BUDGETS).optional().default("Prefer not to say"),
    language: z.enum(LANGUAGES, { message: "Choose a language." }),
    consent: z.literal("yes", { message: "We need your consent to contact you." }),
  })
  .superRefine((v, ctx) => {
    if (v.contactMethod === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.contactValue)) {
      ctx.addIssue({ code: "custom", path: ["contactValue"], message: "Please enter a valid email address." });
    }
    if (v.contactMethod !== "Email" && !/^\+?[0-9\s-]{7,20}$/.test(v.contactValue)) {
      ctx.addIssue({ code: "custom", path: ["contactValue"], message: "Please enter a phone number with country code, e.g. +960 7xx xxxx." });
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const STATUSES = ["new", "contacted", "under-review", "coordinating", "closed-won", "closed-lost"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  "under-review": "Under review",
  coordinating: "Coordinating with hospitals",
  "closed-won": "Closed: journey completed",
  "closed-lost": "Closed: not proceeding",
};

export function formatEnquiryRef(year: number, seq: number): string {
  if (!Number.isInteger(seq) || seq < 1 || seq > 9999) throw new RangeError("sequence out of range");
  return `TH-${year}-${String(seq).padStart(4, "0")}`;
}
