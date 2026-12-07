---
name: run-qa-suite
description: Auto-trigger whenever the user asks to run QA, run the qa suite, or test the app end-to-end. Reads QA scenarios from ./plans/<current-branch>.md and drives the local app with Playwright MCP against MONGODB_URI_TEST.
---

# Run QA Suite

Run this skill to execute local end-to-end QA via Playwright MCP.

## Workflow

1. **Load QA Scenarios**:
   - Run `git branch --show-current` to determine the current branch name (replace `/` with `-`, e.g. `feat/auth` -> `feat-auth`).
   - Read `./plans/<sanitized-branch-name>.md` and load every scenario under `## QA Scenarios`.
2. **Ensure Test Database Isolation**:
   - Verify the app runs against `MONGODB_URI_TEST` from `.env.test` — **never** the dev or prod database.
   - Reset the test database state cleanly between scenario runs.
3. **Drive App via Playwright MCP**:
   - Navigate to `http://localhost:3000` and execute all scenarios covering happy paths, auth boundaries, validation, and edge cases.
   - Do not create `/e2e`, `playwright.config.ts`, or committed `.spec.ts` files.
4. **Fix-and-Retry Loop**:
   - If a scenario fails, diagnose the root cause, fix the application code, and re-run.
   - Cap retries at **3 attempts** for the same failure; if still blocked, stop and report the blocking error clearly.
5. **Report & Stop**:
   - When all scenarios pass (all green), report a concise summary of what was tested and stop.
