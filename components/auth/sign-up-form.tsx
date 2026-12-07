"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { signUpAction, type AuthActionState } from "@/lib/auth/actions";

export function SignUpForm() {
  const [email, setEmail] = useState("");
  const [state, formAction, isPending] = useActionState<
    AuthActionState,
    FormData
  >(signUpAction, null);

  const emailError = state && !state.ok ? state.fieldErrors?.email?.[0] : undefined;
  const passwordError =
    state && !state.ok ? state.fieldErrors?.password?.[0] : undefined;
  const confirmPasswordError =
    state && !state.ok ? state.fieldErrors?.confirmPassword?.[0] : undefined;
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
          htmlFor="signup-email"
          className="block text-sm font-semibold text-ink"
        >
          Email
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          aria-invalid={emailError ? "true" : "false"}
          aria-describedby={emailError ? "signup-email-error" : undefined}
          className={[
            "h-12 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
            "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
            emailError ? "border-danger" : "border-transparent",
          ].join(" ")}
        />
        {emailError ? (
          <p id="signup-email-error" role="alert" className="text-xs font-medium text-danger">
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="signup-password"
          className="block text-sm font-semibold text-ink"
        >
          Password
        </label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={passwordError ? "true" : "false"}
          aria-describedby={
            passwordError ? "signup-password-error" : "signup-password-hint"
          }
          className={[
            "h-12 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
            "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
            passwordError ? "border-danger" : "border-transparent",
          ].join(" ")}
        />
        {passwordError ? (
          <p
            id="signup-password-error"
            role="alert"
            className="text-xs font-medium text-danger"
          >
            {passwordError}
          </p>
        ) : (
          <p id="signup-password-hint" className="text-xs text-ink-3">
            At least 8 characters, with a letter and a number.
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="signup-confirm-password"
          className="block text-sm font-semibold text-ink"
        >
          Confirm password
        </label>
        <input
          id="signup-confirm-password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={confirmPasswordError ? "true" : "false"}
          aria-describedby={
            confirmPasswordError ? "signup-confirm-password-error" : undefined
          }
          className={[
            "h-12 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
            "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
            confirmPasswordError ? "border-danger" : "border-transparent",
          ].join(" ")}
        />
        {confirmPasswordError ? (
          <p
            id="signup-confirm-password-error"
            role="alert"
            className="text-xs font-medium text-danger"
          >
            {confirmPasswordError}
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
        {isPending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-ink-3">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-ink underline underline-offset-4 hover:text-ink-2"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
