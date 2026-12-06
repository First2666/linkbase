# Linkbase UI Components & Layout Patterns

Component inventory, variants, states, layout patterns, and accessibility requirements for **Linkbase**. All primitives live in `/components/ui` and feature components live in `/components/[feature]`.

---

## 1. UI Primitives (`/components/ui`)

### Button (`components/ui/button.tsx`)

| Variant | Background | Text | Border | Usage |
| --- | --- | --- | --- | --- |
| `primary` | `bg-ink` (`#141414`) | `text-white` | none | Default primary action (`Sign up free`, `Add`) |
| `forest` | `bg-forest` (`#254f1a`) | `text-white` | none | Hero CTA on lime surface (`Claim your link`) |
| `lime` | `bg-lime` (`#d2e823`) | `text-ink` | none | CTA on dark grape/maroon surfaces |
| `secondary` | `bg-surface-chip` (`#eff0ec`) | `text-ink` | none | Secondary actions (`Log in`, `Cancel`) |
| `outline` | `bg-transparent` | `text-ink` | `border border-hairline` | Subtle actions |
| `ghost` | `bg-transparent` | `text-ink-2` | none | Nav links, icon buttons |
| `danger` | `bg-danger` | `text-white` | none | Confirm delete action |

- **Sizes**: `sm` (`h-9 px-4 text-sm`), `md` (`h-11 px-6 text-sm`), `lg` (`h-13 px-7 text-base`).
- **Shape**: Pill (`rounded-full`) across marketing and primary app actions.
- **States**: Hover darken, `active:scale-[0.98]`, `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`, `disabled:opacity-50 disabled:pointer-events-none`.

### Handle Input (`components/landing/claim-handle-form.tsx` / `components/ui/input.tsx`)

- White pill or rounded-xl input with fixed prefix `linkbase/` (`text-ink-3 font-medium select-none`).
- Placeholder: `yourname`.
- Supports inline validation error below input with `aria-invalid` and `aria-describedby`.
- Sizes: `md` (`h-12`) for forms, `lg` (`h-14`) for hero/CTA handle claim bar.

### Avatar (`components/ui/avatar.tsx`)

- Circular (`rounded-full`) monogram displaying 1–2 uppercase initials (e.g. `MO`, `T`).
- Sizes: `sm` (`32px`), `md` (`48px`), `lg` (`72px`).
- Background defaults to `bg-orchid text-ink` or `bg-cobalt text-white`.

### Accordion (`components/landing/faq-accordion.tsx`)

- Interactive disclosure list for FAQ items.
- Uses semantic `<button>` with `aria-expanded` and `aria-controls` pointing to answer panel (`role="region"`).
- Rotating chevron/plus icon (`transition-transform duration-200`).
- Keyboard operable with `Enter` and `Space`.

### Card & Link Pill

- **Marketing Link Preview Pill**: White rounded-xl card (`bg-white rounded-xl px-4 py-3 shadow-sm`) with centered title and trailing ellipsis icon.
- **Dashboard Link Card** (TBD in dashboard feature): Editable card with title, URL, active switch, inline edit, and delete confirmation.

---

## 2. Page Layout Patterns

### 2.1 Public Landing Page (`/`)
Minimal 5-band vertical layout (no auth required):
1. **Floating Header (`SiteHeader`)**: Centered white pill bar (`rounded-full bg-white shadow-sm`) pinned near top of lime hero. Left: `Linkbase` wordmark + nav links (`How it works`, `FAQ`). Right: `Log in` (`/sign-in`) and `Sign up free` (`/sign-up`). Mobile collapses nav links cleanly while keeping auth buttons accessible.
2. **Hero Section (`bg-lime`)**: 2-column grid on desktop (`lg:grid-cols-12`), stacked on mobile.
   - Left (`lg:col-span-7`): Display headline `"One link for everything you make."`, concise sub-line, inline `ClaimHandleForm` (`linkbase/yourname` + `Claim your link`), and microcopy `"Free to start. Takes about a minute."`.
   - Right (`lg:col-span-5`): Cobalt phone preview mockup (`PhonePreviewCard`) showcasing `@mayaruns` (`Maya Ortiz`, `"Trail runner · coach · bad at rest days"`), 3 sample link pills, and floating badge `linkbase/mayaruns`.
3. **Value Proposition Strip (`#how-it-works`, `bg-surface-page`)**: 3-column responsive grid (`grid-cols-1 md:grid-cols-3`) with crisp icon badges and 3 concrete reasons:
   - `Live in a minute`
   - `Fits every bio`
   - `Know what lands`
4. **FAQ Section (`#faq`, `bg-maroon text-white`)**: Centered container (`max-w-3xl`) with heading `"Before you sign up"` and 6 collapsible accordion items.
5. **Final CTA Section (`bg-grape text-white`)**: Centered callout `"Your link is waiting."` with short sub-line and `ClaimHandleForm` (lime button variant).
6. **Footer (`bg-surface-page`)**: Rounded white card container with `Linkbase` wordmark, 3 link columns (`Product`, `Company`, `Support`), and legal/copyright row.

### 2.2 Auth & Onboarding (`/sign-in`, `/sign-up`, `/onboarding`) — TBD
- Split-screen layout (`lg:grid-cols-2`): form on white left panel, branded color-blocked preview (`bg-lime` or `bg-cobalt`) on right panel.

### 2.3 Dashboard (`/dashboard`) — TBD
- Top app header with `Linkbase` logo, shareable URL pill (`linkbase/[handle]`), and user dropdown menu.
- Split workspace: left link manager (profile summary, Add button, CRUD link list), right sticky phone live preview.

### 2.4 Public Profile (`/user/[handle]`) — TBD
- Centered mobile-first column (`max-w-md mx-auto`) with avatar, `@handle`, bio, stacked clickable link buttons opening in a new tab (`rel="noopener noreferrer"`), and subtle footer CTA.

---

## 3. Accessibility Notes

- **Landmarks**: Every page uses `<header>`, `<main>`, and `<footer>`, plus a single `<h1>`.
- **Keyboard focus**: All interactive controls provide visible `:focus-visible` outlines (`outline-2 outline-offset-2`).
- **Form labels**: Inputs always have associated `<label>` or `aria-label` (visually hidden `sr-only` when prefix/placeholder stands in visually).
- **Icons**: Decorative SVG icons use `aria-hidden="true"`.
- **External links**: Outbound user links use `target="_blank" rel="noopener noreferrer"`.
- **Responsive**: No horizontal overflow at `375px` (mobile), `768px` (tablet), or `1280px+` (desktop).
