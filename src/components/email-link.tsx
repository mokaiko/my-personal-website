"use client";

import { useSyncExternalStore, type ComponentProps } from "react";

const subscribe = () => () => {};

interface EmailLinkProps extends Omit<ComponentProps<"a">, "href"> {
  user: string;
  domain: string;
}

/**
 * The full address never appears in the prerendered HTML: the server snapshot has no
 * href, and the mailto: link is assembled in the browser after hydration, so scrapers
 * that only read raw HTML cannot harvest it. Visitors notice no difference.
 */
export function EmailLink({ user, domain, ...props }: EmailLinkProps) {
  const href = useSyncExternalStore(
    subscribe,
    () => `mailto:${user}@${domain}`,
    () => undefined,
  );
  return <a href={href} {...props} />;
}
