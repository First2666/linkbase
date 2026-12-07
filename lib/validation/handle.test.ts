import { describe, expect, it } from "vitest";

import { handleSchema } from "./handle";

describe("handleSchema", () => {
  it("accepts valid handles and normalizes whitespace and uppercase", () => {
    const result = handleSchema.safeParse("  First_User-01  ");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe("first_user-01");
    }
  });

  it("accepts boundary lengths of 3 and 30 characters", () => {
    expect(handleSchema.safeParse("abc").success).toBe(true);
    expect(handleSchema.safeParse("a".repeat(30)).success).toBe(true);
  });

  it("rejects handles shorter than 3 or longer than 30 characters", () => {
    expect(handleSchema.safeParse("ab").success).toBe(false);
    expect(handleSchema.safeParse("a".repeat(31)).success).toBe(false);
  });

  it("rejects spaces and unsupported punctuation", () => {
    expect(handleSchema.safeParse("first user").success).toBe(false);
    expect(handleSchema.safeParse("first.user").success).toBe(false);
    expect(handleSchema.safeParse("first@user").success).toBe(false);
  });

  it("rejects reserved route handles", () => {
    expect(handleSchema.safeParse("admin").success).toBe(false);
    expect(handleSchema.safeParse("dashboard").success).toBe(false);
    expect(handleSchema.safeParse("onboarding").success).toBe(false);
  });
});
