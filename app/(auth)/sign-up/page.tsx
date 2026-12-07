import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create your account — Linkbase",
  description: "Sign up for a free Linkbase account.",
};

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Free to start. You'll pick your link next."
    >
      <SignUpForm />
    </AuthShell>
  );
}
