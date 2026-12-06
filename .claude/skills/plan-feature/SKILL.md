---
name: plan-feature
description: Auto-trigger whenever the user starts planning, scoping, or designing a new feature before writing any code. Enters Plan Mode, aligns with /docs conventions, includes QA scenarios, and saves the approved plan to ./plans/<current-branch>.md.
---

# Plan Feature

Run this skill at the start of every new feature, **before any code is written**.

## Workflow

1. **Enter Plan Mode**: Do not create or modify application source files while planning.
2. **Read Project Docs**: Check `CLAUDE.md` and read the relevant files in `/docs` (`architecture.md`, `database.md`, `ui.md`, `design-system.md`, and any matching feature area docs such as `auth.md`, `routing.md`, `data-fetching.md`, `data-mutations.md`, `errors-and-validation.md`, `security.md`).
3. **Produce a Short Technical Plan**:
   - State the goal and scope concisely.
   - List the exact files to be created or modified and their responsibilities.
   - Note how the design aligns with `/docs` conventions (Server vs. Client Components, validation, auth, design tokens).
4. **Include a QA Scenarios Section**:
   - End the plan with `## QA Scenarios` containing **3–6 concrete scenarios** covering:
     - Happy path
     - Auth boundary (or public accessibility if no auth)
     - Validation
     - Edge cases / responsive behavior
   - Write **one line per scenario** clearly stating what the user does and what should happen.
5. **Wait for Explicit Approval**:
   - Present the plan to the user and wait for explicit approval. **Write no code until approved.**
6. **Persist the Approved Plan**:
   - Run `git branch --show-current` to get the current branch name (replace `/` with `-`, e.g. `feat/landing-page` -> `feat-landing-page`).
   - Save the approved plan to `./plans/<sanitized-branch-name>.md` before handing off to implementation.
