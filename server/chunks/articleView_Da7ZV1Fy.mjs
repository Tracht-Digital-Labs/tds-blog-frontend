import { i as topicsOf } from "./interestWeights_wAecoky-.mjs";
import { i as formatPostDate } from "./postMeta_D96gQugp.mjs";
// src/lib/productShortcodes.ts
/** One shortcode paragraph as markdown renders it, with any attributes on `<p>`. */
var SHORTCODE = /<p\b[^>]*>\s*\{\{\s*(?:produkt|product):([a-z0-9-]{2,120})(?:\s+(card|inline|list))?\s*\}\}\s*<\/p>/g;
/** Split rendered HTML into prose parts and product embeds, in order. */
function splitProductShortcodes(html) {
	const parts = [];
	let last = 0;
	for (const match of html.matchAll(SHORTCODE)) {
		const before = html.slice(last, match.index);
		if (before.trim() !== "") parts.push({
			kind: "html",
			html: before
		});
		parts.push({
			kind: "product",
			slug: match[1],
			variant: match[2] ?? "card"
		});
		last = match.index + match[0].length;
	}
	const rest = html.slice(last);
	if (rest.trim() !== "") parts.push({
		kind: "html",
		html: rest
	});
	return parts;
}
/**
* The same HTML without the shortcode paragraphs — for word counts, plain-text
* extracts and the print view, where `{{produkt:…}}` would read as gibberish.
*/
function stripProductShortcodes(html) {
	return html.replace(SHORTCODE, "");
}
// src/lib/articleView.ts
/**
* One entry per slug, preferring the row in `lang`: every post is reachable in
* both languages (authored or machine-translated), so related and prev/next
* list each article once, with the metadata of the page's own language.
*/
function onePerSlug(posts, lang) {
	const bySlug = /* @__PURE__ */ new Map();
	for (const p of posts) if (!bySlug.has(p.slug) || p.lang === lang) bySlug.set(p.slug, p);
	return [...bySlug.values()];
}
/**
* Which language versions of an article search engines may see.
*
* Only a stored row counts. Without one the route still answers, but
* `resolveLocalizedPost` may serve the source language there, so that URL is
* `noindex` and the original names no alternate. The sitemap reads the same rule.
* A slug missing from `posts` altogether (the list failed) stays indexable.
*/
function articleIndexing(posts, slug, lang) {
	const stored = new Set(posts.filter((p) => p.slug === slug).map((p) => p.lang));
	return {
		noindex: stored.size > 0 && !stored.has(lang),
		hasTwin: stored.has("de") && stored.has("en")
	};
}
/** The readable text of the body, for the word count and the graph's `articleBody`. */
function articlePlainText({ blocks, bodyHtml }) {
	if (blocks == null) return stripProductShortcodes(bodyHtml).replace(/<[^>]+>/g, " ");
	return blocks.map((b) => {
		if (b.type === "paragraph" || b.type === "heading" || b.type === "quote" || b.type === "callout") return b.text;
		if (b.type === "list") return b.items.join(" ");
		if (b.type === "code") return b.code;
		return "";
	}).join(" ");
}
/**
* The outside sources the article links to, for the graph's `citation`.
*
* Read off the rendered body, which is the only honest source: every entry is
* a link a reader can see and follow. A markdown post yields them from its
* HTML; a block post from its button blocks, which is where a block article
* puts an outbound link. Capped at ten, de-duplicated, and anything on a
* tracht-digital.de host dropped: citing ourselves is not a source.
*/
function articleCitations({ blocks, bodyHtml }) {
	const external = (blocks != null ? blocks.flatMap((b) => b.type === "button" && b.href ? [b.href] : []) : [...bodyHtml.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1])).filter((href) => {
		try {
			return !new URL(href).hostname.endsWith("tracht-digital.de");
		} catch {
			return false;
		}
	});
	return Array.from(new Set(external)).slice(0, 10);
}
/** The next newer and next older post by publication date; null at either end. */
function chronologicalNeighbours(posts, slug) {
	const ordered = [...posts].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
	const i = ordered.findIndex((p) => p.slug === slug);
	return {
		newer: i > 0 ? ordered[i - 1] : null,
		older: i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : null
	};
}
/**
* When the text last changed, only if that is later than publication: an
* "updated" line on the day of publication is noise, and `dateModified` in the
* markup needs this date on the page to back it.
*/
function laterUpdateLabel(publishedAt, updatedAt, lang) {
	if (!updatedAt || !publishedAt || !(Date.parse(updatedAt) > Date.parse(publishedAt))) return null;
	return formatPostDate(updatedAt, lang);
}
/** The post's category and tags, once each, for the "Für dich" interest count. */
function interestTopics(post) {
	return Array.from(new Set(topicsOf(post)));
}
export { interestTopics as a, splitProductShortcodes as c, chronologicalNeighbours as i, stripProductShortcodes as l, articleIndexing as n, laterUpdateLabel as o, articlePlainText as r, onePerSlug as s, articleCitations as t };
