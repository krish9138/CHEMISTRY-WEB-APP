#!/usr/bin/env node
/**
 * lock_app.js — Client-Side AES-256-GCM + PBKDF2 Study Vault Encryptor
 * ---------------------------------------------------------------------
 * Zero external dependencies (uses Node.js built-in `crypto`, `fs`, `path`).
 *
 * Security model:
 *   1. Reads `dev_index.html` (your untouched unlocked study portal).
 *   2. By default (unless `--html-only` is passed), also inlines all
 *      `<script src="data/...">` files into the payload BEFORE encrypting
 *      so all 71 questions & trick cards are sealed inside AES-256-GCM.
 *   3. Injects a floating "🔒 Lock App" button + 30-min inactivity auto-lock
 *      timer inside the decrypted app (never modifies `dev_index.html` on disk).
 *   4. Prompts interactively (masked) for Access ID, Master Password, and
 *      6-digit PIN — NEVER hardcoded, NEVER written to disk or git.
 *   5. Derives a 256-bit key via PBKDF2-HMAC-SHA256 (250,000 iterations,
 *      random 16-byte salt) and encrypts with AES-256-GCM (random 12-byte IV).
 *   6. Writes ONLY the encrypted Base64 payload (`salt`, `iv`, `ciphertext`)
 *      into a new public `index.html` with a 2-step glassmorphic Lock Screen.
 *
 * Usage:
 *   node lock_app.js               # Encrypt dev_index.html + bundle data/*.js
 *   node lock_app.js --html-only   # Encrypt dev_index.html only
 */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const readline = require('readline');

const ROOT = __dirname;
const SRC_FILE = path.join(ROOT, 'dev_index.html');
const OUT_FILE = path.join(ROOT, 'index.html');
const ITERATIONS = 250000;
const SALT_BYTES = 16;
const IV_BYTES = 12;

const HTML_ONLY = process.argv.includes('--html-only');

// Small inline guard injected ONLY inside the encrypted payload (before </body>)
const LOCK_GUARD_SNIPPET = `
<!-- Injected by lock_app.js: Manual Lock Button & 30-Minute Inactivity Auto-Lock -->
<style>
  #vaultLockFloatBtn {
    position: fixed;
    top: 10px;
    right: 12px;
    z-index: 99999;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 999px;
    border: 1px solid rgba(255, 196, 0, 0.55);
    background: rgba(15, 23, 42, 0.92);
    color: #f8fafc;
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(8px);
    transition: transform 150ms ease, background 150ms ease, border-color 150ms ease;
  }
  #vaultLockFloatBtn:hover {
    background: #dc2626;
    border-color: #fca5a5;
    transform: translateY(-1px);
  }
  @media print {
    #vaultLockFloatBtn { display: none !important; }
  }
</style>
<button id="vaultLockFloatBtn" type="button" title="Lock Study Vault immediately" aria-label="Lock App">&#128274; Lock App</button>
<script>
(function () {
  var IDLE_MS = 30 * 60 * 1000; // 30 minutes
  var idleTimer = null;

  function lockNow() {
    try { if (idleTimer) clearTimeout(idleTimer); } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    try { window.QUESTIONS = []; window.ME_QUESTIONS = []; window.TRICKS = {}; } catch (e) {}
    window.location.reload();
  }

  function resetIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(lockNow, IDLE_MS);
  }

  var btn = document.getElementById('vaultLockFloatBtn');
  if (btn) btn.addEventListener('click', lockNow);

  ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel'].forEach(function (ev) {
    document.addEventListener(ev, resetIdle, { passive: true });
  });
  resetIdle();
})();
</script>
`;

/**
 * Inlines `<script src="data/..."></script>` tags safely into the HTML string
 * so the study content is sealed inside the AES-256-GCM ciphertext.
 */
function inlineDataScripts(html, baseDir) {
  let count = 0;
  const out = html.replace(/<script\s+src=["'](data\/[^"']+\.js)["']\s*><\/script>/gi, (full, rel) => {
    const abs = path.join(baseDir, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`Referenced data script not found: ${rel}`);
    }
    const js = fs.readFileSync(abs, 'utf8').replace(/<\/script/gi, '<\\/script');
    count++;
    return `<script>/* encrypted-bundle:${rel} */\n${js}\n</script>`;
  });
  return { html: out, count };
}

