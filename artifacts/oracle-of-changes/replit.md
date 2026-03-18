# Oracle of Changes

Expo React Native app for iOS and Android — a variant of the I Ching oracle app with independent store identities.

- **iOS Bundle ID**: `com.oracleofchanges.iching`
- **Android Package**: `com.oracleofchanges.iching`
- **EAS Project ID**: Set via `eas init` then update `app.json` → `extra.eas.projectId`
- **App Store Connect ID**: Create new app in App Store Connect, then update `eas.json` → `submit.production.ios.ascAppId`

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
- `Onboarding` — 4-slide first-launch walkthrough
- `ErrorBoundary` — Global error boundary

## Storage Keys

| Key | Type | Purpose |
|-----|------|---------|
| `oracle_readings_v2` | JSON | Saved readings array |
| `oracle_anim_mode` | string | `'none' \| 'yarrow' \| 'coin3d'` |
| `oracle_sound_enabled` | `'0' \| '1'` | Sound on/off (default on) |
| `oracle_reminder_ids` | JSON array | Scheduled notification IDs |
| `oracle_reminder_hour` | number string | Reminder hour |
| `oracle_reminder_min` | number string | Reminder minute |
| `oracle_onboarded_v1` | `'1'` | First launch flag |
| `oracle_save_count` | number string | Total saves (triggers review prompt at 3) |

## EAS Build & Submit

```bash
# From artifacts/oracle-of-changes/
eas init                        # creates new EAS project (update app.json with returned ID)
eas build --platform all        # build iOS + Android
eas submit --platform ios       # submit to App Store (update eas.json ascAppId first)
eas submit --platform android   # submit to Google Play
```

## Color Scheme

- **Dark**: Gold `#C9A84C` on ink black `#0D0D0D`
- **Light**: Gold dark `#8B6914` on cream `#FAF6EC`
