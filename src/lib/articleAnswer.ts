/**
 * The answer blocks of an article (Ratgeber · Artikel, 2026-12): a short answer
 * above the text, the matching service with its from-price at the end, and an
 * FAQ. All three are optional per post and language (tds-ext-blog-cms
 * `shortAnswer`, `relatedProduct`, `faq`); a post without them renders as
 * before.
 */
import type { ShopProductRef } from "@tracht-digital-labs/tds-shared/schemas";

import { faqFromSections, type FaqEntry } from "./articleFaq";

export interface AnswerFields {
  shortAnswer?: string | null;
  relatedProduct?: string | null;
  faq?: readonly { question: string; answer: string }[] | null;
}

/** The short answer, or null when the post has none. */
export function shortAnswerOf(post: AnswerFields): string | null {
  const text = post.shortAnswer?.trim() ?? "";
  return text === "" ? null : text;
}

/** The shop slug of the matching service, or null. */
export function relatedProductOf(post: AnswerFields): string | null {
  const slug = post.relatedProduct?.trim() ?? "";
  return slug === "" ? null : slug;
}

/** The FAQ the editor entered for this post, without empty pairs. */
export function faqOf(post: AnswerFields): FaqEntry[] {
  return (post.faq ?? [])
    .map((item) => ({ q: item.question.trim(), a: item.answer.trim() }))
    .filter((item) => item.q !== "" && item.a !== "");
}

/**
 * The questions for `FAQPage`: the FAQ field when the post has one, otherwise
 * the article's own `## Häufige Fragen` section. Never both, so a page carries
 * at most one FAQPage node.
 */
export function faqForSchema(
  post: AnswerFields,
  sections: readonly { heading: string; html: string }[],
): FaqEntry[] {
  const fromField = faqOf(post);
  return fromField.length > 0 ? fromField : faqFromSections(sections);
}

/**
 * The from-price of a service: the lowest price among OUR OWN offers.
 *
 * An own price is ours to state and never goes stale, so it may sit on a cached
 * page. An affiliate price may not (it expires after 24 hours, see
 * `ProductEmbed.astro`), so affiliate offers never count here.
 */
export function fromPrice(product: Pick<ShopProductRef, "offers">): { cents: number; currency: string } | null {
  let best: { cents: number; currency: string } | null = null;
  for (const offer of product.offers) {
    if (offer.kind !== "own" || offer.priceCents === null) continue;
    if (best === null || offer.priceCents < best.cents) {
      best = { cents: offer.priceCents, currency: offer.currency };
    }
  }
  return best;
}
