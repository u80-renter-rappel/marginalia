/**
 * Letterpress stationery layout helpers, permalink codec, and HTML5 Canvas renderer.
 */

const KINDS_OF_LEADING_PUNCT = new Set(['，', '。', '、', '；', '：', '？', '！', '」', '』', '》', '）', '”', '’', '.', ',', ';', ':', '?', '!', ')']);

/**
 * Wraps text into vertical columns for CJK traditional vertical letterpress (`竖排`).
 * Splits on explicit newlines first, then wraps cleanly at `maxCharsPerCol`,
 * keeping trailing punctuation attached where possible.
 *
 * @param {string} text
 * @param {number} [maxCharsPerCol=12]
 * @returns {string[][]} Array of columns (left-to-right in array, rendered right-to-left on stationery)
 */
export function wrapVerticalColumns(text, maxCharsPerCol = 12) {
  const limit = Math.max(4, Math.floor(maxCharsPerCol));
  const normalized = String(text ?? '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return [[]];

  const paragraphs = normalized.split('\n');
  const columns = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      columns.push([]);
      continue;
    }
    const chars = Array.from(trimmed);
    let col = [];
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      if (col.length >= limit) {
        if (KINDS_OF_LEADING_PUNCT.has(ch) && col.length === limit) {
          col.push(ch);
          columns.push(col);
          col = [];
          continue;
        }
        columns.push(col);
        col = [];
      }
      col.push(ch);
    }
    if (col.length > 0) {
      columns.push(col);
    }
  }

  return columns.length > 0 ? columns : [[]];
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = typeof btoa === 'function'
    ? btoa(binary)
    : Buffer.from(bytes).toString('base64');
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(padded, 'base64'));
}

/**
 * Encodes stationery state into a UTF-8 safe `#note=` URL hash fragment.
 * @param {object} state
 * @returns {string}
 */
export function encodeNoteState(state) {
  const payload = JSON.stringify(state ?? {});
  const bytes = new TextEncoder().encode(payload);
  return `#note=${toBase64Url(bytes)}`;
}

/**
 * Decodes a `#note=` URL hash fragment back into stationery state, or null on invalid input.
 * @param {string} hash
 * @returns {object|null}
 */
export function decodeNoteState(hash) {
  if (!hash || typeof hash !== 'string') return null;
  const idx = hash.indexOf('#note=');
  const token = idx >= 0 ? hash.slice(idx + 6) : hash.replace(/^note=/, '');
  if (!token) return null;
  try {
    const bytes = fromBase64Url(token.trim());
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

const PAPER_THEMES = {
  xuan: {
    bg: '#F7F1E3',
    border: '#C8B99B',
    rule: 'rgba(182, 74, 58, 0.34)',
    subtleText: '#7D6F5B',
    grain: 'rgba(120, 95, 62, 0.035)'
  },
  cotton: {
    bg: '#EFE7D6',
    border: '#B5A383',
    rule: 'rgba(130, 108, 78, 0.32)',
    subtleText: '#6B5D4A',
    grain: 'rgba(90, 72, 48, 0.045)'
  },
  indigo: {
    bg: '#19202D',
    border: '#5E5341',
    rule: 'rgba(216, 168, 90, 0.32)',
    subtleText: '#A89F8D',
    grain: 'rgba(245, 239, 226, 0.03)'
  }
};

const INK_THEMES = {
  pine: { lightPaper: '#232220', darkPaper: '#EFE7D6' },
  walnut: { lightPaper: '#4A3423', darkPaper: '#E6CFA8' },
  prussian: { lightPaper: '#1E354D', darkPaper: '#B7CCE0' }
};

function drawPaperTexture(ctx, width, height, theme) {
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle deterministic cotton/xuan fibers
  ctx.save();
  ctx.strokeStyle = theme.grain;
  ctx.lineWidth = 1;
  let seed = 247;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 160; i += 1) {
    const x = nextRand() * width;
    const y = nextRand() * height;
    const len = 8 + nextRand() * 24;
    const angle = nextRand() * Math.PI;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawVermilionSeal(ctx, x, y, size, sealText) {
  const chars = Array.from((sealText || '栞').trim()).slice(0, 4);
  if (chars.length === 0) chars.push('栞');

  ctx.save();
  ctx.translate(x, y);

  // Cinnabar red stamp background with crisp carved border
  const cinnabar = '#B93B2C';
  ctx.fillStyle = cinnabar;
  ctx.strokeStyle = cinnabar;
  ctx.lineWidth = 2.2;

  const r = 4;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // Inner carved hairline
  ctx.strokeStyle = 'rgba(248, 242, 230, 0.36)';
  ctx.lineWidth = 1;
  ctx.strokeRect(3.5, 3.5, size - 7, size - 7);

  ctx.fillStyle = '#F8F2E6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (chars.length === 1) {
    ctx.font = `600 ${Math.round(size * 0.56)}px "Songti SC", "Noto Serif SC", Georgia, serif`;
    ctx.fillText(chars[0], size / 2, size / 2 + 1);
  } else if (chars.length === 2) {
    ctx.font = `600 ${Math.round(size * 0.36)}px "Songti SC", "Noto Serif SC", Georgia, serif`;
    ctx.fillText(chars[0], size / 2, size * 0.31);
    ctx.fillText(chars[1], size / 2, size * 0.7);
  } else {
    ctx.font = `600 ${Math.round(size * 0.33)}px "Songti SC", "Noto Serif SC", Georgia, serif`;
    const grid = [
      [size * 0.7, size * 0.31],
      [size * 0.7, size * 0.7],
      [size * 0.3, size * 0.31],
      [size * 0.3, size * 0.7]
    ];
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, grid[idx][0], grid[idx][1]);
    });
  }

  ctx.restore();
}

