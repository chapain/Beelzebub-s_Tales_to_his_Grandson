import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { GLOSSARY, type GlossaryEntry } from '../data/glossary';

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const INDEX = (() => {
  const byAlias = new Map<string, GlossaryEntry>();
  for (const entry of GLOSSARY) {
    for (const alias of [entry.term, ...(entry.aliases ?? [])]) {
      byAlias.set(alias.toLowerCase(), entry);
    }
  }
  const aliases = [...byAlias.keys()].sort((a, b) => b.length - a.length);
  return { byAlias, pattern: new RegExp(`\\b(${aliases.map(escape).join('|')})\\b`, 'gi') };
})();

/** Renders text with glossary terms underlined; clicking one shows its definition. */
export function TermText({ text }: { text: string }) {
  const [active, setActive] = useState<GlossaryEntry | null>(null);

  const parts = useMemo(() => {
    const out: { text: string; entry?: GlossaryEntry }[] = [];
    let last = 0;
    const re = new RegExp(INDEX.pattern.source, 'gi');
    for (let m = re.exec(text); m; m = re.exec(text)) {
      if (m.index > last) out.push({ text: text.slice(last, m.index) });
      out.push({ text: m[0], entry: INDEX.byAlias.get(m[0].toLowerCase()) });
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push({ text: text.slice(last) });
    return out;
  }, [text]);

  return (
    <>
      {parts.map((p, i) =>
        p.entry ? (
          <button
            key={i}
            type="button"
            className="term text-inherit"
            onClick={(e) => {
              e.stopPropagation();
              setActive(p.entry!);
            }}
          >
            {p.text}
          </button>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:items-center sm:pb-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-line bg-surface p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={active.term}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-xl">{active.term}</h3>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-lg p-1 text-muted hover:bg-accent-soft hover:text-accent-ink"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/90">{active.def}</p>
            {active.aliases?.length ? (
              <p className="mt-3 text-xs text-muted">Also written: {active.aliases.join(', ')}</p>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
}
