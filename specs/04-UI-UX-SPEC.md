# 04-UI-UX-SPEC.md — Art Direction & Playable Mechanics for All 8 Universes

## 1. Global Page Shell & Physical & Tactile Craft Mandate
- **Larangan Keras (Anti-SaaS Rule):**
  - DILARANG keras membuat komponen menyerupai kartu dashboard SaaS (`bg-zinc-900` / `bg-slate-900` dark rounded cards dengan border tipis, sudut `rounded-xl` seragam, badge pill polos, dan grid kaku).
  - Wajib gunakan **tekstur permukaan nyata** (pola CSS/SVG grain, garis kapur, kisi blueprint, serat kertas, jahitan playmat), **sudut tajam atau bingkai cetak fisik** (`rounded-none` atau `rounded-sm`), **rotasi organik tipis** (`-1deg` sampai `1deg`) pada elemen fisik seperti stiker/kliping/kartu, serta tipografi berkarakter tinggi.
  - Setiap data (`manifesto`, `originStory`, `milestones`, `achievements`) **TIDAK BOLEH** tampil sebagai kotak teks pasif; wajib dikemas sebagai **properti fisik interaktif** sesuai temanya.
- **Outer Shell Aesthetic:** Crisp, neutral editorial paper (`#F8F7F4`) with subtle paper grain texture, deep carbon ink (`#111111`), and sharp print-cut corners (`rounded-none` / `rounded-sm`) so the outer shell never clashes with the 8 distinct universes inside the stage.
- **Top Navbar:**
  - Left: Wordmark **Sh̵YT** (render the `h` with a sharp horizontal vermilion `#D9381E` strikethrough bar) + sharp editorial stamp `MULTI-UNIVERSE SHOWCASE`.
  - Right: Primary CTA button `+ LAUNCH YOUR STAGE` (opens `LiveBuilderDrawer`).
- **Compact Hero + Editorial Marquee:**
  - Headline: *"Stop making boring 'About Us' pages."*
  - Sub-headline: *"Watch & play, don't just read. Turn any team, band, or company into 8 playable interactive universes in one click."*
  - **Editorial Marquee:** Infinite horizontal newsprint/ticker ribbon directly below the Hero showcasing the 8 playable universes.
- **Dual-Axis Live Stage (`LiveStage.tsx`):** Directly below the marquee, framed with a crisp `2px solid #111111` border, sharp `rounded-none` frame, offset hard shadow (`4px 4px 0px #111111`), and an `OPEN FULLSCREEN ↗` button (`?preview=fullscreen&entity=...&theme=...`).
- **How It Works (3 Visual Steps):** Tactile 3-step physical strip before `EditionsSection` explaining the flow (01 Input Identity → 02 Pick Universe → 03 Share Playable Stage).
- **Bottom Editions & Colophon:** Clean 3-column comparison (`FREE`, `PRO`, `CUSTOM`) with sharp editorial framing + minimal footer (`© 2026 Sh̵YT — Every Team Has a Story.`).

---

## 2. Group A: Teams & Communities (5 Playable Universes)

### Universe 1: `🃏 TCG Booster Pack` (`src/themes/TcgTheme.tsx`) — **Asymmetric Playmat**
- **Art Direction:** Tabletop tournament playmat (`#141820`) with stitched perimeter border, marked playmat zones (`DECK ZONE`, `ACTIVE ARENA`, `TROPHY RACK`), gold/silver metallic card borders, embossed bold typography (`Oswald` + `Plus Jakarta Sans`), card serial numbers (`001/004 • 1ST EDITION`), `MemberPortrait` foil portraits, and subtle organic tilt (`-1deg` to `1deg`) on cards.
- **Signature Playable Toy ("Brewek Kartu + Lore Deck + 3D Coin Flip"):**
  - Initially renders a **Sealed Foil Booster Pack** featuring the active entity's name, emblem, and a glowing tear strip across the top (`CLICK OR SLIDE TO RIP PACK ✂️`).
  - Clicking/ripping triggers a crisp tearing animation, flash effect, and fires `canvas-confetti` when revealing the `ULTRA HOLO` captain/founder card.
  - Once opened, reveals all member TCG cards on the asymmetric playmat. Hovering over any card activates a **mouse-tracking holographic rainbow sheen** + 3D perspective tilt.
  - **Interactive Lore Deck:** A clickable stack of Lore Cards beside the arena that flips through the team's `originStory`, `manifesto`, and `milestones` chapters.
  - **3D Coin Flip:** A clickable metallic coin in the corner of the playmat (`HEADS / TAILS`) with 3D spin physics.
  - **Trophy Rack:** Metallic foil medals/badges displaying full `achievements` text without truncation.
  - Includes a `RESEAL BOOSTER PACK` button in the corner so visitors can replay the pack-ripping experience anytime, plus an `OPEN ALL` quick toggle.

