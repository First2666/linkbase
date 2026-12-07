"use client";

import { useActionState, useEffect, useState } from "react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  checkHandleAvailabilityAction,
  claimHandleAction,
  type HandleAvailabilityResult,
  type OnboardingActionState,
} from "@/lib/onboarding/actions";

const PREVIEW_LINKS = [
  "Your first link",
  "Your latest video",
  "Your shop",
] as const;

interface OnboardingWorkspaceProps {
  email: string;
}

export function OnboardingWorkspace({ email }: OnboardingWorkspaceProps) {
  const [handle, setHandle] = useState("");
  const [availability, setAvailability] = useState<
    HandleAvailabilityResult & { checkedFor: string }
  >({
    status: "idle",
    normalized: "",
    message: "",
    checkedFor: "",
  });

  const [state, formAction, isPending] = useActionState<
    OnboardingActionState,
    FormData
  >(claimHandleAction, null);

  const trimmedHandle = handle.trim();
  const normalizedInput = trimmedHandle.toLowerCase();
  const isChecking =
    trimmedHandle.length > 0 && availability.checkedFor !== normalizedInput;

  useEffect(() => {
    if (!trimmedHandle) {
      return;
    }

    let cancelled = false;
    const target = normalizedInput;

    const timer = setTimeout(async () => {
      const result = await checkHandleAvailabilityAction(trimmedHandle);
      if (!cancelled) {
        setAvailability({ ...result, checkedFor: target });
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmedHandle, normalizedInput]);

  const effectiveAvailability =
    trimmedHandle.length === 0
      ? { status: "idle" as const, normalized: "", message: "" }
      : availability;

  const previewHandle = normalizedInput || "yourname";
  const initial = (
    trimmedHandle[0] ??
    email.trim()[0] ??
    "L"
  ).toUpperCase();

  const submitError =
    state && !state.ok
      ? state.fieldErrors?.handle?.[0] ?? state.error
      : undefined;

  const isUnavailable =
    !isChecking &&
    (effectiveAvailability.status === "taken" ||
      effectiveAvailability.status === "invalid");

  return (
    <div className="grid min-h-screen grid-cols-1 bg-surface-card md:grid-cols-2">
      <main className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl">
              Welcome to
              <br />
              Linkbase!
            </h1>
            <p className="text-sm text-ink-3 sm:text-base">
              Pick your username. It&apos;s the address people will visit.
            </p>
          </div>

          <form action={formAction} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="onboarding-handle"
                className="block text-sm font-semibold text-ink"
              >
                Your username
              </label>

              <div
                className={[
                  "flex h-12 items-center rounded-xl border bg-surface-chip/70 px-4 transition-colors",
                  "focus-within:border-ink/40 focus-within:bg-surface-card focus-within:ring-2 focus-within:ring-focus/30",
                  submitError || isUnavailable
                    ? "border-danger"
                    : !isChecking && effectiveAvailability.status === "available"
                      ? "border-success"
                      : "border-hairline",
                ].join(" ")}
              >
                <span className="select-none text-sm font-medium text-ink-3">
                  linkbase/
                </span>
                <input
                  id="onboarding-handle"
                  name="handle"
                  type="text"
                  value={handle}
                  onChange={(event) => setHandle(event.target.value)}
                  placeholder="yourname"
                  autoComplete="username"
                  spellCheck={false}
                  required
                  aria-invalid={submitError || isUnavailable ? "true" : "false"}
                  aria-describedby="onboarding-handle-help onboarding-handle-status"
                  className="w-full bg-transparent pl-0.5 text-sm font-medium text-ink placeholder:text-ink-4 focus:outline-none"
                />
              </div>

              <p id="onboarding-handle-help" className="text-xs text-ink-3">
                3–30 characters: lowercase letters, numbers, hyphens and
                underscores.
              </p>

              <div
                id="onboarding-handle-status"
                aria-live="polite"
                className="min-h-5 text-xs font-medium"
              >
                {submitError ? (
                  <p role="alert" className="text-danger">
                    {submitError}
                  </p>
                ) : isChecking ? (
                  <p className="text-ink-3">Checking availability...</p>
                ) : effectiveAvailability.status === "available" ? (
                  <p className="text-success">&#10003; {effectiveAvailability.message}</p>
                ) : effectiveAvailability.status === "taken" ||
                  effectiveAvailability.status === "invalid" ? (
                  <p role="alert" className="text-danger">
                    {effectiveAvailability.message}
                  </p>
                ) : null}
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isPending || isChecking}
              className="w-full"
            >
              {isPending ? "Saving..." : "Continue"}
            </Button>
          </form>
        </div>
      </main>

      <aside
        aria-label="Live profile preview"
        className="flex flex-col items-center justify-center bg-cobalt p-8 sm:p-12"
      >
        <p className="mb-4 text-xs font-medium tracking-wide text-white/80">
          Live preview
        </p>

        <div className="w-full max-w-[300px] rounded-[1.75rem] bg-[#f4f5f0] px-5 py-7 text-center shadow-2xl">
          <div className="flex flex-col items-center">
            <Avatar initials={initial} size="lg" className="bg-orchid text-ink" />
            <p className="mt-3 font-display text-base font-extrabold text-ink">
              @{previewHandle}
            </p>
            <p className="mt-1 text-xs text-ink-3">Your bio goes here</p>
          </div>

          <ul className="mt-6 space-y-2.5" aria-label="Sample preview links">
            {PREVIEW_LINKS.map((label) => (
              <li
                key={label}
                className="flex items-center justify-between rounded-xl border border-black/5 bg-surface-card px-4 py-3 text-xs font-semibold text-ink shadow-xs"
              >
                <span className="w-3" aria-hidden="true" />
                <span>{label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-ink-4"
                >
                  <circle cx="8" cy="3.5" r="1.2" />
                  <circle cx="8" cy="8" r="1.2" />
                  <circle cx="8" cy="12.5" r="1.2" />
                </svg>
              </li>
            ))}
          </ul>

          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-surface-card px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink shadow-xs">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-3.5 w-3.5 text-ink-3"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.5 11.5 11.5 8.5m-4.25-.25-1.5 1.5a3 3 0 0 0 4.24 4.24l1.5-1.5m-1.74-5.74 1.5-1.5a3 3 0 0 1 4.24 4.24l-1.5 1.5"
              />
            </svg>
            <span>linkbase/{previewHandle}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
