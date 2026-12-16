import { describe, expect, it } from "vitest";

import { projectGroups } from "@/content/projects";
import { en } from "@/i18n/dictionaries/en";
import { ja } from "@/i18n/dictionaries/ja";

import {
  buildProfileJsonLd,
  PERSON_ID,
  serializeJsonLd,
} from "./structured-data";

const IMAGE = "https://mokaiko.vercel.app/_next/static/media/me.png";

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
    expect(page.url).toBe("https://mokaiko.vercel.app/en");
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

  it("never contains the email address", () => {
    expect(serializeJsonLd(data)).not.toContain("gmail");
  });

  it("lists every project, App Store apps as iOS apps by the person", () => {
    const projectCount = projectGroups.flatMap((group) => group.items).length;
    const projects = nodes(data).filter((node) =>
      String(node["@id"]).includes("#project-"),
    );
    expect(projects).toHaveLength(projectCount);

    const app = projects.find(
      (node) =>
        node["@id"] === "https://mokaiko.vercel.app/en#project-gaimenKirikae",
    );
    expect(app).toMatchObject({
      "@type": "MobileApplication",
      operatingSystem: "iOS",
      author: { "@id": PERSON_ID },
    });
    expect(String(app?.url)).toContain("apps.apple.com");
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so the data cannot end the script tag", () => {
    expect(serializeJsonLd({ text: "</script>" })).toBe(
      '{"text":"\\u003c/script>"}',
    );
  });
});
