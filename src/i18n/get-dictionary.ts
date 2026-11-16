import "server-only";

import type { Locale } from "./config";
import type { Dictionary } from "./types";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  ja: () => import("./dictionaries/ja").then((module) => module.ja),
  en: () => import("./dictionaries/en").then((module) => module.en),
  zh: () => import("./dictionaries/zh").then((module) => module.zh),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
