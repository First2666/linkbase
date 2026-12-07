"use client";

import { useState } from "react";

interface CopyProfileLinkButtonProps {
  handle: string;
}

export function CopyProfileLinkButton({ handle }: CopyProfileLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      const url = `${window.location.origin}/user/${handle}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Profile link copied" : "Copy profile link"}
      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-surface-card px-2.5 text-xs font-semibold text-ink-2 shadow-xs transition-colors hover:bg-surface-chip hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {copied ? (
        <span>Copied</span>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M10 3v9m0-9L6.5 6.5M10 3l3.5 3.5" />
          <path d="M4 12v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" />
        </svg>
      )}
    </button>
  );
}
