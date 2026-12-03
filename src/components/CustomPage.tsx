import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, FileText, Trash2, Upload } from 'lucide-react';
import { BOOKS, getChapter } from '../data';
import { customKey, deleteCustom, listCustom, putCustom } from '../lib/custom';
import { DEFAULT_SPLIT, readingMinutes, splitSentences, wordCount } from '../lib/sentences';
import type { BookId, CustomChapter } from '../types';

export function CustomPage({
  prefillBook,
  prefillN,
  navigate,
}: {
  prefillBook?: string;
  prefillN?: number;
  navigate: (to: string) => void;
}) {
  const [book, setBook] = useState<BookId>((prefillBook as BookId) || 'tales');
  const [n, setN] = useState(prefillN ?? 1);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [breakLong, setBreakLong] = useState(true);
  const [items, setItems] = useState<CustomChapter[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = () =>
    listCustom()
      .then(setItems)
      .catch(() => setItems([]));

  useEffect(() => {
    refresh();
  }, []);

  const guide = getChapter(book, n);
  useEffect(() => {
    setTitle(guide?.title ?? '');
  }, [guide]);

  const sentences = useMemo(
    () => (text.trim() ? splitSentences(text, { ...DEFAULT_SPLIT, breakLong }) : []),
    [text, breakLong],
  );

  const existing = items.find((c) => c.key === customKey(book, n));

  async function save() {
    if (!sentences.length) return;
    setSaving(true);
    setError(null);
    try {
      const chapter: CustomChapter = {
        key: customKey(book, n),
        book,
        n,
        title: title.trim() || `Chapter ${n}`,
        sentences,
        notes: existing?.notes ?? {},
        createdAt: existing?.createdAt ?? Date.now(),
      };
      await putCustom(chapter);
      await refresh();
      navigate(`/read/custom/${book}/${n}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <p className="text-[11px] font-medium tracking-[0.2em] text-accent uppercase">My copy</p>
        <h1 className="mt-2 font-serif text-3xl">Read your own copy, one sentence at a time</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The books are still in copyright, so their text is not included here. Paste a chapter from an edition you own
          (or upload a text file) and the reader will split it into single sentences and show them one per slide. Nothing
          leaves this device unless you turn on the AI paraphrase in Settings.
        </p>
      </header>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_110px]">
          <label className="block">
            <span className="text-xs text-muted">Book</span>
            <select
              value={book}
              onChange={(e) => setBook(e.target.value as BookId)}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
            >
              {BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.series}: {b.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-muted">Chapter no.</span>
            <input
              type="number"
              min={1}
              value={n}
              onChange={(e) => setN(Math.max(1, Number(e.target.value) || 1))}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
            />
          </label>
        </div>

        <label className="mt-4 block">
          <span className="text-xs text-muted">Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Chapter title"
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
          />
        </label>

        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted">Text</span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-accent hover:underline">
              <Upload className="h-3.5 w-3.5" />
              Upload a .txt file
              <input
                type="file"
                accept=".txt,.md,text/plain"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  file.text().then((t) => setText(t));
                }}
              />
            </label>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            placeholder="Paste the chapter here…"
            className="mt-1 w-full resize-y rounded-xl border border-line bg-paper p-3 font-serif text-base leading-relaxed outline-none focus:border-accent/60 sm:text-sm"
          />
        </div>

        <label className="mt-3 flex items-start gap-2 text-xs text-muted">
          <input
            type="checkbox"
            checked={breakLong}
            onChange={(e) => setBreakLong(e.target.checked)}
            className="mt-0.5 accent-[var(--c-accent)]"
          />
          <span>
            Break very long sentences at semicolons, colons or dashes, so a single slide does not become a wall of text.
          </span>
        </label>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted">
            {sentences.length ? (
              <>
                {sentences.length} sentences · {wordCount(sentences).toLocaleString()} words · about{' '}
                {readingMinutes(sentences)} min
              </>
            ) : (
              'Paste some text to see how it will be split.'
            )}
          </p>
          <button
            type="button"
            onClick={save}
            disabled={!sentences.length || saving}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white transition-transform hover:-translate-y-0.5 disabled:opacity-40"
          >
            {saving ? 'Saving…' : existing ? 'Replace and read' : 'Save and read'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        {existing && (
          <p className="mt-2 text-xs text-muted">
            You already imported this chapter ({existing.sentences.length} sentences). Saving replaces the text and keeps
            your notes.
          </p>
        )}
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      </section>

      {sentences.length > 0 && (
        <section className="mt-6">
          <h2 className="font-serif text-lg">Preview</h2>
          <ol className="mt-3 space-y-2">
            {sentences.slice(0, 6).map((s, i) => (
              <li key={i} className="rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed">
                <span className="mr-2 text-xs text-muted">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          {sentences.length > 6 && <p className="mt-2 text-xs text-muted">…and {sentences.length - 6} more.</p>}
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-serif text-lg">Imported chapters</h2>
        {items.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Nothing imported yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {items.map((c) => (
              <li
                key={c.key}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4 shrink-0 text-accent" />
                    <span className="truncate font-serif">{c.title}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {BOOKS.find((b) => b.id === c.book)?.series} · chapter {c.n} · {c.sentences.length} sentences ·{' '}
                    {Object.keys(c.notes).length} paraphrased
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/read/custom/${c.book}/${c.n}`)}
                    className="rounded-full border border-accent/40 px-4 py-2 text-xs text-accent-ink hover:bg-accent-soft"
                  >
                    Read
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteCustom(c.key);
                      refresh();
                    }}
                    className="rounded-lg p-2 text-muted hover:bg-accent-soft hover:text-red-600"
                    aria-label={`Delete ${c.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
