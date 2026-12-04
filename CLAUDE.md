# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Linkbase** is a Next.js 16 (App Router) web application built with React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — Start the Next.js development server at `http://localhost:3000`
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`)

## Tech Stack & Configuration

- **Framework:** Next.js `16.5.0` (App Router) with React `19.3.1`
- **Language:** TypeScript (`strict: true`, path alias `@/*` mapped to `./*` in `tsconfig.json`)
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` configured in `next.config.ts` and imported in `app/globals.css` (`@import "tailwindcss";`)
- **Next.js Config (`next.config.ts`):**
  - `cacheComponents: true`
  - `partialPrefetching: true`
  - `experimental.agentFeedback: true`
  - Turbopack CSS rule using `@tailwindcss/turbopack`
- **Linting:** ESLint 10 flat config in `eslint.config.mjs`

## Project Structure

- `app/layout.tsx` — Root layout loading `Geist` and `Geist_Mono` Google Fonts and importing `app/globals.css`
- `app/page.tsx` — Home page entry point
- `app/globals.css` — Global styles and Tailwind CSS v4 `@theme inline` tokens
- `public/` — Static assets
- `AGENTS.md` — Auto-generated Next.js 16 agent rules (keep committed)

## Next.js 16 Notes

This project uses Next.js 16.5.0, which introduces breaking changes from earlier versions (including `cacheComponents`, `LayoutProps<"/">`, and updated routing/caching APIs). Refer to `node_modules/next/dist/docs/` before writing Next.js-specific code.
