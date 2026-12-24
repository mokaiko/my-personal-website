import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, LOCALE_COOKIE } from "@/i18n/config";
import { negotiateLocale } from "@/i18n/negotiate";

/**
 * Redirects paths without a locale prefix (e.g. "/") to the best locale:
 * NEXT_LOCALE cookie → Accept-Language → ja.
 * 例外：根地址 "/" 的结果是日语时不跳转，直接返回日语页面。爬虫不带语言信息，这样它们看到的
 * 根地址就是一个正常页面，和日语页声明的规范网址（见 lib/site.ts 的 canonicalPath）一致。
 * Locale-prefixed pages never reach this function (see `config.matcher`), so they stay fully static.
 * The cookie is written by the language switcher on click, not here: Link prefetches pass
 * through the proxy and would otherwise overwrite it.
 */
export function proxy(request: NextRequest) {
  // Only navigations get a locale. Other requests pass through untouched, e.g. Vercel Web
  // Analytics POSTing page views to /<random-path>/view, a path the matcher cannot know.
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const locale = negotiateLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const url = request.nextUrl.clone();
  const isRoot = url.pathname === "/";
  url.pathname = isRoot ? `/${locale}` : `/${locale}${url.pathname}`;
  return isRoot && locale === defaultLocale
    ? NextResponse.rewrite(url)
    : NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Everything except Next internals, API routes, files with an extension and locale-prefixed paths.
    // The locale list must match `locales` in src/i18n/config.ts (enforced by proxy.test.ts).
    "/((?!_next/|_vercel/|api/|(?:ja|en|zh)(?:/|$)|.*\\..*).*)",
  ],
};
