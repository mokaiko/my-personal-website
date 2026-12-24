import { defaultLocale, htmlLang, locales, type Locale } from "@/i18n/config";

export const SITE_URL = "https://mokaiko.com";

/**
 * 各语言页面对外声明的规范路径。默认语言（日语）用根地址 "/"：proxy.ts 会在那里直接返回
 * 日语页面，Google 也是以根地址收录的。/ja 仍然可以打开，只是不作为规范网址。
 */
export function canonicalPath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

/**
 * hreflang targets for every language page plus x-default ("/", which picks the
 * visitor's language). Pass SITE_URL for absolute URLs; leave it out for paths.
 */
export function alternateLanguages(base = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [
        htmlLang[locale],
        `${base}${canonicalPath(locale)}`,
      ]),
    ),
    "x-default": `${base}/`,
  };
}
