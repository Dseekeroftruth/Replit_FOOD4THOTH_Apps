# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `artifacts/iching-photo` (`@workspace/iching-photo`)

Food4Thoth I Ching Oracle — Expo React Native mobile app. Bundle ID: `app.replit.food4thothiching`

**Features:**
- **Divination tab** (`app/(tabs)/index.tsx`): Coin toss (auto cast all 6 or one at a time) + manual line selection. Displays animated hexagram lines, changing lines, transformed hexagram. Save readings to AsyncStorage.
- **Fractal tab** (`app/(tabs)/fractal.tsx`): WebView interactive canvas with 7 fractal types (Flow Field, Spiral, Tree, Julia Set, Labyrinth, Mandelbrot, Barnsley Fern). Touch to draw → pixel sum → hexagram.
- **Photo tab** (`app/(tabs)/photo.tsx`): ImagePicker → hidden WebView canvas pixel analysis → hexagram from photo color composition.
- **Readings tab** (`app/(tabs)/readings.tsx`): FlatList of saved readings with search, method filter (all/coin/manual/fractal/photo), expand/delete.

**Key files:**
- `context/IChingContext.tsx` — IChingProvider, buildReading, saveReading/delete/clear (AsyncStorage)
- `assets/hexagrams.json` — All 64 hexagrams with descriptions, lines, changingLines
- `assets/hexagram-map.ts` — Maps "closed/open,..." keys (reversed line order) → hexagram number
- `constants/colors.ts` — Gold/parchment/ink dark+light theme
- `components/HexagramDisplay.tsx` — Animated hexagram line renderer (sm/md/lg sizes)
- `components/ReadingCard.tsx` — Expandable card with delete for Readings list
- `components/AnimatedCoins.tsx` — Spinning coin animation overlay

**Typography system (3-font premium upgrade):**
- **Cormorant Garamond** — page titles (38px bold, ls 1.5), hexagram names (34px bold), oracle/classical text (17px italic, lh 30), hero body, trigram names, card names
- **Cinzel** — section labels (9px, ls 2.5 uppercase), tab labels, filter pills, button text (12px SemiBold, ls 2), notification UI labels
- **Inter** — body text (15px, lh 26), search inputs, time picker numerals, meta/date text
- Token file: `constants/typography.ts`
- Font loading: `app/_layout.tsx` loads all three families via three `useInterFonts` calls

**Deps:** react-native-webview, expo-image-picker, @expo-google-fonts/inter, @expo-google-fonts/cormorant-garamond, @expo-google-fonts/cinzel, expo-blur, expo-symbols

- `pnpm --filter @workspace/iching-photo run dev` — start Expo dev server

### `artifacts/oracle-of-changes` (`@workspace/oracle-of-changes`)

Oracle of Changes — Independent app variant of the I Ching oracle for separate App Store / Google Play distribution.

- **Bundle ID (iOS + Android)**: `com.oracleofchanges.iching`
- **EAS Project ID**: Must be initialized separately via `eas init`
- **App Store Connect ID**: Must be created in App Store Connect and set in `eas.json`
- Shares identical codebase and features with `iching-photo` but with distinct store identity, branding, and AsyncStorage keys (`oracle_*` prefix)
- See `artifacts/oracle-of-changes/replit.md` for full EAS build and submit instructions

- `pnpm --filter @workspace/oracle-of-changes run dev` — start Expo dev server

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
