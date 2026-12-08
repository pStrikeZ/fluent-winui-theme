import { useFormatLocale } from '../i18n/translation';

// Local adaptation (UPSTREAM.md): Floway reads i18next's language and maps it
// through `localeForLanguage`; the package reads the locale its
// `WinuiStringsProvider` was given.
export const useLocale = (): string => useFormatLocale();
