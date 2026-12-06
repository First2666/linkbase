# Database

Database standards for **Linkbase** using **MongoDB** with **Mongoose**.

## Connection Management

- Connection helper lives in `/lib/db` (e.g. `lib/db/connect.ts`).
- Maintain a **single cached connection** (stored on `globalThis`) reused across Server Components and Server Actions in both development (HMR-safe) and production.
- Mongoose manages connection pooling, schema enforcement, and model-level validation.
- Connection string is read from `process.env.MONGODB_URI` (or `MONGODB_URI_TEST` during QA tests) — never hardcoded.

## Models & Schemas

- All Mongoose models live in `/lib/db/models/` (e.g. `user.ts`, `link.ts`).
- Register models safely to prevent `OverwriteModelError` during Next.js hot reload (`mongoose.models.User || mongoose.model("User", userSchema)`).
- Every schema MUST enable:
  - `strict: true` — reject unknown fields silently from being persisted.
  - `timestamps: true` — automatically manage `createdAt` and `updatedAt`.
- Required indexes:
  - `User.handle` — optional at signup (claimed in onboarding), indexed with a partial unique filter (`partialFilterExpression: { handle: { $type: "string" } }`) for fast `/user/[handle]` lookups without colliding on unset handles.
  - `User.email` — unique index for authentication.
  - `Link.userId` — index (and compound index `{ userId: 1, order: 1 }`) for fast per-user link queries.

## Ownership & Data Isolation

- Every private read and write query MUST be explicitly scoped to the signed-in user's `userId` (`{ _id: linkId, userId: session.user.id }`).
- A user can never read, update, or delete another user's private records.
- Convert Mongoose documents to plain serializable objects (`.lean()`, stringified `_id` and ISO dates) before passing to Client Components.
