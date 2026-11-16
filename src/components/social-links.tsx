import { contacts } from "@/content/contacts";
import { externalLinkProps } from "@/lib/external-link";

import { contactIcons } from "./icons";

/** Round icon buttons under the avatar. */
export function SocialLinks() {
  return (
    <div className="flex justify-center gap-4">
      {contacts.map(({ id, label, href }) => {
        const Icon = contactIcons[id];
        return (
          <a
            key={id}
            href={href}
            {...externalLinkProps(href)}
            aria-label={label}
            title={label}
            className="group rounded-full bg-gray-50 p-3 transition-colors hover:bg-gray-100"
          >
            <Icon className="h-6 w-6 text-gray-800 group-hover:text-gray-900" />
          </a>
        );
      })}
    </div>
  );
}
