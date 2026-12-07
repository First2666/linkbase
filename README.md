# Linkbase

A full-stack **Link-in-Bio** web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **MongoDB + Mongoose**, **NextAuth v5**, **Zod**, **Vitest**, and **Playwright MCP**.

- **Repository**: https://github.com/First2666/linkbase

## Features

- **Public Landing Page (`/`)**: Responsive marketing site with floating navbar, handle claim input, creator phone preview, value strip, interactive FAQ accordion, and CTA footer.
- **Authentication (`/sign-up`, `/sign-in`)**: Credential-based registration and login powered by NextAuth v5 + `bcryptjs` + MongoDB, rate limiting, and Next.js 16 `proxy.ts` route protection.
- **Onboarding (`/onboarding`)**: Post-signup handle picker with live availability checks, live phone preview, and redirect enforcement until a username is claimed.
- **Links Dashboard (`/dashboard`)**: Full CRUD link manager (Add via modal dialog, inline Edit, confirm-before-Delete) paired with a live sticky phone preview.
- **Public Profile (`/user/[handle]`)**: Public shareable page rendering ordered links (`target="_blank" rel="noopener noreferrer"`), copy-link button, and HTTP `404` for unknown handles.

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, Turbopack, Cache Components) & React 19
- **Language & Styling**: TypeScript (strict mode) & Tailwind CSS v4
- **Database**: MongoDB & Mongoose
- **Auth & Validation**: NextAuth v5 (`next-auth@beta`), `bcryptjs`, Zod
- **Testing & QA**: Vitest (unit tests) & Playwright MCP

## Getting Started

```bash
git clone https://github.com/First2666/linkbase.git
cd linkbase
npm install
```

Copy `.env.example` to `.env.local` and configure your local values:

```env
MONGODB_URI=mongodb://localhost:27017/linkbase
AUTH_SECRET=your_generated_secret_here
```

Generate a secret with `npx auth secret`, then run the development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run test` — Run Vitest unit tests
- `npx tsc --noEmit` — Type-check TypeScript
