# CLAUDE.md — Quest to 100K (6-Month Roadmap & Gamified HTML5 Tracker)

## Project Overview
Personal 6-month (24-week) learning roadmap and interactive gamified HTML5 tracker designed to help transition from Mechanical Design Engineer (Lamphun, 20K THB) to Remote Full-Stack / AI Engineer (targeting 100K+ THB while living in Chiang Mai / Lamphun).

## Architecture & Key Files
- `ROADMAP_100K.md` — Complete 6-month (24-week) Markdown checklist covering HTML/CSS, JS Core, React+TypeScript, SQL/PostgreSQL/API, AI Engineering (LLM API + RAG), and Portfolio/Interview prep + daily English speaking drills.
- `index.html` — Static HTML5 entry point for the interactive gamified tracker (works offline directly via `file://` and ready for GitHub Pages / Firebase Hosting).
- `styles.css` — Responsive dark/light theme styles (cache-busted via `?v=`).
- `app.js` — Vanilla JS app logic: XP/Level rank system, 4 skill progress bars, daily habit tracker + consecutive streak, Pomodoro focus timer (`+15 XP`), 24-week collapsible quest cards with 1-click copyable AI Tutor Prompts, weekly notes, HTML5 Canvas confetti, Web Audio feedback, and `localStorage` + JSON Backup/Restore.
- `firebase.json` — Firebase Hosting config (ignores `CLAUDE.md`, `AGENTS.md`, `.agents/**`, and `ROADMAP_100K.md` if needed, or keeps internal rules excluded).
- `.agents/rules/auto-deploy.md` — Matching Antigravity project rules.

## Cross-AI Sync & Safe Deployment Rules
1. Before reading/editing code (when a Git remote is configured), always run `git status` and `git pull --rebase origin <branch>` (with `-c http.sslBackend=openssl` on Windows if `GIT_SSL_CAINFO` is set).
2. Before committing/deploying: run `node --check app.js`, bump `?v=YYYYMMDDx` in `index.html`, update `## Latest Status` below, and never stage `.env`, secrets, `.firebase/`, or `*.zip`.
3. Deploys are automatic: every push to `main` runs `.github/workflows/firebase-deploy.yml`, which deploys to Firebase Hosting (needs the `FIREBASE_SERVICE_ACCOUNT_ROADTO100K` repo secret). Manual `firebase.cmd deploy` is only a fallback, and never from code behind `origin`.

## Latest Status
- **Date:** 2026-12-08
- **Completed:** Created initial 6-month roadmap (`ROADMAP_100K.md`) and gamified HTML5 tracker (`index.html`, `styles.css`, `app.js` with `?v=20261207a`), configured Firebase (`roadto100k`) + GitHub (`Jittrakan-K/100k`), and deployed live. 2026-12-08: added GitHub Actions auto-deploy to Firebase on push to `main`. 2026-12-08 (`?v=20261208a`): accessibility + quick fixes (keyboard-operable week cards, labelled checkboxes/notes, aria-pressed toggles, live toasts, focus rings, AA contrast in light mode), drift-free focus timer that survives reload, favicon + meta tags, no theme flash, reduced-motion support, safer Restore.
- **Live URLs:**
  - GitHub Repo: https://github.com/Jittrakan-K/100k
  - Firebase Hosting: https://roadto100k.web.app
  - GitHub Pages (if enabled): https://jittrakan-k.github.io/100k/
- **Pending:** Plan start date / schedule tracking; installable PWA; optional cloud sync of checklist progress to Firestore (currently saved in `localStorage` with JSON Backup/Restore).
