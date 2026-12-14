import { describe, expect, it } from "vitest";
import { enquirySchema, formatEnquiryRef } from "./enquiry";

const valid = {
  name: "Aisha Test",
  country: "Maldives",
  contactMethod: "WhatsApp",
  contactValue: "+960 777 1234",
  specialty: "Orthopaedics and joint care",
  message: "Need help with accommodation for my family.",
  travelWindow: "March",
  budget: "Prefer not to say",
  language: "Dhivehi",
  planStage: "A doctor has recommended a procedure or surgery",
  meetingMode: "Video call",
  consent: "yes",
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it("requires consent", () => {
    const r = enquirySchema.safeParse({ ...valid, consent: undefined });
    expect(r.success).toBe(false);
  });
  it("validates email when email is chosen", () => {
    const r = enquirySchema.safeParse({ ...valid, contactMethod: "Email", contactValue: "not-an-email" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].path).toEqual(["contactValue"]);
  });
  it("validates phone numbers for WhatsApp", () => {
    expect(enquirySchema.safeParse({ ...valid, contactValue: "call me" }).success).toBe(false);
  });
  it("rejects overly long messages", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "x".repeat(1001) }).success).toBe(false);
  });
  it("trims whitespace", () => {
    const r = enquirySchema.parse({ ...valid, name: "  Aisha  " });
    expect(r.name).toBe("Aisha");
  });
  it("accepts selected services and defaults to none", () => {
    expect(enquirySchema.parse(valid).services).toEqual([]);
    const r = enquirySchema.parse({ ...valid, services: ["Bystander (companion) support", "Airport or seaport pickup and drop"] });
    expect(r.services).toHaveLength(2);
  });
  it("rejects unknown services", () => {
    expect(enquirySchema.safeParse({ ...valid, services: ["Free surgery"] }).success).toBe(false);
  });
  it("requires a plan stage and a meeting mode", () => {
    expect(enquirySchema.safeParse({ ...valid, planStage: undefined }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, meetingMode: "Carrier pigeon" }).success).toBe(false);
  });
  it("limits the condition description", () => {
    expect(enquirySchema.safeParse({ ...valid, condition: "x".repeat(501) }).success).toBe(false);
  });
  it("rejects unknown specialties", () => {
    expect(enquirySchema.safeParse({ ...valid, specialty: "Surgery of my choice" }).success).toBe(false);
  });
});

describe("formatEnquiryRef", () => {
  it("pads the sequence", () => expect(formatEnquiryRef(2026, 7)).toBe("KV-2026-0007"));
  it("rejects out-of-range sequences", () => {
    expect(() => formatEnquiryRef(2026, 0)).toThrow();
    expect(() => formatEnquiryRef(2026, 10000)).toThrow();
  });
});
