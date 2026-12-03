import { useCallback, useEffect, useState } from 'react';

/** Minimal hash router so the app works from any static host without configuration. */
export function useHash() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, '') || '/');

  useEffect(() => {
    const onChange = () => setRoute(window.location.hash.replace(/^#/, '') || '/');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = to.startsWith('#') ? to : `#${to}`;
    if (window.location.hash === next) {
      window.scrollTo({ top: 0 });
      return;
    }
    window.location.hash = next;
    window.scrollTo({ top: 0 });
  }, []);

  return [route, navigate] as const;
}