function wrapHorizontalLines(ctx, text, maxWidth) {
  const paragraphs = String(text ?? '').replace(/\r\n/g, '\n').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    let current = '';
    for (const ch of Array.from(trimmed)) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

/**
 * Renders a HiDPI letterpress stationery postcard onto an HTML5 Canvas.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {object} options
 */
export function renderStationeryCanvas(canvas, options = {}) {
  const {
    paper = 'xuan',
    layout = 'vertical',
    ink = 'pine',
    title = '见字如面',
    recipient = '',
    body = '今天不必赶路，把书页停在第 247 页就好。',
    signature = '栞 · Shiori',
    dateLabel = '2026.11.29',
    sealText = '栞'
  } = options;

  const logicalW = 760;
  const logicalH = 520;
  const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 2;
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const paperTheme = PAPER_THEMES[paper] || PAPER_THEMES.xuan;
  const inkChoice = INK_THEMES[ink] || INK_THEMES.pine;
  const inkColor = paper === 'indigo' ? inkChoice.darkPaper : inkChoice.lightPaper;

  drawPaperTexture(ctx, logicalW, logicalH, paperTheme);

  const pad = 34;
  const frameW = logicalW - pad * 2;
  const frameH = logicalH - pad * 2;

  // Outer & inner letterpress borders
  ctx.strokeStyle = paperTheme.rule;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(pad, pad, frameW, frameH);
  ctx.lineWidth = 0.8;
  ctx.strokeRect(pad + 6, pad + 6, frameW - 12, frameH - 12);

  if (layout === 'vertical') {
    const innerLeft = pad + 24;
    const innerTop = pad + 26;
    const innerW = frameW - 48;
    const innerH = frameH - 52;
    const colCount = 12;
    const colW = innerW / colCount;

    // Vertical Zhu-si-lan (朱丝栏) ruled lines
    ctx.strokeStyle = paperTheme.rule;
    ctx.lineWidth = 0.85;
    for (let i = 0; i <= colCount; i += 1) {
      const x = innerLeft + i * colW;
      ctx.beginPath();
      ctx.moveTo(x, innerTop);
      ctx.lineTo(x, innerTop + innerH);
      ctx.stroke();
    }

    const bodyCols = wrapVerticalColumns(body, 11);
    let colIndex = 0;

    const drawVertCol = (chars, colFromRight, { font, color, startY = innerTop + 26, step = 28 }) => {
      if (colFromRight >= colCount) return;
      const x = innerLeft + innerW - (colFromRight + 0.5) * colW;
      ctx.fillStyle = color;
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      chars.forEach((ch, idx) => {
        const y = startY + idx * step;
        if (y < innerTop + innerH - 18) {
          if (ch === '—' || ch === '-' || ch === '…') {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(Math.PI / 2);
            ctx.fillText(ch, 0, 0);
            ctx.restore();
          } else {
            ctx.fillText(ch, x, y);
          }
        }
      });
    };

    if (title.trim()) {
      drawVertCol(Array.from(title.trim()), colIndex, {
        font: '600 20px "Songti SC", "Noto Serif SC", Georgia, serif',
        color: inkColor,
        startY: innerTop + 28,
        step: 30
      });
      colIndex += 1;
    }

    if (recipient.trim()) {
      drawVertCol(Array.from(recipient.trim()), colIndex, {
        font: '400 15px "Songti SC", "Noto Serif SC", Georgia, serif',
        color: paperTheme.subtleText,
        startY: innerTop + 36,
        step: 24
      });
      colIndex += 1;
    }

    for (const bCol of bodyCols) {
      if (colIndex >= colCount - 1) break;
      drawVertCol(bCol, colIndex, {
        font: '400 18px "Songti SC", "Noto Serif SC", Georgia, serif',
        color: inkColor,
        startY: innerTop + 28,
        step: 30
      });
      colIndex += 1;
    }

    // Colophon signature on far left column
    const sigText = [signature, dateLabel].filter(Boolean).join(' · ');
    const sigChars = Array.from(sigText);
    const sigStep = 19;
    const sigStartY = Math.max(innerTop + 34, innerTop + innerH - sigChars.length * sigStep - 76);
    drawVertCol(sigChars, colCount - 1, {
      font: '400 13.5px "Songti SC", "Noto Serif SC", Georgia, serif',
      color: paperTheme.subtleText,
      startY: sigStartY,
      step: sigStep
    });

    // Vermilion seal below signature on far left
    const sealX = innerLeft + colW * 0.5 - 22;
    const sealY = innerTop + innerH - 54;
    drawVermilionSeal(ctx, sealX, sealY, 44, sealText);
  } else {
    // Horizontal editorial book page layout
    const left = pad + 42;
    const right = logicalW - pad - 42;
    const maxW = right - left;

    // Subtle horizontal ruled lines
    ctx.strokeStyle = paperTheme.rule;
    ctx.lineWidth = 0.7;
    for (let y = pad + 132; y <= logicalH - pad - 88; y += 34) {
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }

    // Header title + running mark
    ctx.fillStyle = paperTheme.subtleText;
    ctx.font = '500 12px "SF Mono", Menlo, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`MARGINALIA · ${dateLabel}`, right, pad + 38);

    ctx.fillStyle = inkColor;
    ctx.font = '600 24px "Songti SC", "Noto Serif SC", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(title.trim() || '页边拾遗', left, pad + 54);

    if (recipient.trim()) {
      ctx.fillStyle = paperTheme.subtleText;
      ctx.font = 'italic 15px "Songti SC", "Noto Serif SC", Georgia, serif';
      ctx.fillText(recipient.trim(), left, pad + 88);
    }

    ctx.fillStyle = inkColor;
    ctx.font = '400 17.5px "Songti SC", "Noto Serif SC", Georgia, serif';
    const lines = wrapHorizontalLines(ctx, body, maxW);
    lines.slice(0, 7).forEach((line, idx) => {
      ctx.fillText(line, left, pad + 125 + idx * 34);
    });

    // Signature & Seal at bottom right
    ctx.fillStyle = paperTheme.subtleText;
    ctx.font = '400 14px "Songti SC", "Noto Serif SC", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(signature, right - 64, logicalH - pad - 42);

    drawVermilionSeal(ctx, right - 48, logicalH - pad - 68, 46, sealText);
  }

  // Subtle press watermark
  ctx.fillStyle = paperTheme.subtleText;
  ctx.globalAlpha = 0.6;
  ctx.font = '400 10.5px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FOLIO & LANTERN PRESS · SHIORI (栞)', pad + 14, logicalH - pad + 16);
  ctx.globalAlpha = 1;
}
