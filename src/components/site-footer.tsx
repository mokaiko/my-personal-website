import { Fragment } from "react";

import { fillTemplate } from "@/lib/template";

import { CopyrightYear } from "./copyright-year";

const BUILD_YEAR = new Date().getFullYear();

interface SiteFooterProps {
  name: string;
  /** Translated template with {year} and {name} placeholders. */
  copyright: string;
}

export function SiteFooter({ name, copyright }: SiteFooterProps) {
  const parts = fillTemplate(copyright, {
    year: <CopyrightYear buildYear={BUILD_YEAR} />,
    name,
  });

  return (
    <footer className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
      <p>
        {parts.map((part, index) => (
          <Fragment key={index}>{part}</Fragment>
        ))}
      </p>
    </footer>
  );
}
