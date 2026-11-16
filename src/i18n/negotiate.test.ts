import { describe, expect, it } from "vitest";

import { negotiateLocale } from "./negotiate";

describe("negotiateLocale", () => {
  it("prefers a valid locale cookie over Accept-Language", () => {
    expect(
      negotiateLocale({ cookie: "zh", acceptLanguage: "en-US,en;q=0.9" }),
    ).toBe("zh");
  });

  it("ignores an unsupported cookie value", () => {
    expect(negotiateLocale({ cookie: "fr", acceptLanguage: "en-US" })).toBe(
      "en",
    );
  });

  it.each([
    ["en-US,en;q=0.9", "en"],
    ["ja-JP", "ja"],
    ["zh-CN,zh;q=0.9", "zh"],
    ["zh-TW", "zh"],
    ["zh-Hant-HK", "zh"],
    ["fr-FR,en;q=0.5", "en"],
    ["en;q=0.3,ja;q=0.8", "ja"],
  ])("maps Accept-Language %s to %s", (header, expected) => {
    expect(negotiateLocale({ acceptLanguage: header })).toBe(expected);
  });

  it.each([undefined, null, "", "*", "fr-FR,de;q=0.8", "@@invalid@@"])(
    "falls back to ja for %s",
    (header) => {
      expect(negotiateLocale({ acceptLanguage: header })).toBe("ja");
    },
  );
});
