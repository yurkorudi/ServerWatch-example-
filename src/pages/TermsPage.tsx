import { ContentPage } from '../components/content/ContentPage';
import { TERMS } from '../content/terms';
import { useI18n } from '../i18n/I18nProvider';
import { usePageTitle } from '../hooks/usePageTitle';

export function TermsPage() {
  const { m } = useI18n();
  usePageTitle(m.pageTitles.terms);
  return <ContentPage content={TERMS} />;
}
