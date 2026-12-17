import { describe, expect, it } from "vitest";

import { contacts } from "@/content/contacts";

import { buildLlmsTxt } from "./llms-txt";

// contacts 里实际登记的邮箱地址，换邮箱时这些测试会跟着检查新地址
const emailAddresses = contacts.flatMap((contact) =>
  "email" in contact ? [`${contact.email.user}@${contact.email.domain}`] : [],
);

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt();
  const lines = text.split("\n");

  it("starts with the name and a one-line summary, as llmstxt.org specifies", () => {
    expect(lines[0]).toBe("# Mo Kaiko");
    expect(lines[2]).toMatch(
      /^> Applied AI Engineer \(Forward Deployed Engineer, FDE\)/,
    );
  });

  it("uses only H2 sections after the title", () => {
    const headings = lines.filter((line) => line.startsWith("#"));
    expect(headings[0]).toBe("# Mo Kaiko");
    for (const heading of headings.slice(1)) expect(heading).toMatch(/^## /);
  });

  it("links every language page", () => {
    for (const locale of ["en", "ja", "zh"]) {
      expect(text).toContain(`(https://mokaiko.com/${locale})`);
    }
  });

  it("names the person and the main role in Japanese and Chinese too", () => {
    expect(text).toContain("モウ カイコウ");
    expect(text).toContain("AI 導入・開発エンジニア");
    expect(text).toContain("AI 导入与开发工程师");
  });

  it("links an app to its own website, with the App Store below it", () => {
    expect(text).toContain("](https://gaimen.mokaiko.com/): ");
    expect(text).toContain(
      "  - [App Store](https://apps.apple.com/jp/app/%E5%A4%96%E5%85%8D%E5%88%87%E6%9B%BF/id6844368329)",
    );
  });

  it("links a website project to its website", () => {
    expect(text).toContain("](https://nyushi.mokaiko.com/): ");
  });

  it("never contains the email address", () => {
    expect(emailAddresses).toHaveLength(1);
    for (const address of emailAddresses) expect(text).not.toContain(address);
  });
});
