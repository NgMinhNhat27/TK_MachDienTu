// Gia sư AI (Google Gemini) tích hợp toàn trang — Ôn thi Thiết Kế Mạch Điện Tử 1 (402058 - TDTU)
// Hỗ trợ: Hỏi đáp mọi lúc, nhận ngữ cảnh câu Trắc nghiệm / Tự luận / Lý thuyết, gửi ảnh sơ đồ mạch (Ctrl+V / Upload),
// chấm bài nháp tự luận, render công thức KaTeX và Tra cứu Offline khi chưa có API Key.

const AI_STORAGE_KEY = 'tkmdt1_ai_config_v1';
const AI_HISTORY_KEY = 'tkmdt1_ai_history_v1';
const LEGACY_KTS_AI_KEY = 'kts_ai_config_v1';

const aiState = {
  open: false,
  contextKey: 'global',
  contextLabel: 'Hỏi tự do toàn môn 402058',
  contextSystemNote: '',
  historyByKey: loadAiHistory(), // contextKey -> [{ role: 'user'|'model', text, imgDataUrl? }]
  attachedImg: null // { mimeType, base64, dataUrl, name }
};

function loadAiHistory() {
  try {
    const raw = localStorage.getItem(AI_HISTORY_KEY);
    if (raw) return JSON.parse(raw) || {};
  } catch (e) {}
  return {};
}

function saveAiHistory() {
  try {
    // Strip heavy base64 image payloads before persisting to keep localStorage fast & small
    const compact = {};
    Object.keys(aiState.historyByKey).forEach(k => {
      const arr = aiState.historyByKey[k];
      if (Array.isArray(arr) && arr.length) {
        compact[k] = arr.slice(-20).map(m => ({ role: m.role, text: m.text }));
      }
    });
    localStorage.setItem(AI_HISTORY_KEY, JSON.stringify(compact));
  } catch (e) {}
}

const DEFAULT_AI_MODEL = 'gemini-3.8-flash';
const ALLOWED_AI_MODELS = ['gemini-3.8-flash', 'gemini-3-pro-preview', 'gemini-3-flash-preview'];

function getAiConfig() {
  try {
    const raw = localStorage.getItem(AI_STORAGE_KEY) || localStorage.getItem(LEGACY_KTS_AI_KEY);
    if (raw) {
      const cfg = JSON.parse(raw);
      // Tự động nâng cấp các model cũ (gemini-2.5-pro / 2.5-flash / 2.0-flash) đã ngừng hỗ trợ cho tài khoản mới
      let model = cfg.model || DEFAULT_AI_MODEL;
      if (!ALLOWED_AI_MODELS.includes(model)) {
        model = DEFAULT_AI_MODEL;
        saveAiConfig({ apiKey: cfg.apiKey || '', model });
      }
      return { apiKey: cfg.apiKey || '', model };
    }
  } catch (e) {}
  return { apiKey: '', model: DEFAULT_AI_MODEL };
}

function saveAiConfig(cfg) {
  try { localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(cfg)); } catch (e) {}
}

function updateAiStatusButton() {
  const cfg = getAiConfig();
  const btn = document.getElementById('btn-ai-settings');
  if (btn) {
    btn.textContent = cfg.apiKey ? '⚙️ Key AI ✓' : '⚙️ Key AI';
    btn.style.borderColor = cfg.apiKey ? 'var(--ok)' : '';
    btn.style.color = cfg.apiKey ? 'var(--ok)' : '';
  }
}

function openAiModal() {
  const cfg = getAiConfig();
  document.getElementById('ai-api-key').value = cfg.apiKey;
  document.getElementById('ai-model-select').value = cfg.model;
  document.getElementById('ai-modal').classList.remove('hidden');
}

function closeAiModal() {
  document.getElementById('ai-modal').classList.add('hidden');
}

function saveAiSettings() {
  const apiKey = document.getElementById('ai-api-key').value.trim();
  const model = document.getElementById('ai-model-select').value;
  saveAiConfig({ apiKey, model });
  updateAiStatusButton();
  closeAiModal();
}

