import { Avatar } from "@/components/ui/avatar";

const SAMPLE_LINKS = [
  "Join my spring run club",
  "Training plans",
  "Latest video",
] as const;

export function PhonePreviewCard() {
  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="rounded-[2rem] bg-cobalt p-5 shadow-2xl sm:p-7">
        <div className="rounded-[1.5rem] bg-[#f6f6f2] px-5 py-7 text-center shadow-md">
          <div className="flex flex-col items-center">
            <Avatar initials="MO" size="lg" className="bg-orchid text-ink" />
            <p className="mt-3 text-base font-bold text-ink">Maya Ortiz</p>
            <p className="mt-1 text-xs font-medium text-ink-3">
              Trail runner · coach · bad at rest days
            </p>
          </div>

          <ul className="mt-6 space-y-3" aria-label="Sample creator links">
            {SAMPLE_LINKS.map((label) => (
              <li
                key={label}
                className="flex items-center justify-between rounded-xl border border-black/5 bg-surface-card px-4 py-3.5 text-sm font-semibold text-ink shadow-xs"
              >
                <span className="w-4" aria-hidden="true" />
                <span className="text-center leading-snug">{label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-ink-4"
                >
                  <circle cx="8" cy="3.5" r="1.25" />
                  <circle cx="8" cy="8" r="1.25" />
                  <circle cx="8" cy="12.5" r="1.25" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Floating shareable URL badge */}
      <div className="absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-black/5 bg-surface-card px-4 py-2 shadow-lg sm:-left-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-4 w-4 text-ink-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 11.5 11.5 8.5m-4.25-.25-1.5 1.5a3 3 0 0 0 4.24 4.24l1.5-1.5m-1.74-5.74 1.5-1.5a3 3 0 0 1 4.24 4.24l-1.5 1.5"
          />
        </svg>
        <span className="font-mono text-xs font-semibold text-ink">
          linkbase/mayaruns
        </span>
      </div>
    </div>
  );
}
