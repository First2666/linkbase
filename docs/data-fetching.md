# Data Fetching

Server-first data reading and caching conventions for **Linkbase**.

## Direct Database Reads in Server Components

- Perform data reads directly in **Server Components** by querying Mongoose models via `/lib/db`.
- Do **not** `fetch()` internal `/app/api/*` routes from Server Components.
- Client Components must never query the database directly; they receive serialized data as props from a parent Server Component.

## Query Scoping

- **Private data** (e.g. dashboard links, account settings): always scope queries to `userId: session.user.id`.
- **Public profile data** (`/user/[handle]`): scope queries strictly by normalized `handle` and select only public fields (never expose `email` or `passwordHash`).

## Caching & Revalidation

- Use the recommended **Next.js 16 caching APIs** supported by the installed version (e.g. `"use cache"`, `cacheTag`, `revalidateTag`, `revalidatePath`) where appropriate for public profile reads.
- **Keep private user data uncached by default** so authenticated users always see up-to-date state immediately.
- Invalidate relevant cache tags or paths immediately after mutations.
