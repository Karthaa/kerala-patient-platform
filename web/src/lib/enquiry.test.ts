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
  it("rejects unknown specialties", () => {
    expect(enquirySchema.safeParse({ ...valid, specialty: "Surgery of my choice" }).success).toBe(false);
  });
});

describe("formatEnquiryRef", () => {
  it("pads the sequence", () => expect(formatEnquiryRef(2026, 7)).toBe("TH-2026-0007"));
  it("rejects out-of-range sequences", () => {
    expect(() => formatEnquiryRef(2026, 0)).toThrow();
    expect(() => formatEnquiryRef(2026, 10000)).toThrow();
  });
});
