import type { ReactNode } from 'react';
import { BookOpen, Library, Moon, ScrollText, Settings as SettingsIcon, Sun, Upload } from 'lucide-react';
import type { ThemeName } from '../lib/storage';

const NAV = [
  { to: '/', label: 'Library', icon: Library },
  { to: '/copy', label: 'My copy', icon: Upload },
  { to: '/glossary', label: 'Glossary', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

const THEME_ORDER: ThemeName[] = ['light', 'sepia', 'dark'];
const THEME_LABEL: Record<ThemeName, string> = { light: 'Light', sepia: 'Sepia', dark: 'Dark' };

interface LayoutProps {
  route: string;
  navigate: (to: string) => void;
  theme: ThemeName;
  onCycleTheme: () => void;
  children: ReactNode;
}

export function Layout({ route, navigate, theme, onCycleTheme, children }: LayoutProps) {
  const reading = route.startsWith('/read');
  const isActive = (to: string) => (to === '/' ? route === '/' || route.startsWith('/chapter') : route.startsWith(to));

  if (reading) return <>{children}</>;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/90 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <button type="button" onClick={() => navigate('/')} className="flex items-center gap-2 text-left">
            <ScrollText className="h-4 w-4 text-accent" />
            <span className="font-serif text-base font-medium tracking-tight sm:text-lg">All and Everything</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map(({ to, label, icon: Icon }) => (
              <button
                key={to}
                type="button"
                onClick={() => navigate(to)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive(to) ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:bg-accent-soft/60 hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onCycleTheme}
            className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-ink"
            title="Switch reading theme"
          >
            {theme === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{THEME_LABEL[theme]}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-24 sm:px-6 md:pb-12">{children}</main>

      <footer className="border-t border-line/80 py-6 pb-24 text-center text-xs leading-relaxed text-muted md:pb-6">
        <div className="mx-auto max-w-5xl px-4">
          An independent study aid. The books themselves are under copyright, so this reader contains original
          summaries, themes and paraphrases rather than the text.
        </div>
      </footer>

      {/* Bottom navigation on small screens */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {NAV.map(({ to, label, icon: Icon }) => (
          <button
            key={to}
            type="button"
            onClick={() => navigate(to)}
            className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] ${
              isActive(to) ? 'text-accent' : 'text-muted'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function nextTheme(current: ThemeName): ThemeName {
  return THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
}
