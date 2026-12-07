"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { signInAction, type AuthActionState } from "@/lib/auth/actions";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [state, formAction, isPending] = useActionState<
    AuthActionState,
    FormData
  >(signInAction, null);

  const emailError = state && !state.ok ? state.fieldErrors?.email?.[0] : undefined;
  const passwordError =
    state && !state.ok ? state.fieldErrors?.password?.[0] : undefined;
  const formError =
    state && !state.ok && !state.fieldErrors ? state.error : undefined;

  return (
    <form action={formAction} noValidate className="space-y-5">
      {formError ? (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger"
        >
          {formError}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="signin-email"
          className="block text-sm font-semibold text-ink"
        >
          Email
        </label>
        <input
          id="signin-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          aria-invalid={emailError ? "true" : "false"}
          aria-describedby={emailError ? "signin-email-error" : undefined}
          className={[
            "h-12 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
            "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
            emailError ? "border-danger" : "border-transparent",
          ].join(" ")}
        />
        {emailError ? (
          <p id="signin-email-error" role="alert" className="text-xs font-medium text-danger">
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="signin-password"
          className="block text-sm font-semibold text-ink"
        >
          Password
        </label>
        <input
          id="signin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={passwordError ? "true" : "false"}
          aria-describedby={passwordError ? "signin-password-error" : undefined}
          className={[
            "h-12 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
            "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
            passwordError ? "border-danger" : "border-transparent",
          ].join(" ")}
        />
        {passwordError ? (
          <p
            id="signin-password-error"
            role="alert"
            className="text-xs font-medium text-danger"
          >
            {passwordError}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isPending}
        className="w-full"
      >
        {isPending ? "Logging in..." : "Log in"}
      </Button>

      <p className="text-center text-sm text-ink-3">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-ink underline underline-offset-4 hover:text-ink-2"
        >
          Sign up free
        </Link>
      </p>
    </form>
  );
}
