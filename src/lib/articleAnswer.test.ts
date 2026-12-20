import { describe, expect, it } from "vitest";

import { faqForSchema, faqOf, fromPrice, relatedProductOf, shortAnswerOf } from "./articleAnswer";

/**
 * The answer blocks render only when the post carries data; an empty or
 * whitespace field must read as "not set", or the page shows an empty box.
 */
describe("answer fields render only with data", () => {
  it("reads an empty or blank short answer as none", () => {
    expect(shortAnswerOf({})).toBeNull();
    expect(shortAnswerOf({ shortAnswer: "   " })).toBeNull();
    expect(shortAnswerOf({ shortAnswer: " Ja, ab 490 €. " })).toBe("Ja, ab 490 €.");
  });

  it("reads an empty related product as none", () => {
    expect(relatedProductOf({ relatedProduct: null })).toBeNull();
    expect(relatedProductOf({ relatedProduct: " " })).toBeNull();
    expect(relatedProductOf({ relatedProduct: "website-check" })).toBe("website-check");
  });

  it("drops FAQ pairs with an empty question or answer", () => {
    expect(
      faqOf({
        faq: [
          { question: "Was kostet es?", answer: "Ab 490 €." },
          { question: " ", answer: "Ohne Frage." },
          { question: "Ohne Antwort?", answer: "" },
        ],
      }),
    ).toEqual([{ q: "Was kostet es?", a: "Ab 490 €." }]);
  });
});

describe("one FAQPage per page", () => {
  const section = {
    heading: "Häufige Fragen",
    html: "<h3>Aus dem Text?</h3><p>Ja.</p>",
  };

  it("takes the editor's FAQ when the post has one", () => {
    expect(faqForSchema({ faq: [{ question: "Aus dem Feld?", answer: "Ja." }] }, [section])).toEqual([
      { q: "Aus dem Feld?", a: "Ja." },
    ]);
  });

  it("falls back to the article's own FAQ section", () => {
    expect(faqForSchema({ faq: [] }, [section])).toEqual([{ q: "Aus dem Text?", a: "Ja." }]);
  });
});

describe("the from-price of a service", () => {
  const offer = (kind: "own" | "affiliate", priceCents: number | null, currency = "EUR") =>
    ({ kind, priceCents, currency }) as never;

  it("is the lowest of our own offers", () => {
    expect(fromPrice({ offers: [offer("own", 99000), offer("own", 49000)] })).toEqual({ cents: 49000, currency: "EUR" });
  });

  it("never counts an affiliate price, which expires after 24 hours", () => {
    expect(fromPrice({ offers: [offer("affiliate", 1000), offer("own", 49000)] })).toEqual({
      cents: 49000,
      currency: "EUR",
    });
    expect(fromPrice({ offers: [offer("affiliate", 1000)] })).toBeNull();
  });

  it("is absent when no own offer carries a price", () => {
    expect(fromPrice({ offers: [offer("own", null)] })).toBeNull();
    expect(fromPrice({ offers: [] })).toBeNull();
  });
});