function clearAiKey() {
  saveAiConfig({ apiKey: '', model: DEFAULT_AI_MODEL });
  document.getElementById('ai-api-key').value = '';
  updateAiStatusButton();
  closeAiModal();
}

function toggleAiDrawer(forceOpen) {
  const drawer = document.getElementById('ai-drawer');
  const fab = document.getElementById('ai-fab');
  aiState.open = typeof forceOpen === 'boolean' ? forceOpen : !aiState.open;
  drawer.classList.toggle('hidden', !aiState.open);
  fab.classList.toggle('hidden', aiState.open);
  if (aiState.open) {
    refreshAiContextFromApp();
    renderAiLog();
    const inp = document.getElementById('ai-user-input');
    if (inp) setTimeout(() => inp.focus(), 60);
  }
}

function setAiContext(key, label, systemNote) {
  aiState.contextKey = key || 'global';
  aiState.contextLabel = label || 'Hỏi tự do toàn môn 402058';
  aiState.contextSystemNote = systemNote || '';
  const pill = document.getElementById('ai-context-pill');
  if (pill) pill.textContent = 'Ngữ cảnh: ' + aiState.contextLabel;
}

function refreshAiContextFromApp() {
  if (typeof window.getCurrentAppContext === 'function') {
    const ctx = window.getCurrentAppContext();
    setAiContext(ctx.key, ctx.label, ctx.systemNote);
  }
}

function stripHtmlBasic(html) {
  if (!html) return '';
  return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatAiMarkdown(text) {
  // Preserve LaTeX blocks while escaping HTML
  const mathSlots = [];
  let safe = String(text || '');
  safe = safe.replace(/\$\$[\s\S]+?\$\$/g, m => {
    mathSlots.push(m);
    return `@@MATH_${mathSlots.length - 1}@@`;
  });
  safe = safe.replace(/\$[^\n$]+?\$/g, m => {
    mathSlots.push(m);
    return `@@MATH_${mathSlots.length - 1}@@`;
  });

  safe = safe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  safe = safe.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');
  safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/\*(.+?)\*/g, '<em>$1</em>');
  safe = safe.replace(/(^|[^a-zA-Z0-9_])_([^_\n]+?)_(?![a-zA-Z0-9_])/g, '$1<em>$2</em>');
  safe = safe.replace(/^\s*[-•]\s+(.+)$/gm, '• $1');
  safe = safe.replace(/\n/g, '<br>');

  mathSlots.forEach((m, idx) => {
    safe = safe.replace(`@@MATH_${idx}@@`, m);
  });
  return safe;
}

function renderAiLog() {
  const log = document.getElementById('ai-chat-log');
  if (!log) return;
  const msgs = aiState.historyByKey[aiState.contextKey] || [];
  if (!msgs.length) {
    const cfg = getAiConfig();
    const keyHint = cfg.apiKey
      ? 'Đã kết nối Gemini AI! Bạn có thể hỏi bất kỳ lý thuyết, công thức, nhờ giải câu đang xem hoặc dán ảnh mạch điện (<code>Ctrl+V</code>).'
      : 'Bạn có thể <strong>tra cứu công thức Offline</strong> ngay tại đây (VD: gõ <code>Zener</code>, <code>CMRR</code>, <code>ACLL</code>), hoặc bấm <strong>⚙️ Key AI</strong> để nối Gemini giải thích chi tiết từng bước &amp; chấm bài tự luận!';
    log.innerHTML = `<div class="ai-msg ai-bot">👋 Chào bạn! Mình là <strong>Gia sư AI môn Thiết kế Mạch Điện Tử 1 (402058 - TDTU)</strong>.<br><br>${keyHint}</div>`;
    return;
  }
  log.innerHTML = '';
  msgs.forEach(m => {
    const div = document.createElement('div');
    div.className = 'ai-msg ' + (m.role === 'user' ? 'ai-user' : 'ai-bot');
    let html = '';
    if (m.imgDataUrl) {
      html += `<img src="${m.imgDataUrl}" class="ai-msg-img" alt="Ảnh đính kèm" />`;
    }
    html += formatAiMarkdown(m.text);
    div.innerHTML = html;
    log.appendChild(div);
  });
  if (typeof window.renderMathInEl === 'function') window.renderMathInEl(log);
  log.scrollTop = log.scrollHeight;
}

