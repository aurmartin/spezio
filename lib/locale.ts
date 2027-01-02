import { getLocales } from "expo-localization";
import type { Locale } from "expo-localization";

const SUPPORTED_LANGUAGES = ["en", "fr"] as const;

type Language = (typeof SUPPORTED_LANGUAGES)[number];

type SupportedLocale = {
  languageTag: string;
  languageCode: Language;
};

const DEFAULT_LOCALE: SupportedLocale = { languageTag: "en-US", languageCode: "en" };

const getDeviceLocale = (): Locale => getLocales()[0];

const getSupportedLocale = (): SupportedLocale => {
  for (const { languageTag, languageCode } of getLocales()) {
    const language = SUPPORTED_LANGUAGES.find((supported) => supported === languageCode);

    if (language) {
      return { languageTag, languageCode: language };
    }
  }

  return DEFAULT_LOCALE;
};

const getDecimalSeparator = (): string => (1.5).toLocaleString(getDeviceLocale().languageTag).charAt(1);

const formatDate = (date: Date, options?: Intl.DateTimeFormatOptions): string =>
  date.toLocaleDateString(getDeviceLocale().languageTag, options);

export {
  DEFAULT_LOCALE,
  SUPPORTED_LANGUAGES,
  formatDate,
  getDecimalSeparator,
  getDeviceLocale,
  getSupportedLocale,
  type Language,
  type SupportedLocale,
};
