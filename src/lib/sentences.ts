/**
 * Splits pasted book text into single sentences.
 *
 * Gurdjieff's sentences are long and full of quoted speech, abbreviations and
 * ellipses, so the splitter is deliberately conservative: it only breaks where
 * a sentence really ends, and (optionally) breaks over-long sentences at
 * semicolons, colons or dashes so each slide stays readable.
 */

const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'messrs', 'dr', 'prof', 'st', 'jr', 'sr', 'vs', 'etc', 'e.g', 'i.e',
  'no', 'nos', 'fig', 'figs', 'ch', 'chap', 'vol', 'vols', 'p', 'pp', 'm', 'capt', 'gen',
  'col', 'sgt', 'lt', 'rev', 'hon', 'fr', 'mt', 'inc', 'ltd', 'co', 'ca', 'cf', 'al',
  'approx', 'dept', 'est', 'min', 'max', 'viz', 'sc', 's', 'n', 'b', 'c', 'd', 'a',
]);

export interface SplitOptions {
  /** Break sentences longer than this at ; : or — so a slide isn't a wall of text. */
  maxLength: number;
  breakLong: boolean;
}

export const DEFAULT_SPLIT: SplitOptions = { maxLength: 260, breakLong: true };

/** Clean up raw pasted text: page numbers, hyphenated line breaks, spacing. */
export function normalise(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    // Drop lines that are only page numbers or roman numerals.
    .replace(/^[ \t]*[-–—]?\s*(\d+|[ivxlcdm]{1,7})\s*[-–—]?[ \t]*$/gim, '')
    // Re-join words broken across lines by a hyphen.
    .replace(/([a-z])[-‐-]\n[ \t]*([a-z])/g, '$1$2')
    // Collapse single newlines inside a paragraph into spaces; keep blank lines.
    .replace(/[ \t]*\n[ \t]*(?!\n)/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const CLOSERS = '”’"\')\]»';

function isSentenceStart(ch: string | undefined): boolean {
  if (!ch) return true;
  return /[A-ZÀ-Þ0-9"“”‘’(\[«—–-]/.test(ch);
}

function endsWithAbbreviation(text: string): boolean {
  const m = /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ.]*)\.?\s*$/.exec(text);
  if (!m) return false;
  const word = m[1].replace(/\.$/, '');
  if (/^[A-Za-z]$/.test(word)) return true; // initials such as "G. I."
  return ABBREVIATIONS.has(word.toLowerCase());
}

function splitParagraph(paragraph: string): string[] {
  const out: string[] = [];
  let buf = '';
  let i = 0;
  while (i < paragraph.length) {
    const ch = paragraph[i];
    buf += ch;

    if (/[.!?…]/.test(ch)) {
      // Swallow a run of terminal punctuation, then any closing quotes/brackets.
      let j = i + 1;
      while (j < paragraph.length && /[.!?…]/.test(paragraph[j])) {
        buf += paragraph[j];
        j++;
      }
      while (j < paragraph.length && CLOSERS.includes(paragraph[j])) {
        buf += paragraph[j];
        j++;
      }
      const rest = paragraph.slice(j);
      const atEnd = rest.trim().length === 0;
      const next = rest.trim()[0];
      const punct = /[!?]/.test(ch) || /…|\.\.\./.test(buf.slice(-8));

      if ((atEnd || (/\s/.test(rest[0] ?? '') && isSentenceStart(next))) && (punct || !endsWithAbbreviation(buf))) {
        const sentence = buf.trim();
        if (sentence) out.push(sentence);
        buf = '';
      }
      i = j;
      continue;
    }
    i++;
  }
  const tail = buf.trim();
  if (tail) out.push(tail);
  return out;
}

function breakLongSentence(sentence: string, maxLength: number): string[] {
  const parts: string[] = [];
  let rest = sentence;
  while (rest.length > maxLength) {
    const window = rest.slice(0, maxLength);
    const minIndex = Math.min(60, maxLength * 0.3);
    let cut = -1;
    // Preferred break points: semicolon, colon or a dash between clauses.
    const strong = [...window.matchAll(/[;:](\s|$)|\s[—–]\s/g)]
      .map((m) => m.index ?? -1)
      .filter((i) => i > minIndex);
    if (strong.length) {
      cut = strong[strong.length - 1];
    } else if (rest.length > maxLength * 1.6) {
      // Fallback for a very long sentence with no strong break: the last comma late in the window.
      const weak = [...window.matchAll(/,\s/g)]
        .map((m) => m.index ?? -1)
        .filter((i) => i > maxLength * 0.45);
      if (weak.length) cut = weak[weak.length - 1];
    }
    if (cut < 0) break;
    parts.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).replace(/^[—–]\s*/, '').trim();
  }
  if (rest) parts.push(rest);
  return parts;
}

export function splitSentences(raw: string, options: SplitOptions = DEFAULT_SPLIT): string[] {
  const text = normalise(raw);
  if (!text) return [];
  const paragraphs = text.split(/\n{2,}/);
  const sentences: string[] = [];
  for (const p of paragraphs) {
    for (const s of splitParagraph(p)) {
      if (options.breakLong) sentences.push(...breakLongSentence(s, options.maxLength));
      else sentences.push(s);
    }
  }
  return sentences.filter((s) => s.replace(/[\s"“”‘’]/g, '').length > 1);
}

export function wordCount(sentences: string[]): number {
  return sentences.reduce((n, s) => n + (s.match(/\S+/g)?.length ?? 0), 0);
}

/** Rough reading time in minutes for one sentence per slide, read slowly. */
export function readingMinutes(sentences: string[]): number {
  return Math.max(1, Math.round(wordCount(sentences) / 110));
}
