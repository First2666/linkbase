import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { OnboardingWorkspace } from "@/components/onboarding/onboarding-workspace";
import { getCurrentUserRecord } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Choose your username — Linkbase",
  description: "Pick your unique Linkbase handle.",
};

async function OnboardingContent() {
  await connection();
  const user = await getCurrentUserRecord();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.handle) {
    redirect("/dashboard");
  }

  return <OnboardingWorkspace email={user.email} />;
}

function OnboardingFallback() {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-surface-card md:grid-cols-2">
      <div className="flex items-center justify-center p-12">
        <div className="h-56 w-full max-w-md animate-pulse rounded-2xl bg-surface-chip" />
      </div>
      <div className="hidden bg-cobalt md:block" />
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<OnboardingFallback />}>
      <OnboardingContent />
    </Suspense>
  );
}
