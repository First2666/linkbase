# Coding Standards

TypeScript, React, formatting, and linting standards for **Linkbase**.

## TypeScript

- TypeScript **`strict: true`** is always enabled in `tsconfig.json`.
- **No `any`** — use `unknown` and narrow types, or define explicit interfaces/Zod-inferred types.
- **No `@ts-ignore` / `@ts-expect-error`** without an inline comment explaining why it is unavoidable.

## Formatting & Linting

- Code is formatted with **Prettier** and linted with **ESLint** using the Next.js config (`eslint-config-next`).
- Run `npm run lint` and `npx tsc --noEmit` before committing or opening a PR.

## Import Order

Group and order imports consistently:
1. External packages (`react`, `next/...`, `zod`, `mongoose`)
2. Internal path aliases (`@/lib/...`, `@/components/...`)
3. Relative imports (`./...`, `../...`)

## React Components

- Write components as **named function declarations** with explicitly typed props:
  ```tsx
  interface LinkCardProps {
    title: string;
    url: string;
  }

  export function LinkCard({ title, url }: LinkCardProps) {
    // ...
  }
  ```
- **No default exports** except where required by Next.js conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `next.config.ts`).

## Async & Error Handling

- Always use **`async` / `await`**; never use `.then()` / `.catch()` promise chains.
- Throw real `Error` objects (or subclasses), never raw strings or plain objects.
