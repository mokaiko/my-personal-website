import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";
import { alternateLanguages, canonicalPath, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = alternateLanguages(SITE_URL);
  return locales.map((locale) => ({
    url: `${SITE_URL}${canonicalPath(locale)}`,
    alternates: { languages },
  }));
}
