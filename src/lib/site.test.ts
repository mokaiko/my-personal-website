import { describe, expect, it } from "vitest";

import { alternateLanguages, canonicalPath, SITE_URL } from "./site";

describe("canonicalPath", () => {
  it("puts the default language at the root and the others under a prefix", () => {
    expect(canonicalPath("ja")).toBe("/");
    expect(canonicalPath("en")).toBe("/en");
    expect(canonicalPath("zh")).toBe("/zh");
  });
});

describe("alternateLanguages", () => {
  it("lists paths for every language plus x-default", () => {
    expect(alternateLanguages()).toEqual({
      ja: "/",
      en: "/en",
      "zh-CN": "/zh",
      "x-default": "/",
    });
  });

  it("makes them absolute when given the site URL", () => {
    expect(alternateLanguages(SITE_URL)["zh-CN"]).toBe(
      "https://mokaiko.com/zh",
    );
  });
});
