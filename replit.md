# TVDJ - Video/Audio DJ App

## Overview

TVDJ is a cross-platform mobile application that transforms any device into a performance instrument for live video/audio mixing and sampling. Built with Expo and React Native, it provides a DJ-style grid interface with trigger pads for playing and mixing video/audio samples.

The app follows a bold, striking aesthetic with high contrast, neon accents, and a dark theme designed to feel like professional DJ hardware rather than typical software. No authentication is required - it's a single-user creative tool with local storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: Expo SDK 54 with React Native 0.81, targeting iOS, Android, and Web platforms.

**Navigation**: React Navigation v7 with a hybrid structure:
- Root stack navigator handles modals (Upload, SelectSample, SampleDetail)
- Bottom tab navigator for main sections (Perform, Library, Profile)
- Each tab contains its own stack navigator for screen-level navigation

**State Management**:
- React Context (SamplesContext) for sample and pad assignment state
- TanStack React Query for server state management
- AsyncStorage for local persistence of samples and pad assignments

**UI Components**: Custom component library with:
- Animated trigger pads using react-native-reanimated
- Themed components (ThemedText, ThemedView) for consistent styling
- Hardware-like transport controls for playback
- Glass effect blur on iOS tab bar

**Media Handling**:
- expo-av for video/audio playback
- expo-document-picker for file uploads
- expo-file-system for local file management

**Design System** (defined in `client/constants/theme.ts`):
- Dark theme with neon pink (#FF0066) primary and cyan (#00FFCC) accent
- 12-color pad palette for visual sample identification
- Montserrat font family loaded via Expo Google Fonts

### Backend Architecture

**Server**: Express.js v5 running on Node.js with TypeScript.

**API Pattern**: RESTful routes registered in `server/routes.ts`, prefixed with `/api`.

**Storage**: Currently uses in-memory storage (`MemStorage` class) with interface abstraction (`IStorage`) to allow future database migration.

**CORS**: Dynamic origin handling supporting Replit dev domains and localhost for Expo web development.

### Data Storage

**Local (Client)**: AsyncStorage with keys:
- `@tvdj_samples` - Array of Sample objects (id, name, uri, duration, format, volume, timestamps)
- `@tvdj_pads` - Array of PadAssignment objects (padIndex, sampleId, color)

**Database Schema** (prepared but not active): PostgreSQL with Drizzle ORM
- Users table defined in `shared/schema.ts`
- Drizzle config in `drizzle.config.ts` expects `DATABASE_URL` environment variable

### Build & Development

**Development**:
- `npm run expo:dev` - Start Expo development server
- `npm run server:dev` - Start Express server with tsx

**Production**:
- `npm run expo:static:build` - Build static web bundle
- `npm run server:build` - Bundle server with esbuild
- `npm run server:prod` - Run production server

**Path Aliases**:
- `@/` → `./client/`
- `@shared/` → `./shared/`

## External Dependencies

**Media & Animation**:
- expo-av: Video/audio playback engine
- react-native-reanimated: Performant animations for pad interactions
- expo-haptics: Tactile feedback on pad triggers

**Navigation & UI**:
- @react-navigation/* (native, bottom-tabs, native-stack, elements)
- expo-blur, expo-glass-effect: iOS visual effects
- react-native-gesture-handler: Touch handling

**Storage & Data**:
- @react-native-async-storage/async-storage: Local persistence
- drizzle-orm, drizzle-zod: Database ORM (prepared for PostgreSQL)
- pg: PostgreSQL client

**API & Networking**:
- @tanstack/react-query: Server state management
- http-proxy-middleware: Development proxy

**File Handling**:
- expo-document-picker: File selection
- expo-file-system: Local file operations

**Fonts**:
- @expo-google-fonts/montserrat: Primary typography