import { describe, expect, it } from "vitest";
import { renderMarkdown } from "./marked";
import { inline } from "./renderBlock";

const GO = "https://shop.tracht-digital.de/go/hosting";

describe("affiliate links", () => {
  it.each([
    ["de", "(Anzeige)"],
    ["en", "(Advertisement)"],
  ] as const)("are labelled for readers and qualified for search engines (%s)", async (lang, label) => {
    const expected = `<a href="${GO}" rel="sponsored nofollow noopener">Hosting</a> ${label}`;
    expect(await renderMarkdown(`[Hosting](${GO})`, lang)).toContain(expected);
    expect(inline(`[Hosting](${GO})`, lang)).toBe(expected);
  });

  it("leave every other link alone, the shop's own pages included", async () => {
    const html = await renderMarkdown("[a](https://shop.tracht-digital.de/website-check) [b](https://example.org/go/x)");
    expect(html).toContain('<a href="https://shop.tracht-digital.de/website-check">a</a>');
    expect(html).toContain('<a href="https://example.org/go/x">b</a>');
  });
});

describe("images in the text", () => {
  it("reserve their space and load lazily", async () => {
    const html = await renderMarkdown("![Eine Werkstatt](https://api.test/content/blog-media/abc?size=1200x800)");
    expect(html).toContain(
      '<img src="https://api.test/content/blog-media/abc?size=1200x800" alt="Eine Werkstatt" width="1200" height="800" loading="lazy" decoding="async">',
    );
  });

  it.each([
    ["de", "KI-Bild"],
    ["en", "AI image"],
  ] as const)("say on the picture that it was made with AI (%s)", async (lang, label) => {
    const url = "https://api.test/content/blog-media/abc?size=1200x800";
    const html = await renderMarkdown(`![Halle](${url}&ai=1)`, lang);
    expect(html).toMatch(new RegExp(`<span class="ai-image"><img [^>]+><span class="ai-image__label">${label}</span></span>`));
    expect(html).toContain('width="1200" height="800"');
    expect(await renderMarkdown(`![Halle](${url})`, lang)).not.toContain("ai-image");
  });

  it("keep a description inside its attribute", async () => {
    const html = await renderMarkdown('![Ein "Zitat" <b>](https://api.test/a.png)');
    expect(html).not.toContain("<b>");
    expect(html).toContain('alt="Ein &quot;Zitat&quot; &lt;b&gt;"');
  });
});
