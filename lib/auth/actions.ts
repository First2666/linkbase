"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

import { signIn, signOut } from "@/lib/auth/auth";
import { connectToDatabase } from "@/lib/db/connect";
import { User } from "@/lib/db/models/user";
import { checkRateLimit } from "@/lib/rate-limit";
import type { ActionResult } from "@/lib/types/action-result";
import {
  extractFieldErrors,
  signInSchema,
  signUpSchema,
} from "@/lib/validation/auth";

export type AuthActionState = ActionResult<null> | null;

const AUTH_WINDOW_MS = 15 * 60 * 1000;
const MAX_SIGN_IN_ATTEMPTS = 15;
const MAX_SIGN_UP_ATTEMPTS = 10;

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  };

  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const { email, password } = parsed.data;
  const limit = checkRateLimit(
    `signup:${email}`,
    MAX_SIGN_UP_ATTEMPTS,
    AUTH_WINDOW_MS
  );
  if (!limit.allowed) {
    return {
      ok: false,
      error: `Too many sign-up attempts. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  await connectToDatabase();

  const existing = await User.findOne({ email }).select("_id").lean();
  if (existing) {
    return {
      ok: false,
      error: "An account with this email already exists.",
      fieldErrors: {
        email: ["An account with this email already exists."],
      },
    };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    await User.create({
      email,
      passwordHash,
    });
  } catch (error) {
    const mongoCode =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: number }).code
        : undefined;

    if (mongoCode === 11000) {
      return {
        ok: false,
        error: "An account with this email already exists.",
        fieldErrors: {
          email: ["An account with this email already exists."],
        },
      };
    }

    console.error("[signUpAction] Failed to create user", { email, mongoCode });
    throw new Error("Unable to create account right now.");
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        ok: false,
        error: "Account created, but automatic sign-in failed. Please log in.",
      };
    }
    throw error;
  }

  redirect("/onboarding");
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = signInSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please enter a valid email and password.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const { email, password } = parsed.data;
  const limit = checkRateLimit(
    `signin:${email}`,
    MAX_SIGN_IN_ATTEMPTS,
    AUTH_WINDOW_MS
  );
  if (!limit.allowed) {
    return {
      ok: false,
      error: `Too many sign-in attempts. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        ok: false,
        error: "Invalid email or password.",
      };
    }
    throw error;
  }

  redirect("/dashboard");
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}
