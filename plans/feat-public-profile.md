# Plan: Public Profile (`/user/[handle]`)

- **Branch**: `feat/public-profile`
- **Goal**: Build the public profile route at `/user/[handle]` with no authentication required. Render the creator's `@handle` and their links in saved order, with every outbound link opening in a new tab (`target="_blank" rel="noopener noreferrer"`). Return a clean 404 if the handle does not exist.
- **Referenced Docs**: `docs/routing.md`, `docs/data-fetching.md`, `docs/database.md`, `docs/security.md`, `docs/ui.md`, `docs/design-system.md`.

## Files to Create / Modify

1. `components/profile/copy-profile-link-button.tsx` (`"use client"`) — Share/copy current profile URL button with brief `"Copied"` confirmation.
2. `components/profile/public-profile-card.tsx` — Mobile-first centered public profile card showing `Linkbase` badge, share button, cobalt avatar, `@handle`, ordered outbound links, and `"Join [handle] on Linkbase"` CTA.
3. `app/user/[handle]/not-found.tsx` — Branded 404 page for unknown handles.
4. `app/user/[handle]/page.tsx` — Server Component (wrapped in `<Suspense>` for Next.js 16 `cacheComponents`) querying public user handle + ordered links directly from MongoDB and calling `notFound()` when missing.

## QA Scenarios

- Public access (no auth): Logged-out visitor opens `/user/[handle]` for an existing user and sees `@[handle]` and all saved links in order without being redirected to `/sign-in`.
- Outbound link attributes: Every rendered link button has `target="_blank"` and `rel="noopener noreferrer"` pointing to the saved `http`/`https` URL.
- Non-existent handle (404): Visiting `/user/does-not-exist-999` renders the 404 page with HTTP 404 status.
- Case-insensitive lookup: Visiting `/user/FIRST-USER1` resolves the same profile as `/user/first-user1`.
- Data privacy: Public profile renders only public handle and links — never exposes user email or password hash.
