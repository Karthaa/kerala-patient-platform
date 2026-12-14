import { describe, expect, it } from "vitest";
import { filterHospitals, hospitals } from "./hospitals";

describe("hospital directory", () => {
  it("never claims a partnership", () => {
    expect(hospitals.every((h) => h.relationship === "publicly-listed")).toBe(true);
  });
  it("has unique slugs", () => {
    expect(new Set(hospitals.map((h) => h.slug)).size).toBe(hospitals.length);
  });
  it("cites a source for every fact", () => {
    for (const h of hospitals) for (const f of h.facts) if (f.status !== "unverified") expect(f.source).toMatch(/^https:\/\//);
  });
  it("cites a source for every listed service set", () => {
    for (const h of hospitals) if (h.internationalServices.length) expect(h.servicesSource).toMatch(/^https:\/\//);
  });
  it("filters by district and query", () => {
    expect(filterHospitals(hospitals, { district: "Kozhikode" }).map((h) => h.slug)).toEqual(["meitra-hospital", "aster-mims-calicut"]);
    expect(filterHospitals(hospitals, { query: "aluva" }).map((h) => h.slug)).toEqual(["rajagiri-hospital"]);
    expect(filterHospitals(hospitals, { district: "all" }).length).toBe(hospitals.length);
  });
});