function clearCurrentAiChat() {
  aiState.historyByKey[aiState.contextKey] = [];
  saveAiHistory();
  renderAiLog();
}

function handleAiImageFile(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  attachImageFile(file);
  ev.target.value = '';
}

function attachImageFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
    if (!m) return;
    aiState.attachedImg = {
      mimeType: m[1],
      base64: m[2],
      dataUrl,
      name: file.name || 'Ảnh đã dán'
    };
    document.getElementById('ai-img-thumb').src = dataUrl;
    document.getElementById('ai-img-name').textContent = aiState.attachedImg.name;
    document.getElementById('ai-img-preview-bar').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function clearAiAttachedImage() {
  aiState.attachedImg = null;
  document.getElementById('ai-img-preview-bar').classList.add('hidden');
}

// Paste screenshot directly into AI input (Ctrl+V)
window.addEventListener('paste', (ev) => {
  if (!aiState.open) return;
  const items = ev.clipboardData && ev.clipboardData.items;
  if (!items) return;
  for (const it of items) {
    if (it.type && it.type.startsWith('image/')) {
      const file = it.getAsFile();
      if (file) {
        attachImageFile(file);
        ev.preventDefault();
        break;
      }
    }
  }
});

// Smart Offline Fallback searching local formula & theory datasets
function tryOfflineAnswer(query) {
  const q = query.toLowerCase();
  const hits = [];
  (window.FORMULA_CHEATSHEET || []).forEach(f => {
    const hay = (f.name + ' ' + f.note + ' ' + f.tags + ' ' + f.tex).toLowerCase();
    const tokens = q.split(/\s+/).filter(w => w.length >= 2);
    const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
    if (score > 0) hits.push({ score, item: f });
  });
  hits.sort((a, b) => b.score - a.score);
  const top = hits.slice(0, 3);
  if (top.length) {
    let reply = '📘 **Tra cứu nhanh Offline từ Sổ tay Công thức 402058:**\n\n';
    top.forEach(({ item }) => {
      reply += `• **${item.name}** (Ch.${item.ch}):\n$$${item.tex}$$\n_${item.note}_\n\n`;
    });
    reply += '💡 Để AI giải thích chi tiết từng bước, chấm bài tự luận hoặc phân tích hình mạch điện, bạn bấm nút **⚙️ Key AI** ở góc trên để nhập Gemini API Key miễn phí nhé!';
    return reply;
  }
  return '🔑 Hiện chưa cấu hình **Gemini API Key** nên mình chỉ có thể tra cứu các từ khóa công thức có sẵn (VD: `Zener`, `PIV`, `ACLL`, `gm`, `Shockley`, `CMRR`, `Op-Amp`).\n\nBấm nút **⚙️ Key AI** ở thanh trên cùng để nhập API Key miễn phí từ Google AI Studio và mở khóa toàn bộ Gia sư AI nhé!';
}

// Try to capture an <img> element on page as base64 (works over http://; gracefully returns null on file://)
function tryImageUrlToBase64(imgUrl) {
  return new Promise(resolve => {
    if (!imgUrl || location.protocol === 'file:') { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img, 0, 0);
        const dataUrl = c.toDataURL('image/png');
        const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
        resolve(m ? { mimeType: m[1], base64: m[2] } : null);
      } catch (e) { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = imgUrl;
  });
}

