"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

import { getCurrentUserRecord } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db/connect";
import { LinkModel } from "@/lib/db/models/link";
import { checkRateLimit } from "@/lib/rate-limit";
import type { ActionResult } from "@/lib/types/action-result";
import type { LinkItemDTO } from "@/lib/types/link";
import { extractFieldErrors } from "@/lib/validation/auth";
import { linkInputSchema, type LinkInput } from "@/lib/validation/link";

const LINK_CREATE_WINDOW_MS = 60 * 1000;
const MAX_LINK_CREATES_PER_MINUTE = 30;

export async function createLink(
  input: LinkInput
): Promise<ActionResult<LinkItemDTO>> {
  const user = await getCurrentUserRecord();
  if (!user) {
    return { ok: false, error: "You must be signed in to add a link." };
  }

  const parsed = linkInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const limit = checkRateLimit(
    `create-link:${user.id}`,
    MAX_LINK_CREATES_PER_MINUTE,
    LINK_CREATE_WINDOW_MS
  );
  if (!limit.allowed) {
    return {
      ok: false,
      error: `Too many links added too quickly. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  await connectToDatabase();

  const lastLink = await LinkModel.findOne({ userId: user.id })
    .sort({ order: -1 })
    .select("order")
    .lean();

  const nextOrder = lastLink ? lastLink.order + 1 : 0;

  const created = await LinkModel.create({
    userId: user.id,
    title: parsed.data.title,
    url: parsed.data.url,
    order: nextOrder,
  });

  revalidatePath("/dashboard");
  if (user.handle) {
    revalidatePath(`/user/${user.handle}`);
  }

  return {
    ok: true,
    data: {
      id: created._id.toString(),
      title: created.title,
      url: created.url,
      order: created.order,
    },
  };
}

export async function updateLink(
  linkId: string,
  input: LinkInput
): Promise<ActionResult<LinkItemDTO>> {
  const user = await getCurrentUserRecord();
  if (!user) {
    return { ok: false, error: "You must be signed in to edit a link." };
  }

  if (!mongoose.isValidObjectId(linkId)) {
    return { ok: false, error: "Invalid link identifier." };
  }

  const parsed = linkInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  await connectToDatabase();

  const updated = await LinkModel.findOneAndUpdate(
    { _id: linkId, userId: user.id },
    { $set: { title: parsed.data.title, url: parsed.data.url } },
    { new: true, runValidators: true }
  ).lean();

  if (!updated) {
    return { ok: false, error: "Link not found." };
  }

  revalidatePath("/dashboard");
  if (user.handle) {
    revalidatePath(`/user/${user.handle}`);
  }

  return {
    ok: true,
    data: {
      id: updated._id.toString(),
      title: updated.title,
      url: updated.url,
      order: updated.order,
    },
  };
}

export async function deleteLink(
  linkId: string
): Promise<ActionResult<{ id: string }>> {
  const user = await getCurrentUserRecord();
  if (!user) {
    return { ok: false, error: "You must be signed in to delete a link." };
  }

  if (!mongoose.isValidObjectId(linkId)) {
    return { ok: false, error: "Invalid link identifier." };
  }

  await connectToDatabase();

  const deleted = await LinkModel.findOneAndDelete({
    _id: linkId,
    userId: user.id,
  })
    .select("_id")
    .lean();

  if (!deleted) {
    return { ok: false, error: "Link not found." };
  }

  revalidatePath("/dashboard");
  if (user.handle) {
    revalidatePath(`/user/${user.handle}`);
  }

  return {
    ok: true,
    data: { id: deleted._id.toString() },
  };
}
