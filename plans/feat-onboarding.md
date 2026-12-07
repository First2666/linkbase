# Plan: Onboarding — Pick Your Handle

- **Branch**: `feat/onboarding`
- **Goal**: Add the post-signup onboarding screen at `/onboarding` where authenticated users choose a unique handle (3–30 chars, lowercase letters/numbers/hyphens/underscores). Until a user has a handle, every authenticated route redirects to `/onboarding`. Once set, `/onboarding` redirects to `/dashboard` and the handle becomes the user's `/user/[handle]` public address.
- **Referenced Docs**: `docs/database.md`, `docs/auth.md`, `docs/routing.md`, `docs/errors-and-validation.md`, `docs/data-mutations.md`, `docs/ui.md`, `docs/design-system.md`, `docs/testing.md`.

## Files to Create / Modify

1. `lib/validation/handle.ts` — Zod `handleSchema` (3–30 chars, `/^[a-z0-9_-]+$/`, reserved word check) + `lib/validation/handle.test.ts`.
2. `lib/auth/session.ts` — Server helper `getCurrentUserRecord()` reading session + fresh DB record (`id`, `email`, `handle`).
3. `lib/onboarding/actions.ts` — Server Actions `checkHandleAvailabilityAction` and `claimHandleAction`.
4. `lib/auth/actions.ts` — Redirect newly signed-up users directly to `/onboarding`.
5. `components/onboarding/onboarding-workspace.tsx` (`"use client"`) — Split-screen handle picker form + live cobalt phone preview matching Linkbase Welcome design.
6. `app/(dashboard)/onboarding/page.tsx` — Protected onboarding route wrapped in `<Suspense>`, redirecting to `/dashboard` if handle is already set.
7. `app/(dashboard)/dashboard/page.tsx` — Enforce redirect to `/onboarding` when the signed-in user does not yet have a handle.

## QA Scenarios

- Auth boundary: Unauthenticated visitor opening `/onboarding` is redirected to `/sign-in`.
- Onboarding gate: Newly registered user (no handle yet) navigating to `/dashboard` is redirected to `/onboarding`.
- Validation: Entering an invalid handle (`ab`, `Bad Name!`, or reserved `admin`) shows an inline error and does not save.
- Live availability & preview: Typing a valid unused handle (e.g. `first-user1`) shows `✓ linkbase/first-user1 is available` and updates `@first-user1` live in the right phone preview.
- Happy path & lock: Clicking `Continue` saves the handle to the user record in MongoDB and redirects to `/dashboard`; revisiting `/onboarding` redirects back to `/dashboard`.
- Duplicate handle: Another user attempting to claim `first-user1` sees an inline error that the username is already taken.
