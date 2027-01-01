#!/usr/bin/env node
/**
 * Generates crisp PNG icons (192x192, 512x512, 512x512 maskable, 180x180 Apple touch)
 * and Android mipmap launcher PNGs using built-in Node zlib only (zero external deps).
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 lookup table for PNG chunk validation
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function encodePng(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowOff = y * (width * 4 + 1);
    raw[rowOff] = 0; // Filter type 0
    rgba.copy(raw, rowOff + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function distSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  const t = clamp(((px - x1) * dx + (py - y1) * dy) / l2, 0, 1);
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function blendPixel(buf, idx, r, g, b, a) {
  if (a <= 0) return;
  const alpha = clamp(a, 0, 1);
  buf[idx] = Math.round(buf[idx] * (1 - alpha) + r * alpha);
  buf[idx + 1] = Math.round(buf[idx + 1] * (1 - alpha) + g * alpha);
  buf[idx + 2] = Math.round(buf[idx + 2] * (1 - alpha) + b * alpha);
  buf[idx + 3] = 255;
}

function renderChemIcon(size, opts = { maskable: false }) {
  const buf = Buffer.alloc(size * size * 4);
  const padScale = opts.maskable ? 0.72 : 0.88;
  const cornerR = opts.maskable ? 0 : size * 0.22;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      // Background rounded rect mask
      let bgAlpha = 1;
      if (cornerR > 0) {
        const cx = clamp(x + 0.5, cornerR, size - cornerR);
        const cy = clamp(y + 0.5, cornerR, size - cornerR);
        const d = Math.hypot((x + 0.5) - cx, (y + 0.5) - cy) - cornerR;
        bgAlpha = clamp(0.5 - d, 0, 1);
      }
      // Diagonal ocean -> cobalt -> indigo chemistry gradient
      const gT = (x + y) / (2 * size);
      const r0 = Math.round(3 + gT * 26);
      const g0 = Math.round(105 + (1 - gT) * 45);
      const b0 = Math.round(161 + gT * 62);
      buf[idx] = r0;
      buf[idx + 1] = g0;
      buf[idx + 2] = b0;
      buf[idx + 3] = Math.round(bgAlpha * 255);
      if (bgAlpha <= 0) continue;

      // Normalized coords [-1, 1] scaled for safe zone
      const nx = ((x + 0.5) / size - 0.5) * 2 / padScale;
      const ny = ((y + 0.5) / size - 0.5) * 2 / padScale;

      // Subtle outer benzene hexagon around center-back (stroke 0.075)
      let minHex = 99;
      for (let i = 0; i < 6; i++) {
        const a1 = (i * Math.PI) / 3 - Math.PI / 6;
        const a2 = ((i + 1) * Math.PI) / 3 - Math.PI / 6;
        const d = distSeg(nx, ny, Math.cos(a1) * 0.78, Math.sin(a1) * 0.78, Math.cos(a2) * 0.78, Math.sin(a2) * 0.78);
        if (d < minHex) minHex = d;
      }
      const hexCov = clamp((0.055 - minHex) * size * 0.45, 0, 0.35);
      if (hexCov > 0) blendPixel(buf, idx, 186, 230, 253, hexCov * bgAlpha);

      // Clean Erlenmeyer Flask outline + bright cyan liquid fill
      // Neck top: y in [-0.58, -0.15], |x| <= 0.14
      // Body: y in [-0.15, 0.54], half-width slopes cleanly from 0.14 to 0.58
      let insideFlask = false;
      let strokeDist = 99;
      if (ny >= -0.58 && ny <= 0.54) {
        const hw = ny < -0.15 ? 0.145 : (0.145 + ((ny + 0.15) / 0.69) * 0.44);
        insideFlask = Math.abs(nx) <= hw;
        const dSide = Math.abs(Math.abs(nx) - hw) * 0.78;
        const dBot = Math.abs(ny - 0.54);
        const dRim = distSeg(nx, ny, -0.22, -0.58, 0.22, -0.58);
        strokeDist = Math.min(dSide, ny > 0.2 ? dBot : 99, dRim);
      }
      // Also flask side walls lines for crisp AA stroke
      const dLeft = distSeg(nx, ny, -0.145, -0.58, -0.145, -0.15);
      const dRight = distSeg(nx, ny, 0.145, -0.58, 0.145, -0.15);
      const dSlopeL = distSeg(nx, ny, -0.145, -0.15, -0.585, 0.54);
      const dSlopeR = distSeg(nx, ny, 0.145, -0.15, 0.585, 0.54);
      const dBottom = distSeg(nx, ny, -0.585, 0.54, 0.585, 0.54);
      const dLip = distSeg(nx, ny, -0.22, -0.58, 0.22, -0.58);
      strokeDist = Math.min(dLeft, dRight, dSlopeL, dSlopeR, dBottom, dLip);

      // Liquid wave inside lower flask (y > 0.12)
      const waveY = 0.12 + 0.035 * Math.sin(nx * 5.2);
      if (insideFlask && ny > waveY && ny < 0.54) {
        blendPixel(buf, idx, 74, 222, 128, 0.88 * bgAlpha);
      } else if (insideFlask) {
        blendPixel(buf, idx, 255, 255, 255, 0.18 * bgAlpha);
      }

      // Crisp white flask stroke
      const strokeCov = clamp((0.052 - strokeDist) * size * 0.48, 0, 1);
      if (strokeCov > 0) blendPixel(buf, idx, 255, 255, 255, strokeCov * bgAlpha);

      // Glowing rising bubbles
      const b1 = Math.hypot(nx - 0.11, ny - 0.31) - 0.065;
      const b2 = Math.hypot(nx + 0.14, ny - 0.24) - 0.048;
      const b3 = Math.hypot(nx - 0.02, ny + 0.06) - 0.045;
      const bCov = clamp((0.015 - Math.min(b1, b2, b3)) * size * 0.48, 0, 1);
      if (bCov > 0) blendPixel(buf, idx, 255, 255, 255, bCov * bgAlpha);
    }
  }
  return encodePng(size, size, buf);
}

const root = path.resolve(__dirname, '..');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// Vector app icon
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0369a1"/>
      <stop offset="60%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#g)"/>
  <polygon points="256,82 406,168 406,344 256,430 106,344 106,168" fill="none" stroke="#bae6fd" stroke-width="12" opacity="0.38"/>
  <path d="M214 134 H298 M224 134 V224 L128 378 H384 L288 224 V134" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M168 312 Q212 296 256 312 T344 312 L370 368 H142 Z" fill="#4ade80" opacity="0.9"/>
  <circle cx="232" cy="282" r="11" fill="#ffffff"/>
  <circle cx="282" cy="336" r="14" fill="#ffffff"/>
  <circle cx="222" cy="342" r="10" fill="#ffffff"/>
</svg>\n`;
fs.writeFileSync(path.join(assetsDir, 'icon.svg'), iconSvg, 'utf8');

const specs = [
  ['assets/icon-192.png', 192, false],
  ['assets/icon-512.png', 512, false],
  ['assets/icon-maskable-512.png', 512, true],
  ['assets/apple-touch-icon.png', 180, false],
  ['android-app/app/src/main/res/mipmap-hdpi/ic_launcher.png', 72, false],
  ['android-app/app/src/main/res/mipmap-hdpi/ic_launcher_round.png', 72, false],
  ['android-app/app/src/main/res/mipmap-xhdpi/ic_launcher.png', 96, false],
  ['android-app/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png', 96, false],
  ['android-app/app/src/main/res/mipmap-xxhdpi/ic_launcher.png', 144, false],
  ['android-app/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png', 144, false],
  ['android-app/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png', 192, false],
  ['android-app/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png', 192, false]
];

for (const [rel, size, maskable] of specs) {
  const outPath = path.join(root, rel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, renderChemIcon(size, { maskable }));
  console.log(`Generated ${rel} (${size}x${size})`);
}
