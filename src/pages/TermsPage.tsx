import { ContentPage } from '../components/content/ContentPage';
import { TERMS } from '../content/terms';
import { usePageTitle } from '../hooks/usePageTitle';

export function TermsPage() {
  usePageTitle('Публічна оферта');
  return <ContentPage document={TERMS} />;
}
