import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import type { Slide } from '../types';
import { useBookmarks, useSettings } from '../lib/storage';
import { TermText } from './TermText';

const SIZES = ['1.05rem', '1.2rem', '1.38rem', '1.6rem', '1.85rem'];

export interface ReaderProps {
  /** Key used for progress and bookmarks. */
  storageKey: string;
  eyebrow: string;
  title: string;
  deck: Slide[];
  themeTitles?: string[];
  initialIndex?: number;
  onExit: () => void;
  onIndexChange: (index: number, done: boolean) => void;
  onNext?: () => void;
  nextLabel?: string;
  /** Extra panel under a slide (used for notes and AI paraphrase on imported text). */
  renderExtra?: (slide: Slide) => ReactNode;
  headerExtra?: ReactNode;
}

export function Reader({
  storageKey,
  eyebrow,
  title,
  deck,
  themeTitles = [],
  initialIndex = 0,
  onExit,
  onIndexChange,
  onNext,
  nextLabel,
  renderExtra,
  headerExtra,
}: ReaderProps) {
  const [index, setIndex] = useState(() => Math.min(Math.max(initialIndex, 0), deck.length));
  const [dir, setDir] = useState<'next' | 'prev'>('next');
  const [settings, setSettings] = useSettings();
  const [bookmarks, setBookmarks] = useBookmarks();
  const [showPlain, setShowPlain] = useState(settings.showParaphrase);
  const [focus, setFocus] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const atEnd = index >= deck.length;
  const slide = atEnd ? undefined : deck[index];
  const bookmarkId = `${storageKey}@${index}`;
  const bookmarked = !atEnd && bookmarks.includes(bookmarkId);

  const move = useCallback(
    (to: number) => {
      const next = Math.min(Math.max(to, 0), deck.length);
      if (next === index) return;
      setDir(next > index ? 'next' : 'prev');
      setIndex(next);
      onIndexChange(next, next >= deck.length);
    },
    [deck.length, index, onIndexChange],
  );

  const go = useCallback((delta: number) => move(index + delta), [index, move]);

  const toggleBookmark = useCallback(() => {
    if (atEnd) return;
    setBookmarks((prev) => (prev.includes(bookmarkId) ? prev.filter((b) => b !== bookmarkId) : [...prev, bookmarkId]));
  }, [atEnd, bookmarkId, setBookmarks]);

  const togglePlain = useCallback(() => {
    const next = !showPlain;
    setShowPlain(next);
    setSettings((s) => ({ ...s, showParaphrase: next }));
  }, [setSettings, showPlain]);

  useEffect(() => {
    scroller.current?.scrollTo?.({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'j':
        case 'l':
          e.preventDefault();
          go(1);
          break;
        case 'ArrowLeft':
        case 'k':
        case 'h':
          e.preventDefault();
          go(-1);
          break;
        case 'p':
          togglePlain();
          break;
        case 'b':
          toggleBookmark();
          break;
        case 'f':
          setFocus((v) => !v);
          break;
        case 'Escape':
          onExit();
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onExit, toggleBookmark, togglePlain]);

  const size = SIZES[Math.min(Math.max(settings.fontSize, 1), SIZES.length) - 1];
  const themeLabel = slide && slide.kind !== 'sentence' ? themeTitles[slide.themeIndex] : undefined;
  const iconButton =
    'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-accent-soft hover:text-accent-ink disabled:opacity-30';

  return (
    <div className="flex h-dvh flex-col bg-paper">
      <header
        className={`flex items-center gap-2 px-3 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] transition-opacity sm:px-6 ${
          focus ? 'opacity-0 hover:opacity-100 focus-within:opacity-100' : ''
        }`}
      >
        <button type="button" onClick={onExit} className={iconButton} aria-label="Back to chapter">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-[10px] font-medium tracking-[0.2em] text-muted uppercase">{eyebrow}</p>
          <p className="truncate font-serif text-sm">{title}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {headerExtra}
          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, fontSize: Math.max(1, s.fontSize - 1) }))}
            disabled={settings.fontSize <= 1}
            className={iconButton}
            aria-label="Smaller text"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, fontSize: Math.min(SIZES.length, s.fontSize + 1) }))}
            disabled={settings.fontSize >= SIZES.length}
            className={iconButton}
            aria-label="Larger text"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={togglePlain}
            className={iconButton}
            aria-label={showPlain ? 'Hide paraphrase' : 'Show paraphrase'}
            title={showPlain ? 'Hide paraphrase (P)' : 'Show paraphrase (P)'}
          >
            {showPlain ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={toggleBookmark}
            className={`${iconButton} ${bookmarked ? 'text-accent' : ''}`}
            aria-label="Bookmark this slide"
            title="Bookmark (B)"
          >
            <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => setFocus((v) => !v)}
            className={`${iconButton} hidden sm:inline-flex`}
            aria-label="Focus mode"
            title="Focus mode (F)"
          >
            {focus ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button type="button" onClick={onExit} className={`${iconButton} hidden sm:inline-flex`} aria-label="Close reader">
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="h-0.5 w-full bg-line">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${deck.length ? (index / deck.length) * 100 : 100}%` }}
        />
      </div>

      <div
        ref={scroller}
        className="flex flex-1 touch-pan-y overflow-y-auto"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="mx-auto flex w-full max-w-3xl items-center px-5 py-10 sm:px-10">
          <div key={index} className={`w-full ${dir === 'next' ? 'animate-slide-next' : 'animate-slide-prev'}`}>
            {slide ? (
              <SlideView
                slide={slide}
                themeTitles={themeTitles}
                size={size}
                showPlain={showPlain}
                onShowPlain={() => setShowPlain(true)}
                renderExtra={renderExtra}
              />
            ) : (
              <div className="mx-auto max-w-md text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-serif text-2xl">End of chapter</h2>
                <p className="mt-2 text-sm text-muted">This chapter is marked as read.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={onExit}
                    className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent/40"
                  >
                    Back to chapter
                  </button>
                  {onNext && (
                    <button
                      type="button"
                      onClick={onNext}
                      className="rounded-full bg-accent px-5 py-2 text-sm text-white transition-transform hover:-translate-y-0.5"
                    >
                      {nextLabel ?? 'Next chapter'}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {!focus && (
        <footer className="flex items-center justify-between gap-3 border-t border-line/70 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent/40 disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <div className="min-w-0 text-center text-[11px] text-muted">
            <span>
              {Math.min(index + 1, deck.length)} / {deck.length}
            </span>
            {themeLabel && <span className="hidden sm:inline"> · {themeLabel}</span>}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white transition-transform hover:-translate-y-0.5"
          >
            <span>{atEnd ? 'Done' : 'Next'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </footer>
      )}
    </div>
  );
}

function SlideView({
  slide,
  themeTitles,
  size,
  showPlain,
  onShowPlain,
  renderExtra,
}: {
  slide: Slide;
  themeTitles: string[];
  size: string;
  showPlain: boolean;
  onShowPlain: () => void;
  renderExtra?: (slide: Slide) => ReactNode;
}) {
  if (slide.kind === 'theme') {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
          Theme {slide.themeIndex + 1} of {themeTitles.length}
        </p>
        <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">{slide.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">{slide.summary}</p>
      </div>
    );
  }

  const text = slide.kind === 'card' ? slide.idea : slide.text;
  const plain = slide.kind === 'card' ? slide.plain : undefined;
  const themeLabel = slide.kind === 'card' ? themeTitles[slide.themeIndex] : undefined;
  // Very long sentences get a smaller size so they still fit on one screen.
  const steps = text.length > 900 ? 2 : text.length > 450 ? 1 : 0;
  const fontSize = steps ? SIZES[Math.max(0, SIZES.indexOf(size) - steps)] : size;

  return (
    <div className="mx-auto max-w-3xl">
      {themeLabel && <p className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">{themeLabel}</p>}
      <p className="mt-4 font-serif leading-[1.55] break-words" style={{ fontSize }}>
        <TermText text={text} />
      </p>

      {plain &&
        (showPlain ? (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
            <p className="text-[10px] font-medium tracking-[0.22em] text-accent uppercase">In plain words</p>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-ink/90">{plain}</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={onShowPlain}
            className="mt-8 inline-flex items-center gap-2 text-sm text-accent hover:underline"
          >
            <Eye className="h-4 w-4" />
            Show the paraphrase
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-muted sm:inline">P</kbd>
          </button>
        ))}

      {renderExtra?.(slide)}
    </div>
  );
}
