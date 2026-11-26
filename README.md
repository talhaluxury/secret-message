# Secret Message

Private messages (text, photos, video, voice, documents) shared through a secret link.
Android app (Kotlin + Jetpack Compose), recipient website (React + Vite), Supabase backend.

**Status: Phase 1 (Foundation).** The project skeleton, build pipeline and configuration are in place.
Features arrive phase by phase; see `docs/ARCHITECTURE.md`.

## Repository layout

```
android/    Kotlin app (Compose, Material 3, Hilt, Navigation)
web/        React + TypeScript + Vite recipient website
supabase/   config.toml, SQL migrations, Edge Functions
docs/       Architecture and guides
.github/    GitHub Actions workflows
netlify.toml  Website hosting config (SPA redirects, security headers)
```

## Build the debug APK from your phone (no Android Studio)

1. Push this repo to GitHub (see "First upload" below).
2. Open the repo in a mobile browser (github.com, "Desktop site" if the Actions tab is hidden).
3. **Actions** > **Android Debug APK** > **Run workflow** > **Run workflow**.
4. Wait for the green check (first run is slower because nothing is cached).
5. Open the finished run, scroll to **Artifacts**, download **app-debug-apk**, unzip it, install `app-debug.apk`
   (allow "Install unknown apps" for your browser/file manager when Android asks).

If the run is red, open the failed step and share its log text; the Gradle error is at the bottom of
the **Build debug APK** or **Run unit tests** step.

Optional public settings (Repo > Settings > Secrets and variables > Actions > **Variables**):
`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SM_LINK_HOST`. Without them the app still builds and shows
"Backend: Not configured".

## First upload with Termux

```bash
termux-setup-storage
pkg install -y git unzip
cd ~ && unzip -o /sdcard/Download/secret-message.zip
cd secret-message
git init -b main
git add .
git commit -m "Phase 1: foundation"
git remote add origin https://github.com/<your-username>/secret-message.git
git push -u origin main
```

Create the empty GitHub repository first (no README/license). When Git asks for a password, paste a
GitHub personal access token (Settings > Developer settings > Personal access tokens, `repo` scope), not your account password.

## Web (local commands, optional)

```bash
cd web
npm install
npm run typecheck && npm test && npm run build
```

Netlify: connect the repo; `netlify.toml` already sets base `web`, build `npm run build`, publish `dist`.

## Security rules for this project

- Only public values (Supabase URL + anon key, link host) go into the app or website.
- The Supabase **service-role key** and signing keystore never go into the repo, app or website.
- Real values live in GitHub Actions Secrets/Variables, Netlify environment variables and Supabase.
