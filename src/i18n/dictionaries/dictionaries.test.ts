import { describe, expect, it } from "vitest";

import type { Dictionary } from "../types";
import { en } from "./en";
import { ja } from "./ja";
import { zh } from "./zh";

const dictionaries: Record<string, Dictionary> = { ja, en, zh };

describe.each(Object.entries(dictionaries))(
  "%s dictionary",
  (_locale, dict) => {
    const items = [
      ...Object.values(dict.certificates.items),
      ...Object.values(dict.projects.items),
    ];

    it("has trimmed, non-empty description lines", () => {
      for (const { description } of items) {
        expect(description.length).toBeGreaterThan(0);
        for (const line of description) {
          expect(line).toBe(line.trim());
          expect(line).not.toBe("");
        }
      }
    });
  },
);

describe("migrated text", () => {
  it("keeps known strings intact", () => {
    expect(ja.profile.name).toBe("モウ カイコウ");
    expect(en.meta.title).toBe("Mo Kaiko's Personal Website");
    expect(en.projects.items.apollo.description).toContain("Security systems:");
    expect(zh.certificates.items.encode.description[0]).toBe(
      "🎓 ETHDenver × Encode Club Solidity 训练营第一期毕业认证",
    );
    expect(ja.projects.items.tokyoChinese.title).toBe("ぽーたぶる中国料理");
  });
});
