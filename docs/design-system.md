# Linkbase Design System

Design system reference for **Linkbase** built with **Next.js (App Router)** and **Tailwind CSS v4**.

Linkbase has two complementary visual faces:
1. **Marketing site** (`/`) — loud, high-contrast color-blocked sections (lime, maroon, grape, cobalt) with bold display typography and pill controls.
2. **Product app & public profile** (`/onboarding`, `/dashboard`, `/user/[handle]`) — quiet, crisp monochrome surfaces with clear hierarchy and subtle elevation.

---

## 1. Colors

Tokens are defined as CSS custom properties and exposed to Tailwind CSS v4 via `@theme inline` in `app/globals.css`.

### Brand Palette (Marketing)

| Token | Hex | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--color-lime` | `#d2e823` | `bg-lime` / `text-lime` | Hero section background, accent pill |
| `--color-forest` | `#254f1a` | `bg-forest` / `text-forest` | Hero display headline, primary CTA on lime |
| `--color-forest-hover` | `#1c3d13` | `hover:bg-forest-hover` | Hover state for forest CTA |
| `--color-cobalt` | `#2665d6` | `bg-cobalt` / `text-cobalt` | Phone preview card frame, onboarding accent panel |
| `--color-maroon` | `#780016` | `bg-maroon` / `text-maroon` | FAQ section background |
| `--color-maroon-card` | `#5f0011` | `bg-maroon-card` | FAQ accordion row surface |
| `--color-orchid` | `#e9c0e9` | `bg-orchid` / `text-orchid` | Secondary highlight on dark marketing sections |
| `--color-grape` | `#502274` | `bg-grape` / `text-grape` | Final CTA section background |
| `--color-grape-hover` | `#3d195a` | `hover:bg-grape-hover` | Hover state on grape surfaces |
| `--color-butter` | `#f8e27a` | `bg-butter` | Value-strip icon badge / highlight |

### Neutrals (App & Shared)

| Token | Hex | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--color-ink` | `#141414` | `text-ink` / `bg-ink` | Primary text, dark pill CTA |
| `--color-ink-2` | `#333332` | `text-ink-2` | Secondary headings, active nav |
| `--color-ink-3` | `#676b5f` | `text-ink-3` | Body copy, helper text, muted labels |
| `--color-ink-4` | `#989b94` | `text-ink-4` | Placeholders, disabled text |
| `--color-surface-page` | `#f3f3f1` | `bg-surface-page` | App & value-strip background |
| `--color-surface-chip` | `#eff0ec` | `bg-surface-chip` | Secondary pill button, chip fill |
| `--color-surface-card` | `#ffffff` | `bg-surface-card` | Cards, navbar pill, inputs, footer |
| `--color-hairline` | `#e0e2d9` | `border-hairline` | Subtle 1px dividers and card borders |

### Semantic Colors

| Token | Hex | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--color-success` | `#16a34a` | `text-success` / `bg-success` | Handle available, active link toggle |
| `--color-warning` | `#d97706` | `text-warning` / `bg-warning` | Caution states |
| `--color-danger` | `#dc2626` | `text-danger` / `bg-danger` | Validation errors, destructive delete |
| `--color-focus` | `#2665d6` | `ring-focus` | Keyboard focus ring |

> **Accessibility note**: Keep text contrast at WCAG AA (4.5:1 for body, 3:1 for large display). Use `text-forest` on `bg-lime`, `text-white` on `bg-maroon` and `bg-grape`, and `text-ink` on `bg-white` / `bg-surface-page`.

---

## 2. Typography

Loaded via `next/font/google` in `app/layout.tsx`:
- **Display**: `Archivo` (700, 800, 900) — `--font-display` (`font-display`)
- **Body**: `Geist` (400, 500, 600, 700) — `--font-sans` (`font-sans`)
- **Mono**: `Geist_Mono` (400, 500) — `--font-mono` (`font-mono`)

### Type Scale

