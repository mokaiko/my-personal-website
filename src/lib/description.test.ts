import { describe, expect, it } from "vitest";

import { isBulletLine, stripBullet, summarize } from "./description";

describe("stripBullet", () => {
  it.each([
    ["・Upgradable (UUPS pattern)", "Upgradable (UUPS pattern)"],
    ["✓ EVM architecture", "EVM architecture"],
    ["Security systems:", "Security systems:"],
  ])("turns %s into %s", (line, expected) => {
    expect(stripBullet(line)).toBe(expected);
  });
});

describe("summarize", () => {
  it.each([
    [
      [
        "An advanced DeFi protocol built on the Metis chain. While it is a fork of Titano, it implements the following unique features:",
      ],
      "An advanced DeFi protocol built on the Metis chain.",
    ],
    [
      ["Built with Next.js and Tailwind CSS."],
      "Built with Next.js and Tailwind CSS.",
    ],
    [
      ["面向日本大学院考生的 AI 学习平台。从零基础开始备考。"],
      "面向日本大学院考生的 AI 学习平台。",
    ],
    [["The following features:"], "The following features"],
    [["No full stop at all"], "No full stop at all"],
    [[], ""],
  ])("summarizes %j as %s", (lines, expected) => {
    expect(summarize(lines)).toBe(expected);
  });
});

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
