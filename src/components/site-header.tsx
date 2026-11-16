import type { Locale } from "@/i18n/config";

import { LanguageSwitcher } from "./language-switcher";

interface SiteHeaderProps {
  name: string;
  locale: Locale;
  switcherLabel: string;
}

export function SiteHeader({ name, locale, switcherLabel }: SiteHeaderProps) {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-blue-800 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold md:text-2xl">{name}</h1>
        <LanguageSwitcher current={locale} label={switcherLabel} />
      </div>
    </header>
  );
}
