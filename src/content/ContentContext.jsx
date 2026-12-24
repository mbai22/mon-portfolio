import { useEffect, useMemo, useState } from 'react';
import { ContentContext, fetchRemoteContent, mergeContent } from './store';

// Blog pages come with the edited articles already in the HTML (public/api/page.php)
const embedded = () => (typeof window !== 'undefined' && window.__CONTENT__) || null;

export function ContentProvider({ children }) {
  const [remote, setRemote] = useState(embedded);
  const [loaded, setLoaded] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetchRemoteContent()
      .then((data) => { if (!cancelled) setRemote(data); })
      .catch(() => { /* keep defaults */ })
      .finally(() => { if (!cancelled) setLoaded(true); });
    return () => { cancelled = true; };
  }, [version]);

  const value = useMemo(() => ({
    content: mergeContent(remote),
    // sections saved from /admin (they replace the built-in content and its translations)
    customized: new Set(Object.keys(remote || {})),
    loaded,
    reload: () => setVersion((v) => v + 1),
  }), [remote, loaded]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
