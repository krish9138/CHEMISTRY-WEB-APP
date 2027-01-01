#!/usr/bin/env node
/**
 * Mirrors the complete offline SH1222 web portal into android-app/app/src/main/assets/
 * so the native Android APK runs 100% offline with zero network requests.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const targetDir = path.join(root, 'android-app', 'app', 'src', 'main', 'assets');

const items = [
  'index.html',
  'download.html',
  'manifest.webmanifest',
  'sw.js',
  'css',
  'js',
  'data',
  'assets'
];

function copyRecursive(src, dst) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

if (fs.existsSync(targetDir)) {
  fs.rmSync(targetDir, { recursive: true, force: true });
}
fs.mkdirSync(targetDir, { recursive: true });

let count = 0;
function countFiles(dir) {
  for (const e of fs.readdirSync(dir)) {
    const p = path.join(dir, e);
    if (fs.statSync(p).isDirectory()) countFiles(p);
    else count++;
  }
}

for (const item of items) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) {
    console.error(`Missing source item: ${item}`);
    process.exit(1);
  }
  copyRecursive(src, path.join(targetDir, item));
}

countFiles(targetDir);
console.log(`Synced ${count} asset files into android-app/app/src/main/assets/`);
