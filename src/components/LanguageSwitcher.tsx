import { useTranslation } from 'react-i18next';
import { localeOptions, type SupportedLocale } from '../i18n';

const languageStorageKey = 'portfolio-language';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLanguage = (i18n.resolvedLanguage ?? 'en') as SupportedLocale;

  async function handleLanguageChange(language: SupportedLocale) {
    await i18n.changeLanguage(language);
    window.localStorage.setItem(languageStorageKey, language);
  }

  return (
    <label className="flex items-center gap-2 text-sm text-neutral-300">
      <span>{t('common.language')}</span>
      <select
        aria-label={t('common.language')}
        className="rounded-md border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-sm text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200"
        value={currentLanguage}
        onChange={(event) => void handleLanguageChange(event.currentTarget.value as SupportedLocale)}
      >
        {localeOptions.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
