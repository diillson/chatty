// The language of Chatty's own words: menus, notices, dialogs. It follows the
// language set in the system unless the `language` setting names one. Both the
// app and its windows use this module, each resolving the language for itself.

import en from './en';
import pt from './pt';

export type MessageKey = keyof typeof en;
export type Language = 'en' | 'pt';
export type LanguageSetting = 'auto' | Language;

const catalogs: Record<Language, Record<MessageKey, string>> = {en, pt};

/** The languages there are words for, each under its own name. */
export const languages: {code: Language; name: string}[] = [
  {code: 'en', name: 'English'},
  {code: 'pt', name: 'Português'}
];

const isLanguage = (value: unknown): value is Language =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(catalogs, value);

/** What the `language` setting holds, with anything unknown read as `auto`. */
export const languageSetting = (setting: unknown): LanguageSetting => (isLanguage(setting) ? setting : 'auto');

/**
 * The language to use: the one the setting names or, on `auto`, the first of
 * the system's that there are words for. `systemLanguages` holds BCP 47 tags
 * ("pt-BR", "en") by preference.
 */
export const resolveLanguage = (setting: unknown, systemLanguages: readonly string[]): Language => {
  if (isLanguage(setting)) {
    return setting;
  }
  for (const tag of systemLanguages) {
    const language = String(tag).toLowerCase().split(/[-_]/)[0];
    if (isLanguage(language)) {
      return language;
    }
  }
  return 'en';
};

let current: Language = 'en';

export const setLanguage = (language: Language) => {
  current = language;
};

export const getLanguage = (): Language => current;

/** The message under `key` in the current language, with `{0}`, `{1}`… filled in. */
export const t = (key: MessageKey, ...args: (string | number)[]): string =>
  (catalogs[current][key] ?? en[key]).replace(/\{(\d+)\}/g, (_match, index: string) =>
    String(args[Number(index)] ?? '')
  );

export const allCatalogs = catalogs;
