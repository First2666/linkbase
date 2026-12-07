import Link from "next/link";

import { CopyProfileLinkButton } from "@/components/profile/copy-profile-link-button";
import { Avatar } from "@/components/ui/avatar";
import type { LinkItemDTO } from "@/lib/types/link";

interface PublicProfileCardProps {
  handle: string;
  links: LinkItemDTO[];
}

export function PublicProfileCard({ handle, links }: PublicProfileCardProps) {
  const initial = (handle[0] ?? "L").toUpperCase();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#d9dce1] px-4 py-10 sm:px-6">
      <div className="flex min-h-[600px] w-full max-w-md flex-col justify-between rounded-[2rem] border border-black/5 bg-[#f1f2f4] p-6 shadow-2xl sm:p-7">
        <div>
          {/* Top card header */}
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-surface-card px-3 py-1 font-display text-xs font-black tracking-tight text-ink shadow-xs transition-colors hover:bg-surface-chip"
            >
              Linkbase
            </Link>

            <CopyProfileLinkButton handle={handle} />
          </div>

          {/* Creator identity */}
          <div className="mt-6 flex flex-col items-center text-center">
            <Avatar
              initials={initial}
              size="lg"
              className="bg-cobalt text-white shadow-sm"
            />
            <h1 className="mt-3 font-display text-lg font-extrabold tracking-tight text-ink">
              @{handle}
            </h1>
          </div>

          {/* Ordered outbound links */}
          <div className="mt-6 space-y-3">
            {links.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-hairline bg-surface-card/70 px-5 py-8 text-center text-sm text-ink-3">
                No links shared yet.
              </p>
            ) : (
              links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-2xl border border-black/5 bg-surface-card px-5 py-4 text-center text-sm font-semibold text-ink shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {link.title}
                </a>
              ))
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/sign-up"
            className="inline-flex items-center rounded-full bg-surface-card px-4 py-2 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-surface-chip"
          >
            Join {handle} on Linkbase
          </Link>
        </div>
      </div>
    </main>
  );
}
