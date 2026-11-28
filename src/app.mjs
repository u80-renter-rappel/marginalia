import { CHAPTERS, PALIMPSEST_LAYERS, PAGE_247_POEM } from './data/anthology.mjs';
import { LEXICON, LEXICON_CATEGORIES, OBLIQUE_BOOKMARKS, filterLexicon } from './data/lexicon.mjs';
import { renderStationeryCanvas, encodeNoteState, decodeNoteState } from './studio/letterpress.mjs';
import { ReadingRoomAudio } from './studio/soundscape.mjs';

const audio = new ReadingRoomAudio();

const state = {
  room: 'anthology',
  chapterId: CHAPTERS[0].id,
  activeLayers: new Set(['1984', '2003', '2026']),
  lexCategory: 'all',
  lexQuery: '',
  selectedLex: null,
  bookmarkCursor: 0
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function switchRoom(roomId) {
  state.room = roomId;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.room === roomId);
  });
  document.querySelectorAll('.room').forEach((sec) => {
    sec.classList.toggle('is-active', sec.id === `room-${roomId}`);
  });
}

function renderChapterToc() {
  const list = document.getElementById('chapterList');
  list.innerHTML = CHAPTERS.map((ch) => `
    <button type="button" class="chapter-btn ${ch.id === state.chapterId ? 'is-active' : ''}" data-chapter="${ch.id}">
      <span class="chapter-numeral">${escapeHtml(ch.numeral)}</span>
      <span class="chapter-name-zh zh-only">${escapeHtml(ch.titleZh)}</span>
      <span class="chapter-name-en en-only">${escapeHtml(ch.titleEn)}</span>
    </button>
  `).join('');

  list.querySelectorAll('.chapter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chapterId = btn.dataset.chapter;
      renderChapterToc();
      renderChapterReader();
      audio.playPenStroke();
    });
  });
}

function renderPalimpsestBlock() {
  const layerButtons = PALIMPSEST_LAYERS.map((layer) => {
    const isOn = state.activeLayers.has(layer.id);
    return `
      <button type="button" class="layer-toggle ${isOn ? 'is-on' : ''}" data-layer="${layer.id}">
        <span class="zh-only">${escapeHtml(layer.eraZh)}</span>
        <span class="en-only">${escapeHtml(layer.eraEn)}</span>
      </button>
    `;
  }).join('');

  const lineAnnotations = new Map();
  PALIMPSEST_LAYERS.forEach((layer) => {
    if (state.activeLayers.has(layer.id)) {
      lineAnnotations.set(layer.highlightLine, layer.inkStyle);
    }
  });

  const poemHtml = PAGE_247_POEM.linesZh.map((zh, idx) => {
    const en = PAGE_247_POEM.linesEn[idx];
    const inkClass = lineAnnotations.has(idx) ? `is-underlined-${lineAnnotations.get(idx)}` : '';
    return `
      <div class="poem-line ${inkClass}">
        <div class="zh-text">${escapeHtml(zh)}</div>
        <div class="en-text">${escapeHtml(en)}</div>
      </div>
    `;
  }).join('');

  const marginNotes = PALIMPSEST_LAYERS
    .filter((l) => state.activeLayers.has(l.id))
    .map((l) => `
      <div class="margin-note ink-${l.inkStyle}">
        <span class="margin-era">
          <span class="zh-only">${escapeHtml(l.eraZh)} · ${escapeHtml(l.artifactZh)}</span>
          <span class="en-only">${escapeHtml(l.eraEn)} · ${escapeHtml(l.artifactEn)}</span>
        </span>
        <div class="zh-text">${escapeHtml(l.marginNoteZh)}</div>
        <div class="en-text">${escapeHtml(l.marginNoteEn)}</div>
      </div>
    `).join('');

  return `
    <div class="palimpsest-stage">
      <div class="palimpsest-controls">${layerButtons}</div>
      <div class="book-sheet">
        <div class="book-running-head">
          <span class="zh-only">${escapeHtml(PAGE_247_POEM.bookTitleZh)}</span>
          <span class="en-only">${escapeHtml(PAGE_247_POEM.bookTitleEn)}</span>
          <span>p. 247</span>
        </div>
        ${poemHtml}
        <div class="margin-annotations">
          ${marginNotes || '<p class="en-text zh-text">点击上方年份标签，显现不同年代读者留下的批注。 / Toggle a year above to reveal reader marginalia.</p>'}
        </div>
      </div>
    </div>
  `;
}

