import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { readStylesheet } from "./stylesheet";

const src = join(__dirname, "..");
const read = (...parts: string[]) => readFileSync(join(src, ...parts), "utf8");
const css = readStylesheet("global");

describe("holiday seasons (tds-shared seasons)", () => {
  it("decides the season in the browser, before the first paint, and never on bare pages", () => {
    const layout = read("layouts", "Layout.astro");
    expect(layout).toContain("{!bare && <script is:inline set:html={seasonBootScript()} />}");
    expect(layout.indexOf("seasonBootScript()")).toBeLessThan(layout.indexOf("</head>"));
    expect(layout).toMatch(/\{!bare && \(\s*<script>[\s\S]*?mountSeasonEggs\(\);\s*mountSeasonPress\(\{ also: "\.more-cta" \}\);/);
  });

  it("takes the decoration from tds-shared, never a local copy", () => {
    expect(read("styles", "global.css")).toContain('@import "@tracht-digital-labs/tds-shared/styles/seasons.css";');
    expect(css).not.toMatch(/@keyframes\s+[\w-]*season/);
    expect(read("components", "JournalHeader.astro")).toContain("seasonHatMarkup()");
    expect(read("components", "ArticleSidebar.astro")).toContain("seasonHatMarkup()");
    expect(read("components", "JournalFooter.astro")).toMatch(/tds-season-edge-host[\s\S]*seasonEdgeMarkup\(\)/);
  });

  it("puts the particles inside the navy hero, behind its words", () => {
    const hero = read("components", "islands", "HeroSlider.tsx");
    expect(hero).toContain("seasonSceneMarkup({ local: true, sky: true })");
    expect(hero.indexOf('className="hero-season__scene"')).toBeLessThan(hero.indexOf("hero-season__content"));
    expect(css).toMatch(/\.hero-season\s*\{[^}]*isolation:\s*isolate/);
    expect(css).toMatch(/\.hero-season__scene\s*\{[^}]*z-index:\s*0[^}]*pointer-events:\s*none/);
    expect(css).toMatch(/\.hero-season__content\s*\{[^}]*z-index:\s*1/);
  });

  it("keeps the season off paper", () => {
    expect(css).toMatch(/@media print\s*\{[^@]*\.tds-season-scene[^@]*\.tds-season-greeting\s*\{\s*display:\s*none !important/);
  });
});