| Role | Size / Line-Height | Weight | Tracking | Tailwind Utility |
| --- | --- | --- | --- | --- |
| Hero Display (`H1`) | `48px–76px` / `0.98` | `800` | `-0.03em` | `font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[0.98] tracking-tight` |
| Section Display (`H2`) | `36px–52px` / `1.05` | `800` | `-0.025em` | `font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight` |
| Page Title (`H3`) | `24px–30px` / `1.2` | `700` | `-0.015em` | `font-display text-2xl sm:text-3xl font-bold tracking-tight` |
| Card / Item Title | `16px–18px` / `1.35` | `600` | `-0.01em` | `text-base sm:text-lg font-semibold` |
| Body | `16px` / `1.55` | `400` | `0` | `text-base leading-relaxed` |
| Small / Helper | `14px` / `1.45` | `400–500` | `0` | `text-sm` |
| Caption / Microcopy | `12px–13px` / `1.4` | `500` | `0` | `text-xs font-medium` |

### Content Voice
- Talk to one creator in second person ("you", never "we" in headlines).
- Sentence case everywhere (headlines, buttons, tabs, nav).
- Buttons describe what happens next in 2–4 words (`Claim your link`, `Sign up free`, `Add link`).
- Avoid emojis in marketing copy; use crisp vector icons.

---

## 3. Spacing

Base unit is `4px` (`0.25rem`).

| Token | Value | Tailwind Class | Usage |
| --- | --- | --- | --- |
| Base step | `4px` | `p-1` / `gap-1` | Tight icon-to-label gap |
| Control padding | `12px 24px` | `px-6 py-3` | Pill buttons and inputs |
| Link card gap | `12px` | `gap-3` | Stack spacing between link cards |
| Card padding | `20px–24px` | `p-5` / `p-6` | Standard card & panel padding |
| Section vertical | `64px–96px` | `py-16 lg:py-24` | Marketing section rhythm |
| Container max width | `1200px` | `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` | Standard page container |

---

## 4. Border Radius

| Token | Value | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `sm` | `8px` | `rounded-lg` | Icon badges, small chips |
| `md` | `12px` | `rounded-xl` | Inputs (when rectangular), dropdown items |
| `lg` | `16px` | `rounded-2xl` | FAQ items, link cards, modals |
| `xl` | `24px` | `rounded-3xl` | Feature cards, footer container |
| `2xl` | `32px` | `rounded-[2rem]` | Phone preview outer frame |
| `pill` | `9999px` | `rounded-full` | Buttons, floating navbar, handle inputs, avatars |

---

## 5. Shadows & Elevation

| Level | CSS Value | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `hairline` | `0 0 0 1px rgba(20,20,20,0.08)` | `border border-hairline` | Default card border |
| `card` | `0 2px 8px rgba(20,20,20,0.06)` | `shadow-sm` | Floating navbar, link items |
| `float` | `0 12px 32px rgba(20,20,20,0.12)` | `shadow-lg` | Floating URL badge, dropdown menus |
| `panel` | `0 24px 60px rgba(20,20,20,0.18)` | `shadow-2xl` | Hero phone mockup frame |

---

## 6. Breakpoints

Standard Tailwind CSS responsive breakpoints (mobile-first):

| Breakpoint | Min Width | Layout Notes |
| --- | --- | --- |
| default | `0px` | Single-column stack, compact pill navbar |
| `sm` | `640px` | Inline handle input + CTA button |
| `md` | `768px` | 3-column value strip, multi-column footer |
| `lg` | `1024px` | 2-column hero with phone preview, dashboard split with live preview |
| `xl` | `1280px` | Generous container breathing room |

---

## 7. Motion

- **Standard transition**: `150ms–200ms ease-out` (`transition-colors duration-200`, `transition-all duration-200`)
- **Button press**: subtle scale `active:scale-[0.98]`
- **Accordion expand/collapse**: smooth height/opacity transition (`200ms ease-out`)
- **Reduced motion**: respect `prefers-reduced-motion: reduce` (TBD for complex animations).
