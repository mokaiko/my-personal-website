import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { htmlLang, isLocale, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_URL } from "@/lib/site";

import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    robots: { index: false, follow: false },
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [htmlLang[locale], `/${locale}`]),
        ),
        "x-default": "/",
      },
    },
    // The image itself comes from ./opengraph-image.tsx and is merged in by Next.
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: dict.profile.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => ogLocale[locale]),
    },
    // X falls back to og:image; this makes it use the large preview layout.
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]}>
      <body>
        {children}
        {/* Cookieless page-view counts; only sends data on Vercel production. */}
        <Analytics />
      </body>
    </html>
  );
}
