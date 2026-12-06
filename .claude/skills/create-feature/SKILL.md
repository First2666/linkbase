---
name: create-feature
description: Auto-trigger whenever the user asks to build, implement, or code an approved feature or plan (for example "build it" or "implement plan"). Builds code following the approved plan, /docs conventions, and live library docs via Context7 without writing tests, running QA, or committing.
---

# Create Feature

Run this skill **after a feature plan has been approved**.

## Workflow

1. **Load Approved Plan**: Read the active branch plan in `./plans/` (determined via `git branch --show-current`).
2. **Read Conventions**: Read the relevant files in `/docs` referenced by the plan (`architecture.md`, `coding-standards.md`, `design-system.md`, `ui.md`, and relevant domain docs).
3. **Pull Live Library Docs**: Before writing code using Next.js, Mongoose, NextAuth, Zod, Tailwind CSS, or other libraries, pull current API documentation via **Context7 MCP**. If Context7 is unavailable or lacks an entry, state so explicitly and check installed package types/docs.
4. **Implement Code Only**:
   - Build the feature strictly following the approved plan and `/docs` conventions.
   - **Do NOT write unit or E2E tests** (handled later by `write-tests`).
   - **Do NOT run the QA suite** (handled later by `run-qa-suite`).
   - **Do NOT commit or push to Git**.
5. **Hand Back**:
   - When implementation is complete, stop, summarize what was built in **2–3 concise lines**, and hand back to the user so they can explicitly trigger `write-tests` and `run-qa-suite`.
