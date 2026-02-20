# Challenge Coach

## Overview

Challenge Coach is a fitness challenge mobile app built with Expo (React Native) and an Express backend. Users can create or join fitness challenges (e.g., "50 Push-ups"), take a baseline test to determine their training tier, follow personalized workout plans, track daily workouts with rest timers, and compete on leaderboards. The app currently runs primarily with local demo data and AsyncStorage persistence, with a PostgreSQL-backed server ready for future expansion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Expo / React Native)

- **Framework**: Expo SDK 54 with React Native 0.81, using the new architecture and React Compiler experiment
- **Routing**: expo-router with file-based routing and typed routes. Tab navigation uses a custom glass-morphism tab bar (`GlassTabBar`) with blur effects and spring animations
- **State Management**: React Context (`AppContext`) manages all app state including challenges, baseline test results, workout completion, and user settings. State is persisted to `AsyncStorage`
- **Data Layer**: Currently uses local demo data (`data/demoData.ts`) with hardcoded challenges, participants, workout plans, and exercise cards. TanStack React Query is set up with an API client (`lib/query-client.ts`) for future server communication
- **UI**: Custom component library with no external UI framework. Uses Rubik font family, Ionicons/MaterialCommunityIcons, expo-linear-gradient, expo-blur, and react-native-reanimated for animations
- **Key Screens**:
  - `(tabs)/index` - Home dashboard with challenge overview and progress
  - `(tabs)/today` - Daily workout with sets, rest timer, and exercise card modals
  - `(tabs)/leaderboard` - Participant rankings within a challenge
  - `(tabs)/settings` - User preferences and demo mode toggle
  - `baseline-test` - Initial fitness assessment (modal)
  - `results` - Personalized training plan view (modal)
  - `create-challenge` / `join-challenge` - Challenge management (modals)

### Backend (Express)

- **Framework**: Express 5 running on Node.js with TypeScript (compiled via tsx in dev, esbuild for production)
- **API**: Routes registered in `server/routes.ts`, prefixed with `/api`. Currently minimal — mostly scaffolding for future endpoints
- **Storage**: `server/storage.ts` defines an `IStorage` interface with an in-memory implementation (`MemStorage`). This is designed to be swapped for a database-backed implementation
- **CORS**: Dynamic CORS configuration supporting Replit domains and localhost for development
- **Static Serving**: In production, serves Expo web build output. In development, proxies to Metro bundler
- **Port**: Server runs on port 5000

### Database Schema

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — currently only a `users` table with `id` (UUID), `username`, and `password`
- **Validation**: Uses drizzle-zod for schema-to-Zod type generation
- **Migrations**: Output to `./migrations` directory via `drizzle-kit push`
- **Note**: The database schema is minimal and doesn't yet reflect the app's full data model (challenges, participants, workouts, etc. are all client-side demo data)

### Build & Deployment

- **Development**: Two processes — `expo:dev` for the mobile/web frontend, `server:dev` for the Express backend
- **Production Build**: `expo:static:build` creates a static web bundle, `server:build` bundles the server with esbuild. `server:prod` serves both
- **Build Script**: Custom `scripts/build.js` handles Metro bundling for static web export with Replit domain awareness
- **Patches**: Uses `patch-package` (postinstall script)

### Design Patterns

- **Shared code**: The `shared/` directory contains schema definitions used by both frontend and backend
- **Path aliases**: `@/*` maps to project root, `@shared/*` maps to `shared/`
- **Platform checks**: Haptic feedback and certain UI behaviors are conditionally applied based on `Platform.OS !== "web"`
- **Demo mode**: The app ships with a complete demo experience that works without any server connection, controlled by a toggle in settings

## External Dependencies

### Core Services
- **PostgreSQL**: Database provisioned via Replit, connected through `DATABASE_URL` environment variable. Used by Drizzle ORM but not yet heavily utilized by the app
- **Replit Hosting**: Environment variables like `REPLIT_DEV_DOMAIN`, `REPLIT_DOMAINS`, and `REPLIT_INTERNAL_APP_DOMAIN` are used for CORS, proxy configuration, and build output

### Key NPM Packages
- **expo** (~54.0.27) - Mobile/web framework
- **expo-router** (~6.0.17) - File-based routing
- **express** (^5.0.1) - Backend HTTP server
- **drizzle-orm** (^0.39.3) + **drizzle-kit** - Database ORM and migration tooling
- **@tanstack/react-query** (^5.83.0) - Server state management (ready for use)
- **react-native-reanimated** (~4.1.1) - Animations
- **react-native-gesture-handler** (~2.28.0) - Touch handling
- **pg** (^8.16.3) - PostgreSQL client
- **zod** + **drizzle-zod** - Runtime validation

### External Content
- YouTube links for exercise instruction videos (referenced in exercise cards)