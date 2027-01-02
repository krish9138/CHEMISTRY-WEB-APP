/**
 * SH1222 & ME1308 — PRIVATE STUDY VAULT (Security System 2.0)
 * Production Cloudflare Worker Gate (runs BEFORE every static asset via runWorkerFirst: true)
 *
 * Defense-in-Depth Architecture:
 *   Layer 1: Cloudflare Access (One-Time PIN email OTP, exact owner email policy, 8h session)
 *   Layer 2: This Worker independently verifies `Cf-Access-Jwt-Assertion` (or `CF_Authorization` cookie)
 *            using Web Crypto RS256 signature validation against `${TEAM_DOMAIN}/cdn-cgi/access/certs`.
 *   Layer 3: Hardened security headers + `Cache-Control: private, no-store` on all protected files.
 *   Optional: If secret `OWNER_EMAIL_SHA256` is configured, verifies lowercase email SHA-256 in constant time
 *             without ever hardcoding the owner email in source code or public config.
 *
 * Fail-closed rule: Missing config, missing token, expired token, or invalid signature ALWAYS returns 401/403.
 */

export interface Env {
  ASSETS: Fetcher;
  /** e.g. "https://your-team-name.cloudflareaccess.com" (configured as Worker secret/var) */
  TEAM_DOMAIN?: string;
  /** Cloudflare Access Application Audience (AUD) tag (configured as Worker secret/var) */
  POLICY_AUD?: string;
  /** Optional hex SHA-256 hash of lowercase trimmed owner email for extra Worker-side pinning */
  OWNER_EMAIL_SHA256?: string;
  /** Set to "true" ONLY when running local `cf dev` without Cloudflare Access in front */
  LOCAL_DEV_BYPASS?: string;
}

interface JwkWithKid extends JsonWebKey {
  kid?: string;
  alg?: string;
  use?: string;
}

interface AccessJwtPayload {
  iss?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  iat?: number;
  email?: string;
  sub?: string;
  type?: string;
}

interface JwksCacheEntry {
  teamDomain: string;
  keys: Map<string, CryptoKey>;
  fetchedAt: number;
}

const JWKS_TTL_MS = 60 * 60 * 1000; // 1 hour
const CLOCK_SKEW_SEC = 30;
let jwksCache: JwksCacheEntry | null = null;

/** Security headers compatible with existing inline scripts, styles, SVGs, PNG export & Print */
function buildSecurityHeaders(isProtectedAsset: boolean, isHtml: boolean): Headers {
  const h = new Headers();
  h.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  h.set("X-Content-Type-Options", "nosniff");
  h.set("X-Frame-Options", "DENY");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  h.set("X-Robots-Tag", "noindex, nofollow, noarchive");

  if (isHtml || isProtectedAsset) {
    h.set("Cache-Control", "private, no-store, no-cache, must-revalidate, max-age=0");
    h.set("Pragma", "no-cache");
    h.set("Expires", "0");
  }

  // Restrictive CSP compatible with existing portal (inline handlers/styles, local fonts, SVG, PNG blob/data export)
  h.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "worker-src 'self'",
      "manifest-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; ")
  );

  return h;
}

function mergeHeaders(base: Response, extra: Headers): Response {
  const headers = new Headers(base.headers);
  extra.forEach((value, key) => {
    headers.set(key, value);
  });
  return new Response(base.body, {
    status: base.status,
    statusText: base.statusText,
    headers,
  });
}

function normalizeTeamDomain(raw: string): string {
  return raw.trim().replace(/\/+$/, "");
}

function base64UrlToUint8Array(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (input.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function decodeJwtPart<T>(part: string): T {
  const bytes = base64UrlToUint8Array(part);
  const text = new TextDecoder("utf-8").decode(bytes);
  return JSON.parse(text) as T;
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  const pairs = header.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) return decodeURIComponent(pair.slice(idx + 1).trim());
  }
  return null;
}

