import { notFound } from "next/navigation";

/**
 * Demo-only access gate. Real authentication (Supabase Auth with MFA and
 * server-enforced roles) is required before any real data exists.
 */
export const DEMO_ACTOR = "demo-coordinator";
export type Role = "admin" | "coordinator" | "viewer";
export const DEMO_ROLE: Role = "coordinator";

export function assertAdminAvailable() {
  if (process.env.NODE_ENV === "production" && process.env.CARESHORE_ENABLE_DEMO_ADMIN !== "1") notFound();
}

export function canEdit(role: Role) {
  return role === "admin" || role === "coordinator";
}
