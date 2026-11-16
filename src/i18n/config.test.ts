import { describe, expect, it } from "vitest";

import { isLocale, locales, switcherOrder } from "./config";

describe("isLocale", () => {
  it.each(["ja", "en", "zh"])("accepts %s", (value) => {
    expect(isLocale(value)).toBe(true);
  });

  it.each(["fr", "zh-CN", "JA", "", undefined, null])("rejects %s", (value) => {
    expect(isLocale(value)).toBe(false);
  });
});

describe("switcherOrder", () => {
  it("lists every locale exactly once", () => {
    expect([...switcherOrder].sort()).toEqual([...locales].sort());
  });
});
