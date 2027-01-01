const fs = require('fs');
const path = require('path');

global.window = {};
const chemDir = path.join(__dirname, '..', 'data');
fs.readdirSync(chemDir).filter(f => /^q\d{2}\.js$/.test(f)).sort().forEach(f => require(path.join(chemDir, f)));

const meDir = path.join(chemDir, 'me');
const meFiles = fs.existsSync(meDir)
  ? fs.readdirSync(meDir).filter(f => /^qb[123]-\d{2}\.js$/.test(f)).sort()
  : [];

meFiles.forEach(f => require(path.join(meDir, f)));

const stripHtml = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const words = s => stripHtml(s).split(/\s+/).filter(Boolean).length;
const partialMode = process.argv.includes('--partial');

const chemQs = window.QUESTIONS || [];
const meQs = window.ME_QUESTIONS || [];

// Collect Chemistry SVG ids to ensure zero global collision in SVG <defs>
const allDefIds = new Set();
for (const q of chemQs) {
  for (const d of (q.diagrams || [])) {
    for (const m of (d.svg || '').matchAll(/<(?:marker|pattern|linearGradient|clipPath)\s[^>]*id="([^"]+)"/g)) {
      allDefIds.add(m[1]);
    }
    for (const m of (d.examSketch || '').matchAll(/<(?:marker|pattern|linearGradient|clipPath)\s[^>]*id="([^"]+)"/g)) {
      allDefIds.add(m[1]);
    }
  }
}

let bad = 0;
const seenIds = new Set();
const seenCodes = new Set();
const bankCounts = { 'QB-1': 0, 'QB-2': 0, 'QB-3': 0 };

function rectsOverlap(a, b, pad = 2) {
  return !(
    a.x + a.w - pad <= b.x ||
    b.x + b.w - pad <= a.x ||
    a.y + a.h - pad <= b.y ||
    b.y + b.h - pad <= a.y
  );
}

function checkLabelBoxes(svgText) {
  const boxes = [];
  for (const m of (svgText || '').matchAll(/<g[^>]*class="[^"]*svg-label-item[^"]*"[^>]*>([\s\S]*?)<\/g>/g)) {
    const inner = m[1];
    const rm = inner.match(/<rect[^>]*x="([\d.]+)"[^>]*y="([\d.]+)"[^>]*width="([\d.]+)"[^>]*height="([\d.]+)"/);
    if (rm) {
      boxes.push({ x: +rm[1], y: +rm[2], w: +rm[3], h: +rm[4] });
    }
  }
  let overlaps = 0;
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (rectsOverlap(boxes[i], boxes[j])) overlaps++;
    }
  }
  return { count: boxes.length, overlaps };
}

for (const q of meQs) {
  const htmlAll = (q.sections || []).map(s => s.html).join(' ');
  const n = words(htmlAll);
  const errs = [];

  if (!q.id || seenIds.has(q.id)) errs.push('missing or duplicate id');
  seenIds.add(q.id);
  if (!q.code || seenCodes.has(q.code)) errs.push('missing or duplicate code');
  seenCodes.add(q.code);

  if (bankCounts[q.unit] === undefined) errs.push('invalid unit ' + q.unit);
  else bankCounts[q.unit]++;

  if (!q.title) errs.push('missing title');
  if (!q.sections || q.sections.length < 3) errs.push('too few answer sections');
  if (n < 150) errs.push('answer too short (' + n + ' words)');
  if (/todo|coming soon|placeholder|tbd/i.test(htmlAll)) errs.push('contains placeholder text');
  if (/https?:\/\//i.test(htmlAll)) errs.push('external URL found in offline content');

  if (!q.diagrams || !q.diagrams.length) {
    errs.push('no diagram');
  } else {
    q.diagrams.forEach((d, idx) => {
      if (!d.svg || !d.svg.includes('<svg') || !d.svg.includes('</svg>')) errs.push(`diagram[${idx}] invalid svg`);
      if (!d.examSketch || !d.examSketch.includes('<svg') || !d.examSketch.includes('</svg>')) errs.push(`diagram[${idx}] invalid examSketch`);
      if (!d.drawSteps || d.drawSteps.length < 3) errs.push(`diagram[${idx}] missing drawSteps`);

      const lblInfo = checkLabelBoxes(d.svg);
      if (lblInfo.count < 8) errs.push(`diagram[${idx}] has only ${lblInfo.count} .svg-label-item labels (need >= 8)`);
      if (lblInfo.overlaps > 0) errs.push(`diagram[${idx}] has ${lblInfo.overlaps} overlapping label box(es)`);

      for (const m of (d.svg || '').matchAll(/<(?:marker|pattern|linearGradient|clipPath)\s[^>]*id="([^"]+)"/g)) {
        if (allDefIds.has(m[1])) errs.push(`duplicate svg def id "${m[1]}"`);
        allDefIds.add(m[1]);
      }
      for (const m of (d.examSketch || '').matchAll(/<(?:marker|pattern|linearGradient|clipPath)\s[^>]*id="([^"]+)"/g)) {
        if (allDefIds.has(m[1])) errs.push(`duplicate sketch def id "${m[1]}"`);
        allDefIds.add(m[1]);
      }
    });
  }

  if (!q.memory || !q.memory.mnemonic) errs.push('no memory trick');
  if (!q.revision2Min || !q.revision2Min.keywords) errs.push('missing revision2Min');
  if (!q.selfTest || q.selfTest.length < 3) errs.push('fewer than 3 selfTest items');
  if (!q.flashcards || q.flashcards.length < 3) errs.push('fewer than 3 flashcards');
  if (!q.quiz || q.quiz.length < 2) errs.push('fewer than 2 quiz items');

  if (errs.length) {
    bad++;
    console.log(`${q.code || q.id} FAIL: ${errs.join('; ')}`);
  } else {
    const lblCount = checkLabelBoxes(q.diagrams[0].svg).count;
    console.log(`${q.code} PASS (${n} words, ${lblCount} labels, ${q.flashcards.length} cards, ${q.quiz.length} quiz)`);
  }
}

console.log(`ME1308 Summary: ${meQs.length} loaded | QB-1=${bankCounts['QB-1']}, QB-2=${bankCounts['QB-2']}, QB-3=${bankCounts['QB-3']} | Failing=${bad}`);

if (partialMode) {
  process.exit(bad ? 1 : 0);
}
const countOk = meQs.length === 44 && bankCounts['QB-1'] === 12 && bankCounts['QB-2'] === 10 && bankCounts['QB-3'] === 22;
process.exit(bad || !countOk ? 1 : 0);
