import Link from "next/link";

import { UserMenu } from "@/components/auth/user-menu";

interface DashboardHeaderProps {
  email: string;
}

export function DashboardHeader({ email }: DashboardHeaderProps) {
  return (
    <header className="border-b border-hairline bg-surface-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-xl font-black tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          Linkbase
        </Link>

        <UserMenu email={email} />
      </div>
    </header>
  );
}
