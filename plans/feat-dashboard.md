# Plan: Links Dashboard (CRUD + Live Phone Preview)

- **Branch**: `feat/dashboard`
- **Goal**: Build the authenticated Links Dashboard at `/dashboard` where users can add links via a dialog, inline-edit links on each row, delete links with confirmation, and see all changes reflected immediately in the right-hand live phone preview.
- **Referenced Docs**: `docs/architecture.md`, `docs/database.md`, `docs/auth.md`, `docs/data-fetching.md`, `docs/data-mutations.md`, `docs/errors-and-validation.md`, `docs/security.md`, `docs/ui.md`, `docs/testing.md`.

## Files to Create / Modify

1. `lib/db/models/link.ts` — Mongoose `Link` schema (`userId`, `title`, `url`, `order`, `strict: true`, `timestamps: true`, compound index `{ userId: 1, order: 1 }`).
2. `lib/types/link.ts` — Plain serializable `LinkItemDTO` interface.
3. `lib/validation/link.ts` & `lib/validation/link.test.ts` — Zod `linkSchema` (title 1–100 chars, valid `http://` or `https://` URL) + `formatDisplayUrl` helper and unit tests.
4. `lib/links/actions.ts` — Server Actions `createLink`, `updateLink`, `deleteLink` enforcing session, Zod validation, `userId` scoping, rate limiting on create, and path revalidation.
5. `components/dashboard/dashboard-header.tsx` — Pill header with `Linkbase` brand, clickable `linkbase/[handle]` badge, and `UserMenu`.
6. `components/dashboard/add-link-dialog.tsx` (`"use client"`) — Accessible modal dialog to create a link with inline validation errors.
7. `components/dashboard/dashboard-workspace.tsx` (`"use client"`) — Content editor card (profile banner, Add button, link rows with inline edit & confirm-before-delete) paired with the cobalt live phone preview.
8. `app/(dashboard)/dashboard/page.tsx` — Server Component loading user record + scoped links directly from MongoDB.

## QA Scenarios

- Add link happy path: Signed-in user clicks `Add`, enters title `"YouTube"` and URL `"https://youtube.com"`, submits, and sees the new link appear immediately in both the dashboard list and the live phone preview.
- Add link validation: Submitting an empty title or non-http URL (`javascript:alert(1)` or `not-a-url`) displays inline validation errors inside the dialog without saving.
- Inline edit: Clicking `Edit` on a link row lets the user update title and URL inline with the same validation rules, updating the list and live preview immediately on save.
- Delete confirmation: Clicking `Delete` prompts for confirmation before removing; canceling keeps the link, confirming deletes it from MongoDB and removes it from both list and preview.
- Ownership & auth boundary: Unauthenticated visitor opening `/dashboard` redirects to `/sign-in`; user without a handle redirects to `/onboarding`.
