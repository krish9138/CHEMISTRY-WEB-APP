#!/usr/bin/env node
/**
 * Builds clean public static output in ./dist containing only website & PWA files
 * (excluding android-app/, tools/, original/, and Markdown notes).
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');

const publicItems = [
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

if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

let count = 0;
function countFiles(dir) {
  for (const e of fs.readdirSync(dir)) {
    const p = path.join(dir, e);
    if (fs.statSync(p).isDirectory()) countFiles(p);
    else count++;
  }
}

for (const item of publicItems) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) {
    console.error(`Missing public item: ${item}`);
    process.exit(1);
  }
  copyRecursive(src, path.join(distDir, item));
}

countFiles(distDir);
console.log(`Built ./dist with ${count} static web & PWA files.`);
