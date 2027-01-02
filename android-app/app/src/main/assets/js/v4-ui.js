/* ============================================================================
 * SH1222 & ME1308 — Gold HUD v4 UI & Trick Column + Auto-Updating PWA (v3+v4)
 * Strictly additive: NEVER mutates data/q*.js, data/me/*.js, question IDs,
 * or existing sh1222_* / me1308_* localStorage keys.
 * ============================================================================ */
(function () {
  window.__v4OwnsSW = true;
  const UI_KEY = 'study_ui_v4';
  const TRICK_SRS_KEY = 'study_tricks_srs_v1';
  const STREAK_KEY = 'study_streak_v1';
  const SRS_DAYS = [1, 3, 7, 15]; // Prompt v3 B1 exact intervals

  function readJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const v = JSON.parse(raw);
      return v !== null && v !== undefined ? v : fallback;
    } catch (e) { return fallback; }
  }
  function writeJson(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  let uiPrefs = Object.assign({
    theme: 'gold',        // 'gold' | 'light' | 'sepia'
    effects: 'full',      // 'off' | 'low' | 'full'
    diagramMode: 'blueprint', // 'blueprint' | 'paper'
    focusReading: false
  }, readJson(UI_KEY, {}));

  let trickSrs = readJson(TRICK_SRS_KEY, {});
  if (!trickSrs || typeof trickSrs !== 'object' || Array.isArray(trickSrs)) trickSrs = {};

  let streakData = readJson(STREAK_KEY, { days: [], count: 0 });
  if (!streakData || !Array.isArray(streakData.days)) streakData = { days: [], count: 0 };

  let currentAnsTab = 'answer'; // 'answer' | 'trick' | 'diagram'
  let drawStepIdx = 1;
  let drawTimer = null;
  let testMeFlipped = false;
  let clockTimer = null;
  let inAllTricksView = false;

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function recordStudyDay() {
    const today = todayIso();
    if (!streakData.days.includes(today)) {
      streakData.days.push(today);
      if (streakData.days.length > 365) streakData.days = streakData.days.slice(-365);
    }
    // Count consecutive days ending today (or yesterday)
    const set = new Set(streakData.days);
    let count = 0;
    const cur = new Date();
    for (let i = 0; i < 365; i++) {
      const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
      if (set.has(iso)) { count++; cur.setDate(cur.getDate() - 1); }
      else if (i === 0) { cur.setDate(cur.getDate() - 1); }
      else break;
    }
    streakData.count = count;
    writeJson(STREAK_KEY, streakData);
  }

  function getActiveSubject() {
    const s = readJson('portal_subject', 'chem');
    return s === 'me' ? 'me' : 'chem';
  }

  function getSubjQuestions(subj) {
    return subj === 'me' ? (window.ME_QUESTIONS || []) : (window.QUESTIONS || []);
  }

  function getSubjRevised(subj) {
    const key = subj === 'me' ? 'me1308_revised' : 'sh1222_revised';
    const arr = readJson(key, []);
    return Array.isArray(arr) ? arr : [];
  }

  function getSubjLastId(subj) {
    const key = subj === 'me' ? 'me1308_lastId' : 'sh1222_lastId';
    return readJson(key, null);
  }

  function getExamDate(subj) {
    const key = subj === 'me' ? 'me1308_examDate' : 'sh1222_examDate';
    const v = readJson(key, '');
    return typeof v === 'string' ? v : '';
  }

  function isTrickDue(id) {
    const r = trickSrs[id];
    if (!r || typeof r.dueAt !== 'number') return true;
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    return r.dueAt <= end.getTime();
  }

  function applyUiPrefs() {
    document.body.classList.remove('v4-theme-gold', 'v4-theme-light', 'v4-theme-sepia', 'theme-light', 'theme-dark', 'theme-sepia');
    document.body.classList.add('v4-theme-' + uiPrefs.theme);
    if (uiPrefs.theme === 'gold') document.body.classList.add('theme-dark');
    else if (uiPrefs.theme === 'sepia') document.body.classList.add('theme-sepia');
    else document.body.classList.add('theme-light');

    document.body.setAttribute('data-v4-effects', uiPrefs.effects || 'full');
    document.body.classList.toggle('v4-diagram-paper', uiPrefs.diagramMode === 'paper');
    document.body.classList.toggle('v4-focus-reading', !!uiPrefs.focusReading);

    const barHex = uiPrefs.theme === 'gold' ? '#0A0A0A' : (uiPrefs.theme === 'sepia' ? '#EFE5CE' : '#F4F6F8');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', barHex);
    if (window.AndroidBridge && window.AndroidBridge.setThemeColor) {
      try { window.AndroidBridge.setThemeColor(barHex); } catch (e) {}
    }

    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      const labels = { gold: '◆ Gold HUD', light: '☀ Light', sepia: '📜 Sepia' };
      themeBtn.textContent = labels[uiPrefs.theme] || '◆ Gold HUD';
    }
    const focusBtn = document.getElementById('v4FocusBtn');
    if (focusBtn) {
      focusBtn.textContent = uiPrefs.focusReading ? '✕ Exit Focus' : '◉ Focus';
    }
    writeJson(UI_KEY, uiPrefs);
  }

  window.v4SetTheme = function (theme) {
    if (!['gold', 'light', 'sepia'].includes(theme)) return;
    uiPrefs.theme = theme;
    applyUiPrefs();
    renderSettingsBody();
  };

  window.v4SetEffects = function (mode) {
    if (!['off', 'low', 'full'].includes(mode)) return;
    uiPrefs.effects = mode;
    applyUiPrefs();
    renderSettingsBody();
  };

  window.v4SetDiagramMode = function (mode) {
    uiPrefs.diagramMode = mode === 'paper' ? 'paper' : 'blueprint';
    applyUiPrefs();
    document.querySelectorAll('.v4-diag-mode-btn').forEach(btn => {
      btn.textContent = uiPrefs.diagramMode === 'paper' ? 'Blueprint Mode' : 'Paper Mode (Exam)';
    });
    renderSettingsBody();
  };

  window.v4ToggleDiagramMode = function () {
    window.v4SetDiagramMode(uiPrefs.diagramMode === 'paper' ? 'blueprint' : 'paper');
  };

  window.v4ToggleFocus = function () {
    uiPrefs.focusReading = !uiPrefs.focusReading;
    applyUiPrefs();
  };

  // Override cycleTheme so topbar button cycles through the 3 v4 themes
  window.cycleTheme = function () {
    const order = ['gold', 'light', 'sepia'];
    const i = order.indexOf(uiPrefs.theme);
    uiPrefs.theme = order[(i + 1) % order.length];
    applyUiPrefs();
  };

  /* ==================== SPLASH (<1.2s, skippable) ==================== */
  function showSplashOnce() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || uiPrefs.effects === 'off' || sessionStorage.getItem('v4_splash_seen')) return;
    try { sessionStorage.setItem('v4_splash_seen', '1'); } catch (e) {}
    const el = document.createElement('div');
    el.className = 'v4-splash';
    el.id = 'v4Splash';
    el.innerHTML = `
      <svg width="96" height="96" viewBox="0 0 100 100" fill="none" stroke="#FFC400" stroke-width="3">
        <polygon points="50,6 90,28 90,72 50,94 10,72 10,28"/>
        <polygon points="50,22 74,36 74,64 50,78 26,64 26,36" stroke="#FFE58A" stroke-width="2"/>
        <path d="M40 50 L50 38 L60 50 L50 62 Z" stroke="#FFC400" stroke-width="2"/>
      </svg>
      <div class="v4-splash-title">SH1222 &amp; ME1308</div>
      <div class="v4-splash-skip">Tap to skip</div>
    `;
    const dismiss = () => {
      el.classList.add('hide');
      setTimeout(() => el.remove(), 300);
    };
    el.addEventListener('click', dismiss);
    document.body.appendChild(el);
    setTimeout(dismiss, 1080);
  }

  /* ==================== READING PROGRESS BAR ==================== */
  function mountReadingBar() {
    if (document.getElementById('v4ReadProgress')) return;
    const bar = document.createElement('div');
    bar.className = 'v4-read-progress';
    bar.id = 'v4ReadProgress';
    bar.innerHTML = '<div class="v4-read-progress-fill" id="v4ReadProgressFill"></div>';
    document.body.appendChild(bar);
    const update = () => {
      const fill = document.getElementById('v4ReadProgressFill');
      if (!fill) return;
      const ws = document.getElementById('workspaceArea');
      const useDoc = window.innerWidth <= 860 || !ws || ws.scrollHeight <= ws.clientHeight + 20;
      const top = useDoc ? (window.scrollY || 0) : ws.scrollTop;
      const max = useDoc
        ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        : Math.max(1, ws.scrollHeight - ws.clientHeight);
      fill.style.width = Math.min(100, Math.max(0, (top / max) * 100)).toFixed(1) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    document.getElementById('workspaceArea')?.addEventListener('scroll', update, { passive: true });
  }

  /* ==================== MOBILE HEXAGON DOCK ==================== */
  function mountMobileDock() {
    if (document.getElementById('v4MobileDock')) return;
    const dock = document.createElement('nav');
    dock.className = 'v4-dock';
    dock.id = 'v4MobileDock';
    dock.setAttribute('aria-label', 'Bottom Navigation');
    const items = [
      { id: 'home', label: 'Home', fn: "window.showDashboard()", icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>' },
      { id: 'subjects', label: 'Subjects', fn: "window.toggleSidebar()", icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>' },
      { id: 'search', label: 'Search', fn: "window.openSearchModal()", icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' },
      { id: 'tricks', label: 'Tricks', fn: "window.v4OpenAllTricks()", icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>' },
      { id: 'settings', label: 'Settings', fn: "window.v4OpenSettings()", icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1-2 2-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V20h-2.8v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1-2-2 .1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H4v-2.8h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1 2-2 .1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V4h2.8v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1 2 2-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H20v2.8h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>' }
    ];
    dock.innerHTML = items.map(it => `
      <button class="hex-wrap" data-dock="${it.id}" onclick="${it.fn}" aria-label="${it.label}">
        <span class="hex-btn">${it.icon}</span>
        <span class="hex-label">${it.label}</span>
      </button>
    `).join('');
    document.body.appendChild(dock);
  }

  function setDockActive(id) {
    document.querySelectorAll('#v4MobileDock .hex-wrap').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-dock') === id);
    });
  }

  /* ==================== HOME CLOCK & GOLD HUD ENHANCEMENT ==================== */
  function startClock() {
    if (clockTimer) clearInterval(clockTimer);
    const tick = () => {
      const tEl = document.getElementById('v4ClockTime');
      const dEl = document.getElementById('v4ClockDate');
      if (!tEl) return;
      const now = new Date();
      tEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      if (dEl) dEl.textContent = now.toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' });
    };
    tick();
    clockTimer = setInterval(tick, 30000);
  }

  function enhanceHomeDashboard() {
    inAllTricksView = false;
    setDockActive('home');
    const ws = document.getElementById('workspaceArea');
    const dash = ws && ws.querySelector('.dashboard');
    if (!dash || dash.querySelector('.v4-home-hero')) return;

    const subj = getActiveSubject();
    const chemQs = getSubjQuestions('chem');
    const meQs = getSubjQuestions('me');
    const chemDone = getSubjRevised('chem').filter(id => chemQs.some(q => q.id === id)).length;
    const meDone = getSubjRevised('me').filter(id => meQs.some(q => q.id === id)).length;
    const totalAll = chemQs.length + meQs.length;
    const doneAll = chemDone + meDone;
    const overallPct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

    const curQs = getSubjQuestions(subj);
    const lastId = getSubjLastId(subj);
    const contItem = curQs.find(q => q.id === lastId) || curQs[0];
    const dueCount = curQs.filter(q => isTrickDue(q.id)).length;
    const examDate = getExamDate(subj);
    let examTxt = 'Set exam date';
    if (examDate) {
      const d = Math.ceil((new Date(examDate + 'T09:00:00') - new Date()) / 86400000);
      examTxt = d > 0 ? `${d}d left` : (d === 0 ? 'Today!' : 'Done');
    }

    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Good Morning, Engineer' : (hr < 17 ? 'Good Afternoon, Engineer' : 'Good Evening, Engineer');

    const r = 42;
    const circ = 2 * Math.PI * r;
    const off = circ - (overallPct / 100) * circ;
    const chemPct = chemQs.length ? Math.round((chemDone / chemQs.length) * 100) : 0;
    const mePct = meQs.length ? Math.round((meDone / meQs.length) * 100) : 0;

    const units = subj === 'chem'
      ? [{ k: 'Unit 1', l: 'U1' }, { k: 'Unit 2', l: 'U2' }, { k: 'Unit 3', l: 'U3' }, { k: 'Unit 4', l: 'U4' }, { k: 'Unit 5', l: 'U5' }]
      : [{ k: 'QB-1', l: 'QB1' }, { k: 'QB-2', l: 'QB2' }, { k: 'QB-3', l: 'QB3' }];

    const sparkSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z"/></svg>`;
    const contArg = contItem ? (typeof contItem.id === 'number' ? contItem.id : `'${contItem.id}'`) : '';

    const hero = document.createElement('div');
    hero.className = 'v4-home-wrap';
    hero.innerHTML = `
      <div class="v4-sparkles" aria-hidden="true">
        <span class="v4-spark" style="top:8%;left:6%;">${sparkSvg}</span>
        <span class="v4-spark" style="top:18%;right:10%;">${sparkSvg}</span>
        <span class="v4-spark" style="top:54%;left:45%;">${sparkSvg}</span>
        <span class="v4-spark" style="bottom:14%;left:18%;">${sparkSvg}</span>
        <span class="v4-spark" style="bottom:20%;right:24%;">${sparkSvg}</span>
      </div>

      <section class="hud-card v4-home-hero">
        <div class="v4-hero-dials">
          <div class="v4-clock-dial" aria-label="Live Clock">
            <svg viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="54" stroke="var(--gold-dim)" stroke-width="1.5"/>
              <circle class="v4-radar-arc" cx="60" cy="60" r="46" stroke="var(--gold)" stroke-width="2" stroke-dasharray="48 240" stroke-linecap="round"/>
              <circle cx="60" cy="60" r="38" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="4 6"/>
            </svg>
            <div class="v4-clock-time" id="v4ClockTime">--:--</div>
            <div class="v4-clock-date" id="v4ClockDate">---</div>
          </div>
        </div>

        <div>
          <div class="v4-hero-greeting">${greet}</div>
          <h2 class="v4-hero-title">SH1222 &amp; ME1308 Command HUD</h2>
          <div class="v4-streak-row">
            <span class="v4-stat-pill">Streak: <strong>${streakData.count || 0}d</strong></span>
            <span class="v4-stat-pill">Due today: <strong>${dueCount}</strong></span>
            <span class="v4-stat-pill">Exam: <strong>${examTxt}</strong></span>
            <span class="v4-stat-pill">Tricks: <strong>${Object.keys(window.TRICKS || {}).length}</strong></span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${contItem ? `<button class="action-btn btn-primary" onclick="window.selectQuestion(${contArg})">&#9654; Continue ${contItem.code}</button>` : ''}
            <button class="action-btn" onclick="window.v4OpenAllTricks()">&#9889; All Tricks (${curQs.length})</button>
            <button class="action-btn" onclick="window.openSearchModal()">&#128269; Search 71 Qs</button>
            <button class="action-btn" onclick="window.v4OpenSettings()">&#9881; Settings</button>
          </div>
        </div>

        <div class="v4-overall-ring" aria-label="Overall Progress ${overallPct}%">
          <svg viewBox="0 0 112 112" fill="none">
            <circle cx="56" cy="56" r="${r}" stroke="var(--panel-2)" stroke-width="8"/>
            <circle cx="56" cy="56" r="${r}" stroke="var(--gold)" stroke-width="8"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
              transform="rotate(-90 56 56)" stroke-linecap="round"/>
          </svg>
          <span class="v4-overall-pct">${overallPct}%</span>
          <span class="v4-overall-sub">${doneAll}/${totalAll}</span>
        </div>
      </section>

      <div class="section-title">Select Subject</div>
      <div class="v4-subject-grid">
        <div class="hud-card v4-subject-card ${subj === 'chem' ? 'active-subj' : ''}" role="button" tabindex="0" onclick="window.switchSubject('chem')" onkeydown="if(event.key==='Enter')window.switchSubject('chem')">
          <div class="v4-subject-meta">
            <span class="v4-subject-code">SH1222 • 5 UNITS</span>
            <span class="v4-stat-pill"><strong>${chemQs.length}</strong> Qs</span>
          </div>
          <h3>Engineering Chemistry</h3>
          <div class="gold-bar">
            <div class="gold-bar-track"><div class="gold-bar-fill" style="width:${chemPct}%;"></div></div>
            <span class="gold-bar-num">${chemDone}/${chemQs.length} (${chemPct}%)</span>
          </div>
        </div>

        <div class="hud-card v4-subject-card ${subj === 'me' ? 'active-subj' : ''}" role="button" tabindex="0" onclick="window.switchSubject('me')" onkeydown="if(event.key==='Enter')window.switchSubject('me')">
          <div class="v4-subject-meta">
            <span class="v4-subject-code">ME1308 • QB 1–3</span>
            <span class="v4-stat-pill"><strong>${meQs.length}</strong> Qs</span>
          </div>
          <h3>Mechanical Measurements</h3>
          <div class="gold-bar">
            <div class="gold-bar-track"><div class="gold-bar-fill" style="width:${mePct}%;"></div></div>
            <span class="gold-bar-num">${meDone}/${meQs.length} (${mePct}%)</span>
          </div>
        </div>
      </div>

      <div class="section-title">Unit Hexagons</div>
      <div class="v4-unit-hex-row">
        ${units.map(u => `
          <button class="hex-wrap" onclick="window.openUnit('${u.k}')">
            <span class="hex-btn">${u.l}</span>
            <span class="hex-label">${u.k}</span>
          </button>
        `).join('')}
        <button class="hex-wrap" onclick="window.v4OpenAllTricks()">
          <span class="hex-btn">&#9889;</span>
          <span class="hex-label">Tricks</span>
        </button>
      </div>
    `;
    dash.insertBefore(hero, dash.firstChild);
    startClock();
  }

  /* ==================== TRICK COLUMN (5-STEP POWER CARD) ==================== */
  function stopTrickDraw() {
    if (drawTimer) { clearInterval(drawTimer); drawTimer = null; }
  }

  function applyTrickStroke(step) {
    const stage = document.getElementById('v4TrickDrawStage');
    const cap = document.getElementById('v4TrickDrawCap');
    if (!stage) return;
    const groups = stage.querySelectorAll('[data-stroke]');
    const max = groups.length || 1;
    drawStepIdx = Math.max(1, Math.min(max, step));
    groups.forEach(g => {
      const n = Number(g.getAttribute('data-stroke'));
      g.classList.toggle('v4-stroke-hidden', n > drawStepIdx);
    });
    const t = window.v4ActiveTrick;
    if (cap && t && t.drawSteps) {
      cap.textContent = t.drawSteps[drawStepIdx - 1] || `Stroke ${drawStepIdx}/${max}`;
    }
  }

  window.v4TrickDrawStep = function (delta) {
    stopTrickDraw();
    applyTrickStroke(drawStepIdx + delta);
  };
  window.v4TrickDrawFull = function () {
    stopTrickDraw();
    const stage = document.getElementById('v4TrickDrawStage');
    if (!stage) return;
    stage.querySelectorAll('[data-stroke]').forEach(g => g.classList.remove('v4-stroke-hidden'));
    const cap = document.getElementById('v4TrickDrawCap');
    if (cap) cap.textContent = 'Full sketch shown — practice drawing from memory!';
  };
  window.v4TrickDrawPlay = function () {
    const stage = document.getElementById('v4TrickDrawStage');
    if (!stage) return;
    if (drawTimer) { stopTrickDraw(); return; }
    const max = stage.querySelectorAll('[data-stroke]').length || 1;
    drawStepIdx = 1;
    applyTrickStroke(1);
    drawTimer = setInterval(() => {
      if (drawStepIdx >= max) { stopTrickDraw(); return; }
      applyTrickStroke(drawStepIdx + 1);
    }, 1350);
  };

  window.v4FlipTestMe = function () {
    testMeFlipped = !testMeFlipped;
    const card = document.getElementById('v4TestMeCard');
    const body = document.getElementById('v4TestMeBody');
    const btn = document.getElementById('v4TestMeBtn');
    const t = window.v4ActiveTrick;
    if (!card || !body || !t) return;
    card.classList.toggle('flipped', testMeFlipped);
    if (testMeFlipped) {
      body.innerHTML = `
        <div><strong>HOOK:</strong> <span style="color:var(--gold);">${t.hook}</span></div>
        <div style="margin-top:4px;"><strong>KEY EQUATION:</strong><br>${t.equations}</div>
        <div style="margin-top:4px;"><strong>LABELS TO RECALL:</strong> ${t.testMe.labelCount}</div>
      `;
      if (btn) btn.textContent = 'Hide Answer (Re-Test)';
    } else {
      body.innerHTML = `
        <div><strong>Hook hint:</strong> ${t.testMe.hookHint}</div>
        <div style="margin-top:4px;"><strong>Recall:</strong> ${t.testMe.keyPoint}</div>
        <div style="margin-top:4px;"><strong>Fill blank:</strong> <span class="v4-blank">${t.testMe.equationBlank}</span></div>
      `;
      if (btn) btn.textContent = 'Reveal & Flip Card';
    }
  };

  window.v4RateTrick = function (id, rating) {
    let rec = trickSrs[id] || { step: 0 };
    let step = Number.isFinite(rec.step) ? rec.step : 0;
    let days = 1;
    if (rating === 'again') { step = 0; days = SRS_DAYS[0]; }
    else if (rating === 'hard') { days = SRS_DAYS[Math.min(step, 3)]; }
    else if (rating === 'easy') { days = SRS_DAYS[Math.min(step + 1, 3)]; step = Math.min(step + 1, 3); }
    trickSrs[id] = { step, rating, intervalDays: days, dueAt: Date.now() + days * 86400000 };
    writeJson(TRICK_SRS_KEY, trickSrs);
    recordStudyDay();
    const stEl = document.getElementById('v4TrickSrsStatus');
    if (stEl) stEl.textContent = `Scheduled in ${days} day${days > 1 ? 's' : ''} (1/3/7/15d SRS)`;
  };

  window.v4SwitchAnsTab = function (tab) {
    currentAnsTab = tab;
    document.querySelectorAll('.v4-ans-tabs .hud-tab').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-anstab') === tab);
    });
    const mainCol = document.querySelector('.answer-main');
    const trickCol = document.querySelector('.v4-trick-col');
    if (!mainCol || !trickCol) return;
    if (window.innerWidth >= 1100) {
      mainCol.classList.remove('v4-pane-hidden');
      trickCol.classList.remove('v4-pane-hidden');
      mainCol.querySelectorAll('.diagram-box').forEach(d => d.classList.remove('v4-pane-hidden'));
      return;
    }
    const isDiag = tab === 'diagram';
    mainCol.classList.toggle('v4-pane-hidden', tab === 'trick');
    trickCol.classList.toggle('v4-pane-hidden', tab !== 'trick');
    // In Diagram tab, focus attention on diagrams cleanly
    Array.from(mainCol.children).forEach(ch => {
      if (isDiag) {
        const keep = ch.classList.contains('hero-band') || ch.classList.contains('diagram-box');
        ch.classList.toggle('v4-pane-hidden', !keep);
      } else {
        ch.classList.remove('v4-pane-hidden');
      }
    });
  };

  function buildTrickColumnHtml(t) {
    const rec = trickSrs[t.id];
    const srsText = rec
      ? `Next: ${rec.intervalDays}d (${rec.rating})`
      : 'Spaced cycle: 1 → 3 → 7 → 15 days';
    const arg = typeof t.id === 'number' ? t.id : `'${t.id}'`;

    return `
      <div class="v4-trick-hook-box">
        <div class="v4-trick-kicker" style="justify-content:center;">
          <span class="v4-step-hex">1</span> HOOK • ${t.refCode}
        </div>
        <div class="v4-trick-hook">${t.hook}</div>
      </div>

      <div class="v4-trick-step v4-step-2">
        <div class="v4-trick-kicker"><span class="v4-step-hex">2</span> UNPACK</div>
        <ul class="v4-trick-list">${t.unpack.map(u => `<li>${u}</li>`).join('')}</ul>
        <div class="v4-story-box"><strong>Memory image:</strong> ${t.story}</div>
      </div>

      <div class="v4-trick-step v4-step-3">
        <div class="v4-trick-kicker"><span class="v4-step-hex">3</span> EQUATIONS</div>
        <div class="v4-trick-eq">${t.equations}</div>
        <div class="v4-sym-list">${t.symbols.map(s => `<span class="v4-sym-chip">${s}</span>`).join('')}</div>
      </div>

      <div class="v4-trick-step v4-step-4">
        <div class="v4-trick-kicker"><span class="v4-step-hex">4</span> DRAW (Stroke Sketch)</div>
        <div class="v4-draw-stage" id="v4TrickDrawStage" style="cursor:zoom-in;" title="Tap to zoom diagram" onclick="window.openDiagramZoom && window.openDiagramZoom(${arg}, 0)">${t.drawSvg}</div>
        <div class="v4-draw-caption" id="v4TrickDrawCap">${t.drawSteps[0]}</div>
        <div class="v4-draw-controls">
          <button onclick="window.v4TrickDrawPlay()">&#9654; Play</button>
          <button onclick="window.v4TrickDrawStep(-1)">&larr; Prev</button>
          <button onclick="window.v4TrickDrawStep(1)">Step &rarr;</button>
          <button onclick="window.v4TrickDrawFull()">Full</button>
        </div>
      </div>

      <div class="v4-trick-step v4-step-5 v4-testme-card" id="v4TestMeCard">
        <div class="v4-trick-kicker"><span class="v4-step-hex">5</span> TEST ME</div>
        <div class="v4-testme-inner" id="v4TestMeBody">
          <div><strong>Hook hint:</strong> ${t.testMe.hookHint}</div>
          <div style="margin-top:4px;"><strong>Recall:</strong> ${t.testMe.keyPoint}</div>
          <div style="margin-top:4px;"><strong>Fill blank:</strong> <span class="v4-blank">${t.testMe.equationBlank}</span></div>
        </div>
        <div class="v4-draw-controls">
          <button id="v4TestMeBtn" onclick="window.v4FlipTestMe()">Reveal &amp; Flip Card</button>
        </div>
        <div class="v4-srs-btns">
          <button class="srs-again" onclick="window.v4RateTrick(${arg}, 'again')">Again (1d)</button>
          <button class="srs-hard" onclick="window.v4RateTrick(${arg}, 'hard')">Hard</button>
          <button class="srs-easy" onclick="window.v4RateTrick(${arg}, 'easy')">Easy &uarr;</button>
        </div>
        <div class="v4-draw-caption" id="v4TrickSrsStatus">${srsText}</div>
      </div>
    `;
  }

  function enhanceQuestionPage(id) {
    stopTrickDraw();
    inAllTricksView = false;
    setDockActive('');
    testMeFlipped = false;
    recordStudyDay();

    const t = (window.TRICKS || {})[id];
    const shell = document.querySelector('.answer-shell');
    if (!shell || !t) return;
    window.v4ActiveTrick = t;

    // Add Blueprint / Paper toggle button into each diagram toolbar
    shell.querySelectorAll('.diagram-tools').forEach(bar => {
      if (!bar.querySelector('.v4-diag-mode-btn')) {
        const b = document.createElement('button');
        b.className = 'diag-btn v4-diag-mode-btn';
        b.textContent = uiPrefs.diagramMode === 'paper' ? 'Blueprint Mode' : 'Paper Mode (Exam)';
        b.onclick = window.v4ToggleDiagramMode;
        bar.insertBefore(b, bar.firstChild);
      }
    });

    // Add Focus Reading button in hero controls
    const heroCtrl = shell.querySelector('.hero-controls');
    if (heroCtrl && !heroCtrl.querySelector('#v4FocusBtn')) {
      const fb = document.createElement('button');
      fb.className = 'hero-btn';
      fb.id = 'v4FocusBtn';
      fb.textContent = uiPrefs.focusReading ? '✕ Exit Focus' : '◉ Focus';
      fb.onclick = window.v4ToggleFocus;
      heroCtrl.appendChild(fb);
    }

    // Replace sticky-toc with Trick Column power card
    let oldCol = shell.querySelector('.v4-trick-col');
    if (oldCol) oldCol.remove();
    const col = document.createElement('aside');
    col.className = 'hud-card v4-trick-col';
    col.setAttribute('aria-label', 'Trick Column');
    col.innerHTML = buildTrickColumnHtml(t);
    shell.appendChild(col);

    // Inject mobile Answer | Trick | Diagram tabs right before .answer-shell
    if (!document.getElementById('v4AnsTabs')) {
      const tabs = document.createElement('div');
      tabs.className = 'v4-ans-tabs';
      tabs.id = 'v4AnsTabs';
      tabs.setAttribute('role', 'tablist');
      tabs.innerHTML = `
        <button class="hud-tab active" data-anstab="answer" onclick="window.v4SwitchAnsTab('answer')"><span>Answer</span></button>
        <button class="hud-tab" data-anstab="trick" onclick="window.v4SwitchAnsTab('trick')"><span>Trick</span></button>
        <button class="hud-tab" data-anstab="diagram" onclick="window.v4SwitchAnsTab('diagram')"><span>Diagram</span></button>
      `;
      shell.parentNode.insertBefore(tabs, shell);
    }
    window.v4SwitchAnsTab('answer');
  }

  /* ==================== ALL TRICKS PAGE (Searchable & Printable) ==================== */
  window.v4OpenAllTricks = function (filterText) {
    inAllTricksView = true;
    setDockActive('tricks');
    const subj = getActiveSubject();
    const qs = getSubjQuestions(subj);
    const qLow = (filterText || '').trim().toLowerCase();
    const list = qs.map(q => window.TRICKS[q.id]).filter(Boolean).filter(t => {
      if (!qLow) return true;
      return (t.title + ' ' + t.hook + ' ' + t.refCode + ' ' + t.unpack.join(' ')).toLowerCase().includes(qLow);
    });

    const ws = document.getElementById('workspaceArea');
    if (!ws) return;
    ws.innerHTML = `
      <div class="hud-card" style="padding:18px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <div class="section-title" style="margin:0 0 4px;">All Tricks — ${subj === 'chem' ? 'Chemistry (27)' : 'ME1308 (44)'}</div>
            <p style="color:var(--muted);font-size:0.88rem;margin:0;">Every hook, equation, and stroke guide in one searchable, printable deck.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="action-btn" onclick="window.print()">&#128424; Print Deck</button>
            <button class="action-btn btn-primary" onclick="window.showDashboard()">&#8962; Home</button>
          </div>
        </div>
        <input type="search" id="v4AllTricksSearch" class="gsearch-input" style="margin-top:12px;width:100%;" value="${(filterText || '').replace(/"/g, '&quot;')}" placeholder="Filter tricks by hook, keyword, or formula..." oninput="window.v4FilterAllTricks(this.value)">
      </div>
      <div class="v4-all-tricks-grid" id="v4AllTricksGrid">
        ${renderAllTricksCards(list)}
      </div>
    `;
    ws.scrollTop = 0;
    try { window.scrollTo(0, 0); } catch (e) {}
    if (window.innerWidth <= 860 && window.toggleSidebar) window.toggleSidebar(false);
  };

  function renderAllTricksCards(list) {
    if (!list.length) return '<div class="hud-card" style="padding:16px;"><p>No matching trick cards.</p></div>';
    return list.map(t => {
      const arg = typeof t.id === 'number' ? t.id : `'${t.id}'`;
      return `
        <article class="hud-card v4-at-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="q-badge">${t.refCode} • ${t.code}</span>
            <button class="action-btn" style="min-height:32px;padding:3px 10px;font-size:0.76rem;" onclick="window.selectQuestion(${arg})">Open Full &rarr;</button>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">${t.title}</div>
          <div class="v4-at-hook">${t.hook}</div>
          <div class="v4-trick-eq" style="font-size:0.8rem;">${t.equations}</div>
        </article>
      `;
    }).join('');
  }

  window.v4FilterAllTricks = function (val) {
    const subj = getActiveSubject();
    const qs = getSubjQuestions(subj);
    const qLow = (val || '').trim().toLowerCase();
    const list = qs.map(q => window.TRICKS[q.id]).filter(Boolean).filter(t => {
      if (!qLow) return true;
      return (t.title + ' ' + t.hook + ' ' + t.refCode + ' ' + t.unpack.join(' ')).toLowerCase().includes(qLow);
    });
    const grid = document.getElementById('v4AllTricksGrid');
    if (grid) grid.innerHTML = renderAllTricksCards(list);
  };

  /* ==================== SETTINGS MODAL ==================== */
  function renderSettingsBody() {
    const el = document.getElementById('v4SettingsBody');
    if (!el) return;
    const meta = window.APP_META || { version: '4.0.0', hash: 'local', whatsNew: [] };
    el.innerHTML = `
      <div class="v4-setting-row">
        <label>Theme (WCAG 2.2 AA/AAA Contrast)</label>
        <div class="v4-seg-group">
          <button class="v4-seg-btn ${uiPrefs.theme === 'gold' ? 'active' : ''}" onclick="window.v4SetTheme('gold')">Gold HUD</button>
          <button class="v4-seg-btn ${uiPrefs.theme === 'light' ? 'active' : ''}" onclick="window.v4SetTheme('light')">Clean Light</button>
          <button class="v4-seg-btn ${uiPrefs.theme === 'sepia' ? 'active' : ''}" onclick="window.v4SetTheme('sepia')">Sepia</button>
        </div>
      </div>

      <div class="v4-setting-row">
        <label>Motion &amp; Visual Effects (SC 2.3.3)</label>
        <div class="v4-seg-group">
          <button class="v4-seg-btn ${uiPrefs.effects === 'off' ? 'active' : ''}" onclick="window.v4SetEffects('off')">Off</button>
          <button class="v4-seg-btn ${uiPrefs.effects === 'low' ? 'active' : ''}" onclick="window.v4SetEffects('low')">Low</button>
          <button class="v4-seg-btn ${uiPrefs.effects === 'full' ? 'active' : ''}" onclick="window.v4SetEffects('full')">Full</button>
        </div>
      </div>

      <div class="v4-setting-row">
        <label>Default Diagram Style</label>
        <div class="v4-seg-group">
          <button class="v4-seg-btn ${uiPrefs.diagramMode === 'blueprint' ? 'active' : ''}" onclick="window.v4SetDiagramMode('blueprint')">Blueprint (Dark)</button>
          <button class="v4-seg-btn ${uiPrefs.diagramMode === 'paper' ? 'active' : ''}" onclick="window.v4SetDiagramMode('paper')">Paper (Exam B&amp;W)</button>
        </div>
      </div>

      <div class="v4-setting-row">
        <label>Reading Comfort &amp; Data</label>
        <div class="v4-seg-group">
          <button class="v4-seg-btn ${uiPrefs.focusReading ? 'active' : ''}" onclick="window.v4ToggleFocus(); window.v4OpenSettings();">${uiPrefs.focusReading ? 'Exit Focus Reading' : 'Focus Reading'}</button>
          <button class="v4-seg-btn" onclick="window.closeModal('v4SettingsModal'); window.openBackupModal();">Export / Import</button>
        </div>
      </div>

      <div class="v4-setting-row" style="border-bottom:none;">
        <label>Version v${meta.version} <span style="color:var(--muted);font-weight:400;">(build ${meta.hash})</span></label>
        ${(meta.whatsNew && meta.whatsNew.length) ? `<ul class="v4-whatsnew">${meta.whatsNew.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}
      </div>
    `;
  }

  window.v4OpenSettings = function () {
    let modal = document.getElementById('v4SettingsModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-bg';
      modal.id = 'v4SettingsModal';
      modal.onclick = function (e) { if (e.target === modal) window.closeModal('v4SettingsModal'); };
      modal.innerHTML = `
        <div class="modal-card modal-narrow">
          <div class="modal-head">
            <strong>&#9881; HUD Settings &amp; What&apos;s New</strong>
            <button class="modal-close" onclick="window.closeModal('v4SettingsModal')">&#10005; Close</button>
          </div>
          <div id="v4SettingsBody"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    renderSettingsBody();
    modal.classList.add('open');
    document.body.classList.add('scroll-locked');
  };

  /* ==================== PWA AUTO-UPDATE BANNER (Prompt v3 B2) ==================== */
  function showUpdateBanner(onTap) {
    if (document.getElementById('v4UpdateBanner')) return;
    const b = document.createElement('div');
    b.className = 'v4-update-banner';
    b.id = 'v4UpdateBanner';
    b.setAttribute('role', 'status');
    b.innerHTML = `<span><strong>New update available</strong></span><button type="button" id="v4UpdateBtn">Update now</button>`;
    document.body.appendChild(b);
    document.getElementById('v4UpdateBtn').addEventListener('click', () => {
      b.querySelector('span').textContent = 'Updating...';
      onTap();
    });
  }

  function registerAutoUpdateSW() {
    try {
      if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        let tapped = false;
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
          const offer = () => {
            if (reg.waiting && navigator.serviceWorker.controller) {
              showUpdateBanner(() => { tapped = true; reg.waiting.postMessage('SKIP_WAITING'); });
            }
          };
          offer();
          reg.addEventListener('updatefound', () => {
            const w = reg.installing;
            if (!w) return;
            w.addEventListener('statechange', () => { if (w.state === 'installed') offer(); });
          });
          document.addEventListener('visibilitychange', () => {
            if (!document.hidden) reg.update().catch(() => {});
          });
        }).catch(() => {});
        navigator.serviceWorker.addEventListener('controllerchange', () => { if (tapped) location.reload(); });
      }
    } catch (e) {}
  }

  /* ==================== SIDEBAR STATUS ICONS (Colour-independent) ==================== */
  function decorateSidebarStatuses() {
    const subj = getActiveSubject();
    const rev = new Set(getSubjRevised(subj));
    const qs = getSubjQuestions(subj);
    document.querySelectorAll('#qList .q-btn').forEach(btn => {
      if (btn.querySelector('.q-status-icon')) return;
      const badge = btn.querySelector('.q-badge')?.textContent?.trim();
      const q = qs.find(x => x.code === badge);
      if (!q) return;
      const oldDone = btn.querySelector('.q-done');
      if (oldDone) oldDone.remove();
      const icon = document.createElement('span');
      if (rev.has(q.id)) { icon.className = 'q-status-icon st-revised'; icon.title = 'Revised'; icon.textContent = '✓'; }
      else if (trickSrs[q.id]) { icon.className = 'q-status-icon st-learning'; icon.title = 'Learning'; icon.textContent = '◐'; }
      else { icon.className = 'q-status-icon st-new'; icon.title = 'New'; icon.textContent = '○'; }
      btn.appendChild(icon);
    });
  }

  /* ==================== EXPORT / IMPORT WRAPPER (includes v3/v4 keys) ==================== */
  function wrapExportImport() {
    const origExport = window.exportProgressFile;
    window.exportProgressFile = function () {
      const data = {
        revised: readJson('sh1222_revised', []),
        srsData: readJson('sh1222_srs', {}),
        bookmarks: readJson('sh1222_bookmarks', []),
        notes: readJson('sh1222_notes', {}),
        examDate: readJson('sh1222_examDate', ''),
        me1308: {
          revised: readJson('me1308_revised', []),
          srsData: readJson('me1308_srs', {}),
          bookmarks: readJson('me1308_bookmarks', []),
          notes: readJson('me1308_notes', {}),
          examDate: readJson('me1308_examDate', '')
        },
        study_tricks_srs_v1: trickSrs,
        study_streak_v1: streakData,
        study_ui_v4: uiPrefs,
        prefs: readJson('sh1222_prefs', {}),
        currentSubject: getActiveSubject(),
        appVersion: (window.APP_META && window.APP_META.version) || '4.0.0',
        exportedAt: new Date().toISOString()
      };
      const jsonText = JSON.stringify(data, null, 2);
      if (window.AndroidBridge && window.AndroidBridge.saveFile) {
        window.AndroidBridge.saveFile('portal_progress_backup.json', 'application/json', jsonText, false);
        const st = document.getElementById('backupStatus');
        if (st) st.textContent = 'Full v4 backup saved via Android Downloads.';
        return;
      }
      if (typeof origExport === 'function' && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
        const blob = new Blob([jsonText], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'portal_progress_backup.json';
        a.click();
        const st = document.getElementById('backupStatus');
        if (st) st.textContent = 'Full v4 backup downloaded (including tricks SRS, streak & theme).';
      }
    };

    const origImport = window.importProgressFile;
    window.importProgressFile = function (ev) {
      const file = ev && ev.target && ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const d = JSON.parse(String(reader.result));
          if (d.study_tricks_srs_v1 && typeof d.study_tricks_srs_v1 === 'object') {
            trickSrs = d.study_tricks_srs_v1;
            writeJson(TRICK_SRS_KEY, trickSrs);
          }
          if (d.study_streak_v1 && Array.isArray(d.study_streak_v1.days)) {
            streakData = d.study_streak_v1;
            writeJson(STREAK_KEY, streakData);
          }
          if (d.study_ui_v4 && typeof d.study_ui_v4 === 'object') {
            uiPrefs = Object.assign(uiPrefs, d.study_ui_v4);
            applyUiPrefs();
          }
        } catch (e) {}
      };
      reader.readAsText(file);
      if (typeof origImport === 'function') origImport(ev);
    };
  }

  /* ==================== HOOK EXISTING APP FUNCTIONS SAFELY ==================== */
  function hookAppLifecycle() {
    const origDash = window.showDashboard;
    if (typeof origDash === 'function') {
      window.showDashboard = function (updateHash) {
        const res = origDash(updateHash);
        enhanceHomeDashboard();
        decorateSidebarStatuses();
        return res;
      };
    }

    const origSelect = window.selectQuestion;
    if (typeof origSelect === 'function') {
      window.selectQuestion = function (id, updateHash) {
        const res = origSelect(id, updateHash);
        enhanceQuestionPage(id);
        decorateSidebarStatuses();
        return res;
      };
    }

    const origRenderList = window.renderList;
    if (typeof origRenderList === 'function') {
      window.renderList = function () {
        const res = origRenderList();
        decorateSidebarStatuses();
        return res;
      };
    }

    wrapExportImport();
  }

  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('v4-tab-hidden', !!document.hidden);
  });

  window.addEventListener('resize', () => {
    if (window.v4ActiveTrick && !inAllTricksView) {
      window.v4SwitchAnsTab(currentAnsTab);
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    applyUiPrefs();
    mountReadingBar();
    mountMobileDock();
    registerAutoUpdateSW();
    hookAppLifecycle();
    showSplashOnce();

    // Ensure initial view rendered by app.js DOMContentLoaded gets enhanced
    setTimeout(() => {
      if (document.querySelector('.dashboard')) enhanceHomeDashboard();
      else if (document.querySelector('.answer-shell')) {
        const m = (window.location.hash || '').match(/^#me-(.+)$/i);
        const q = (window.location.hash || '').match(/^#q(\d+)$/i);
        if (m) enhanceQuestionPage(m[1]);
        else if (q) enhanceQuestionPage(Number(q[1]));
      }
      decorateSidebarStatuses();
    }, 0);
  });
})();
