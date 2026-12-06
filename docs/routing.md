# Routing

App Router route layout and conventions for **Linkbase**.

## Route Map

| Route | Group | Access | Purpose |
| --- | --- | --- | --- |
| `/` | root | Public | Marketing landing page |
| `/user/[handle]` | root | Public | Public Link-in-Bio profile (404 if handle not found) |
| `/sign-in` | `(auth)` | Public (redirect if signed in) | Email + password sign-in |
| `/sign-up` | `(auth)` | Public (redirect if signed in) | Account registration |
| `/onboarding` | `(dashboard)` | Protected | First-time handle selection |
| `/dashboard` | `(dashboard)` | Protected | Link editor & live phone preview |
| `/api/auth/[...nextauth]` | `api` | Public callback | NextAuth handler |

## Route Groups & File Ownership

- **Public routes**: `/` and `/user/[handle]`.
- **Auth routes**: Grouped under `app/(auth)/` with shared auth layout.
- **Authenticated routes**: Grouped under `app/(dashboard)/` covering dashboard and link management, protected by middleware that redirects unauthenticated users to `/sign-in`.
- Each route owns its own `layout.tsx`, `loading.tsx`, and `error.tsx` where needed.
- **API Route Handlers** in `/app/api/*` are reserved strictly for webhooks and third-party callbacks (such as NextAuth). All application data reads happen in Server Components and all writes go through Server Actions.