function getAccessJwt(request: Request): string | null {
  const headerToken = request.headers.get("Cf-Access-Jwt-Assertion");
  if (headerToken && headerToken.trim()) return headerToken.trim();
  const cookieToken = readCookie(request.headers.get("Cookie"), "CF_Authorization");
  if (cookieToken && cookieToken.trim()) return cookieToken.trim();
  return null;
}

function maskEmail(email: string | undefined): string {
  if (!email || !email.includes("@")) return "authorized-owner";
  const [local, domain] = email.split("@");
  const head = local.length > 1 ? local[0] : "*";
  return `${head}***@${domain}`;
}

function constantTimeHexEqual(a: string, b: string): boolean {
  const left = a.toLowerCase();
  const right = b.toLowerCase();
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) {
    diff |= left.charCodeAt(i) ^ right.charCodeAt(i);
  }
  return diff === 0;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getJwksKeys(teamDomain: string, forceRefresh = false): Promise<Map<string, CryptoKey>> {
  const now = Date.now();
  if (
    !forceRefresh &&
    jwksCache &&
    jwksCache.teamDomain === teamDomain &&
    now - jwksCache.fetchedAt < JWKS_TTL_MS
  ) {
    return jwksCache.keys;
  }

  const certsUrl = `${teamDomain}/cdn-cgi/access/certs`;
  const res = await fetch(certsUrl, {
    headers: { Accept: "application/json" },
    cf: { cacheTtl: 3600, cacheEverything: true },
  } as RequestInit);

  if (!res.ok) {
    throw new Error(`JWKS fetch failed (${res.status})`);
  }

  const body = (await res.json()) as { keys?: JwkWithKid[] };
  if (!body || !Array.isArray(body.keys)) {
    throw new Error("Invalid JWKS response");
  }

  const keys = new Map<string, CryptoKey>();
  for (const jwk of body.keys) {
    if (!jwk.kid || jwk.kty !== "RSA") continue;
    try {
      const cryptoKey = await crypto.subtle.importKey(
        "jwk",
        jwk,
        { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
        false,
        ["verify"]
      );
      keys.set(jwk.kid, cryptoKey);
    } catch {
      // Skip unsupported key formats
    }
  }

  jwksCache = { teamDomain, keys, fetchedAt: now };
  return keys;
}

async function verifyAccessJwt(
  token: string,
  env: Env
): Promise<{ valid: true; payload: AccessJwtPayload } | { valid: false; reason: string; status: 401 | 403 }> {
  if (!env.TEAM_DOMAIN || !env.POLICY_AUD) {
    return { valid: false, reason: "missing_access_config", status: 403 };
  }

  const teamDomain = normalizeTeamDomain(env.TEAM_DOMAIN);
  const expectedAud = env.POLICY_AUD.trim();

  const parts = token.split(".");
  if (parts.length !== 3) {
    return { valid: false, reason: "malformed_jwt", status: 401 };
  }

  let header: { alg?: string; kid?: string };
  let payload: AccessJwtPayload;
  try {
    header = decodeJwtPart<{ alg?: string; kid?: string }>(parts[0]);
    payload = decodeJwtPart<AccessJwtPayload>(parts[1]);
  } catch {
    return { valid: false, reason: "invalid_jwt_encoding", status: 401 };
  }

  // Strictly enforce RS256 (prevents alg:none & HMAC confusion)
  if (header.alg !== "RS256" || !header.kid) {
    return { valid: false, reason: "unsupported_jwt_alg", status: 401 };
  }

  // Check issuer & audience
  const iss = typeof payload.iss === "string" ? normalizeTeamDomain(payload.iss) : "";
  if (iss !== teamDomain) {
    return { valid: false, reason: "issuer_mismatch", status: 403 };
  }

  const audList = Array.isArray(payload.aud) ? payload.aud : typeof payload.aud === "string" ? [payload.aud] : [];
  if (!audList.includes(expectedAud)) {
    return { valid: false, reason: "audience_mismatch", status: 403 };
  }

  // Check expiration & not-before with small clock skew tolerance
  const nowSec = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== "number" || payload.exp + CLOCK_SKEW_SEC < nowSec) {
    return { valid: false, reason: "token_expired", status: 401 };
  }
  if (typeof payload.nbf === "number" && payload.nbf - CLOCK_SKEW_SEC > nowSec) {
    return { valid: false, reason: "token_not_active", status: 401 };
  }

  // Verify cryptographic signature against Cloudflare Access JWKS
  let keys = await getJwksKeys(teamDomain, false);
  let verifyKey = keys.get(header.kid);
  if (!verifyKey) {
    keys = await getJwksKeys(teamDomain, true);
    verifyKey = keys.get(header.kid);
  }
  if (!verifyKey) {
    return { valid: false, reason: "unknown_signing_key", status: 401 };
  }

  const signingInput = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlToUint8Array(parts[2]);
  const sigOk = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", verifyKey, signature, signingInput);
  if (!sigOk) {
    return { valid: false, reason: "bad_signature", status: 401 };
  }

  // Optional defense-in-depth owner hash pinning (no plaintext email in repo)
  if (env.OWNER_EMAIL_SHA256 && env.OWNER_EMAIL_SHA256.trim()) {
    const emailNorm = (payload.email || "").trim().toLowerCase();
    if (!emailNorm) {
      return { valid: false, reason: "missing_email_claim", status: 403 };
    }
    const emailHash = await sha256Hex(emailNorm);
    if (!constantTimeHexEqual(emailHash, env.OWNER_EMAIL_SHA256.trim())) {
      return { valid: false, reason: "owner_mismatch", status: 403 };
    }
  }

  return { valid: true, payload };
}

