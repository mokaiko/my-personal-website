import { notFound } from "next/navigation";

import { ContactSection } from "@/components/contact-section";
import { ProfileSection } from "@/components/profile-section";
import { ShowcaseSection } from "@/components/showcase-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { certificateGroups } from "@/content/certificates";
import { projectGroups } from "@/content/projects";
import { htmlLang, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <SiteHeader
        name={dict.profile.name}
        locale={lang}
        switcherLabel={dict.ui.languageSwitcher}
      />

      <main className="container mx-auto px-4 pt-24 pb-10">
        <ProfileSection
          profile={dict.profile}
          contactLabels={dict.contact.labels}
        />
        <SkillsSection skills={dict.skills} />
        <ShowcaseSection
          heading={dict.certificates.heading}
          groups={certificateGroups}
          groupTitles={dict.certificates.groups}
          texts={dict.certificates.items}
          labels={dict}
          lang={htmlLang[lang]}
        />
        <ShowcaseSection
          heading={dict.projects.heading}
          groups={projectGroups}
          groupTitles={dict.projects.groups}
          texts={dict.projects.items}
          labels={dict}
          lang={htmlLang[lang]}
        />
        <ContactSection contact={dict.contact} />
      </main>

      <SiteFooter name={dict.profile.name} copyright={dict.footer.copyright} />
    </div>
  );
}
