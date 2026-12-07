# AGENTS.md — Workspace Rules, Tech Stack & Guardrails

## 1. Project Identity
- **Project Name:** Sh̵YT ("Story Your Team")
- **Core Philosophy:** *"Watch & Play, Don't Just Read."* An interactive, multi-universe digital showcase platform for teams, bands, sports clubs, communities, and companies.
- **Source of Truth:** Always read `specs/01-PRD.md` through `specs/05-TASKS.md` before writing code. Execute work strictly following the phased checklist in `specs/05-TASKS.md`.

## 2. Approved Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (utility-first custom styling)
- **Animation & Physics:** `framer-motion` (use `AnimatePresence`, `layoutId`, `useMotionValue`, `useSpring`)
- **Icons:** `lucide-react`
- **Micro-Effects:** `canvas-confetti` + `@types/canvas-confetti` (used for TCG Ultra Rare pack openings and Matchday trophy celebrations)
- **Typography (Load via Google Fonts in `index.html`):**
  - `'Instrument Serif'` (Editorial & Cinema headlines)
  - `'Cinzel'` (Movie poster billing & ceremonial headers)
  - `'Oswald'` (Sports stadium & tactical headers)
  - `'Space Mono'` & `'IBM Plex Mono'` (Metadata, blueprints, dossiers, telemetry)
  - `'Plus Jakarta Sans'` (Clean body copy & UI controls)

## 3. Strict Prohibitions & Physical & Tactile Craft (Guardrails)
- **NO External Component Libraries:** Do NOT install or use MUI, Ant Design, Chakra UI, Mantine, or pre-styled admin UI kits. Every universe must be custom-crafted with Tailwind CSS so its art direction remains 100% authentic.
- **LARANGAN KERAS — NO Generic SaaS Dashboard UI:** DILARANG keras membuat komponen menyerupai kartu dashboard SaaS (`bg-zinc-900` / `bg-slate-900` dengan sudut `rounded-xl` seragam, border tipis 1px abu-abu, badge pill polos, atau grid kaku yang seragam). Do NOT default to purple-blue neon gradients or cluttered glassmorphism.
- **Physical & Tactile Craft Rules (Wajib):**
  - **Real Surface Textures:** Gunakan tekstur permukaan nyata pada setiap stage dan shell (pola CSS/SVG paper grain, garis kapur, kisi blueprint, serat kertas, jahitan playmat, atau dot-matrix LED).
  - **Sharp or Print-Cut Corners:** Gunakan sudut tajam atau bingkai cetak fisik (`rounded-none` atau `rounded-sm`), hindari `rounded-xl` seragam ala SaaS.
  - **Organic Physical Tilt:** Terapkan rotasi organik tipis (`-1deg` hingga `1deg`) pada elemen fisik seperti stiker, kliping, kartu, foto polaroid, atau medali.
  - **Interactive Physical Props (No Passive Text Boxes):** Setiap data (`manifesto`, `originStory`, `milestones`, `achievements`) TIDAK BOLEH tampil sebagai kotak teks pasif; wajib dikemas sebagai properti fisik interaktif sesuai temanya (misal: Lore Deck, Coin Flip, Clipboard Taktik, Match Period Board, Stempel Resmi, Redacted Bars, Press Pass).
  - **Locked Layout Distinction per Universe:**
    1. `tcg`: **Asymmetric Playmat** (Deck Zone, Active Arena, Trophy Rack, Lore Deck + 3D Coin Flip)
    2. `matchday`: **Split Tactical Board** (LED Stadium Scoreboard, Tactical Pitch + Telemetry, Coach's Clipboard, Match Period Board, Trophy Cabinet)
    3. `ensemble`: **Theatrical Premiere Wall**
    4. `kabinet`: **Official State Decree**
    5. `dossier`: **Scattered Intelligence Desk**
    6. `blueprint`: **Technical Schematic Sheet**
    7. `mission-control`: **Multi-Monitor Telemetry Deck**
    8. `business-press`: **Swiss Editorial Broadsheet**
- **Mandatory Modular Theme Isolation:** NEVER write all 8 themes inside a single monolithic file. Each universe MUST be built as an isolated component inside `src/themes/` and registered in `src/themes/registry.ts`.
- **Zero Placeholder Copy:** Never use `Lorem ipsum`. Use the complete, grounded Indonesian/English seed data defined in `specs/03-DATA-SCHEMA.md`.

## 4. Directory Structure
```text
src/
├── components/
│   ├── Navbar.tsx              # Minimal masthead with Sh̵YT logo & Launch CTA
│   ├── Hero.tsx                # Compact, punchy value proposition header
│   ├── LiveStage.tsx           # Dual-Axis Interactive Stage container
│   ├── LiveBuilderDrawer.tsx   # Slide-over custom team/company creator
│   └── EditionsSection.tsx     # Free / Pro / Custom tiers & colophon footer
├── data/
│   └── seedEntities.ts         # Full seed data (Bandung Wolves, Karsa Lab, Senja Kolektif)
├── themes/
│   ├── registry.ts             # Central plugin registry for all 8 universes
│   ├── TcgTheme.tsx            # Universe 1: TCG Booster Pack ("Brewek Kartu")
│   ├── MatchdayTheme.tsx       # Universe 2: Matchday & Tactical Board
│   ├── EnsembleTheme.tsx       # Universe 3: Ensemble Cast Film Premiere
│   ├── KabinetTheme.tsx        # Universe 4: Kabinet Pemerintah & Stempel Resmi
│   ├── DossierTheme.tsx        # Universe 5: Classified Dossier & Redacted Bars
│   ├── BlueprintTheme.tsx      # Universe 6: The Blueprint (Company R&D / CAD)
│   ├── MissionControlTheme.tsx # Universe 7: Mission Control (Company Ops)
│   └── BusinessPressTheme.tsx  # Universe 8: Business Press (Company Editorial)
├── types/
│   └── shyt.ts                 # TypeScript interfaces & contracts
└── utils/
    └── themeAdapter.ts         # Auto-adapts minimal custom user input to all 8 themes
```
