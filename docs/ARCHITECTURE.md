# Architecture

## Components

| Part | Tech | Role |
|------|------|------|
| `android/` | Kotlin, Compose, Material 3, Hilt, Navigation | Sender app and recipient viewer |
| `web/` | React, TypeScript, Vite, Framer Motion | Browser viewer for `/m/:token` |
| `supabase/` | Postgres, Auth, Storage, Edge Functions | Data, auth, private media, server-side access rules |
| Netlify | Static hosting | Serves `web/` and `/.well-known/assetlinks.json` |
| GitHub Actions | CI | Builds the APK (and later AAB, website) |

Rule: clients never read private tables directly. All recipient access goes through Edge Functions
that validate the token hash, expiry, password, view limits and issue short-lived signed media URLs.

## Phase status

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Repo, Android skeleton, web skeleton, Supabase config, CI | Files created; first CI run pending |
| 2-10 | UI, backend, creation, links, viewer, reading mode, management, tests, release | Not started |

## Android App Links

The app declares a verified link filter for `https://<SM_LINK_HOST>/m/...`. Verification needs
`https://<SM_LINK_HOST>/.well-known/assetlinks.json` to list package `com.secretmessage.app` and the
SHA-256 fingerprint of the certificate that signed the installed APK.

- Debug APKs from CI are signed with a debug key that differs per runner, so App Links will not verify
  for them. Test links by opening them in the browser until a release keystore exists.
- In Phase 10 you generate one release keystore, read its fingerprint with
  `keytool -list -v -keystore <file>`, and put the SHA256 value in `web/public/.well-known/assetlinks.json`.
- The file currently contains a placeholder fingerprint on purpose.

## Configuration

See `.env.example`. Android reads `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SM_LINK_HOST` from Gradle
properties or environment variables at build time (CI passes them from repository Variables).
The website reads the `VITE_*` equivalents.
