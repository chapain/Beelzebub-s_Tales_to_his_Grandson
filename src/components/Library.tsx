import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search, Sparkles, Upload } from 'lucide-react';
import { BOOKS, CHAPTERS, chaptersOf } from '../data';
import { listCustom } from '../lib/custom';
import { useProgress } from '../lib/storage';
import type { BookId, Chapter, CustomChapter } from '../types';

const minutes = (chapter: Chapter) => Math.max(2, Math.round(chapter.cards.length / 4));

/** How far through a chapter the reader has got, 0 to 1. */
function chapterFraction(chapter: Chapter, slideIndex: number | undefined): number {
  if (!slideIndex) return 0;
  return Math.min(slideIndex / Math.max(chapter.cards.length + chapter.themes.length, 1), 1);
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  );
}

function ChapterCard({
  chapter,
  index,
  done,
  onOpen,
}: {
  chapter: Chapter;
  index: number;
  done: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex flex-col rounded-xl border border-line bg-surface p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">{chapter.label}</span>
        {done ? (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft text-accent" title="Read">
            <Check className="h-3 w-3" />
          </span>
        ) : index > 0 ? (
          <span className="text-[11px] text-accent">{Math.round(index * 100)}%</span>
        ) : null}
      </div>
      <h3 className="mt-1.5 font-serif text-[1.02rem] leading-snug group-hover:text-accent-ink">{chapter.title}</h3>
      {chapter.gist ? (
        <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">{chapter.gist}</p>
      ) : null}
      <div className="mt-auto pt-3">
        {index > 0 && !done ? <ProgressBar value={Math.min(index, 1)} /> : null}
        <p className="mt-2 text-[11px] text-muted">
          {chapter.themes.length} themes · {chapter.cards.length} slides · ~{minutes(chapter)} min
        </p>
      </div>
    </button>
  );
}

