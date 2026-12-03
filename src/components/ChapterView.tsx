import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, Sparkles, Upload } from 'lucide-react';
import { BOOK_BY_ID, getChapter, getNextChapter } from '../data';
import { customKey, getCustom } from '../lib/custom';
import { buildDeck, deckIndexOfCard } from '../lib/deck';
import { useBookmarks, useProgress } from '../lib/storage';
import type { BookId, CustomChapter } from '../types';

export function ChapterView({ book, n, navigate }: { book: string; n: number; navigate: (to: string) => void }) {
  const chapter = getChapter(book, n);
  const [progress] = useProgress();
  const [bookmarks] = useBookmarks();
  const [custom, setCustom] = useState<CustomChapter | undefined>();

  useEffect(() => {
    if (!chapter) return;
    getCustom(customKey(chapter.book, chapter.n))
      .then((c) => setCustom(c))
      .catch(() => setCustom(undefined));
  }, [chapter]);

  if (!chapter) {
    return (
      <div className="py-16 text-center">
        <p className="font-serif text-xl">Chapter not found</p>
        <button type="button" onClick={() => navigate('/')} className="mt-4 text-sm text-accent hover:underline">
          Back to the library
        </button>
      </div>
    );
  }

  const bookMeta = BOOK_BY_ID[chapter.book as BookId];
  const deck = buildDeck(chapter);
  const p = progress[chapter.id];
  const next = getNextChapter(chapter);
  const saved = bookmarks.filter((b) => b.startsWith(`${chapter.id}@`));
  const hasGuide = chapter.cards.length > 0;

  return (
    <article className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Library
      </button>

      <header className="mt-6">
        <p className="text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
          {bookMeta.title}
          {chapter.part ? ` · ${chapter.part}` : ''} · {chapter.label}
        </p>
        <h1 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">{chapter.title}</h1>
        {chapter.gist && <p className="mt-4 text-base leading-relaxed text-muted">{chapter.gist}</p>}
        {bookMeta.provenance && (
          <p className="mt-4 rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-muted">
            {bookMeta.provenance}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {hasGuide && (
            <button
              type="button"
              onClick={() => navigate(`/read/${chapter.book}/${chapter.n}`)}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              {p && p.index > 0 && !p.done ? `Continue · slide ${Math.min(p.index + 1, deck.length)}` : 'Start reading'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(custom ? `/read/custom/${chapter.book}/${chapter.n}` : `/copy/${chapter.book}/${chapter.n}`)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent/40 hover:bg-accent-soft/50"
          >
            {custom ? <Sparkles className="h-4 w-4 text-accent" /> : <Upload className="h-4 w-4 text-muted" />}
            {custom ? `Read your copy · ${custom.sentences.length} sentences` : 'Read your own copy'}
          </button>
          {p?.done && (
            <span className="inline-flex items-center gap-1 text-xs text-accent">
              <Check className="h-3.5 w-3.5" /> Read
            </span>
          )}
        </div>

        {hasGuide && (
          <p className="mt-3 text-xs text-muted">
            {chapter.themes.length} themes · {chapter.cards.length} idea slides · about{' '}
            {Math.max(2, Math.round(chapter.cards.length / 4))} minutes
          </p>
        )}
      </header>

      {!hasGuide && (
        <p className="mt-8 rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
          A guide for this chapter has not been written yet. You can still import your own copy and read it sentence by
          sentence.
        </p>
      )}

      {/* Thematic breakdown */}
      {hasGuide && (
        <section className="mt-10">
          <h2 className="font-serif text-xl">Thematic breakdown</h2>
          <p className="mt-1 text-sm text-muted">
            The chapter in {chapter.themes.length} themes. Select any idea to jump straight to it in the reader.
          </p>

          <ol className="mt-6 space-y-6">
            {chapter.themes.map((theme, ti) => {
              const cards = chapter.cards
                .map((card, cardIndex) => ({ card, cardIndex }))
                .filter(({ card }) => card.theme === ti);
              return (
                <li key={ti} className="rounded-2xl border border-line bg-surface p-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-sm text-accent">{String(ti + 1).padStart(2, '0')}</span>
                    <h3 className="font-serif text-lg leading-snug">{theme.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{theme.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {cards.map(({ card, cardIndex }) => (
                      <li key={cardIndex}>
                        <button
                          type="button"
                          onClick={() => navigate(`/read/${chapter.book}/${chapter.n}?at=${deckIndexOfCard(chapter, cardIndex)}`)}
                          className="group flex w-full gap-3 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-accent-soft/50"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60 group-hover:bg-accent" />
                          <span className="text-[0.92rem] leading-relaxed group-hover:text-accent-ink">{card.idea}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Bookmarks */}
      {saved.length > 0 && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2 font-serif text-xl">
            <Bookmark className="h-4 w-4 text-accent" /> Bookmarked slides
          </h2>
          <ul className="mt-3 space-y-2">
            {saved.map((b) => {
              const idx = Number(b.split('@')[1]);
              const slide = deck[idx];
              if (!slide) return null;
              const text = slide.kind === 'card' ? slide.idea : slide.kind === 'theme' ? slide.title : slide.text;
              return (
                <li key={b}>
                  <button
                    type="button"
                    onClick={() => navigate(`/read/${chapter.book}/${chapter.n}?at=${idx}`)}
                    className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-left text-sm hover:border-accent/40"
                  >
                    <span className="text-xs text-muted">Slide {idx + 1} · </span>
                    {text}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {next && (
        <div className="mt-12 flex justify-end">
          <button
            type="button"
            onClick={() => navigate(`/chapter/${next.book}/${next.n}`)}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            Next: {next.label}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </article>
  );
}
