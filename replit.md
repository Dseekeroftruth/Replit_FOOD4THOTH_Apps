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

```
artifacts/
  neon-serpent-spiral/   — Main game artifact (React + Vite), previewPath "/"
  neon-serpent-mobile/   — Native mobile app (Expo), previewPath "/neon-serpent-mobile"
  api-server/            — Express API server
  mockup-sandbox/        — Component preview server
packages/
  shared/                — Shared TypeScript types/utils
```

## The Neon Serpent Spiral — Game Architecture

A massive point-and-click psychedelic browser adventure game dedicated to DeJahn of Food4Thoth.

### Game State
- **State management**: Zustand with localStorage persistence (`neon-serpent-save`)
- **Phase system**: `title` → `exploration` → `ending`
- **Stats**: karma, chaosLevel, weirdness (all affect ending evaluation)
- **Flags**: `Record<string, any>` (stores booleans, numbers, strings)

### Key Files
```
src/game/
  gameState.ts       — Zustand store + ending evaluator
  types.ts           — TypeScript interfaces (Item, Zone, Character, GameState)
  zones.ts           — 10 explorable zones with hotspots and puzzle logic
  characters.ts      — 10 NPCs with full branching dialogue trees (8-20 nodes each)
  inventory.ts       — 35+ items with icons, colors, and descriptions

src/pages/
  TitleScreen.tsx    — Animated title screen with neon serpent logo
  GameScreen.tsx     — Main exploration screen orchestrator
  EndingScreen.tsx   — 6 fully written endings with click-through text

src/components/game/
  ZoneBackground.tsx — Zone-specific visual elements + psychedelic effects
  HotspotLayer.tsx   — Interactive hotspots + NPC sprites with hover tooltips
  DialogueBox.tsx    — Full NPC dialogue panel with character portraits
  InventoryPanel.tsx — Slide-out inventory with item icons + descriptions
  NavigationPanel.tsx — Zone navigation with visited-zone indicators
  StatusBar.tsx      — Karma/Chaos/Weird stats bar
  NarratorBox.tsx    — Floating narrator message overlay

src/effects/
  CheckerboardEffect.tsx — Canvas-based animated checkerboard
  NeonMarble.tsx         — Canvas-based neon marble swirl
  ScanlineOverlay.tsx    — CRT scanline effect

src/minigames/
  PixelTarot.tsx         — 10-card tarot draw with inventory integration
  VendingMachineGamble.tsx
  FrequencyDial.tsx
  RhythmRitual.tsx
  AlienMarimba.tsx

src/audio/
  audioEngine.ts     — Web Audio API synthesizer (drone, bloop, glitch, notes)
```

### 10 Zones
1. cosmic-bus-stop → Starting zone with ZEPHYR
2. neon-desert → Monolith puzzles with LOCO
3. dream-mall → Checkerboard mall with VYREX + MOXIE
4. space-tv → Pirate TV station with GLITCH
5. ritual-arcade → Arcade with CRUNCH + minigames
6. solarpunk-garden → Floating garden with BLOOM
7. motel-corridor → Motel of Broken Realities with ZAX
8. memory-swamp → Phosphorescent swamp + memory fragments
9. digital-temple → Sacred geometry temple with ORACLE-9
10. cosmic-diner → Final zone with MADAME NEON

### 6 Endings
- `transcendent` — Collect all 5 memory fragments
- `weird-goes-pro` — Secret: 5+ sigils + THE WEIRD tarot card
- `cosmic-creator` — Plant seed + Oracle Key (from frequency altar)
- `cosmic-comedy` — Max karma / befriend all NPCs
- `anarchic` — High chaos + high weirdness
- `bittersweet` — Default honest-explorer ending

### 10 NPCs
ZEPHYR (crow), LOCO (coyote), GLITCH (TV), VYREX (mall manager),
MOXIE (bureaucrat), CRUNCH (vending machine), BLOOM (gardener),
ZAX (swamp hermit), ORACLE-9 (digital entity), MADAME NEON (diner owner)

## Neon Serpent Mobile (Expo)

Native mobile game app targeting iOS/Android. Located at `artifacts/neon-serpent-mobile/`.

### Mobile Stack
- **Framework**: Expo SDK 54 + Expo Router v6
- **State**: Zustand with AsyncStorage persistence
- **Fonts**: @expo-google-fonts/space-mono (SpaceMono_400Regular)
- **Graphics**: LinearGradient + Animated (React Native Animated)
- **Port**: 25043

### Mobile Game Files
```
app/
  _layout.tsx      — Root layout, font loading, navigation stack
  index.tsx        — Animated title screen
  game.tsx         — Main exploration screen (zones, hotspots, dialogue, narrator)
  ending.tsx       — 6 animated ending screens
game/
  types.ts         — TypeScript interfaces
  zones.ts         — 10 zones with hotspots (emoji icons, percentage positioning)
  characters.ts    — 10 NPCs with branching dialogue
  inventory.ts     — 14 collectible items
  gameState.ts     — Zustand store with AsyncStorage persistence
components/game/
  ZoneBackground.tsx  — LinearGradient + floating dots + scene art per zone
  HotspotGrid.tsx     — Visible floating icon hotspots + NPC sprites with TALK prompt
  DialogueBox.tsx     — Slide-up dialogue panel with choice buttons
  NarratorBox.tsx     — Slide-up narrator message overlay
  NavigationPanel.tsx — Modal travel panel with visited-zone indicators
  InventoryPanel.tsx  — Modal inventory with memory fragment progress bar
  StatusBar.tsx       — Zone name + karma/chaos/weirdness stats
  MinigameModal.tsx   — All 4 mini-games: RhythmRitual, FrequencyDial, AlienMarimba, VendingMachine
```

### Audio
Web Audio API only (web version) — zero audio files. All sounds synthesized:
- Per-zone drone (sawtooth + LFO filter)
- UI bloops (square wave)
- Glitch noise (bandpass filtered noise)
- Musical notes for minigames
