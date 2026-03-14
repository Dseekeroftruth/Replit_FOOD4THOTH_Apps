# Terminal Game — Retro Arcade Mobile

A neon-styled retro arcade game built with Expo (React Native). Avoid red enemies, collect green treasure, and grab power-ups to survive as long as possible.

## Architecture

- **Frontend**: Expo / React Native (TypeScript)
- **Backend**: Express (serves static Expo build + landing page on port 5000)
- **Expo dev server**: port 8081

## Key Files

| File | Purpose |
|------|---------|
| `client/App.tsx` | Root: font loading, providers, navigation setup |
| `client/screens/GameScreen.tsx` | Main game loop, movement, collision, rendering |
| `client/screens/MainMenuScreen.tsx` | Animated main menu with high score display |
| `client/screens/SettingsModal.tsx` | Audio, vibration, difficulty settings |
| `client/screens/HighScoresModal.tsx` | Top-10 scores from AsyncStorage |
| `client/components/GameOverModal.tsx` | Game over overlay with score + replay |
| `client/contexts/GameContext.tsx` | Global state: settings + high scores (AsyncStorage) |
| `client/navigation/RootStackNavigator.tsx` | Stack navigator: MainMenu → Game, Settings, HighScores |
| `client/constants/theme.ts` | Neon arcade palette, spacing, typography |

## Game Mechanics

- **Player**: Moves **continuously** in the last-set direction (one grid cell per tick)
- **Enemies**: 2 red squares at start, +1 per 100 points; bounce and randomly change direction
- **Collectibles**: 3 green squares; collecting one gives +10 pts (×2 with multiplier power-up)
- **Power-ups** (spawn 18% chance on collect):
  - **Orange (SPEED)** — player moves 50% faster for 10s
  - **Blue (SHIELD)** — invincible to enemies for 10s
  - **Purple (2×)** — score multiplier for 10s
- **Level up**: Every 100 points adds a new enemy

## Controls

| Method | Behavior |
|--------|----------|
| D-Pad buttons | 4-direction cardinal movement |
| Swipe on grid | 8-direction (N/NE/E/SE/S/SW/W/NW) via angle detection |
| Tap on grid | Move toward tap point (8-direction angle) |

## Assets

- **Font**: Press Start 2P (Google Fonts pixel font)
- **Sounds**: `assets/sounds/music-bg.mp3`, `collect.mp3`, `game-over.mp3`
- **Images**: `assets/images/icon.png`, `splash-icon.png`, `empty-highscores.png`

## Difficulty Speeds

| Difficulty | Enemy speed | Player speed |
|-----------|-------------|--------------|
| Easy | 400ms/tick | 280ms/tick |
| Normal | 250ms/tick | 200ms/tick |
| Hard | 150ms/tick | 140ms/tick |

## Dependencies Added

- `@expo-google-fonts/press-start-2p` — pixel font
- `react-native-svg` — SVG support
- `@react-native-async-storage/async-storage` — high scores + settings persistence
- `expo-audio` — background music and sound effects

## Grid Layout

- `CELL_SIZE = 20px`
- `GRID_SIZE = floor(min(screenWidth - 40, 360) / 20)` cells
- `GAME_AREA_SIZE = GRID_SIZE * CELL_SIZE` (exact pixel-aligned, no partial columns)