function renderChapterReader() {
  const ch = CHAPTERS.find((c) => c.id === state.chapterId) || CHAPTERS[0];
  const reader = document.getElementById('chapterReader');

  const tagsHtml = ch.tagsZh.map((tZh, i) => `
    <span class="tag-chip">
      <span class="zh-only">${escapeHtml(tZh)}</span>
      <span class="en-only">${escapeHtml(ch.tagsEn[i] || tZh)}</span>
    </span>
  `).join('');

  const triggersHtml = ch.soundTriggers
    ? `<div class="sound-triggers">
        ${ch.soundTriggers.map((t) => `
          <button type="button" class="action-btn" data-sound-trigger="${t.id}">
            <span class="zh-only">${escapeHtml(t.labelZh)}</span>
            <span class="en-only">${escapeHtml(t.labelEn)}</span>
          </button>
        `).join('')}
      </div>`
    : '';

  const proseHtml = ch.paragraphs.map((p) => `
    <div class="prose-block">
      <p class="zh-text">${escapeHtml(p.zh)}</p>
      <p class="en-text">${escapeHtml(p.en)}</p>
    </div>
  `).join('');

  reader.innerHTML = `
    <div class="chapter-meta">${tagsHtml}</div>
    <h2 class="chapter-title zh-only">${escapeHtml(ch.titleZh)}</h2>
    <h3 class="chapter-title-en en-only">${escapeHtml(ch.titleEn)}</h3>
    <p class="chapter-subtitle">
      <span class="zh-only">${escapeHtml(ch.subtitleZh)}</span>
      <span class="en-only">${escapeHtml(ch.subtitleEn)}</span>
    </p>

    <blockquote class="epigraph">
      <p class="zh-text">${escapeHtml(ch.epigraphZh)}</p>
      <p class="en-text">${escapeHtml(ch.epigraphEn)}</p>
    </blockquote>

    ${triggersHtml}
    ${proseHtml}
    ${ch.isInteractivePalimpsest ? renderPalimpsestBlock() : ''}

    <div class="footnote-box">
      <div class="zh-text">${escapeHtml(ch.footnoteZh)}</div>
      <div class="en-text">${escapeHtml(ch.footnoteEn)}</div>
    </div>
  `;

  reader.querySelectorAll('.layer-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.layer;
      if (state.activeLayers.has(id)) {
        state.activeLayers.delete(id);
      } else {
        state.activeLayers.add(id);
      }
      renderChapterReader();
      audio.playPenStroke();
    });
  });

  reader.querySelectorAll('[data-sound-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.soundTrigger;
      if (kind === 'rain') {
        const on = audio.toggleRain();
        syncRainButton(on);
      } else if (kind === 'pen') {
        audio.playPenStroke();
      } else if (kind === 'chime') {
        audio.playSealChime();
      }
    });
  });
}

function renderLexiconCategories() {
  const wrap = document.getElementById('lexiconCategories');
  wrap.innerHTML = LEXICON_CATEGORIES.map((cat) => `
    <button type="button" class="pill-btn ${cat.id === state.lexCategory ? 'is-active' : ''}" data-lex-cat="${cat.id}">
      <span class="zh-only">${escapeHtml(cat.labelZh)}</span>
      <span class="en-only">${escapeHtml(cat.labelEn)}</span>
    </button>
  `).join('');

  wrap.querySelectorAll('[data-lex-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lexCategory = btn.dataset.lexCat;
      renderLexiconCategories();
      renderLexiconGrid();
    });
  });
}

