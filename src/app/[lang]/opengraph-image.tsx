import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { loadGoogleFont } from "@/lib/google-font";
import { SITE_URL } from "@/lib/site";

// Metadata image routes are route handlers, so the layout's generateStaticParams
// does not reach them; list the locales here to prerender one image per language.
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// `alt` must be a static string here; the romanized name reads the same in every locale.
export const alt = "Mo Kaiko";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Noto family per locale so kanji use the right regional glyph forms. */
const fontFamily: Record<Locale, string> = {
  ja: "Noto Sans JP",
  en: "Noto Sans",
  zh: "Noto Sans SC",
};

// Read once at module scope; the images are generated at build time.
const avatar = `data:image/png;base64,${await readFile(
  join(process.cwd(), "src/assets/me.png"),
  "base64",
)}`;
const domain = new URL(SITE_URL).host;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();
  const { profile } = await getDictionary(locale);

  const family = fontFamily[locale];
  const regularText = [profile.positionSub, profile.location, domain].join("");
  const boldText = [
    profile.name,
    profile.position,
    profile.positionBadge.abbr,
  ].join("");
  const [regular, bold] = await Promise.all([
    loadGoogleFont(family, 400, regularText),
    loadGoogleFont(family, 700, boldText),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        fontFamily: family,
      }}
    >
      {/* Same blue as the site header */}
      <div style={{ display: "flex", height: 28, background: "#1e40af" }} />

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
        }}
      >
        <img
          src={avatar}
          alt=""
          width={280}
          height={280}
          style={{
            borderRadius: "50%",
            border: "10px solid #e0e7ff",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 80, fontWeight: 700, color: "#1f2937" }}>
            {profile.name}
          </div>
          {/* Same as the page: main role in the header blue, then the badge pill */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              columnGap: 18,
              rowGap: 8,
            }}
          >
            <div style={{ fontSize: 40, fontWeight: 700, color: "#1e40af" }}>
              {profile.position}
            </div>
            <div
              style={{
                display: "flex",
                padding: "2px 16px",
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1,
                color: "#1d4ed8",
                background: "#eff6ff",
                border: "2px solid #bfdbfe",
                borderRadius: 999,
              }}
            >
              {profile.positionBadge.abbr}
            </div>
          </div>
          <div style={{ fontSize: 28, color: "#4b5563", lineHeight: 1.4 }}>
            {profile.positionSub}
          </div>
          <div style={{ fontSize: 26, color: "#6b7280", marginTop: 8 }}>
            {profile.location}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "0 88px 44px",
          fontSize: 26,
          color: "#6b7280",
        }}
      >
        {domain}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: family, data: regular, weight: 400, style: "normal" },
        { name: family, data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
