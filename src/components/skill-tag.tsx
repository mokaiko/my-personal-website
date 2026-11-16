import Image from "next/image";

import type { SkillTag } from "@/content/types";

interface SkillTagBadgeProps {
  tag: SkillTag;
  /** Border and text color classes for the group's accent. */
  className: string;
}

export function SkillTagBadge({ tag, className }: SkillTagBadgeProps) {
  const { icon } = tag;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-sm shadow-xs ${className}`}
    >
      {icon.kind === "emoji" ? (
        <span aria-hidden="true">{icon.value}</span>
      ) : (
        <Image
          src={icon.source.src}
          width={icon.source.width}
          height={icon.source.height}
          sizes="16px"
          unoptimized={icon.unoptimized}
          alt=""
          aria-hidden="true"
          className="h-4 w-4 shrink-0 object-contain"
        />
      )}
      {tag.name}
    </span>
  );
}
