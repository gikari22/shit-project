# Panduan Perintah Bertahap untuk Google Antigravity

Gunakan 4 perintah di bawah ini secara berurutan (buka sesi chat baru untuk tiap sesi agar hemat kuota mingguan & hasil lebih detail):

## Sesi 1: Pondasi + Tema TCG & Matchday (Thinking Effort: Medium)
Baca `AGENTS.md` dan seluruh file di folder `specs/`. Kerjakan **Phase 1 dan Phase 2** saja sesuai `specs/05-TASKS.md` (setup struktur proyek, data 3 tim contoh, `TcgTheme`, dan `MatchdayTheme`). Fokus pada detail animasi sobek kemasan TCG, efek kilau holografik 3D, dan pin lapangan taktik. Pastikan `npm run build` sukses sebelum berhenti.

## Sesi 2: 3 Tema Tim Berikutnya (Thinking Effort: Medium)
Baca `AGENTS.md` dan `specs/`. Sekarang kerjakan **Phase 3** sesuai `specs/05-TASKS.md` (`EnsembleTheme`, `KabinetTheme`, dan `DossierTheme`). Pastikan setiap tema memiliki mainan interaktif yang terasa nyata (clapperboard snap, bantingan stempel merah DISAHKAN, dan klik sensor hitam redacted). Verifikasi tampilan dan build.

## Sesi 3: 3 Tema Company & Bisnis (Thinking Effort: Medium)
Baca `AGENTS.md` dan `specs/`. Lanjut kerjakan **Phase 4** sesuai `specs/05-TASKS.md` (`BlueprintTheme`, `MissionControlTheme`, dan `BusinessPressTheme`). Pastikan sakelar mode X-Ray CAD, panel telemetri Mission Control, dan Press Pass siap salin berfungsi penuh. Verifikasi build.

## Sesi 4: Live Builder & Poles Akhir (Thinking Effort: Medium -> Low untuk revisi kecil)
Baca `AGENTS.md` dan `specs/`. Kerjakan **Phase 5 dan Phase 6** sesuai `specs/05-TASKS.md`. Rakit `LiveBuilderDrawer`, sambungkan ke `adaptEntity()` agar tim kustom langsung muncul di ke-8 tema, dan rapikan responsivitas layar HP maupun desktop. Jalankan `npm run build` untuk memastikan nol error.
