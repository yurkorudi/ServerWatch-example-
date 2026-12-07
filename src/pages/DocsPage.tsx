import { ContentPage } from '../components/content/ContentPage';
import { DOCS } from '../content/docs';
import { useI18n } from '../i18n/I18nProvider';
import { usePageTitle } from '../hooks/usePageTitle';

export function DocsPage() {
  const { m } = useI18n();
  usePageTitle(m.pageTitles.docs);
  return <ContentPage content={DOCS} />;
}