function renderLexiconGrid() {
  const grid = document.getElementById('lexiconGrid');
  const items = filterLexicon(LEXICON, { category: state.lexCategory, query: state.lexQuery });
  if (items.length === 0) {
    grid.innerHTML = '<p class="en-text zh-text">未找到匹配的词条。 / No matching entries found.</p>';
    return;
  }

  grid.innerHTML = items.map((item) => `
    <button type="button" class="lex-card" data-lex-id="${item.id}">
      <div class="lex-card-top">
        <span class="lex-script">${escapeHtml(item.script)}</span>
        <span class="lex-lang">${escapeHtml(item.language)}</span>
      </div>
      <div class="lex-term">${escapeHtml(item.term)} · /${escapeHtml(item.pronunciation)}/</div>
      <p class="lex-desc zh-text">${escapeHtml(item.zhMeaning)}</p>
      <p class="lex-desc en-text">${escapeHtml(item.enMeaning)}</p>
    </button>
  `).join('');

  grid.querySelectorAll('.lex-card').forEach((card) => {
    card.addEventListener('click', () => {
      const entry = LEXICON.find((i) => i.id === card.dataset.lexId);
      if (entry) openLexiconDialog(entry);
    });
  });
}

function openLexiconDialog(entry) {
  state.selectedLex = entry;
  const dlg = document.getElementById('lexiconDialog');
  document.getElementById('dialogScript').textContent = entry.script;
  document.getElementById('dialogTerm').textContent = `${entry.term} (${entry.pronunciation})`;
  document.getElementById('dialogMeta').textContent = `${entry.language} · Literal: "${entry.literal}"`;
  document.getElementById('dialogZh').textContent = entry.zhMeaning;
  document.getElementById('dialogEn').textContent = entry.enMeaning;
  document.getElementById('dialogVignette').innerHTML = `
    <div class="zh-text">${escapeHtml(entry.vignetteZh)}</div>
    <div class="en-text">${escapeHtml(entry.vignetteEn)}</div>
  `;
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  }
}

function getStudioValues() {
  return {
    paper: document.getElementById('paperSelect').value,
    layout: document.getElementById('layoutSelect').value,
    ink: document.getElementById('inkSelect').value,
    title: document.getElementById('noteTitle').value,
    recipient: document.getElementById('noteRecipient').value,
    body: document.getElementById('noteBody').value,
    signature: document.getElementById('noteSignature').value,
    dateLabel: document.getElementById('noteDate').value,
    sealText: document.getElementById('noteSeal').value || '栞'
  };
}

function applyStudioValues(values) {
  if (!values || typeof values !== 'object') return;
  if (values.paper) document.getElementById('paperSelect').value = values.paper;
  if (values.layout) document.getElementById('layoutSelect').value = values.layout;
  if (values.ink) document.getElementById('inkSelect').value = values.ink;
  if (typeof values.title === 'string') document.getElementById('noteTitle').value = values.title;
  if (typeof values.recipient === 'string') document.getElementById('noteRecipient').value = values.recipient;
  if (typeof values.body === 'string') document.getElementById('noteBody').value = values.body;
  if (typeof values.signature === 'string') document.getElementById('noteSignature').value = values.signature;
  if (typeof values.dateLabel === 'string') document.getElementById('noteDate').value = values.dateLabel;
  if (typeof values.sealText === 'string') document.getElementById('noteSeal').value = values.sealText;
}

function redrawStudio() {
  const canvas = document.getElementById('stationeryCanvas');
  renderStationeryCanvas(canvas, getStudioValues());
}

function setStudioStatus(msg) {
  document.getElementById('studioStatus').textContent = msg;
}

function syncRainButton(isOn) {
  const btn = document.getElementById('rainToggle');
  btn.setAttribute('aria-pressed', String(isOn));
  document.getElementById('rainLabel').textContent = isOn ? '夜雨正落' : '夜雨静听';
}

