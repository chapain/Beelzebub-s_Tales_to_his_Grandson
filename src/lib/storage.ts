import { useCallback, useEffect, useState } from 'react';
import type { Progress } from '../types';

const PREFIX = 'aae:';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage unavailable or full: the app still works, it just won't remember */
  }
}

const listeners = new Set<() => void>();

/** localStorage-backed state that stays in sync across components and tabs. */
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => read(key, initial));

  useEffect(() => {
    const sync = () => setValue(read(key, initial));
    listeners.add(sync);
    window.addEventListener('storage', sync);
    return () => {
      listeners.delete(sync);
      window.removeEventListener('storage', sync);
    };
    // `initial` is only used when nothing is stored yet.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = read(key, initial);
      const resolved = typeof next === 'function' ? (next as (prev: T) => T)(current) : next;
      write(key, resolved);
      setValue(resolved);
      listeners.forEach((fn) => fn());
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );

  return [value, update] as const;
}

export type ThemeName = 'light' | 'sepia' | 'dark';

export interface Settings {
  theme: ThemeName;
  /** Reading size, 1 (smallest) to 5 (largest). */
  fontSize: number;
  /** Whether the paraphrase is visible by default. */
  showParaphrase: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'light',
  fontSize: 3,
  showParaphrase: true,
};

export function useSettings() {
  return useLocalState<Settings>('settings', DEFAULT_SETTINGS);
}

export function useProgress() {
  return useLocalState<Record<string, Progress>>('progress', {});
}

export function useBookmarks() {
  return useLocalState<string[]>('bookmarks', []);
}

export interface AiConfig {
  endpoint: string;
  model: string;
  apiKey: string;
}

export const DEFAULT_AI: AiConfig = {
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o-mini',
  apiKey: '',
};

export function useAiConfig() {
  return useLocalState<AiConfig>('ai', DEFAULT_AI);
}

export function clearAllLocalData() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}
