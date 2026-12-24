import { describe, expect, it } from "vitest";

import { contacts } from "@/content/contacts";
import { projectGroups } from "@/content/projects";
import type { ShowcaseLink } from "@/content/types";
import { en } from "@/i18n/dictionaries/en";
import { ja } from "@/i18n/dictionaries/ja";

import {
  buildProfileJsonLd,
  PERSON_ID,
  projectUrls,
  serializeJsonLd,
} from "./structured-data";

const IMAGE = "https://mokaiko.com/_next/static/media/me.png";

// contacts 里实际登记的邮箱地址，换邮箱时这些测试会跟着检查新地址
const emailAddresses = contacts.flatMap((contact) =>
  "email" in contact ? [`${contact.email.user}@${contact.email.domain}`] : [],
);

function nodes(data: Record<string, unknown>) {
  return data["@graph"] as Record<string, unknown>[];
}

/** The one node of `type`; fails the test if there is not exactly one. */
function only(data: Record<string, unknown>, type: string) {
  const found = nodes(data).filter((node) => node["@type"] === type);
  expect(found).toHaveLength(1);
  return found[0] as Record<string, unknown>;
}

describe("buildProfileJsonLd", () => {
  const data = buildProfileJsonLd("en", en, IMAGE);

  it("describes a profile page about one person", () => {
    const page = only(data, "ProfilePage");
    expect(page.url).toBe("https://mokaiko.com/en");
    expect(page.inLanguage).toBe("en");
    expect(page.mainEntity).toEqual({ "@id": PERSON_ID });
  });

  it("gives the person their roles, links and other-language names", () => {
    const person = only(data, "Person");
    expect(person["@id"]).toBe(PERSON_ID);
    expect(person.name).toBe("Mo Kaiko");
    expect(person.alternateName).toEqual(["モウ カイコウ"]);
    expect(person.jobTitle).toContain("Forward Deployed Engineer");
    expect(person.image).toBe(IMAGE);
    expect(person.sameAs).toContain("https://github.com/mokaiko/");
    expect(person.sameAs).toContain("https://www.linkedin.com/in/mokaiko/");
  });

  it("uses the page language for names and roles", () => {
    const person = only(buildProfileJsonLd("ja", ja, IMAGE), "Person");
    expect(person.name).toBe("モウ カイコウ");
    expect(person.alternateName).toEqual(["Mo Kaiko"]);
    expect(person.jobTitle).toContain(ja.profile.position);
  });

  it("uses the root URL for the Japanese page, like its canonical link", () => {
    const page = only(buildProfileJsonLd("ja", ja, IMAGE), "ProfilePage");
    expect(page.url).toBe("https://mokaiko.com/");
  });

  it("never contains the email address", () => {
    expect(emailAddresses).toHaveLength(1);
    for (const address of emailAddresses) {
      expect(serializeJsonLd(data)).not.toContain(address);
    }
  });

  it("lists every project, App Store apps as iOS apps by the person", () => {
    const projectCount = projectGroups.flatMap((group) => group.items).length;
    const projects = nodes(data).filter((node) =>
      String(node["@id"]).includes("#project-"),
    );
    expect(projects).toHaveLength(projectCount);

    const app = projects.find(
      (node) => node["@id"] === "https://mokaiko.com/en#project-gaimenKirikae",
    );
    expect(app).toMatchObject({
      "@type": "MobileApplication",
      operatingSystem: "iOS",
      author: { "@id": PERSON_ID },
    });
  });

  it("points an app with its own website there, and installs it from the App Store", () => {
    const app = nodes(data).find(
      (node) => node["@id"] === "https://mokaiko.com/en#project-gaimenKirikae",
    );
    expect(app?.url).toBe("https://gaimen.mokaiko.com/");
    expect(String(app?.installUrl)).toContain("apps.apple.com");
  });
});

describe("projectUrls", () => {
  const APP_STORE = "https://apps.apple.com/jp/app/example/id1";
  const WEBSITE = "https://example.mokaiko.com/";
  const appStore: ShowcaseLink = {
    href: APP_STORE,
    label: { text: "App Store" },
    primary: true,
  };
  const website: ShowcaseLink = {
    href: WEBSITE,
    label: { action: "viewWebsite" },
  };
  const card = (links: ShowcaseLink[]) => ({
    id: "example",
    accent: "rose" as const,
    images: [],
    links,
  });

  it("uses the website of a website card", () => {
    expect(projectUrls(card([{ ...website, primary: true }]))).toEqual({
      url: WEBSITE,
    });
  });

  it("uses an app's own website, with the App Store to install it", () => {
    expect(projectUrls(card([appStore, website]))).toEqual({
      url: WEBSITE,
      installUrl: APP_STORE,
    });
  });

  it("uses the App Store for an app without a website", () => {
    expect(projectUrls(card([appStore]))).toEqual({ url: APP_STORE });
  });

  it("has no url for a card without links", () => {
    expect(projectUrls(card([]))).toEqual({ url: undefined });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so the data cannot end the script tag", () => {
    expect(serializeJsonLd({ text: "</script>" })).toBe(
      '{"text":"\\u003c/script>"}',
    );
  });
});