function initControls() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchRoom(btn.dataset.room));
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.body.dataset.lang = btn.dataset.langBtn;
      document.querySelectorAll('[data-lang-btn]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.body.dataset.theme === 'night' ? 'paper' : 'night';
    document.body.dataset.theme = next;
    document.getElementById('themeLabel').textContent = next === 'night' ? '素纸晨读' : '灯下夜读';
  });

  document.getElementById('rainToggle').addEventListener('click', () => {
    const on = audio.toggleRain();
    syncRainButton(on);
  });

  document.getElementById('lexiconSearch').addEventListener('input', (e) => {
    state.lexQuery = e.target.value;
    renderLexiconGrid();
  });

  document.getElementById('sendToStudioBtn').addEventListener('click', () => {
    const entry = state.selectedLex;
    if (!entry) return;
    applyStudioValues({
      title: entry.script,
      body: `${entry.zhMeaning}\n${entry.vignetteZh}`,
      sealText: entry.script.slice(0, 2)
    });
    redrawStudio();
    document.getElementById('lexiconDialog').close();
    switchRoom('studio');
    setStudioStatus(`已抄录「${entry.script}」到素笺工坊 · Copied to studio.`);
  });

  ['paperSelect', 'layoutSelect', 'inkSelect', 'noteTitle', 'noteRecipient', 'noteBody', 'noteSignature', 'noteDate', 'noteSeal']
    .forEach((id) => {
      document.getElementById(id).addEventListener('input', redrawStudio);
      document.getElementById(id).addEventListener('change', redrawStudio);
    });

  document.getElementById('drawBookmarkBtn').addEventListener('click', () => {
    const item = OBLIQUE_BOOKMARKS[state.bookmarkCursor % OBLIQUE_BOOKMARKS.length];
    state.bookmarkCursor += 1;
    const lang = document.body.dataset.lang;
    applyStudioValues({
      body: lang === 'en' ? item.en : item.zh,
      sealText: item.seal
    });
    redrawStudio();
    audio.playPenStroke();
    setStudioStatus('已拾一枚书签 · Drew a reading prompt.');
  });

  document.getElementById('stampSealBtn').addEventListener('click', () => {
    redrawStudio();
    audio.playSealChime();
    const seal = document.getElementById('noteSeal').value || '栞';
    setStudioStatus(`已钤朱文印「${seal}」· Vermilion seal stamped.`);
  });

  document.getElementById('copyPermalinkBtn').addEventListener('click', async () => {
    const hash = encodeNoteState(getStudioValues());
    window.location.hash = hash;
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setStudioStatus('永久信笺链接已复制到剪贴板 · Permalink copied.');
    } catch {
      setStudioStatus(`链接已更新至地址栏：${hash.slice(0, 28)}…`);
    }
  });

  document.getElementById('downloadPngBtn').addEventListener('click', () => {
    const canvas = document.getElementById('stationeryCanvas');
    const link = document.createElement('a');
    link.download = `marginalia-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setStudioStatus('素笺明信片已导出为 PNG · Exported PNG postcard.');
  });

  document.getElementById('colophonRainBtn').addEventListener('click', () => {
    const on = audio.toggleRain();
    syncRainButton(on);
  });
  document.getElementById('colophonPenBtn').addEventListener('click', () => audio.playPenStroke());
  document.getElementById('colophonChimeBtn').addEventListener('click', () => audio.playSealChime());
  document.getElementById('volumeRange').addEventListener('input', (e) => audio.setVolume(e.target.value));
}

function boot() {
  renderChapterToc();
  renderChapterReader();
  renderLexiconCategories();
  renderLexiconGrid();
  initControls();

  const fromHash = decodeNoteState(window.location.hash);
  if (fromHash) {
    applyStudioValues(fromHash);
    switchRoom('studio');
    setStudioStatus('已从分享链接载入信笺 · Loaded note from permalink.');
  }
  redrawStudio();
}

boot();
