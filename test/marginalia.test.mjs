import test from 'node:test';
import assert from 'node:assert/strict';

import { CHAPTERS, PALIMPSEST_LAYERS, PAGE_247_POEM } from '../src/data/anthology.mjs';
import { LEXICON, OBLIQUE_BOOKMARKS, filterLexicon } from '../src/data/lexicon.mjs';
import {
  wrapVerticalColumns,
  encodeNoteState,
  decodeNoteState
} from '../src/studio/letterpress.mjs';
import { formatDailyBookmark } from '../src/cli.mjs';

test('anthology chapters and page 247 palimpsest layers are complete and bilingual', () => {
  assert.equal(CHAPTERS.length, 5);
  assert.equal(PALIMPSEST_LAYERS.length, 3);
  assert.equal(PAGE_247_POEM.linesZh.length, PAGE_247_POEM.linesEn.length);

  for (const ch of CHAPTERS) {
    assert.ok(ch.id && ch.titleZh && ch.titleEn, `Missing title on ${ch.id}`);
    assert.ok(Array.isArray(ch.paragraphs) && ch.paragraphs.length >= 2);
    for (const p of ch.paragraphs) {
      assert.ok(p.zh.length > 20 && p.en.length > 20);
    }
  }
});

test('lexicon contains 18 curated entries and filterLexicon filters by category and query', () => {
  assert.equal(LEXICON.length, 18);
  assert.ok(OBLIQUE_BOOKMARKS.length >= 10);

  const books = filterLexicon(LEXICON, { category: 'books' });
  assert.ok(books.length >= 3);
  assert.ok(books.every((item) => item.category === 'books'));

  const shioriMatches = filterLexicon(LEXICON, { query: '栞' });
  assert.equal(shioriMatches.length, 1);
  assert.equal(shioriMatches[0].id, 'shiori');
});

test('wrapVerticalColumns splits paragraphs and attaches trailing punctuation', () => {
  const cols = wrapVerticalColumns('一别两宽，各生欢喜。\n愿灯常明。', 4);
  assert.ok(cols.length >= 3);
  assert.deepEqual(cols[0], ['一', '别', '两', '宽', '，']);
  assert.deepEqual(cols[1], ['各', '生', '欢', '喜', '。']);
  assert.deepEqual(cols[2], ['愿', '灯', '常', '明', '。']);
});

test('encodeNoteState and decodeNoteState round-trip UTF-8 CJK stationery payloads', () => {
  const sample = {
    paper: 'indigo',
    layout: 'vertical',
    ink: 'pine',
    title: '致第 247 页',
    recipient: '远方的朋友：',
    body: '愿你今夜读到一句让人心安的话。',
    signature: '栞 · Shiori',
    sealText: '欢喜'
  };
  const hash = encodeNoteState(sample);
  assert.ok(hash.startsWith('#note='));
  const decoded = decodeNoteState(hash);
  assert.deepEqual(decoded, sample);
  assert.equal(decodeNoteState('#note=not-valid-base64!!!'), null);
});

test('formatDailyBookmark produces deterministic framed bilingual output', () => {
  const out = formatDailyBookmark({ lexIndex: 0, quoteIndex: 2 });
  assert.match(out, /Shiori/);
  assert.match(out, /247/);
  assert.match(out, /\[Seal: 栞\]/);
});
