import { describe, expect, it } from "vitest";
import { SupabaseEnquiryRepository } from "./supabase-repository";

const row = {
  ref: "CS-2027-0001", created_at: "2027-01-02T00:00:00Z", status: "new", name: "Test", country: "Maldives",
  contact_method: "WhatsApp", contact_value: "+960 000 0000", specialty: "Health check-up", plan_stage: "Just exploring options",
  condition: "", message: "Synthetic test message", services: ["Local transport during stay"], meeting_mode: "Video call",
  meeting_time: "", travel_window: "", budget: "Prefer not to say", language: "English",
  consent_at: "2027-01-02T00:00:00Z", consent_version: "2026-12-14.v2", synthetic: true,
};
const events = [
  { id: 2, enquiry_ref: "CS-2027-0001", kind: "note", actor: "c", body: "hello", channel: null, direction: null, created_at: "2027-01-02T01:00:00Z" },
  { id: 1, enquiry_ref: "CS-2027-0001", kind: "audit", actor: "website", body: "Enquiry submitted with consent", channel: null, direction: null, created_at: "2027-01-02T00:00:00Z" },
];

function fakeFetch(log: { url: string; init?: RequestInit }[]) {
  return (async (url: string, init?: RequestInit) => {
    log.push({ url, init });
    const body = url.includes("rpc/create_enquiry") ? row : url.includes("enquiry_events") ? events : [row];
    return new Response(JSON.stringify(body), { status: 200 });
  }) as unknown as typeof fetch;
}

describe("SupabaseEnquiryRepository", () => {
  it("creates via the RPC without sending the consent flag, and maps rows", async () => {
    const log: { url: string; init?: RequestInit }[] = [];
    const repo = new SupabaseEnquiryRepository("https://x.supabase.co/", "service-key", fakeFetch(log));
    const e = await repo.create({ ...row, contactMethod: "WhatsApp", contactValue: "+960 000 0000", specialty: "Health check-up", planStage: "Just exploring options", meetingMode: "Video call", meetingTime: "", travelWindow: "", consent: "yes" } as never);
    expect(log[0].url).toBe("https://x.supabase.co/rest/v1/rpc/create_enquiry");
    const sent = JSON.parse(String(log[0].init?.body));
    expect(sent.p.consent).toBeUndefined();
    expect(sent.p.consentVersion).toMatch(/v2$/);
    expect((log[0].init?.headers as Record<string, string>).Authorization).toBe("Bearer service-key");
    expect(e.ref).toBe("CS-2027-0001");
    expect(e.notes.map((n) => n.body)).toEqual(["hello"]);
    expect(e.audit[0].action).toBe("Enquiry submitted with consent");
  });
  it("does not leak response bodies in errors", async () => {
    const repo = new SupabaseEnquiryRepository("https://x.supabase.co", "k", (async () => new Response("secret patient data", { status: 500 })) as unknown as typeof fetch);
    await expect(repo.get("CS-2027-0001")).rejects.toThrow(/^Database request failed \(500\) on enquiries$/);
  });
});
