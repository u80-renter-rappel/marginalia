#!/usr/bin/env node
/**
 * Daily Humanities Bookmark CLI (`node src/cli.mjs`)
 * Prints a framed bilingual bookmark from Shiori's Marginalia anthology.
 */

import { LEXICON, OBLIQUE_BOOKMARKS } from './data/lexicon.mjs';

export function formatDailyBookmark({ lexIndex, quoteIndex } = {}) {
  const lIdx = Number.isInteger(lexIndex)
    ? ((lexIndex % LEXICON.length) + LEXICON.length) % LEXICON.length
    : Math.floor(Math.random() * LEXICON.length);
  const qIdx = Number.isInteger(quoteIndex)
    ? ((quoteIndex % OBLIQUE_BOOKMARKS.length) + OBLIQUE_BOOKMARKS.length) % OBLIQUE_BOOKMARKS.length
    : Math.floor(Math.random() * OBLIQUE_BOOKMARKS.length);

  const word = LEXICON[lIdx];
  const quote = OBLIQUE_BOOKMARKS[qIdx];

  return [
    '┌──────────────────────────────────────────────────────────────┐',
    `│  栞 · MARGINALIA DAILY BOOKMARK                 [Seal: ${quote.seal}]  │`,
    '├──────────────────────────────────────────────────────────────┤',
    `│  ${word.script} (${word.term}) — ${word.language}`,
    `│  Literal: ${word.literal}`,
    `│  ${word.zhMeaning}`,
    `│  ${word.enMeaning}`,
    '│',
    `│  “${quote.zh}”`,
    `│  "${quote.en}"`,
    '└──────────────────────────────────────────────────────────────┘'
  ].join('\n');
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  console.log(formatDailyBookmark());
}
