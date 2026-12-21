import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    fbq?: (command: 'track', event: string) => void;
  }
}

/** Scrolls to the top or to a #section, and reports in-app page views to the Meta Pixel. */
export const useRouteEffects = (): void => {
  const { pathname, hash, key } = useLocation();
  const trackedPath = useRef(pathname);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash, key]);

  useEffect(() => {
    // index.html already reports the first page view.
    if (trackedPath.current === pathname) return;
    trackedPath.current = pathname;
    window.fbq?.('track', 'PageView');
  }, [pathname]);
};
