"use server";

import { refresh } from "next/cache";
import { STATUSES, type EnquiryStatus } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";
import { assertAdminAvailable, canEdit, DEMO_ACTOR, DEMO_ROLE } from "@/lib/admin-guard";

function guard() {
  assertAdminAvailable();
  if (!canEdit(DEMO_ROLE)) throw new Error("Forbidden");
}

export async function updateStatus(ref: string, formData: FormData) {
  guard();
  const status = String(formData.get("status"));
  if (!(STATUSES as readonly string[]).includes(status)) throw new Error("Invalid status");
  await (await getRepository()).setStatus(ref, status as EnquiryStatus, DEMO_ACTOR);
  refresh();
}

export async function addNote(ref: string, formData: FormData) {
  guard();
  const body = String(formData.get("body") ?? "");
  if (!body.trim()) return;
  await (await getRepository()).addNote(ref, body, DEMO_ACTOR);
  refresh();
}

export async function logCommunication(ref: string, formData: FormData) {
  guard();
  const channel = String(formData.get("channel"));
  const direction = formData.get("direction") === "in" ? "in" : "out";
  const summary = String(formData.get("summary") ?? "");
  if (!["WhatsApp", "Email", "Phone call"].includes(channel) || !summary.trim()) return;
  await (await getRepository()).addCommunication(ref, { channel: channel as "WhatsApp" | "Email" | "Phone call", direction, summary }, DEMO_ACTOR);
  refresh();
}