/**
 * Builds the exact combined secret passphrase string.
 * MUST match the browser Lock Screen derivation verbatim.
 */
function buildPassphrase(username, password, pin) {
  return `${String(username).trim()}\x00${String(password)}\x00${String(pin).trim()}`;
}

/**
 * Encrypts plaintext HTML using PBKDF2-HMAC-SHA256 + AES-256-GCM.
 * Returns { v, alg, kdf, iterations, salt, iv, ciphertext } with Base64 fields.
 */
function encryptHtml(plaintext, username, password, pin, iterations = ITERATIONS) {
  const salt = crypto.randomBytes(SALT_BYTES);
  const iv = crypto.randomBytes(IV_BYTES);
  const passphrase = buildPassphrase(username, password, pin);
  const key = crypto.pbkdf2Sync(Buffer.from(passphrase, 'utf8'), salt, iterations, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag(); // 16-byte authentication tag
  const ciphertextWithTag = Buffer.concat([enc, tag]);

  // Wipe key material from buffer best-effort
  key.fill(0);

  return {
    v: 1,
    alg: 'AES-256-GCM',
    kdf: 'PBKDF2-HMAC-SHA256',
    iterations,
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    ciphertext: ciphertextWithTag.toString('base64')
  };
}

/**
 * Generates the public Lock Screen `index.html` embedding ONLY the encrypted payload.
 */
function generateLockScreenHtml(payloadObj) {
  const payloadJson = JSON.stringify(payloadObj);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Private Study Vault — Authorized Access Only</title>
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#0f172a">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="assets/icon-192.png">
<link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png">
<style>
  :root {
    --bg: #0f172a;
    --bg-2: #020617;
    --card: rgba(30, 41, 59, 0.72);
    --border: rgba(148, 163, 184, 0.25);
    --accent: #38bdf8;
    --accent-2: #facc15;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --danger: #f87171;
    --ok: #4ade80;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  html, body {
    min-height: 100vh;
    background:
      radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.14), transparent 40%),
      radial-gradient(circle at 80% 80%, rgba(250, 204, 21, 0.1), transparent 45%),
      linear-gradient(160deg, var(--bg) 0%, var(--bg-2) 100%);
    color: var(--text);
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px 16px;
  }
  .file-warn {
    display: none;
    max-width: 440px;
    width: 100%;
    margin-bottom: 14px;
    padding: 12px 14px;
    border-radius: 12px;
    background: rgba(180, 83, 9, 0.22);
    border: 1px solid rgba(251, 191, 36, 0.55);
    color: #fde68a;
    font-size: 0.85rem;
    line-height: 1.5;
  }
  .file-warn.show { display: block; }
  .vault-card {
    width: 100%;
    max-width: 440px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px 24px 24px;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transition: border-color 200ms ease, transform 200ms ease;
  }
  .vault-card.shake {
    animation: vaultShake 380ms cubic-bezier(.36,.07,.19,.97) both;
    border-color: rgba(248, 113, 113, 0.75);
  }
  @keyframes vaultShake {
    10%, 90% { transform: translateX(-2px); }
    20%, 80% { transform: translateX(4px); }
    30%, 50%, 70% { transform: translateX(-7px); }
    40%, 60% { transform: translateX(7px); }
  }
  .shield-wrap {
    width: 64px;
    height: 64px;
    margin: 0 auto 14px;
    border-radius: 18px;
    background: linear-gradient(145deg, rgba(56, 189, 248, 0.2), rgba(250, 204, 21, 0.14));
    border: 1px solid rgba(56, 189, 248, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 24px rgba(56, 189, 248, 0.22);
  }
  h1 {
    font-size: 1.24rem;
    text-align: center;
    font-weight: 700;
    letter-spacing: -0.01em;
    margin-bottom: 4px;
  }
  .subtitle {
    text-align: center;
    font-size: 0.85rem;
    color: var(--muted);
    margin-bottom: 18px;
  }
  .steps {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
  }
  .step-pill {
    flex: 1;
    text-align: center;
    font-size: 0.74rem;
    font-weight: 700;
    padding: 6px 8px;
    border-radius: 999px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(15, 23, 42, 0.45);
    transition: all 180ms ease;
  }
  .step-pill.active {
    color: #020617;
    background: var(--accent);
    border-color: var(--accent);
  }
  .step-pill.done {
    color: var(--ok);
    border-color: rgba(74, 222, 128, 0.45);
    background: rgba(74, 222, 128, 0.12);
  }
  .field { margin-bottom: 14px; }
  label {
    display: block;
    font-size: 0.8rem;
    font-weight: 600;
    color: #cbd5e1;
    margin-bottom: 6px;
  }
  .input-wrap { position: relative; display: flex; align-items: center; }
  input[type="text"],
  input[type="password"] {
    width: 100%;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: rgba(15, 23, 42, 0.8);
    color: var(--text);
    font-size: 0.96rem;
    outline: none;
    transition: border-color 160ms ease, box-shadow 160ms ease;
  }
  input[type="password"], #passwordInput { padding-right: 46px; }
  input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.24);
  }
  input:disabled { opacity: 0.55; cursor: not-allowed; }
  .eye-btn {
    position: absolute;
    right: 8px;
    width: 34px;
    height: 34px;
    border: none;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .eye-btn:hover { color: var(--text); background: rgba(255, 255, 255, 0.08); }
  .pin-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 8px;
    margin: 8px 0 18px;
  }
  .pin-box {
    width: 100%;
    height: 52px;
    text-align: center;
    font-size: 1.35rem;
    font-weight: 700;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: rgba(15, 23, 42, 0.85);
    color: var(--accent-2);
    outline: none;
    transition: border-color 160ms ease, box-shadow 160ms ease;
  }
  .pin-box:focus {
    border-color: var(--accent-2);
    box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.24);
  }
  .btn {
    width: 100%;
    min-height: 46px;
    border: none;
    border-radius: 12px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 150ms ease, opacity 150ms ease, box-shadow 150ms ease;
  }
  .btn-primary {
    background: linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);
    color: #020617;
    box-shadow: 0 8px 22px rgba(56, 189, 248, 0.3);
  }
  .btn-primary:hover:not(:disabled) { transform: translateY(-1px); }
  .btn-secondary {
    margin-top: 8px;
    background: rgba(148, 163, 184, 0.14);
    color: #cbd5e1;
    border: 1px solid var(--border);
  }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .msg {
    min-height: 22px;
    margin-top: 12px;
    text-align: center;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--danger);
  }
  .msg.ok { color: var(--ok); }
  .msg.info { color: var(--accent); }
  .spinner-wrap {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 12px;
    font-size: 0.88rem;
    color: var(--accent);
    font-weight: 600;
  }
  .spinner-wrap.show { display: flex; }
  .spinner {
    width: 18px;
    height: 18px;
    border: 2.5px solid rgba(56, 189, 248, 0.25);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .vault-foot {
    margin-top: 18px;
    padding-top: 12px;
    border-top: 1px solid rgba(148, 163, 184, 0.16);
    text-align: center;
    font-size: 0.72rem;
    color: var(--muted);
  }
  .step-pane { display: none; }
  .step-pane.active { display: block; }
  @media (max-width: 380px) {
    .vault-card { padding: 22px 16px 20px; }
    .pin-box { height: 46px; font-size: 1.15rem; }
  }
</style>
</head>
<body>

<div class="file-warn" id="fileWarn">
  <strong>&#9888; Insecure <code>file://</code> URL Detected:</strong>
  Browser Web Crypto decryption requires <strong>HTTPS</strong> (GitHub Pages) or <strong>http://localhost</strong>.
  Run a local server (e.g. <code>npx serve .</code> or <code>python -m http.server 8000</code>) to unlock locally.
</div>

<main class="vault-card" id="vaultCard" aria-label="Private Study Vault Login">
  <div class="shield-wrap" aria-hidden="true">
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <rect x="9" y="11" width="6" height="5" rx="1" stroke="#facc15"/>
      <path d="M10 11V9a2 2 0 1 1 4 0v2" stroke="#facc15"/>
    </svg>
  </div>

  <h1>Private Study Vault — Authorized Access Only</h1>
  <p class="subtitle">AES-256-GCM Encrypted &bull; PBKDF2-HMAC-SHA256 Verification</p>

  <div class="steps" aria-hidden="true">
    <div class="step-pill active" id="pill1">1. ID &amp; Password</div>
    <div class="step-pill" id="pill2">2. 6-Digit PIN</div>
  </div>

  <form id="step1Form" class="step-pane active" autocomplete="off">
    <div class="field">
      <label for="usernameInput">Access ID (Username)</label>
      <input id="usernameInput" type="text" autocomplete="username" placeholder="Enter your Access ID" required>
    </div>
    <div class="field">
      <label for="passwordInput">Master Password</label>
      <div class="input-wrap">
        <input id="passwordInput" type="password" autocomplete="current-password" placeholder="Enter your Master Password" required>
        <button type="button" class="eye-btn" id="eyeBtn" aria-label="Show or hide password" title="Toggle password visibility">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
    </div>
    <button type="submit" class="btn btn-primary" id="continueBtn">Continue to PIN &rarr;</button>
  </form>

  <form id="step2Form" class="step-pane" autocomplete="off">
    <div class="field">
      <label>Enter 6-Digit Security PIN</label>
      <div class="pin-row" id="pinRow">
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 1" required>
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 2" required>
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 3" required>
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 4" required>
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 5" required>
        <input class="pin-box" type="password" inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="PIN digit 6" required>
      </div>
    </div>
    <button type="submit" class="btn btn-primary" id="unlockBtn">&#128275; Decrypt &amp; Unlock Vault</button>
    <button type="button" class="btn btn-secondary" id="backBtn">&larr; Edit ID / Password</button>
  </form>

  <div class="spinner-wrap" id="spinnerWrap" role="status">
    <div class="spinner"></div>
    <span>Decrypting Vault...</span>
  </div>

  <div class="msg" id="statusMsg" role="alert" aria-live="polite"></div>

  <div class="vault-foot">
    Protected client-side with native Web Crypto API &bull; No passwords stored on device
  </div>
</main>

<script id="vaultPayload" type="application/json">${payloadJson}</script>
<script>
(function () {
  'use strict';

  var LOCK_KEY = 'vault_lockout_v1';
  var payload = JSON.parse(document.getElementById('vaultPayload').textContent);

  var card = document.getElementById('vaultCard');
  var step1Form = document.getElementById('step1Form');
  var step2Form = document.getElementById('step2Form');
  var pill1 = document.getElementById('pill1');
  var pill2 = document.getElementById('pill2');
  var usernameInput = document.getElementById('usernameInput');
  var passwordInput = document.getElementById('passwordInput');
  var eyeBtn = document.getElementById('eyeBtn');
  var pinBoxes = Array.prototype.slice.call(document.querySelectorAll('.pin-box'));
  var continueBtn = document.getElementById('continueBtn');
  var unlockBtn = document.getElementById('unlockBtn');
  var backBtn = document.getElementById('backBtn');
  var spinnerWrap = document.getElementById('spinnerWrap');
  var statusMsg = document.getElementById('statusMsg');

  var countdownTimer = null;

  if (location.protocol === 'file:') {
    document.getElementById('fileWarn').classList.add('show');
  }

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function readLockState() {
    try {
      var raw = localStorage.getItem(LOCK_KEY);
      if (!raw) return { fails: 0, lockedUntil: 0 };
      var obj = JSON.parse(raw);
      return {
        fails: Number(obj.fails) || 0,
        lockedUntil: Number(obj.lockedUntil) || 0
      };
    } catch (e) {
      return { fails: 0, lockedUntil: 0 };
    }
  }

  function writeLockState(st) {
    try { localStorage.setItem(LOCK_KEY, JSON.stringify(st)); } catch (e) {}
  }

  function setDisabled(dis) {
    usernameInput.disabled = dis;
    passwordInput.disabled = dis;
    continueBtn.disabled = dis;
    unlockBtn.disabled = dis;
    backBtn.disabled = dis;
    pinBoxes.forEach(function (b) { b.disabled = dis; });
  }

  function showMsg(text, cls) {
    statusMsg.className = 'msg' + (cls ? ' ' + cls : '');
    statusMsg.textContent = text || '';
  }

  function shakeCard() {
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }

  function goToStep(n) {
    if (n === 1) {
      step1Form.classList.add('active');
      step2Form.classList.remove('active');
      pill1.className = 'step-pill active';
      pill2.className = 'step-pill';
      setTimeout(function () { try { passwordInput.focus(); } catch (e) {} }, 40);
    } else {
      step1Form.classList.remove('active');
      step2Form.classList.add('active');
      pill1.className = 'step-pill done';
      pill2.className = 'step-pill active';
      setTimeout(function () { try { pinBoxes[0].focus(); } catch (e) {} }, 40);
    }
  }

  function clearPinBoxes() {
    pinBoxes.forEach(function (b) { b.value = ''; });
  }

  function getPinValue() {
    return pinBoxes.map(function (b) { return b.value; }).join('');
  }

  function checkLockoutCountdown() {
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    var st = readLockState();
    var remainingMs = st.lockedUntil - Date.now();
    if (remainingMs <= 0) {
      setDisabled(false);
      return false;
    }
    setDisabled(true);
    var renderTick = function () {
      var left = Math.ceil((readLockState().lockedUntil - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        setDisabled(false);
        showMsg('');
        return;
      }
      var mins = Math.floor(left / 60);
      var secs = left % 60;
      var fmt = mins > 0 ? (mins + 'm ' + (secs < 10 ? '0' : '') + secs + 's') : (secs + 's');
      showMsg('Too many failed attempts. Locked for ' + fmt + '.');
    };
    renderTick();
    countdownTimer = setInterval(renderTick, 1000);
    return true;
  }

  function registerFailure() {
    var st = readLockState();
    st.fails = (st.fails || 0) + 1;
    if (st.fails >= 6) {
      st.lockedUntil = Date.now() + 5 * 60 * 1000; // 5 minutes
    } else if (st.fails >= 3) {
      st.lockedUntil = Date.now() + 60 * 1000; // 60 seconds
    }
    writeLockState(st);
    shakeCard();
    clearPinBoxes();
    if (!checkLockoutCountdown()) {
      showMsg('Access Denied — Invalid credentials');
      goToStep(1);
    }
  }

  eyeBtn.addEventListener('click', function () {
    passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.focus();
  });

  // Smooth PIN input navigation + numeric filter + paste support
  pinBoxes.forEach(function (box, idx) {
    box.addEventListener('input', function () {
      var v = box.value.replace(/\\D/g, '');
      box.value = v.slice(-1);
      if (box.value && idx < pinBoxes.length - 1) pinBoxes[idx + 1].focus();
    });
    box.addEventListener('keydown', function (ev) {
      if (ev.key === 'Backspace' && !box.value && idx > 0) {
        pinBoxes[idx - 1].focus();
      }
    });
    box.addEventListener('paste', function (ev) {
      var pasted = (ev.clipboardData || window.clipboardData).getData('text') || '';
      var digits = pasted.replace(/\\D/g, '').slice(0, 6);
      if (!digits) return;
      ev.preventDefault();
      for (var i = 0; i < 6; i++) pinBoxes[i].value = digits[i] || '';
      pinBoxes[Math.min(digits.length, 5)].focus();
    });
  });

  // Step 1 submits locally to Step 2 WITHOUT leaking whether ID/password is correct
  step1Form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (checkLockoutCountdown()) return;
    if (!usernameInput.value.trim() || !passwordInput.value) {
      showMsg('Enter both Access ID and Master Password.');
      return;
    }
    showMsg('');
    goToStep(2);
  });

  backBtn.addEventListener('click', function () {
    if (checkLockoutCountdown()) return;
    showMsg('');
    goToStep(1);
  });

  step2Form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (checkLockoutCountdown()) return;

    var pin = getPinValue();
    if (!/^\\d{6}$/.test(pin)) {
      shakeCard();
      showMsg('Enter all 6 digits of your Security PIN.');
      return;
    }

    if (!window.crypto || !window.crypto.subtle) {
      showMsg('Web Crypto API unavailable. Open over HTTPS or http://localhost.');
      return;
    }

    var username = usernameInput.value.trim();
    var password = passwordInput.value;
    var secretStr = username + '\\x00' + password + '\\x00' + pin;

    setDisabled(true);
    showMsg('');
    spinnerWrap.classList.add('show');

    // Yield one frame so the spinner visibly paints before PBKDF2 runs
    await new Promise(function (r) { setTimeout(r, 40); });

    try {
      var enc = new TextEncoder();
      var baseKey = await window.crypto.subtle.importKey(
        'raw',
        enc.encode(secretStr),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
      );
      var aesKey = await window.crypto.subtle.deriveKey(
        {
          name: 'PBKDF2',
          salt: b64ToBytes(payload.salt),
          iterations: payload.iterations,
          hash: 'SHA-256'
        },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      var plainBuf = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64ToBytes(payload.iv), tagLength: 128 },
        aesKey,
        b64ToBytes(payload.ciphertext)
      );

      // Clear lockout record on valid decryption (never store credentials!)
      writeLockState({ fails: 0, lockedUntil: 0 });
      usernameInput.value = '';
      passwordInput.value = '';
      clearPinBoxes();

      var decryptedHtml = new TextDecoder('utf-8').decode(plainBuf);
      spinnerWrap.classList.remove('show');
      document.open();
      document.write(decryptedHtml);
      document.close();
    } catch (err) {
      spinnerWrap.classList.remove('show');
      setDisabled(false);
      registerFailure();
    }
  });

  // Initialize lockout check on page load (persists across refresh!)
  checkLockoutCountdown();
})();
</script>
</body>
</html>
`;
}

/* ==================== Interactive Masked Terminal Prompts ==================== */
function askHidden(promptText) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    process.stdout.write(promptText);
    rl.stdoutMuted = true;
    const origWrite = rl._writeToOutput.bind(rl);
    rl._writeToOutput = function (s) {
      if (rl.stdoutMuted && s !== '\r\n' && s !== '\n') process.stdout.write('*');
      else origWrite(s);
    };
    rl.question('', answer => {
      rl.stdoutMuted = false;
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

function askVisible(promptText) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(promptText, answer => {
      rl.close();
      resolve(answer);
    });
  });
}

async function main() {
  if (!fs.existsSync(SRC_FILE)) {
    console.error(`Missing ${SRC_FILE}. Move your unlocked index.html to dev_index.html first.`);
    process.exit(1);
  }

  console.log('\n======================================================');
  console.log('  SH1222 & ME1308 Study Vault Encryptor (AES-256-GCM)');
  console.log('======================================================');
  console.log(`Source : dev_index.html (${HTML_ONLY ? 'HTML only' : 'HTML + bundled data/*.js'})`);
  console.log(`Output : index.html (public Lock Screen + ciphertext)\n`);

  const username = (await askVisible('Set Access ID (Username)     : ')).trim();
  if (!username) {
    console.error('Access ID cannot be empty.');
    process.exit(1);
  }

  const password = await askHidden('Set Master Password (hidden) : ');
  if (password.length < 8) {
    console.error('Password must be at least 8 characters for strong PBKDF2 protection.');
    process.exit(1);
  }
  const password2 = await askHidden('Confirm Master Password      : ');
  if (password !== password2) {
    console.error('Passwords do not match. Aborting.');
    process.exit(1);
  }

  const pin = (await askHidden('Set 6-Digit PIN (hidden)     : ')).trim();
  if (!/^\d{6}$/.test(pin)) {
    console.error('PIN must be exactly 6 numeric digits (0-9).');
    process.exit(1);
  }
  const pin2 = (await askHidden('Confirm 6-Digit PIN          : ')).trim();
  if (pin !== pin2) {
    console.error('PINs do not match. Aborting.');
    process.exit(1);
  }

  let html = fs.readFileSync(SRC_FILE, 'utf8');
  let bundledCount = 0;
  if (!HTML_ONLY) {
    const res = inlineDataScripts(html, ROOT);
    html = res.html;
    bundledCount = res.count;
  }

  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${LOCK_GUARD_SNIPPET}\n</body>`);
  } else {
    html += LOCK_GUARD_SNIPPET;
  }

  console.log('\nDeriving 256-bit key (PBKDF2-HMAC-SHA256, 250,000 iterations)...');
  const payload = encryptHtml(html, username, password, pin);
  const lockedHtml = generateLockScreenHtml(payload);
  fs.writeFileSync(OUT_FILE, lockedHtml, 'utf8');

  const sizeKb = (Buffer.byteLength(lockedHtml, 'utf8') / 1024).toFixed(1);
  console.log(`SUCCESS! Encrypted index.html generated (${sizeKb} KB).`);
  if (!HTML_ONLY) console.log(`Bundled & encrypted ${bundledCount} data/*.js scripts inside the ciphertext.`);
  console.log('dev_index.html remains untouched & gitignored locally.');
  console.log('ZERO plaintext passwords or PINs were saved anywhere.\n');
}

// Export helpers for automated round-trip testing without modifying index.html
if (require.main === module) {
  main().catch(err => {
    console.error('Encryption failed:', err.message);
    process.exit(1);
  });
} else {
  module.exports = { inlineDataScripts, encryptHtml, generateLockScreenHtml, LOCK_GUARD_SNIPPET, ITERATIONS };
}
