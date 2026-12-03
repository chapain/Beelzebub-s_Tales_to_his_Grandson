import { useEffect } from 'react';
import { ChapterReader } from './components/ChapterReader';
import { ChapterView } from './components/ChapterView';
import { CustomPage } from './components/CustomPage';
import { CustomReader } from './components/CustomReader';
import { Glossary } from './components/Glossary';
import { Layout, nextTheme } from './components/Layout';
import { Library } from './components/Library';
import { Settings } from './components/Settings';
import { useSettings } from './lib/storage';
import { useHash } from './lib/useHash';

export default function App() {
  const [route, navigate] = useHash();
  const [settings, setSettings] = useSettings();

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
    // Match the status bar / app chrome to the reading theme.
    const paper = window.getComputedStyle(document.documentElement).getPropertyValue('--c-paper').trim();
    if (paper) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper);
  }, [settings.theme]);

  const [pathPart, queryPart] = route.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const atParam = queryPart ? Number(new URLSearchParams(queryPart).get('at')) : NaN;
  const at = Number.isFinite(atParam) ? atParam : undefined;

  let page;
  if (parts[0] === 'chapter') {
    page = <ChapterView key={pathPart} book={parts[1] ?? ''} n={Number(parts[2])} navigate={navigate} />;
  } else if (parts[0] === 'read' && parts[1] === 'custom') {
    page = <CustomReader key={pathPart} book={parts[2] ?? ''} n={Number(parts[3])} at={at} navigate={navigate} />;
  } else if (parts[0] === 'read') {
    page = <ChapterReader key={pathPart} book={parts[1] ?? ''} n={Number(parts[2])} at={at} navigate={navigate} />;
  } else if (parts[0] === 'copy') {
    page = (
      <CustomPage
        key={pathPart}
        prefillBook={parts[1]}
        prefillN={parts[2] ? Number(parts[2]) : undefined}
        navigate={navigate}
      />
    );
  } else if (parts[0] === 'glossary') {
    page = <Glossary />;
  } else if (parts[0] === 'settings') {
    page = <Settings />;
  } else {
    page = <Library navigate={navigate} />;
  }

  return (
    <Layout
      route={pathPart}
      navigate={navigate}
      theme={settings.theme}
      onCycleTheme={() => setSettings((s) => ({ ...s, theme: nextTheme(s.theme) }))}
    >
      {page}
    </Layout>
  );
}
