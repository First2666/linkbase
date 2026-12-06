# Errors & Validation

Input validation and error-handling conventions for **Linkbase**.

## Validation with Zod

- Validate all external input with **Zod** at the Server Action boundary before touching the database.
- Shared Zod schemas live in `/lib/validation/` (e.g. `auth.ts`, `handle.ts`, `link.ts`) so validation logic is reusable and unit-testable.
- Use `safeParse` on incoming data rather than letting raw parse exceptions escape to the UI.

## Expected vs. Unexpected Errors

### Expected Errors (Validation, Auth, Conflicts)
- **Never throw** for expected failures (invalid input, duplicate handle, unauthorized action).
- Return a typed result object that the form can render inline next to fields:
  ```ts
  export type ActionResult<T = void> =
    | { ok: true; data: T }
    | {
        ok: false;
        error: string;
        fieldErrors?: Record<string, string[]>;
      };
  ```

### Unexpected Errors (Database Outage, Runtime Bugs)
- Throw a real `Error` object so the nearest `error.tsx` boundary catches it cleanly.
- Log the error on the server with sufficient context (action name, sanitized userId, error code) to debug.
- **Never expose** raw error messages, database internals, or stack traces to the client.
