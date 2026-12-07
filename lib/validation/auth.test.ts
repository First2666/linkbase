import { describe, expect, it } from "vitest";

import {
  emailSchema,
  extractFieldErrors,
  passwordSchema,
  signInSchema,
  signUpSchema,
} from "./auth";

describe("emailSchema", () => {
  it("trims and lowercases a valid email", () => {
    const result = emailSchema.safeParse("  Alice.Example@Domain.COM  ");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe("alice.example@domain.com");
    }
  });

  it("rejects empty and malformed emails", () => {
    expect(emailSchema.safeParse("").success).toBe(false);
    expect(emailSchema.safeParse("not-an-email").success).toBe(false);
    expect(emailSchema.safeParse("missing@tld").success).toBe(false);
  });
});

describe("passwordSchema", () => {
  it("accepts passwords with >= 8 chars, a letter, and a number", () => {
    expect(passwordSchema.safeParse("Password1").success).toBe(true);
    expect(passwordSchema.safeParse("a1b2c3d4").success).toBe(true);
  });

  it("rejects passwords shorter than 8 characters", () => {
    expect(passwordSchema.safeParse("Pass1").success).toBe(false);
  });

  it("rejects passwords missing a letter or missing a number", () => {
    expect(passwordSchema.safeParse("12345678").success).toBe(false);
    expect(passwordSchema.safeParse("onlyletters").success).toBe(false);
  });

  it("rejects passwords longer than 128 characters", () => {
    expect(passwordSchema.safeParse(`a1${"x".repeat(127)}`).success).toBe(
      false
    );
  });
});

describe("signUpSchema", () => {
  it("accepts valid email with matching passwords", () => {
    const result = signUpSchema.safeParse({
      email: "Creator@Linkbase.dev",
      password: "Password123",
      confirmPassword: "Password123",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("creator@linkbase.dev");
    }
  });

  it("rejects mismatched confirmPassword with field error on confirmPassword", () => {
    const result = signUpSchema.safeParse({
      email: "creator@linkbase.dev",
      password: "Password123",
      confirmPassword: "Password456",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = extractFieldErrors(result.error);
      expect(errors.confirmPassword).toContain("Passwords do not match.");
    }
  });
});

describe("signInSchema", () => {
  it("accepts valid email and non-empty password", () => {
    const result = signInSchema.safeParse({
      email: "user@example.com",
      password: "any-password",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty password", () => {
    const result = signInSchema.safeParse({
      email: "user@example.com",
      password: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = extractFieldErrors(result.error);
      expect(errors.password).toContain("Password is required.");
    }
  });
});
