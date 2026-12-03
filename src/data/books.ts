import type { BookMeta } from '../types';

export const BOOKS: BookMeta[] = [
  {
    id: 'tales',
    series: 'First Series',
    title: "Beelzebub's Tales to His Grandson",
    subtitle: 'An Objectively Impartial Criticism of the Life of Man',
    blurb:
      'Forty-eight chapters in which Beelzebub, a being from another world once exiled to ours, tells his grandson the real history of the Earth and of its inhabitants during a long voyage to a cosmic conference. It is written to break the reader’s inherited certainties, and it is hard on purpose.',
    firstPublished: 1950,
  },
  {
    id: 'meetings',
    series: 'Second Series',
    title: 'Meetings with Remarkable Men',
    subtitle: 'The author’s own account of his search',
    blurb:
      'An autobiography of Gurdjieff’s childhood and youth, built around the companions, teachers and travellers who shaped his search for a real knowledge.',
    firstPublished: 1963,
  },
  {
    id: 'life',
    series: 'Third Series',
    title: 'Life Is Real Only Then, When “I Am”',
    subtitle: 'A prologue, five talks and an unfinished essay',
    blurb:
      'The practical side of the work: five talks given in New York from 1930, and an unfinished essay on the outer and inner world of man that breaks off mid-sentence. The facsimile edition is compiled from typescripts in the papers of Muriel Draper, J. G. Bennett, Solita Solano and Jane Heap. The third series runs to four books under this common title; the chapters here cover one of them.',
    firstPublished: 1975,
    provenance:
      'No text of the third series is available to quote from, so these slides are chapter guides and summaries rather than quoted passages; the first and second series quote their sources word for word. They were cross-checked against a published summary of the book, which agrees with them on structure and content but errs on some details, so nothing was taken from it.',
  },
];

export const BOOK_BY_ID = Object.fromEntries(BOOKS.map((b) => [b.id, b])) as Record<BookMeta['id'], BookMeta>;
