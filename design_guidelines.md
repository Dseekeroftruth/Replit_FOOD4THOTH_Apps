# TVDJ - Video/Audio DJ App Design Guidelines

## Brand Identity

**Purpose**: Transform any device into a performance instrument for live video/audio mixing and sampling.

**Aesthetic Direction**: **Bold/Striking** - High contrast, dramatic, attention-grabbing with club/performance energy. Think: stage lights, neon accents, confident typography, immediate tactile feedback.

**Memorable Element**: Grid of color-coded trigger pads that pulse and react to touch like physical DJ equipment. The app feels like hardware, not software.

**No Authentication Required** - Single-user creative tool with local storage. Still includes profile/settings for customization.

## Navigation Architecture

**Root Navigation**: Tab Bar (3 tabs)
- **Perform** (center) - Main DJ grid interface
- **Library** - Video/audio management
- **Profile** - Settings and preferences

## Screen-by-Screen Specifications

### 1. Perform Screen (Main)
**Purpose**: Live performance mixing interface

**Layout**:
- Header: Transparent, no title, right button (Settings icon)
- Main content: Non-scrollable full-screen grid
- Safe area: top: headerHeight + Spacing.m, bottom: tabBarHeight + Spacing.m

**Components**:
- 3×4 grid of square trigger pads (responsive sizing)
- Each pad shows: thumbnail preview, sample name overlay
- Bottom: Transport controls (play/pause, stop all, tempo slider)
- Floating action button: "+" (top-right, add sample to empty pad)

**States**:
- Empty pad: dashed border, "Tap to add" text
- Active pad: solid border, glowing effect
- Playing pad: pulsing animation

### 2. Library Screen
**Purpose**: Manage uploaded videos/audio files

**Layout**:
- Header: Default navigation, title "Library", right button (Upload icon)
- Main content: Scrollable list
- Safe area: top: Spacing.xl, bottom: tabBarHeight + Spacing.xl

**Components**:
- Search bar (pinned below header)
- List of video/audio cards with: thumbnail, title, duration, format badge
- Empty state: Illustration + "Upload your first sample"
- Swipe actions: Edit, Delete

### 3. Upload Screen (Modal)
**Purpose**: Import video/audio files

**Layout**:
- Header: Modal style, title "Upload Sample", left: Cancel, right: Done
- Main content: Scrollable form
- Safe area: top: Spacing.xl, bottom: insets.bottom + Spacing.xl

**Components**:
- File picker button
- Preview player (after selection)
- Text input: Sample name
- Format indicator badge
- Submit/Cancel buttons in header

### 4. Profile Screen
**Purpose**: User preferences and app settings

**Layout**:
- Header: Default navigation, title "Profile"
- Main content: Scrollable
- Safe area: top: Spacing.xl, bottom: tabBarHeight + Spacing.xl

**Components**:
- Avatar (1 preset generated) + display name field
- Settings sections:
  - Performance (haptic feedback toggle, visual effects intensity)
  - Storage (cache size, clear cache button)
  - About (version, privacy, terms)

## Color Palette

**Primary**: #FF0066 (Electric Pink) - Pads, active states, CTAs
**Accent**: #00FFCC (Neon Cyan) - Secondary actions, highlights
**Background**: #0A0A0F (Deep Black-Blue)
**Surface**: #1A1A24 (Elevated Dark)
**Text Primary**: #FFFFFF
**Text Secondary**: #8888A0
**Success**: #00FF88
**Error**: #FF3366

## Typography

**Font**: Montserrat (Google Font) - Bold, geometric, performance-oriented
**Scale**:
- H1: 32px, Bold - Screen titles
- H2: 24px, Bold - Section headers
- Body: 16px, SemiBold - Sample names, primary text
- Caption: 14px, Medium - Metadata, durations
- Small: 12px, Medium - Format badges, hints

## Visual Design

- Trigger pads: 8px border radius, 2px solid border (color-coded by pad)
- Active pads: 4px neon glow (box-shadow with pad color)
- Floating action button: 56px circle, drop shadow (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2)
- Icons: Feather icons, 24px default size
- All touchables: 0.6 opacity on press

## Assets to Generate

1. **icon.png** - App icon featuring neon grid pattern on dark background
   - WHERE USED: Device home screen

2. **splash-icon.png** - Simplified grid icon for launch screen
   - WHERE USED: App launch

3. **empty-library.png** - Illustration of waveform/video frame with upload arrow
   - WHERE USED: Library screen when no samples uploaded

4. **avatar-dj.png** - Geometric avatar with headphones silhouette
   - WHERE USED: Profile screen default avatar

5. **pad-placeholder-1.png** through **pad-placeholder-4.png** - Abstract colorful thumbnails for demo pads
   - WHERE USED: Perform screen initial state

**Asset Style**: High contrast, neon-on-dark, geometric shapes, minimal detail, club/performance vibe