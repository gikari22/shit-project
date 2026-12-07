# 05-TASKS.md — Phased Execution Plan

Execute these phases sequentially. Verify TypeScript compilation and visual polish at the end of each phase before moving to the next.

- [ ] **Phase 1: Foundation, Registry & Data Layer**
  - Install dependencies: `framer-motion`, `lucide-react`, `canvas-confetti`, `@types/canvas-confetti`.
  - Load Google Fonts (`Instrument Serif`, `Cinzel`, `Oswald`, `Space Mono`, `IBM Plex Mono`, `Plus Jakarta Sans`) in `index.html`.
  - Create `src/types/shyt.ts`, `src/data/seedEntities.ts` (Bandung Wolves, Karsa Lab, Senja Kolektif), and `src/utils/themeAdapter.ts`.
  - Create `src/themes/registry.ts` and the outer page shell (`Navbar.tsx`, `Hero.tsx`, `LiveStage.tsx`, `EditionsSection.tsx`).

- [ ] **Phase 2: Team Universes Batch 1 (High-Interaction)**
  - Build `src/themes/TcgTheme.tsx` with the interactive sealed booster pack ripping mechanic, holographic 3D cards, confetti burst, and reseal toggle.
  - Build `src/themes/MatchdayTheme.tsx` with the stadium scoreboard, toggleable tactical pitch view with clickable player pins, and roster cards.

- [ ] **Phase 3: Team Universes Batch 2 (Narrative & Satire)**
  - Build `src/themes/EnsembleTheme.tsx` with the clickable cinema clapperboard, 3D tilt character posters, and festival laurels.
  - Build `src/themes/KabinetTheme.tsx` with the interactive crimson `DISAHKAN` ink stamp button and expandable SK Menteri folders.
  - Build `src/themes/DossierTheme.tsx` with click-to-declassify redacted black bars and intelligence file tabs.

- [ ] **Phase 4: Company & Business Universes (3 Themes)**
  - Build `src/themes/BlueprintTheme.tsx` with the X-Ray / CAD Wireframe toggle switch and technical schematic callouts.
  - Build `src/themes/MissionControlTheme.tsx` with interactive flight plan phase nodes and live telemetry crew readouts.
  - Build `src/themes/BusinessPressTheme.tsx` with the 4-chapter editorial reader, Drop Caps, interactive chronology track, and copyable Press Pass.

- [ ] **Phase 5: Live Builder Drawer ("Launch Your Stage")**
  - Build `src/components/LiveBuilderDrawer.tsx` allowing users to input custom team/company info and 3–4 members.
  - Wire it through `adaptEntity()` so the newly created custom entity immediately appears as the 4th entity tab in `LiveStage.tsx` and renders cleanly across all 8 universes.

- [ ] **Phase 6: Responsive Polish & Final QA**
  - Audit mobile and desktop layouts across all 8 themes (ensure no horizontal overflow on tactical pitches, movie posters, or editorial grids).
  - Run `npm run build` to confirm zero TypeScript or bundling errors.
