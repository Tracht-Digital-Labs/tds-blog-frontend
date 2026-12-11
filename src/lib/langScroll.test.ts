import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { placeToY, readPlace, rememberOnLocaleSwitch, restoreAfterLocaleSwitch } from "./langScroll";

/**
 * The reader's place survives a language switch as "section n, this far
 * through it", because the twin's sections are longer or shorter. jsdom lays
 * nothing out, so each landmark gets a fixed box.
 */

function layout(tops: number[], end: number, pageHeight: number) {
  document.body.innerHTML =
    `<div class="article-read">${tops.slice(1).map(() => '<section class="article-sec"></section>').join("")}</div>` +
    '<a data-locale-link="en" href="/en/artikel">EN</a>';
  const box = (top: number, bottom: number) => () => ({ top: top - window.scrollY, bottom: bottom - window.scrollY }) as DOMRect;
  const frame = document.querySelector(".article-read")!;
  frame.getBoundingClientRect = box(tops[0]!, end);
  document.querySelectorAll(".article-sec").forEach((s, i) => (s.getBoundingClientRect = box(tops[i + 1]!, tops[i + 2] ?? end)));
  Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: pageHeight });
}

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { configurable: true, value: y });
}

beforeEach(() => {
  Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  sessionStorage.clear();
  scrollTo(0);
});

afterEach(() => {
  document.body.innerHTML = "";
});

describe("the place in an article", () => {
  it("is the section and how far through it the reader is", () => {
    layout([100, 500, 900], 1300, 3000);
    scrollTo(700);
    expect(readPlace()).toEqual({ kind: "section", index: 1, within: 0.5 });
  });

  it("lands at the same share of the same section in a longer twin", () => {
    layout([100, 600, 1400], 2000, 4000);
    expect(placeToY({ kind: "section", index: 1, within: 0.5 })).toBe(1000);
  });

  it("falls back to the share of the page outside the article", () => {
    layout([100, 500], 900, 3000);
    scrollTo(1500);
    expect(readPlace()).toEqual({ kind: "page", ratio: 0.75 });
    expect(placeToY({ kind: "page", ratio: 0.75 })).toBe(1500);
  });
});

describe("switching language", () => {
  it("stores the place for the twin on the click and restores it there once", () => {
    layout([100, 500, 900], 1300, 3000);
    rememberOnLocaleSwitch();
    scrollTo(700);
    const link = document.querySelector("a")!;
    link.addEventListener("click", (e) => e.preventDefault());
    link.click();
    expect(JSON.parse(sessionStorage.getItem("tds-blog-lang-scroll")!).to).toBe("/en/artikel");

    window.history.replaceState(null, "", "/en/artikel");
    layout([100, 600, 1400], 2000, 4000);
    scrollTo(0);
    restoreAfterLocaleSwitch();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 1000, behavior: "instant" });
    expect(sessionStorage.getItem("tds-blog-lang-scroll")).toBeNull();
    window.history.replaceState(null, "", "/");
  });

  it("ignores a place meant for another page", () => {
    sessionStorage.setItem("tds-blog-lang-scroll", JSON.stringify({ to: "/anderer", at: Date.now(), place: { kind: "page", ratio: 0.5 } }));
    restoreAfterLocaleSwitch();
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});
