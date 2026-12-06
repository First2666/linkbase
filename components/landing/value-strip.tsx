interface ValueItem {
  title: string;
  description: string;
  badgeClass: string;
  icon: "bolt" | "globe" | "sliders";
}

const VALUE_ITEMS: readonly ValueItem[] = [
  {
    title: "Live in a minute",
    description:
      "Claim your name, add a few links and share. No site builder, no code.",
    badgeClass: "bg-lime text-forest",
    icon: "bolt",
  },
  {
    title: "Fits every bio",
    description:
      "One short link works on Instagram, TikTok, YouTube, your email signature and printed QR codes.",
    badgeClass: "bg-orchid text-grape",
    icon: "globe",
  },
  {
    title: "Know what lands",
    description:
      "See which links get clicked, then reorder your page around what your audience wants.",
    badgeClass: "bg-sky text-cobalt",
    icon: "sliders",
  },
];

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  if (icon === "bolt") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-4 w-4"
      >
        <path d="M11.3 1.046A1 1 0 0 1 12 2v5h4a1 1 0 0 1 .82 1.573l-7 10A1 1 0 0 1 8 18v-5H4a1 1 0 0 1-.82-1.573l7-10a1 1 0 0 1 1.12-.381Z" />
      </svg>
    );
  }

  if (icon === "globe") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        className="h-4 w-4"
      >
        <circle cx="10" cy="10" r="7.5" />
        <path d="M2.75 10h14.5M10 2.5c2.2 2.2 3.25 4.7 3.25 7.5S12.2 15.3 10 17.5C7.8 15.3 6.75 12.8 6.75 10S7.8 4.7 10 2.5Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className="h-4 w-4"
    >
      <path d="M4 5.5h12M4 10h12M4 14.5h12" />
      <circle cx="7.5" cy="5.5" r="1.5" fill="currentColor" />
      <circle cx="13" cy="10" r="1.5" fill="currentColor" />
      <circle cx="9" cy="14.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ValueStrip() {
  return (
    <section
      id="how-it-works"
      aria-label="Why use Linkbase"
      className="border-b border-hairline bg-surface-page py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {VALUE_ITEMS.map((item) => (
            <div key={item.title} className="space-y-3">
              <div
                className={[
                  "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                  item.badgeClass,
                ].join(" ")}
              >
                <ValueIcon icon={item.icon} />
              </div>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
