# 02-ARCHITECTURE.md — System & Component Architecture

## 1. Core Architectural Principle: Decoupled Data + Plugin Theme Engine
Sh̵YT separates **what a group is** (`EntityProfile` data) from **how it is experienced** (`ThemePlugin` UI). Any entity—whether a basketball club or a software company—can be rendered inside any of the 8 universes seamlessly.

## 2. Data & Interaction Flow
```text
[Seed Entities (3)] + [Custom User Entity (Live Builder)]
                         │
                         ▼
             [Smart Theme Adapter]
        (Fills missing theme metadata)
                         │
                         ▼
          [Dual-Axis Live Stage State]
         (activeEntityId × activeThemeId)
                         │
                         ▼
             [Theme Plugin Registry]
                         │
                         ▼
        [Isolated Universe Component]
   (Renders custom layout, copy & playable toy)
```

## 3. Key Architectural Modules

### A. Dual-Axis Live Stage (`src/components/LiveStage.tsx`)
- **Axis A — Entity Selector Bar:** Displays tabs for the 3 pre-built entities (`Bandung Wolves`, `Karsa Lab`, `Senja Kolektif`) plus a dynamic 4th tab when the user creates their own entity via the Live Builder.
- **Axis B — Two-Tier Universe Selector:** To prevent horizontal button clutter on desktop and mobile, universes are organized under two category tabs:
  - **Tab 1: `TIM & KOMUNITAS (5)`** → `TCG Booster Pack`, `Matchday`, `Ensemble Cast`, `Kabinet`, `Classified Dossier`.
  - **Tab 2: `COMPANY & BISNIS (3)`** → `The Blueprint`, `Mission Control`, `Business Press`.
- **Stage Viewport:** Wraps the active theme inside Framer Motion's `<AnimatePresence mode="wait">` so switching entities or universes triggers a clean, tactile transition.

### B. Plugin Theme Registry (`src/themes/registry.ts`)
- Exports an array `THEME_REGISTRY: ThemeDefinition[]` containing `id`, `label`, `category` (`'team' | 'company'`), `icon`, `shortDesc`, and `component`.
- `LiveStage.tsx` looks up the active component dynamically from `THEME_REGISTRY`—eliminating giant `switch` statements and making future theme additions plug-and-play.

### C. Smart Theme Adapter (`src/utils/themeAdapter.ts`)
- Guarantees that when a visitor creates a custom entity using only basic form inputs (Name, Category, City, Year, Tagline, Origin Story, Focus/Services, and 3–4 Members), `adaptEntityForThemes(rawEntity)` deterministically generates rich universe-specific fields (TCG rarity/element/skill power, Matchday pitch coordinates, Kabinet ministerial titles & SK numbers, Dossier codenames & redacted secrets, Blueprint module codes, and Mission Control callsigns).

### D. Live Builder Drawer (`src/components/LiveBuilderDrawer.tsx`)
- Slide-over panel triggered by `+ LAUNCH YOUR STAGE`.
- Pre-filled with sensible defaults or quick-fill presets so users can test creating a team/company in under 15 seconds.
- Submitting updates `customEntity` state in `App.tsx`, sets `activeEntityId` to the newly created entity, and closes the drawer.
