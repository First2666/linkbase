import { z } from "zod";

export const HANDLE_REGEX = /^[a-z0-9_-]{3,30}$/;

export const RESERVED_HANDLES = new Set([
  "admin",
  "api",
  "auth",
  "dashboard",
  "help",
  "linkbase",
  "login",
  "logout",
  "onboarding",
  "privacy",
  "settings",
  "sign-in",
  "sign-up",
  "signin",
  "signup",
  "support",
  "terms",
  "user",
  "users",
]);

export const handleSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Username must be at least 3 characters.")
  .max(30, "Username must be 30 characters or fewer.")
  .regex(
    HANDLE_REGEX,
    "Use only lowercase letters, numbers, hyphens, and underscores."
  )
  .refine((value) => !RESERVED_HANDLES.has(value), {
    message: "This username is reserved. Please choose another.",
  });

export type HandleInput = z.infer<typeof handleSchema>;
