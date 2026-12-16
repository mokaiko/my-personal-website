import { skillGroups } from "@/content/skills";
import type { SkillAccent } from "@/content/types";
import type { Dictionary } from "@/i18n/types";

import { SkillTagBadge } from "./skill-tag";

// Tailwind needs complete class names in source, so every accent is spelled out.
const accentStyles: Record<
  SkillAccent,
  { card: string; title: string; tag: string }
> = {
  indigo: {
    card: "border-indigo-100 from-indigo-50",
    title: "text-indigo-700",
    tag: "border-indigo-200 text-indigo-700",
  },
  violet: {
    card: "border-violet-100 from-violet-50",
    title: "text-violet-700",
    tag: "border-violet-200 text-violet-700",
  },
};

export function SkillsSection({ skills }: { skills: Dictionary["skills"] }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        {skills.heading}
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group) => {
          const accent = accentStyles[group.accent];
          return (
            <div
              key={group.id}
              className={`rounded-xl border bg-linear-to-b to-white p-6 shadow-xs transition-shadow hover:shadow-lg ${accent.card}`}
            >
              {/* break-keep: wrap only at spaces, never inside a word such as ブロックチェーン */}
              <h3
                className={`mb-4 text-lg font-semibold text-balance break-keep ${accent.title}`}
              >
                {skills.groups[group.id]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <SkillTagBadge
                    key={tag.name}
                    tag={tag}
                    className={accent.tag}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
