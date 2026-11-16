import { NextResponse, type NextRequest } from "next/server";

import { LOCALE_COOKIE } from "@/i18n/config";
import { negotiateLocale } from "@/i18n/negotiate";

/**
 * Redirects paths without a locale prefix (e.g. "/") to the best locale:
 * NEXT_LOCALE cookie → Accept-Language → ja.
 * Locale-prefixed pages never reach this function (see `config.matcher`), so they stay fully static.
 * The cookie is written by the language switcher on click, not here: Link prefetches pass
 * through the proxy and would otherwise overwrite it.
 */
export function proxy(request: NextRequest) {
  const locale = negotiateLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const url = request.nextUrl.clone();
  url.pathname =
    url.pathname === "/" ? `/${locale}` : `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Everything except Next internals, API routes, files with an extension and locale-prefixed paths.
    // The locale list must match `locales` in src/i18n/config.ts (enforced by proxy.test.ts).
    "/((?!_next/|_vercel/|api/|(?:ja|en|zh)(?:/|$)|.*\\..*).*)",
  ],
};
