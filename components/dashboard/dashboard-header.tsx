import Link from "next/link";

import { UserMenu } from "@/components/auth/user-menu";

interface DashboardHeaderProps {
  email: string;
  handle: string;
}

export function DashboardHeader({ email, handle }: DashboardHeaderProps) {
  return (
    <header className="w-full px-4 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-hairline bg-surface-card px-4 py-2 shadow-xs sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-black tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          Linkbase
        </Link>

        <Link
          href={`/user/${handle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-full bg-surface-chip px-4 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:bg-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:inline-flex"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-3.5 w-3.5 text-ink-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.5 11.5 11.5 8.5m-4.25-.25-1.5 1.5a3 3 0 0 0 4.24 4.24l1.5-1.5m-1.74-5.74 1.5-1.5a3 3 0 0 1 4.24 4.24l-1.5 1.5"
            />
          </svg>
          <span>linkbase/{handle}</span>
        </Link>

        <UserMenu email={email} />
      </div>
    </header>
  );
}
