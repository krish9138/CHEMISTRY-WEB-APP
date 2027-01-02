(function () {
  const SUBJECT_KEY = 'portal_subject';

  const CHEM_KEYS = {
    REVISED: 'sh1222_revised',
    LEGACY: 'sh1222_master_revised',
    SRS: 'sh1222_srs',
    BOOKMARKS: 'sh1222_bookmarks',
    NOTES: 'sh1222_notes',
    EXAM: 'sh1222_examDate',
    LAST: 'sh1222_lastId'
  };

  const ME_KEYS = {
    REVISED: 'me1308_revised',
    LEGACY: '',
    SRS: 'me1308_srs',
    BOOKMARKS: 'me1308_bookmarks',
    NOTES: 'me1308_notes',
    EXAM: 'me1308_examDate',
    LAST: 'me1308_lastId'
  };

  const PREFS_KEY = 'sh1222_prefs';

  const CHEM_UNIT_META = [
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

  const ME_UNIT_META = [
    {
      unit: 'QB-1', short: 'QB-1', name: 'Measurement System, Characteristics & Pressure', color: '#0F766E', soft: '#ccfbf1',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4"/><path d="M8 17h8"/></svg>'
    },
    {
      unit: 'QB-2', short: 'QB-2', name: 'Force, Torque & Flow Measurements', color: '#0D9488', soft: '#ccfbf1',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16"/><path d="M7 8l-3 4 3 4"/><path d="M17 8l3 4-3 4"/><circle cx="12" cy="12" r="3"/></svg>'
    },
    {
      unit: 'QB-3', short: 'QB-3', name: 'Temperature, Liquid Level & Speed', color: '#115E59', soft: '#d1fae5',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2 2 0 0 0-4 0v11.26a4 4 0 1 0 4 0z"/></svg>'
    }
  ];

  const SUBJECTS = {
    chem: {
      id: 'chem',
      docTitle: 'SH1222 Engineering Chemistry — Master Study Portal',
      brandTitle: 'SH1222 Chemistry',
      brandSub: 'B.Tech Sem 1 • 27 Questions (6 Marks)',
      eyebrow: 'GCOEA B.Tech Sem 1 • SH1222',
      dashTitle: 'Engineering Chemistry Master Portal',
      dashDesc: '6-mark structured answers, interactive textbook schematics, active recall, flashcards, Lime-Soda step calculator, and timed mock tests — 100% offline.',
      marksLabel: '6 Marks',
      defaultTotal: 27,
      defaultUnit: 'Unit 1',
      themeColor: '#0284C7',
      trickHeading: '💡 Memory System & 30-Second Recall',
      keys: CHEM_KEYS,
      units: CHEM_UNIT_META,
      getQuestions: () => window.QUESTIONS || []
    },
    me: {
      id: 'me',
      docTitle: 'ME1308 Mechanical Measurements — Master Study Portal',
      brandTitle: 'ME1308 Measurements',
      brandSub: 'Mechanical Measurements • 44 Questions (6–8 Marks)',
      eyebrow: 'ME1308 Mechanical Measurements • Question Banks 1–3',
      dashTitle: 'Mechanical Measurements (ME1308) Portal',
      dashDesc: 'Complete 6–8 mark university exam answers across QB-1, QB-2 & QB-3 with HTML/CSS derivations, interactive SVG schematics, 3-minute exam sketches, and Tricks Only revision.',
      marksLabel: '6–8 Marks',
      defaultTotal: 44,
      defaultUnit: 'QB-1',
      themeColor: '#0F766E',
      trickHeading: '💡 3-Minute Exam Mastery Trick',
      keys: ME_KEYS,
      units: ME_UNIT_META,
      getQuestions: () => window.ME_QUESTIONS || []
    }
  };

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

  function loadSubjectState(keys) {
    let revised = safeRead(keys.REVISED, null);
    if (!Array.isArray(revised)) {
      const legacy = keys.LEGACY ? safeRead(keys.LEGACY, []) : [];
      revised = Array.isArray(legacy) ? legacy : [];
      safeWrite(keys.REVISED, revised);
    }
    let srsData = safeRead(keys.SRS, {});
    if (!srsData || typeof srsData !== 'object' || Array.isArray(srsData)) srsData = {};
    let bookmarks = safeRead(keys.BOOKMARKS, []);
    if (!Array.isArray(bookmarks)) bookmarks = [];
    let notes = safeRead(keys.NOTES, {});
    if (!notes || typeof notes !== 'object' || Array.isArray(notes)) notes = {};
    let examDate = safeRead(keys.EXAM, '');
    if (typeof examDate !== 'string') examDate = '';
    const lastId = safeRead(keys.LAST, null);
    return { revised, srsData, bookmarks, notes, examDate, lastId };
  }

  const states = {
    chem: loadSubjectState(CHEM_KEYS),
    me: loadSubjectState(ME_KEYS)
  };

  let prefs = safeRead(PREFS_KEY, { theme: 'light', scale: 1 });
  if (!prefs || typeof prefs !== 'object') prefs = { theme: 'light', scale: 1 };

  let currentSubject = safeRead(SUBJECT_KEY, 'chem');
  if (currentSubject !== 'chem' && currentSubject !== 'me') currentSubject = 'chem';

  let currentUnit = 'ALL';
  let currentView = 'home';
  let currentId = null;
  let sidebarView = 'list';
  let twoMinMode = false;
  let tricksOnlyMode = false;
  let recallMode = false;
  let flowPaused = false;
  let drawTimers = {};
  let drawState = {};
  let zoomState = { qId: null, diagIdx: 0, sketch: false, hideLabels: false };
  let flashState = { cards: [], idx: 0, flipped: false };
  let quizState = { items: [], idx: 0, score: 0, answered: false };
  let mockTimer = null;
  let ttsRate = 1;

  function cfg() { return SUBJECTS[currentSubject]; }
  function st() { return states[currentSubject]; }
  function qsAll() { return cfg().getQuestions(); }

  function idArg(id) {
    return typeof id === 'number' ? String(id) : "'" + String(id).replace(/'/g, "\\'") + "'";
  }

  function domId(id) {
    return String(id).replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  function stripHtml(html) {
    return (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getSearchText(item) {
    const secText = (item.sections || []).map(s => s.heading + ' ' + stripHtml(s.html)).join(' ');
    const mem = item.memory || {};
    const memText = [mem.mnemonic || '', (mem.expansion || []).join(' '), mem.story || '', mem.flow || '', (mem.revise30s || []).join(' ')].join(' ');
    const stText = (item.selfTest || []).map(x => x.q + ' ' + x.a).join(' ');
    const r2 = item.revision2Min || {};
    const r2Text = [(r2.keywords || []).join(' '), stripHtml(r2.equations || ''), (r2.bullets || []).join(' ')].join(' ');
    return [item.code, item.unit, item.title, item.keywords || '', secText, memText, stText, r2Text, (item.commonMistakes || []).join(' ')].join(' ').toLowerCase();
  }

  function isDueToday(id) {
    const rec = st().srsData[id];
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

  function applySubjectChrome() {
    const c = cfg();
    const isMe = currentSubject === 'me';
    document.body.classList.toggle('me-subject', isMe);
    document.title = c.docTitle;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!document.body.classList.contains('v4-theme-gold') && !document.body.classList.contains('v4-theme-sepia') && !document.body.classList.contains('v4-theme-light')) {
      if (metaTheme) metaTheme.setAttribute('content', c.themeColor);
      if (window.AndroidBridge && window.AndroidBridge.setThemeColor) {
        try { window.AndroidBridge.setThemeColor(c.themeColor); } catch (e) {}
      }
    }

    document.querySelectorAll('.me-switch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-subj') === currentSubject);
    });

    const titleEl = document.getElementById('brandTitle');
    const subEl = document.getElementById('brandSubtitle');
    if (titleEl) titleEl.textContent = c.brandTitle;
    if (subEl) subEl.textContent = c.brandSub;

    renderUnitTabs();
  }

  function renderUnitTabs() {
    const tabsEl = document.getElementById('unitTabs');
    if (!tabsEl) return;
    const qs = qsAll();
    const c = cfg();
    const dueCount = qs.filter(q => isDueToday(q.id)).length;

    let tabs = [];
    if (currentSubject === 'chem') {
      tabs = [
        { unit: 'ALL', label: 'All' },
        ...c.units.map(u => ({ unit: u.unit, label: u.short })),
        { unit: 'BOOKMARKED', label: '&#9733; Saved' },
        { unit: 'DUE', label: `Due (${dueCount})`, id: 'dueTabBtn' }
      ];
    } else {
      tabs = [
        { unit: 'ALL', label: `All (${qs.length})` },
        ...c.units.map(u => {
          const cnt = qs.filter(q => q.unit === u.unit).length;
          return { unit: u.unit, label: `${u.short} (${cnt})`, title: u.name };
        }),
        { unit: 'BOOKMARKED', label: '&#9733; Saved' },
        { unit: 'DUE', label: `Due (${dueCount})`, id: 'dueTabBtn' }
      ];
    }

    tabsEl.innerHTML = tabs.map(t => `
      <button class="unit-tab ${currentUnit === t.unit ? 'active' : ''}" ${t.id ? `id="${t.id}"` : ''} ${t.title ? `title="${t.title}"` : ''} data-unit="${t.unit}" onclick="window.setUnit('${t.unit}', this)">${t.label}</button>
    `).join('');
  }

  function updateProgress() {
    const c = cfg();
    const s = st();
    const qs = qsAll();
    const total = qs.length || c.defaultTotal;
    const valid = new Set(qs.map(x => x.id));
    const count = s.revised.filter(id => valid.has(id)).length;
    const pct = total ? Math.round((count / total) * 100) : 0;

    const bar = document.getElementById('progressBar');
    const cntEl = document.getElementById('progressCount');
    const pctEl = document.getElementById('progressPct');
    if (bar) bar.style.width = pct + '%';
    if (cntEl) cntEl.textContent = `${count} / ${total} Revised`;
    if (pctEl) pctEl.textContent = `${pct}%`;

    const dueCount = qs.filter(q => isDueToday(q.id)).length;
    const dueBtn = document.getElementById('dueTabBtn');
    if (dueBtn) dueBtn.textContent = `Due (${dueCount})`;
  }

  window.switchSubject = function (subj, updateHash = true) {
    if (!SUBJECTS[subj]) return;
    stopSpeech();
    currentSubject = subj;
    safeWrite(SUBJECT_KEY, subj);
    currentUnit = 'ALL';
    currentId = null;
    const searchEl = document.getElementById('searchInput');
    if (searchEl) searchEl.value = '';
    applySubjectChrome();
    updateProgress();
    window.showDashboard(updateHash);
  };

  window.setSidebarView = function (mode) {
    sidebarView = mode === 'grid' ? 'grid' : 'list';
    document.getElementById('viewListBtn')?.classList.toggle('active', sidebarView === 'list');
    document.getElementById('viewGridBtn')?.classList.toggle('active', sidebarView === 'grid');
    window.renderList();
  };

  window.toggleDesktopSidebar = function () {
    document.body.classList.toggle('me-sidebar-collapsed');
  };

  window.setUnit = function (unit, btn) {
    currentUnit = unit;
    document.querySelectorAll('.unit-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    else document.querySelector(`.unit-tab[data-unit="${unit}"]`)?.classList.add('active');
    window.renderList();
    if (currentView === 'home' && tricksOnlyMode) window.showDashboard(false);
  };

  function getFilteredQuestions() {
    const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const s = st();
    return qsAll().filter(item => {
      const unitOk =
        currentUnit === 'ALL' ||
        (currentUnit === 'DUE' && isDueToday(item.id)) ||
        (currentUnit === 'BOOKMARKED' && s.bookmarks.includes(item.id)) ||
        item.unit === currentUnit;
      const textOk = !q || getSearchText(item).includes(q);
      return unitOk && textOk;
    });
  }

  window.renderList = function () {
    const listEl = document.getElementById('qList');
    if (!listEl) return;
    const filtered = getFilteredQuestions();
    const s = st();

    if (!filtered.length) {
      listEl.innerHTML = '<p style="padding:14px;font-size:0.85rem;color:var(--muted);">No matching questions.</p>';
      return;
    }

    if (sidebarView === 'grid') {
      listEl.innerHTML = `<div class="me-qgrid">${filtered.map(item => `
        <button class="me-grid-chip ${currentView === 'question' && item.id === currentId ? 'active' : ''} ${s.revised.includes(item.id) ? 'revised' : ''}" title="${item.title.replace(/"/g, '&quot;')}" onclick="window.selectQuestion(${idArg(item.id)})">
          <span>${item.code}</span>
          <span>${s.revised.includes(item.id) ? '&#10003;' : (s.bookmarks.includes(item.id) ? '&#9733;' : '')}</span>
        </button>
      `).join('')}</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(item => `
      <button class="q-btn ${currentView === 'question' && item.id === currentId ? 'active' : ''}" onclick="window.selectQuestion(${idArg(item.id)})">
        <span class="q-badge">${item.code}</span>
        <span class="q-title">${item.title}</span>
        ${s.bookmarks.includes(item.id) ? '<span title="Bookmarked" style="color:#eab308;">&#9733;</span>' : ''}
        ${s.revised.includes(item.id) ? '<span class="q-done">&#10003;</span>' : ''}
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

  let searchDebounce = null;
  let globalSearchScope = 'ALL';

  function updateSidebarClearBtn() {
    const val = (document.getElementById('searchInput')?.value || '').trim();
    document.getElementById('sidebarSearchClear')?.classList.toggle('show', val.length > 0);
  }

  window.onSidebarSearchInput = function () {
    updateSidebarClearBtn();
    window.renderList();
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => { window.refreshHighlight(); }, 250);
  };

  window.clearSidebarSearch = function () {
    const el = document.getElementById('searchInput');
    if (el) el.value = '';
    updateSidebarClearBtn();
    window.renderList();
    window.refreshHighlight();
  };

  window.refreshHighlight = function () {
    if (currentView === 'question' && currentId !== null) {
      const area = document.getElementById('workspaceArea');
      if (!area) return;
      // Strip old search marks without destroying scroll position, TTS, or diagram state
      area.querySelectorAll('mark.search-hit').forEach(mk => {
        const txt = document.createTextNode(mk.textContent || '');
        mk.parentNode.replaceChild(txt, mk);
      });
      if (area.normalize) area.normalize();
      const q = (document.getElementById('searchInput')?.value || '').trim();
      if (q) highlightMatches(area, q);
    } else if (currentView === 'home' && tricksOnlyMode) {
      window.showDashboard(false);
    }
  };

  function buildSnippet(item, query) {
    const plain = [
      item.keywords || '',
      (item.memory && item.memory.mnemonic) || '',
      ...(item.sections || []).map(s => stripHtml(s.html))
    ].join(' • ').replace(/\s+/g, ' ').trim();
    const low = plain.toLowerCase();
    const qLow = query.toLowerCase();
    const pos = low.indexOf(qLow);
    if (pos === -1) return plain.slice(0, 115) + (plain.length > 115 ? '…' : '');
    const start = Math.max(0, pos - 38);
    const end = Math.min(plain.length, pos + qLow.length + 72);
    const raw = (start > 0 ? '…' : '') + plain.slice(start, end) + (end < plain.length ? '…' : '');
    const escHtml = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escRe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escHtml.replace(new RegExp(`(${escRe})`, 'gi'), '<mark class="search-hit">$1</mark>');
  }

  function syncScrollLock() {
    const anyModal = !!document.querySelector('.modal-bg.open');
    const sbOpen = !!document.getElementById('sidebar')?.classList.contains('open');
    document.body.classList.toggle('scroll-locked', anyModal || sbOpen);
  }

  window.openSearchModal = function (prefill) {
    const modal = document.getElementById('searchModal');
    if (!modal) return;
    modal.classList.add('open');
    syncScrollLock();
    const inp = document.getElementById('globalSearchInput');
    if (inp) {
      if (typeof prefill === 'string') inp.value = prefill;
      window.runGlobalSearch(inp.value);
      setTimeout(() => { try { inp.focus(); } catch (e) {} }, 60);
    }
  };

  window.clearGlobalSearch = function () {
    const inp = document.getElementById('globalSearchInput');
    if (inp) { inp.value = ''; try { inp.focus(); } catch (e) {} }
    window.runGlobalSearch('');
  };

  window.setGlobalSearchScope = function (scope) {
    globalSearchScope = scope || 'ALL';
    ['ALL', 'chem', 'me'].forEach(k => {
      document.getElementById(`gscope-${k}`)?.classList.toggle('active', k === globalSearchScope);
    });
    window.runGlobalSearch(document.getElementById('globalSearchInput')?.value || '');
  };

  window.runGlobalSearch = function (rawQuery) {
    const q = (rawQuery || '').trim();
    const qLow = q.toLowerCase();
    document.getElementById('globalSearchClear')?.classList.toggle('show', q.length > 0);
    const out = document.getElementById('globalSearchResults');
    if (!out) return;

    const chemQs = (window.QUESTIONS || []).map(item => ({ subj: 'chem', label: 'Chem', item }));
    const meQs = (window.ME_QUESTIONS || []).map(item => ({ subj: 'me', label: 'ME1308', item }));
    const allCount = chemQs.length + meQs.length;
    const gAll = document.getElementById('gscope-ALL');
    const gChem = document.getElementById('gscope-chem');
    const gMe = document.getElementById('gscope-me');
    if (gAll) gAll.textContent = `All (${allCount})`;
    if (gChem) gChem.textContent = `Chemistry (${chemQs.length})`;
    if (gMe) gMe.textContent = `ME1308 (${meQs.length})`;

    if (!qLow) {
      const quick = ['Hardness', 'Lime-Soda', 'Zeolite', 'Corrosion', 'Dulong', 'McLeod', 'Bourdon', 'Rotameter', 'Thermocouple', 'Pyrometer', 'Stroboscope'];
      out.innerHTML = `
        <p style="font-size:0.86rem;color:var(--muted);margin:4px 0;">Search across <strong>${allCount} questions</strong> (titles, definitions, formulas, mnemonics &amp; keywords), or tap a popular exam topic:</p>
        <div class="gsearch-chips">
          ${quick.map(t => `<button class="gsearch-chip" onclick="window.openSearchModal('${t}')">${t}</button>`).join('')}
        </div>
      `;
      return;
    }

    let pool = [];
    if (globalSearchScope === 'ALL' || globalSearchScope === 'chem') pool = pool.concat(chemQs);
    if (globalSearchScope === 'ALL' || globalSearchScope === 'me') pool = pool.concat(meQs);

    const hits = [];
    pool.forEach(entry => {
      const it = entry.item;
      const hay = getSearchText(it);
      if (hay.includes(qLow)) {
        let score = 0;
        if ((it.code || '').toLowerCase().includes(qLow)) score += 100;
        if ((it.title || '').toLowerCase().includes(qLow)) score += 60;
        if ((it.keywords || '').toLowerCase().includes(qLow)) score += 30;
        if ((it.memory && it.memory.mnemonic || '').toLowerCase().includes(qLow)) score += 20;
        hits.push({ ...entry, score });
      }
    });
    hits.sort((a, b) => b.score - a.score);

    if (!hits.length) {
      out.innerHTML = `<p style="padding:14px;font-size:0.88rem;color:var(--muted);">No matches found for <strong>${q.replace(/</g, '&lt;')}</strong>. Try a shorter keyword like <em>boiler</em>, <em>strain</em>, or <em>RTD</em>.</p>`;
      return;
    }

    out.innerHTML = hits.slice(0, 40).map(h => {
      const it = h.item;
      const escTitle = it.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const escRe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const hiTitle = escTitle.replace(new RegExp(`(${escRe})`, 'gi'), '<mark class="search-hit">$1</mark>');
      return `
        <button class="gsearch-item subj-${h.subj}" onclick="window.openSearchResult('${h.subj}', ${idArg(it.id)}, '${encodeURIComponent(q)}')">
          <div class="gsearch-head">
            <span class="gsearch-subj-pill">${h.label}</span>
            <span class="q-badge">${it.code}</span>
            <span style="font-size:0.74rem;color:var(--muted);">${it.unit}</span>
          </div>
          <strong style="font-size:0.93rem;">${hiTitle}</strong>
          <span class="gsearch-snippet">${buildSnippet(it, q)}</span>
        </button>
      `;
    }).join('');
  };

  window.openSearchResult = function (subj, id, encodedQuery) {
    const q = decodeURIComponent(encodedQuery || '');
    window.closeModal('searchModal');
    if (subj !== currentSubject) {
      currentSubject = subj;
      safeWrite(SUBJECT_KEY, subj);
      currentUnit = 'ALL';
      applySubjectChrome();
      updateProgress();
    }
    const sbInput = document.getElementById('searchInput');
    if (sbInput) sbInput.value = q;
    updateSidebarClearBtn();
    window.selectQuestion(id, true);
  };

  window.scrollToTop = function () {
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { try { window.scrollTo(0, 0); } catch (_) {} }
    const ws = document.getElementById('workspaceArea');
    if (ws && ws.scrollTop > 0) {
      try { ws.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { ws.scrollTop = 0; }
    }
  };

  function buildDashboardTricksHtml(pool) {
    if (!pool.length) return '<div class="section-card"><p>No questions match the current filter.</p></div>';
    return `
      <div class="section-card" style="border-left:4px solid var(--me-amber);">
        <div class="section-header">
          <h3>&#9889; Quick Revision (Tricks Only) &mdash; ${pool.length} Questions</h3>
          <button class="action-btn" onclick="window.toggleTricksMode()">Exit Tricks Only</button>
        </div>
        <p style="font-size:0.86rem;color:var(--muted);">Rapid memory tricks + core equations across the current filter. Tap any question to open its full answer and interactive diagram.</p>
      </div>
      <div class="me-trick-deck">
        ${pool.map(q => {
          const m = q.memory || {};
          const r2 = q.revision2Min || {};
          return `
            <div class="me-trick-card">
              <div class="me-trick-head">
                <div>
                  <span class="q-badge">${q.code}</span>
                  <strong style="margin-left:6px;font-size:0.94rem;">${q.title}</strong>
                </div>
                <button class="action-btn" onclick="window.selectQuestion(${idArg(q.id)})">Open</button>
              </div>
              <p style="margin:0;"><strong>Trick:</strong> ${m.mnemonic || 'Review core keywords'}</p>
              ${m.flow ? `<div style="font-size:0.82rem;"><strong>Flow:</strong> ${m.flow}</div>` : ''}
              ${r2.equations ? `<div class="me-trick-eq">${r2.equations}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.showDashboard = function (updateHash = true) {
    stopSpeech();
    const c = cfg();
    const s = st();
    currentView = 'home';
    document.body.setAttribute('data-unit', c.defaultUnit);
    if (updateHash) {
      try { window.history.replaceState(null, '', '#home'); } catch (e) { window.location.hash = '#home'; }
    }

    const qs = qsAll();
    const dueQs = qs.filter(q => isDueToday(q.id));
    const continueItem = qs.find(q => q.id === s.lastId) || qs[0];

    let countdownText = 'Set your exam date to track days left.';
    if (s.examDate) {
      const diff = Math.ceil((new Date(s.examDate + 'T09:00:00') - new Date()) / 86400000);
      countdownText = diff > 0 ? `${diff} day(s) remaining!` : (diff === 0 ? 'Exam is TODAY — best of luck!' : 'Exam date passed');
    }

    const unitCardsHtml = c.units.map(um => {
      const uQs = qs.filter(q => q.unit === um.unit);
      const total = uQs.length;
      const done = uQs.filter(q => s.revised.includes(q.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const r = 19;
      const circ = 2 * Math.PI * r;
      const offset = circ - (pct / 100) * circ;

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
                <circle cx="24" cy="24" r="${r}" fill="none" stroke="${um.color}" stroke-width="4" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 24 24)" stroke-linecap="round"/>
              </svg>
              <span class="ring-label">${pct}%</span>
            </div>
          </div>
          <p>${done} / ${total} questions revised ${total === 0 ? '(Coming next)' : ''}</p>
          <div class="unit-card-btns">
            <button class="action-btn btn-primary" style="background:${um.color};border-color:${um.color};${total ? '' : 'opacity:0.42;'}" ${total ? `onclick="window.openUnit('${um.unit}')"` : 'disabled'}>Open ${um.short}</button>
            <button class="action-btn" ${total ? `onclick="window.openQuizModal('${um.unit}')"` : 'disabled'}>Quiz</button>
            <button class="action-btn" ${total ? `onclick="window.openFlashcardsModal('${um.unit}')"` : 'disabled'}>Flashcards</button>
          </div>
        </div>
      `;
    }).join('');

    const gridHtml = qs.length ? `
      <div class="me-grid-section">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3 style="font-size:0.96rem;margin:0;color:var(--u-color);">Question-Number Quick Grid (${qs.length})</h3>
          <span style="font-size:0.78rem;color:var(--muted);">Click any code to jump &bull; &#10003; Revised &bull; &#9733; Saved</span>
        </div>
        <div class="me-qgrid-dash">
          ${qs.map(q => `
            <button class="me-grid-chip ${s.revised.includes(q.id) ? 'revised' : ''}" title="${q.title.replace(/"/g, '&quot;')}" onclick="window.selectQuestion(${idArg(q.id)})">
              <span>${q.code}</span>
              <span>${s.revised.includes(q.id) ? '&#10003;' : (s.bookmarks.includes(q.id) ? '&#9733;' : '')}</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : '<div class="section-card"><p>Questions for this subject are being loaded.</p></div>';

    const tricksSection = tricksOnlyMode ? buildDashboardTricksHtml(getFilteredQuestions()) : '';

    const areaEl = document.getElementById('workspaceArea');
    areaEl.innerHTML = `
      <div class="dashboard">
        <div class="dash-hero">
          <div style="flex:1;min-width:240px;">
            <span class="unit-pill" style="background:var(--u-soft);color:var(--u-ink);padding:3px 10px;border-radius:99px;font-size:0.75rem;font-weight:700;">${c.eyebrow}</span>
            <h2 style="margin:8px 0 6px;">${c.dashTitle}</h2>
            <p style="color:var(--muted);font-size:0.92rem;">${c.dashDesc}</p>
            <div class="dash-actions">
              ${continueItem ? `<button class="action-btn btn-primary" onclick="window.selectQuestion(${idArg(continueItem.id)})">&#9654; Continue: ${continueItem.code}</button>` : ''}
              <button class="action-btn me-tricks-btn ${tricksOnlyMode ? 'active-mode' : ''}" onclick="window.toggleTricksMode()">&#9889; Quick Revision (Tricks Only)</button>
              <button class="action-btn" onclick="window.openDueReview()">&#128197; Due Today (${dueQs.length})</button>
              <button class="action-btn" onclick="window.openFormulaModal('${currentSubject === 'chem' ? 'calc' : 'formulas'}')">&#128208; ${currentSubject === 'chem' ? 'Lime-Soda Calculator' : 'Formula Sheet'}</button>
              <button class="action-btn" onclick="window.openMockModal()">&#9201; Timed Mock Test</button>
              <button class="action-btn" onclick="window.openBackupModal()">&#128190; Export / Import</button>
              <button class="action-btn" onclick="window.openAppModal()">&#128241; Phone App / Share</button>
            </div>
          </div>
          <div class="countdown-box">
            <label for="examDateInput">Exam Countdown Date</label>
            <input type="date" id="examDateInput" value="${s.examDate}" onchange="window.saveExamDate(this.value)">
            <div class="countdown-days">${countdownText}</div>
          </div>
        </div>

        ${tricksSection}
        <div class="unit-grid">${unitCardsHtml}</div>
        ${gridHtml}
      </div>
    `;
    areaEl.scrollTop = 0;
    try { if (window.innerWidth <= 860 && window.scrollTo) window.scrollTo(0, 0); } catch (e) {}
    window.renderList();
    if (window.innerWidth <= 860) window.toggleSidebar(false);
  };

  window.saveExamDate = function (val) {
    st().examDate = val || '';
    safeWrite(cfg().keys.EXAM, st().examDate);
    window.showDashboard(false);
  };

  window.openUnit = function (unit) {
    const qs = qsAll();
    const tabBtn = document.querySelector(`.unit-tab[data-unit="${unit}"]`);
    window.setUnit(unit, tabBtn);
    const first = qs.find(q => q.unit === unit);
    if (first) window.selectQuestion(first.id);
  };

  window.openDueReview = function () {
    const qs = qsAll();
    const dueTab = document.getElementById('dueTabBtn');
    window.setUnit('DUE', dueTab);
    const firstDue = qs.find(q => isDueToday(q.id));
    if (firstDue) window.selectQuestion(firstDue.id);
    else alert('All questions are up to date for today!');
  };

  function buildDiagramHtml(item, d, idx, includeToolbar) {
    const dId = domId(item.id);
    const key = `${dId}-${idx}`;
    const stageId = `stage-${key}`;
    const steps = d.drawSteps || [];
    const arg = idArg(item.id);
    return `
      <div class="diagram-box">
        ${includeToolbar ? `
        <div class="diagram-toolbar">
          <div class="diagram-tabs">
            <button class="diag-btn active" id="tab-det-${key}" onclick="window.switchDiagMode(${arg}, ${idx}, false)">Detailed (learn)</button>
            <button class="diag-btn" id="tab-sk-${key}" onclick="window.switchDiagMode(${arg}, ${idx}, true)">Exam sketch (3 min)</button>
          </div>
          <div class="diagram-tools">
            <button class="diag-btn" id="lbl-btn-${key}" onclick="window.toggleDiagLabels(${arg}, ${idx})">Hide Labels (Quiz)</button>
            ${steps.length ? `<button class="diag-btn" id="dp-btn-${key}" onclick="window.toggleDrawPlayer(${arg}, ${idx})">&#9998; Draw Player</button>` : ''}
            <button class="diag-btn" onclick="window.toggleFlowPause()">${flowPaused ? '&#9654; Resume Flow' : '&#9208; Pause Flow'}</button>
            <button class="diag-btn" onclick="window.openDiagramZoom(${arg}, ${idx})">&#128269; Zoom</button>
            <button class="diag-btn" onclick="window.downloadDiagramPng(${arg}, ${idx})">&#11015; PNG</button>
          </div>
        </div>` : ''}
        <div class="svg-stage" id="${stageId}" onclick="window.handleStageClick(event, ${arg}, ${idx})">${d.svg}</div>
        <div class="diagram-cap">${d.caption || d.title || ''}</div>
        ${steps.length ? `
          <div class="draw-player" id="dp-${key}">
            <div class="draw-player-bar">
              <strong id="dp-status-${key}">Step 1 of ${steps.length}</strong>
              <div style="display:flex;gap:4px;">
                <button class="diag-btn" onclick="window.stepDraw(${arg}, ${idx}, -1)">&#9664; Prev</button>
                <button class="diag-btn" id="dp-play-${key}" onclick="window.toggleDrawAuto(${arg}, ${idx})">&#9654; Play</button>
                <button class="diag-btn" onclick="window.stepDraw(${arg}, ${idx}, 1)">Next &#9654;</button>
                <button class="diag-btn" onclick="window.resetDraw(${arg}, ${idx})">Show Full</button>
              </div>
            </div>
            <p id="dp-text-${key}" style="margin:0;">${steps[0]}</p>
          </div>` : ''}
      </div>
    `;
  }

  function renderQuestionHtml(item, isBatchPrint) {
    const c = cfg();
    const s = st();
    const arg = idArg(item.id);
    const dId = domId(item.id);
    const wordCount = stripHtml((item.sections || []).map(sec => sec.html).join(' ')).split(/\s+/).filter(Boolean).length;
    const readMin = Math.max(1, Math.ceil(wordCount / 180));
    const isBookmarked = s.bookmarks.includes(item.id);
    const diagramsHtml = (item.diagrams || []).map((d, idx) => buildDiagramHtml(item, d, idx, !isBatchPrint)).join('');

    const mem = item.memory || {};
    const memoryHtml = mem.mnemonic ? `
      <div class="memory-card">
        <h3>${c.trickHeading}</h3>
        <p><strong>Mnemonic / Trick:</strong> ${mem.mnemonic}</p>
        ${mem.expansion && mem.expansion.length ? `<ul>${mem.expansion.map(e => `<li>${e}</li>`).join('')}</ul>` : ''}
        ${mem.story ? `<p><strong>Story / Analogy:</strong> ${mem.story}</p>` : ''}
        ${mem.flow ? `<div class="eq" style="margin:8px 0;"><strong>Flow:</strong> ${mem.flow}</div>` : ''}
        ${mem.revise30s && mem.revise30s.length ? `<p><strong>30-Second Revision:</strong></p><ul>${mem.revise30s.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      </div>
    ` : '';

    if (tricksOnlyMode) {
      const r2 = item.revision2Min || {};
      const tricksBody = `
        <div class="answer-main">
          <div class="hero-band">
            <div class="hero-badges">
              <span class="hero-badge">${item.unit} &bull; ${item.code}</span>
              <span class="hero-badge me-amber-badge">Quick Revision &bull; Tricks Only</span>
              <span class="hero-badge">${item.marks ? `${item.marks} Marks` : c.marksLabel}</span>
            </div>
            <h2>${item.title}</h2>
            ${!isBatchPrint ? `
            <div class="hero-controls">
              <button class="hero-btn active" onclick="window.toggleTricksMode()">Show Full Answer</button>
              <button class="hero-btn ${isBookmarked ? 'active' : ''}" onclick="window.toggleBookmark(${arg})">${isBookmarked ? '&#9733; Saved' : '&#9734; Save'}</button>
              <button class="hero-btn ${s.revised.includes(item.id) ? 'active' : ''}" onclick="window.toggleRevised()">${s.revised.includes(item.id) ? 'Revised &#10003;' : 'Mark Revised'}</button>
            </div>` : ''}
          </div>
          ${memoryHtml}
          ${r2.equations ? `<div class="section-card"><h3>Key Equations &amp; Formulae</h3><div class="me-eq">${r2.equations}</div></div>` : ''}
          ${diagramsHtml}
        </div>
      `;
      return tricksBody;
    }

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
            <button class="hero-btn active" onclick="window.toggleTwoMinMode()">Switch to Full Answer</button>
            <button class="hero-btn" onclick="window.toggleBookmark(${arg})">${isBookmarked ? '&#9733; Bookmarked' : '&#9734; Bookmark'}</button>
          </div>
        </div>
        <div class="section-card block-def"><h3>Must-Write Keywords</h3><ul>${(r2.keywords || []).map(k => `<li>${k}</li>`).join('')}</ul></div>
        <div class="section-card"><h3>Key Equations &amp; Data</h3><div class="me-eq">${r2.equations || ''}</div><ul>${(r2.bullets || []).map(b => `<li>${b}</li>`).join('')}</ul></div>
        ${memoryHtml}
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

    const selfTestHtml = (item.selfTest && item.selfTest.length) ? `
      <div class="section-card self-test-card">
        <div class="section-header"><h3>&#9989; Self-Test Practice (${item.selfTest.length} Questions)</h3></div>
        ${item.selfTest.map((stItem, idx) => `
          <div class="self-test-item">
            <div class="st-q">
              <span><strong>Q${idx + 1}.</strong> ${stItem.q}</span>
              <button class="action-btn" onclick="window.toggleSelfTest(${arg}, ${idx}, this)">Show Answer</button>
            </div>
            <div class="st-a" id="st-a-${dId}-${idx}">${stItem.a}</div>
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
        <textarea class="notes-textarea" placeholder="Write your own shortcut, class note, or professor tip..." oninput="window.saveNote(${arg}, this.value)">${(s.notes[item.id] || '').replace(/</g, '&lt;')}</textarea>
      </div>
    ` : '';

    const markSplit = currentSubject === 'me'
      ? 'Definition &amp; Principle: 1 &bull; Derivation / Equations: 1.5 &bull; Labelled Diagram: 1.5 &bull; Construction &amp; Working: 1.5 &bull; Merits, Limits &amp; Uses: 1.5'
      : 'Definition &amp; Principle: 1 &bull; Explanation / Mechanism: 2 &bull; Equations / Table: 1 &bull; Labelled Diagram: 1.5 &bull; Uses / Advantages: 0.5';

    const mainCol = `
      <div class="answer-main">
        <div class="hero-band">
          <div class="hero-badges">
            <span class="hero-badge">${item.unit} &bull; ${item.code}</span>
            <span class="hero-badge me-amber-badge">${item.marks ? `${item.marks} Marks` : c.marksLabel}</span>
            <span class="hero-badge">~${readMin} min read</span>
          </div>
          <h2>${item.title}</h2>
          ${!isBatchPrint ? `
          <div class="hero-controls">
            <button class="hero-btn ${twoMinMode ? 'active' : ''}" onclick="window.toggleTwoMinMode()">${twoMinMode ? 'Full Answer' : '2-Minute Revision'}</button>
            <button class="hero-btn ${isBookmarked ? 'active' : ''}" onclick="window.toggleBookmark(${arg})">${isBookmarked ? '&#9733; Saved' : '&#9734; Save'}</button>
            <button class="hero-btn" onclick="window.openFlashcardsModal(null, ${arg})">&#127183; Flashcards</button>
            <button class="hero-btn ${s.revised.includes(item.id) ? 'active' : ''}" onclick="window.toggleRevised()">${s.revised.includes(item.id) ? 'Revised &#10003;' : 'Mark Revised'}</button>
          </div>` : ''}
        </div>

        ${!isBatchPrint ? `
        <div class="tts-bar">
          <span style="font-size:0.84rem;font-weight:600;" id="ttsStatus">&#128266; Read Aloud</span>
          <div class="tts-controls">
            <button class="action-btn" onclick="window.ttsPlay(${arg})">&#9654; Play</button>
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
          <strong>Suggested Marks Split (Guide, not official):</strong>
          ${markSplit}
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
          <button class="action-btn" style="width:100%;margin-bottom:6px;" onclick="window.openQuizModal('${item.unit}')">&#128221; ${item.unit} Quiz</button>
          <button class="action-btn" style="width:100%;" onclick="window.showDashboard()">&#127968; Back to Dashboard</button>
        </aside>
      </div>
    `;
  }

  window.selectQuestion = function (id, updateHash = true) {
    const qs = qsAll();
    const item = qs.find(x => x.id === id);
    if (!item) return;

    stopSpeech();
    Object.values(drawTimers).forEach(t => clearInterval(t));
    drawTimers = {};
    drawState = {};

    const s = st();
    currentView = 'question';
    currentId = id;
    s.lastId = id;
    safeWrite(cfg().keys.LAST, id);
    document.body.setAttribute('data-unit', item.unit);

    if (updateHash) {
      const hashVal = currentSubject === 'me' ? '#me-' + id : '#q' + id;
      try { window.history.replaceState(null, '', hashVal); } catch (e) { window.location.hash = hashVal; }
    }

    const idx = qs.findIndex(x => x.id === id);
    const prevId = idx > 0 ? qs[idx - 1].id : null;
    const nextId = idx < qs.length - 1 ? qs[idx + 1].id : null;
    const arg = idArg(id);
    const srsRec = s.srsData[id];
    const srsStatus = srsRec
      ? `Spaced Revision: <strong>${srsRec.rating}</strong> &bull; Next due <strong>${new Date(srsRec.dueAt).toLocaleDateString()}</strong>`
      : 'Spaced Revision: Rate your confidence after reading:';

    const srsBar = `
      <div class="srs-bar">
        <span>${srsStatus}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="action-btn" style="border-color:#dc2626;color:#dc2626;" onclick="window.rateQuestion(${arg}, 'Again')">Again (Today)</button>
          <button class="action-btn" style="border-color:#ca8a04;color:#b45309;" onclick="window.rateQuestion(${arg}, 'Hard')">Hard (1d)</button>
          <button class="action-btn" style="border-color:#15803D;color:#15803D;" onclick="window.rateQuestion(${arg}, 'Easy')">Easy (3d+)</button>
        </div>
      </div>
    `;

    const navBar = `
      <div class="nav-footer">
        <button class="action-btn" ${prevId !== null ? `onclick="window.selectQuestion(${idArg(prevId)})"` : 'disabled style="opacity:0.4"'}>&larr; Previous</button>
        <button class="action-btn" onclick="window.showDashboard()">&#127968; Overview</button>
        <button class="action-btn" ${nextId !== null ? `onclick="window.selectQuestion(${idArg(nextId)})"` : 'disabled style="opacity:0.4"'}>Next &rarr;</button>
      </div>
    `;

    const area = document.getElementById('workspaceArea');
    area.innerHTML = renderQuestionHtml(item, false) + srsBar + navBar;
    area.scrollTop = 0;
    try { if (window.innerWidth <= 860 && window.scrollTo) window.scrollTo(0, 0); } catch (e) {}

    const q = (document.getElementById('searchInput')?.value || '').trim();
    if (q) highlightMatches(area, q);

    window.renderList();
    if (window.innerWidth <= 860) window.toggleSidebar(false);
  };

  /* Diagram Controls + Step-by-Step Draw Player */
  window.switchDiagMode = function (qId, idx, useSketch) {
    const item = qsAll().find(q => q.id === qId);
    if (!item || !item.diagrams[idx]) return;
    const d = item.diagrams[idx];
    const key = `${domId(qId)}-${idx}`;
    const stage = document.getElementById(`stage-${key}`);
    if (!stage) return;
    stage.innerHTML = useSketch ? (d.examSketch || d.svg) : d.svg;
    document.getElementById(`tab-det-${key}`)?.classList.toggle('active', !useSketch);
    document.getElementById(`tab-sk-${key}`)?.classList.toggle('active', useSketch);
    window.resetDraw(qId, idx, true);
  };

  window.toggleDiagLabels = function (qId, idx) {
    const key = `${domId(qId)}-${idx}`;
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
    const stage = document.getElementById(`stage-${domId(qId)}-${idx}`);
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
    const key = `${domId(qId)}-${idx}`;
    const item = qsAll().find(q => q.id === qId);
    const d = item && item.diagrams[idx];
    const stage = document.getElementById(`stage-${key}`);
    if (!d || !stage) return;
    const steps = d.drawSteps || [];
    const total = steps.length;
    const step = Math.max(1, Math.min(total, stepNum));
    drawState[key] = step;
    stage.querySelectorAll('[data-step]').forEach(el => {
      const elStep = Number(el.getAttribute('data-step'));
      el.classList.toggle('draw-step-hidden', elStep > step);
    });
    const stEl = document.getElementById(`dp-status-${key}`);
    const txEl = document.getElementById(`dp-text-${key}`);
    if (stEl) stEl.textContent = `Step ${step} of ${total}`;
    if (txEl) txEl.textContent = steps[step - 1] || '';
  }

  window.toggleDrawPlayer = function (qId, idx) {
    const key = `${domId(qId)}-${idx}`;
    const box = document.getElementById(`dp-${key}`);
    if (!box) return;
    const open = box.classList.toggle('open');
    if (open) applyDrawStep(qId, idx, 1);
    else window.resetDraw(qId, idx, true);
  };

  window.stepDraw = function (qId, idx, delta) {
    const key = `${domId(qId)}-${idx}`;
    const cur = drawState[key] || 1;
    applyDrawStep(qId, idx, cur + delta);
  };

  window.toggleDrawAuto = function (qId, idx) {
    const key = `${domId(qId)}-${idx}`;
    const btn = document.getElementById(`dp-play-${key}`);
    if (drawTimers[key]) {
      clearInterval(drawTimers[key]);
      delete drawTimers[key];
      if (btn) btn.innerHTML = '&#9654; Play';
      return;
    }
    const item = qsAll().find(q => q.id === qId);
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
    const key = `${domId(qId)}-${idx}`;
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
    const item = qsAll().find(q => q.id === qId);
    const svgEl = document.getElementById(`stage-${domId(qId)}-${idx}`)?.querySelector('svg');
    exportSvgAsPng(svgEl, `${item ? item.code : 'diagram'}-fig${idx + 1}.png`);
  };

  window.openDiagramZoom = function (qId, idx) {
    const item = qsAll().find(q => q.id === qId);
    if (!item || !item.diagrams[idx]) return;
    const key = `${domId(qId)}-${idx}`;
    zoomState = {
      qId, diagIdx: idx,
      scale: 1,
      sketch: document.getElementById(`tab-sk-${key}`)?.classList.contains('active') || false,
      hideLabels: document.getElementById(`stage-${key}`)?.classList.contains('labels-hidden') || false
    };
    renderZoomModal();
    document.getElementById('zoomModal').classList.add('open');
    syncScrollLock();
  };

  function applyZoomScale(scale) {
    const clamped = Math.min(4, Math.max(1, Number((scale || 1).toFixed(2))));
    zoomState.scale = clamped;
    const body = document.getElementById('zoomBody');
    const svg = body && body.querySelector('svg');
    if (svg) {
      svg.style.width = `${Math.round(clamped * 100)}%`;
      svg.style.maxWidth = 'none';
      svg.style.height = 'auto';
    }
    if (body) body.classList.toggle('is-zoomed', clamped > 1.01);
    const pill = document.getElementById('zoomScaleBtn');
    if (pill) pill.textContent = `${Math.round(clamped * 100)}%`;
  }

  window.adjustDiagramZoom = function (delta) {
    applyZoomScale((zoomState.scale || 1) + delta);
  };

  window.resetDiagramZoom = function () {
    applyZoomScale(1);
    const body = document.getElementById('zoomBody');
    if (body) { body.scrollLeft = 0; body.scrollTop = 0; }
  };

  let zoomGesturesBound = false;
  function bindZoomGestures(body) {
    if (!body || zoomGesturesBound) return;
    zoomGesturesBound = true;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let lastTapTime = 0;

    const getDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    body.addEventListener('touchstart', ev => {
      if (ev.touches.length === 2) {
        pinchStartDist = getDist(ev.touches[0], ev.touches[1]);
        pinchStartScale = zoomState.scale || 1;
      } else if (ev.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          ev.preventDefault();
          applyZoomScale((zoomState.scale || 1) > 1.2 ? 1 : 2.2);
        }
        lastTapTime = now;
      }
    }, { passive: false });

    body.addEventListener('touchmove', ev => {
      if (ev.touches.length === 2 && pinchStartDist > 10) {
        ev.preventDefault();
        const nextScale = pinchStartScale * (getDist(ev.touches[0], ev.touches[1]) / pinchStartDist);
        applyZoomScale(nextScale);
      }
    }, { passive: false });

    body.addEventListener('touchend', ev => {
      if (ev.touches.length < 2) pinchStartDist = 0;
    }, { passive: true });

    body.addEventListener('dblclick', () => {
      applyZoomScale((zoomState.scale || 1) > 1.2 ? 1 : 2.2);
    });

    body.addEventListener('wheel', ev => {
      if (ev.ctrlKey || ev.metaKey) {
        ev.preventDefault();
        applyZoomScale((zoomState.scale || 1) + (ev.deltaY < 0 ? 0.25 : -0.25));
      }
    }, { passive: false });
  }

  function renderZoomModal() {
    const item = qsAll().find(q => q.id === zoomState.qId);
    if (!item) return;
    const d = item.diagrams[zoomState.diagIdx];
    const body = document.getElementById('zoomBody');
    body.innerHTML = zoomState.sketch ? (d.examSketch || d.svg) : d.svg;
    body.classList.toggle('labels-hidden', zoomState.hideLabels);
    bindZoomGestures(body);
    applyZoomScale(zoomState.scale || 1);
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
    const item = qsAll().find(q => q.id === zoomState.qId);
    exportSvgAsPng(document.getElementById('zoomBody').querySelector('svg'), `${item ? item.code : 'diagram'}-fig${zoomState.diagIdx + 1}.png`);
  };

  /* Study Mode Toggles */
  window.toggleTricksMode = function () {
    tricksOnlyMode = !tricksOnlyMode;
    document.getElementById('meTricksBtn')?.classList.toggle('active-mode', tricksOnlyMode);
    if (currentView === 'question' && currentId !== null) window.selectQuestion(currentId, false);
    else window.showDashboard(false);
  };

  window.toggleTwoMinMode = function () {
    twoMinMode = !twoMinMode;
    if (currentView === 'question' && currentId !== null) window.selectQuestion(currentId, false);
  };

  window.toggleRecallMode = function () {
    recallMode = !recallMode;
    document.getElementById('recallBtn')?.classList.toggle('active-mode', recallMode);
    const qs = qsAll();
    if (currentView === 'question' && currentId !== null) {
      window.selectQuestion(currentId, false);
    } else if (recallMode && qs.length) {
      window.selectQuestion(st().lastId || qs[0].id, true);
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
    const a = document.getElementById(`st-a-${domId(qId)}-${idx}`);
    if (!a) return;
    const open = a.classList.toggle('open');
    btn.textContent = open ? 'Hide Answer' : 'Show Answer';
  };

  window.toggleBookmark = function (id) {
    const s = st();
    if (s.bookmarks.includes(id)) s.bookmarks = s.bookmarks.filter(x => x !== id);
    else s.bookmarks.push(id);
    safeWrite(cfg().keys.BOOKMARKS, s.bookmarks);
    if (currentView === 'question' && currentId === id) window.selectQuestion(id, false);
    else if (currentView === 'home') window.showDashboard(false);
    else window.renderList();
  };

  window.saveNote = function (id, text) {
    const s = st();
    s.notes[id] = text;
    safeWrite(cfg().keys.NOTES, s.notes);
  };

  window.toggleRevised = function () {
    if (currentId === null) return;
    const s = st();
    if (s.revised.includes(currentId)) s.revised = s.revised.filter(x => x !== currentId);
    else s.revised.push(currentId);
    safeWrite(cfg().keys.REVISED, s.revised);
    updateProgress();
    window.selectQuestion(currentId, false);
  };

  window.rateQuestion = function (id, rating) {
    const s = st();
    const now = Date.now();
    const prev = s.srsData[id] && typeof s.srsData[id].intervalDays === 'number' ? s.srsData[id].intervalDays : 0;
    const intervalDays = rating === 'Hard' ? 1 : (rating === 'Easy' ? Math.max(3, prev ? prev * 2 : 3) : 0);
    s.srsData[id] = { rating, intervalDays, dueAt: now + intervalDays * 86400000 };
    safeWrite(cfg().keys.SRS, s.srsData);
    if (rating === 'Easy' && !s.revised.includes(id)) {
      s.revised.push(id);
      safeWrite(cfg().keys.REVISED, s.revised);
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
    const fBody = document.getElementById('formulaTabBody');
    const cBody = document.getElementById('calcTabBody');
    const calcBtn = document.getElementById('ftab-calc');

    if (currentSubject === 'me') {
      if (calcBtn) calcBtn.style.display = 'none';
      document.getElementById('ftab-formulas').innerHTML = '&#128208; ME1308 Master Formula Sheet';
      fBody.innerHTML = `
        <div class="table-wrap">
          <table>
            <tr><th>Topic</th><th>Formula / Equation</th></tr>
            <tr><td><strong>Inputs Model &amp; Negative Feedback</strong></td><td>output = F<sub>D</sub>(i<sub>M</sub>)&middot;i<sub>D</sub> + F<sub>I</sub>(i<sub>M</sub>)&middot;i<sub>I</sub> &nbsp;|&nbsp; y = K<sub>A</sub>x / (1 + K<sub>A</sub>K<sub>F</sub>) &asymp; x / K<sub>F</sub></td></tr>
            <tr><td><strong>1st-Order &amp; Strain Gauge</strong></td><td>&tau;(dy/dt) + y = Kx; Step: y = KA(1 &minus; e<sup>&minus;t/&tau;</sup>) &nbsp;|&nbsp; K = 1 + 2&nu; + (d&rho;/&rho;)/&epsilon;; Quarter bridge V<sub>o</sub> &asymp; V<sub>s</sub>K&epsilon;/4</td></tr>
            <tr><td><strong>Diaphragm, McLeod, Bridgman, Vacuum</strong></td><td>y = 3PR<sup>4</sup>(1&minus;&nu;<sup>2</sup>)/(16Et<sup>3</sup>) &nbsp;|&nbsp; P<sub>1</sub> = ah<sup>2</sup>/(V &minus; ah) &asymp; ah<sup>2</sup>/V &nbsp;|&nbsp; R = R<sub>0</sub>(1 + b&Delta;P) &nbsp;|&nbsp; Knudsen P &asymp; 4FT/(A&Delta;T); Ion P = I<sub>p</sub>/(SI<sub>e</sub>)</td></tr>
            <tr><td><strong>Proving Ring, Hydraulic, Strain &amp; Torsion</strong></td><td>&delta; &asymp; 0.149 FR<sup>3</sup>/(EI) &nbsp;|&nbsp; F = P&middot;A &nbsp;|&nbsp; dV<sub>o</sub> = (1+&nu;)K&epsilon;V<sub>s</sub>/2 &nbsp;|&nbsp; &tau; = 16T/(&pi;D<sup>3</sup>); T = &pi;D<sup>3</sup>GV<sub>o</sub>/(8KV<sub>s</sub>); P = 2&pi;NT/60</td></tr>
            <tr><td><strong>Orifice, Pitot, Rotameter, EMF, Turbine</strong></td><td>Q = C<sub>d</sub>A<sub>0</sub>A<sub>1</sub>&radic;(2gh)/&radic;(A<sub>1</sub><sup>2</sup>&minus;A<sub>0</sub><sup>2</sup>) &nbsp;|&nbsp; V = C<sub>v</sub>&radic;(2g&Delta;h) &nbsp;|&nbsp; Q<sub>rot</sub> &prop; A<sub>a</sub>&radic;(&rho;<sub>f</sub>&minus;&rho;) &nbsp;|&nbsp; E = BDV; Q = (&pi;D/4B)E &nbsp;|&nbsp; Q = f/K<sub>flow</sub></td></tr>
            <tr><td><strong>Thermometry &amp; Radiation</strong></td><td>K = &deg;C + 273.15; F = 9C/5 + 32 &nbsp;|&nbsp; &Delta;T<sub>stem</sub> = 0.00016n(t<sub>1</sub>&minus;t<sub>2</sub>) &nbsp;|&nbsp; r &asymp; 2t/[3(&alpha;<sub>h</sub>&minus;&alpha;<sub>l</sub>)(T&minus;T<sub>0</sub>)] &nbsp;|&nbsp; R<sub>t</sub> = R<sub>ref</sub>(1+&alpha;&Delta;t); NTC R = R<sub>0</sub>exp[&beta;(1/T&minus;1/T<sub>0</sub>)]</td></tr>
            <tr><td><strong>Level &amp; Speed</strong></td><td>F<sub>disp</sub> = W &minus; &rho;gAL &nbsp;|&nbsp; h = (P<sub>H</sub>&minus;P<sub>L</sub>)/(&rho;g) &nbsp;|&nbsp; C = 2&pi;&epsilon;<sub>0</sub>[&epsilon;<sub>L</sub>h+&epsilon;<sub>g</sub>(L&minus;h)]/ln(D/d) &nbsp;|&nbsp; N = 60f/T; Strobo N = 60f<sub>max</sub>, n = f<sub>1</sub>f<sub>2</sub>(m&minus;1)/(f<sub>1</sub>&minus;f<sub>2</sub>)</td></tr>
          </table>
        </div>
      `;
      cBody.innerHTML = '';
      return;
    }

    if (calcBtn) calcBtn.style.display = 'inline-block';
    document.getElementById('ftab-formulas').innerHTML = '&#128208; Formula &amp; Reaction Sheet';

    fBody.innerHTML = `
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

    cBody.innerHTML = `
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
    renderFormulaAndCalc();
    window.switchFormulaTab(currentSubject === 'me' ? 'formulas' : tab);
    document.getElementById('formulaModal').classList.add('open');
  };

  window.switchFormulaTab = function (tab) {
    const showCalc = currentSubject === 'chem' && tab === 'calc';
    document.getElementById('formulaTabBody').style.display = showCalc ? 'none' : 'block';
    document.getElementById('calcTabBody').style.display = showCalc ? 'block' : 'none';
    document.getElementById('ftab-formulas')?.classList.toggle('active', !showCalc);
    document.getElementById('ftab-calc')?.classList.toggle('active', showCalc);
  };

  /* Flashcards */
  window.openFlashcardsModal = function (unitFilter, qIdFilter) {
    const qs = qsAll();
    const pool = qIdFilter !== undefined && qIdFilter !== null ? qs.filter(q => q.id === qIdFilter)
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
    const card = flashState.cards[flashState.idx];
    const arg = idArg(card.qId);
    body.innerHTML = `
      <p style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">Card ${flashState.idx + 1} / ${flashState.cards.length} (${card.code}) &bull; Tap card to flip</p>
      <div class="flashcard-box" onclick="window.flipFlashcard()">
        <strong style="font-size:1.05rem;">${flashState.flipped ? card.back : card.front}</strong>
        <span style="font-size:0.76rem;color:var(--muted);margin-top:10px;">${flashState.flipped ? '(Answer)' : '(Question — tap to reveal)'}</span>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;gap:6px;">
          <button class="action-btn" style="border-color:#dc2626;color:#dc2626;" onclick="window.rateQuestion(${arg}, 'Again'); window.nextFlashcard();">Again</button>
          <button class="action-btn" style="border-color:#ca8a04;color:#b45309;" onclick="window.rateQuestion(${arg}, 'Hard'); window.nextFlashcard();">Hard</button>
          <button class="action-btn" style="border-color:#15803D;color:#15803D;" onclick="window.rateQuestion(${arg}, 'Easy'); window.nextFlashcard();">Easy</button>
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
    const qs = qsAll();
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
    const qs = qsAll();
    document.getElementById('mockBody').innerHTML = `
      <p>Generate a randomized exam mock paper from loaded ${cfg().brandTitle} questions (${qs.length} available) with a live timer and self-marking checklist.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
        <button class="action-btn btn-primary" onclick="window.startMock(3, 15)">Quick Mock (3 Qs, 15 min)</button>
        <button class="action-btn" onclick="window.startMock(5, 25)">Full Section Mock (5 Qs, 25 min)</button>
      </div>
    `;
    document.getElementById('mockModal').classList.add('open');
  };

  window.startMock = function (count, mins) {
    if (mockTimer) clearInterval(mockTimer);
    const qs = qsAll();
    const pool = [...qs].sort(() => Math.random() - 0.5).slice(0, Math.min(count, qs.length));
    const perQ = currentSubject === 'me' ? 7 : 6;
    let secs = mins * 60;
    document.getElementById('mockBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--u-soft);border-radius:8px;margin-bottom:12px;">
        <strong>Mock Paper (${pool.length} &times; ${perQ} = ${pool.length * perQ} Marks)</strong>
        <strong id="mockTimerDisplay">${mins}:00</strong>
      </div>
      ${pool.map((q, i) => `
        <div class="section-card" style="margin-bottom:10px;">
          <p><strong>Q${i + 1} (${q.code} — ${perQ} Marks):</strong> ${q.title}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.84rem;margin-top:6px;">
            <label><input type="checkbox" class="mock-chk" value="1"> Def/Principle (1)</label>
            <label><input type="checkbox" class="mock-chk" value="${currentSubject === 'me' ? 2 : 2}"> Working (2)</label>
            <label><input type="checkbox" class="mock-chk" value="${currentSubject === 'me' ? 1.5 : 1}"> Equations/Table (${currentSubject === 'me' ? 1.5 : 1})</label>
            <label><input type="checkbox" class="mock-chk" value="1.5"> Diagram (1.5)</label>
            <label><input type="checkbox" class="mock-chk" value="${currentSubject === 'me' ? 1 : 0.5}"> Merits/Uses (${currentSubject === 'me' ? 1 : 0.5})</label>
          </div>
        </div>
      `).join('')}
      <button class="action-btn btn-primary" onclick="window.scoreMock(${pool.length * perQ})">Finish &amp; Calculate Score</button>
      <p id="mockScoreOut" style="margin-top:10px;font-weight:700;"></p>
    `;
    mockTimer = setInterval(() => {
      secs--;
      const el = document.getElementById('mockTimerDisplay');
      if (!el) { clearInterval(mockTimer); return; }
      const m = Math.floor(Math.max(0, secs) / 60);
      const sec = String(Math.max(0, secs) % 60).padStart(2, '0');
      el.textContent = `${m}:${sec}`;
      if (secs <= 0) clearInterval(mockTimer);
    }, 1000);
  };

  window.scoreMock = function (maxMarks) {
    if (mockTimer) clearInterval(mockTimer);
    let total = 0;
    document.querySelectorAll('.mock-chk:checked').forEach(cb => { total += parseFloat(cb.value) || 0; });
    document.getElementById('mockScoreOut').textContent = `Self-Marked Score: ${total} / ${maxMarks} Marks`;
  };

  /* Backup Export / Import (Preserving both Chemistry & ME1308 separately) */
  window.openBackupModal = function () { document.getElementById('backupModal').classList.add('open'); };
  window.exportProgressFile = function () {
    const data = {
      revised: states.chem.revised,
      srsData: states.chem.srsData,
      bookmarks: states.chem.bookmarks,
      notes: states.chem.notes,
      examDate: states.chem.examDate,
      me1308: states.me,
      prefs,
      currentSubject,
      exportedAt: new Date().toISOString()
    };
    const jsonText = JSON.stringify(data, null, 2);
    if (window.AndroidBridge && window.AndroidBridge.saveFile) {
      window.AndroidBridge.saveFile('portal_progress_backup.json', 'application/json', jsonText, false);
      document.getElementById('backupStatus').textContent = 'Backup saved via Android Downloads.';
      return;
    }
    const blob = new Blob([jsonText], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'portal_progress_backup.json';
    a.click();
    document.getElementById('backupStatus').textContent = 'Backup downloaded as portal_progress_backup.json.';
  };

  function restoreBucket(bucket, keys, src) {
    if (!src || typeof src !== 'object') return;
    if (Array.isArray(src.revised)) { bucket.revised = src.revised; safeWrite(keys.REVISED, bucket.revised); }
    if (src.srsData && typeof src.srsData === 'object') { bucket.srsData = src.srsData; safeWrite(keys.SRS, bucket.srsData); }
    if (Array.isArray(src.bookmarks)) { bucket.bookmarks = src.bookmarks; safeWrite(keys.BOOKMARKS, bucket.bookmarks); }
    if (src.notes && typeof src.notes === 'object') { bucket.notes = src.notes; safeWrite(keys.NOTES, bucket.notes); }
    if (typeof src.examDate === 'string') { bucket.examDate = src.examDate; safeWrite(keys.EXAM, bucket.examDate); }
  }

  window.importProgressFile = function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const d = JSON.parse(String(reader.result));
        restoreBucket(states.chem, CHEM_KEYS, d);
        restoreBucket(states.me, ME_KEYS, d.me1308);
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
    const item = qsAll().find(q => q.id === id);
    if (!item || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      const stEl = document.getElementById('ttsStatus');
      if (stEl) stEl.textContent = 'Speech synthesis unavailable in this browser.';
      return;
    }
    stopSpeech();
    const text = item.title + '. ' + (item.sections || []).map(sec => sec.heading + '. ' + stripHtml(sec.html)).join(' ');
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = ttsRate;
    utt.onend = () => { const stEl = document.getElementById('ttsStatus'); if (stEl) stEl.textContent = '🔊 Finished reading'; };
    window.speechSynthesis.speak(utt);
    const stEl = document.getElementById('ttsStatus');
    if (stEl) stEl.textContent = `🔊 Reading (${ttsRate}x)...`;
  };

  window.ttsPauseResume = function () {
    if (!window.speechSynthesis) return;
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    else window.speechSynthesis.pause();
  };

  window.ttsStop = function () {
    stopSpeech();
    const stEl = document.getElementById('ttsStatus');
    if (stEl) stEl.textContent = '🔊 Read Aloud stopped';
  };

  window.setTtsRate = function (r) { ttsRate = parseFloat(r) || 1; };

  /* Theme, Font, Print, Sidebar, Modals */
  window.cycleTheme = function () {
    const order = ['light', 'dark', 'sepia'];
    const idx = order.indexOf(prefs.theme || 'light');
    prefs.theme = order[(idx + 1) % order.length];
    applyTheme();
    safeWrite(PREFS_KEY, prefs);
  };

  window.adjustFont = function (delta) {
    if (delta === 0) prefs.scale = 1;
    else prefs.scale = Math.min(1.24, Math.max(0.86, Number(((prefs.scale || 1) + delta * 0.08).toFixed(2))));
    document.documentElement.style.setProperty('--scale', String(prefs.scale));
    safeWrite(PREFS_KEY, prefs);
  };

  window.closeModal = function (id) {
    if (id === 'mockModal' && mockTimer) clearInterval(mockTimer);
    document.getElementById(id)?.classList.remove('open');
    syncScrollLock();
  };

  window.toggleSidebar = function (force) {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('overlay');
    const open = force !== undefined ? force : !sb.classList.contains('open');
    sb.classList.toggle('open', open);
    ov.classList.toggle('show', open);
    syncScrollLock();
  };

  window.togglePrintMenu = function (ev) {
    if (ev) ev.stopPropagation();
    const menu = document.getElementById('printMenu');
    if (!menu) return;
    const isOpen = menu.classList.toggle('open');
    if (isOpen && window.innerWidth <= 860 && ev && ev.currentTarget && ev.currentTarget.getBoundingClientRect) {
      const rect = ev.currentTarget.getBoundingClientRect();
      menu.style.top = Math.round(rect.bottom + 6) + 'px';
      menu.style.right = '10px';
    } else if (menu.style) {
      menu.style.top = '';
      menu.style.right = '';
    }
  };

  window.printScope = function (scope) {
    document.getElementById('printMenu').classList.remove('open');
    const qs = qsAll();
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
    if (h === '#home') return { type: 'home' };
    const meM = h.match(/^#me-(.+)$/i);
    if (meM) {
      const targetId = meM[1];
      if ((window.ME_QUESTIONS || []).some(q => q.id === targetId)) {
        return { type: 'question', subject: 'me', id: targetId };
      }
    }
    const qM = h.match(/^#q(\d+)$/i);
    if (qM) {
      const id = Number(qM[1]);
      if ((window.QUESTIONS || []).some(q => q.id === id)) {
        return { type: 'question', subject: 'chem', id };
      }
    }
    return null;
  }

  // Swipe gestures on mobile (ignore scrollable regions & controls so vertical/horizontal scroll never jumps questions)
  let touchX = 0, touchY = 0, touchBlocked = false;
  document.addEventListener('touchstart', ev => {
    if (!ev.touches || ev.touches.length !== 1) { touchBlocked = true; return; }
    const t = ev.target;
    touchBlocked = !!(t && t.closest && t.closest('.topbar, .sidebar, .modal-bg, .table-wrap, .me-eq, .eq, .block-eq, .svg-stage, .diagram-toolbar, input, textarea, select, button'));
    touchX = ev.touches[0].clientX;
    touchY = ev.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', ev => {
    if (touchBlocked || currentView !== 'question' || !ev.changedTouches || !ev.changedTouches.length) return;
    if (document.querySelector('.modal-bg.open') || document.getElementById('sidebar')?.classList.contains('open')) return;
    const dx = ev.changedTouches[0].clientX - touchX;
    const dy = ev.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 105 && Math.abs(dy) < 35 && Math.abs(dx) > Math.abs(dy) * 2.5) {
      const qs = qsAll();
      const idx = qs.findIndex(q => q.id === currentId);
      if (dx < 0 && idx < qs.length - 1) window.selectQuestion(qs[idx + 1].id);
      if (dx > 0 && idx > 0) window.selectQuestion(qs[idx - 1].id);
    }
  }, { passive: true });

  document.addEventListener('click', () => { document.getElementById('printMenu')?.classList.remove('open'); });

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      ['v4SettingsModal', 'searchModal', 'zoomModal', 'formulaModal', 'flashModal', 'quizModal', 'mockModal', 'backupModal', 'appModal'].forEach(id => window.closeModal(id));
      return;
    }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      window.openSearchModal();
      return;
    }
    if (ev.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      ev.preventDefault();
      window.openSearchModal();
      return;
    }
    if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/i.test(document.activeElement.tagName)) return;
    if (document.querySelector('.modal-bg.open') || currentView !== 'question') return;
    const qs = qsAll();
    const idx = qs.findIndex(q => q.id === currentId);
    if (ev.key === 'ArrowLeft' && idx > 0) window.selectQuestion(qs[idx - 1].id);
    if (ev.key === 'ArrowRight' && idx >= 0 && idx < qs.length - 1) window.selectQuestion(qs[idx + 1].id);
  });

  window.addEventListener('hashchange', () => {
    const r = resolveHashRoute();
    if (!r) return;
    if (r.type === 'home') window.showDashboard(false);
    else if (r.type === 'question') {
      if (r.subject !== currentSubject) {
        currentSubject = r.subject;
        safeWrite(SUBJECT_KEY, currentSubject);
        applySubjectChrome();
        updateProgress();
      }
      if (r.id !== currentId) window.selectQuestion(r.id, false);
    }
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
        title: cfg().docTitle,
        text: 'Offline B.Tech Engineering Chemistry & Mechanical Measurements (ME1308) Study Portal!',
        url
      }).catch(() => {});
    } else {
      window.copyAppLink();
      if (!url && status) status.textContent = 'Host this folder free on GitHub Pages / Netlify Drop / Cloudflare Pages to share an HTTPS link.';
    }
  };

  function registerOfflineServiceWorker() {
    // Service worker registration with updateViaCache:'none' + update banner is owned by js/v4-ui.js
    if (window.__v4OwnsSW) return;
    try {
      if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol || '')) {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
      }
    } catch (e) {}
  }

  window.addEventListener('DOMContentLoaded', () => {
    registerOfflineServiceWorker();
    applyTheme();
    document.documentElement.style.setProperty('--scale', String(prefs.scale || 1));

    const r = resolveHashRoute();
    if (r && r.type === 'question') {
      currentSubject = r.subject;
      safeWrite(SUBJECT_KEY, currentSubject);
    }

    applySubjectChrome();
    updateProgress();

    if (r && r.type === 'question') window.selectQuestion(r.id, false);
    else window.showDashboard(false);

    // Floating Scroll-to-Top button visibility (works on both mobile document scroll & desktop workspace scroll)
    const topBtn = document.getElementById('scrollTopBtn');
    const ws = document.getElementById('workspaceArea');
    const updateTopBtn = () => {
      if (!topBtn) return;
      const y = Math.max(window.scrollY || 0, ws ? ws.scrollTop : 0);
      topBtn.classList.toggle('visible', y > 360);
    };
    window.addEventListener('scroll', updateTopBtn, { passive: true });
    if (ws && ws.addEventListener) ws.addEventListener('scroll', updateTopBtn, { passive: true });
    updateTopBtn();
  });
})();
