import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "FAQ", href: "#faq" },
      { label: "Sign up free", href: "/sign-up" },
      { label: "Log in", href: "/sign-in" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#how-it-works" },
      { label: "Creators", href: "#how-it-works" },
      { label: "Blog", href: "#faq" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "#faq" },
      { label: "Privacy", href: "#faq" },
      { label: "Terms", href: "#faq" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-surface-page px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-hairline bg-surface-card p-8 sm:p-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl font-black tracking-tight text-ink"
            >
              Linkbase
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-3">
              One short link for everything you create, curate, and share across
              every platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-sm font-semibold text-ink">
                  {column.heading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-3 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-ink-3 sm:flex-row sm:items-center">
          <p>&copy; 2026 Linkbase. Built with Next.js and Tailwind CSS.</p>
          <p className="font-mono text-ink-4">linkbase/yourname</p>
        </div>
      </div>
    </footer>
  );
}
