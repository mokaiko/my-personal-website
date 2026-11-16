import { contacts } from "@/content/contacts";
import type { Dictionary } from "@/i18n/types";
import { externalLinkProps } from "@/lib/external-link";

import { contactIcons } from "./icons";

/** Round icon buttons under the avatar. */
export function SocialLinks({
  labels,
}: {
  labels: Dictionary["contact"]["labels"];
}) {
  return (
    <div className="flex justify-center gap-4">
      {contacts.map(({ id, href }) => {
        const Icon = contactIcons[id];
        return (
          <a
            key={id}
            href={href}
            {...externalLinkProps(href)}
            aria-label={labels[id]}
            title={labels[id]}
            className="group rounded-full bg-gray-50 p-3 transition-colors hover:bg-gray-100"
          >
            <Icon className="h-6 w-6 text-gray-800 group-hover:text-gray-900" />
          </a>
        );
      })}
    </div>
  );
}
