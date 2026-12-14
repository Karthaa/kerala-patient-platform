"use server";

import { enquirySchema } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";

export type EnquiryFormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: Record<string, string[] | undefined>; values: Record<string, string> }
  | { status: "success"; ref: string };

export async function submitEnquiry(_prev: EnquiryFormState, formData: FormData): Promise<EnquiryFormState> {
  // Honeypot: real people never fill this hidden field.
  if (formData.get("website")) return { status: "success", ref: "TH-0000-0000" };

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([k, v]) => !k.startsWith("$ACTION") && typeof v === "string"),
  ) as Record<string, string>;

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: raw,
    };
  }
  try {
    const repo = await getRepository();
    const enquiry = await repo.create(parsed.data);
    return { status: "success", ref: enquiry.ref };
  } catch {
    return { status: "error", message: "We couldn't save your enquiry just now. Please try again in a minute.", fieldErrors: {}, values: raw };
  }
}
