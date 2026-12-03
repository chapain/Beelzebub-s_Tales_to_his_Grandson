import type { BookId, Chapter } from '../types';
import { BOOKS, BOOK_BY_ID } from './books';
import { life } from './life';
import { meetings } from './meetings';
import { tales1 } from './tales1';
import { tales2 } from './tales2';
import { tales3 } from './tales3';
import { tales4 } from './tales4';
import { tales5 } from './tales5';

export { BOOKS, BOOK_BY_ID };

const BOOK_ORDER: BookId[] = ['tales', 'meetings', 'life'];

export const CHAPTERS: Chapter[] = [...tales1, ...tales2, ...tales3, ...tales4, ...tales5, ...meetings, ...life].sort(
  (a, b) => BOOK_ORDER.indexOf(a.book) - BOOK_ORDER.indexOf(b.book) || a.n - b.n,
);

export const chaptersOf = (book: BookId) => CHAPTERS.filter((c) => c.book === book);

export const getChapter = (book: string, n: number) => CHAPTERS.find((c) => c.book === book && c.n === n);

export function getNextChapter(chapter: Chapter): Chapter | undefined {
  const i = CHAPTERS.findIndex((c) => c.id === chapter.id);
  return i >= 0 ? CHAPTERS[i + 1] : undefined;
}
