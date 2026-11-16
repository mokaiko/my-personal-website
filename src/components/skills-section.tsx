import { skillGroups } from "@/content/skills";
import type { Dictionary } from "@/i18n/types";

import { SkillTagBadge } from "./skill-tag";

export function SkillsSection({ skills }: { skills: Dictionary["skills"] }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        {skills.heading}
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-indigo-100 bg-linear-to-b from-indigo-50 to-white p-6 shadow-md transition-shadow hover:shadow-lg"
          >
            <h3 className="mb-4 text-lg font-semibold text-indigo-700">
              {skills.groups[group.id]}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <SkillTagBadge key={tag.name} tag={tag} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