/** Branded Fail-Closed "PRIVATE STUDY VAULT" response (never exposes protected study data) */
function renderVaultBlockedPage(status: 401 | 403, reason: string, requestUrl: URL): Response {
  const isExpired = reason === "token_expired";
  const isMisconfig = reason === "missing_access_config";
  const badgeText = isExpired
    ? "Session Expired"
    : status === 403
      ? "Access Denied"
      : "Authentication Required";
  const detailText = isMisconfig
    ? "Cloudflare Access configuration (TEAM_DOMAIN / POLICY_AUD) is not set yet. Failing closed to protect private content."
    : isExpired
      ? "Your 8-hour owner session has expired. Re-verify with your authorized email to continue studying."
      : "Your application is protected. Only authorized owner accounts can access this private study workspace.";
  const returnHref = `${requestUrl.pathname}${requestUrl.search}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>PRIVATE STUDY VAULT — ${badgeText}</title>
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#0A0A0A">
<style>
  :root {
    --bg: #070b14;
    --bg-2: #0a0a0a;
    --card: rgba(17, 24, 39, 0.78);
    --gold: #ffc400;
    --blue: #38bdf8;
    --text: #f8fafc;
    --muted: #94a3b8;
    --danger: #f87171;
    --ok: #4ade80;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    min-height: 100vh;
    background:
      radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.14), transparent 42%),
      radial-gradient(circle at 82% 82%, rgba(255, 196, 0, 0.12), transparent 45%),
      linear-gradient(160deg, var(--bg) 0%, var(--bg-2) 100%);
    color: var(--text);
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px 16px;
  }
  .vault {
    width: 100%;
    max-width: 460px;
    background: var(--card);
    border: 1px solid rgba(255, 196, 0, 0.32);
    border-radius: 18px;
    padding: 30px 24px;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
    text-align: center;
  }
  .shield {
    width: 68px;
    height: 68px;
    margin: 0 auto 14px;
    border-radius: 18px;
    background: rgba(255, 196, 0, 0.1);
    border: 1px solid rgba(255, 196, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  h1 { font-size: 1.28rem; letter-spacing: 0.08em; color: var(--gold); margin-bottom: 4px; }
  .sub { font-size: 0.78rem; letter-spacing: 0.14em; color: var(--blue); font-weight: 700; margin-bottom: 18px; }
  .status-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 18px;
    text-align: left;
  }
  .st {
    background: rgba(15, 23, 42, 0.72);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 10px;
    padding: 8px 10px;
    font-size: 0.74rem;
    color: var(--muted);
  }
  .st strong { display: block; color: var(--text); font-size: 0.8rem; margin-top: 2px; }
  .desc { font-size: 0.88rem; color: #cbd5e1; line-height: 1.55; margin-bottom: 20px; }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 46px;
    padding: 10px 16px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.94rem;
    text-decoration: none;
    cursor: pointer;
    border: none;
  }
  .btn-primary {
    background: linear-gradient(135deg, #ffc400, #eab308);
    color: #0a0a0a;
    margin-bottom: 10px;
  }
  .btn-secondary {
    background: rgba(56, 189, 248, 0.12);
    color: var(--blue);
    border: 1px solid rgba(56, 189, 248, 0.4);
  }
  .foot { margin-top: 16px; font-size: 0.72rem; color: var(--muted); }
</style>
</head>
<body>
  <main class="vault">
    <div class="shield" aria-hidden="true">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffc400" stroke-width="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <rect x="9" y="11" width="6" height="5" rx="1" stroke="#38bdf8"/>
        <path d="M10 11V9a2 2 0 1 1 4 0v2" stroke="#38bdf8"/>
      </svg>
    </div>
    <h1>PRIVATE STUDY VAULT</h1>
    <div class="sub">AUTHORIZED OWNER ACCESS ONLY</div>
    <div class="status-grid">
      <div class="st">Connection<strong>Secure HTTPS</strong></div>
      <div class="st">Status<strong style="color:${isExpired ? "#f87171" : "#ffc400"};">${badgeText}</strong></div>
      <div class="st">Protection<strong>Cloudflare Access</strong></div>
      <div class="st">Session<strong>${isExpired ? "Expired" : "Not Verified"}</strong></div>
    </div>
    <p class="desc">${detailText}</p>
    <a class="btn btn-primary" href="${returnHref}">Continue with Email Verification</a>
    <a class="btn btn-secondary" href="/cdn-cgi/access/logout">Return to Login</a>
    <div class="foot">HTTP ${status} &bull; Real server-side Zero Trust gate &bull; Passkeys: Optional Phase 2</div>
  </main>
</body>
</html>`;

  const headers = buildSecurityHeaders(true, true);
  headers.set("Content-Type", "text/html; charset=utf-8");
  return new Response(html, { status, headers });
}

