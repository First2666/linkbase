import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { PublicProfileCard } from "@/components/profile/public-profile-card";
import { connectToDatabase } from "@/lib/db/connect";
import { LinkModel } from "@/lib/db/models/link";
import { User } from "@/lib/db/models/user";
import type { LinkItemDTO } from "@/lib/types/link";

export const instant = false;

interface PublicProfilePageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({
  params,
}: PublicProfilePageProps): Promise<Metadata> {
  const { handle } = await params;
  const normalized = decodeURIComponent(handle).trim().toLowerCase();

  return {
    title: `@${normalized} — Linkbase`,
    description: `Explore links shared by @${normalized} on Linkbase.`,
  };
}

export default async function PublicProfilePage({
  params,
}: PublicProfilePageProps) {
  await connection();

  const { handle } = await params;
  const normalized = decodeURIComponent(handle).trim().toLowerCase();

  await connectToDatabase();

  const user = await User.findOne({ handle: normalized })
    .select("_id handle")
    .lean();

  if (!user || !user.handle) {
    notFound();
  }

  const docs = await LinkModel.find({ userId: user._id })
    .sort({ order: 1, createdAt: 1 })
    .select("_id title url order")
    .lean();

  const links: LinkItemDTO[] = docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    url: doc.url,
    order: doc.order,
  }));

  return <PublicProfileCard handle={user.handle} links={links} />;
}
