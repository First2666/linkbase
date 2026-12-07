import Link from "next/link";
import type { ReactNode } from "react";

import { PhonePreviewCard } from "@/components/landing/phone-preview-card";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-surface-card md:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-16">
        <header>
          <Link
            href="/"
            className="font-display text-xl font-black tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            Linkbase
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8 space-y-2">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="text-sm text-ink-3 sm:text-base">{subtitle}</p>
          </div>

          {children}
        </main>
      </div>

      <aside
        aria-label="Linkbase profile preview"
        className="hidden items-center justify-center bg-lime p-8 md:flex lg:p-12"
      >
        <PhonePreviewCard />
      </aside>
    </div>
  );
}
