# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the FOOD4THOTH Sacred Geometry Tarot mobile app (Expo/React Native) and a shared Express API server.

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
- **Mobile**: Expo SDK 54 + Expo Router

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   ├── food4thoth-tarot/   # Expo mobile app - Sacred Geometry Tarot
│   └── mockup-sandbox/     # Design mockup sandbox
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
└── scripts/                # Utility scripts
```

## FOOD4THOTH Sacred Geometry Tarot App

### Overview
A mystical, dark-themed iOS/Android mobile app featuring all 78 tarot cards with sacred geometry visual design. Built with Expo Router and React Native.

### Key Features
- All 78 tarot cards (22 Major Arcana + 56 Minor Arcana) with full descriptions
- Sacred geometry card visuals (Flower of Life, Star of David, Metatron's Cube patterns)
- Daily card draw with animation and reversed card support
- Card detail screen with upright/reversed meanings
- Favorites system (persisted with AsyncStorage)
- Search and filter by suit (Major, Wands, Cups, Swords, Pentacles)
- Three-tab navigation: The Deck / Daily Draw / Saved

### Theme
- Dark midnight (#0A0814) background
- Gold (#D4AF37) accents with sacred geometry patterns
- Cinzel font for headings (Roman/mystical feel)
- Inter font for body text
- Each suit has its own accent color

### App Structure (artifacts/food4thoth-tarot/)
- `app/_layout.tsx` - Root layout, font loading, providers
- `app/(tabs)/_layout.tsx` - Tab navigation (NativeTabs with liquid glass on iOS 26+)
- `app/(tabs)/index.tsx` - Full deck browser with search/filter
- `app/(tabs)/draw.tsx` - Daily card draw with flip animation
- `app/(tabs)/favorites.tsx` - Saved/favorited cards
- `app/card/[id].tsx` - Card detail modal
- `constants/tarotData.ts` - All 78 card data (names, descriptions, keywords, etc.)
- `constants/colors.ts` - Dark mystical color theme
- `components/CardPlaceholder.tsx` - SVG card visual with sacred geometry
- `components/SacredGeometry.tsx` - Animated rotating sacred geometry component
- `context/TarotContext.tsx` - App state (favorites, daily draw, viewed cards)

### Uploading Custom Card Images
When user uploads their zip file with 78 card images and 78 .txt description files:
- Card images should be named matching `imageFile` property in tarotData.ts
- Text files should be named matching `textFile` property in tarotData.ts
- Images go in `assets/images/cards/` directory
- Text content replaces the `description`, `upright`, and `reversed` fields in tarotData.ts

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Packages

### `artifacts/api-server` (`@workspace/api-server`)
Express 5 API server. Routes live in `src/routes/`.

### `lib/db` (`@workspace/db`)
Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)
OpenAPI 3.1 spec and Orval config. Run codegen: `pnpm --filter @workspace/api-spec run codegen`