export function Library({ navigate }: { navigate: (to: string) => void }) {
  const [progress] = useProgress();
  const [query, setQuery] = useState('');
  const [custom, setCustom] = useState<CustomChapter[]>([]);

  useEffect(() => {
    listCustom()
      .then(setCustom)
      .catch(() => setCustom([]));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.gist.toLowerCase().includes(q) ||
        c.themes.some((t) => t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)) ||
        c.cards.some((card) => card.idea.toLowerCase().includes(q) || card.plain.toLowerCase().includes(q)),
    );
  }, [query]);

  const resume = useMemo(() => {
    const entries = Object.entries(progress).sort((a, b) => b[1].updatedAt - a[1].updatedAt);
    for (const [key, p] of entries) {
      if (p.done) continue;
      if (key.startsWith('custom:')) {
        const [book, n] = key.slice(7).split(':');
        const c = custom.find((x) => x.key === `${book}:${n}`);
        if (c) return { to: `/read/custom/${book}/${n}`, label: c.title, sub: `${BOOKS.find((b) => b.id === c.book)?.title ?? ''}` };
      } else {
        const [book, n] = key.split('-');
        const c = CHAPTERS.find((x) => x.id === key);
        if (c) return { to: `/read/${book}/${n}`, label: c.title, sub: c.label };
      }
    }
    return null;
  }, [progress, custom]);

  const totalSlides = CHAPTERS.reduce((n, c) => n + c.cards.length, 0);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">G. I. Gurdjieff · Ten books in three series</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">All and Everything</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          A calm place to read Gurdjieff. One sentence per slide, a plain-language paraphrase beside it, and every chapter
          sorted into themes.
        </p>

        <div className="mt-7 grid gap-3 text-left sm:grid-cols-3">
          {[
            ['1', 'Pick a chapter', 'Each chapter is broken into a few themes.'],
            ['2', 'Read one sentence', 'Press Next, the arrow key or swipe. Nothing else on screen.'],
            ['3', 'Read the paraphrase', 'The same idea again, in plain words.'],
          ].map(([n, title, text]) => (
            <div key={n} className="rounded-xl border border-line bg-surface p-3.5">
              <span className="font-serif text-sm text-accent">{n}.</span>{' '}
              <span className="text-sm font-medium">{title}</span>
              <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>

        {resume && (
          <button
            type="button"
            onClick={() => navigate(resume.to)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Continue: {resume.label}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </section>

      {/* Search */}
      <div className="mx-auto mt-10 max-w-md">
        <label className="relative block">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, themes and ideas…"
            className="w-full rounded-full border border-line bg-surface py-2.5 pr-4 pl-9 text-base outline-none placeholder:text-muted focus:border-accent/60 sm:py-2 sm:text-sm"
          />
        </label>
      </div>

      {/* Search results */}
      {results ? (
        <section className="mt-8">
          <h2 className="font-serif text-lg">
            {results.length} {results.length === 1 ? 'chapter' : 'chapters'} mention “{query.trim()}”
          </h2>
          {results.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nothing found. Try another word, or look in the glossary.</p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((c) => (
                <ChapterCard
                  key={c.id}
                  chapter={c}
                  index={chapterFraction(c, progress[c.id]?.index)}
                  done={progress[c.id]?.done ?? false}
                  onOpen={() => navigate(`/chapter/${c.book}/${c.n}`)}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Imported chapters */}
          {custom.length > 0 && (
            <section className="mt-12">
              <div className="flex items-baseline justify-between">
                <h2 className="font-serif text-xl">Your imported chapters</h2>
                <button type="button" onClick={() => navigate('/copy')} className="text-xs text-accent hover:underline">
                  Manage
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {custom.map((c) => {
                  const key = `custom:${c.key}`;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => navigate(`/read/custom/${c.book}/${c.n}`)}
                      className="flex flex-col rounded-xl border border-line bg-surface p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent/40"
                    >
                      <span className="flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-accent uppercase">
                        <Sparkles className="h-3 w-3" /> Your copy
                      </span>
                      <h3 className="mt-1.5 font-serif text-[1.02rem] leading-snug">{c.title}</h3>
                      <p className="mt-auto pt-3 text-[11px] text-muted">
                        {c.sentences.length} sentences · {Object.keys(c.notes).length} paraphrased
                      </p>
                      {progress[key]?.index ? <ProgressBar value={Math.min(progress[key].index / c.sentences.length, 1)} /> : null}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Books */}
          {BOOKS.map((book) => {
            const chapters = chaptersOf(book.id as BookId);
            const doneCount = chapters.filter((c) => progress[c.id]?.done).length;
            const parts = [...new Set(chapters.map((c) => c.part ?? ''))];
            return (
              <section key={book.id} className="mt-14">
                <div className="border-b border-line pb-4">
                  <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">{book.series}</p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl">{book.title}</h2>
                  <p className="mt-0.5 text-sm italic text-muted">{book.subtitle}</p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{book.blurb}</p>
                  {book.provenance && (
                    <p className="mt-3 max-w-3xl rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-muted">
                      {book.provenance}
                    </p>
                  )}
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1 w-40 overflow-hidden rounded-full bg-line">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${chapters.length ? (doneCount / chapters.length) * 100 : 0}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted">
                      {doneCount} of {chapters.length} chapters read
                    </span>
                  </div>
                </div>

                {parts.map((part) => (
                  <div key={part} className="mt-6">
                    {part && <h3 className="mb-3 text-xs font-medium tracking-[0.18em] text-muted uppercase">{part}</h3>}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {chapters
                        .filter((c) => (c.part ?? '') === part)
                        .map((c) => {
                          const p = progress[c.id];
                          return (
                            <ChapterCard
                              key={c.id}
                              chapter={c}
                              index={chapterFraction(c, p?.index)}
                              done={p?.done ?? false}
                              onOpen={() => navigate(`/chapter/${c.book}/${c.n}`)}
                            />
                          );
                        })}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}

          {/* Bring your own copy */}
          <section className="mt-14 rounded-2xl border border-line bg-surface p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="font-serif text-xl">Read your own copy, sentence by sentence</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  The books are still in copyright, so the text is not included here. Paste any chapter from an edition
                  you own and this reader will split it into single sentences and show them one at a time. Add your own
                  paraphrases, or generate them with an AI key you provide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/copy')}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-sm text-accent-ink transition-colors hover:bg-accent-soft"
              >
                <Upload className="h-4 w-4" />
                Import a chapter
              </button>
            </div>
          </section>

          <p className="mt-10 text-center text-xs text-muted">
            {CHAPTERS.length} chapters · {totalSlides} idea slides
          </p>
        </>
      )}
    </div>
  );
}
