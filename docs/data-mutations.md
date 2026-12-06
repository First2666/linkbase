# Data Mutations

Data mutation standards for **Linkbase** using **Next.js Server Actions**.

## Server Actions Only

- All application writes (create, update, delete, onboarding handle claim) go through **Server Actions** (`"use server"`), never `/app/api/*` Route Handlers.
- Name Server Actions **verb-first** (e.g. `createLink`, `updateLink`, `deleteLink`, `claimHandle`).

## Mandatory Mutation Pipeline

Every mutating Server Action MUST follow these steps in order:

1. **Authenticate**: Check the server session first (except public sign-up). Reject immediately if unauthenticated.
2. **Validate**: Parse and validate input with the matching Zod schema in `/lib/validation/`. Return typed `fieldErrors` on failure.
3. **Authorize & Scope**: Scope every database write to the signed-in user's `userId` (`session.user.id`).
4. **Persist**: Perform the Mongoose write operation.
5. **Revalidate**: Call `revalidatePath` and/or `revalidateTag` to refresh affected views (e.g. `/dashboard` and `/user/[handle]`).
6. **Return Typed Result**: Return `{ ok: true, data }` or `{ ok: false, error, fieldErrors }`. Never throw for expected failures.
