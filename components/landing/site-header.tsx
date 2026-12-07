import Link from "next/link";
import { Suspense } from "react";

import { HeaderAuthControls } from "@/components/landing/header-auth-controls";
import { buttonClasses } from "@/components/ui/button";

function HeaderAuthFallback() {
  return (
    <div className="flex items-center gap-2">
      <Link href="/sign-in" className={buttonClasses("secondary", "sm")}>
        Log in
      </Link>
      <Link href="/sign-up" className={buttonClasses("primary", "sm")}>
        Sign up free
      </Link>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="w-full px-4 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-surface-card px-4 py-2.5 shadow-sm sm:px-6">
        <div className="flex items-center gap-6 sm:gap-8">
          <Link
            href="/"
            className="font-display text-xl font-black tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            Linkbase
          </Link>
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 sm:flex"
          >
            <a
              href="#how-it-works"
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-chip hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-chip hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              FAQ
            </a>
          </nav>
        </div>

        <Suspense fallback={<HeaderAuthFallback />}>
          <HeaderAuthControls />
        </Suspense>
      </div>
    </header>
  );
}
