import { LANDING_SECTIONS, PATHS, type AppPath } from '../../routes/paths';

/** Every knowledge entry, in the order the FAQ shows them. */
export const KNOWLEDGE_ENTRY_IDS = [
  'what-is',
  'trial',
  'auto-recovery',
  'vps',
  'frameworks',
  'telegram',
  'plans',
  'payment',
  'deploy',
  'connect-server',
  'domains',
  'security',
  'team',
  'support',
] as const;

export type KnowledgeEntryId = (typeof KNOWLEDGE_ENTRY_IDS)[number];

export interface KnowledgeLinkTarget {
  readonly to: AppPath;
  readonly hash?: string;
}

interface EntryMeta {
  /** Show in the landing page FAQ block. */
  readonly showInFaq?: boolean;
  /** Where the assistant's "read more" link leads. */
  readonly link?: KnowledgeLinkTarget;
}

/** Language-neutral part of each entry. */
export const ENTRY_META: Readonly<Record<KnowledgeEntryId, EntryMeta>> = {
  'what-is': { showInFaq: true },
  trial: { showInFaq: true, link: { to: PATHS.home, hash: LANDING_SECTIONS.pricing } },
  'auto-recovery': { showInFaq: true, link: { to: PATHS.home, hash: LANDING_SECTIONS.features } },
  vps: { showInFaq: true },
  frameworks: { showInFaq: true, link: { to: PATHS.docs, hash: 'deploy' } },
  telegram: { showInFaq: true, link: { to: PATHS.docs, hash: 'notifications' } },
  plans: { link: { to: PATHS.home, hash: LANDING_SECTIONS.pricing } },
  payment: { link: { to: PATHS.terms, hash: 'refunds' } },
  deploy: { link: { to: PATHS.docs, hash: 'deploy' } },
  'connect-server': { link: { to: PATHS.docs, hash: 'connect-server' } },
  domains: { link: { to: PATHS.docs, hash: 'domains' } },
  security: { link: { to: PATHS.privacy } },
  team: { link: { to: PATHS.home, hash: LANDING_SECTIONS.pricing } },
  support: { link: { to: PATHS.docs, hash: 'support' } },
};

/** Texts of one entry in one language. */
export interface EntryCopy {
  readonly question: string;
  readonly answer: string;
  /**
   * Lower-case word stems. A user word that *starts with* a stem counts as a hit,
   * so "тариф" matches "тарифи", "тарифів", "тарифом".
   * Generic verbs ("підключ", "connect") may repeat across entries — the noun decides the winner.
   */
  readonly keywords: readonly string[];
  /** Text of the "read more" link, if the entry has one. */
  readonly linkLabel?: string;
}

export type KnowledgeCopy = Readonly<Record<KnowledgeEntryId, EntryCopy>>;
