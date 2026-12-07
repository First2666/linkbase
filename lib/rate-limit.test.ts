import { describe, expect, it } from "vitest";

import { checkRateLimit } from "./rate-limit";

describe("checkRateLimit", () => {
  it("allows requests up to the configured limit and blocks excess attempts", () => {
    const key = `test-limit-${Date.now()}-${Math.random()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);

    const blocked = checkRateLimit(key, 2, 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it("isolates buckets across distinct keys", () => {
    const suffix = `${Date.now()}-${Math.random()}`;
    expect(checkRateLimit(`key-a-${suffix}`, 1, 10_000).allowed).toBe(true);
    expect(checkRateLimit(`key-a-${suffix}`, 1, 10_000).allowed).toBe(false);
    expect(checkRateLimit(`key-b-${suffix}`, 1, 10_000).allowed).toBe(true);
  });
});
