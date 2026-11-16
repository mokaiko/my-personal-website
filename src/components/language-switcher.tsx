"use client";

import Link from "next/link";

import {
  htmlLang,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeLabels,
  switcherOrder,
  type Locale,
} from "@/i18n/config";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

interface LanguageSwitcherProps {
  current: Locale;
  label: string;
}

/** Same look as the old buttons; `replace` + `scroll={false}` keep history and scroll position as before. */
export function LanguageSwitcher({ current, label }: LanguageSwitcherProps) {
  return (
    <nav aria-label={label} className="flex gap-2 rounded-lg bg-blue-700 p-1">
      {switcherOrder.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}`}
            replace
            scroll={false}
            hrefLang={htmlLang[locale]}
            lang={htmlLang[locale]}
            aria-current={active ? "page" : undefined}
            onClick={() => rememberLocale(locale)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition-all duration-200 ${
              active
                ? "bg-white text-blue-800 shadow-xs"
                : "text-blue-100 hover:bg-blue-600 hover:text-white"
            }`}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
