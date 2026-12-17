import type { ShowcaseGroup } from "@/content/types";
import type { ShowcaseText } from "@/i18n/types";

import { ShowcaseCard, type ShowcaseLabels } from "./showcase-card";
import { ShowcaseLayout } from "./showcase-layout";

interface ShowcaseSectionProps<GroupId extends string, Id extends string> {
  heading: string;
  groups: readonly ShowcaseGroup<GroupId, Id>[];
  groupTitles: Readonly<Record<GroupId, string>>;
  texts: Readonly<Record<Id, ShowcaseText>>;
  labels: ShowcaseLabels;
  /** BCP 47 tag used to format dates. */
  lang: string;
}

/** A section of grouped cards, e.g. certificates (AI / NFT) or projects (edu / life / web3). */
export function ShowcaseSection<GroupId extends string, Id extends string>({
  heading,
  groups,
  groupTitles,
  texts,
  labels,
  lang,
}: ShowcaseSectionProps<GroupId, Id>) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">{heading}</h2>
      <ShowcaseLayout className="flex flex-col gap-10">
        {groups.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-gray-700">
              <span
                className={`inline-block h-4 w-1 rounded-full ${group.barClassName}`}
              />
              {groupTitles[group.id]}
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:auto-rows-[minmax(var(--row-min,0px),auto)] sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <ShowcaseCard
                  key={item.id}
                  item={item}
                  text={texts[item.id]}
                  labels={labels}
                  lang={lang}
                />
              ))}
            </div>
          </div>
        ))}
      </ShowcaseLayout>
    </section>
  );
}
