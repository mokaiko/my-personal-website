import { describe, expect, it } from "vitest";

import { alternateLanguages, SITE_URL } from "./site";

describe("alternateLanguages", () => {
  it("lists paths for every language plus x-default", () => {
    expect(alternateLanguages()).toEqual({
      ja: "/ja",
      en: "/en",
      "zh-CN": "/zh",
      "x-default": "/",
    });
  });

  it("makes them absolute when given the site URL", () => {
    expect(alternateLanguages(SITE_URL)["zh-CN"]).toBe(
      "https://mokaiko.vercel.app/zh",
    );
  });
});
