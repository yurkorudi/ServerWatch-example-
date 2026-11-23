import { ContentPage } from '../components/content/ContentPage';
import { DOCS } from '../content/docs';
import { usePageTitle } from '../hooks/usePageTitle';

export function DocsPage() {
  usePageTitle('Документація');
  return <ContentPage document={DOCS} />;
}
