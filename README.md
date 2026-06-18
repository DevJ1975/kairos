# Kairos

> Production management for documentary and corporate video producers.
> Trainovate Technologies LLC — *the decisive moment, managed.*

Kairos covers the full lifecycle of a video production — **Pre-Production** planning,
**On-Set** execution, and **Post-Production** delivery tracking — in a mobile-first,
dark-mode app built on Expo + React Native + Firebase.

## Stack

| Layer | Tech |
|---|---|
| Framework | React Native 0.74 / Expo ~51 |
| Language | TypeScript (strict) |
| Styling | NativeWind 4 + design tokens (`src/constants`) |
| Navigation | React Navigation 6 (stack + custom phase tabs) |
| Backend | Firebase Auth + Firestore (offline persistence) |
| Auth | Email/Password, Google, Phone |
| PDF | expo-print + expo-sharing |

## Getting started

```bash
npm install
cp .env.example .env     # then fill in real values (see FIREBASE_SETUP.md)
npx expo start           # Email/Password auth works in Expo Go
```

Google and Phone sign-in require a custom dev build and console configuration —
see **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)**.

```bash
npm run typecheck        # tsc --noEmit (strict)
```

## Architecture

- `src/types` — data models (single source of truth)
- `src/constants` — design tokens (colors, spacing, typography, pipeline)
- `src/services/firebase` — `config`, `paths` (never hardcode collection strings), `auth`, `storage`
- `src/hooks` — one real-time `onSnapshot` hook per collection; derived state computed in-hook
- `src/context` — `AuthContext`, `ProductionContext`
- `src/navigation` — Root → Auth / Main → Production (3 phase stacks)
- `src/components/ui` — Kairos design system
- `src/screens` — thin screens that orchestrate hooks + layout

## Firestore data model

```
users/{uid}
productions/{productionId}
  subjects/{id}      schedule/{id}     shotlist/{id}
  deliverables/{id}  checklist/{id}    notes/{id}
```

Rules (`firestore.rules`) scope every document to the production owner/collaborators.
Treat them as a **prototype** and harden before a wide launch.

## Status

Phases 1–4 implemented (auth, productions, pre-production, on-set, post-production,
PDF export). Deferred: RevenueCat purchase flow and Phase 5 native polish
(icons/splash, EAS profiles, Analytics/Crashlytics). Plan-limit gating (free = 2
active productions) is enforced in JS.
