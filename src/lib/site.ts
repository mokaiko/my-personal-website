import { htmlLang, locales } from "@/i18n/config";

export const SITE_URL = "https://mokaiko.vercel.app";

/**
 * hreflang targets for every language page plus x-default ("/", which redirects to the
 * visitor's language). Pass SITE_URL for absolute URLs; leave it out for paths.
 */
export function alternateLanguages(base = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [htmlLang[locale], `${base}/${locale}`]),
    ),
    "x-default": `${base}/`,
  };
}
