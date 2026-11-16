const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Links that leave the site open in a new tab without exposing window.opener or the referrer. */
export function externalLinkProps(href: string): Partial<typeof NEW_TAB> {
  return /^https?:\/\//i.test(href) ? NEW_TAB : {};
}
