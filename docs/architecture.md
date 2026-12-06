# Architecture

Architectural standards and folder structure for **Linkbase**.

## Core Principles

- **Next.js App Router** with **React Server Components (RSC)** as the default.
- Use **Client Components** (`"use client"`) only at the leaves where browser interactivity, local state, or event handlers are required (forms, dialogs, accordions, dropdowns).
- Keep business logic, validation, database access, and auth helpers outside route components.

## Folder Structure

```text
linkbase/
├── app/
│   ├── (auth)/             # Sign-in and sign-up routes
│   ├── (dashboard)/        # Protected authenticated routes (dashboard, onboarding)
│   ├── user/[handle]/      # Public profile route
│   ├── api/                # Webhooks and third-party callbacks (e.g. NextAuth) only
│   ├── layout.tsx          # Root layout & fonts
│   ├── globals.css         # Tailwind v4 theme tokens & base styles
│   └── page.tsx            # Public landing page
├── components/
│   ├── ui/                 # Reusable design-system primitives (Button, Input, Avatar)
│   └── [feature]/          # Feature-scoped components (landing, auth, dashboard, profile)
├── lib/
│   ├── db/                 # MongoDB connection helper & Mongoose models (/lib/db/models)
│   ├── auth/               # NextAuth configuration & session helpers
│   ├── validation/         # Shared Zod schemas
│   └── types/              # Shared TypeScript interfaces & result types
├── docs/                   # Project standards & technical docs
├── plans/                  # Approved per-branch feature plans
└── .claude/                # Claude Code hooks & skills
```

## Naming Conventions

| Entity | Convention | Examples |
| --- | --- | --- |
| Files & folders | `kebab-case` | `site-header.tsx`, `claim-handle-form.tsx`, `rate-limit.ts` |
| React components | `PascalCase` | `SiteHeader`, `ClaimHandleForm`, `LinkCard` |
| Server Actions | `verb-first` (`camelCase`) | `createLink`, `updateLink`, `deleteLink`, `claimHandle` |
| Types & interfaces | `PascalCase` | `ActionResult`, `LinkItem`, `UserProfile` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_TITLE_LENGTH`, `HANDLE_REGEX` |
