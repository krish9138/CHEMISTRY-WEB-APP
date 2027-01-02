/* SH1222 & ME1308 — PRIVATE STUDY VAULT (Security System 2.0)
 * Lightweight client session UI (NO fake authentication, NO credentials in localStorage).
 * Enforces server-verified session check against `/api/session` on Cloudflare Workers,
 * displays a sleek session-expired overlay on 401/403, and provides manual Lock + Logout.
 */
(function () {
  'use strict';

  var isWebOrigin =
    (location.protocol === 'https:' || location.protocol === 'http:') &&
    location.hostname !== 'appassets.androidplatform.net';

  var sessionInfo = null;
  var sessionTimer = null;

  function purgeCachesAndMemory() {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage('CLEAR_PRIVATE_CACHES');
      }
    } catch (e) {}
    try {
      if (window.caches && caches.keys) {
        caches.keys().then(function (keys) {
          keys.forEach(function (k) { caches.delete(k); });
        }).catch(function () {});
      }
    } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    try { window.QUESTIONS = []; window.ME_QUESTIONS = []; window.TRICKS = {}; } catch (e) {}
  }

  function showVaultOverlay(title, message, statusLabel) {
    var existing = document.getElementById('vaultSessionOverlay');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.id = 'vaultSessionOverlay';
    el.className = 'vault-overlay';
    el.setAttribute('role', 'alertdialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML =
      '<div class="vault-overlay-card">' +
      '<div class="vault-shield">' +
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffc400" stroke-width="2">' +
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
      '<rect x="9" y="11" width="6" height="5" rx="1" stroke="#38bdf8"/>' +
      '<path d="M10 11V9a2 2 0 1 1 4 0v2" stroke="#38bdf8"/>' +
      '</svg>' +
      '</div>' +
      '<h2>PRIVATE STUDY VAULT</h2>' +
      '<p class="vault-sub">AUTHORIZED OWNER ACCESS ONLY</p>' +
      '<div class="vault-badge">' + statusLabel + '</div>' +
      '<p class="vault-msg"><strong>' + title + '</strong><br>' + message + '</p>' +
      '<a class="vault-btn-primary" href="./">Continue with Email Verification</a>' +
      '<a class="vault-btn-secondary" href="/cdn-cgi/access/logout">Return to Login</a>' +
      '<p class="vault-note">Your non-sensitive local study progress stays preserved.</p>' +
      '</div>';
    document.body.appendChild(el);
    document.body.classList.add('vault-locked');
  }

  function lockOrLogout(isLogout) {
    purgeCachesAndMemory();
    if (!isWebOrigin) {
      if (window.AndroidVaultBridge && window.AndroidVaultBridge.lockNow) {
        try { window.AndroidVaultBridge.lockNow(); return; } catch (e) {}
      }
      window.location.reload();
      return;
    }
    if (isLogout) {
      fetch('./api/logout', { method: 'POST', credentials: 'same-origin' })
        .catch(function () {})
        .finally(function () {
          window.location.href = '/cdn-cgi/access/logout';
        });
    } else {
      showVaultOverlay(
        'Application Locked',
        'Private caches and active content have been cleared from memory. Re-verify to resume.',
        'Locked'
      );
    }
  }

  function formatRemaining(expMs) {
    if (!expMs) return 'Active';
    var sec = Math.max(0, Math.floor((expMs - Date.now()) / 1000));
    if (sec === 0) return 'Expired';
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    return h > 0 ? h + 'h ' + m + 'm left' : m + 'm left';
  }

  function openSecurityModal() {
    var existing = document.getElementById('vaultInfoModal');
    if (existing) existing.remove();
    var modal = document.createElement('div');
    modal.id = 'vaultInfoModal';
    modal.className = 'modal-bg open';
    modal.onclick = function (e) { if (e.target === modal) modal.remove(); };
    var statusText = !isWebOrigin
      ? (location.hostname === 'appassets.androidplatform.net'
          ? 'Android Native BiometricPrompt'
          : 'Local / Offline Preview')
      : (sessionInfo && sessionInfo.authenticated
          ? 'Cloudflare Access (' + (sessionInfo.emailHint || 'owner') + ')'
          : 'Unverified');
    var expText = sessionInfo && sessionInfo.expiresAt ? formatRemaining(sessionInfo.expiresAt) : '—';

    modal.innerHTML =
      '<div class="modal-card modal-narrow">' +
      '<div class="modal-head">' +
      '<strong>&#128737; Vault Security Status</strong>' +
      '<button class="modal-close" onclick="this.closest(\'.modal-bg\').remove()">&#10005; Close</button>' +
      '</div>' +
      '<div class="vault-info-grid">' +
      '<div><span>Protection Layer</span><strong>' + statusText + '</strong></div>' +
      '<div><span>Session Remaining</span><strong>' + expText + '</strong></div>' +
      '<div><span>Email OTP</span><strong>Primary (8h default)</strong></div>' +
      '<div><span>Passkeys / WebAuthn</span><strong>Optional Phase 2 (server D1/KV)</strong></div>' +
      '</div>' +
      '<p style="font-size:0.84rem;color:var(--muted);margin:12px 0;">Your application is protected by server-side authentication. No passwords or tokens are stored in browser storage.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button class="action-btn" id="vaultModalLockBtn">&#128274; Lock Application</button>' +
      '<button class="action-btn" style="border-color:var(--warn);color:var(--warn);" id="vaultModalLogoutBtn">&#9099; Logout &amp; Clear Caches</button>' +
      '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.querySelector('#vaultModalLockBtn').addEventListener('click', function () {
      modal.remove();
      lockOrLogout(false);
    });
    modal.querySelector('#vaultModalLogoutBtn').addEventListener('click', function () {
      modal.remove();
      lockOrLogout(true);
    });
  }

  function mountControls() {
    if (document.getElementById('vaultControlsBar')) return;
    var bar = document.createElement('div');
    bar.id = 'vaultControlsBar';
    bar.className = 'vault-controls-bar';
    bar.innerHTML =
      '<button type="button" class="vault-pill-btn" id="vaultStatusBtn" title="Security Status">&#128737;</button>' +
      '<button type="button" class="vault-pill-btn" id="vaultLockBtn" title="Lock Application">&#128274; Lock</button>' +
      '<button type="button" class="vault-pill-btn vault-pill-danger" id="vaultLogoutBtn" title="Logout &amp; clear private caches">Logout</button>';
    document.body.appendChild(bar);
    document.getElementById('vaultStatusBtn').addEventListener('click', openSecurityModal);
    document.getElementById('vaultLockBtn').addEventListener('click', function () { lockOrLogout(false); });
    document.getElementById('vaultLogoutBtn').addEventListener('click', function () { lockOrLogout(true); });
  }

  function checkServerSession() {
    if (!isWebOrigin) return;
    fetch('./api/session', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (res) {
        if (res.status === 401 || res.status === 403) {
          purgeCachesAndMemory();
          showVaultOverlay(
            'Session Expired',
            'Your Cloudflare Access session is no longer valid. Sign in again to access this private study workspace.',
            'Authentication Required'
          );
          return null;
        }
        var ct = res.headers.get('Content-Type') || '';
        if (!res.ok || !ct.includes('application/json')) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.authenticated) return;
        sessionInfo = data;
      })
      .catch(function () {
        // Leave existing offline notice to Service Worker (fail-closed on protected requests)
      });
  }

  window.VaultSecurity = {
    lock: function () { lockOrLogout(false); },
    logout: function () { lockOrLogout(true); },
    openStatus: openSecurityModal,
    refreshSession: checkServerSession
  };

  window.addEventListener('DOMContentLoaded', function () {
    mountControls();
    checkServerSession();
    if (isWebOrigin) {
      sessionTimer = setInterval(checkServerSession, 5 * 60 * 1000); // re-check every 5 min
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) checkServerSession();
      });
    }
  });
})();
