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

## Doc Convention

Whenever a new file is created in `/docs`, add it to the **Project Docs** section below with one line on what it covers and when to read it.

## Project Docs

- `docs/design-system.md` — Brand colors, typography scale, spacing, radii, shadows, breakpoints, and motion tokens; read before styling pages or adding Tailwind tokens.
- `docs/ui.md` — UI primitives, component variants/states, page layout patterns, and accessibility notes; read before building or modifying any UI component or screen.
