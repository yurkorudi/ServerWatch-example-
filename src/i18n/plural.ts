/**
 * Picks the right word form for a number.
 *   en: one / other
 *   uk: one (1, 21) / few (2–4, 22–24) / many (5–20, 25…)
 */
export interface PluralForms {
  readonly one: string;
  readonly few?: string;
  readonly many?: string;
  readonly other: string;
}

const rulesCache = new Map<string, Intl.PluralRules>();

function getRules(locale: string): Intl.PluralRules {
  let rules = rulesCache.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    rulesCache.set(locale, rules);
  }
  return rules;
}

export function plural(locale: string, count: number, forms: PluralForms): string {
  const category = getRules(locale).select(count);
  if (category === 'one') return forms.one;
  if (category === 'few') return forms.few ?? forms.other;
  if (category === 'many') return forms.many ?? forms.other;
  return forms.other;
}
