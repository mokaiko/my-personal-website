import type { ComponentProps } from "react";

import type { Contact } from "@/content/types";
import { externalLinkProps } from "@/lib/external-link";

import { EmailLink } from "./email-link";

type ContactLinkProps = Omit<ComponentProps<"a">, "href"> & {
  contact: Contact;
};

/** A link to one contact channel; the email address is only assembled in the browser. */
export function ContactLink({ contact, ...props }: ContactLinkProps) {
  if ("email" in contact) {
    return (
      <EmailLink
        user={contact.email.user}
        domain={contact.email.domain}
        {...props}
      />
    );
  }
  return (
    <a href={contact.href} {...externalLinkProps(contact.href)} {...props} />
  );
}
