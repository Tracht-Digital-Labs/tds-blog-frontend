import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import { h as createComponent } from "./Layout_CcN52t0D.mjs";
import { t as createAstro } from "./compiler_Deu_a2P6.mjs";
import { t as $$Article } from "./Article_D7aiCeGM.mjs";
import { s as onePerSlug, t as resolveLocalizedPost } from "./localizedPost_DaVTIzF-.mjs";
import { b as listAllPosts } from "./cache_CXrCeFEt.mjs";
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
	const posts = onePerSlug(await listAllPosts(), "de");
	return renderTemplate`${renderComponent($$result, "Article", $$Article, {
		"localized": localized,
		"lang": "de",
		"posts": posts
	})}`;
}, "/src/pages/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/[slug].astro";
var $$url = "/[slug]";
// \0virtual:astro:page:src/pages/[slug]@_@astro
var page = () => _slug__exports;
export { page };
