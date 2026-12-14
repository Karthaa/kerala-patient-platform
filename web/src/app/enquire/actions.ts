"use server";

import { enquirySchema } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";

export type EnquiryFormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: Record<string, string[] | undefined>; values: Record<string, string>; attempt: number }
  | { status: "success"; ref: string };

export async function submitEnquiry(_prev: EnquiryFormState, formData: FormData): Promise<EnquiryFormState> {
  // Honeypot: real people never fill this hidden field.
  if (formData.get("website")) return { status: "success", ref: "KV-0000-0000" };

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([k, v]) => !k.startsWith("$ACTION") && typeof v === "string"),
  ) as Record<string, string>;
  // Checkboxes repeat the same key, so read every selected service.
  const services = formData.getAll("services").filter((v): v is string => typeof v === "string");
  raw.services = services.join("|");

  const parsed = enquirySchema.safeParse({ ...raw, services });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: raw,
      attempt: Date.now(),
    };
  }
  try {
    const repo = await getRepository();
    const enquiry = await repo.create(parsed.data);
    return { status: "success", ref: enquiry.ref };
  } catch {
    return { status: "error", message: "We couldn't save your enquiry just now. Please try again in a minute.", fieldErrors: {}, values: raw, attempt: Date.now() };
  }
}
