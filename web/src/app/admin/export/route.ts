import { connection } from "next/server";
import { requireStaff } from "@/lib/admin-guard";
import { getRepository } from "@/lib/repository";

/** Staff-only backup: every enquiry with its notes, communications and audit trail, as JSON. */
export async function GET() {
  await connection(); // always run per request: never prerender a backup
  let actor: string;
  try {
    actor = (await requireStaff()).actor;
  } catch {
    return new Response("Not found", { status: 404 });
  }
  const enquiries = await (await getRepository()).list({ status: "all" });
  const stamp = new Date().toISOString().slice(0, 10);
  const body = JSON.stringify({ exportedAt: new Date().toISOString(), exportedBy: actor, count: enquiries.length, enquiries }, null, 2);
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="careshore-backup-${stamp}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
