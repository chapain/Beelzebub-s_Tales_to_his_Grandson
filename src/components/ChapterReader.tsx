import { BOOK_BY_ID, getChapter, getNextChapter } from '../data';
import { buildDeck } from '../lib/deck';
import { useProgress } from '../lib/storage';
import type { BookId } from '../types';
import { Reader } from './Reader';

export function ChapterReader({
  book,
  n,
  at,
  navigate,
}: {
  book: string;
  n: number;
  at?: number;
  navigate: (to: string) => void;
}) {
  const [progress, setProgress] = useProgress();
  const chapter = getChapter(book, n);

  if (!chapter) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        <p className="font-serif text-xl">Chapter not found</p>
        <button type="button" onClick={() => navigate('/')} className="mt-4 text-sm text-accent hover:underline">
          Back to the library
        </button>
      </div>
    );
  }

  const deck = buildDeck(chapter);
  const next = getNextChapter(chapter);
  const saved = progress[chapter.id];
  const initialIndex = at ?? saved?.index ?? 0;
  const bookMeta = BOOK_BY_ID[chapter.book as BookId];

  return (
    <Reader
      key={chapter.id}
      storageKey={chapter.id}
      eyebrow={`${bookMeta.title} · ${chapter.label}`}
      title={chapter.title}
      deck={deck}
      themeTitles={chapter.themes.map((t) => t.title)}
      initialIndex={initialIndex}
      onExit={() => navigate(`/chapter/${chapter.book}/${chapter.n}`)}
      onIndexChange={(index, done) =>
        setProgress((prev) => ({
          ...prev,
          [chapter.id]: { index, done: done || prev[chapter.id]?.done || false, updatedAt: Date.now() },
        }))
      }
      onNext={next ? () => navigate(`/read/${next.book}/${next.n}`) : undefined}
      nextLabel={next ? `Next: ${next.label}` : undefined}
    />
  );
}
