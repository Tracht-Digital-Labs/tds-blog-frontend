import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { authorCredentials } from "./authorCredentials";
import { siteConfig } from "./seo";

describe("the author box (#3 A)", () => {
  it("gives Julian his role, his years in software development and the freelance profile, in both languages", () => {
    const de = authorCredentials(siteConfig.founder.slug, "de")!;
    const en = authorCredentials(siteConfig.founder.slug, "en")!;
    expect(de.line).toContain(`Seit ${siteConfig.founder.careerStartYear} in der Softwareentwicklung`);
    expect(en.line).toContain(`since ${siteConfig.founder.careerStartYear}`);
    expect(de.profile.href).toBe("https://freelance.tracht-digital.de/");
    expect(siteConfig.founder.personId.startsWith(de.profile.href)).toBe(true);
  });

  it("adds nothing for a guest author or a post without one", () => {
    expect(authorCredentials("gast-autorin", "de")).toBeNull();
    expect(authorCredentials(undefined, "en")).toBeNull();
  });

  it("is passed to the author box on the article page", () => {
    expect(readFileSync("src/components/Article.astro", "utf8")).toContain("credentials={authorCredentials(post.author?.slug, lang)}");
  });
});
