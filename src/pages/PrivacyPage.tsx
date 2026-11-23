import { ContentPage } from '../components/content/ContentPage';
import { PRIVACY } from '../content/privacy';
import { usePageTitle } from '../hooks/usePageTitle';

export function PrivacyPage() {
  usePageTitle('Політика конфіденційності');
  return <ContentPage document={PRIVACY} />;
}
