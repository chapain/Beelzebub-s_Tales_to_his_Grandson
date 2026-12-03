export type BookId = 'tales' | 'meetings' | 'life';

/** One theme inside a chapter's thematic breakdown. */
export interface Theme {
  title: string;
  summary: string;
}

/**
 * One slide of the built-in reader.
 * `idea` states the point of the card and carries the verbatim quotation from
 * the source text in curly quotes; `plain` is the commentary that unpacks it.
 */
export interface Card {
  /** Index into the chapter's `themes` array. */
  theme: number;
  idea: string;
  plain: string;
}

export interface Chapter {
  /** Stable key such as `tales-1` or `meetings-intro`. */
  id: string;
  book: BookId;
  /** Position in the book, used for ordering and display. */
  n: number;
  /** Display label: "Chapter 1", "Introduction", "Prologue", ... */
  label: string;
  title: string;
  /** Optional grouping shown in the library, e.g. "First Book". */
  part?: string;
  /** One or two sentences on what the chapter is about. */
  gist: string;
  themes: Theme[];
  cards: Card[];
}

export interface BookMeta {
  id: BookId;
  series: string;
  title: string;
  subtitle: string;
  blurb: string;
  firstPublished: number;
  /**
   * Shown wherever the book is introduced, when the slides for this book are
   * editorial summaries rather than verbatim quotations from the source.
   */
  provenance?: string;
}

/** A chapter the reader imported from their own copy of the book. */
export interface CustomChapter {
  key: string; // `${book}:${n}`
  book: BookId;
  n: number;
  title: string;
  sentences: string[];
  notes: Record<number, string>;
  createdAt: number;
}

/** Slides are what the reader actually pages through. */
export type Slide =
  | { kind: 'theme'; index: number; themeIndex: number; title: string; summary: string }
  | { kind: 'card'; index: number; cardIndex: number; themeIndex: number; idea: string; plain: string }
  | { kind: 'sentence'; index: number; sentenceIndex: number; text: string };

export interface Progress {
  /** Deck index last seen for a chapter key. */
  index: number;
  done: boolean;
  updatedAt: number;
}
