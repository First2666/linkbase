# CLAUDE.md

This file provides guidance to Claude Code (and AI coding agents) when working with code in this repository.

## Project Overview

**Linkbase** is a Link-in-Bio web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, **MongoDB + Mongoose**, **NextAuth v5**, and **Zod**.

## Commands

- `npm run dev` — Start the Next.js development server at `http://localhost:3000`
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Type-check TypeScript without emitting files

## Live Docs (Context7)

Before writing code using **Next.js**, **Mongoose**, **NextAuth**, **Zod**, **Tailwind CSS**, or other third-party libraries, Claude must pull current docs through **Context7** first and not rely on training data for API signatures, config, or version-specific behavior. If Context7 has no entry for a library, say so before proceeding.

## Doc Convention

Whenever a new file is created in `/docs`, add it to the **Project Docs** section below with one line on what it covers and when to read it.

## Project Docs

- `docs/design-system.md` — Brand colors, typography scale, spacing, radii, shadows, breakpoints, and motion tokens; read before styling pages or adding Tailwind tokens.
- `docs/ui.md` — UI primitives, component variants/states, page layout patterns, and accessibility notes; read before building or modifying any UI component or screen.
- `docs/architecture.md` — App Router Server/Client component rules, folder layout, and naming conventions; read before creating new files, folders, or components.
- `docs/database.md` — MongoDB/Mongoose connection caching, strict schemas, indexes, and `userId` scoping; read before creating or modifying models or queries.
- `docs/auth.md` — NextAuth v5 sessions, middleware route protection, and server-side ownership checks; read before touching authentication, sessions, or protected routes.
- `docs/coding-standards.md` — Strict TypeScript, Prettier/ESLint, import order, function declarations, and error rules; read before writing any TypeScript or React code.
- `docs/routing.md` — Public, `(auth)`, and `(dashboard)` route groups plus API route boundaries; read before adding routes, layouts, loading, or error boundaries.
- `docs/errors-and-validation.md` — Zod boundary validation, typed `ActionResult` responses, and unexpected error handling; read before implementing forms or Server Actions.
- `docs/data-fetching.md` — Direct Server Component DB reads, query scoping, and Next.js caching/revalidation; read before reading database data in pages or components.
- `docs/data-mutations.md` — Server Action write pipeline (session, Zod, scoping, persist, revalidate); read before writing any create, update, or delete logic.
- `docs/security.md` — Env secret handling, security headers, rate limiting, and safe rendering of outbound links; read before changing config, env files, or user-generated content rendering.
- `docs/git-conventions.md` — Conventional Commits, branch naming, and PR review workflow; read before creating branches, committing, or opening Pull Requests.
- `docs/testing.md` — Vitest co-located unit test standards (`*.test.ts`) and Playwright MCP QA rules using `.env.test`; read before writing tests or running QA.
