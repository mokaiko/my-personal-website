import { describe, expect, it } from "vitest";

import { isBulletLine } from "./description";

describe("isBulletLine", () => {
  it.each([
    "✓ EVM architecture and fundamentals",
    "・Upgradable (UUPS pattern)",
    "✓",
  ])("treats %s as a bullet", (line) => {
    expect(isBulletLine(line)).toBe(true);
  });

  it.each([
    "Security systems:",
    "🎓 ETHDenver × Encode Club",
    "",
    " ✓ leading space",
  ])("treats %s as plain text", (line) => {
    expect(isBulletLine(line)).toBe(false);
  });
});
