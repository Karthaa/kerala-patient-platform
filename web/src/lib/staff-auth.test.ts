import { describe, expect, it } from "vitest";
import { checkStaffAuth, staffCredentialsConfigured } from "./staff-auth";

const env = { CARESHORE_ADMIN_USER: "sreehari", CARESHORE_ADMIN_PASSWORD: "a-long-test-password" } as unknown as NodeJS.ProcessEnv;
const basic = (u: string, p: string) => "Basic " + btoa(`${u}:${p}`);

describe("staff auth", () => {
  it("requires both values and a 12+ character password", () => {
    expect(staffCredentialsConfigured(env)).toBe(true);
    expect(staffCredentialsConfigured({ ...env, CARESHORE_ADMIN_PASSWORD: "short" })).toBe(false);
    expect(staffCredentialsConfigured({} as NodeJS.ProcessEnv)).toBe(false);
  });
  it("accepts the right login and rejects others", () => {
    expect(checkStaffAuth(basic("sreehari", "a-long-test-password"), env)).toBe("sreehari");
    expect(checkStaffAuth(basic("sreehari", "wrong-password-xx"), env)).toBeNull();
    expect(checkStaffAuth(basic("someone", "a-long-test-password"), env)).toBeNull();
    expect(checkStaffAuth(null, env)).toBeNull();
    expect(checkStaffAuth("Basic %%%", env)).toBeNull();
  });
});
