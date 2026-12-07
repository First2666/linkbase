---
name: write-tests
description: Auto-trigger whenever the user asks to write or add unit tests for a feature. Reads docs/testing.md and writes co-located Vitest unit tests (*.test.ts) without running tests, running QA, or committing.
---

# Write Tests

Run this skill when asked to write or add unit tests for a feature.

## Workflow

1. **Read Testing Standards**: Read `docs/testing.md` first to follow file placement (`*.test.ts` co-located next to the source file), scope (pure functions and Zod schemas), and independence rules.
2. **Write Unit Tests Only**:
   - Create or update co-located `*.test.ts` files for the feature's pure helpers and Zod validation schemas.
   - Cover happy paths, boundary lengths, invalid inputs, normalization, and edge cases.
   - Do **not** mock Server Actions or write Playwright `.spec.ts` files.
   - Do **not** run the tests, do **not** run QA, and do **not** commit.
3. **Hand Back**:
   - When tests are written, stop, report what was added in **2–3 concise lines**, and hand back to the user.
