import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import { t as createAstro } from "./compiler_Deu_a2P6.mjs";
import { h as createComponent, t as $$Layout } from "./Layout_CcN52t0D.mjs";
import { t as $$BlogPostCard } from "./BlogPostCard_Cl9xK0Bb.mjs";
import { l as byCategory } from "./cache_CXrCeFEt.mjs";
import { r as categoryDescription } from "./metaDescription_CAuI5Gy6.mjs";
import { a as breadcrumbSchema, c as itemListSchema, d as websiteSchema, i as blogSchema, o as collectionPageSchema, t as asGraph } from "./jsonld_C1pssMwP.mjs";
import { r as categoryAlternate } from "./alternates_-_v4zTpG.mjs";
import { n as siteConfig, t as pageTitle } from "./seo_Bv_4TBaB.mjs";
// src/pages/kategorie/[cat].astro
var _cat__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Cat,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.tracht-digital.de");
var $$Cat = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Cat;
	const cat = Astro.params.cat;
	const group = await byCategory("de", cat);
	if (!group) return new Response(null, { status: 404 });
	const { name, posts } = group;
	const altPath = await categoryAlternate("de", cat);
	const pageUrl = `${siteConfig.url}/kategorie/${cat}`;
	const title = pageTitle(name);
	const description = categoryDescription(name, "de");
	const jsonLd = asGraph(websiteSchema("de"), blogSchema("de"), collectionPageSchema({
		url: pageUrl,
		name: title,
		description,
		lang: "de",
		itemList: itemListSchema(posts.map((p) => `${siteConfig.url}/${p.slug}`))
	}), breadcrumbSchema([{
		name: "Ratgeber",
		url: `${siteConfig.url}/`
	}, {
		name,
		url: pageUrl
	}]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": title,
		"description": description,
		"jsonLd": jsonLd,
		"altUrl": altPath ? new URL(altPath, siteConfig.url).toString() : null
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main"><header class="jnl-band jnl-tone-navy"><div class="tds-shell"><a href="/" class="btn-back"><span aria-hidden="true">←</span> Alle Beiträge</a><p class="section-num mb-4 mt-6">Ratgeber · Kategorie</p><h1 class="display page-title"><span class="accent-italic">${name}</span></h1><p class="marginalia mt-3">${posts.length === 1 ? "Ein Artikel in dieser Kategorie." : `${posts.length} Artikel in dieser Kategorie.`}</p></div></header><section class="jnl-band jnl-tone-tint"><div class="tds-shell"><ul class="jnl-stack jnl-shelf">${posts.map((p) => renderTemplate`${renderComponent($$result, "BlogPostCard", $$BlogPostCard, {
		"slug": p.slug,
		"category": p.category,
		"title": p.title,
		"excerpt": p.excerpt,
		"publishedAt": p.publishedAt,
		"readingMinutes": p.readingMinutes,
		"lang": "de"
	})}`)}</ul></div></section></main>` })}`;
}, "/src/pages/kategorie/[cat].astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/kategorie/[cat].astro";
var $$url = "/kategorie/[cat]";
// \0virtual:astro:page:src/pages/kategorie/[cat]@_@astro
var page = () => _cat__exports;
export { page };
