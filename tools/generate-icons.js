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
  const padScale = opts.maskable ? 0.68 : 0.86;
  const cornerR = opts.maskable ? 0 : size * 0.22;
  const gridStep = Math.max(8, Math.round(size / 14));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let bgAlpha = 1;
      if (cornerR > 0) {
        const cx = clamp(x + 0.5, cornerR, size - cornerR);
        const cy = clamp(y + 0.5, cornerR, size - cornerR);
        const d = Math.hypot((x + 0.5) - cx, (y + 0.5) - cy) - cornerR;
        bgAlpha = clamp(0.5 - d, 0, 1);
      }

      // Near-black Gold HUD background (#0A0A0A) with subtle warm radial center glow
      const nxRaw = (x + 0.5) / size - 0.5;
      const nyRaw = (y + 0.5) / size - 0.5;
      const rad = Math.hypot(nxRaw, nyRaw);
      const glow = clamp(1 - rad * 1.9, 0, 1);
      let r0 = Math.round(10 + glow * 26);
      let g0 = Math.round(10 + glow * 20);
      let b0 = Math.round(10 + glow * 6);

      // Subtle 6% gold square grid
      if (x % gridStep === 0 || y % gridStep === 0) {
        r0 = Math.min(255, r0 + 16);
        g0 = Math.min(255, g0 + 12);
      }

      buf[idx] = r0;
      buf[idx + 1] = g0;
      buf[idx + 2] = b0;
      buf[idx + 3] = Math.round(bgAlpha * 255);
      if (bgAlpha <= 0) continue;

      const nx = (nxRaw * 2) / padScale;
      const ny = (nyRaw * 2) / padScale;

      // Outer gold hexagon (#FFC400)
      let outerHex = 99;
      let innerHex = 99;
      for (let i = 0; i < 6; i++) {
        const a1 = (i * Math.PI) / 3 - Math.PI / 2;
        const a2 = ((i + 1) * Math.PI) / 3 - Math.PI / 2;
        outerHex = Math.min(outerHex, distSeg(nx, ny, Math.cos(a1) * 0.84, Math.sin(a1) * 0.84, Math.cos(a2) * 0.84, Math.sin(a2) * 0.84));
        innerHex = Math.min(innerHex, distSeg(nx, ny, Math.cos(a1) * 0.68, Math.sin(a1) * 0.68, Math.cos(a2) * 0.68, Math.sin(a2) * 0.68));
      }

      const outerCov = clamp((0.052 - outerHex) * size * 0.46, 0, 1);
      if (outerCov > 0) blendPixel(buf, idx, 255, 196, 0, outerCov * bgAlpha);

      const innerCov = clamp((0.022 - innerHex) * size * 0.46, 0, 0.72);
      if (innerCov > 0) blendPixel(buf, idx, 138, 106, 0, innerCov * bgAlpha);

      // Center radar arc ring (broken circle)
      const rDist = Math.abs(Math.hypot(nx, ny) - 0.38);
      const ang = Math.atan2(ny, nx);
      const inArc = (ang > -2.5 && ang < -0.5) || (ang > 0.6 && ang < 2.6);
      if (inArc) {
        const arcCov = clamp((0.028 - rDist) * size * 0.45, 0, 0.85);
        if (arcCov > 0) blendPixel(buf, idx, 255, 229, 138, arcCov * bgAlpha);
      }

      // Crisp center geometric diamond star (original emblem)
      const d1 = distSeg(nx, ny, 0, -0.44, 0.24, 0);
      const d2 = distSeg(nx, ny, 0.24, 0, 0, 0.44);
      const d3 = distSeg(nx, ny, 0, 0.44, -0.24, 0);
      const d4 = distSeg(nx, ny, -0.24, 0, 0, -0.44);
      const diamondStroke = Math.min(d1, d2, d3, d4);
      const inDiamond = (Math.abs(nx) / 0.24 + Math.abs(ny) / 0.44) <= 1;
      if (inDiamond) blendPixel(buf, idx, 255, 196, 0, 0.16 * bgAlpha);
      const dmCov = clamp((0.04 - diamondStroke) * size * 0.48, 0, 1);
      if (dmCov > 0) blendPixel(buf, idx, 255, 196, 0, dmCov * bgAlpha);

      // Core node dot
      const coreCov = clamp((0.095 - Math.hypot(nx, ny)) * size * 0.48, 0, 1);
      if (coreCov > 0) blendPixel(buf, idx, 255, 229, 138, coreCov * bgAlpha);
    }
  }
  return encodePng(size, size, buf);
}

const root = path.resolve(__dirname, '..');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// Original Gold HUD hexagon vector icon
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="hg" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#2a220c"/>
      <stop offset="100%" stop-color="#0A0A0A"/>
    </radialGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#FFC400" stroke-opacity="0.09" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#hg)"/>
  <rect width="512" height="512" rx="112" fill="url(#grid)"/>
  <polygon points="256,54 431,155 431,357 256,458 81,357 81,155" fill="none" stroke="#FFC400" stroke-width="16" stroke-linejoin="round"/>
  <polygon points="256,88 402,172 402,340 256,424 110,340 110,172" fill="none" stroke="#8A6A00" stroke-width="5" stroke-linejoin="round"/>
  <path d="M 164 204 A 104 104 0 0 1 348 204" fill="none" stroke="#FFE58A" stroke-width="7" stroke-linecap="round"/>
  <path d="M 348 308 A 104 104 0 0 1 164 308" fill="none" stroke="#FFE58A" stroke-width="7" stroke-linecap="round"/>
  <polygon points="256,144 316,256 256,368 196,256" fill="#FFC400" fill-opacity="0.16" stroke="#FFC400" stroke-width="12" stroke-linejoin="round"/>
  <circle cx="256" cy="256" r="24" fill="#FFE58A"/>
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
