# Authentication & Authorization

Authentication and access control guidelines for **Linkbase** using **NextAuth v5 (Auth.js)**.

## Provider & Sessions

- NextAuth handles sign-in, sign-out, session management, and password hashing (`bcryptjs`) following industry best practices.
- Configuration and session helpers live in `/lib/auth/`.
- Route handler lives at `app/api/auth/[...nextauth]/route.ts`.
- Auth secrets (`AUTH_SECRET`) are stored exclusively in environment variables.

## Route Protection

- **Protected routes**: All routes under `/app/(dashboard)/*` (such as `/dashboard` and `/onboarding`) are protected by default and require a valid authenticated session.
- **Enforcement**: Middleware (`middleware.ts` / Next.js 16 `proxy.ts`) enforces route protection and redirects unauthenticated visitors to `/sign-in`.
- **Public routes**: `/` (landing page), `/sign-in`, `/sign-up`, and `/user/[handle]` (public profile) remain open to everyone.

## Server-Side Identity & Ownership

- Never trust a `userId` sent from the client.
- Every Server Action and private Server Component query MUST retrieve the session on the server first.
- If no valid session exists, reject immediately (redirect or return unauthorized result).
- Enforce ownership at the database query level by filtering every private read/write with `userId: session.user.id`.
