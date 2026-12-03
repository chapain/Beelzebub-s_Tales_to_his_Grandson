import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';

export function Glossary() {
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const entries = GLOSSARY.filter(
      (g) =>
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q) ||
        (g.aliases ?? []).some((a) => a.toLowerCase().includes(q)),
    ).sort((a, b) => a.term.localeCompare(b.term));
    const map = new Map<string, typeof entries>();
    for (const e of entries) {
      const letter = e.term[0].toUpperCase();
      map.set(letter, [...(map.get(letter) ?? []), e]);
    }
    return [...map.entries()];
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <p className="text-[11px] font-medium tracking-[0.2em] text-accent uppercase">Glossary</p>
        <h1 className="mt-2 font-serif text-3xl">Words and names</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Gurdjieff uses many invented or unusual terms. These are plain-language definitions written for this reader.
          In the reader, terms with an entry are underlined: select one to see its meaning.
        </p>
      </header>

      <label className="relative mt-6 block">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms…"
          className="w-full rounded-full border border-line bg-surface py-2.5 pr-4 pl-9 text-base outline-none placeholder:text-muted focus:border-accent/60 sm:py-2 sm:text-sm"
        />
      </label>

      {groups.length === 0 && <p className="mt-6 text-sm text-muted">No terms match “{query}”.</p>}

      <div className="mt-8 space-y-8">
        {groups.map(([letter, entries]) => (
          <section key={letter}>
            <h2 className="font-serif text-lg text-accent">{letter}</h2>
            <dl className="mt-2 divide-y divide-line rounded-2xl border border-line bg-surface">
              {entries.map((g) => (
                <div key={g.term} className="px-4 py-3.5">
                  <dt className="font-serif text-base">
                    {g.term}
                    {g.aliases?.length ? (
                      <span className="ml-2 font-sans text-xs text-muted">{g.aliases.join(', ')}</span>
                    ) : null}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink/90">{g.def}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
