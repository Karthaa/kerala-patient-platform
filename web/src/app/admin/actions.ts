"use server";

import { refresh } from "next/cache";
import { STATUSES, type EnquiryStatus } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";
import { canEdit, requireStaff } from "@/lib/admin-guard";

async function guard() {
  const staff = await requireStaff();
  if (!canEdit(staff.role)) throw new Error("Forbidden");
  return staff.actor;
}

export async function updateStatus(ref: string, formData: FormData) {
  const actor = await guard();
  const status = String(formData.get("status"));
  if (!(STATUSES as readonly string[]).includes(status)) throw new Error("Invalid status");
  await (await getRepository()).setStatus(ref, status as EnquiryStatus, actor);
  refresh();
}

export async function addNote(ref: string, formData: FormData) {
  const actor = await guard();
  const body = String(formData.get("body") ?? "");
  if (!body.trim()) return;
  await (await getRepository()).addNote(ref, body, actor);
  refresh();
}

export async function logCommunication(ref: string, formData: FormData) {
  const actor = await guard();
  const channel = String(formData.get("channel"));
  const direction = formData.get("direction") === "in" ? "in" : "out";
  const summary = String(formData.get("summary") ?? "");
  if (!["WhatsApp", "Email", "Phone call"].includes(channel) || !summary.trim()) return;
  await (await getRepository()).addCommunication(ref, { channel: channel as "WhatsApp" | "Email" | "Phone call", direction, summary }, actor);
  refresh();
}
