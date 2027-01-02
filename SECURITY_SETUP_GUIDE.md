# PRIVATE STUDY VAULT — Security System 2.0 Setup Guide

This guide transforms **SH1222 Engineering Chemistry & ME1308 Mechanical Measurements** into an **owner-only protected workspace** using **Cloudflare Access (One-Time PIN Email Verification) + Worker-side RS256 JWT verification + fail-closed Service Worker + native Android `BiometricPrompt`**.

> **Important Security Principle:** A client-side JavaScript password popup is **never** real authentication. Every request (`/`, `/index.html`, `/download.html`, `/data/*.js`, `/js/*`, `/css/*`, `/assets/*`, `/downloads/*.apk`) is blocked on the **server** unless verified by Cloudflare Access **and** our Worker's cryptographic JWT check.

---

## Architecture Overview

```text
USER / PHONE PWA / DIRECT RESOURCE REQUEST
                  │
                  ▼
  [Layer 1] Cloudflare Access (sh1222-chemistry.workers.dev + Preview URLs)
            • Identity Provider: One-Time PIN (Email Verification Code)
            • Policy: ALLOW exact Owner Email ONLY (default-deny everyone else)
            • Session Duration: 8 hours (configurable)
                  │  attaches signed Cf-Access-Jwt-Assertion + CF_Authorization cookie
                  ▼
  [Layer 2] Cloudflare Worker (`src/worker.ts`, assets.runWorkerFirst = true)
            • Verifies RS256 JWT signature via Web Crypto API + Access JWKS
            • Verifies `iss`, `aud`, `exp`, `nbf` + optional `OWNER_EMAIL_SHA256` pin
            • Fails CLOSED (401/403 branded Private Study Vault page) on any error
            • Adds CSP, HSTS, X-Frame-Options: DENY, nosniff, Referrer-Policy, Permissions-Policy
            • Sets `Cache-Control: private, no-store` on protected HTML, JS, data & APK downloads
            • APIs: `/api/session`, `/api/logout`, `/api/auth/health`, `/api/passkeys/*` (501 Phase 2)
                  │
                  ▼
  [Layer 3] Protected Static Assets + Fail-Closed Service Worker (`sw.js`)
            • SW NEVER precaches `/data/*.js`, HTML, JS, or `/downloads/*.apk`
            • Clears all caches on Logout / Lock while keeping local study progress
                  │
                  ▼
  [Layer 4] Client Session UI (`js/vault-security.js`) & Native Android (`BiometricPrompt`)
            • Web: Security Status modal, Manual Lock, Logout & session-expiry overlay
            • Android APK: OS-level Fingerprint/Face/PIN (`BiometricPrompt`) + `FLAG_SECURE` + `allowBackup="false"`
```

---

## A. Automated Code Changes Already Completed Locally

| File | Purpose |
|---|---|
| `src/worker.ts` | Fail-closed Cloudflare Access JWT verifier (RS256 + JWKS), hardened security headers, `/api/session`, `/api/logout`, `/api/auth/health`, honest `501` `/api/passkeys/*`, blocks private repo filenames |
| `cloudflare.config.ts` | Reuses existing Worker `sh1222-chemistry`, adds `entrypoint: ./src/worker.ts`, `assets.runWorkerFirst: true`, `env.ASSETS`, keeps `observability` logs & traces enabled |
| `tools/sw.template.js` & `tools/build.js` | Fail-closed Service Worker (`study-vault-<hash>`) — caches **only** non-sensitive app icons; protected routes always hit the network & fail closed offline |
| `js/vault-security.js` & `css/vault-security.css` | Branded `PRIVATE STUDY VAULT` session UI (`🛡`, `🔒 Lock`, `Logout`), server session check, cache purge on logout |
| `index.html`, `dev_index.html`, `manifest.webmanifest` | Wired Security UI & updated manifest branding (`Private Study Vault — SH1222 & ME1308`) |
| `android-app/app/src/main/java/com/sh1222/chemistry/MainActivity.kt` | Added native Android `BiometricPrompt` (`BIOMETRIC_STRONG \| DEVICE_CREDENTIAL`), `FLAG_SECURE`, 5-min background auto-lock & `AndroidVaultBridge.lockNow()` |
| `android-app/app/src/main/AndroidManifest.xml` & `build.gradle.kts` | `allowBackup="false"`, `fullBackupContent="false"`, `androidx.biometric:biometric:1.1.0` |
| `.github/workflows/deploy-cloudflare-worker.yml` | Manual-trigger (`workflow_dispatch`) CI deployment workflow using GitHub Secrets |

### Audit of Existing `lock_app.js`
- `lock_app.js` is a **Node.js build-time AES-256-GCM + PBKDF2-HMAC-SHA256 (250,000 iter)** encryption tool — **NOT** a browser script.
- It reads `dev_index.html`, optionally bundles all 72 `data/*.js` scripts into the ciphertext, and writes an encrypted `index.html`.
- Its `localStorage` lockout is **client-side convenience only** (not server-side protection).
- Keep `lock_app.js` as an **optional encrypted offline snapshot utility**. Never commit `dev_index.html` (already in `.gitignore`).

---

## B. Manual Cloudflare Account Configuration (Zero Tokens in Chat)

### Step 1 — Sign in & Deploy the Worker Locally
```powershell
cd C:\Users\krris\Downloads\CHEMISTRY
node tools/validate.js
node tools/validate_me.js
node tools/validate_tricks.js
node tools/build.js
cf auth login
cf deploy
```
Note the deployed URL printed by `cf deploy`:
`https://sh1222-chemistry.<YOUR-SUBDOMAIN>.workers.dev`

### Step 2 — Enable Cloudflare Access (Owner-Only Email OTP)
1. Open **Cloudflare Dashboard → Zero Trust → Settings → Authentication → Login methods**.
2. Add **One-Time PIN** (free, sends a 6-digit login code by email).
3. Go to **Workers & Pages → `sh1222-chemistry` → Settings → Domains & Routes**.
4. Next to **`workers.dev`**, click **Enable Cloudflare Access**.
5. Do the **exact same** for **Preview URLs** so alternate preview links are never public!
6. Click **Manage Cloudflare Access** on the application:
   - **Session Duration:** `8 hours` *(change anytime here under **Application → Basic Information → Session Duration**).*
   - **Policy Name:** `Owner Only`
   - **Action:** `Allow`
   - **Include rule:** `Emails` → enter **your exact authorized email address only**.
   - Confirm no `Everyone`, `Bypass`, or domain-wide rules exist.
   - **Copy** your **Application Audience (AUD) Tag** and your **Team Domain** (`https://<your-team>.cloudflareaccess.com`).

### Step 3 — Set Worker Secrets (NEVER commit secrets to git!)
Compute the SHA-256 hash of your lowercase email locally (optional extra pinning):
```powershell
node -e "const c=require('crypto'); console.log(c.createHash('sha256').update('YOUR_EMAIL_LOWERCASE'.trim()).digest('hex'));"
```
Set the secrets on `sh1222-chemistry` using Wrangler secret command (since `cf` routes single-secret updates through `npx wrangler secret put`):
```powershell
npx wrangler secret put TEAM_DOMAIN --name sh1222-chemistry
# Paste: https://<your-team-name>.cloudflareaccess.com

npx wrangler secret put POLICY_AUD --name sh1222-chemistry
# Paste: <your-application-aud-tag>

npx wrangler secret put OWNER_EMAIL_SHA256 --name sh1222-chemistry
# Paste: <64-char sha256 hex of your lowercase email>
```
*(If you prefer deploying via GitHub Actions, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in **GitHub → Settings → Secrets and variables → Actions** and run `.github/workflows/deploy-cloudflare-worker.yml`.)*

---

## C. Manual GitHub Settings Configuration (Close Public Bypass!)

> **Critical:** Making the GitHub repo private **does NOT** turn off an existing GitHub Pages site by itself!

1. **Disable GitHub Pages (after verifying your protected Worker URL works):**
   - Go to **GitHub → `krish9138/CHEMISTRY-WEB-APP` → Settings → Pages**.
   - Change **Source** to **None** (or unpublish the site).
   - Remove or disable the `deploy_pages` job in `.github/workflows/build-and-deploy.yml` when ready.
2. **Make the GitHub Repository Private:**
   - Go to **Settings → General → Danger Zone → Change repository visibility → Make private**.
   - This prevents anyone from reading `data/q01.js`–`q27.js`, `data/me/*.js`, or git history directly on GitHub.
3. **Protect APK Downloads:**
   - Upload your compiled `SH1222-Chemistry.apk` only inside the protected Worker's `/downloads/` path (behind Cloudflare Access) rather than a public GitHub Release.

---

## D. Optional Phase 2: Genuine Server-Side Passkeys (WebAuthn)

Per Section 5, **no fake client-side biometric button or camera face scan** was added. To enable real Windows Hello / Touch ID / Face ID / Android Passkeys later:
1. Create a **Cloudflare D1** database (or KV namespace) storing only `{ userId, credentialId, publicKey, counter, transports }` (never biometric images/raw data!).
2. Add `@simplewebauthn/server` in `src/worker.ts` to implement:
   - `POST /api/passkeys/register/options` (server-generated random challenge, `userVerification: "required"`, requires active Cloudflare Access JWT)
   - `POST /api/passkeys/register/verify` (verifies origin, RP ID, challenge & stores public key)
   - `POST /api/passkeys/auth/options` & `POST /api/passkeys/auth/verify`
3. Keep **Cloudflare Access Email OTP** as the primary login & recovery factor.

*(Alternatively, Cloudflare Access itself can integrate WebAuthn / FIDO2 security keys through an external OIDC/SAML IdP like Google/Microsoft/GitHub if configured.)*

---

## E. Security Verification Checklist (Run After Live Deploy)

| # | Test | Expected Result | Current Status |
|---|---|---|---|
| 1 | Open production `workers.dev` URL in Incognito | Redirects to Cloudflare Access OTP login | ⏳ Pending live Cloudflare Access setup |
| 2 | Direct `/index.html` without auth | Blocked (`401` / Access login), zero content returned | ⏳ Verified locally via Worker unit tests (`scratch/test_worker_security.js`) |
| 3 | Direct `/data/q01.js` without auth | Blocked (`401`), zero plaintext question data | ⏳ Verified locally via Worker unit tests |
| 4 | Sign in with unauthorized email | Denied by Cloudflare Access policy | ⏳ Pending live deploy |
| 5 | Sign in with authorized owner email | Opens full portal (`200 OK`, hardened headers) | ⏳ Pending live deploy |
| 6 | Wait / test expired JWT | `401` Session Expired overlay, content blocked | ✅ Verified locally via Worker unit tests |
| 7 | Click **Logout** | Calls `/api/logout`, clears Cache Storage, redirects to `/cdn-cgi/access/logout` | ✅ Code wired & SW `CLEAR_PRIVATE_CACHES` tested |
| 8 | Turn off network (offline) | Fail-closed offline notice; **no** plaintext `data/*.js` served from SW | ✅ Fail-closed SW verified locally |
| 9 | Install & launch PWA | Follows same Cloudflare Access cookie & session rules | ⏳ Pending live deploy |
| 10 | All study features after auth (71 Qs, 80 SVGs, search, calc, print) | 100% preserved & functional | ✅ `validate`, `validate_me`, `validate_tricks` all pass |
| 11 | Direct `/download.html` & `/downloads/SH1222-Chemistry.apk` without auth | Blocked (`401`) | ✅ Verified locally via Worker unit tests |
| 12 | Old GitHub Pages URL (`krish9138.github.io/CHEMISTRY-WEB-APP/`) | Returns `404` after disabling Pages | ⏳ Pending manual shutdown in Step C |

---

## F. Rollback Procedure
- **Worker Rollback:** In Cloudflare Dashboard → **Workers & Pages → `sh1222-chemistry` → Deployments**, click **Rollback** to the prior version (or `cf deploy` a previous git commit).
- **Git Rollback:** `git revert <commit-sha>` preserves complete history.
- **Android Progress Safety:** Always export JSON progress (`Export / Import`) before switching APK signing keys or uninstalling.

---

## G. Honest Known Limitations
1. **Offline PWA Trade-off:** Strict fail-closed security prevents caching plaintext `data/*.js` in Cache Storage — so offline browsing is disabled on the web PWA unless you separately build an **encrypted offline vault** with `lock_app.js`.
2. **Bundled Android APK:** Files bundled inside an installed APK can still be extracted from a rooted/unlocked device by inspecting the APK zip. Native `BiometricPrompt` + `FLAG_SECURE` + `allowBackup="false"` protects normal phone usage and prevents screenshots/cloud backups. For maximum server-enforced revocation on Android too, convert `MainActivity.kt` to load the Cloudflare Access-protected `workers.dev` URL remotely instead of `WebViewAssetLoader`.
3. **Passkeys:** Currently return an honest `501 Not Implemented` placeholder until a server-side D1/KV store + `@simplewebauthn/server` are provisioned in Phase 2.
4. **Live Deploy Status:** No live Cloudflare Access policy or GitHub Pages shutdown was executed automatically here (per Section 13 Rule 12 — awaiting your explicit approval & dashboard steps).
