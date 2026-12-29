import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_B2Fiescb.mjs";
import { w as createComponent } from "./Layout_Iyn51Kna.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { t as $$Article } from "./Article_B-doXEeM.mjs";
import { n as articleIndexing, s as onePerSlug } from "./articleView_Da7ZV1Fy.mjs";
import { b as listAllPosts } from "./cache_D3v9yB2h.mjs";
import { t as resolveLocalizedPost } from "./localizedPost_DjyVekZ-.mjs";
// src/pages/[slug].astro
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
	const localized = await resolveLocalizedPost(slug, "de");
	if (!localized) return new Response(null, { status: 404 });
	const allPosts = await listAllPosts();
	const posts = onePerSlug(allPosts, "de");
	const indexing = articleIndexing(allPosts, slug, "de");
	return renderTemplate`${renderComponent($$result, "Article", $$Article, {
		"localized": localized,
		"lang": "de",
		"posts": posts,
		"indexing": indexing
	})}`;
}, "/src/pages/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/[slug].astro";
var $$url = "/[slug]";
// \0virtual:astro:page:src/pages/[slug]@_@astro
var page = () => _slug__exports;
export { page };
