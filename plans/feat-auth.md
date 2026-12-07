# Plan: Credentials Authentication (Sign Up, Sign In, User Menu)

- **Branch**: `feat/auth`
- **Goal**: Implement production-ready credential-based authentication using NextAuth v5 (`next-auth@beta`), MongoDB + Mongoose, `bcryptjs`, and Zod. Visitors can create an account (email, password, confirm password), sign in, sign out, and see their signed-in identity in the site header and dashboard header via a dropdown menu. `/dashboard` is protected and redirects unauthenticated visitors to `/sign-in`. Handle picking is deferred to the separate onboarding feature.
- **Referenced Docs**: `docs/auth.md`, `docs/database.md`, `docs/architecture.md`, `docs/coding-standards.md`, `docs/routing.md`, `docs/errors-and-validation.md`, `docs/data-mutations.md`, `docs/security.md`, `docs/design-system.md`, `docs/ui.md`.

## Files to Create / Modify

1. `lib/validation/auth.ts` — Shared Zod schemas (`signUpSchema`, `signInSchema`) and field-error formatter.
2. `lib/rate-limit.ts` — Lightweight in-memory rate limiter for sign-in and sign-up attempts.
3. `lib/types/next-auth.d.ts` — Strict TypeScript module augmentation for NextAuth `Session`, `User`, and `JWT`.
4. `lib/auth/auth.config.ts` — Proxy-safe NextAuth base config (pages, JWT strategy, session callbacks).
5. `lib/auth/auth.ts` — Full NextAuth v5 configuration with `Credentials` provider backed by MongoDB `User` + `bcryptjs`.
6. `app/api/auth/[...nextauth]/route.ts` — NextAuth GET/POST route handler.
7. `proxy.ts` — Next.js 16 Proxy guarding `/dashboard/*` and `/onboarding/*` (redirect to `/sign-in`) and redirecting signed-in users away from `/sign-in` and `/sign-up` to `/dashboard`.
8. `lib/auth/actions.ts` — Server Actions (`signUpAction`, `signInAction`, `signOutAction`) following `docs/data-mutations.md` and `docs/errors-and-validation.md`.
9. `components/auth/auth-shell.tsx` — Split-screen auth layout (white form panel + lime `PhonePreviewCard` panel).
10. `components/auth/sign-up-form.tsx` (`"use client"`) — Email, Password, Confirm Password form with inline Zod field errors.
11. `components/auth/sign-in-form.tsx` (`"use client"`) — Email and Password login form with inline errors.
12. `components/auth/user-menu.tsx` (`"use client"`) — Logged-in user avatar + email pill button with accessible dropdown menu (`Dashboard`, `Sign out`).
13. `components/landing/header-auth-controls.tsx` — Async Server Component reading `auth()` behind `<Suspense>` in `SiteHeader` (compatible with Next.js 16 `cacheComponents: true`).
14. `components/landing/site-header.tsx` — Wrap `HeaderAuthControls` in `<Suspense>` so `/` remains fast while showing `UserMenu` when logged in.
15. `app/(auth)/sign-up/page.tsx` & `app/(auth)/sign-in/page.tsx` — Auth route pages.
16. `app/(dashboard)/dashboard/page.tsx` & `components/dashboard/dashboard-header.tsx` — Protected dashboard page with top header + `UserMenu` and welcome card.

## QA Scenarios

- Happy path (Sign up): Visitor opens `/sign-up`, submits a new email, valid password (`TestPass123`), and matching confirm password, and is signed in and redirected to `/dashboard` seeing `"Welcome to Linkbase"` and their email in the header dropdown.
- Auth boundary: Unauthenticated visitor navigates directly to `/dashboard` and is redirected to `/sign-in`.
- Sign-out & Header state: Signed-in user visits `/`, sees their avatar + email dropdown in the top header instead of `Log in`/`Sign up free`, clicks `Sign out`, and returns to `/` with `Log in` and `Sign up free` restored.
- Sign-in happy path: Existing user visits `/sign-in`, enters valid credentials, and lands on `/dashboard`.
- Validation errors: Submitting `/sign-up` with a weak password (`short`) or mismatched confirm password renders inline field errors without creating a user or navigating away.
- Duplicate email & invalid credentials: Signing up with an already-registered email returns an inline conflict message; signing in with the wrong password returns `"Invalid email or password."`.
