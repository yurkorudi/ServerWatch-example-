/**
 * Long-form pages (docs, legal) are plain data rendered by <ContentPage />.
 * To edit a page, change the data file — no JSX needed.
 */
export type ContentBlock =
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[]; readonly ordered?: boolean }
  | { readonly kind: 'code'; readonly code: string }
  | { readonly kind: 'note'; readonly text: string };

export interface ContentSection {
  /** Used as the URL anchor: /docs#deploy */
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly ContentBlock[];
}

export interface ContentDocument {
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly updatedAt: string;
  readonly sections: readonly ContentSection[];
}
