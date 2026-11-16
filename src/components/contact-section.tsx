import { contacts } from "@/content/contacts";
import type { ContactId } from "@/content/types";
import type { Dictionary } from "@/i18n/types";
import { externalLinkProps } from "@/lib/external-link";

import { contactIcons } from "./icons";

const iconColor: Record<ContactId, string> = {
  email: "text-gray-700",
  linkedin: "text-blue-600",
  github: "text-gray-800",
  discord: "text-indigo-500",
};

export function ContactSection({
  contact,
}: {
  contact: Dictionary["contact"];
}) {
  return (
    <section className="mx-auto max-w-2xl">
      <h3 className="mb-6 text-center text-2xl font-semibold">
        {contact.heading}
      </h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {contacts.map(({ id, href }) => {
          const Icon = contactIcons[id];
          return (
            <a
              key={id}
              href={href}
              {...externalLinkProps(href)}
              className="flex items-center rounded-lg bg-gray-50 p-4 hover:bg-gray-100"
            >
              <Icon className={`mr-3 h-6 w-6 ${iconColor[id]}`} />
              <span>{contact.labels[id]}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
