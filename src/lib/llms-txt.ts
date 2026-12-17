import { certificateGroups } from "@/content/certificates";
import { contacts } from "@/content/contacts";
import { projectGroups } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { locales, type Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { ja } from "@/i18n/dictionaries/ja";
import { zh } from "@/i18n/dictionaries/zh";

import { stripBullet } from "./description";
import { SITE_URL } from "./site";
import { personNames, projectUrls } from "./structured-data";

const pageNames: Record<Locale, string> = {
  en: "English",
  ja: "Japanese (日本語)",
  zh: "Simplified Chinese (简体中文)",
};

/**
 * /llms.txt (https://llmstxt.org): a short Markdown summary of the site for language
 * models, generated from the English dictionary so it never drifts from the page.
 */
export function buildLlmsTxt(): string {
  const { profile } = en;

  const certificates = certificateGroups.flatMap((group) =>
    group.items.map((item) => {
      const details = (item.meta ?? []).flatMap((entry) =>
        entry.label === "issuer" && "value" in entry
          ? [entry.value]
          : entry.label === "issuedAt" && "date" in entry
            ? [entry.date]
            : [],
      );
      const title = en.certificates.items[item.id].title;
      return details.length > 0
        ? `- ${title} (${details.join(", ")})`
        : `- ${title}`;
    }),
  );

  // The whole description, not a summary: the first line, then the rest nested under it.
  const projects = projectGroups.flatMap((group) =>
    group.items.flatMap((item) => {
      const [first, ...rest] = en.projects.items[item.id].description;
      const title = en.projects.items[item.id].title;
      const { url, installUrl } = projectUrls(item);
      const name = url ? `[${title}](${url})` : title;
      return [
        `- ${name}: ${first}`,
        ...rest.map((line) => `  - ${stripBullet(line)}`),
        // 有自己网站的 app：标题链接到网站，App Store 放在最后一行
        ...(installUrl ? [`  - [App Store](${installUrl})`] : []),
      ];
    }),
  );

  const profiles = contacts.flatMap((contact) =>
    "href" in contact
      ? [`- [${en.contact.labels[contact.id]}](${contact.href})`]
      : [],
  );

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.position} (${profile.positionBadge.full}, ${profile.positionBadge.abbr}) and ${profile.positionSub}, based in ${profile.location}.`,
    "",
    ...profile.bio.flatMap((paragraph) => [paragraph, ""]),
    `Also written as ${personNames.filter((name) => name !== profile.name).join(", ")}. Main role in Japanese: ${ja.profile.position}; in Chinese: ${zh.profile.position}.`,
    "",
    "Skills:",
    "",
    ...skillGroups.map(
      (group) =>
        `- ${en.skills.groups[group.id]}: ${group.tags.map((tag) => tag.name).join(", ")}`,
    ),
    "",
    "Certificates:",
    "",
    ...certificates,
    "",
    "## Pages",
    "",
    ...locales.map(
      (locale) =>
        `- [${pageNames[locale]}](${SITE_URL}/${locale}): the full profile, skills, certificates and projects`,
    ),
    "",
    "## Projects",
    "",
    ...projects,
    "",
    "## Profiles",
    "",
    ...profiles,
    "",
  ].join("\n");
}
