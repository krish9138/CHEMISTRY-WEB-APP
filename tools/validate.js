const fs = require('fs');
const path = require('path');

global.window = {};
const dir = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(dir).filter(f => /^q\d{2}\.js$/.test(f)).sort();
files.forEach(f => require(path.join(dir, f)));

const words = s => (s || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const partialMode = process.argv.includes('--partial');

let bad = 0;
const questions = window.QUESTIONS || [];
const seenIds = new Set();
const allMarkerIds = new Set();

for (const q of questions) {
  const n = words((q.sections || []).map(s => s.html).join(' '));
  const errs = [];
  if (!q.id || seenIds.has(q.id)) errs.push('missing or duplicate id');
  seenIds.add(q.id);

  if (!q.sections || !q.sections.length) errs.push('no answer sections');
  if (n < 600) errs.push('answer too short (' + n + ' words)');
  if (!q.revision2Min || !q.revision2Min.keywords || !q.revision2Min.equations) {
    errs.push('missing revision2Min summary');
  }
  if (!q.diagrams || !q.diagrams.length) {
    errs.push('no diagram');
  } else {
    q.diagrams.forEach((d, idx) => {
      if (!d.svg || !d.svg.includes('<svg') || !d.svg.includes('</svg>')) errs.push(`diagram[${idx}] invalid svg`);
      if (!d.examSketch || !d.examSketch.includes('<svg') || !d.examSketch.includes('</svg>')) errs.push(`diagram[${idx}] invalid examSketch`);
      if (!d.drawSteps || d.drawSteps.length < 3) errs.push(`diagram[${idx}] missing drawSteps`);
      const markers = [...(d.svg || '').matchAll(/<(?:marker|pattern)\s+id="([^"]+)"/g)].map(m => m[1]);
      for (const mid of markers) {
        if (allMarkerIds.has(mid)) errs.push(`duplicate svg marker/pattern id "${mid}"`);
        allMarkerIds.add(mid);
      }
    });
  }
  if (!q.memory || !q.memory.mnemonic) errs.push('no memory trick');
  if (!q.selfTest || q.selfTest.length < 5) errs.push('fewer than 5 self-test items');
  if (!q.flashcards || q.flashcards.length < 3) errs.push('fewer than 3 flashcards');
  if (!q.quiz || q.quiz.length < 2) errs.push('fewer than 2 quiz questions');

  if (errs.length) {
    bad++;
    console.log(q.code + ' FAIL: ' + errs.join('; '));
  } else {
    console.log(q.code + ' PASS (' + n + ' words, ' + q.diagrams.length + ' diagram(s), ' + q.selfTest.length + ' self-test, ' + q.flashcards.length + ' flashcards, ' + q.quiz.length + ' quiz)');
  }
}

console.log(questions.length + ' loaded, ' + bad + ' failing');
if (partialMode) {
  process.exit(bad || questions.length === 0 ? 1 : 0);
}
process.exit(bad || questions.length !== 27 ? 1 : 0);
