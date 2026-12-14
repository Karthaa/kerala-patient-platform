import { describe, expect, it } from "vitest";
import { MemoryEnquiryRepository } from "./repository";
import { enquirySchema } from "./enquiry";

const input = enquirySchema.parse({
  name: "Test Person", country: "Oman", contactMethod: "Email", contactValue: "t@example.com",
  specialty: "Health check-up", message: "Looking for a health check-up.", language: "Arabic", consent: "yes",
  planStage: "Just exploring options", meetingMode: "Video call",
});

describe("MemoryEnquiryRepository", () => {
  it("creates sequential refs per year and records consent", async () => {
    const repo = new MemoryEnquiryRepository();
    const a = await repo.create(input, new Date("2027-01-02T00:00:00Z"));
    const b = await repo.create(input, new Date("2027-01-03T00:00:00Z"));
    expect(a.ref).toBe("CS-2027-0001");
    expect(b.ref).toBe("CS-2027-0002");
    expect(a.consentVersion).toMatch(/v2$/);
    expect("consent" in a).toBe(false);
  });
  it("audits status changes, notes and communications", async () => {
    const repo = new MemoryEnquiryRepository();
    const e = await repo.create(input);
    await repo.setStatus(e.ref, "contacted", "coord");
    await repo.addNote(e.ref, "Called patient", "coord");
    await repo.addCommunication(e.ref, { channel: "WhatsApp", direction: "out", summary: "Sent tiers" }, "coord");
    const got = await repo.get(e.ref);
    expect(got?.status).toBe("contacted");
    expect(got?.notes).toHaveLength(1);
    expect(got?.communications).toHaveLength(1);
    expect(got?.audit.map((a) => a.action)).toEqual([
      "Enquiry submitted with consent",
      "Status changed from new to contacted",
      "Added internal note",
      "Logged outgoing WhatsApp",
    ]);
  });
  it("rejects empty notes and unknown refs", async () => {
    const repo = new MemoryEnquiryRepository();
    const e = await repo.create(input);
    await expect(repo.addNote(e.ref, "   ", "c")).rejects.toThrow();
    await expect(repo.setStatus("CS-0000-0000", "new", "c")).rejects.toThrow();
  });
  it("filters by status and seeds only synthetic records", async () => {
    const repo = new MemoryEnquiryRepository();
    await repo.seedSynthetic();
    const all = await repo.list();
    expect(all.length).toBe(5);
    expect(all.every((e) => e.synthetic && e.message.startsWith("DEMO"))).toBe(true);
    expect((await repo.list({ status: "new" })).length).toBe(1);
  });
});
