import { ContentPage } from '../components/content/ContentPage';
import { PRIVACY } from '../content/privacy';
import { useI18n } from '../i18n/I18nProvider';
import { usePageTitle } from '../hooks/usePageTitle';

export function PrivacyPage() {
  const { m } = useI18n();
  usePageTitle(m.pageTitles.privacy);
  return <ContentPage content={PRIVACY} />;
}
