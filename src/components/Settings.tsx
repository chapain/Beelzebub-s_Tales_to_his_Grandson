import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { useInstall } from '../lib/pwa';
import { clearAllLocalData, useAiConfig, useSettings, type ThemeName } from '../lib/storage';

const THEMES: { id: ThemeName; label: string; swatch: string }[] = [
  { id: 'light', label: 'Light', swatch: '#f7f3ec' },
  { id: 'sepia', label: 'Sepia', swatch: '#f1e7d0' },
  { id: 'dark', label: 'Dark', swatch: '#14110e' },
];

export function Settings() {
  const [settings, setSettings] = useSettings();
  const [ai, setAi] = useAiConfig();
  const [confirmReset, setConfirmReset] = useState(false);
  const { canInstall, installed, ios, install } = useInstall();

  return (
    <div className="mx-auto max-w-2xl">
      <header>
        <p className="text-[11px] font-medium tracking-[0.2em] text-accent uppercase">Settings</p>
        <h1 className="mt-2 font-serif text-3xl">Reading preferences</h1>
      </header>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg">Theme</h2>
        <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSettings((s) => ({ ...s, theme: t.id }))}
              className={`flex min-h-10 items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors sm:px-4 ${
                settings.theme === t.id ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line hover:border-accent/40'
              }`}
            >
              <span className="h-4 w-4 rounded-full border border-line" style={{ background: t.swatch }} />
              {t.label}
            </button>
          ))}
        </div>

        <h2 className="mt-7 font-serif text-lg">Text size</h2>
        <div className="mt-3 flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSettings((s) => ({ ...s, fontSize: n }))}
              className={`h-10 w-10 rounded-full border text-sm transition-colors ${
                settings.fontSize === n ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line hover:border-accent/40'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <label className="mt-7 flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={settings.showParaphrase}
            onChange={(e) => setSettings((s) => ({ ...s, showParaphrase: e.target.checked }))}
            className="mt-1 accent-[var(--c-accent)]"
          />
          <span>
            Show the paraphrase by default
            <span className="block text-xs text-muted">You can always toggle it with the eye button or the P key.</span>
          </span>
        </label>
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg">AI paraphrase for your imported text</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Optional. The built-in chapter guides already include paraphrases. This is only for text you import yourself.
          Your key is kept in this browser and sent only to the endpoint you enter here.
        </p>

        <label className="mt-4 block">
          <span className="text-xs text-muted">Endpoint (OpenAI-compatible chat completions)</span>
          <input
            type="url"
            value={ai.endpoint}
            onChange={(e) => setAi((c) => ({ ...c, endpoint: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
          />
        </label>
        <label className="mt-3 block">
          <span className="text-xs text-muted">Model</span>
          <input
            type="text"
            value={ai.model}
            onChange={(e) => setAi((c) => ({ ...c, model: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
          />
        </label>
        <label className="mt-3 block">
          <span className="text-xs text-muted">API key</span>
          <input
            type="password"
            value={ai.apiKey}
            onChange={(e) => setAi((c) => ({ ...c, apiKey: e.target.value }))}
            placeholder="sk-…"
            autoComplete="off"
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-accent/60 sm:py-2 sm:text-sm"
          />
        </label>
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg">Reset</h2>
        <p className="mt-1 text-sm text-muted">
          Clears reading progress, bookmarks and settings from this browser. Imported chapters are not removed.
        </p>
        {confirmReset ? (
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                clearAllLocalData();
                setConfirmReset(false);
              }}
              className="rounded-full bg-red-600 px-4 py-2 text-sm text-white"
            >
              Yes, reset everything
            </button>
            <button type="button" onClick={() => setConfirmReset(false)} className="text-sm text-muted hover:text-ink">
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-red-400 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
            Reset progress and settings
          </button>
        )}
      </section>

      {canInstall && !installed && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg">Install as an app</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Add the reader to your home screen. It opens full screen and keeps working without a connection.
          </p>
          <button
            type="button"
            onClick={install}
            className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-white"
          >
            <Download className="h-4 w-4" />
            Install
          </button>
        </section>
      )}

      {ios && !installed && !canInstall && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg">Add to your home screen</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            In Safari, tap the Share button and choose “Add to Home Screen”. The reader then opens full screen and works
            without a connection.
          </p>
        </section>
      )}

      <section className="mt-6 hidden rounded-2xl border border-line bg-surface p-5 sm:block">
        <h2 className="font-serif text-lg">Keyboard shortcuts</h2>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          {[
            ['→  Space  J', 'Next slide'],
            ['←  K', 'Previous slide'],
            ['P', 'Show or hide the paraphrase'],
            ['B', 'Bookmark this slide'],
            ['F', 'Focus mode'],
            ['Esc', 'Leave the reader'],
          ].map(([keys, what]) => (
            <div key={keys} className="contents">
              <dt className="text-muted">{keys}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
