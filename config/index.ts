export const CONFIG = {
  languages: {
    supportedLanguages: ["vi", "en"] as const,
    defaultLanguage: "vi" as const,
  },
  paths: {
    languagePaths: {
      vi: "/vi",
      en: "/en",
    },
  },
};

export const LANGUAGES = CONFIG.languages.supportedLanguages;
export const DEFAULT_LANGUAGES = CONFIG.languages.defaultLanguage;
export const LANGUAGES_TO_LOCALE_MAP = {
  vi: "vi",
  en: "en",
};
