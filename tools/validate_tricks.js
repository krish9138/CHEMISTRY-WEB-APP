#!/usr/bin/env node
/**
 * Validates data/tricks.js (Prompt v3 B1 / C):
 * - Ensures window.TRICKS has exactly 71 entries (27 Chem + 44 ME).
 * - Checks every question ID in data/q01..27.js and data/me/qb*.js has a matching trick card.
 * - Verifies non-empty hook, unpack, equations, symbols, story, drawSteps, drawSvg (>=2 data-stroke) & testMe.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const ctx = { window: { QUESTIONS: [], ME_QUESTIONS: [], TRICKS: {} } };
vm.createContext(ctx);

for (let i = 1; i <= 27; i++) {
  const f = path.join(root, 'data', `q${String(i).padStart(2, '0')}.js`);
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
}
const meDir = path.join(root, 'data', 'me');
for (const f of fs.readdirSync(meDir).filter(x => x.endsWith('.js')).sort()) {
  vm.runInContext(fs.readFileSync(path.join(meDir, f), 'utf8'), ctx);
}
vm.runInContext(fs.readFileSync(path.join(root, 'data', 'tricks.js'), 'utf8'), ctx);

const chemIds = ctx.window.QUESTIONS.map(q => q.id);
const meIds = ctx.window.ME_QUESTIONS.map(q => q.id);
const allIds = [...chemIds, ...meIds];
const tricks = ctx.window.TRICKS || {};
const trickKeys = Object.keys(tricks);

const errors = [];
if (allIds.length !== 71) errors.push(`Expected 71 questions, found ${allIds.length}`);
if (trickKeys.length !== 71) errors.push(`Expected 71 trick cards, found ${trickKeys.length}`);

for (const id of allIds) {
  const t = tricks[id];
  if (!t) { errors.push(`Missing trick card for ID: ${id}`); continue; }
  if (!t.hook || !String(t.hook).trim()) errors.push(`Empty hook for ${id}`);
  if (!Array.isArray(t.unpack) || t.unpack.length < 2) errors.push(`Insufficient unpack for ${id}`);
  if (!t.equations || !String(t.equations).trim()) errors.push(`Empty equations for ${id}`);
  if (!Array.isArray(t.symbols) || !t.symbols.length) errors.push(`Empty symbols for ${id}`);
  if (!t.story || !String(t.story).trim()) errors.push(`Empty story for ${id}`);
  if (!Array.isArray(t.drawSteps) || t.drawSteps.length < 2) errors.push(`Insufficient drawSteps for ${id}`);
  if (!t.drawSvg || !t.drawSvg.includes('<svg')) errors.push(`Missing drawSvg for ${id}`);
  const strokeMatches = (t.drawSvg || '').match(/data-stroke="\d+"/g) || [];
  if (strokeMatches.length < 2) errors.push(`drawSvg needs >=2 data-stroke groups for ${id} (found ${strokeMatches.length})`);
  if (!t.testMe || !t.testMe.hookHint || !t.testMe.keyPoint || !t.testMe.equationBlank) {
    errors.push(`Incomplete testMe for ${id}`);
  }
}

if (errors.length) {
  console.error(`TRICKS VALIDATION FAILED (${errors.length} issue(s)):`);
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
}

console.log(`TRICKS OK: ${trickKeys.length} / 71 cards verified (${chemIds.length} Chem + ${meIds.length} ME), 0 errors.`);
