import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * After every navigation:
 *  - with a hash (`/#pricing`, `/docs#deploy`) → smooth-scroll to that element;
 *  - without a hash → jump to the top of the page.
 *
 * `location.key` is part of the deps so clicking the same anchor twice still scrolls.
 */
export function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const targetId = decodeURIComponent(hash.slice(1));
    // Wait one frame so the target page has rendered.
    const frame = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}
