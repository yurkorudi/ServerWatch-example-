import { LOCALES, LOCALE_LABELS } from '../../i18n/locales';
import { useI18n } from '../../i18n/I18nProvider';

export function LanguageSwitcher() {
  const { locale, setLocale, m } = useI18n();

  return (
    <div role="radiogroup" aria-label={m.nav.language} className="inline-flex rounded-lg border border-line bg-surface p-0.5">
      {LOCALES.map((option) => {
        const isActive = option === locale;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isActive}
            lang={option}
            onClick={() => setLocale(option)}
            className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
              isActive ? 'bg-accent text-black' : 'text-muted hover:text-ink'
            }`}
          >
            {LOCALE_LABELS[option]}
          </button>
        );
      })}
    </div>
  );
}
