# cp-test-next

A small recipe site built with Next.js (App Router) and TypeScript. It is a public test app exported as static files and deployed to GitHub Pages at https://alexgvozden.github.io/cp-test-next/.

The Next.js app lives in [`site/`](site/) and is managed with pnpm.

## Pages

- **Home** (`/cp-test-next/`) — featured recipes and an introduction.
- **Recipes** (`/cp-test-next/recipes/<slug>/`) — ingredients, steps and a cooking mode button.
- **Seasonal** (`/cp-test-next/seasonal/`) — seasonal produce list loaded from `site/public/data/produce.json`.
- **One-pot collection** (`/cp-test-next/collections/one-pot/`) — a short collection of one-pot dinners.

## Commands

Run these inside `site/`:

```sh
pnpm install
pnpm dev         # start the dev server at http://localhost:3000/cp-test-next/
pnpm build       # build the static export to site/out/
pnpm start       # serve site/out/ under /cp-test-next/ at http://localhost:3000/cp-test-next/
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit
```

Corepack provides pnpm: run `corepack enable pnpm` once if `pnpm` is not on your PATH.

## Build settings

The static export uses `output: "export"`, base path `/cp-test-next` and trailing slashes. When `NEXT_PUBLIC_CP_KEY` is set at build time, the root layout includes the Continuous Product script; with no key the script line is left out.

## Visits

`site/visit.mjs` opens the site in Playwright with a fresh browser context per visit:

```sh
node site/visit.mjs --do error|request|slow|all --times 20 --url <address> [--phone] [--ok]
```

`--ok` makes normal visits that use the same buttons and pages without hitting the three problem cases.

## Deployment

Every push to `main` (or a manual run) builds the static export with the repository variable `CP_KEY` and deploys `site/out/` with GitHub Pages.
