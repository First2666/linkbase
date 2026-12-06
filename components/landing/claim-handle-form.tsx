"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

const HANDLE_PATTERN = /^[a-z0-9_-]{3,30}$/;

interface ClaimHandleFormProps {
  variant?: "hero" | "cta";
  idPrefix?: string;
}

export function ClaimHandleForm({
  variant = "hero",
  idPrefix = "hero",
}: ClaimHandleFormProps) {
  const router = useRouter();
  const [handle, setHandle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const inputId = `${idPrefix}-handle-input`;
  const errorId = `${idPrefix}-handle-error`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = handle.trim().toLowerCase();

    if (cleaned.length === 0) {
      setError(null);
      router.push("/sign-up");
      return;
    }

    if (!HANDLE_PATTERN.test(cleaned)) {
      setError(
        "Use 3–30 lowercase letters, numbers, hyphens, or underscores."
      );
      return;
    }

    setError(null);
    router.push(`/sign-up?handle=${encodeURIComponent(cleaned)}`);
  }

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={isHero ? "w-full max-w-lg" : "mx-auto w-full max-w-lg"}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div
          className={[
            "flex h-13 flex-1 items-center rounded-full bg-surface-card px-5 shadow-sm transition-shadow",
            "border border-black/10 focus-within:ring-2 focus-within:ring-focus",
            error ? "ring-2 ring-danger" : "",
          ].join(" ")}
        >
          <label htmlFor={inputId} className="sr-only">
            Choose your Linkbase handle
          </label>
          <span className="select-none text-sm font-medium text-ink-3 sm:text-base">
            linkbase/
          </span>
          <input
            id={inputId}
            name="handle"
            type="text"
            value={handle}
            onChange={(event) => {
              setHandle(event.target.value);
              if (error) setError(null);
            }}
            placeholder="yourname"
            autoComplete="username"
            spellCheck={false}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? errorId : undefined}
            className="w-full bg-transparent pl-0.5 text-sm font-medium text-ink placeholder:text-ink-4 focus:outline-none sm:text-base"
          />
        </div>

        <Button
          type="submit"
          variant={isHero ? "forest" : "lime"}
          size="lg"
          className="w-full sm:w-auto"
        >
          Claim your link
        </Button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={[
            "mt-2.5 text-left text-xs font-medium",
            isHero ? "text-maroon" : "text-orchid",
          ].join(" ")}
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
