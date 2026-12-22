/**
 * The blog's hiding places for the season's figures (tds-shared
 * `mountSeasonFinds`, 2026-12-22, asked for: figures hidden everywhere, other
 * ones on every site). Each id marks exactly one element
 * (`data-season-find`); finding all of them, on every page, plays the
 * flurry. Hosts are never links or buttons, never clip, and the marked edge
 * has no text near it.
 */
export const BLOG_FIND_SPOTS = ["article", "tools-promo", "guest-promo", "rss"] as const;