### Universe 2: `🏟️ Matchday & Tactical Board` (`src/themes/MatchdayTheme.tsx`) — **Split Tactical Board**
- **Art Direction:** Night stadium floodlight atmosphere (`#0D1B1E`), turf emerald (`#15803D`) with chalk-white tactical lines, high-contrast **Digital LED Stadium Scoreboard** (`#FBBF24` / `#EF4444` / `#10B981`), `'Oswald'` + `'Space Mono'`, and `MemberPortrait` inside pitch pins and roster cards.
- **Signature Playable Toy ("Interactive Tactical Pitch + Match Period Board + Coach's Clipboard"):**
  - Top **LED Stadium Scoreboard** displaying entity name, city, founded year, focus tags, and squad/honors counters.
  - Interactive View Switcher inside the stage: **`[TACTICAL PITCH VIEW]`** vs **`[PLAYER ROSTER CARDS]`**.
  - In **Tactical Pitch View**, renders a top-down vector court/pitch with clickable player portrait pins positioned at `(pitchX, pitchY)`. Clicking any pin highlights tactical passing lines and opens their live player telemetry card on the side.
  - **Match Period Board (`KICKOFF → HALFTIME → FULLTIME`):** Clickable match-period selector revealing each milestone era and `originStory` notes.
  - **Coach's Tactical Clipboard:** Physical clipboard prop with metal clip & ruled tactical sheet displaying the team's `manifesto`.
  - **Trophy Cabinet & Championship Banners:** Sideline trophy plaques and pennant banners showing full `achievements` without truncation.

### Universe 3: `🎬 Ensemble Cast` (`src/themes/EnsembleTheme.tsx`) — **Theatrical Premiere Wall**
- **Art Direction:** Deep cinema obsidian (`#0B0B0E`), warm tungsten spotlight (`#F5A623`), subtle film grain overlay, `'Cinzel'` & `'Instrument Serif'`.
- **Vocabulary Mapping:** Members → `STARRING CAST`, Story → `PLOT SYNOPSIS`, Achievements → `FESTIVAL LAURELS`.
- **Signature Playable Toy ("Interactive Cinema Clapperboard & 3D Posters"):**
  - Top-right clickable **Film Clapperboard (`SCENE 01 / TAKE 04`)**: clicking snaps the hinged top clapper arm shut with a visual camera flash and toggles between **Director's Spotlight View** (dramatic pull-quote & synopsis) and **Full Billing Posters**.
  - Vertical movie-poster cards with mouse-tracking 3D tilt (`"STARRING AS..."`). Clicking a poster opens a **Director's Cut Dossier** showing their signature scene and stat bars.

### Universe 4: `🏛️ Kabinet Pemerintah` (`src/themes/KabinetTheme.tsx`) — **Official State Decree**
- **Art Direction:** Archival state parchment (`#F4EFE6`), deep state navy (`#162447`), official crimson ink (`#A61C1C`), double-ruled Kop Surat borders, geometric state emblem, `'Instrument Serif'` + `'IBM Plex Mono'`.
- **Vocabulary Mapping:** Members → `DEWAN MENTERI & EKSEKUTIF`, Story → `LEMBARAN NEGARA & MANDAT`, Achievements → `PIAGAM PENGHARGAAN`.
- **Signature Playable Toy ("Stempel Resmi / Official Ink Stamp"):**
  - Features a tactile stamp action button: `BUBUHKAN STEMPEL RESMI`.
  - Clicking slams a bold circular crimson ink stamp (`DISAHKAN — ARSIP NEGARA 2026`) onto the upper-right corner of the decree using a spring-physics slam animation (`scale: 2.2 -> 1`, slight rotation).
  - Clicking any minister card unfolds their sealed **Surat Keputusan (SK)** folder revealing their `skNumber` and `mandate`.

