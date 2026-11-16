import { describe, expect, it } from "vitest";

import { contacts } from "./contacts";

describe("contacts", () => {
  it("never stores a complete email address or mailto: link", () => {
    const serialized = JSON.stringify(contacts);
    expect(serialized).not.toContain("@");
    expect(serialized).not.toContain("mailto:");
  });

  it("has one entry per channel", () => {
    expect(contacts.map((contact) => contact.id)).toEqual([
      "email",
      "linkedin",
      "github",
      "discord",
    ]);
  });
});
