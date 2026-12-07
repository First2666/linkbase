import Link from "next/link";

import { buttonClasses } from "@/components/ui/button";

export default function ProfileNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-page px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-hairline bg-surface-card p-8 text-center shadow-sm">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
          404 — Not found
        </p>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          This Linkbase doesn&apos;t exist yet
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-3">
          The username you&apos;re looking for hasn&apos;t been claimed. Want it
          for yourself?
        </p>

        <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link href="/sign-up" className={buttonClasses("primary", "md")}>
            Claim your link
          </Link>
          <Link href="/" className={buttonClasses("secondary", "md")}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
