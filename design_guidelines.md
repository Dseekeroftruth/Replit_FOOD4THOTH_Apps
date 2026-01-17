# Old School Arcade Game - iOS Design Guidelines

## Brand Identity

**Purpose**: A nostalgic mobile arcade game that brings classic gaming experiences to modern iOS devices.

**Aesthetic Direction**: Retro-futuristic with authentic arcade character. Think neon-lit arcade cabinets, CRT scanlines, bold pixel art, and satisfying tactile feedback. The app should feel like holding a vintage Game Boy but with modern polish.

**Memorable Element**: Authentic CRT screen effect with subtle scanlines on gameplay area, combined with vibrant neon accent colors that pulse with game actions.

## Navigation Architecture

**Root Navigation**: Stack-Only (game-focused, modal overlays for menus)

**Screen List**:
1. **Main Menu** - Game launcher with high score display
2. **Game Screen** - Active gameplay area
3. **Settings Modal** - Sound, difficulty, controls customization
4. **High Scores Modal** - Local leaderboard
5. **Game Over Modal** - Score display with retry/menu options

**Authentication**: None required (single-player, local storage)

## Screen-by-Screen Specifications

### Main Menu
- **Purpose**: Launch game and view achievements
- **Layout**:
  - No navigation header
  - Full-screen with centered game title illustration
  - Button stack: Play, High Scores, Settings
  - Top safe area inset: insets.top + Spacing.xl
  - Bottom safe area inset: insets.bottom + Spacing.xl
- **Components**: Large primary button (Play), two secondary buttons, high score text display
- **Empty State**: N/A

### Game Screen
- **Purpose**: Active gameplay
- **Layout**:
  - No navigation header
  - Game canvas (centered, aspect ratio locked)
  - Floating pause button (top-right)
  - Score/lives display (top-left)
  - Virtual controls (bottom, if needed)
  - Top inset: insets.top + Spacing.md
  - Bottom inset: insets.bottom + Spacing.md
- **Components**: Canvas view with CRT effect overlay, floating buttons, HUD text
- **Visual**: Apply subtle scanline effect (horizontal lines at 10% opacity) over game area

### Settings Modal
- **Purpose**: Configure game preferences
- **Layout**:
  - Standard navigation header with "Settings" title, close button (left)
  - ScrollView form
  - Toggle switches for sound effects, music, vibration
  - Difficulty selector (Easy/Normal/Hard)
  - Control customization options
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**: Form with toggles, segmented control

### High Scores Modal
- **Purpose**: Display local leaderboard
- **Layout**:
  - Standard navigation header with "High Scores" title, close button (left)
  - Scrollable list of scores
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**: Ranked list items (rank number, score, date)
- **Empty State**: Display empty-highscores.png illustration with "No scores yet - start playing!"

### Game Over Modal
- **Purpose**: Show results and offer replay
- **Layout**:
  - Centered modal (not full screen)
  - "Game Over" header text
  - Final score display (large)
  - New high score indicator (if applicable)
  - Button stack: Play Again, Main Menu
- **Components**: Large score text, two action buttons

## Color Palette

**Theme**: Neon Arcade Night
- **Primary (Neon Cyan)**: #00FFFF - main UI elements, active states
- **Accent (Neon Magenta)**: #FF00FF - CTAs, high scores, power-ups
- **Background (Deep Void)**: #0A0A14 - dark backdrop mimicking arcade cabinet interior
- **Surface (Dark Panel)**: #1A1A2E - cards, modals, UI panels
- **Surface Variant**: #16213E - game canvas border, inactive elements
- **Text Primary**: #FFFFFF - high contrast readability
- **Text Secondary**: #A0A0B0 - supporting text
- **Success (Retro Green)**: #00FF41 - achievements, level complete
- **Error (Warning Red)**: #FF0040 - lives lost, danger

## Typography

**Fonts**:
- **Display/Titles**: "Press Start 2P" (Google Font) - authentic pixel game font
- **Body/UI**: SF Pro (System) - legibility for scores and settings

**Type Scale**:
- Title: Press Start 2P, 24pt, bold
- Headline: Press Start 2P, 18pt
- Body: SF Pro, 16pt, regular
- Score Display: Press Start 2P, 32pt, bold
- Caption: SF Pro, 12pt, regular

## Visual Design

**Touch Feedback**: All buttons glow with Primary color on press (increase brightness by 20%)

**Button Styles**:
- Primary (Play): Neon Magenta fill, rounded corners (8px), 2px Neon Cyan border
- Secondary: Transparent with 2px Neon Cyan border
- Floating (Pause): Circular, Neon Cyan fill with shadow (width: 0, height: 2, opacity: 0.10, radius: 2)

**Icons**: Use Feather icons in @expo/vector-icons for settings, pause, close actions

**Game Canvas**: 1px Neon Cyan border around gameplay area, subtle CRT curve effect (via border-radius: 4px)

## Assets to Generate

**Required**:
1. **icon.png** - Retro arcade cabinet icon with neon glow - App icon on device
2. **splash-icon.png** - Pixelated game controller - Launch screen
3. **empty-highscores.png** - Pixel art trophy on pedestal with stars - High Scores modal empty state
4. **game-title.png** - Stylized game logo with neon outline and CRT distortion - Main Menu header
5. **game-over-badge.png** - Pixel art "Game Over" screen with retro font - Game Over modal decoration

**Style**: All illustrations use pixel art style with 2-color neon palette (Cyan + Magenta), inspired by 8-bit arcade games. Keep backgrounds transparent.