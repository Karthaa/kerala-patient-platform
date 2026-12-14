import { describe, expect, it } from "vitest";
import { SPECIALTIES } from "./enquiry";
import { treatments } from "./treatments";

describe("treatment guides", () => {
  it("covers every specialty except 'Not sure yet', with unique slugs", () => {
    const covered = treatments.map((t) => t.specialty).sort();
    expect(covered).toEqual(SPECIALTIES.filter((s) => s !== "Not sure yet").slice().sort());
    expect(new Set(treatments.map((t) => t.slug)).size).toBe(treatments.length);
  });
});
