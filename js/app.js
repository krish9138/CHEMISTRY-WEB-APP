(function () {
  const KEYS = {
    REVISED: 'sh1222_revised',
    LEGACY: 'sh1222_master_revised',
    SRS: 'sh1222_srs',
    BOOKMARKS: 'sh1222_bookmarks',
    NOTES: 'sh1222_notes',
    EXAM: 'sh1222_examDate',
    LAST: 'sh1222_lastId',
    PREFS: 'sh1222_prefs'
  };

  const UNIT_META = [
    {
      unit: 'Unit 1', short: 'U1', name: 'Water Treatment', color: '#0284C7', soft: '#e0f2fe',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.5C12 2.5 5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-7-12.5-7-12.5z"/></svg>'
    },
    {
      unit: 'Unit 2', short: 'U2', name: 'Corrosion, Composites & Refractories', color: '#C2410C', soft: '#ffedd5',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },
    {
      unit: 'Unit 3', short: 'U3', name: 'Fuels & Combustion', color: '#B45309', soft: '#fef3c7',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c1 4-2 6-2 9a4 4 0 0 0 8 0c0-3-2-5-2-7 2 1.5 4 4.5 4 8a8 8 0 1 1-16 0c0-4 3-7 8-10z"/></svg>'
    },
    {
      unit: 'Unit 4', short: 'U4', name: 'Lubricants', color: '#7C3AED', soft: '#ede9fe',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 14h11l4-4h3v2l-3 3v4H3z"/><circle cx="7" cy="10" r="2"/></svg>'
    },
    {
      unit: 'Unit 5', short: 'U5', name: 'Green Chemistry & Short Notes', color: '#15803D', soft: '#dcfce7',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
    }
  ];

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      /* ignore blocked storage */
    }
  }

  let revised = safeRead(KEYS.REVISED, null);
  if (!Array.isArray(revised)) {
    const legacy = safeRead(KEYS.LEGACY, []);
    revised = Array.isArray(legacy) ? legacy : [];
    safeWrite(KEYS.REVISED, revised);
  }
  let srsData = safeRead(KEYS.SRS, {});
  if (!srsData || typeof srsData !== 'object' || Array.isArray(srsData)) srsData = {};
  let bookmarks = safeRead(KEYS.BOOKMARKS, []);
  if (!Array.isArray(bookmarks)) bookmarks = [];
  let notes = safeRead(KEYS.NOTES, {});
  if (!notes || typeof notes !== 'object' || Array.isArray(notes)) notes = {};
  let examDate = safeRead(KEYS.EXAM, '');
  if (typeof examDate !== 'string') examDate = '';
  let lastId = safeRead(KEYS.LAST, null);
  let prefs = safeRead(KEYS.PREFS, { theme: 'light', scale: 1 });
  if (!prefs || typeof prefs !== 'object') prefs = { theme: 'light', scale: 1 };

  let currentUnit = 'ALL';
  let currentView = 'home'; // 'home' | 'question'
  let currentId = null;
  let twoMinMode = false;
  let recallMode = false;
  let flowPaused = false;
  let drawTimers = {};
  let drawState = {};
  let zoomState = { qId: null, diagIdx: 0, sketch: false, hideLabels: false };
  let flashState = { cards: [], idx: 0, flipped: false };
  let quizState = { items: [], idx: 0, score: 0, answered: false };
  let mockTimer = null;
  let ttsRate = 1;

  function stripHtml(html) {
    return (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getSearchText(item) {
    const secText = (item.sections || []).map(s => s.heading + ' ' + stripHtml(s.html)).join(' ');
    const mem = item.memory || {};
    const memText = [mem.mnemonic || '', (mem.expansion || []).join(' '), mem.story || '', mem.flow || '', (mem.revise30s || []).join(' ')].join(' ');
    const stText = (item.selfTest || []).map(x => x.q + ' ' + x.a).join(' ');
    return [item.code, item.unit, item.title, item.keywords || '', secText, memText, stText, (item.commonMistakes || []).join(' ')].join(' ').toLowerCase();
  }

  function isDueToday(id) {
    const rec = srsData[id];
    if (!rec || typeof rec.dueAt !== 'number') return true;
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    return rec.dueAt <= end.getTime();
  }

  function applyTheme() {
    document.body.classList.remove('theme-light', 'theme-dark', 'theme-sepia');
    document.body.classList.add('theme-' + (prefs.theme || 'light'));
    const labels = { light: '☀ Light', dark: '🌙 Dark', sepia: '📜 Sepia' };
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = labels[prefs.theme] || '☀ Light';
  }

  function updateProgress() {
    const qs = window.QUESTIONS || [];
    const total = qs.length || 27;
    const valid = new Set(qs.map(x => x.id));
    const count = revised.filter(id => valid.has(id)).length;
    const pct = total ? Math.round((count / total) * 100) : 0;
    document.getElementById('progressBar').style.width = pct + '%';
    document.getElementById('progressCount').textContent = `${count} / ${total} Revised`;
    document.getElementById('progressPct').textContent = `${pct}%`;

    const dueCount = qs.filter(q => isDueToday(q.id)).length;
    const dueBtn = document.getElementById('dueTabBtn');
    if (dueBtn) dueBtn.textContent = `Due (${dueCount})`;
  }

  window.setUnit = function (unit, btn) {
    currentUnit = unit;
    document.querySelectorAll('.unit-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    window.renderList();
  };

  window.renderList = function () {
    const q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
    const listEl = document.getElementById('qList');
    const qs = window.QUESTIONS || [];

    const filtered = qs.filter(item => {
      const unitOk =
        currentUnit === 'ALL' ||
        (currentUnit === 'DUE' && isDueToday(item.id)) ||
        (currentUnit === 'BOOKMARKED' && bookmarks.includes(item.id)) ||
        item.unit === currentUnit;
      const textOk = !q || getSearchText(item).includes(q);
      return unitOk && textOk;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<p style="padding:14px;font-size:0.85rem;color:var(--muted);">No matching questions.</p>';
      return;
    }

    listEl.innerHTML = filtered.map(item => `
      <button class="q-btn ${currentView === 'question' && item.id === currentId ? 'active' : ''}" onclick="window.selectQuestion(${item.id})">
        <span class="q-badge">${item.code}</span>
        <span class="q-title">${item.title}</span>
        ${bookmarks.includes(item.id) ? '<span title="Bookmarked" style="color:#eab308;">&#9733;</span>' : ''}
        ${revised.includes(item.id) ? '<span class="q-done">&#10003;</span>' : ''}
      </button>
    `).join('');
  };

  function highlightMatches(container, query) {
    if (!query || query.length < 2 || !container) return;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escaped})`, 'gi');
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const targets = [];
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT|BUTTON|MARK)$/i.test(p.tagName) || p.closest('svg')) continue;
      if (re.test(node.nodeValue)) targets.push(node);
      re.lastIndex = 0;
    }
    targets.slice(0, 60).forEach(tNode => {
      const frag = document.createDocumentFragment();
      const parts = tNode.nodeValue.split(re);
      parts.forEach((part, idx) => {
        if (idx % 2 === 1) {
          const mk = document.createElement('mark');
          mk.className = 'search-hit';
          mk.textContent = part;
          frag.appendChild(mk);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      tNode.parentNode.replaceChild(frag, tNode);
    });
  }

  window.refreshHighlight = function () {
    if (currentView === 'question' && currentId !== null) {
      window.selectQuestion(currentId, false);
    }
  };

  window.showDashboard = function (updateHash = true) {
    stopSpeech();
    currentView = 'home';
    document.body.setAttribute('data-unit', 'Unit 1');
    if (updateHash) {
      try { window.history.replaceState(null, '', '#home'); } catch (e) { window.location.hash = '#home'; }
    }

    const qs = window.QUESTIONS || [];
    const dueQs = qs.filter(q => isDueToday(q.id));
    const continueItem = qs.find(q => q.id === lastId) || qs[0];

    let countdownText = 'Set your exam date to track days left.';
    if (examDate) {
      const diff = Math.ceil((new Date(examDate + 'T09:00:00') - new Date()) / 86400000);
      countdownText = diff > 0 ? `${diff} day(s) remaining!` : (diff === 0 ? 'Exam is TODAY — best of luck!' : 'Exam date passed');
    }

    const unitCardsHtml = UNIT_META.map(um => {
      const uQs = qs.filter(q => q.unit === um.unit);
      const total = uQs.length;
      const done = uQs.filter(q => revised.includes(q.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const r = 19;
      const c = 2 * Math.PI * r;
      const offset = c - (pct / 100) * c;

      return `
        <div class="unit-card" style="--card-accent:${um.color}; --card-soft:${um.soft};">
          <div class="unit-card-top">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="unit-icon-wrap">${um.icon}</div>
              <div>
                <div style="font-size:0.75rem;font-weight:700;color:${um.color};">${um.unit}</div>
                <h3>${um.name}</h3>
              </div>
            </div>
            <div class="ring-wrap">
              <svg width="48" height="48" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="${r}" fill="none" stroke="var(--border)" stroke-width="4"/>
                <circle cx="24" cy="24" r="${r}" fill="none" stroke="${um.color}" stroke-width="4" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 24 24)" stroke-linecap="round"/>
              </svg>
              <span class="ring-label">${pct}%</span>
            </div>
          </div>
          <p>${done} / ${total} questions revised ${total === 0 ? '(Coming next)' : ''}</p>
          <div class="unit-card-btns">
            <button class="action-btn btn-primary" style="background:${um.color};border-color:${um.color};${total ? '' : 'opacity:0.42;'}" ${total ? `onclick="window.openUnit('${um.unit}')"` : 'disabled'}>Open Unit</button>
            <button class="action-btn" ${total ? `onclick="window.openQuizModal('${um.unit}')"` : 'disabled'}>Unit Quiz</button>
            <button class="action-btn" ${total ? `onclick="window.openFlashcardsModal('${um.unit}')"` : 'disabled'}>Flashcards</button>
          </div>
        </div>
      `;
    }).join('');

    const areaEl = document.getElementById('workspaceArea');
    areaEl.innerHTML = `
      <div class="dashboard">
        <div class="dash-hero">
          <div style="flex:1;min-width:240px;">
            <span class="unit-pill" style="background:var(--u-soft);color:var(--u-ink);padding:3px 10px;border-radius:99px;font-size:0.75rem;font-weight:700;">GCOEA B.Tech Sem 1 &bull; SH1222</span>
            <h2 style="margin:8px 0 6px;">Engineering Chemistry Master Portal</h2>
            <p style="color:var(--muted);font-size:0.92rem;">6-mark structured answers, interactive textbook schematics, active recall, flashcards, Lime-Soda step calculator, and timed mock tests — 100% offline.</p>
            <div class="dash-actions">
              ${continueItem ? `<button class="action-btn btn-primary" onclick="window.selectQuestion(${continueItem.id})">&#9654; Continue: ${continueItem.code}</button>` : ''}
              <button class="action-btn" onclick="window.openDueReview()">&#128197; Due Today (${dueQs.length})</button>
              <button class="action-btn" onclick="window.openFormulaModal('calc')">&#129518; Lime-Soda Calculator</button>
              <button class="action-btn" onclick="window.openMockModal()">&#9201; Timed Mock Test</button>
              <button class="action-btn" onclick="window.openBackupModal()">&#128190; Export / Import</button>
              <button class="action-btn" onclick="window.openAppModal()">&#128241; Phone App / Share</button>
            </div>
          </div>
          <div class="countdown-box">
            <label for="examDateInput">Exam Countdown Date</label>
            <input type="date" id="examDateInput" value="${examDate}" onchange="window.saveExamDate(this.value)">
            <div class="countdown-days">${countdownText}</div>
          </div>
        </div>

        <div class="unit-grid">${unitCardsHtml}</div>
      </div>
    `;
    areaEl.scrollTop = 0;
    window.renderList();
    if (window.innerWidth <= 860) window.toggleSidebar(false);
  };

  window.saveExamDate = function (val) {
    examDate = val || '';
    safeWrite(KEYS.EXAM, examDate);
    window.showDashboard(false);
  };

  window.openUnit = function (unit) {
    const qs = window.QUESTIONS || [];
    const tabBtn = document.querySelector(`.unit-tab[data-unit="${unit}"]`);
    window.setUnit(unit, tabBtn);
    const first = qs.find(q => q.unit === unit);
    if (first) window.selectQuestion(first.id);
  };

  window.openDueReview = function () {
    const qs = window.QUESTIONS || [];
    const dueTab = document.getElementById('dueTabBtn');
    window.setUnit('DUE', dueTab);
    const firstDue = qs.find(q => isDueToday(q.id));
    if (firstDue) window.selectQuestion(firstDue.id);
    else alert('All questions are up to date for today!');
  };

  function buildDiagramHtml(item, d, idx, includeToolbar) {
    const key = `${item.id}-${idx}`;
    const stageId = `stage-${key}`;
    const steps = d.drawSteps || [];
    return `
      <div class="diagram-box">
        ${includeToolbar ? `
        <div class="diagram-toolbar">
          <div class="diagram-tabs">
            <button class="diag-btn active" id="tab-det-${key}" onclick="window.switchDiagMode(${item.id}, ${idx}, false)">Detailed (learn)</button>
            <button class="diag-btn" id="tab-sk-${key}" onclick="window.switchDiagMode(${item.id}, ${idx}, true)">Exam sketch (3 min)</button>
          </div>
          <div class="diagram-tools">
            <button class="diag-btn" id="lbl-btn-${key}" onclick="window.toggleDiagLabels(${item.id}, ${idx})">Hide Labels (Quiz)</button>
            ${steps.length ? `<button class="diag-btn" id="dp-btn-${key}" onclick="window.toggleDrawPlayer(${item.id}, ${idx})">&#9998; Draw Player</button>` : ''}
            <button class="diag-btn" onclick="window.toggleFlowPause()">${flowPaused ? '&#9654; Resume Flow' : '&#9208; Pause Flow'}</button>
            <button class="diag-btn" onclick="window.openDiagramZoom(${item.id}, ${idx})">&#128269; Zoom</button>
            <button class="diag-btn" onclick="window.downloadDiagramPng(${item.id}, ${idx})">&#11015; PNG</button>
          </div>
        </div>` : ''}
        <div class="svg-stage" id="${stageId}" onclick="window.handleStageClick(event, ${item.id}, ${idx})">${d.svg}</div>
        <div class="diagram-cap">${d.caption || d.title || ''}</div>
        ${steps.length ? `
          <div class="draw-player" id="dp-${key}">
            <div class="draw-player-bar">
              <strong id="dp-status-${key}">Step 1 of ${steps.length}</strong>
              <div style="display:flex;gap:4px;">
                <button class="diag-btn" onclick="window.stepDraw(${item.id}, ${idx}, -1)">&#9664; Prev</button>
                <button class="diag-btn" id="dp-play-${key}" onclick="window.toggleDrawAuto(${item.id}, ${idx})">&#9654; Play</button>
                <button class="diag-btn" onclick="window.stepDraw(${item.id}, ${idx}, 1)">Next &#9654;</button>
                <button class="diag-btn" onclick="window.resetDraw(${item.id}, ${idx})">Show Full</button>
              </div>
            </div>
            <p id="dp-text-${key}" style="margin:0;">${steps[0]}</p>
          </div>` : ''}
      </div>
    `;
  }

  function renderQuestionHtml(item, isBatchPrint) {
    const wordCount = stripHtml((item.sections || []).map(s => s.html).join(' ')).split(/\s+/).filter(Boolean).length;
    const readMin = Math.max(1, Math.ceil(wordCount / 180));
    const isBookmarked = bookmarks.includes(item.id);
    const diagramsHtml = (item.diagrams || []).map((d, idx) => buildDiagramHtml(item, d, idx, !isBatchPrint)).join('');

    if (twoMinMode && !isBatchPrint && item.revision2Min) {
      const r2 = item.revision2Min;
      return `
        <div class="hero-band">
          <div class="hero-badges">
            <span class="hero-badge">${item.unit} &bull; ${item.code}</span>
            <span class="hero-badge">2-Minute Quick Revision</span>
          </div>
          <h2>${item.title}</h2>
          <div class="hero-controls">
            <button class="hero-btn active" onclick="window.toggleTwoMinMode()">Switch to Full 6-Mark Answer</button>
            <button class="hero-btn" onclick="window.toggleBookmark(${item.id})">${isBookmarked ? '&#9733; Bookmarked' : '&#9734; Bookmark'}</button>
          </div>
        </div>
        <div class="section-card block-def"><h3>Must-Write Keywords</h3><ul>${(r2.keywords || []).map(k => `<li>${k}</li>`).join('')}</ul></div>
        <div class="section-card"><h3>Key Equations &amp; Data</h3><div class="eq">${r2.equations || ''}</div><ul>${(r2.bullets || []).map(b => `<li>${b}</li>`).join('')}</ul></div>
        ${diagramsHtml}
      `;
    }

    const tocHtml = (item.sections || []).map((sec, sIdx) => `<a class="toc-link" href="#sec-${sIdx}" onclick="event.preventDefault(); document.getElementById('sec-${sIdx}')?.scrollIntoView({behavior:'smooth'});">${sec.heading}</a>`).join('');

    const sectionsHtml = (item.sections || []).map((sec, sIdx) => `
      <section class="section-card" id="sec-${sIdx}">
        <div class="section-header">
          <h3>${sec.icon || '&#128216;'} ${sec.heading}</h3>
          ${!isBatchPrint && recallMode ? `<button class="action-btn" onclick="window.revealSection(${sIdx}, this)">Reveal Section</button>` : ''}
        </div>
        <div class="section-body ${!isBatchPrint && recallMode ? 'recall-hidden' : ''}" id="sec-body-${sIdx}">
          ${sec.html}
        </div>
      </section>
    `).join('');

    const mem = item.memory || {};
    const memoryHtml = mem.mnemonic ? `
      <div class="memory-card">
        <h3>&#128161; Memory System &amp; 30-Second Recall</h3>
        <p><strong>Mnemonic:</strong> ${mem.mnemonic}</p>
        ${mem.expansion && mem.expansion.length ? `<ul>${mem.expansion.map(e => `<li>${e}</li>`).join('')}</ul>` : ''}
        ${mem.story ? `<p><strong>Story / Analogy:</strong> ${mem.story}</p>` : ''}
        ${mem.flow ? `<div class="eq" style="margin:8px 0;"><strong>Flow:</strong> ${mem.flow}</div>` : ''}
        ${mem.revise30s && mem.revise30s.length ? `<p><strong>30-Second Revision:</strong></p><ul>${mem.revise30s.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      </div>
    ` : '';

    const selfTestHtml = (item.selfTest && item.selfTest.length) ? `
      <div class="section-card self-test-card">
        <div class="section-header"><h3>&#9989; Self-Test Practice (${item.selfTest.length} Questions)</h3></div>
        ${item.selfTest.map((st, idx) => `
          <div class="self-test-item">
            <div class="st-q">
              <span><strong>Q${idx + 1}.</strong> ${st.q}</span>
              <button class="action-btn" onclick="window.toggleSelfTest(${item.id}, ${idx}, this)">Show Answer</button>
            </div>
            <div class="st-a" id="st-a-${item.id}-${idx}">${st.a}</div>
          </div>
        `).join('')}
      </div>
    ` : '';

    const mistakesHtml = (item.commonMistakes && item.commonMistakes.length) ? `
      <div class="mistakes-card">
        <h3>&#9888; Common Exam Mistakes</h3>
        <ul>${item.commonMistakes.map(m => `<li>${m}</li>`).join('')}</ul>
      </div>
    ` : '';

    const notesHtml = !isBatchPrint ? `
      <div class="section-card">
        <div class="section-header"><h3>&#128221; Personal Notes</h3><span style="font-size:0.76rem;color:var(--muted);">Auto-saved locally</span></div>
        <textarea class="notes-textarea" placeholder="Write your own shortcut, class note, or professor tip..." oninput="window.saveNote(${item.id}, this.value)">${(notes[item.id] || '').replace(/</g, '&lt;')}</textarea>
      </div>
    ` : '';

    const mainCol = `
      <div class="answer-main">
        <div class="hero-band">
          <div class="hero-badges">
            <span class="hero-badge">${item.unit} &bull; ${item.code}</span>
            <span class="hero-badge">6 Marks</span>
            <span class="hero-badge">~${readMin} min read</span>
          </div>
          <h2>${item.title}</h2>
          ${!isBatchPrint ? `
          <div class="hero-controls">
            <button class="hero-btn ${twoMinMode ? 'active' : ''}" onclick="window.toggleTwoMinMode()">${twoMinMode ? 'Full 6-Mark Answer' : '2-Minute Revision'}</button>
            <button class="hero-btn ${isBookmarked ? 'active' : ''}" onclick="window.toggleBookmark(${item.id})">${isBookmarked ? '&#9733; Saved' : '&#9734; Save'}</button>
            <button class="hero-btn" onclick="window.openFlashcardsModal(null, ${item.id})">&#127183; Flashcards</button>
            <button class="hero-btn ${revised.includes(item.id) ? 'active' : ''}" onclick="window.toggleRevised()">${revised.includes(item.id) ? 'Revised &#10003;' : 'Mark Revised'}</button>
          </div>` : ''}
        </div>

        ${!isBatchPrint ? `
        <div class="tts-bar">
          <span style="font-size:0.84rem;font-weight:600;" id="ttsStatus">&#128266; Read Aloud</span>
          <div class="tts-controls">
            <button class="action-btn" onclick="window.ttsPlay(${item.id})">&#9654; Play</button>
            <button class="action-btn" onclick="window.ttsPauseResume()">&#9208; Pause/Resume</button>
            <button class="action-btn" onclick="window.ttsStop()">&#9209; Stop</button>
            <select class="action-btn" onchange="window.setTtsRate(this.value)" aria-label="Speech speed">
              <option value="0.85" ${ttsRate === 0.85 ? 'selected' : ''}>0.85x</option>
              <option value="1" ${ttsRate === 1 ? 'selected' : ''}>1.0x</option>
              <option value="1.25" ${ttsRate === 1.25 ? 'selected' : ''}>1.25x</option>
              <option value="1.5" ${ttsRate === 1.5 ? 'selected' : ''}>1.5x</option>
            </select>
          </div>
        </div>` : ''}

        <div class="examiner-box">
          <strong>Suggested 6-Mark Split (Suggested guide, not official):</strong>
          Definition &amp; Principle: 1 &bull; Explanation / Mechanism: 2 &bull; Equations / Table: 1 &bull; Labelled Diagram: 1.5 &bull; Uses / Advantages: 0.5
        </div>

        ${!isBatchPrint && recallMode ? `
        <div class="examiner-box" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span><strong>Active Recall Mode:</strong> Headings shown; tap Reveal on each section to self-check.</span>
          <button class="action-btn" onclick="window.revealAllSections()">Reveal All</button>
        </div>` : ''}

        ${diagramsHtml}
        ${sectionsHtml}
        ${memoryHtml}
        ${selfTestHtml}
        ${mistakesHtml}
        ${notesHtml}
      </div>
    `;

    if (isBatchPrint) return mainCol;

    return `
      <div class="answer-shell">
        ${mainCol}
        <aside class="sticky-toc" aria-label="Section Contents">
          <h4>On This Page</h4>
          ${tocHtml}
          <hr style="margin:10px 0;border:none;border-top:1px solid var(--border);">
          <button class="action-btn" style="width:100%;margin-bottom:6px;" onclick="window.openQuizModal(${JSON.stringify(item.unit).replace(/"/g, '&quot;')})">&#128221; ${item.unit} Quiz</button>
          <button class="action-btn" style="width:100%;" onclick="window.showDashboard()">&#127968; Back to Dashboard</button>
        </aside>
      </div>
    `;
  }

  window.selectQuestion = function (id, updateHash = true) {
    const qs = window.QUESTIONS || [];
    const item = qs.find(x => x.id === id);
    if (!item) return;

    stopSpeech();
    Object.values(drawTimers).forEach(t => clearInterval(t));
    drawTimers = {};
    drawState = {};

    currentView = 'question';
    currentId = id;
    lastId = id;
    safeWrite(KEYS.LAST, id);
    document.body.setAttribute('data-unit', item.unit);

    if (updateHash) {
      try { window.history.replaceState(null, '', '#q' + id); } catch (e) { window.location.hash = '#q' + id; }
    }

    const idx = qs.findIndex(x => x.id === id);
    const prevId = idx > 0 ? qs[idx - 1].id : null;
    const nextId = idx < qs.length - 1 ? qs[idx + 1].id : null;
    const srsRec = srsData[id];
    const srsStatus = srsRec
      ? `Spaced Revision: <strong>${srsRec.rating}</strong> &bull; Next due <strong>${new Date(srsRec.dueAt).toLocaleDateString()}</strong>`
      : 'Spaced Revision: Rate your confidence after reading:';

    const srsBar = `
      <div class="srs-bar">
        <span>${srsStatus}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="action-btn" style="border-color:#dc2626;color:#dc2626;" onclick="window.rateQuestion(${id}, 'Again')">Again (Today)</button>
          <button class="action-btn" style="border-color:#ca8a04;color:#b45309;" onclick="window.rateQuestion(${id}, 'Hard')">Hard (1d)</button>
          <button class="action-btn" style="border-color:#15803D;color:#15803D;" onclick="window.rateQuestion(${id}, 'Easy')">Easy (3d+)</button>
        </div>
      </div>
    `;

    const navBar = `
      <div class="nav-footer">
        <button class="action-btn" ${prevId ? `onclick="window.selectQuestion(${prevId})"` : 'disabled style="opacity:0.4"'}>&larr; Previous</button>
        <button class="action-btn" onclick="window.showDashboard()">&#127968; Units</button>
        <button class="action-btn" ${nextId ? `onclick="window.selectQuestion(${nextId})"` : 'disabled style="opacity:0.4"'}>Next &rarr;</button>
      </div>
    `;

    const area = document.getElementById('workspaceArea');
    area.innerHTML = renderQuestionHtml(item, false) + srsBar + navBar;
    area.scrollTop = 0;

    const q = (document.getElementById('searchInput').value || '').trim();
    if (q) highlightMatches(area, q);

    window.renderList();
    if (window.innerWidth <= 860) window.toggleSidebar(false);
  };

  /* Diagram Controls + Step-by-Step Draw Player */
  window.switchDiagMode = function (qId, idx, useSketch) {
    const item = (window.QUESTIONS || []).find(q => q.id === qId);
    if (!item || !item.diagrams[idx]) return;
    const d = item.diagrams[idx];
    const key = `${qId}-${idx}`;
    const stage = document.getElementById(`stage-${key}`);
    if (!stage) return;
    stage.innerHTML = useSketch ? (d.examSketch || d.svg) : d.svg;
    document.getElementById(`tab-det-${key}`).classList.toggle('active', !useSketch);
    document.getElementById(`tab-sk-${key}`).classList.toggle('active', useSketch);
    window.resetDraw(qId, idx, true);
  };

  window.toggleDiagLabels = function (qId, idx) {
    const key = `${qId}-${idx}`;
    const stage = document.getElementById(`stage-${key}`);
    const btn = document.getElementById(`lbl-btn-${key}`);
    if (!stage) return;
    const hidden = stage.classList.toggle('labels-hidden');
    stage.querySelectorAll('.svg-label-item').forEach(el => el.classList.remove('revealed'));
    if (btn) {
      btn.classList.toggle('active', hidden);
      btn.textContent = hidden ? 'Show Labels' : 'Hide Labels (Quiz)';
    }
  };

  window.handleStageClick = function (ev, qId, idx) {
    const stage = document.getElementById(`stage-${qId}-${idx}`);
    if (!stage) return;
    if (stage.classList.contains('labels-hidden')) {
      const lbl = ev.target.closest ? ev.target.closest('.svg-label-item') : null;
      if (lbl) { lbl.classList.toggle('revealed'); return; }
    }
    window.openDiagramZoom(qId, idx);
  };

  window.toggleFlowPause = function () {
    flowPaused = !flowPaused;
    document.body.classList.toggle('flow-paused', flowPaused);
    if (currentView === 'question' && currentId !== null) {
      document.querySelectorAll('[onclick="window.toggleFlowPause()"]').forEach(b => {
        b.innerHTML = flowPaused ? '&#9654; Resume Flow' : '&#9208; Pause Flow';
      });
    }
  };

  function applyDrawStep(qId, idx, stepNum) {
    const key = `${qId}-${idx}`;
    const item = (window.QUESTIONS || []).find(q => q.id === qId);
    const d = item && item.diagrams[idx];
    const stage = document.getElementById(`stage-${key}`);
    if (!d || !stage) return;
    const steps = d.drawSteps || [];
    const total = steps.length;
    const s = Math.max(1, Math.min(total, stepNum));
    drawState[key] = s;
    stage.querySelectorAll('[data-step]').forEach(el => {
      const elStep = Number(el.getAttribute('data-step'));
      el.classList.toggle('draw-step-hidden', elStep > s);
    });
    const stEl = document.getElementById(`dp-status-${key}`);
    const txEl = document.getElementById(`dp-text-${key}`);
    if (stEl) stEl.textContent = `Step ${s} of ${total}`;
    if (txEl) txEl.textContent = steps[s - 1] || '';
  }

  window.toggleDrawPlayer = function (qId, idx) {
    const key = `${qId}-${idx}`;
    const box = document.getElementById(`dp-${key}`);
    if (!box) return;
    const open = box.classList.toggle('open');
    if (open) applyDrawStep(qId, idx, 1);
    else window.resetDraw(qId, idx, true);
  };

  window.stepDraw = function (qId, idx, delta) {
    const key = `${qId}-${idx}`;
    const cur = drawState[key] || 1;
    applyDrawStep(qId, idx, cur + delta);
  };

  window.toggleDrawAuto = function (qId, idx) {
    const key = `${qId}-${idx}`;
    const btn = document.getElementById(`dp-play-${key}`);
    if (drawTimers[key]) {
      clearInterval(drawTimers[key]);
      delete drawTimers[key];
      if (btn) btn.innerHTML = '&#9654; Play';
      return;
    }
    const item = (window.QUESTIONS || []).find(q => q.id === qId);
    const total = (item && item.diagrams[idx] && item.diagrams[idx].drawSteps || []).length;
    if (!total) return;
    if ((drawState[key] || 1) >= total) applyDrawStep(qId, idx, 1);
    if (btn) btn.innerHTML = '&#9208; Pause';
    drawTimers[key] = setInterval(() => {
      const next = (drawState[key] || 1) + 1;
      if (next > total) {
        clearInterval(drawTimers[key]);
        delete drawTimers[key];
        if (btn) btn.innerHTML = '&#9654; Play';
      } else {
        applyDrawStep(qId, idx, next);
      }
    }, 1800);
  };

  window.resetDraw = function (qId, idx, keepBoxState) {
    const key = `${qId}-${idx}`;
    if (drawTimers[key]) { clearInterval(drawTimers[key]); delete drawTimers[key]; }
    const stage = document.getElementById(`stage-${key}`);
    if (stage) stage.querySelectorAll('[data-step]').forEach(el => el.classList.remove('draw-step-hidden'));
    if (!keepBoxState) {
      const box = document.getElementById(`dp-${key}`);
      if (box) box.classList.remove('open');
    }
  };

  function exportSvgAsPng(svgEl, filename) {
    if (!svgEl) return;
    try {
      const cloned = svgEl.cloneNode(true);
      cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const vb = (cloned.getAttribute('viewBox') || '0 0 900 560').split(/\s+/).map(Number);
      const w = (vb[2] || 900) * 2;
      const h = (vb[3] || 560) * 2;
      cloned.setAttribute('width', String(w));
      cloned.setAttribute('height', String(h));
      const xml = new XMLSerializer().serializeToString(cloned);
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/png');
        if (window.AndroidBridge && window.AndroidBridge.saveFile) {
          window.AndroidBridge.saveFile(filename, 'image/png', dataUrl, true);
          return;
        }
        const a = document.createElement('a');
        a.download = filename;
        a.href = dataUrl;
        a.click();
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } catch (e) {
      alert('PNG export blocked by file security. Use Print / Save PDF.');
    }
  }

  window.downloadDiagramPng = function (qId, idx) {
    const item = (window.QUESTIONS || []).find(q => q.id === qId);
    const svgEl = document.getElementById(`stage-${qId}-${idx}`)?.querySelector('svg');
    exportSvgAsPng(svgEl, `${item ? item.code : 'diagram'}-fig${idx + 1}.png`);
  };

  window.openDiagramZoom = function (qId, idx) {
    const item = (window.QUESTIONS || []).find(q => q.id === qId);
    if (!item || !item.diagrams[idx]) return;
    const key = `${qId}-${idx}`;
    zoomState = {
      qId, diagIdx: idx,
      sketch: document.getElementById(`tab-sk-${key}`)?.classList.contains('active') || false,
      hideLabels: document.getElementById(`stage-${key}`)?.classList.contains('labels-hidden') || false
    };
    renderZoomModal();
    document.getElementById('zoomModal').classList.add('open');
  };

  function renderZoomModal() {
    const item = (window.QUESTIONS || []).find(q => q.id === zoomState.qId);
    if (!item) return;
    const d = item.diagrams[zoomState.diagIdx];
    const body = document.getElementById('zoomBody');
    body.innerHTML = zoomState.sketch ? (d.examSketch || d.svg) : d.svg;
    body.classList.toggle('labels-hidden', zoomState.hideLabels);
    body.onclick = function (ev) {
      if (body.classList.contains('labels-hidden')) {
        const lbl = ev.target.closest ? ev.target.closest('.svg-label-item') : null;
        if (lbl) lbl.classList.toggle('revealed');
      }
    };
    document.getElementById('zoomTitle').textContent = `${item.code} — ${d.title || 'Diagram'}`;
    document.getElementById('zoomCap').textContent = d.caption || '';
    document.getElementById('zoomModeBtn').textContent = zoomState.sketch ? 'Detailed View' : 'Exam Sketch';
    document.getElementById('zoomLabelBtn').textContent = zoomState.hideLabels ? 'Show Labels' : 'Hide Labels';
  }

  window.toggleZoomSketch = function () { zoomState.sketch = !zoomState.sketch; renderZoomModal(); };
  window.toggleZoomLabels = function () { zoomState.hideLabels = !zoomState.hideLabels; renderZoomModal(); };
  window.downloadZoomPng = function () {
    const item = (window.QUESTIONS || []).find(q => q.id === zoomState.qId);
    exportSvgAsPng(document.getElementById('zoomBody').querySelector('svg'), `${item ? item.code : 'diagram'}-fig${zoomState.diagIdx + 1}.png`);
  };

  /* Study Mode Toggles */
  window.toggleTwoMinMode = function () {
    twoMinMode = !twoMinMode;
    if (currentView === 'question' && currentId !== null) window.selectQuestion(currentId, false);
  };
  window.toggleRecallMode = function () {
    recallMode = !recallMode;
    document.getElementById('recallBtn').classList.toggle('active-mode', recallMode);
    const qs = window.QUESTIONS || [];
    if (currentView === 'question' && currentId !== null) {
      window.selectQuestion(currentId, false);
    } else if (recallMode && qs.length) {
      window.selectQuestion(lastId || qs[0].id, true);
    }
  };
  window.revealSection = function (sIdx, btn) {
    const el = document.getElementById(`sec-body-${sIdx}`);
    if (!el) return;
    const h = el.classList.toggle('recall-hidden');
    btn.textContent = h ? 'Reveal Section' : 'Hide Section';
  };
  window.revealAllSections = function () {
    document.querySelectorAll('.section-body').forEach(el => el.classList.remove('recall-hidden'));
  };
  window.toggleSelfTest = function (qId, idx, btn) {
    const a = document.getElementById(`st-a-${qId}-${idx}`);
    if (!a) return;
    const open = a.classList.toggle('open');
    btn.textContent = open ? 'Hide Answer' : 'Show Answer';
  };

  window.toggleBookmark = function (id) {
    if (bookmarks.includes(id)) bookmarks = bookmarks.filter(x => x !== id);
    else bookmarks.push(id);
    safeWrite(KEYS.BOOKMARKS, bookmarks);
    if (currentView === 'question' && currentId === id) window.selectQuestion(id, false);
    else window.renderList();
  };

  window.saveNote = function (id, text) {
    notes[id] = text;
    safeWrite(KEYS.NOTES, notes);
  };

  window.toggleRevised = function () {
    if (currentId === null) return;
    if (revised.includes(currentId)) revised = revised.filter(x => x !== currentId);
    else revised.push(currentId);
    safeWrite(KEYS.REVISED, revised);
    updateProgress();
    window.selectQuestion(currentId, false);
  };

  window.rateQuestion = function (id, rating) {
    const now = Date.now();
    const prev = srsData[id] && typeof srsData[id].intervalDays === 'number' ? srsData[id].intervalDays : 0;
    const intervalDays = rating === 'Hard' ? 1 : (rating === 'Easy' ? Math.max(3, prev ? prev * 2 : 3) : 0);
    srsData[id] = { rating, intervalDays, dueAt: now + intervalDays * 86400000 };
    safeWrite(KEYS.SRS, srsData);
    if (rating === 'Easy' && !revised.includes(id)) {
      revised.push(id);
      safeWrite(KEYS.REVISED, revised);
    }
    updateProgress();
    if (currentView === 'question' && currentId === id) window.selectQuestion(id, false);
  };

  /* Formula Sheet & Lime-Soda Step Calculator */
  const CALC_SALTS = [
    { key: 'caHco3', label: 'Ca(HCO3)2', mw: 162, factor: '100/162', l: 1, s: 0, rule: '+1 L' },
    { key: 'mgHco3', label: 'Mg(HCO3)2', mw: 146, factor: '100/146', l: 2, s: 0, rule: '+2 L' },
    { key: 'caCl2', label: 'CaCl2', mw: 111, factor: '100/111', l: 0, s: 1, rule: '+1 S' },
    { key: 'caSo4', label: 'CaSO4', mw: 136, factor: '100/136', l: 0, s: 1, rule: '+1 S' },
    { key: 'mgCl2', label: 'MgCl2', mw: 95, factor: '100/95', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'mgSo4', label: 'MgSO4', mw: 120, factor: '100/120', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'hcl', label: 'HCl', mw: 73, factor: '100/73', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'h2so4', label: 'H2SO4', mw: 98, factor: '100/98', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'co2', label: 'CO2', mw: 44, factor: '100/44', l: 1, s: 0, rule: '+1 L' },
    { key: 'naHco3', label: 'NaHCO3', mw: 168, factor: '100/168', l: 1, s: -1, rule: '+1 L, -1 S' },
    { key: 'alum', label: 'Al2(SO4)3', mw: 114, factor: '100/114', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'feso4', label: 'FeSO4.7H2O', mw: 278, factor: '100/278', l: 1, s: 1, rule: '+1 L, +1 S' },
    { key: 'naAlo2', label: 'NaAlO2', mw: 164, factor: '100/164', l: -1, s: 0, rule: '-1 L' },
    { key: 'nacl', label: 'NaCl (Ignored)', mw: 0, factor: '—', l: 0, s: 0, rule: 'Ignored' }
  ];

  function renderFormulaAndCalc() {
    document.getElementById('formulaTabBody').innerHTML = `
      <div class="table-wrap">
        <table>
          <tr><th>Topic</th><th>Formula / Equation</th></tr>
          <tr><td><strong>Hardness Units</strong></td><td>1 ppm = 1 mg/L = 0.1 &deg;Fr = 0.07 &deg;Cl</td></tr>
          <tr><td><strong>CaCO<sub>3</sub> Equivalent</strong></td><td>Mass (mg/L) &times; (100 / 2 &times; Eq. Wt.)</td></tr>
          <tr><td><strong>Lime (mg)</strong></td><td>(74/100) &times; [Temp Ca + 2 Temp Mg + Perm Mg + CO<sub>2</sub> + Acids + Fe/Al + NaHCO<sub>3</sub> &minus; NaAlO<sub>2</sub>] &times; V(L) &times; 100/%Purity</td></tr>
          <tr><td><strong>Soda (mg)</strong></td><td>(106/100) &times; [Perm Ca + Perm Mg + Acids + Fe/Al &minus; NaHCO<sub>3</sub>] &times; V(L) &times; 100/%Purity</td></tr>
          <tr><td><strong>Bomb Calorimeter</strong></td><td>GCV = [(W + w)(t<sub>2</sub> &minus; t<sub>1</sub> + cooling) &minus; (acid + fuse + thread)] / x</td></tr>
          <tr><td><strong>Dulong's Formula</strong></td><td>GCV = (1/100) [8080 C + 34500(H &minus; O/8) + 2240 S] kcal/kg ; NCV = GCV &minus; 0.09 &times; %H &times; 587</td></tr>
          <tr><td><strong>Ultimate Analysis</strong></td><td>%C = 12&Delta;CO<sub>2</sub>&times;100/(44W) | %H = 2&Delta;H<sub>2</sub>O&times;100/(18W) | %N = 1.4&times;V&times;N/W | %S = 32&times;BaSO<sub>4</sub>&times;100/(233W)</td></tr>
          <tr><td><strong>Viscosity Index &amp; Atom Economy</strong></td><td>VI = (L &minus; U)&times;100/(L &minus; H) | %AE = Molar mass desired product &times; 100 / Total molar mass reactants</td></tr>
        </table>
      </div>
    `;

    document.getElementById('calcTabBody').innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        <button class="action-btn" onclick="window.loadCalcPreset(1)">Load Q4 Problem 1 (10,000 L)</button>
        <button class="action-btn" onclick="window.loadCalcPreset(2)">Load Q4 Problem 2 (20,000 L)</button>
        <button class="action-btn" onclick="window.loadCalcPreset(3)">Load Q4 Problem 3 (1,000,000 L)</button>
        <button class="action-btn" onclick="window.loadCalcPreset(0)">Clear</button>
      </div>
      <div class="calc-grid">
        <div class="calc-field"><label>Volume (Litres)</label><input type="number" id="c-vol" value="10000" min="1"></div>
        <div class="calc-field"><label>Lime % Purity</label><input type="number" id="c-lp" value="100" min="1" max="100"></div>
        <div class="calc-field"><label>Soda % Purity</label><input type="number" id="c-sp" value="100" min="1" max="100"></div>
        ${CALC_SALTS.map(s => `<div class="calc-field"><label>${s.label} (mg/L)</label><input type="number" step="any" id="c-${s.key}" value="0" min="0"></div>`).join('')}
      </div>
      <button class="action-btn btn-primary" onclick="window.runLimeSodaCalc()">Calculate Step-by-Step</button>
      <div id="calcOutput" style="margin-top:12px;"></div>
    `;
  }

  window.loadCalcPreset = function (num) {
    CALC_SALTS.forEach(s => { const el = document.getElementById(`c-${s.key}`); if (el) el.value = 0; });
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    if (num === 1) {
      set('c-vol', 10000); set('c-lp', 100); set('c-sp', 100);
      set('c-caHco3', 16.2); set('c-mgHco3', 14.6); set('c-caCl2', 22.2); set('c-mgCl2', 9.5); set('c-caSo4', 13.6); set('c-mgSo4', 12.0);
    } else if (num === 2) {
      set('c-vol', 20000); set('c-lp', 84); set('c-sp', 92);
      set('c-caHco3', 40.5); set('c-mgHco3', 36.5); set('c-mgSo4', 30); set('c-caSo4', 34); set('c-caCl2', 27.75); set('c-nacl', 10);
    } else if (num === 3) {
      set('c-vol', 1000000); set('c-lp', 90); set('c-sp', 98);
      set('c-caHco3', 81); set('c-caCl2', 33.3); set('c-naHco3', 91.5); set('c-mgCl2', 37.5); set('c-mgHco3', 146); set('c-alum', 17.1);
    }
    window.runLimeSodaCalc();
  };

  window.runLimeSodaCalc = function () {
    const V = parseFloat(document.getElementById('c-vol').value) || 0;
    const lp = parseFloat(document.getElementById('c-lp').value) || 100;
    const sp = parseFloat(document.getElementById('c-sp').value) || 100;
    let lSum = 0, sSum = 0;
    const rows = [];
    CALC_SALTS.forEach(s => {
      const val = parseFloat(document.getElementById(`c-${s.key}`).value) || 0;
      if (val > 0) {
        const eq = s.mw ? Number(((val * 100) / s.mw).toFixed(2)) : 0;
        lSum += eq * s.l;
        sSum += eq * s.s;
        rows.push(`<tr><td>${s.label}</td><td>${val}</td><td>${s.factor}</td><td>${s.mw ? eq : 'Ignored'}</td><td>${s.rule}</td></tr>`);
      }
    });
    const limeMg = 0.74 * lSum * V * (100 / lp);
    const sodaMg = 1.06 * Math.max(0, sSum) * V * (100 / sp);
    document.getElementById('calcOutput').innerHTML = rows.length ? `
      <div class="table-wrap"><table><tr><th>Impurity</th><th>Conc (mg/L)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq (mg/L)</th><th>Rule</th></tr>${rows.join('')}</table></div>
      <div class="eq">
        <strong>Step 1 (Lime Bracket):</strong> &Sigma;L = ${lSum.toFixed(2)} mg/L &rarr; Lime = 0.74 &times; ${lSum.toFixed(2)} &times; ${V} &times; (100/${lp}) = <strong>${(limeMg / 1000).toFixed(2)} g (${(limeMg / 1e6).toFixed(3)} kg)</strong><br>
        <strong>Step 2 (Soda Bracket):</strong> &Sigma;S = ${sSum.toFixed(2)} mg/L &rarr; Soda = 1.06 &times; ${Math.max(0, sSum).toFixed(2)} &times; ${V} &times; (100/${sp}) = <strong>${(sodaMg / 1000).toFixed(2)} g (${(sodaMg / 1e6).toFixed(3)} kg)</strong>
      </div>` : '<p>Enter one or more impurity concentrations above.</p>';
  };

  window.openFormulaModal = function (tab = 'formulas') {
    if (!document.getElementById('formulaTabBody').innerHTML) renderFormulaAndCalc();
    window.switchFormulaTab(tab);
    document.getElementById('formulaModal').classList.add('open');
  };

  window.switchFormulaTab = function (tab) {
    document.getElementById('formulaTabBody').style.display = tab === 'formulas' ? 'block' : 'none';
    document.getElementById('calcTabBody').style.display = tab === 'calc' ? 'block' : 'none';
    document.getElementById('ftab-formulas').classList.toggle('active', tab === 'formulas');
    document.getElementById('ftab-calc').classList.toggle('active', tab === 'calc');
  };

  /* Flashcards */
  window.openFlashcardsModal = function (unitFilter, qIdFilter) {
    const qs = window.QUESTIONS || [];
    const pool = qIdFilter ? qs.filter(q => q.id === qIdFilter)
      : (unitFilter && unitFilter !== 'ALL' ? qs.filter(q => q.unit === unitFilter) : qs);
    const cards = [];
    pool.forEach(q => (q.flashcards || []).forEach(fc => cards.push({ ...fc, qId: q.id, code: q.code })));
    flashState = { cards, idx: 0, flipped: false };
    renderFlashcard();
    document.getElementById('flashModal').classList.add('open');
  };

  function renderFlashcard() {
    const body = document.getElementById('flashBody');
    if (!flashState.cards.length) {
      body.innerHTML = '<p>No flashcards loaded for this filter yet.</p>';
      return;
    }
    const c = flashState.cards[flashState.idx];
    body.innerHTML = `
      <p style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">Card ${flashState.idx + 1} / ${flashState.cards.length} (${c.code}) &bull; Tap card to flip</p>
      <div class="flashcard-box" onclick="window.flipFlashcard()">
        <strong style="font-size:1.05rem;">${flashState.flipped ? c.back : c.front}</strong>
        <span style="font-size:0.76rem;color:var(--muted);margin-top:10px;">${flashState.flipped ? '(Answer)' : '(Question — tap to reveal)'}</span>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;gap:6px;">
          <button class="action-btn" style="border-color:#dc2626;color:#dc2626;" onclick="window.rateQuestion(${c.qId}, 'Again'); window.nextFlashcard();">Again</button>
          <button class="action-btn" style="border-color:#ca8a04;color:#b45309;" onclick="window.rateQuestion(${c.qId}, 'Hard'); window.nextFlashcard();">Hard</button>
          <button class="action-btn" style="border-color:#15803D;color:#15803D;" onclick="window.rateQuestion(${c.qId}, 'Easy'); window.nextFlashcard();">Easy</button>
        </div>
        <button class="action-btn" onclick="window.nextFlashcard()">Next Card &rarr;</button>
      </div>
    `;
  }
  window.flipFlashcard = function () { flashState.flipped = !flashState.flipped; renderFlashcard(); };
  window.nextFlashcard = function () {
    if (!flashState.cards.length) return;
    flashState.idx = (flashState.idx + 1) % flashState.cards.length;
    flashState.flipped = false;
    renderFlashcard();
  };

  /* Unit Quiz */
  window.openQuizModal = function (unitFilter) {
    const qs = window.QUESTIONS || [];
    const cur = qs.find(q => q.id === currentId);
    const targetUnit = (unitFilter && unitFilter !== 'ALL') ? unitFilter : (unitFilter === 'ALL' ? null : (cur ? cur.unit : null));
    const pool = targetUnit ? qs.filter(q => q.unit === targetUnit) : qs;
    const items = [];
    pool.forEach(q => (q.quiz || []).forEach(qz => items.push({ ...qz, code: q.code })));
    quizState = { items, idx: 0, score: 0, answered: false };
    document.getElementById('quizHeader').textContent = `${targetUnit || 'All Units'} Practice Quiz`;
    renderQuiz();
    document.getElementById('quizModal').classList.add('open');
  };

  function renderQuiz() {
    const body = document.getElementById('quizBody');
    if (!quizState.items.length) { body.innerHTML = '<p>No quiz questions available yet.</p>'; return; }
    if (quizState.idx >= quizState.items.length) {
      body.innerHTML = `<h3>Quiz Complete!</h3><p>Score: <strong>${quizState.score} / ${quizState.items.length}</strong></p><button class="action-btn btn-primary" onclick="window.openQuizModal()">Restart Quiz</button>`;
      return;
    }
    const item = quizState.items[quizState.idx];
    body.innerHTML = `
      <p style="font-size:0.82rem;color:var(--muted);">Question ${quizState.idx + 1} / ${quizState.items.length} (${item.code}) &bull; Score: ${quizState.score}</p>
      <p style="font-weight:700;margin:8px 0 12px;">${item.q}</p>
      ${item.options.map((opt, i) => `<button class="quiz-opt" id="qopt-${i}" onclick="window.answerQuiz(${i})">${opt}</button>`).join('')}
      <div id="quizFeedback" style="margin-top:8px;font-size:0.88rem;"></div>
    `;
  }

  window.answerQuiz = function (choice) {
    if (quizState.answered || !quizState.items.length) return;
    quizState.answered = true;
    const item = quizState.items[quizState.idx];
    if (!item) return;
    const ok = choice === item.answer;
    if (ok) quizState.score++;
    document.getElementById(`qopt-${item.answer}`)?.classList.add('correct');
    if (!ok) document.getElementById(`qopt-${choice}`)?.classList.add('wrong');
    document.getElementById('quizFeedback').innerHTML = `
      <p><strong>${ok ? 'Correct!' : 'Incorrect.'}</strong> ${item.explain || ''}</p>
      <button class="action-btn btn-primary" style="margin-top:8px;" onclick="window.nextQuiz()">Next &rarr;</button>
    `;
  };

  window.nextQuiz = function () { quizState.idx++; quizState.answered = false; renderQuiz(); };

  /* Timed Mock Test */
  window.openMockModal = function () {
    if (mockTimer) clearInterval(mockTimer);
    const qs = window.QUESTIONS || [];
    document.getElementById('mockBody').innerHTML = `
      <p>Generate a randomized 6-mark exam mock paper from loaded questions (${qs.length} available) with a live timer and self-marking checklist.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
        <button class="action-btn btn-primary" onclick="window.startMock(3, 15)">Quick Mock (3 Qs, 15 min)</button>
        <button class="action-btn" onclick="window.startMock(5, 25)">Full Section Mock (5 Qs, 25 min)</button>
      </div>
    `;
    document.getElementById('mockModal').classList.add('open');
  };

  window.startMock = function (count, mins) {
    if (mockTimer) clearInterval(mockTimer);
    const pool = [...(window.QUESTIONS || [])].sort(() => Math.random() - 0.5).slice(0, Math.min(count, (window.QUESTIONS || []).length));
    let secs = mins * 60;
    document.getElementById('mockBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--u-soft);border-radius:8px;margin-bottom:12px;">
        <strong>Mock Paper (${pool.length} &times; 6 = ${pool.length * 6} Marks)</strong>
        <strong id="mockTimerDisplay">${mins}:00</strong>
      </div>
      ${pool.map((q, i) => `
        <div class="section-card" style="margin-bottom:10px;">
          <p><strong>Q${i + 1} (${q.code} — 6 Marks):</strong> ${q.title}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.84rem;margin-top:6px;">
            <label><input type="checkbox" class="mock-chk" value="1"> Def/Principle (1)</label>
            <label><input type="checkbox" class="mock-chk" value="2"> Explanation (2)</label>
            <label><input type="checkbox" class="mock-chk" value="1"> Equations/Table (1)</label>
            <label><input type="checkbox" class="mock-chk" value="1.5"> Diagram (1.5)</label>
            <label><input type="checkbox" class="mock-chk" value="0.5"> Uses/Adv (0.5)</label>
          </div>
        </div>
      `).join('')}
      <button class="action-btn btn-primary" onclick="window.scoreMock(${pool.length * 6})">Finish &amp; Calculate Score</button>
      <p id="mockScoreOut" style="margin-top:10px;font-weight:700;"></p>
    `;
    mockTimer = setInterval(() => {
      secs--;
      const el = document.getElementById('mockTimerDisplay');
      if (!el) { clearInterval(mockTimer); return; }
      const m = Math.floor(Math.max(0, secs) / 60);
      const s = String(Math.max(0, secs) % 60).padStart(2, '0');
      el.textContent = `${m}:${s}`;
      if (secs <= 0) clearInterval(mockTimer);
    }, 1000);
  };

  window.scoreMock = function (maxMarks) {
    if (mockTimer) clearInterval(mockTimer);
    let total = 0;
    document.querySelectorAll('.mock-chk:checked').forEach(cb => { total += parseFloat(cb.value) || 0; });
    document.getElementById('mockScoreOut').textContent = `Self-Marked Score: ${total} / ${maxMarks} Marks`;
  };

  /* Backup Export / Import */
  window.openBackupModal = function () { document.getElementById('backupModal').classList.add('open'); };
  window.exportProgressFile = function () {
    const data = { revised, srsData, bookmarks, notes, examDate, prefs, exportedAt: new Date().toISOString() };
    const jsonText = JSON.stringify(data, null, 2);
    if (window.AndroidBridge && window.AndroidBridge.saveFile) {
      window.AndroidBridge.saveFile('sh1222_progress_backup.json', 'application/json', jsonText, false);
      document.getElementById('backupStatus').textContent = 'Backup saved via Android Downloads.';
      return;
    }
    const blob = new Blob([jsonText], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sh1222_progress_backup.json';
    a.click();
    document.getElementById('backupStatus').textContent = 'Backup downloaded as sh1222_progress_backup.json.';
  };

  window.importProgressFile = function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const d = JSON.parse(String(reader.result));
        if (Array.isArray(d.revised)) { revised = d.revised; safeWrite(KEYS.REVISED, revised); }
        if (d.srsData && typeof d.srsData === 'object') { srsData = d.srsData; safeWrite(KEYS.SRS, srsData); }
        if (Array.isArray(d.bookmarks)) { bookmarks = d.bookmarks; safeWrite(KEYS.BOOKMARKS, bookmarks); }
        if (d.notes && typeof d.notes === 'object') { notes = d.notes; safeWrite(KEYS.NOTES, notes); }
        if (typeof d.examDate === 'string') { examDate = d.examDate; safeWrite(KEYS.EXAM, examDate); }
        updateProgress();
        if (currentView === 'home') window.showDashboard(false);
        else if (currentId !== null) window.selectQuestion(currentId, false);
        document.getElementById('backupStatus').textContent = 'Progress restored successfully.';
      } catch (err) {
        document.getElementById('backupStatus').textContent = 'Invalid JSON backup file.';
      }
    };
    reader.readAsText(file);
  };

  /* Read Aloud (SpeechSynthesis) */
  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  window.ttsPlay = function (id) {
    const item = (window.QUESTIONS || []).find(q => q.id === id);
    if (!item || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      const st = document.getElementById('ttsStatus');
      if (st) st.textContent = 'Speech synthesis unavailable in this browser.';
      return;
    }
    stopSpeech();
    const text = item.title + '. ' + (item.sections || []).map(s => s.heading + '. ' + stripHtml(s.html)).join(' ');
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = ttsRate;
    utt.onend = () => { const st = document.getElementById('ttsStatus'); if (st) st.textContent = '🔊 Finished reading'; };
    window.speechSynthesis.speak(utt);
    const st = document.getElementById('ttsStatus');
    if (st) st.textContent = `🔊 Reading (${ttsRate}x)...`;
  };

  window.ttsPauseResume = function () {
    if (!window.speechSynthesis) return;
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    else window.speechSynthesis.pause();
  };

  window.ttsStop = function () {
    stopSpeech();
    const st = document.getElementById('ttsStatus');
    if (st) st.textContent = '🔊 Read Aloud stopped';
  };

  window.setTtsRate = function (r) { ttsRate = parseFloat(r) || 1; };

  /* Theme, Font, Print, Sidebar, Modals */
  window.cycleTheme = function () {
    const order = ['light', 'dark', 'sepia'];
    const idx = order.indexOf(prefs.theme || 'light');
    prefs.theme = order[(idx + 1) % order.length];
    applyTheme();
    safeWrite(KEYS.PREFS, prefs);
  };

  window.adjustFont = function (delta) {
    if (delta === 0) prefs.scale = 1;
    else prefs.scale = Math.min(1.24, Math.max(0.86, Number(((prefs.scale || 1) + delta * 0.08).toFixed(2))));
    document.documentElement.style.setProperty('--scale', String(prefs.scale));
    safeWrite(KEYS.PREFS, prefs);
  };

  window.closeModal = function (id) {
    if (id === 'mockModal' && mockTimer) clearInterval(mockTimer);
    document.getElementById(id)?.classList.remove('open');
  };

  window.toggleSidebar = function (force) {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('overlay');
    const open = force !== undefined ? force : !sb.classList.contains('open');
    sb.classList.toggle('open', open);
    ov.classList.toggle('show', open);
  };

  window.togglePrintMenu = function (ev) {
    if (ev) ev.stopPropagation();
    document.getElementById('printMenu').classList.toggle('open');
  };

  window.printScope = function (scope) {
    document.getElementById('printMenu').classList.remove('open');
    const qs = window.QUESTIONS || [];
    if (scope === 'current') {
      if (currentView === 'home' && qs.length) window.selectQuestion(qs[0].id, false);
      document.body.classList.remove('print-batch');
      if (window.AndroidBridge && window.AndroidBridge.printPage) window.AndroidBridge.printPage();
      else window.print();
      return;
    }
    const cur = qs.find(q => q.id === currentId);
    const items = scope === 'unit' && cur ? qs.filter(q => q.unit === cur.unit) : qs;
    const printEl = document.getElementById('printArea');
    printEl.innerHTML = items.map((item, i) => `<div class="${i < items.length - 1 ? 'print-question-break' : ''}">${renderQuestionHtml(item, true)}</div>`).join('');
    document.body.classList.add('print-batch');
    if (window.AndroidBridge && window.AndroidBridge.printPage) window.AndroidBridge.printPage();
    else window.print();
    setTimeout(() => { document.body.classList.remove('print-batch'); printEl.innerHTML = ''; }, 300);
  };

  function resolveHashRoute() {
    const h = window.location.hash || '';
    if (h === '#home') return 'home';
    const m = h.match(/^#q(\d+)$/i);
    if (!m) return null;
    const id = Number(m[1]);
    return (window.QUESTIONS || []).some(q => q.id === id) ? id : null;
  }

  // Swipe gestures on mobile
  let touchX = 0, touchY = 0;
  document.addEventListener('touchstart', ev => {
    if (!ev.touches || !ev.touches.length) return;
    touchX = ev.touches[0].clientX;
    touchY = ev.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', ev => {
    if (currentView !== 'question' || !ev.changedTouches || !ev.changedTouches.length) return;
    const dx = ev.changedTouches[0].clientX - touchX;
    const dy = ev.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) {
      const qs = window.QUESTIONS || [];
      const idx = qs.findIndex(q => q.id === currentId);
      if (dx < 0 && idx < qs.length - 1) window.selectQuestion(qs[idx + 1].id);
      if (dx > 0 && idx > 0) window.selectQuestion(qs[idx - 1].id);
    }
  }, { passive: true });

  document.addEventListener('click', () => { document.getElementById('printMenu')?.classList.remove('open'); });

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      ['zoomModal', 'formulaModal', 'flashModal', 'quizModal', 'mockModal', 'backupModal', 'appModal'].forEach(id => window.closeModal(id));
      return;
    }
    if (ev.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      ev.preventDefault();
      document.getElementById('searchInput')?.focus();
      return;
    }
    if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/i.test(document.activeElement.tagName)) return;
    if (document.querySelector('.modal-bg.open') || currentView !== 'question') return;
    const qs = window.QUESTIONS || [];
    const idx = qs.findIndex(q => q.id === currentId);
    if (ev.key === 'ArrowLeft' && idx > 0) window.selectQuestion(qs[idx - 1].id);
    if (ev.key === 'ArrowRight' && idx >= 0 && idx < qs.length - 1) window.selectQuestion(qs[idx + 1].id);
  });

  window.addEventListener('hashchange', () => {
    const r = resolveHashRoute();
    if (r === 'home') window.showDashboard(false);
    else if (typeof r === 'number' && r !== currentId) window.selectQuestion(r, false);
  });

  /* Mobile PWA Install, Share Link & Android APK Modal */
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (ev) => {
    ev.preventDefault();
    deferredInstallPrompt = ev;
    if (document.getElementById('appModal')?.classList.contains('open')) renderAppModal();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (document.getElementById('appModal')?.classList.contains('open')) renderAppModal();
  });

  function isStandaloneMode() {
    try {
      return !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || !!window.navigator.standalone;
    } catch (e) { return false; }
  }

  function renderAppModal() {
    const body = document.getElementById('appModalBody');
    if (!body) return;
    const isHttp = /^https?:$/i.test(window.location.protocol || '');
    const shareUrl = isHttp ? window.location.href.split('#')[0] : '';
    const installed = isStandaloneMode();

    body.innerHTML = `
      <p style="font-size:0.9rem;color:var(--muted);">
        Students can open this portal directly from your website link on any phone/PC <strong>or install it onto their Android / iOS phone</strong> for offline revision without internet.
      </p>

      <div class="app-install-grid">
        <div class="app-opt-card">
          <h4>1. Install on Android / iPhone (PWA)</h4>
          ${installed ? `<p style="color:var(--adv-ink);font-weight:700;">&#10004; Installed as standalone phone app!</p>` :
            (deferredInstallPrompt
              ? `<button class="action-btn btn-primary" onclick="window.triggerPwaInstall()">&#11015; Install App on This Device</button>`
              : `<p>${isHttp ? 'In Chrome/Edge tap menu &#8942; &rarr; <strong>Install app</strong>. On iPhone Safari tap <strong>Share &rarr; Add to Home Screen</strong>.' : 'When opened from a live <code>https://</code> link, phones can 1-tap install this portal as a standalone offline app icon.'}</p>`
            )}
          <ul style="padding-left:18px;margin-top:4px;">
            <li>Works 100% offline once opened (cached via <code>sw.js</code>)</li>
            <li>Zero Play Store / App Store fee</li>
          </ul>
        </div>

        <div class="app-opt-card">
          <h4>2. Download Android App (.apk)</h4>
          <p>For direct Android APK installation or offline sharing:</p>
          <a class="action-btn btn-primary" href="./downloads/SH1222-Chemistry.apk" download="SH1222-Chemistry.apk" style="text-align:center;text-decoration:none;">&#128230; Download Android APK</a>
          <a class="action-btn" href="./download.html" target="_blank" style="text-align:center;text-decoration:none;">&#127760; Open App Download Website</a>
          <p style="font-size:0.78rem;">Build via GitHub Actions workflow or open <code>android-app/</code> in Android Studio &rarr; Build APK.</p>
        </div>
      </div>

      <div class="app-opt-card" style="margin-top:12px;">
        <h4>3. Share Application Website Link</h4>
        <div class="app-link-row">
          <input class="app-url-box" id="shareUrlBox" readonly value="${shareUrl || 'Open from hosted HTTPS URL (GitHub Pages / Netlify / Cloudflare)'}">
          <button class="action-btn" onclick="window.copyAppLink()">&#128203; Copy Link</button>
          <button class="action-btn btn-primary" onclick="window.nativeShareApp()">&#128279; Share</button>
        </div>
        <p id="appShareStatus" style="font-size:0.8rem;color:var(--adv-ink);min-height:18px;"></p>
      </div>
    `;
  }

  window.openAppModal = function () {
    renderAppModal();
    document.getElementById('appModal')?.classList.add('open');
  };

  window.triggerPwaInstall = async function () {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch (e) {}
    deferredInstallPrompt = null;
    renderAppModal();
  };

  window.copyAppLink = function () {
    const isHttp = /^https?:$/i.test(window.location.protocol || '');
    const url = isHttp ? window.location.href.split('#')[0] : window.location.href;
    const status = document.getElementById('appShareStatus');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        if (status) status.textContent = 'Copied link to clipboard!';
      }).catch(() => { if (status) status.textContent = url; });
    } else if (status) {
      status.textContent = url;
    }
  };

  window.nativeShareApp = function () {
    const isHttp = /^https?:$/i.test(window.location.protocol || '');
    const url = isHttp ? window.location.href.split('#')[0] : '';
    const status = document.getElementById('appShareStatus');
    if (navigator.share && url) {
      navigator.share({
        title: 'SH1222 Engineering Chemistry Portal',
        text: 'All 27 SH1222 Engineering Chemistry 6-mark answers, diagrams, flashcards & mock tests!',
        url
      }).catch(() => {});
    } else {
      window.copyAppLink();
      if (!url && status) status.textContent = 'Host this folder free on GitHub Pages / Netlify Drop / Cloudflare Pages to share an HTTPS link.';
    }
  };

  function registerOfflineServiceWorker() {
    try {
      if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol || '')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    } catch (e) {}
  }

  window.addEventListener('DOMContentLoaded', () => {
    registerOfflineServiceWorker();
    applyTheme();
    document.documentElement.style.setProperty('--scale', String(prefs.scale || 1));
    updateProgress();
    const r = resolveHashRoute();
    if (typeof r === 'number') window.selectQuestion(r, false);
    else window.showDashboard(false);
  });
})();
