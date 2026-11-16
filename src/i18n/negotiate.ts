import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

import { defaultLocale, isLocale, locales, type Locale } from "./config";

interface NegotiateInput {
  cookie?: string | null;
  acceptLanguage?: string | null;
}

/** Picks the locale for a request: valid cookie → Accept-Language → default. Never throws. */
export function negotiateLocale({
  cookie,
  acceptLanguage,
}: NegotiateInput): Locale {
  if (isLocale(cookie)) return cookie;
  if (!acceptLanguage) return defaultLocale;

  const requested = new Negotiator({
    headers: { "accept-language": acceptLanguage },
  }).languages();

  try {
    // "lookup" truncates tags per RFC 4647: zh-Hant-TW → zh-Hant → zh
    const matched = match(requested, locales, defaultLocale, {
      algorithm: "lookup",
    });
    return isLocale(matched) ? matched : defaultLocale;
  } catch {
    // Intl.getCanonicalLocales throws on malformed tags such as "*"
    return defaultLocale;
  }
}
