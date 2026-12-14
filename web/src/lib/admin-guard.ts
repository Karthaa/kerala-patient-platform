import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { databaseConfigured } from "./repository";
import { checkStaffAuth, staffCredentialsConfigured } from "./staff-auth";

export type Role = "admin" | "coordinator" | "viewer";
export const DEMO_ACTOR = "demo-coordinator";

export interface StaffSession { actor: string; role: Role; demo: boolean }

/**
 * Server-side gate for every admin page and action.
 * - Staff credentials set: a valid login is required (in any environment).
 * - No credentials, development: open demo access.
 * - No credentials, production: only the synthetic demo, and never when a real database is connected.
 */
export async function requireStaff(): Promise<StaffSession> {
  if (staffCredentialsConfigured()) {
    const user = checkStaffAuth((await headers()).get("authorization"));
    if (!user) notFound();
    return { actor: user, role: "coordinator", demo: false };
  }
  if (process.env.NODE_ENV === "production") {
    if (process.env.CARESHORE_ENABLE_DEMO_ADMIN !== "1" || databaseConfigured()) notFound();
  }
  return { actor: DEMO_ACTOR, role: "coordinator", demo: true };
}

export function canEdit(role: Role) {
  return role === "admin" || role === "coordinator";
}
