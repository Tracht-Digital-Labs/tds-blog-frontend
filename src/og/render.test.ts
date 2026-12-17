import { describe, expect, it } from "vitest";
import { renderOgSvg } from "./render";

/** Every glyph satori draws is a <path d="M x y …">; this reads their y. */
function glyphTops(svg: string): number[] {
  return [...svg.matchAll(/<path[^>]*\sd="M\s*[\d.]+[\s,]+([\d.]+)/g)].map((m) => Number(m[1]));
}

describe("the OG card", () => {
  it("draws its footer row inside the 630px card (satori 0.66 is content-box by default)", async () => {
    const svg = await renderOgSvg({
      title: "Warum individuelle Software oft günstiger ist als gedacht",
      category: "Entwicklung",
      publishedAt: "2026-12-01",
      lang: "de",
      author: "Julian Tracht",
    });
    const tops = glyphTops(svg);
    // The footer sits in the bottom band; before boxSizing it was pushed past 630.
    expect(tops.some((y) => y > 500 && y < 630)).toBe(true);
    expect(tops.every((y) => y <= 630)).toBe(true);
  });
});
