import { describe, expect, it } from "vitest";

import { planClamp } from "./row-fill";

// text-sm leading-relaxed：14px × 1.625
const LINE = 22.75;
const TOGGLE = 26;

describe("planClamp", () => {
  it("keeps the base clamp when the card has no extra room", () => {
    expect(
      planClamp({
        space: 6 * LINE + TOGGLE,
        fullHeight: 12 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "base" });
  });

  it("shows as many whole lines as fit above the toggle when a neighbour stretches the row", () => {
    expect(
      planClamp({
        space: 300,
        fullHeight: 20 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "lines", lines: 12 }); // (300 - 26) / 22.75 = 12.04
  });

  it("shows the whole text and drops the toggle when it all fits", () => {
    expect(
      planClamp({
        space: 300,
        fullHeight: 10 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "all" });
  });

  it("shows the whole text when it is shorter than the base clamp", () => {
    expect(
      planClamp({
        space: 3 * LINE + TOGGLE,
        fullHeight: 3 * LINE,
        baseHeight: 3 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "all" });
  });

  it("uses the toggle's room for the last line instead of a toggle that would reveal only that line", () => {
    expect(
      planClamp({
        space: 6 * LINE + TOGGLE,
        fullHeight: 7 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "all" });
  });

  it("never clamps below the base when the toggle was hidden during measuring", () => {
    // 这一行里最高的卡片，测量时「展开全文」是隐藏的：还没有它的位置，
    // 所以保持默认行数，让这一行长高到能放下「展开全文」。
    expect(
      planClamp({
        space: 6 * LINE,
        fullHeight: 12 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "base" });
  });

  it("tolerates sub-pixel rounding in the measurements", () => {
    expect(
      planClamp({
        space: 8 * LINE + TOGGLE - 0.4,
        fullHeight: 20 * LINE,
        baseHeight: 6 * LINE,
        toggleHeight: TOGGLE,
        lineHeight: LINE,
      }),
    ).toEqual({ kind: "lines", lines: 8 });
  });
});
