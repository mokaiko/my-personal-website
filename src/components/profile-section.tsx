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
            <div className="mb-8">
              <h1 className="mb-4 text-4xl font-bold">{profile.name}</h1>
              <p className="mb-6 flex items-center justify-center text-lg text-gray-500 lg:justify-start">
                <LocationIcon className="mr-2 h-5 w-5" />
                {profile.location}
              </p>
              <p className="mb-1 text-xl text-gray-600">{profile.position}</p>
              <p className="mb-2 text-xl text-gray-600">
                {profile.positionSub}
              </p>
            </div>
            <p className="leading-relaxed text-gray-700">{profile.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
