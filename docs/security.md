# Security

Security standards and defensive controls for **Linkbase**.

## Secrets & Environment Variables

- All secrets (`MONGODB_URI`, `AUTH_SECRET`, OAuth keys, etc.) live strictly in environment variables — never hardcoded in source files or committed to Git.
- `.env` and `.env.local` are gitignored and protected by the `.claude/hooks/protect-env.mjs` PreToolUse hook.
- `.env.example` is checked into the repository with placeholder values only as a setup template.

## HTTP Security Headers

Configure security headers in `next.config.ts` for all routes:
- `Content-Security-Policy` (CSP)
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Content-Type-Options: nosniff`

## Abuse Prevention & Rate Limiting

- Rate limit sensitive operations — especially sign-in attempts, sign-up requests, and link creation — via `/lib/rate-limit.ts` to prevent brute-force and spam abuse.

## User-Generated Content & Outbound Links

- Validate link URLs strictly to allow only `http://` and `https://` protocols (block `javascript:`, `data:`, etc.).
- Rely on React's default escaping when rendering user-generated titles, bios, and URLs (never use `dangerouslySetInnerHTML`).
- Every outbound link rendered on `/user/[handle]` or previews MUST include `target="_blank" rel="noopener noreferrer"`.
