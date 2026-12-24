import { describe, expect, it } from "vitest";

import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the canonical URL of every language, never /ja", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://mokaiko.com/",
      "https://mokaiko.com/en",
      "https://mokaiko.com/zh",
    ]);
  });
});
