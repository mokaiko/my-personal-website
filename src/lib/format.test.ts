import { describe, expect, it } from "vitest";

import { formatDate } from "./format";

describe("formatDate", () => {
  it.each([
    ["ja", "2026年8月26日"],
    ["en", "August 26, 2026"],
    ["zh-CN", "2026年8月26日"],
  ])("formats an ISO date for %s", (lang, expected) => {
    expect(formatDate("2026-08-26", lang)).toBe(expected);
  });

  it("does not shift the day across time zones", () => {
    expect(formatDate("2026-01-01", "en")).toBe("January 1, 2026");
  });

  it("rejects strings that are not YYYY-MM-DD", () => {
    expect(() => formatDate("26/08/2026", "en")).toThrow();
  });
});
