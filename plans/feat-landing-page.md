# Plan: Public Landing Page

- **Branch**: `feat/landing-page`
- **Goal**: Build the public, responsive Linkbase marketing landing page at `/` with no authentication required, matching the Linkbase Design System (`docs/design-system.md`) and UI layout (`docs/ui.md`).
- **Referenced Docs**: `docs/design-system.md`, `docs/ui.md`, `docs/architecture.md`, `docs/coding-standards.md`, `docs/routing.md`, `docs/security.md`.

## Files to Create / Modify

1. `app/layout.tsx` — Load `Archivo` (display), `Geist` (sans), and `Geist_Mono` (mono) via `next/font/google`; set Linkbase metadata.
2. `app/globals.css` — Configure Tailwind v4 `@theme inline` tokens from `docs/design-system.md` and smooth scrolling.
3. `next.config.ts` — Add baseline security headers (`X-Frame-Options`, `Referrer-Policy`, `X-Content-Type-Options`).
4. `components/ui/button.tsx` — Reusable pill `Button` and `buttonVariants` helper supporting `primary`, `forest`, `lime`, `secondary`, `outline`, `ghost`, `danger`.
5. `components/ui/avatar.tsx` — Circular monogram `Avatar` primitive (`sm`, `md`, `lg`).
6. `components/landing/site-header.tsx` — Floating pill header with `Linkbase` wordmark, anchor links (`How it works`, `FAQ`), and auth links (`Log in`, `Sign up free`).
7. `components/landing/claim-handle-form.tsx` (`"use client"`) — Interactive `linkbase/yourname` input + `Claim your link` CTA that validates handle format and navigates to `/sign-up?handle=...`.
8. `components/landing/phone-preview-card.tsx` — Cobalt-framed mobile preview card for `@mayaruns` (`Maya Ortiz`) with sample links and floating handle badge.
9. `components/landing/value-strip.tsx` — 3-column `#how-it-works` value strip (`Live in a minute`, `Fits every bio`, `Know what lands`).
10. `components/landing/faq-section.tsx` (`"use client"`) — `#faq` maroon section ("Before you sign up") with 6 accessible collapsible accordion questions.
11. `components/landing/final-cta-section.tsx` — Grape CTA band ("Your link is waiting.") with handle claim form.
12. `components/landing/site-footer.tsx` — Clean white footer card with `Linkbase` brand, links, and copyright.
13. `app/page.tsx` — Server Component assembling all sections cleanly.

## QA Scenarios

- Happy path: Visitor opens `/` and sees the floating header, lime hero with Maya Ortiz phone preview, 3-item value strip, maroon FAQ section, grape final CTA, and footer with zero console errors.
- Public access: Unauthenticated visitor accesses `/` directly without being redirected to `/sign-in`.
- Handle claim flow: Visitor enters `mayaruns` in the hero handle input and clicks `Claim your link`, navigating to `/sign-up?handle=mayaruns`.
- Handle validation: Visitor enters an invalid handle with spaces or special characters (e.g. `my name!`) and sees an inline validation error without navigating away.
- FAQ interaction: Visitor clicks any FAQ question in `#faq` and the answer smoothly expands/collapses with `aria-expanded` updated accordingly.
- Responsive layout: Viewing `/` at mobile (`375px`), tablet (`768px`), and desktop (`1280px`) renders all sections cleanly without horizontal overflow.
