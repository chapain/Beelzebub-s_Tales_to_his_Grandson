import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Sparkles, Square } from 'lucide-react';
import { isAiConfigured, paraphrase } from '../lib/ai';
import { customKey, getCustom, putCustom } from '../lib/custom';
import { buildSentenceDeck } from '../lib/deck';
import { useAiConfig, useProgress } from '../lib/storage';
import type { CustomChapter, Slide } from '../types';
import { Reader } from './Reader';

interface NotePanelProps {
  sentenceIndex: number;
  note: string;
  onSave: (sentenceIndex: number, text: string) => Promise<void>;
  onExplain: (sentenceIndex: number) => Promise<void>;
  busy: boolean;
  error: string | null;
  aiReady: boolean;
}

function NotePanel({ sentenceIndex, note, onSave, onExplain, busy, error, aiReady }: NotePanelProps) {
  const [draft, setDraft] = useState(note);
  const [editing, setEditing] = useState(!note);

  useEffect(() => {
    setDraft(note);
    setEditing(!note);
  }, [sentenceIndex, note]);

  return (
    <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] font-medium tracking-[0.22em] text-accent uppercase">Paraphrase</p>
        <div className="flex items-center gap-3">
          {aiReady && (
            <button
              type="button"
              onClick={() => onExplain(sentenceIndex)}
              disabled={busy}
              className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              {busy ? 'Writing…' : note ? 'Regenerate' : 'Explain with AI'}
            </button>
          )}
          {!editing && note && (
            <button type="button" onClick={() => setEditing(true)} className="text-xs text-muted hover:text-ink">
              Edit
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder="Write what this sentence means in your own words…"
            className="mt-3 w-full resize-y rounded-xl border border-line bg-paper p-3 text-base leading-relaxed outline-none focus:border-accent/60 sm:text-sm"
          />
          <div className="mt-2 flex justify-end gap-2">
            {note && (
              <button
                type="button"
                onClick={() => {
                  setDraft(note);
                  setEditing(false);
                }}
                className="rounded-full px-3 py-1.5 text-xs text-muted hover:text-ink"
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              disabled={!draft.trim() || draft.trim() === note}
              onClick={async () => {
                await onSave(sentenceIndex, draft.trim());
                setEditing(false);
              }}
              className="rounded-full bg-accent px-4 py-1.5 text-xs text-white disabled:opacity-40"
            >
              Save
            </button>
          </div>
        </>
      ) : (
        <p className="mt-2 text-[0.98rem] leading-relaxed text-ink/90">{note}</p>
      )}

      {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
      {!aiReady && !note && !editing && (
        <p className="mt-2 text-xs text-muted">Tip: add an AI key in Settings to generate paraphrases automatically.</p>
      )}
    </div>
  );
}

export function CustomReader({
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
  const key = customKey(book, n);
  const storageKey = `custom:${key}`;
  const [chapter, setChapter] = useState<CustomChapter | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [ai] = useAiConfig();
  const [progress, setProgress] = useProgress();
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [batch, setBatch] = useState<{ done: number; total: number } | null>(null);
  const stop = useRef(false);
  const chapterRef = useRef<CustomChapter | null>(null);

  useEffect(() => {
    let alive = true;
    getCustom(key)
      .then((c) => {
        if (!alive) return;
        chapterRef.current = c ?? null;
        setChapter(c ?? null);
        setState(c ? 'ready' : 'missing');
      })
      .catch(() => {
        if (alive) setState('missing');
      });
    return () => {
      alive = false;
    };
  }, [key]);

  const sentences = chapter?.sentences ?? [];
  const deck = useMemo(() => buildSentenceDeck(sentences), [sentences]);
  const aiReady = isAiConfigured(ai);

  const saveNote = useCallback(async (sentenceIndex: number, text: string) => {
    const cur = chapterRef.current;
    if (!cur) return;
    const next: CustomChapter = { ...cur, notes: { ...cur.notes, [sentenceIndex]: text } };
    chapterRef.current = next;
    setChapter(next);
    await putCustom(next);
  }, []);

  const explainOne = useCallback(
    async (sentenceIndex: number) => {
      const cur = chapterRef.current;
      if (!cur) return;
      setBusy(sentenceIndex);
      setError(null);
      try {
        const text = await paraphrase(cur.sentences[sentenceIndex], ai);
        await saveNote(sentenceIndex, text);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setBusy(null);
      }
    },
    [ai, saveNote],
  );

  const explainAll = useCallback(async () => {
    const cur = chapterRef.current;
    if (!cur) return;
    const todo = cur.sentences.map((_, i) => i).filter((i) => !cur.notes[i]);
    if (!todo.length) return;
    stop.current = false;
    setError(null);
    setBatch({ done: 0, total: todo.length });
    for (let k = 0; k < todo.length; k++) {
      if (stop.current) break;
      const i = todo[k];
      setBusy(i);
      try {
        const latest = chapterRef.current!;
        const text = await paraphrase(latest.sentences[i], ai);
        await saveNote(i, text);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
        break;
      }
      setBatch({ done: k + 1, total: todo.length });
    }
    setBusy(null);
    setBatch(null);
  }, [ai, saveNote]);

  if (state === 'loading') {
    return <div className="flex min-h-dvh items-center justify-center text-sm text-muted">Loading…</div>;
  }

  if (state === 'missing' || !chapter) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        <p className="font-serif text-xl">This chapter has not been imported yet</p>
        <button
          type="button"
          onClick={() => navigate(`/copy/${book}/${n}`)}
          className="mt-4 rounded-full bg-accent px-5 py-2 text-sm text-white"
        >
          Import it now
        </button>
      </div>
    );
  }

  const saved = progress[storageKey];
  const missingCount = sentences.filter((_, i) => !chapter.notes[i]).length;

  const headerExtra = batch ? (
    <button
      type="button"
      onClick={() => {
        stop.current = true;
      }}
      className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2 py-1 text-[11px] text-accent-ink"
      title="Stop"
    >
      <Square className="h-3 w-3 fill-current" />
      {batch.done}/{batch.total}
    </button>
  ) : aiReady && missingCount > 0 ? (
    <button
      type="button"
      onClick={explainAll}
      className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2 py-1 text-[11px] text-accent-ink hover:opacity-90"
      title={`Generate paraphrases for ${missingCount} sentences`}
    >
      <Sparkles className="h-3 w-3" />
      <span className="hidden sm:inline">Explain all</span>
      <span>({missingCount})</span>
    </button>
  ) : null;

  return (
    <Reader
      key={storageKey}
      storageKey={storageKey}
      eyebrow="Your copy"
      title={chapter.title}
      deck={deck}
      initialIndex={at ?? saved?.index ?? 0}
      onExit={() => navigate(`/chapter/${chapter.book}/${chapter.n}`)}
      onIndexChange={(index, done) =>
        setProgress((prev) => ({
          ...prev,
          [storageKey]: { index, done: done || prev[storageKey]?.done || false, updatedAt: Date.now() },
        }))
      }
      headerExtra={headerExtra}
      renderExtra={(slide: Slide) =>
        slide.kind === 'sentence' ? (
          <NotePanel
            sentenceIndex={slide.sentenceIndex}
            note={chapter.notes[slide.sentenceIndex] ?? ''}
            onSave={saveNote}
            onExplain={explainOne}
            busy={busy === slide.sentenceIndex}
            error={busy === slide.sentenceIndex || batch ? error : null}
            aiReady={aiReady}
          />
        ) : null
      }
    />
  );
}
