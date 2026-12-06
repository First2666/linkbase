"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "is-free",
    question: "Is Linkbase free?",
    answer:
      "Yes. You can claim your handle, add unlimited links, and share your public page for free with no credit card required.",
  },
  {
    id: "need-website",
    question: "Do I need a website to use Linkbase?",
    answer:
      "No. Linkbase gives you a clean, mobile-ready public page at linkbase/yourname so you can share your videos, store, socials, and newsletter right away.",
  },
  {
    id: "where-to-use",
    question: "Where can I use my link?",
    answer:
      "Paste your Linkbase URL anywhere you share a bio — Instagram, TikTok, YouTube, X, LinkedIn, newsletters, email signatures, and printed QR codes.",
  },
  {
    id: "change-username",
    question: "Can I change my username later?",
    answer:
      "Yes. You pick your handle right after signing up, and you can update it from your dashboard whenever you rebrand (as long as the new handle is available).",
  },
  {
    id: "how-many-links",
    question: "How many links can I add?",
    answer:
      "Add as many links as you need — videos, courses, products, playlists, or contact pages. You can edit or remove them anytime and see changes live.",
  },
  {
    id: "click-analytics",
    question: "Can I see what people click on?",
    answer:
      "You can organize your most important links at the top of your page and update them in seconds whenever you launch something new.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-maroon py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          Before you sign up
        </h2>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl bg-maroon-card transition-colors"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lime sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={[
                        "h-5 w-5 shrink-0 text-orchid transition-transform duration-200",
                        isOpen ? "rotate-180" : "",
                      ].join(" ")}
                    >
                      <path d="m5 7.5 5 5 5-5" />
                    </svg>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-sm leading-relaxed text-white/85 sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
