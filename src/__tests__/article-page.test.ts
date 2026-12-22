import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readStylesheet } from "./stylesheet";

/**
 * Article page rules from 2026-12-11. None of them fails visibly when it
 * regresses: a language switch that points home still works, a shadow is
 * "just a style", a narrow picture is merely small. So they are pinned here.
 */

const SRC = join(process.cwd(), "src");
const read = (...parts: string[]) => readFileSync(join(SRC, ...parts), "utf8");
/** Assert against code, not against the comments that document the traps. */
const code = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const css = code(readStylesheet("global"));

describe("the language switch", () => {
  it("points at this page's twin in every switch, never at a fixed home", () => {
    for (const file of ["JournalHeader.astro", "ArticleSidebar.astro", "AppChrome.astro"]) {
      const source = read("components", file);
      expect(source, file).toMatch(/href=\{langHrefs\.de\}[^>]*data-locale-link="de"|data-locale-link="de"[^>]*href=\{langHrefs\.de\}/);
      expect(source, file).not.toMatch(/href="\/(en\/)?"[^>]*data-locale-link/);
    }
  });

  it("gets the twin from Layout, the one place that knows the alternate", () => {
    const layout = read("layouts", "Layout.astro");
    expect(layout).toMatch(/const langHrefs = /);
    expect(layout.match(/langHrefs=\{langHrefs\}/g)).toHaveLength(4);
  });
});

describe("no shadows on the journal", () => {
  it("switches the kit's hard offsets off at the token", () => {
    for (const token of ["hard", "hard-sm", "hard-press", "hard-hover", "hard-sm-hover", "inset"]) {
      expect(css).toContain(`--tds-shadow-${token}: none !important`);
    }
  });

  it("casts no shadow of its own", () => {
    expect(css).not.toContain("drop-shadow(");
    expect(css).not.toMatch(/var\(--tds-shadow-ink\)/);
    // A book's page block is drawn with box-shadow lines; it casts nothing.
    const boxShadows = [...css.matchAll(/box-shadow:\s*([^;}]+)/g)].map((m) => m[1]!.trim());
    for (const value of boxShadows) expect(value).toMatch(/^(none( !important)?|var\(--book-stack\))$/);
  });
});

describe("article widths", () => {
  it("runs the article at the page's article width", () => {
    expect(css).toMatch(/\.article-col\s*\{[^}]*max-width:\s*var\(--tds-shell-article\)/);
  });

  it("keeps only body text at the reading measure; header, pictures and closing panels take the full width", () => {
    const measured = css.match(/([^{}]+)\{\s*max-width:\s*var\(--read-w\);/);
    expect(measured).not.toBeNull();
    const selector = measured![1]!;
    expect(selector).toContain(":not(.tds-prose, .article-sec, .article-cover, .article-header)");
    expect(selector).toContain("figure");
    expect(selector).toContain("img:only-child");
    expect(selector).not.toContain("jnl-article-end");
    expect(read("components", "Article.astro")).toContain('class="article-cover ');
    expect(read("components", "article", "ArticleHeader.astro")).toContain('class="article-header ');
  });
});

describe("article chrome", () => {
  it("puts the theme toggle with the reading tools, not in the sidebar", () => {
    expect(read("components", "article", "ReaderTools.astro")).toContain("themeToggleMarkup(");
    expect(read("components", "ArticleSidebar.astro")).not.toContain("themeToggleMarkup");
  });

  it("clips the sidebar's open content while it slides instead of reflowing it", () => {
    expect(css).toMatch(/\.blog-sidebar\s*\{[^}]*overflow:\s*hidden/);
    expect(css).toMatch(/\.blog-sidebar > \.sidebar-hide-collapsed\s*\{[^}]*width:\s*calc\(264px - 2rem\)/);
  });

  it("hangs the sidebar toggle over the edge from outside the clipping aside", () => {
    const sidebar = read("components", "ArticleSidebar.astro");
    const markup = sidebar.slice(sidebar.lastIndexOf("---") + 3);
    const aside = markup.slice(markup.indexOf('<aside class="blog-sidebar'), markup.indexOf("</aside>"));
    expect(aside).not.toBe("");
    expect(markup).toContain('id="sidebar-toggle"');
    expect(aside).not.toContain("sidebar-toggle");
    expect(css).toMatch(/\.sidebar-toggle\s*\{[^}]*position:\s*fixed[^}]*left:\s*calc\(64px - var\(--sidebar-toggle-size\) \/ 2\)/);
    expect(css).toMatch(/\.sidebar-toggle\[aria-expanded="true"\]\s*\{[^}]*left:\s*calc\(264px - var\(--sidebar-toggle-size\) \/ 2\)/);
    expect(css).toMatch(/html\.focus-mode \.sidebar-toggle/);
  });

  it("gives each sidebar list one heading and keeps counts apart from names", () => {
    const sidebar = read("components", "ArticleSidebar.astro");
    expect(sidebar).not.toMatch(/snav-group-head|snav-sub-head/);
    expect(css).toMatch(/\.blog-sidebar a\.snav-item--count\s*\{[^}]*display:\s*flex[^}]*justify-content:\s*space-between/);
  });
});

describe("article shelves", () => {
  it("show at most three books a row", () => {
    expect(css).toMatch(/\.tds-grid-auto\.jnl-mosaic\.jnl-shelf\s*\{[^}]*\(100% - 2 \* var\(--shelf-gap\)\) \/ 3/);
  });
});

describe("the answer blocks (2026-12)", () => {
  const article = code(read("components", "Article.astro"));

  it("renders the short answer and the FAQ only when the post carries them", () => {
    expect(article).toMatch(/\{shortAnswer && <ShortAnswer /);
    expect(article).toMatch(/\{faqItems\.length > 0 && <ArticleFaq /);
  });

  it("puts the matching service where the contact panel was, with that panel as its fallback", () => {
    expect(article).toMatch(/<RelatedService slug=\{relatedProductOf\(post\)\}/);
    expect(article).not.toMatch(/<ArticleContact /);
    expect(code(read("components", "article", "RelatedService.astro"))).toMatch(/<ArticleContact href=\{contactHref\}/);
  });

  it("shows the FAQ as plain text, the same text the FAQPage node carries", () => {
    expect(code(read("components", "article", "ArticleFaq.astro"))).not.toContain("set:html");
  });

  it("takes the from-price from our own offers only, never from an affiliate quote", () => {
    expect(code(read("components", "article", "RelatedService.astro"))).toMatch(/fromPrice\(product\)/);
  });
});
