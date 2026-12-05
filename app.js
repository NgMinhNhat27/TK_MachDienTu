// Ứng dụng Web Ôn Thi Cuối Kỳ Thiết Kế Mạch Điện Tử 1 (402058 - TDTU)
// Bao gồm: Dashboard, Lý thuyết & Sổ tay Công thức, 290 câu Trắc nghiệm + Thi thử, 30 bài Tự luận & Gia sư AI.

const PROG_STORAGE_KEY = 'tkmdt1_exam_progress_v1';
const THEME_STORAGE_KEY = 'tkmdt1_theme_v1';

let ALL_MCQS = [];
let MCQ_BY_ID = {};

const appState = {
  activeTab: 'dashboard',
  theorySubtab: 'notes',
  activeTheoryCh: 1,
  activeEssayId: null,
  mcq: {
    mode: 'practice', // 'practice' | 'exam' | 'review'
    title: '',
    questions: [],
    idx: 0,
    answers: {},
    timerSec: 0,
    timerId: null
  }
};

function defaultProgress() {
  return {
    mcqCorrect: {},
    mcqWrong: {},
    mcqBookmarks: {},
    mcqAnswers: {},
    lastIdxBySet: {},  // setKey -> last question index in that set/chapter
    essayStatus: {},   // essayId -> 'todo' | 'review' | 'done'
    essayDrafts: {},   // essayId -> string
    activeSession: null,
    lastState: {
      activeTab: 'dashboard',
      theorySubtab: 'notes',
      activeTheoryCh: 1,
      activeEssayId: null
    },
    updatedAt: 0
  };
}

let progress = loadProgress();
let _diskSaveTimer = null;

function mergeProgress(rawObj) {
  const base = defaultProgress();
  if (!rawObj || typeof rawObj !== 'object') return base;
  const merged = Object.assign(base, rawObj);
  merged.lastState = Object.assign(defaultProgress().lastState, rawObj.lastState || {});
  merged.lastIdxBySet = Object.assign({}, rawObj.lastIdxBySet || {});
  return merged;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROG_STORAGE_KEY);
    if (raw) return mergeProgress(JSON.parse(raw));
  } catch (e) {}
  return defaultProgress();
}

function setSaveBadge(text, ok) {
  const el = document.getElementById('save-status-badge');
  if (!el) return;
  el.textContent = text;
  el.className = 'pill ' + (ok ? 'pill-ok' : 'pill-warn');
}

function isLocalDiskApiAvailable() {
  return location.hostname === '127.0.0.1' || location.hostname === 'localhost';
}

function syncProgressToDisk(immediate) {
  if (!isLocalDiskApiAvailable()) {
    setSaveBadge('💾 Đã lưu', true);
    return;
  }
  const payload = JSON.stringify(progress);
  if (immediate && navigator.sendBeacon) {
    try {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/tkmdt1/progress', blob);
      return;
    } catch (e) {}
  }
  fetch('/api/tkmdt1/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload
  }).then(r => {
    setSaveBadge('💾 Đã lưu', true);
  }).catch(() => {
    setSaveBadge('💾 Đã lưu', true);
  });
}

