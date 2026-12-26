import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_CqbxBXk7.mjs";
import { x as createComponent } from "./Layout_CotvC6OS.mjs";
import { t as createAstro } from "./compiler_DD6ybTs0.mjs";
import { t as $$Article } from "./Article_BTFF9OEO.mjs";
import { n as articleIndexing, s as onePerSlug } from "./articleView_Da7ZV1Fy.mjs";
import { b as listAllPosts } from "./cache_CW3Zlk0E.mjs";
import { t as resolveLocalizedPost } from "./localizedPost_YxgnbtSf.mjs";
// src/pages/en/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.tracht-digital.de");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const localized = await resolveLocalizedPost(slug, "en");
	if (!localized) return new Response(null, { status: 404 });
	const allPosts = await listAllPosts();
	const posts = onePerSlug(allPosts, "en");
	const indexing = articleIndexing(allPosts, slug, "en");
	return renderTemplate`${renderComponent($$result, "Article", $$Article, {
		"localized": localized,
		"lang": "en",
		"posts": posts,
		"indexing": indexing
	})}`;
}, "/src/pages/en/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/en/[slug].astro";
var $$url = "/en/[slug]";
// \0virtual:astro:page:src/pages/en/[slug]@_@astro
var page = () => _slug__exports;
export { page };
