import { ClaimHandleForm } from "@/components/landing/claim-handle-form";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-grape py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="final-cta-heading"
          className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          Your link is waiting.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Claim your username now, add your best links, and publish your page in
          under a minute.
        </p>

        <div className="mt-8">
          <ClaimHandleForm variant="cta" idPrefix="cta" />
        </div>
      </div>
    </section>
  );
}