async function sendAiPrompt(userText, extraImageUrl) {
  const txt = (userText || '').trim();
  if (!txt && !aiState.attachedImg) return;

  const key = aiState.contextKey;
  if (!aiState.historyByKey[key]) aiState.historyByKey[key] = [];

  const imgPayload = aiState.attachedImg ? { ...aiState.attachedImg } : null;
  clearAiAttachedImage();

  aiState.historyByKey[key].push({
    role: 'user',
    text: txt || 'Hãy phân tích sơ đồ mạch điện trong ảnh này giúp mình.',
    imgDataUrl: imgPayload ? imgPayload.dataUrl : null,
    imgMeta: imgPayload ? { mimeType: imgPayload.mimeType, base64: imgPayload.base64 } : null
  });
  renderAiLog();

  const cfg = getAiConfig();
  if (!cfg.apiKey) {
    const offlineReply = tryOfflineAnswer(txt);
    aiState.historyByKey[key].push({ role: 'model', text: offlineReply });
    saveAiHistory();
    renderAiLog();
    return;
  }

  const sendBtn = document.getElementById('btn-ai-send');
  if (sendBtn) sendBtn.disabled = true;

  const log = document.getElementById('ai-chat-log');
  const loading = document.createElement('div');
  loading.className = 'ai-msg ai-bot';
  loading.textContent = '⏳ Gia sư Gemini đang phân tích mạch & tính toán...';
  log.appendChild(loading);
  log.scrollTop = log.scrollHeight;

  // Optionally attach context circuit diagram on first turn if available over HTTP
  let ctxImgPart = null;
  if (extraImageUrl && !imgPayload && aiState.historyByKey[key].length <= 2) {
    ctxImgPart = await tryImageUrlToBase64(extraImageUrl);
  }

  const systemText =
    'Bạn là Gia sư AI chuyên môn sâu về môn Thiết kế Mạch Điện Tử 1 (Electronic Circuit Design 1 - mã 402058 - ĐH Tôn Đức Thắng, theo giáo trình Sedra/Smith 7e và bài giảng TS. Hà Duy Hưng).\n' +
    'Phong cách trả lời:\n' +
    '- Tiếng Việt rõ ràng, thân thiện, ngắn gọn nhưng chuẩn xác tuyệt đối về toán và mạch điện tử.\n' +
    '- Dùng LaTeX chuẩn với $...$ cho công thức nội dòng và $$...$$ cho công thức tách dòng.\n' +
    '- Chia bước đánh số rõ ràng khi giải mạch DC, AC tín hiệu nhỏ (Hybrid-π, mô hình T), Diode, BJT, MOSFET/JFET, Vi sai, Liên tầng, Op-Amp.\n' +
    '- Nhắc các bẫy hay sai khi đi thi cuối kỳ nếu có.\n' +
    (aiState.contextSystemNote ? '\n--- NGỮ CẢNH HIỆN TẠI ---\n' + aiState.contextSystemNote : '');

  const contents = aiState.historyByKey[key].slice(-12).map((m, idx, arr) => {
    const parts = [];
    if (m.imgMeta) {
      parts.push({ inline_data: { mime_type: m.imgMeta.mimeType, data: m.imgMeta.base64 } });
    } else if (idx === arr.length - 1 && ctxImgPart) {
      parts.push({ inline_data: { mime_type: ctxImgPart.mimeType, data: ctxImgPart.base64 } });
    }
    parts.push({ text: m.text });
    return { role: m.role === 'user' ? 'user' : 'model', parts };
  });

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemText }] },
        contents
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || 'Không nhận được phản hồi từ Gemini.';
    aiState.historyByKey[key].push({ role: 'model', text: reply });
  } catch (err) {
    aiState.historyByKey[key].push({
      role: 'model',
      text: `⚠️ Lỗi gọi Gemini API: **${err.message}**\nHãy kiểm tra lại API Key hoặc đổi model trong mục **⚙️ Key AI**.`
    });
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    saveAiHistory();
    renderAiLog();
  }
}

function handleAiSubmit(ev) {
  ev.preventDefault();
  const inp = document.getElementById('ai-user-input');
  const txt = inp.value.trim();
  if (!txt && !aiState.attachedImg) return;
  inp.value = '';
  sendAiPrompt(txt);
}

function sendQuickAi(promptText) {
  if (!aiState.open) toggleAiDrawer(true);
  sendAiPrompt(promptText);
}

function openAiDrawerWithPrompt(promptText, ctxOverride, extraImgUrl) {
  if (ctxOverride) {
    setAiContext(ctxOverride.key, ctxOverride.label, ctxOverride.systemNote);
  } else {
    refreshAiContextFromApp();
  }
  toggleAiDrawer(true);
  if (promptText) sendAiPrompt(promptText, extraImgUrl);
}

window.addEventListener('DOMContentLoaded', updateAiStatusButton);
