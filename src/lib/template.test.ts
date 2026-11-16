import { describe, expect, it } from "vitest";

import { fillTemplate } from "./template";

describe("fillTemplate", () => {
  it("replaces placeholders and keeps the text around them", () => {
    expect(
      fillTemplate("© {year} {name}. All rights reserved.", {
        year: 2026,
        name: "Mo Kaiko",
      }),
    ).toEqual(["© ", 2026, " ", "Mo Kaiko", ". All rights reserved."]);
  });

  it("keeps non-string values as they are", () => {
    const node = { type: "span" };
    expect(fillTemplate("{a}!", { a: node })).toEqual([node, "!"]);
  });

  it("returns the text unchanged when there are no placeholders", () => {
    expect(fillTemplate("plain", {})).toEqual(["plain"]);
  });

  it("throws on a placeholder without a value", () => {
    expect(() => fillTemplate("{missing}", {})).toThrow("{missing}");
  });
});
