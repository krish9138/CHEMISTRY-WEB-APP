# SH1222 Chemistry — Mobile App & Website Publishing Guide

Your project now supports **three ways** for students to open or download the application onto their phones:
1. **Browser Website Link (`index.html` & `download.html`)** — instant access on Android, iPhone, Windows, and Mac.
2. **1-Tap Phone App Install (PWA via `manifest.webmanifest` + `sw.js`)** — installs straight to Android & iOS home screens with full **100% offline study mode** (no Play Store or App Store needed).
3. **Native Android App Wrapper (`android-app/`)** — standalone Kotlin WebView project bundling all 27 answers, SVGs, flashcards, quizzes, Lime-Soda calculator, and PDF/PNG export offline inside `SH1222-Chemistry.apk`.

---

## Option 1: Fastest Live Link + Phone PWA Install (60 Seconds, Zero CLI Setup)
1. Go to **[Netlify Drop](https://app.netlify.com/drop)** (or **Cloudflare Pages** direct upload) in your browser.
2. Drag and drop this entire `CHEMISTRY` folder (`index.html`, `download.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `data/`, `assets/`).
3. You immediately receive a free **`https://...` shareable link**!
   - Open `https://your-site.netlify.app/download.html` for the app download/landing website, or `.../index.html` to launch directly.
   - **Android Chrome:** Tap **`📱 Phone App / Share` -> `Install App on This Device`** (or browser menu `⋮ -> Install app`).
   - **iPhone Safari:** Tap **Share (`⬆`) -> `Add to Home Screen`**.
   - After first load, turn off Wi-Fi/Data—the Service Worker (`sw.js`) keeps everything working 100% offline.

---

## Option 2: Automated Website + Direct `.apk` Download via GitHub (Free CI Build)
Because Java JDK and the Android SDK are not installed locally on this PC yet, this workspace includes `.github/workflows/build-and-deploy.yml`, which automatically builds **`SH1222-Chemistry.apk` in the cloud** and deploys both the website and the live `.apk` download button together on **GitHub Pages**!

1. Create an empty repository on GitHub (e.g., `sh1222-chemistry`).
2. Run inside `c:\Users\krris\Downloads\CHEMISTRY`:
   ```powershell
   git init
   git add .
   git commit -m "SH1222 Chemistry web portal, PWA, and Android wrapper"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
3. In your GitHub repository: go to **Settings -> Pages -> Source** and select **GitHub Actions**.
4. Within ~3 minutes, GitHub Actions validates all 27 questions, builds the Android `.apk`, and publishes:
   - **Study Portal:** `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`
   - **App Download Website:** `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/download.html`
   - **Direct APK Link:** `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/downloads/SH1222-Chemistry.apk`

---

## Option 3: Build the `.apk` Locally (If You Prefer Android Studio / Android CLI)
Whenever you update web content in `data/`, `css/`, or `js/`, sync the Android assets bundle first:
```powershell
node tools/sync-android-assets.js
```
Then open `android-app/` in **Android Studio** and click **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
The compiled `.apk` will appear at `android-app/app/build/outputs/apk/debug/app-debug.apk`.
Copy it to `downloads/SH1222-Chemistry.apk` if hosting manually.
