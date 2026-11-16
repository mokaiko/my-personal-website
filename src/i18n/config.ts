export const locales = ["ja", "en", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ja";

/** BCP 47 tags for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = {
  ja: "ja",
  en: "en",
  zh: "zh-CN",
};

/** Open Graph locale tags (language_TERRITORY). */
export const ogLocale: Record<Locale, string> = {
  ja: "ja_JP",
  en: "en_US",
  zh: "zh_CN",
};

/** Text on the language switcher buttons. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  zh: "中文",
  ja: "日本語",
};

/** Button order in the switcher; independent of the order of `locales`. */
export const switcherOrder: readonly Locale[] = ["en", "zh", "ja"];

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string | null | undefined): value is Locale {
  return value != null && (locales as readonly string[]).includes(value);
}
