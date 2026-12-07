import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardWorkspace } from "@/components/dashboard/dashboard-workspace";
import { getCurrentUserRecord } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db/connect";
import { LinkModel } from "@/lib/db/models/link";
import type { LinkItemDTO } from "@/lib/types/link";

export const metadata: Metadata = {
  title: "Dashboard — Linkbase",
  description: "Manage your Linkbase profile and links.",
};

async function DashboardContent() {
  await connection();
  const user = await getCurrentUserRecord();

  if (!user) {
    redirect("/sign-in");
  }

  if (!user.handle) {
    redirect("/onboarding");
  }

  await connectToDatabase();

  const docs = await LinkModel.find({ userId: user.id })
    .sort({ order: 1, createdAt: 1 })
    .select("_id title url order")
    .lean();

  const initialLinks: LinkItemDTO[] = docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    url: doc.url,
    order: doc.order,
  }));

  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <DashboardHeader email={user.email} handle={user.handle} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <DashboardWorkspace handle={user.handle} initialLinks={initialLinks} />
      </main>
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <div className="mx-auto mt-5 h-14 w-full max-w-6xl animate-pulse rounded-full bg-surface-card px-4" />
      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="h-72 animate-pulse rounded-3xl bg-surface-card lg:col-span-7" />
        <div className="h-96 animate-pulse rounded-[2rem] bg-cobalt/30 lg:col-span-5" />
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  );
}
