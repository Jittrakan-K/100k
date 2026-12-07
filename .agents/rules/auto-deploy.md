# Auto-Deploy & Cross-AI Sync Rules

1. **Pre-Work Sync:** When a Git remote (`origin`) is configured, run `git status` and `git pull --rebase origin <branch>` before reading or editing code (on Windows with `GIT_SSL_CAINFO`, pass `-c http.sslBackend=openssl`). Never edit or deploy from commits behind `origin`.
2. **Project Context:** Always read root `CLAUDE.md` for architecture and latest status, and update `## Latest Status` in `CLAUDE.md` before pushing meaningful changes.
3. **Verify & Hygiene:** Run `node --check app.js`, bump `?v=YYYYMMDDx` cache-busting strings in `index.html` when editing `styles.css` or `app.js`, and never stage `.firebase/`, `*.zip`, `.env`, or secrets.
4. **Strict Deploy Order:** Push to GitHub (`git push origin <branch>`) FIRST. Only after push succeeds, run `firebase.cmd deploy` on Windows (if `.firebaserc` is configured). Ensure `CLAUDE.md`, `AGENTS.md`, and `.agents/**` remain in `firebase.json` `hosting.ignore`.
