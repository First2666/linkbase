"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth/auth";
import { connectToDatabase } from "@/lib/db/connect";
import { User } from "@/lib/db/models/user";
import type { ActionResult } from "@/lib/types/action-result";
import { handleSchema } from "@/lib/validation/handle";

export type OnboardingActionState = ActionResult<{ handle: string }> | null;

export interface HandleAvailabilityResult {
  status: "idle" | "invalid" | "available" | "taken";
  normalized: string;
  message: string;
}

export async function checkHandleAvailabilityAction(
  rawHandle: string
): Promise<HandleAvailabilityResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      status: "invalid",
      normalized: "",
      message: "Please sign in first.",
    };
  }

  const trimmed = rawHandle.trim();
  if (trimmed.length === 0) {
    return { status: "idle", normalized: "", message: "" };
  }

  const parsed = handleSchema.safeParse(trimmed);
  if (!parsed.success) {
    return {
      status: "invalid",
      normalized: trimmed.toLowerCase(),
      message: parsed.error.issues[0]?.message ?? "Invalid username.",
    };
  }

  const handle = parsed.data;
  await connectToDatabase();

  const existing = await User.exists({
    handle,
    _id: { $ne: session.user.id },
  });

  if (existing) {
    return {
      status: "taken",
      normalized: handle,
      message: "That username is already taken.",
    };
  }

  return {
    status: "available",
    normalized: handle,
    message: `linkbase/${handle} is available`,
  };
}

export async function claimHandleAction(
  _prevState: OnboardingActionState,
  formData: FormData
): Promise<OnboardingActionState> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const rawHandle = String(formData.get("handle") ?? "");
  const parsed = handleSchema.safeParse(rawHandle);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid username.";
    return {
      ok: false,
      error: message,
      fieldErrors: { handle: [message] },
    };
  }

  const handle = parsed.data;
  await connectToDatabase();

  const taken = await User.exists({
    handle,
    _id: { $ne: session.user.id },
  });
  if (taken) {
    return {
      ok: false,
      error: "That username is already taken.",
      fieldErrors: { handle: ["That username is already taken."] },
    };
  }

  try {
    await User.findByIdAndUpdate(
      session.user.id,
      { $set: { handle } },
      { runValidators: true }
    );
  } catch (error) {
    const mongoCode =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: number }).code
        : undefined;

    if (mongoCode === 11000) {
      return {
        ok: false,
        error: "That username is already taken.",
        fieldErrors: { handle: ["That username is already taken."] },
      };
    }

    console.error("[claimHandleAction] Failed to save handle", {
      userId: session.user.id,
      mongoCode,
    });
    throw new Error("Unable to save username right now.");
  }

  revalidatePath("/onboarding");
  revalidatePath("/dashboard");
  revalidatePath(`/user/${handle}`);
  redirect("/dashboard");
}
