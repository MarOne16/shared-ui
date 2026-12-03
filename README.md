# @portfolio/shared-ui

<!-- Replace <owner> once pushed: -->
<!-- ![CI](https://github.com/<owner>/shared-ui/actions/workflows/ci.yml/badge.svg) -->

An original React + TypeScript component library with a small design-token system. Built from
scratch for portfolio use — no employer code.

CI (`.github/workflows/ci.yml`) runs typecheck + tests + library build on every push and PR.

## What it demonstrates

- A **design-token** source of truth (`tokens.ts`) driving every component
- Accessible, typed, composable components: `Button`, `Input`, `Badge`, `Stack`
- Clean public API via a single barrel export with types
- Library build (ESM + `.d.ts`) ready to publish or consume via workspace

## Components

| Component | Highlights                                                     |
| --------- | -------------------------------------------------------------- |
| `Button`  | `primary` / `secondary` / `ghost`, three sizes, disabled state |
| `Input`   | optional label, `invalid` state wired to `aria-invalid`        |
| `Badge`   | `neutral` / `success` / `danger` / `warning` tones             |
| `Stack`   | layout primitive (direction, token-based gap, align/justify)   |

## Use

```bash
npm install
npm run build
```

```tsx
import { Button, Input, Stack, tokens } from "@portfolio/shared-ui";

<Stack gap="md">
  <Input label="Email" placeholder="you@example.com" />
  <Button variant="primary">Continue</Button>
</Stack>;
```

## Tests

Component tests with **Vitest + Testing Library** (jsdom) cover rendering, interaction
(`onClick`, disabled), label/`aria-invalid` wiring, and token-driven styling.

```bash
npm test
```

## Pre-commit hooks

Husky + lint-staged run ESLint (`--fix`) and Prettier on staged files before each commit.
Running `npm install` sets up the git hook automatically.

## Design philosophy

Everything reads from `tokens`, so a single edit re-themes every component. The token shape is
intentionally boring and framework-agnostic, so it can later be exported to CSS variables or a
Figma sync without rewriting components.
