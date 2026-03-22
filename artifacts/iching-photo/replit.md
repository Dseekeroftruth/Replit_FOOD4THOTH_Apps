# Food4Thoth I Ching Oracle

Expo React Native app for iOS and Android. Bundle ID: `com.food4thoth.iching` · App Store ID: `6760737376`

## Architecture

- **Expo Router** with file-based routing (`app/(tabs)/`)
- **IChingContext** — global state for readings, animation mode, sound enabled
- **AsyncStorage** for all local persistence
- **WebView** for 3D coin animation (`Animated3DCoins`), yarrow sprite animation (`AnimatedSprite`), and audio synthesis (`SoundEngine`)

## Tabs (6)

| Tab | File | Description |
|-----|------|-------------|
| Divination | `app/(tabs)/index.tsx` | Coin toss, manual input, hexagram display |
| Fractal | `app/(tabs)/fractal.tsx` | Generative fractal art oracle |
| Photo | `app/(tabs)/photo.tsx` | Photo analysis oracle |
| Library | `app/(tabs)/library.tsx` | Searchable 64-hexagram reference |
| Readings | `app/(tabs)/readings.tsx` | Saved readings journal with stats + date groups |
| Guide | `app/(tabs)/guide.tsx` | How-to guide, settings (sound, notifications), about |

## Key Components

- `OracleAnimation` — wrapper that picks yarrow/coin3d/none based on `animationMode`
- `Animated3DCoins` — 3D coin WebView animation
- `AnimatedSprite` — Yarrow stalk sprite animation
- `SoundEngine` — Web Audio API sound synthesis via hidden WebView
- `SoundEngineView` — hidden WebView component mounted in root layout
- `HexagramDisplay` — Renders hexagram lines visually
- `ReadingCard` — Expandable saved reading with note editing, share, export
- `ReadingExportModal` — Styled card capture → save to Photos or Share sheet
- `Onboarding` — 4-slide first-launch walkthrough (stored flag: `iching_onboarded_v1`)
- `ErrorBoundary` — Global error boundary

## Elite Edition — Premium Features (v2.0)

**Oracle of Changes: Ornate Premium Elite Edition · $14.99**

| Feature | Component | Notes |
|---------|-----------|-------|
| Three Classical Translations | `TranslationContext`, `TranslationSelector`, `TranslatedHexagramText` | Wilhelm / Legge 1899 / Contemporary; pill selector per reading |
| Nuclear Hexagram Panel | `NuclearHexagramPanel` | Auto-computes nuclear, inverse, complement hexagrams with tap-to-read modal |
| Moon Phase & Season Tagging | `CelestialBadge`, `utils/celestial.ts` | Computed on-device; embedded in reading, card export, PDF |
| Life Pattern Insights | `PatternInsights` | Recurring hexagrams, trigrams, elemental tendencies from reading history |
| Cinematic Reading Card Export | `ReadingExportModal` | Moon phase + season embedded; Save to Photos or Share |
| PDF Journal Export | `PDFExportButton` | Full journal as styled PDF via expo-print + expo-sharing |
| Oracle Typography Mode | `TypographyContext`, `TypographyToggleButton` | Cormorant Garamond + Cinzel vs Inter Classic |
| Tablet-Optimised Layouts | `index.tsx`, `photo.tsx`, `fractal.tsx` | Two-column iPad layout |

Translation data files: `assets/legge-texts.json` (Legge 1899), `assets/contemporary-texts.json` (modern rendering).

Relation utilities: `utils/hexagramRelations.ts` (nuclear / inverse / complement computation), `utils/celestial.ts` (moon phase math, season, lunar day).

Native iOS Roadmap (planned, free update to Elite owners): Home Screen Widget · Apple Watch · Siri Shortcuts · Live Activities.

## Data

- `assets/hexagrams.json` — 64 hexagrams with name, description, lines, changingLines
- `assets/hexagram-texts.json` — Judgement + Image texts keyed by hexagram number (Wilhelm)
- `assets/legge-texts.json` — Legge 1899 translations for all 64 hexagrams
- `assets/contemporary-texts.json` — Modern contemporary translations for all 64 hexagrams
- `assets/hexagram-map.ts` — Binary line pattern → hexagram number lookup
- `context/IChingContext.tsx` — merges JSONs into `HexagramEntry[]`; Reading type includes moon/season fields

## Storage Keys

| Key | Type | Purpose |
|-----|------|---------|
| `iching_readings_v2` | JSON | Saved readings array |
| `iching_anim_mode` | string | `'none' \| 'yarrow' \| 'coin3d'` |
| `iching_sound_enabled` | `'0' \| '1'` | Sound on/off (default on) |
| `iching_reminder_ids` | JSON array | Scheduled notification IDs |
| `iching_reminder_hour` | number string | Reminder hour |
| `iching_reminder_min` | number string | Reminder minute |
| `iching_onboarded_v1` | `'1'` | First launch flag |
| `iching_save_count` | number string | Total saves (triggers review prompt at 3) |

## Notifications

`utils/notifications.ts` — schedules up to 45 individual DATE-based notifications (one per day) each with the hexagram-of-the-day name and Judgement. `rescheduleIfNeeded()` is called on app open from `_layout.tsx` to top up when fewer than 7 remain.

## Audio

`SoundEngine.tsx` — Module-level singleton (`SoundEngine.play('coin' | 'yarrow')`, `SoundEngine.setEnabled(bool)`). Mounted via `SoundEngineView` in root layout. Audio synthesized entirely via Web Audio API (no asset files needed). Toggle stored in context + AsyncStorage.

## Color Scheme

- **Dark**: Gold `#C9A84C` on ink black `#0D0D0D`
- **Light**: Gold dark `#8B6914` on cream `#FAF6EC`

## EAS Build

- `eas.json` configured for development, preview, and production profiles
- iOS bundle ID: `com.food4thoth.iching`
- App Store Connect ID: `6760737376`
