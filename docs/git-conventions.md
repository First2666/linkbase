# Git Conventions

Branching, commit, and Pull Request standards for **Linkbase**.

## Conventional Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/) with a short, imperative subject line:

- `feat:` — New user-facing feature (e.g. `feat: add public landing page`)
- `fix:` — Bug fix (e.g. `fix: redirect unauthenticated dashboard requests`)
- `docs:` — Documentation changes only
- `refactor:` — Code restructuring with no behavior change
- `test:` — Adding or updating tests
- `chore:` — Tooling, dependencies, hooks, skills, or config setup

## Branch Naming

Name branches by `<type>/<short-feature-name>`:
- `feat/landing-page`
- `feat/auth`
- `feat/onboarding`
- `feat/dashboard`
- `feat/public-profile`
- `fix/session-redirect`
- `chore/claude-code-setup`

## Pull Request Workflow

- Build every feature or setup change on its own branch — **never commit directly to `main`** once setup is underway.
- Open a Pull Request into `main` with a clean commit history and clear summary.
- Require a **human review step** before merging any PR into `main`.
- Always pull and sync `main` before cutting the next feature branch.
