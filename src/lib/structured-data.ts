import { certificateGroups } from "@/content/certificates";
import { contacts } from "@/content/contacts";
import { projectGroups } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import type { ShowcaseItem } from "@/content/types";
import { htmlLang, locales, type Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { ja } from "@/i18n/dictionaries/ja";
import { zh } from "@/i18n/dictionaries/zh";
import type { Dictionary, ShowcaseText } from "@/i18n/types";

import { summarize } from "./description";
import { canonicalPath, SITE_URL } from "./site";

/** The same id on every language's page, so search engines see one person. */
export const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdNode = Record<string, unknown>;

/** The person's name in every language, without duplicates ("Mo Kaiko", "モウ カイコウ"). */
export const personNames = [
  ...new Set([en, ja, zh].map((dict) => dict.profile.name)),
];

/** The primary link of a card, else its first link. */
export function primaryHref(item: ShowcaseItem<string>): string | undefined {
  const links = item.links ?? [];
  return (links.find((link) => link.primary) ?? links[0])?.href;
}

export function isAppStoreLink(href: string): boolean {
  return new URL(href).host === "apps.apple.com";
}

/** 卡片的「查看网站」链接。 */
function websiteHref(item: ShowcaseItem<string>): string | undefined {
  return item.links?.find(
    (link) => "action" in link.label && link.label.action === "viewWebsite",
  )?.href;
}

/**
 * 给搜索引擎和 AI 的项目地址：一般就是主链接。
 * App Store 上的 app 如果有自己的网站，url 用网站，App Store 放进 installUrl。
 */
export function projectUrls(item: ShowcaseItem<string>): {
  url: string | undefined;
  installUrl?: string;
} {
  const href = primaryHref(item);
  const website =
    href !== undefined && isAppStoreLink(href) ? websiteHref(item) : undefined;
  return website ? { url: website, installUrl: href } : { url: href };
}

function issuerName(item: ShowcaseItem<string>): string | undefined {
  for (const entry of item.meta ?? []) {
    if (entry.label === "issuer" && "value" in entry) return entry.value;
  }
  return undefined;
}

function projectNode(
  item: ShowcaseItem<string>,
  text: ShowcaseText,
  pageUrl: string,
): JsonLdNode {
  const href = primaryHref(item);
  const isIosApp = href !== undefined && isAppStoreLink(href);
  const { url, installUrl } = projectUrls(item);
  return {
    "@type": isIosApp ? "MobileApplication" : "CreativeWork",
    "@id": `${pageUrl}#project-${item.id}`,
    name: text.title,
    description: summarize(text.description),
    ...(url && { url }),
    ...(installUrl && { installUrl }),
    ...(isIosApp && { operatingSystem: "iOS" }),
    author: { "@id": PERSON_ID },
  };
}

/**
 * schema.org data for one language's page: the page, the site, the person it is about,
 * and the projects they made. Rendered as JSON-LD for search engines and AI crawlers.
 */
export function buildProfileJsonLd(
  lang: Locale,
  dict: Dictionary,
  imageUrl: string,
): JsonLdNode {
  const pageUrl = `${SITE_URL}${canonicalPath(lang)}`;
  const { profile } = dict;

  const person: JsonLdNode = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: personNames.filter((name) => name !== profile.name),
    url: pageUrl,
    image: imageUrl,
    jobTitle: [
      profile.position,
      profile.positionBadge.full,
      profile.positionSub,
    ],
    description: profile.bio.join(" "),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shinjuku",
      addressRegion: "Tokyo",
      addressCountry: "JP",
    },
    knowsAbout: skillGroups.flatMap((group) => [
      dict.skills.groups[group.id],
      ...group.tags.map((tag) => tag.name),
    ]),
    hasCredential: certificateGroups.flatMap((group) =>
      group.items.map((item) => {
        const issuer = issuerName(item);
        return {
          "@type": "EducationalOccupationalCredential",
          name: dict.certificates.items[item.id].title,
          credentialCategory: "certificate",
          ...(issuer && {
            recognizedBy: { "@type": "Organization", name: issuer },
          }),
        };
      }),
    ),
    // Profiles elsewhere; the email address is kept out on purpose.
    sameAs: contacts.flatMap((contact) =>
      "href" in contact ? [contact.href] : [],
    ),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile-page`,
        url: pageUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: htmlLang[lang],
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: en.profile.name,
        inLanguage: locales.map((locale) => htmlLang[locale]),
        author: { "@id": PERSON_ID },
      },
      person,
      ...projectGroups.flatMap((group) =>
        group.items.map((item) =>
          projectNode(item, dict.projects.items[item.id], pageUrl),
        ),
      ),
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so the data cannot close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