### Universe 5: `🕵️ Classified Dossier` (`src/themes/DossierTheme.tsx`) — **Scattered Intelligence Desk**
- **Art Direction:** Manila intelligence folder (`#E5DEC9`), dark charcoal folder tabs (`#232320`), typewriter monospace (`IBM Plex Mono`), crimson `TOP SECRET // EYES ONLY` stamps, paperclip accents.
- **Signature Playable Toy ("Click-to-Declassify Redacted Bars"):**
  - Sensitive intel on each agent card (`redactedSecret` and specialty metrics) is covered by solid black **Censorship / Redacted Bars** (`████████████`).
  - Clicking a redacted bar peels/dissolves the black censorship block with a typewriter reveal effect, accompanied by a `DECLASSIFIED` status indicator and a `RE-CLASSIFY ALL` reset button.

---

## 3. Group B: Company & Business (3 Playable Universes)

### Universe 6: `📐 The Blueprint` (`src/themes/BlueprintTheme.tsx`) — **Technical Schematic Sheet**
- **Art Direction:** Engineering vellum (`#EEF3F8`) with crisp `24px` CAD grid lines (`#CBD5E1`), Cobalt Blueprint ink (`#0047AB`), technical callout markers (`FIG. 01`, `SCALE 1:1`, `REV. B`), `'Space Mono'` + `'Plus Jakarta Sans'`.
- **Vocabulary Mapping:** Members → `LEAD ARCHITECTS`, Focus/Services → `SYSTEM ARCHITECTURE`, Achievements → `VERIFIED BENCHMARKS`.
- **Signature Playable Toy ("X-Ray / CAD Wireframe Mode Switch"):**
  - Hardware-style toggle switch in the header: `VIEW: RENDERED` vs `VIEW: CAD WIREFRAME`.
  - Flipping to **CAD Wireframe Mode** transforms the stage into deep blueprint blue (`#0A2540`) with glowing white/cyan technical lines, revealing hidden dimension measurements, coordinate axes, and system node wiring between services and architects.

### Universe 7: `🚀 Mission Control` (`src/themes/MissionControlTheme.tsx`) — **Multi-Monitor Telemetry Deck**
- **Art Direction:** Aerospace command center (`#0F172A`), crisp slate borders (`#334155`), radar emerald (`#10B981`) and telemetry amber (`#F59E0B`), `'Space Mono'` + `'Plus Jakarta Sans'`.
- **Vocabulary Mapping:** Members → `COCKPIT & GROUND CREW`, Focus/Services → `FLIGHT PLAN & PAYLOADS`, Milestones → `MISSION LOG`.
- **Signature Playable Toy ("Interactive Telemetry & Flight Plan Console"):**
  - Interactive **Flight Plan Node Track** connecting the company's 3 core services/capabilities (`PHASE 01` → `PHASE 02` → `PHASE 03`).
  - Clicking any phase node updates a live **Telemetry Diagnostic Readout** panel and highlights the responsible crew member (`callsign` & `station`) on duty.

### Universe 8: `📰 Business Press` (`src/themes/BusinessPressTheme.tsx`) — **Swiss Editorial Broadsheet**
- **Art Direction:** High-craft editorial newsprint (`#F6F4EF`), carbon black ink (`#121212`), International Vermilion (`#D9381E`), Swiss `1px` hairline dividers, `'Instrument Serif'` with classic Drop Cap first letters.
- **Vocabulary Mapping:** 4 interactive magazine chapters (`01 COVER STORY`, `02 LEADERSHIP`, `03 CHRONOLOGY`, `04 PRESS PASS`).
- **Signature Playable Toy ("Interactive Chapter Reader & Tear-Off Press Pass"):**
  - Sliding `layoutId` underline across the 4 editorial chapters, clickable horizontal chronology timeline with footnotes, and a **Shareable Press Pass** ticket (`shyt.press/<slug>`) with a working one-click `COPY LINK` button and confirmation state.
