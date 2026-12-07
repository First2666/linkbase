import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { auth } from "@/lib/auth/auth";

export const metadata: Metadata = {
  title: "Dashboard — Linkbase",
  description: "Manage your Linkbase profile and links.",
};

async function DashboardContent() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <DashboardHeader email={session.user.email} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-md rounded-2xl border border-hairline bg-surface-card p-6 shadow-xs sm:p-8">
          <h1 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            Welcome to Linkbase
          </h1>
          <p className="mt-2 text-sm text-ink-3">
            You&apos;re signed in as{" "}
            <span className="font-semibold text-ink">{session.user.email}</span>
            .
          </p>
        </div>
      </main>
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <div className="h-16 border-b border-hairline bg-surface-card" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-32 max-w-md animate-pulse rounded-2xl border border-hairline bg-surface-card" />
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
