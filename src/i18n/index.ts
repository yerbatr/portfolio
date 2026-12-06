import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import kk from './locales/kk.json';
import ru from './locales/ru.json';
import zhCN from './locales/zh-CN.json';

export const resources = {
  en: { translation: en },
  ru: { translation: ru },
  kk: { translation: kk },
  'zh-CN': { translation: zhCN },
} as const;

export type SupportedLocale = keyof typeof resources;

export const localeOptions: ReadonlyArray<{ code: SupportedLocale; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'kk', label: 'Қазақша' },
  { code: 'zh-CN', label: '简体中文' },
];

const storageKey = 'portfolio-language';

export function getInitialLocale(storage?: Pick<Storage, 'getItem'>): SupportedLocale {
  const savedLanguage = storage?.getItem(storageKey);
  return savedLanguage && Object.hasOwn(resources, savedLanguage)
    ? (savedLanguage as SupportedLocale)
    : 'en';
}

const initialLanguage = getInitialLocale(typeof localStorage === 'undefined' ? undefined : localStorage);

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: Object.keys(resources),
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
  initAsync: false,
});

export default i18n;
