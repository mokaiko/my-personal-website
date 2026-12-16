import Image from "next/image";

import avatar from "@/assets/me.png";
import type { Dictionary } from "@/i18n/types";

import { LocationIcon } from "./icons";
import { SocialLinks } from "./social-links";

export function ProfileSection({
  profile,
  contactLabels,
}: {
  profile: Dictionary["profile"];
  contactLabels: Dictionary["contact"]["labels"];
}) {
  return (
    <section className="mb-16">
      <div className="flex justify-center">
        <div className="flex w-full max-w-4xl flex-col items-center justify-center lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="mb-6 flex shrink-0 flex-col items-center lg:mb-0">
            <Image
              src={avatar}
              alt={profile.name}
              loading="eager"
              sizes="(min-width: 768px) 160px, 128px"
              className="mx-auto mb-6 h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg md:h-40 md:w-40"
            />
            <SocialLinks labels={contactLabels} />
          </div>

          <div className="max-w-2xl flex-1 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              {profile.name}
            </h1>
            {/* Name → roles → location: the roles say who this is, the location is a detail. */}
            {/* The badge flows inline so, when a long role wraps, it stays with the last word. */}
            <p className="mt-4 text-xl font-semibold text-balance text-blue-800 md:text-2xl">
              {profile.position}
              <abbr
                title={profile.positionBadge.full}
                className="ml-2.5 inline-block -translate-y-0.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 align-middle text-sm tracking-wide text-blue-700 no-underline"
              >
                {profile.positionBadge.abbr}
              </abbr>
            </p>
            <p className="mt-1.5 text-lg text-gray-600">
              {profile.positionSub}
            </p>
            <p className="mt-3 flex items-center justify-center text-sm text-gray-500 lg:justify-start">
              <LocationIcon className="mr-1.5 h-4 w-4" />
              {profile.location}
            </p>
            {/* Narrower than the column so a line stays comfortable to read (~36 CJK characters). */}
            <div className="mx-auto mt-6 max-w-xl space-y-3 leading-relaxed text-pretty text-gray-600 lg:mx-0">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
