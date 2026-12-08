# CLAUDE.md — Quest to 100K (6-Month Roadmap & Gamified HTML5 Tracker)

## Project Overview
Personal 6-month (24-week) learning roadmap and interactive gamified HTML5 tracker designed to help transition from Mechanical Design Engineer (Lamphun, 20K THB) to Remote Full-Stack / AI Engineer (targeting 100K+ THB while living in Chiang Mai / Lamphun).

## Architecture & Key Files
- `ROADMAP_100K.md` — Complete 6-month (24-week) Markdown checklist covering HTML/CSS, JS Core, React+TypeScript, SQL/PostgreSQL/API, AI Engineering (LLM API + RAG), and Portfolio/Interview prep + daily English speaking drills.
- `index.html` — Static HTML5 entry point for the interactive gamified tracker (works offline directly via `file://` and ready for GitHub Pages / Firebase Hosting).
- `styles.css` — Page styles (cache-busted via `?v=`), starting with the Hallmark stamp; loaded after `tokens.css` (every colour/font as a token, dark graphite + light paper colourways) and `base.css` (shared reset), each a `<link>`. Theme: Console (graphite in three steps, hairline panels, amber = you, blue = the calendar/timer; Host Grotesk + IBM Plex Sans Thai, Atkinson Hyperlegible Mono for figures). No literal colours outside `tokens.css`, no emoji icons, animate only `transform`/`opacity`.
- `app.js` — Vanilla JS app logic: XP/Level ranks, 24-week strip (click a tile to open that week, `#week-N` in the URL, amber bar on the current week, blue bar on the calendar week), plan start date with ahead/behind-schedule line, one-week panel (tasks, copyable AI Tutor prompt, notes), daily habits + streak + 12-week heatmap, focus timer (+15 XP for focus rounds only, minutes logged per day), 4 skill bars, optional 8-bit Web Audio (off by default), `localStorage` + JSON Backup/Restore with a last-backup reminder.
- `sw.js` + `manifest.webmanifest` + `icons/` — PWA: offline cache (network first) and install. `firestore.rules` — each account reads/writes only `users/{its uid}`.
- `firebase.json` — Firebase Hosting config (ignores `CLAUDE.md`, `AGENTS.md`, `.agents/**`, and `ROADMAP_100K.md` if needed, or keeps internal rules excluded).
- `.agents/rules/auto-deploy.md` — Matching Antigravity project rules.

## Cross-AI Sync & Safe Deployment Rules
1. Before reading/editing code (when a Git remote is configured), always run `git status` and `git pull --rebase origin <branch>` (with `-c http.sslBackend=openssl` on Windows if `GIT_SSL_CAINFO` is set).
2. Before committing/deploying: run `node --check app.js`, bump `?v=YYYYMMDDx` in `index.html`, update `## Latest Status` below, and never stage `.env`, secrets, `.firebase/`, or `*.zip`.
3. The owner wants finished work live without waiting for review: commit to `main` (or merge your PR yourself) and push, after the checks in rule 2 pass.
4. Deploys are automatic: every push to `main` runs `.github/workflows/firebase-deploy.yml`, which deploys to Firebase Hosting (needs the `FIREBASE_SERVICE_ACCOUNT_ROADTO100K` repo secret). Manual `firebase.cmd deploy` is only a fallback, and never from code behind `origin`.

## Latest Status
- **Date:** 2026-12-08
- **Completed:** Created initial 6-month roadmap (`ROADMAP_100K.md`) and gamified HTML5 tracker, configured Firebase (`roadto100k`) + GitHub (`Jittrakan-K/100k`), and deployed live. 2026-12-08: GitHub Actions auto-deploy on push to `main`; accessibility + quick fixes (`?v=20261208a`). 2026-12-08 (`?v=20261208b`): full minimal redesign (Hallmark, theme Rim) with a 24-week pixel map, plan start date + schedule tracking, habit heatmap, focus minutes log, backup reminder; removed month tabs/filters/expand-collapse and the salary ladder (it showed employer + pay publicly). Fixed: habits logged to yesterday when the tab stayed open past midnight, break timer awarding XP, "jump to current week" when everything is done, level-up fanfare after Restore, Restore crashing on malformed fields. 2026-12-08 (`?v=20261208c`): impeccable audit/critique fixes. Study day rolls over at 04:00, sound off by default, malformed backups filtered field by field, a second tab no longer overwrites progress (storage event), one tab stop on the week map, Thai headings at line-height 1.3, 44px controls on phones, pay and employer removed from rank titles and the week 22 prompt, `ROADMAP_100K.md` no longer served by Firebase. 2026-12-08 (`?v=20261208d`): Hallmark redesign, theme Console, as minimal as possible. Today's habits sit beside the rank at the top (second on phones), settings menu holds theme, sound and backup, four-figure stat row folded into one line under the strip, confetti and walker sprite removed, +XP toasts removed, resources folded into a closed details, favicon redrawn. 2026-12-08 (`?v=20261208e`): installable PWA (`manifest.webmanifest`, `icons/` drawn from the favicon, network-first `sw.js` for offline, "ติดตั้งเป็นแอป" in the settings menu) and Google sign-in + Firestore sync (`users/{uid}` = `{ data: JSON, updatedAt }`, newest change wins, offline edits merged on reconnect, theme/sound stay per device; SDK loaded from gstatic only once sync is used; rules in `firestore.rules`).
- **Live URLs:**
  - GitHub Repo: https://github.com/Jittrakan-K/100k
  - Firebase Hosting: https://roadto100k.web.app
  - GitHub Pages (if enabled): https://jittrakan-k.github.io/100k/
- **Firebase setup (done 2026-12-08):** Google sign-in enabled (public name "100K"), Firestore `(default)` in `asia-southeast1` (Spark, production mode), `firestore.rules` published from the console. The GitHub Action deploys hosting only: after editing `firestore.rules`, publish it with `firebase deploy --only firestore:rules` or paste it in the console. GitHub Pages is not an authorized sign-in domain.
- **Pending:** Un-ticking a task while another device is offline can come back on merge.
