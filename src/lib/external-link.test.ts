import { describe, expect, it } from "vitest";

import { externalLinkProps } from "./external-link";

describe("externalLinkProps", () => {
  it.each(["https://github.com/mokaiko/", "http://example.com"])(
    "opens %s in a new tab",
    (href) => {
      expect(externalLinkProps(href)).toEqual({
        target: "_blank",
        rel: "noopener noreferrer",
      });
    },
  );

  it.each(["mailto:someone@example.com", "/ja", "#top"])(
    "keeps %s in the same tab",
    (href) => {
      expect(externalLinkProps(href)).toEqual({});
    },
  );
});
