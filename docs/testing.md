# Testing & QA

Testing strategy and standards for **Linkbase**.

## Unit Tests (Vitest)

- Use **Vitest** for pure functions, utilities, and **Zod validation schemas**.
- Co-locate every unit test right next to the file it tests using the `*.test.ts` naming pattern (for example, `lib/validation/auth.test.ts`, `lib/validation/handle.test.ts`, `lib/validation/link.test.ts`).
- Run unit tests once via `npm run test` (or watch mode via `npm run test:watch`).
- Every unit test must be independent — no shared mutable state and no test-order dependencies.

## End-to-End QA (Playwright MCP)

- End-to-end QA uses **Playwright MCP**, driven by the `run-qa-suite` skill reading QA scenarios from `./plans/<current-branch>.md`.
- **No `/e2e` folder**, **no `playwright.config.ts`**, and **no committed `.spec.ts` files**.
- Server Actions are tested end-to-end through MCP-driven browser QA rather than mocked in unit tests.
- QA must run against a dedicated test database (`MONGODB_URI_TEST` defined in `.env.test`), never the development or production database.
- Reset test database state between scenario runs so every scenario is isolated and repeatable.