function saveProgress() {
  progress.updatedAt = Date.now();
  try { localStorage.setItem(PROG_STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
  if (isLocalDiskApiAvailable()) {
    setSaveBadge('⏳ Đang lưu...', false);
    if (_diskSaveTimer) clearTimeout(_diskSaveTimer);
    _diskSaveTimer = setTimeout(() => syncProgressToDisk(false), 350);
  } else {
    setSaveBadge('💾 Đã lưu', true);
  }
}

async function syncProgressFromDiskOnBoot() {
  if (!isLocalDiskApiAvailable()) return;
  try {
    const res = await fetch('/api/tkmdt1/progress');
    if (!res.ok) return;
    const diskData = await res.json();
    if (diskData && typeof diskData.updatedAt === 'number' && diskData.updatedAt > (progress.updatedAt || 0)) {
      progress = mergeProgress(diskData);
      try { localStorage.setItem(PROG_STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
      applySavedStateToUI();
      setSaveBadge('💾 Đã đồng bộ', true);
    } else if ((progress.updatedAt || 0) > (diskData?.updatedAt || 0)) {
      syncProgressToDisk(false);
    }
  } catch (e) {}
}

function saveUiLocation() {
  progress.lastState = {
    activeTab: appState.activeTab,
    theorySubtab: appState.theorySubtab,
    activeTheoryCh: appState.activeTheoryCh,
    activeEssayId: appState.activeEssayId
  };
  saveProgress();
}

// ==================== KATEX HELPER ====================
window.renderMathInEl = function(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  } catch (e) {}
};

function applySavedStateToUI() {
  const ls = progress.lastState || {};
  appState.activeTheoryCh = ls.activeTheoryCh || 1;
  appState.theorySubtab = ls.theorySubtab || 'notes';
  if (ls.activeEssayId && (window.ESSAY_PROBLEMS || []).some(e => e.id === ls.activeEssayId)) {
    appState.activeEssayId = ls.activeEssayId;
  } else if ((window.ESSAY_PROBLEMS || []).length) {
    appState.activeEssayId = window.ESSAY_PROBLEMS[0].id;
  }

  // Restore active MCQ session if present, else load De120 at its saved index
  const sess = progress.activeSession;
  if (sess && Array.isArray(sess.qIds) && sess.qIds.length) {
    const qs = sess.qIds.map(id => MCQ_BY_ID[id]).filter(Boolean);
    if (qs.length) {
      startMcqSession(qs, sess.mode || 'practice', sess.title || 'Tiếp tục làm bài', sess.timerSec || 0, true, sess.setKey || 'session');
      appState.mcq.answers = Object.assign({}, appState.mcq.answers, sess.answers || {});
      appState.mcq.idx = Math.min(sess.idx || 0, qs.length - 1);
      renderMcqQuestion();
    } else {
      startMcqSession(window.MCQ_DE120 || ALL_MCQS, 'practice', 'Đề Thi Tổng Hợp 120 Câu (402058)', 0, true, 'src_de120');
    }
  } else {
    startMcqSession(window.MCQ_DE120 || ALL_MCQS, 'practice', 'Đề Thi Tổng Hợp 120 Câu (402058)', 0, true, 'src_de120');
  }

  renderDashboard();
  renderTheorySidebar();
  renderTheoryChapter(appState.activeTheoryCh);
  switchTheorySubtab(appState.theorySubtab, true);
  renderFormulaSheet();
  renderEssayList();
  renderEssayDetail();

  // Auto-resume exact last tab so user continues immediately where they left off!
  const targetTab = ['dashboard', 'theory', 'mcq', 'essay'].includes(ls.activeTab) ? ls.activeTab : 'dashboard';
  switchTab(targetTab, true);
}

// ==================== INITIALIZATION ====================
function initApp() {
  ALL_MCQS = [
    ...(window.MCQ_DE120 || []),
    ...(window.MCQ_BANK || [])
  ];
  MCQ_BY_ID = {};
  ALL_MCQS.forEach(q => { MCQ_BY_ID[q.id] = q; });

  // Theme restore
  try {
    if (localStorage.getItem(THEME_STORAGE_KEY) === 'dark') {
      document.body.classList.add('dark');
      document.getElementById('btn-theme').textContent = '☀️';
    }
  } catch (e) {}

  applySavedStateToUI();
  syncProgressFromDiskOnBoot();

  document.addEventListener('keydown', onGlobalKeyDown);
  window.addEventListener('beforeunload', () => {
    if (appState.activeTab === 'mcq' && !appState.mcq.sessionCleared) {
      saveActiveMcqSession();
    }
    syncProgressToDisk(true);
  });

  // Wait for deferred KaTeX auto-render script then re-render math
  window.addEventListener('load', () => {
    window.renderMathInEl(document.body);
  });
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  try { localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
  document.getElementById('btn-theme').textContent = isDark ? '☀️' : '🌙';
}

function switchTab(tabName, silent) {
  appState.activeTab = tabName;
  document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('tab-' + tabName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  if (tabName === 'dashboard') renderDashboard();
  if (tabName === 'theory') {
    window.renderMathInEl(document.getElementById('tab-theory'));
  }
  if (tabName === 'mcq') {
    window.renderMathInEl(document.getElementById('tab-mcq'));
  }
  if (tabName === 'essay') {
    renderEssayDetail();
  }
  if (!silent) saveUiLocation();
  if (typeof refreshAiContextFromApp === 'function') refreshAiContextFromApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== LIGHTBOX ====================
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-modal').classList.remove('hidden');
}
function closeLightbox() {
  document.getElementById('lightbox-modal').classList.add('hidden');
}

// ==================== TAB 1: DASHBOARD ====================
function renderDashboard() {
  const totalMcq = ALL_MCQS.length;
  const correctCnt = Object.keys(progress.mcqCorrect).length;
  const wrongCnt = Object.keys(progress.mcqWrong).length;
  const bmCnt = Object.keys(progress.mcqBookmarks).length;
  const totalEssays = (window.ESSAY_PROBLEMS || []).length;
  const doneEssays = Object.values(progress.essayStatus).filter(s => s === 'done').length;

  document.getElementById('stat-mcq-total').textContent = totalMcq;
  document.getElementById('stat-mcq-correct').textContent = correctCnt;
  document.getElementById('stat-mcq-wrong').textContent = wrongCnt;
  document.getElementById('stat-essay-done').textContent = `${doneEssays} / ${totalEssays}`;
  document.getElementById('stat-bookmarks').textContent = bmCnt;

  const btnWrong = document.getElementById('btn-review-wrong');
  const btnBm = document.getElementById('btn-review-bookmarks');
  if (btnWrong) btnWrong.textContent = `Ôn câu sai (${wrongCnt})`;
  if (btnBm) btnBm.textContent = `Câu đánh dấu (${bmCnt})`;

  // Resume session banner
  const banner = document.getElementById('resume-banner');
  const sess = progress.activeSession;
  if (sess && Array.isArray(sess.qIds) && sess.qIds.length) {
    const ansCnt = Object.keys(sess.answers || {}).length;
    document.getElementById('resume-title').textContent = sess.title;
    document.getElementById('resume-desc').textContent =
      `Đang dừng ở câu ${(sess.idx || 0) + 1}/${sess.qIds.length} • Đã trả lời ${ansCnt} câu` +
      (sess.mode === 'exam' ? ` • Còn ${Math.floor(sess.timerSec / 60)}p ${sess.timerSec % 60}s` : '');
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  // 6 Chapters grid
  const grid = document.getElementById('dashboard-chapter-grid');
  grid.innerHTML = '';
  (window.COURSE_CHAPTERS || []).forEach(ch => {
    const chMcqs = ALL_MCQS.filter(q => q.ch === ch.id);
    const chCorrect = chMcqs.filter(q => progress.mcqCorrect[q.id]).length;
    const chEssays = (window.ESSAY_PROBLEMS || []).filter(e => e.ch === ch.id);
    const chEssayDone = chEssays.filter(e => progress.essayStatus[e.id] === 'done').length;
    const pct = chMcqs.length ? Math.round((chCorrect / chMcqs.length) * 100) : 0;

    const card = document.createElement('div');
    card.className = 'chapter-card';
    card.style.setProperty('--ch-color', ch.color);
    card.innerHTML = `
      <div>
        <div class="ch-top-row">
          <span class="ch-code">${ch.code} • ${ch.en}</span>
          <span class="ch-weight">Trọng số ~${ch.weight}</span>
        </div>
        <h4>${ch.name}</h4>
        <p>${ch.desc}</p>
      </div>
      <div>
        <div class="muted-sm">Trắc nghiệm: <strong>${chCorrect}/${chMcqs.length}</strong> (${pct}%) • Tự luận: <strong>${chEssayDone}/${chEssays.length}</strong></div>
        <div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn btn-outline btn-xs" onclick="openTheoryForChapter(${ch.id})">📖 Lý thuyết</button>
          <button class="btn btn-primary btn-xs" onclick="startMcqByChapter(${ch.id})">✅ TN (${chMcqs.length})</button>
          <button class="btn btn-outline btn-xs" onclick="openEssayForChapter(${ch.id})">✍️ Tự luận (${chEssays.length})</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==================== TAB 2: THEORY & FORMULAS ====================
function openTheoryForChapter(chId) {
  appState.activeTheoryCh = chId;
  switchTab('theory');
  switchTheorySubtab('notes');
  renderTheorySidebar();
  renderTheoryChapter(chId);
}

function switchTheorySubtab(sub, silent) {
  appState.theorySubtab = sub;
  document.getElementById('subtab-theory-notes').classList.toggle('active', sub === 'notes');
  document.getElementById('subtab-theory-formulas').classList.toggle('active', sub === 'formulas');
  document.getElementById('theory-notes-pane').classList.toggle('hidden', sub !== 'notes');
  document.getElementById('theory-formulas-pane').classList.toggle('hidden', sub !== 'formulas');
  document.getElementById('formula-search-wrap').style.display = sub === 'formulas' ? 'flex' : 'none';
  if (!silent) saveUiLocation();
  window.renderMathInEl(document.getElementById('tab-theory'));
}

function renderTheorySidebar() {
  const el = document.getElementById('theory-chapter-list');
  el.innerHTML = '';
  (window.COURSE_CHAPTERS || []).forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'theory-ch-btn' + (appState.activeTheoryCh === ch.id ? ' active' : '');
    btn.innerHTML = `<strong>${ch.name}</strong><small>${ch.en}</small>`;
    btn.onclick = () => {
      appState.activeTheoryCh = ch.id;
      renderTheorySidebar();
      renderTheoryChapter(ch.id);
      saveUiLocation();
      if (typeof refreshAiContextFromApp === 'function') refreshAiContextFromApp();
    };
    el.appendChild(btn);
  });
}

function renderTheoryChapter(chId) {
  const chMeta = (window.COURSE_CHAPTERS || []).find(c => c.id === chId);
  const data = (window.THEORY_DATA || {})[chId];
  const el = document.getElementById('theory-content-body');
  if (!chMeta || !data) return;

  let html = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap">
      <div>
        <span class="pill pill-primary">${chMeta.code} • ${chMeta.en}</span>
        <h2 style="margin-top:6px; font-size:21px">${chMeta.name}</h2>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary btn-sm" onclick="startMcqByChapter(${chId})">✅ Luyện TN Chương ${chId}</button>
        <button class="btn btn-outline btn-sm" onclick="openEssayForChapter(${chId})">✍️ Tự luận Chương ${chId}</button>
        <button class="btn btn-ai btn-sm" onclick="askAiAboutTheory(${chId})">🤖 Hỏi AI chương này</button>
      </div>
    </div>
    <div class="theory-overview">${data.overview}</div>
  `;

  (data.sections || []).forEach(sec => {
    html += `<section class="theory-section"><h4>${sec.title}</h4>`;
    if (sec.points && sec.points.length) {
      html += '<ul>' + sec.points.map(p => `<li>${p}</li>`).join('') + '</ul>';
    }
    if (sec.table) {
      html += '<div class="theory-table-wrap"><table class="theory-table"><thead><tr>' +
        sec.table.headers.map(h => `<th>${h}</th>`).join('') +
        '</tr></thead><tbody>' +
        sec.table.rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>';
    }
    html += '</section>';
  });

  if (data.traps && data.traps.length) {
    html += `<div class="traps-box"><h4>⚠️ Bẫy thi cuối kỳ hay gặp ở Chương ${chId}</h4><ul>` +
      data.traps.map(t => `<li>${t}</li>`).join('') + '</ul></div>';
  }

  el.innerHTML = html;
  window.renderMathInEl(el);
}

function renderFormulaSheet() {
  const q = (document.getElementById('formula-search-input')?.value || '').trim().toLowerCase();
  const chF = document.getElementById('formula-ch-filter')?.value || 'all';
  const grid = document.getElementById('formula-grid');
  if (!grid) return;

  const list = (window.FORMULA_CHEATSHEET || []).filter(f => {
    if (chF !== 'all' && String(f.ch) !== chF) return false;
    if (!q) return true;
    const hay = (f.name + ' ' + f.note + ' ' + f.tags + ' ' + f.tex).toLowerCase();
    return hay.includes(q);
  });

  if (!list.length) {
    grid.innerHTML = '<div class="hero-card"><p class="muted-sm">Không tìm thấy công thức phù hợp với từ khóa của bạn.</p></div>';
    return;
  }

  grid.innerHTML = list.map((f, i) => `
    <div class="formula-card">
      <div>
        <div class="formula-card-head">
          <h4>${f.name}</h4>
          <span class="pill pill-primary">Ch.${f.ch}</span>
        </div>
        <div class="formula-math">$$${f.tex}$$</div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px">
        <span class="formula-note">${f.note}</span>
        <button class="btn btn-ghost btn-xs" onclick="askAiAboutFormula(${i})" title="Nhờ AI giải thích công thức này & cho ví dụ">🤖 Ví dụ</button>
      </div>
    </div>
  `).join('');
  window.renderMathInEl(grid);
}

function askAiAboutTheory(chId) {
  const ch = (window.COURSE_CHAPTERS || []).find(c => c.id === chId);
  openAiDrawerWithPrompt(
    `Hãy tóm tắt ngắn gọn các ý cốt lõi nhất và các dạng bài chắc chắn ra thi cuối kỳ trong ${ch ? ch.name : 'chương này'} nhé!`,
    { key: `theory_ch${chId}`, label: `Lý thuyết Chương ${chId}`, systemNote: `Sinh viên đang ôn lý thuyết ${ch ? ch.name + ' (' + ch.desc + ')' : ''}.` }
  );
}

function askAiAboutFormula(idx) {
  const f = (window.FORMULA_CHEATSHEET || [])[idx];
  if (!f) return;
  openAiDrawerWithPrompt(
    `Giải thích ý nghĩa từng đại lượng trong công thức "${f.name}" ($${f.tex}$) và cho mình 1 ví dụ áp dụng nhanh giống đề thi TDTU 402058!`,
    { key: 'formula_help', label: `Công thức: ${f.name}`, systemNote: `Công thức đang xem: ${f.name}: $${f.tex}$ (${f.note}).` }
  );
}

// ==================== TAB 3: MCQ PRACTICE & EXAM ====================
function showMcqLauncher() {
  stopMcqTimer();
  document.getElementById('mcq-launcher').classList.remove('hidden');
  document.getElementById('mcq-workspace').classList.add('hidden');
  document.getElementById('mcq-result').classList.add('hidden');

  const picker = document.getElementById('mcq-chapter-picker');
  picker.innerHTML = (window.COURSE_CHAPTERS || []).map(ch => {
    const cnt = ALL_MCQS.filter(q => q.ch === ch.id).length;
    const okCnt = ALL_MCQS.filter(q => q.ch === ch.id && progress.mcqCorrect[q.id]).length;
    return `
      <button class="ch-pick-btn" onclick="startMcqByChapter(${ch.id})">
        <strong>${ch.name}</strong>
        <small>${cnt} câu • Đã đúng ${okCnt}/${cnt}</small>
      </button>
    `;
  }).join('');
}

function startMcqByChapter(chId) {
  const ch = (window.COURSE_CHAPTERS || []).find(c => c.id === chId);
  const list = ALL_MCQS.filter(q => q.ch === chId);
  startMcqSession(list, 'practice', `Trắc nghiệm ${ch ? ch.name : 'Chương ' + chId}`, 0, false, 'ch_' + chId);
}

function startMcqBySource(src, title) {
  const list = src === 'all' ? ALL_MCQS.slice() : ALL_MCQS.filter(q => q.src === src);
  startMcqSession(list, 'practice', title, 0, false, 'src_' + src);
}

function startMcqDiagramOnly() {
  const list = ALL_MCQS.filter(q => !!q.img);
  startMcqSession(list, 'practice', `Luyện ${list.length} Câu Có Sơ Đồ Mạch Điện`, 0, false, 'src_diagrams');
}

function startMcqSpecial(type) {
  const list = type === 'wrong'
    ? ALL_MCQS.filter(q => progress.mcqWrong[q.id])
    : ALL_MCQS.filter(q => progress.mcqBookmarks[q.id]);
  if (!list.length) {
    alert(type === 'wrong' ? 'Tuyệt vời! Bạn chưa có câu làm sai nào.' : 'Bạn chưa đánh dấu câu hỏi nào.');
    return;
  }
  startMcqSession(list, 'practice', type === 'wrong' ? `Ôn lại ${list.length} câu làm sai` : `Ôn ${list.length} câu đánh dấu`, 0, false, 'special_' + type);
}

function startMcqExam(count, minutes) {
  const pool = ALL_MCQS.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, Math.min(count, pool.length));
  startMcqSession(picked, 'exam', `Thi thử Cuối kỳ (${picked.length} câu — ${minutes} phút)`, minutes * 60, false, 'exam_' + Date.now());
}

function startMcqSession(questions, mode, title, timerSec, silentInit, setKey) {
  stopMcqTimer();
  const savedIdx = (mode === 'practice' && setKey && progress.lastIdxBySet && typeof progress.lastIdxBySet[setKey] === 'number')
    ? Math.min(progress.lastIdxBySet[setKey], Math.max(0, questions.length - 1))
    : 0;
  appState.mcq = {
    mode,
    setKey: setKey || 'custom',
    title,
    questions: questions.slice(),
    idx: savedIdx,
    answers: {},
    timerSec: timerSec || 0,
    timerId: null
  };
  if (mode === 'practice') {
    questions.forEach(q => {
      if (typeof progress.mcqAnswers[q.id] === 'number') {
        appState.mcq.answers[q.id] = progress.mcqAnswers[q.id];
      }
    });
  }

  document.getElementById('mcq-launcher').classList.add('hidden');
  document.getElementById('mcq-result').classList.add('hidden');
  document.getElementById('mcq-workspace').classList.remove('hidden');

  if (!silentInit) {
    switchTab('mcq');
    saveActiveMcqSession();
  }

  if (mode === 'exam' && timerSec > 0) {
    startMcqTimer();
  }
  renderMcqQuestion();
}

function saveActiveMcqSession() {
  const m = appState.mcq;
  if (!m.questions.length || m.mode === 'review') return;
  if (m.mode === 'practice' && m.setKey) {
    if (!progress.lastIdxBySet) progress.lastIdxBySet = {};
    progress.lastIdxBySet[m.setKey] = m.idx;
  }
  progress.activeSession = {
    mode: m.mode,
    setKey: m.setKey,
    title: m.title,
    qIds: m.questions.map(q => q.id),
    idx: m.idx,
    answers: m.answers,
    timerSec: m.timerSec
  };
  progress.lastState = {
    activeTab: appState.activeTab,
    theorySubtab: appState.theorySubtab,
    activeTheoryCh: appState.activeTheoryCh,
    activeEssayId: appState.activeEssayId
  };
  saveProgress();
}

function resumeMcqSession() {
  const s = progress.activeSession;
  if (!s || !s.qIds) return;
  const qs = s.qIds.map(id => MCQ_BY_ID[id]).filter(Boolean);
  if (!qs.length) { discardMcqSession(); return; }
  startMcqSession(qs, s.mode, s.title, s.timerSec || 0, false);
  appState.mcq.answers = s.answers || {};
  appState.mcq.idx = Math.min(s.idx || 0, qs.length - 1);
  renderMcqQuestion();
}

function discardMcqSession() {
  stopMcqTimer();
  progress.activeSession = null;
  appState.mcq.answers = {};
  appState.mcq.idx = 0;
  appState.mcq.sessionCleared = true;
  saveProgress();
  syncProgressToDisk(false);
  renderDashboard();
}

function startMcqTimer() {
  stopMcqTimer();
  updateTimerDisplay();
  appState.mcq.timerId = setInterval(() => {
    appState.mcq.timerSec--;
    updateTimerDisplay();
    if (appState.mcq.timerSec % 10 === 0) saveActiveMcqSession();
    if (appState.mcq.timerSec <= 0) {
      stopMcqTimer();
      submitMcqExam(true);
    }
  }, 1000);
}

function stopMcqTimer() {
  if (appState.mcq.timerId) {
    clearInterval(appState.mcq.timerId);
    appState.mcq.timerId = null;
  }
}

function updateTimerDisplay() {
  const el = document.getElementById('quiz-timer');
  const sec = Math.max(0, appState.mcq.timerSec);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  el.textContent = `⏱️ ${mm}:${ss}`;
}

function getSourceBadgeName(src) {
  const map = {
    de120: 'Đề 120 câu 402058',
    on_thi_100: 'Ôn thi TS. Hà Duy Hưng',
    tn_ch1: 'TN Chương 1',
    tn_ch2: 'TN Ch.2 Diode'
  };
  return map[src] || src;
}

function renderMcqQuestion() {
  const m = appState.mcq;
  const q = m.questions[m.idx];
  if (!q) return;

  const isExam = m.mode === 'exam';
  const isReview = m.mode === 'review';
  const chosen = m.answers[q.id];
  const answered = typeof chosen === 'number';
  const reveal = isReview || (!isExam && answered);

  document.getElementById('quiz-mode-badge').textContent = isExam ? 'Thi thử bấm giờ' : (isReview ? 'Xem lại bài thi' : 'Luyện tập');
  document.getElementById('quiz-title').textContent = m.title;
  document.getElementById('quiz-counter').textContent = `${m.idx + 1} / ${m.questions.length}`;
  document.getElementById('quiz-timer').classList.toggle('hidden', !isExam);
  document.getElementById('btn-submit-exam').classList.toggle('hidden', !isExam);

  const ansCount = Object.keys(m.answers).length;
  document.getElementById('quiz-progress-fill').style.width = `${Math.round(((m.idx + 1) / m.questions.length) * 100)}%`;
  document.getElementById('palette-answered').textContent = `${ansCount}/${m.questions.length}`;

  document.getElementById('q-id-tag').textContent = q.id;
  document.getElementById('q-ch-tag').textContent = `Chương ${q.ch}`;
  document.getElementById('q-src-tag').textContent = getSourceBadgeName(q.src);

  const bmBtn = document.getElementById('btn-bookmark');
  const isBm = !!progress.mcqBookmarks[q.id];
  bmBtn.textContent = isBm ? '★ Đã đánh dấu' : '☆ Đánh dấu';
  bmBtn.style.color = isBm ? 'var(--warn)' : '';

  const qTextEl = document.getElementById('q-text');
  qTextEl.innerHTML = q.q;

  const diagWrap = document.getElementById('q-diagram-wrap');
  const diagImg = document.getElementById('q-diagram-img');
  if (q.img) {
    diagImg.src = q.img;
    diagWrap.classList.remove('hidden');
  } else {
    diagWrap.classList.add('hidden');
  }

  const letters = ['A', 'B', 'C', 'D'];
  const optsEl = document.getElementById('options-list');
  optsEl.innerHTML = '';
  q.opts.forEach((optHtml, idx) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    if (reveal) {
      if (idx === q.ans) btn.classList.add('correct');
      else if (idx === chosen) btn.classList.add('wrong');
    } else if (idx === chosen) {
      btn.classList.add('selected');
    }
    btn.disabled = isReview;
    btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${optHtml}</span>`;
    btn.onclick = () => selectMcqOption(idx);
    optsEl.appendChild(btn);
  });

  const expBox = document.getElementById('explanation-box');
  if (reveal) {
    document.getElementById('explanation-text').innerHTML =
      `<strong>Đáp án đúng: ${letters[q.ans]}.</strong> ${q.exp || ''}`;
    expBox.classList.remove('hidden');
  } else {
    expBox.classList.add('hidden');
  }

  document.getElementById('btn-prev').disabled = m.idx === 0;
  document.getElementById('btn-next').textContent = m.idx === m.questions.length - 1 ? (isExam ? 'Nộp bài →' : 'Hết bộ đề') : 'Câu tiếp →';

  renderMcqPalette();
  window.renderMathInEl(document.querySelector('.question-card'));
  if (typeof refreshAiContextFromApp === 'function') refreshAiContextFromApp();
}

function selectMcqOption(optIdx) {
  const m = appState.mcq;
  const q = m.questions[m.idx];
  if (!q || m.mode === 'review') return;

  m.answers[q.id] = optIdx;
  if (m.mode === 'practice') {
    progress.mcqAnswers[q.id] = optIdx;
    if (optIdx === q.ans) {
      progress.mcqCorrect[q.id] = true;
      delete progress.mcqWrong[q.id];
    } else {
      progress.mcqWrong[q.id] = true;
      delete progress.mcqCorrect[q.id];
    }
  }
  saveActiveMcqSession();
  renderMcqQuestion();
}

function prevMcq() {
  if (appState.mcq.idx > 0) {
    appState.mcq.idx--;
    saveActiveMcqSession();
    renderMcqQuestion();
  }
}

function nextMcq() {
  const m = appState.mcq;
  if (m.idx < m.questions.length - 1) {
    m.idx++;
    saveActiveMcqSession();
    renderMcqQuestion();
  } else if (m.mode === 'exam') {
    submitMcqExam();
  }
}

function toggleMcqBookmark() {
  const q = appState.mcq.questions[appState.mcq.idx];
  if (!q) return;
  if (progress.mcqBookmarks[q.id]) delete progress.mcqBookmarks[q.id];
  else progress.mcqBookmarks[q.id] = true;
  saveProgress();
  renderMcqQuestion();
}

function renderMcqPalette() {
  const m = appState.mcq;
  const grid = document.getElementById('palette-grid');
  grid.innerHTML = '';
  const isExam = m.mode === 'exam';
  m.questions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'pal-btn';
    btn.textContent = idx + 1;
    if (idx === m.idx) btn.classList.add('current');
    if (progress.mcqBookmarks[q.id]) btn.classList.add('bm');
    const chosen = m.answers[q.id];
    if (typeof chosen === 'number') {
      if (isExam) btn.classList.add('ans');
      else btn.classList.add(chosen === q.ans ? 'ok' : 'bad');
    }
    btn.onclick = () => {
      m.idx = idx;
      saveActiveMcqSession();
      renderMcqQuestion();
    };
    grid.appendChild(btn);
  });
}

function submitMcqExam(autoTimeout) {
  const m = appState.mcq;
  if (!autoTimeout) {
    const unanswered = m.questions.length - Object.keys(m.answers).length;
    if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn. Chắc chắn nộp bài chứ?`)) return;
  }
  stopMcqTimer();

  let score = 0;
  const chStats = {};
  m.questions.forEach(q => {
    if (!chStats[q.ch]) chStats[q.ch] = { total: 0, ok: 0 };
    chStats[q.ch].total++;
    const chosen = m.answers[q.id];
    if (chosen === q.ans) {
      score++;
      chStats[q.ch].ok++;
      progress.mcqCorrect[q.id] = true;
      delete progress.mcqWrong[q.id];
    } else {
      progress.mcqWrong[q.id] = true;
      delete progress.mcqCorrect[q.id];
    }
  });
  progress.activeSession = null;
  saveProgress();

  const pct = Math.round((score / m.questions.length) * 100);
  const scale10 = ((score / m.questions.length) * 10).toFixed(2);
  document.getElementById('res-score').textContent = `${score} / ${m.questions.length} (${scale10} điểm)`;
  document.getElementById('res-title').textContent = pct >= 80 ? '🎉 Xuất sắc! Sẵn sàng đi thi cuối kỳ!' : (pct >= 60 ? '👍 Khá tốt! Ôn thêm các chương còn yếu nhé!' : '💪 Cần ôn tập thêm lý thuyết & câu sai!');
  document.getElementById('res-summary').textContent = `Tỷ lệ đúng: ${pct}% • ${m.title}`;

  const bd = document.getElementById('res-chapter-breakdown');
  bd.innerHTML = Object.keys(chStats).sort((a, b) => a - b).map(ch => {
    const st = chStats[ch];
    const cpct = Math.round((st.ok / st.total) * 100);
    return `
      <div class="res-ch-item">
        <strong>Chương ${ch}</strong>: ${st.ok}/${st.total} (${cpct}%)
        <div class="mini-bar"><div class="mini-fill" style="width:${cpct}%; background:${cpct >= 70 ? 'var(--ok)' : 'var(--bad)'}"></div></div>
      </div>
    `;
  }).join('');

  document.getElementById('mcq-workspace').classList.add('hidden');
  document.getElementById('mcq-result').classList.remove('hidden');
  window._lastExamBreakdown = chStats;
}

function reviewExamAnswers() {
  appState.mcq.mode = 'review';
  appState.mcq.idx = 0;
  document.getElementById('mcq-result').classList.add('hidden');
  document.getElementById('mcq-workspace').classList.remove('hidden');
  renderMcqQuestion();
}

function askAiAboutCurrentMcq() {
  const m = appState.mcq;
  const q = m.questions[m.idx];
  if (!q) return;
  const letters = ['A', 'B', 'C', 'D'];
  const optsTxt = q.opts.map((o, i) => `${letters[i]}. ${stripHtmlBasic(o)}`).join('\n');
  const isExam = m.mode === 'exam';
  let note = `Câu hỏi trắc nghiệm ${q.id} (Chương ${q.ch}):\n${stripHtmlBasic(q.q)}\nCác đáp án:\n${optsTxt}\n`;
  if (isExam) {
    note += 'LƯU Ý QUAN TRỌNG: Sinh viên đang làm bài THI THỬ chưa nộp bài. TUYỆT ĐỐI KHÔNG tiết lộ đáp án đúng (A/B/C/D), chỉ hướng dẫn công thức và phương pháp suy luận!';
  } else {
    note += `Đáp án đúng: ${letters[q.ans]}.\nGiải thích sẵn: ${stripHtmlBasic(q.exp)}`;
  }
  openAiDrawerWithPrompt(
    isExam
      ? 'Mình đang thi thử câu này, gợi ý giúp mình công thức và hướng phân tích mà không tiết lộ đáp án nhé!'
      : 'Hãy giải thích chi tiết từng bước câu hỏi này và chỉ ra mẹo tránh nhầm lẫn với các đáp án còn lại.',
    { key: 'mcq_' + q.id, label: `Trắc nghiệm ${q.id} (Ch.${q.ch})`, systemNote: note },
    q.img || null
  );
}

function askAiAnalyzeWeakChapters() {
  const st = window._lastExamBreakdown || {};
  const summary = Object.keys(st).map(ch => `Ch.${ch}: ${st[ch].ok}/${st[ch].total}`).join(', ');
  openAiDrawerWithPrompt(
    `Mình vừa thi thử đạt kết quả theo chương như sau: ${summary}. Hãy phân tích chương nào mình đang yếu nhất và đề xuất đúng các kiến thức/công thức cần ôn ngay hôm nay!`,
    { key: 'exam_analysis', label: 'Phân tích kết quả thi thử', systemNote: `Kết quả thi thử theo chương: ${summary}` }
  );
}

// ==================== TAB 4: ESSAYS ====================
function openEssayForChapter(chId) {
  switchTab('essay');
  document.getElementById('essay-ch-filter').value = String(chId);
  document.getElementById('essay-level-filter').value = 'all';
  document.getElementById('essay-status-filter').value = 'all';
  const filtered = getFilteredEssays();
  if (filtered.length) appState.activeEssayId = filtered[0].id;
  renderEssayList();
  renderEssayDetail();
}

function getFilteredEssays() {
  const chF = document.getElementById('essay-ch-filter')?.value || 'all';
  const lvF = document.getElementById('essay-level-filter')?.value || 'all';
  const stF = document.getElementById('essay-status-filter')?.value || 'all';
  return (window.ESSAY_PROBLEMS || []).filter(e => {
    if (chF !== 'all' && String(e.ch) !== chF) return false;
    if (lvF !== 'all' && e.level !== lvF) return false;
    const curSt = progress.essayStatus[e.id] || 'todo';
    if (stF !== 'all' && curSt !== stF) return false;
    return true;
  });
}

function renderEssayList() {
  const list = getFilteredEssays();
  const countEl = document.getElementById('essay-filter-count');
  if (countEl) countEl.textContent = `Hiển thị ${list.length} / ${(window.ESSAY_PROBLEMS || []).length} bài`;

  const el = document.getElementById('essay-list');
  if (!list.length) {
    el.innerHTML = '<p class="muted-sm" style="padding:12px">Không có bài tự luận nào khớp bộ lọc.</p>';
    return;
  }
  if (!list.some(e => e.id === appState.activeEssayId)) {
    appState.activeEssayId = list[0].id;
  }

  const stIcon = { todo: '⚪', review: '🟡', done: '🟢' };
  el.innerHTML = '';
  list.forEach(e => {
    const st = progress.essayStatus[e.id] || 'todo';
    const btn = document.createElement('button');
    btn.className = 'essay-item-btn' + (e.id === appState.activeEssayId ? ' active' : '');
    btn.innerHTML = `
      <div class="essay-item-meta">
        <span class="pill pill-primary" style="padding:1px 7px; font-size:10.5px">Ch.${e.ch} • ${e.level}</span>
        <span>${stIcon[st]} ${e.img ? '🔌' : ''}</span>
      </div>
      <strong>${e.title}</strong>
    `;
    btn.onclick = () => {
      appState.activeEssayId = e.id;
      renderEssayList();
      renderEssayDetail();
      saveUiLocation();
      if (typeof refreshAiContextFromApp === 'function') refreshAiContextFromApp();
    };
    el.appendChild(btn);
  });
  window.renderMathInEl(el);
}

function renderEssayDetail() {
  const e = (window.ESSAY_PROBLEMS || []).find(item => item.id === appState.activeEssayId);
  const el = document.getElementById('essay-detail');
  if (!e || !el) return;

  const curSt = progress.essayStatus[e.id] || 'todo';
  const draft = progress.essayDrafts[e.id] || '';
  const levelClass = e.level === 'Nâng cao' ? 'pill-bad' : (e.level === 'Trung bình' ? 'pill-warn' : 'pill-ok');

  el.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap">
      <div>
        <div class="btn-row" style="margin-bottom:6px">
          <span class="pill pill-primary">Chương ${e.ch}</span>
          <span class="pill ${levelClass}">${e.level}</span>
          <span class="pill pill-soft">${e.source}</span>
        </div>
        <h2 style="font-size:19px">${e.title}</h2>
      </div>
      <div class="btn-row">
        <button class="btn btn-xs ${curSt === 'todo' ? 'btn-primary' : 'btn-outline'}" onclick="setEssayStatus('${e.id}', 'todo')">⚪ Chưa làm</button>
        <button class="btn btn-xs ${curSt === 'review' ? 'btn-warning' : 'btn-outline'}" onclick="setEssayStatus('${e.id}', 'review')">🟡 Cần ôn</button>
        <button class="btn btn-xs ${curSt === 'done' ? 'btn-ok' : 'btn-outline'}" onclick="setEssayStatus('${e.id}', 'done')">🟢 Đã nắm vững</button>
      </div>
    </div>

    <div class="essay-prompt-box">${e.prompt}</div>

    ${e.img ? `
      <div class="q-diagram">
        <img src="${e.img}" alt="Sơ đồ mạch ${e.title}" onclick="openLightbox('${e.img}')" title="Bấm để phóng to" />
        <span class="img-zoom-hint">🔍 Bấm vào hình mạch gốc để phóng to đọc rõ trị số</span>
      </div>
    ` : ''}

    <div>
      <label class="form-label" for="essay-draft-box">✏️ Khung nháp / Tự giải bài của bạn (tự động lưu):</label>
      <textarea id="essay-draft-box" class="essay-draft-area" placeholder="Ghi nhanh các bước tính toán của bạn (VD: Vth = ..., IB = ..., IC = ..., Av = ...) rồi nhờ Gia sư AI chấm bài hoặc so với lời giải chi tiết!" oninput="saveEssayDraft('${e.id}', this.value)">${draft.replace(/</g, '&lt;')}</textarea>
    </div>

    <div class="btn-row">
      <button class="btn btn-outline btn-sm" onclick="toggleEl('essay-hints-panel')">💡 Gợi ý hướng giải (${(e.hints || []).length})</button>
      <button class="btn btn-primary btn-sm" onclick="toggleEl('essay-solution-panel')">📝 Xem lời giải chi tiết</button>
      <button class="btn btn-ai btn-sm" onclick="askAiGradeEssay('${e.id}')">🤖 Nhờ Gia sư AI chấm bài / giảng thêm</button>
    </div>

    <div id="essay-hints-panel" class="essay-hint-box hidden">
      <strong>💡 Gợi ý từng bước (chưa lộ đáp số):</strong>
      <ul style="margin-top:6px; padding-left:20px">
        ${(e.hints || []).map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <div id="essay-solution-panel" class="essay-solution-box hidden">
      <h4>✅ Lời giải chi tiết từng bước</h4>
      ${e.solution}
    </div>
  `;
  window.renderMathInEl(el);
}

function toggleEl(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.toggle('hidden');
    window.renderMathInEl(el);
  }
}

function setEssayStatus(id, status) {
  progress.essayStatus[id] = status;
  saveProgress();
  renderEssayList();
  renderEssayDetail();
}

function saveEssayDraft(id, text) {
  progress.essayDrafts[id] = text;
  saveProgress();
}

function askAiGradeEssay(essayId) {
  const e = (window.ESSAY_PROBLEMS || []).find(x => x.id === essayId);
  if (!e) return;
  const draft = (progress.essayDrafts[essayId] || '').trim();
  const sysNote =
    `Bài tập tự luận ${e.id} (Chương ${e.ch} - ${e.title}):\n` +
    `Đề bài: ${stripHtmlBasic(e.prompt)}\n` +
    `Đáp án chuẩn tham khảo:\n${stripHtmlBasic(e.solution)}\n` +
    (draft ? `\nBài làm nháp của sinh viên:\n${draft}` : '\nSinh viên chưa nhập bài làm nháp.');
  const userPrompt = draft
    ? 'Hãy chấm bài làm nháp của mình cho bài tự luận này: chỉ ra bước nào đúng, bước nào sai/thiếu và góp ý cách trình bày ăn trọn điểm thi cuối kỳ!'
    : 'Hãy giảng giải từng bước thật dễ hiểu bài tự luận này và chỉ ra các công thức cốt lõi cần nhớ.';
  openAiDrawerWithPrompt(
    userPrompt,
    { key: 'essay_' + e.id, label: `Tự luận ${e.id} (Ch.${e.ch})`, systemNote: sysNote },
    e.img || null
  );
}

// ==================== CONTEXT BRIDGE FOR AI TUTOR ====================
window.getCurrentAppContext = function() {
  if (appState.activeTab === 'mcq') {
    const q = appState.mcq.questions[appState.mcq.idx];
    if (q) {
      const letters = ['A', 'B', 'C', 'D'];
      const isExam = appState.mcq.mode === 'exam';
      let note = `Đang xem câu Trắc nghiệm ${q.id} (Ch.${q.ch}): ${stripHtmlBasic(q.q)}\n` +
        q.opts.map((o, i) => `${letters[i]}. ${stripHtmlBasic(o)}`).join('\n');
      if (isExam) note += '\nLƯU Ý: Đang thi thử chưa nộp bài, KHÔNG tiết lộ đáp án đúng!';
      else note += `\nĐáp án đúng: ${letters[q.ans]}. ${stripHtmlBasic(q.exp)}`;
      return { key: 'mcq_' + q.id, label: `Trắc nghiệm ${q.id} (Ch.${q.ch})`, systemNote: note };
    }
  }
  if (appState.activeTab === 'essay') {
    const e = (window.ESSAY_PROBLEMS || []).find(x => x.id === appState.activeEssayId);
    if (e) {
      const draft = (progress.essayDrafts[e.id] || '').trim();
      return {
        key: 'essay_' + e.id,
        label: `Tự luận ${e.id} (Ch.${e.ch})`,
        systemNote: `Bài tự luận ${e.id}: ${e.title}\nĐề: ${stripHtmlBasic(e.prompt)}\nĐáp án chuẩn: ${stripHtmlBasic(e.solution)}` + (draft ? `\nNháp của SV: ${draft}` : '')
      };
    }
  }
  if (appState.activeTab === 'theory') {
    const ch = (window.COURSE_CHAPTERS || []).find(c => c.id === appState.activeTheoryCh);
    return {
      key: 'theory_ch' + appState.activeTheoryCh,
      label: `Lý thuyết Chương ${appState.activeTheoryCh}`,
      systemNote: `Sinh viên đang xem lý thuyết ${ch ? ch.name + ': ' + ch.desc : ''}.`
    };
  }
  return { key: 'global', label: 'Hỏi tự do toàn môn 402058', systemNote: '' };
};

// ==================== KEYBOARD SHORTCUTS & BACKUP ====================
function onGlobalKeyDown(ev) {
  if (ev.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
  if (ev.key === 'Escape') {
    closeLightbox();
    closeAiModal();
    return;
  }
  if (appState.activeTab !== 'mcq') return;
  if (document.getElementById('mcq-workspace').classList.contains('hidden')) return;

  const k = ev.key.toLowerCase();
  if (k === 'a' || k === '1') selectMcqOption(0);
  else if (k === 'b' || k === '2') selectMcqOption(1);
  else if (k === 'c' || k === '3') selectMcqOption(2);
  else if (k === 'd' || k === '4') selectMcqOption(3);
  else if (ev.key === 'ArrowRight') nextMcq();
  else if (ev.key === 'ArrowLeft') prevMcq();
  else if (k === 'f') toggleMcqBookmark();
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'tien-do-on-thi-tkmdt1-402058.json';
  a.click();
}

function importProgress(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      progress = Object.assign(defaultProgress(), parsed);
      saveProgress();
      renderDashboard();
      renderEssayList();
      renderEssayDetail();
      alert('Đã nạp lại toàn bộ tiến độ ôn thi thành công!');
    } catch (e) {
      alert('File tiến độ không hợp lệ.');
    }
  };
  reader.readAsText(file);
  ev.target.value = '';
}

function resetProgress() {
  if (!confirm('Xóa toàn bộ tiến độ trắc nghiệm, câu đánh dấu và bài nháp tự luận?')) return;
  stopMcqTimer();
  progress = defaultProgress();
  appState.mcq.answers = {};
  appState.mcq.idx = 0;
  appState.mcq.sessionCleared = true;
  saveProgress();
  syncProgressToDisk(false);
  renderDashboard();
  renderEssayList();
  renderEssayDetail();
}

window.addEventListener('DOMContentLoaded', initApp);
