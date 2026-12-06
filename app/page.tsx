import { ClaimHandleForm } from "@/components/landing/claim-handle-form";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { PhonePreviewCard } from "@/components/landing/phone-preview-card";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { ValueStrip } from "@/components/landing/value-strip";

export default function LandingPage() {
  return (
    <div className="flex min-h-full flex-col">
      <div className="bg-lime">
        <SiteHeader />

        <main>
          <section
            aria-labelledby="hero-heading"
            className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20"
          >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-6 lg:col-span-7">
                <h1
                  id="hero-heading"
                  className="font-display text-5xl font-black leading-[0.98] tracking-tight text-forest sm:text-6xl lg:text-[4.5rem]"
                >
                  One link for
                  <br />
                  everything
                  <br />
                  you make.
                </h1>

                <p className="max-w-lg text-base leading-relaxed text-forest/90 sm:text-lg">
                  Put your videos, shop, socials and latest drop behind one
                  short link — and update it in seconds, from anywhere.
                </p>

                <div className="pt-2">
                  <ClaimHandleForm variant="hero" idPrefix="hero" />
                  <p className="mt-3 text-xs font-medium text-forest/80">
                    Free to start. Takes about a minute.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <PhonePreviewCard />
              </div>
            </div>
          </section>

          <ValueStrip />
          <FaqSection />
          <FinalCtaSection />
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
