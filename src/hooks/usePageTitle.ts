import { useEffect } from 'react';
import { BRAND } from '../config/brand';

const APP_NAME = BRAND.name;

/** Sets `document.title` while the page is mounted and restores it afterwards. */
export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = pageTitle ? `${pageTitle} — ${APP_NAME}` : previous;
    return () => {
      document.title = previous;
    };
  }, [pageTitle]);
}