function logEvent(level: "info" | "warn" | "error", event: string, meta: Record<string, unknown>): void {
  // Never log tokens, cookies, OTP codes, passwords, or raw email addresses
  const entry = JSON.stringify({ ts: new Date().toISOString(), level, event, ...meta });
  if (level === "error") console.error(entry);
  else if (level === "warn") console.warn(entry);
  else console.log(entry);
}

export default {
  async fetch(request: Request, env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const isHtmlAccept = (request.headers.get("Accept") || "").includes("text/html");

    // Non-sensitive health metadata endpoint (never leaks study data or secrets)
    if (pathname === "/api/auth/health") {
      const headers = buildSecurityHeaders(false, false);
      headers.set("Content-Type", "application/json; charset=utf-8");
      return new Response(
        JSON.stringify({
          ok: true,
          protected: true,
          provider: "Cloudflare Access (Email OTP)",
          passkeys: "planned-phase-2",
        }),
        { status: 200, headers }
      );
    }

    // Explicit local-only bypass (strictly requires localhost hostname + LOCAL_DEV_BYPASS=true)
    const isLocalHost = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    const allowLocalBypass = isLocalHost && env.LOCAL_DEV_BYPASS === "true";

    let authPayload: AccessJwtPayload | null = null;
    if (!allowLocalBypass) {
      const token = getAccessJwt(request);
      if (!token) {
        logEvent("warn", "access_denied", { path: pathname, reason: "missing_jwt" });
        if (isHtmlAccept && !pathname.startsWith("/api/")) {
          return renderVaultBlockedPage(401, "missing_jwt", url);
        }
        const headers = buildSecurityHeaders(true, false);
        headers.set("Content-Type", "application/json; charset=utf-8");
        return new Response(
          JSON.stringify({ error: "Authentication required", code: "missing_jwt" }),
          { status: 401, headers }
        );
      }

      const check = await verifyAccessJwt(token, env);
      if (!check.valid) {
        logEvent("warn", "access_denied", { path: pathname, reason: check.reason });
        if (isHtmlAccept && !pathname.startsWith("/api/")) {
          return renderVaultBlockedPage(check.status, check.reason, url);
        }
        const headers = buildSecurityHeaders(true, false);
        headers.set("Content-Type", "application/json; charset=utf-8");
        return new Response(
          JSON.stringify({ error: "Unauthorized", code: check.reason }),
          { status: check.status, headers }
        );
      }
      authPayload = check.payload;
    }

    // Authenticated API routes
    if (pathname === "/api/session") {
      const headers = buildSecurityHeaders(true, false);
      headers.set("Content-Type", "application/json; charset=utf-8");
      return new Response(
        JSON.stringify({
          authenticated: true,
          mode: allowLocalBypass ? "local-dev-bypass" : "cloudflare-access",
          authMethod: "email-otp",
          emailHint: maskEmail(authPayload?.email),
          issuedAt: authPayload?.iat ? authPayload.iat * 1000 : null,
          expiresAt: authPayload?.exp ? authPayload.exp * 1000 : null,
          passkeys: { enabled: false, status: "optional-phase-2-server-webauthn" },
        }),
        { status: 200, headers }
      );
    }

    if (pathname === "/api/logout" && request.method === "POST") {
      logEvent("info", "session_logout", { path: pathname });
      const headers = buildSecurityHeaders(true, false);
      headers.set("Content-Type", "application/json; charset=utf-8");
      headers.append(
        "Set-Cookie",
        "CF_Authorization=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax"
      );
      return new Response(
        JSON.stringify({ ok: true, logoutUrl: "/cdn-cgi/access/logout" }),
        { status: 200, headers }
      );
    }

    if (pathname.startsWith("/api/passkeys/")) {
      const headers = buildSecurityHeaders(true, false);
      headers.set("Content-Type", "application/json; charset=utf-8");
      return new Response(
        JSON.stringify({
          error: "Not Implemented",
          message:
            "Server-side WebAuthn / Passkey authentication requires Phase 2 credential storage (D1 or KV) + @simplewebauthn/server. Email OTP via Cloudflare Access remains active.",
        }),
        { status: 501, headers }
      );
    }

    // Block accidental requests to private dev/config/backup filenames
    if (
      /^\/(dev_index\.html|lock_app\.js|cloudflare\.config\.ts|\.env|\.git|backup\/|original\/|tools\/|src\/)/i.test(
        pathname
      )
    ) {
      const headers = buildSecurityHeaders(true, false);
      return new Response("Forbidden", { status: 403, headers });
    }

    // Serve protected static assets ONLY after Layer 1 + Layer 2 authorization succeeds
    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get("Content-Type") || "";
    const isHtml = contentType.includes("text/html") || pathname === "/" || pathname.endsWith(".html");
    const isProtected =
      isHtml ||
      pathname.startsWith("/data/") ||
      pathname.startsWith("/downloads/") ||
      pathname.startsWith("/js/") ||
      pathname.endsWith(".js");

    return mergeHeaders(assetResponse, buildSecurityHeaders(isProtected, isHtml));
  },
};
