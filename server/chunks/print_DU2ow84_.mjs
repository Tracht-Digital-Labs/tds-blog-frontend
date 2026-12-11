import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import { h as createComponent } from "./Layout_CDjt6Gc4.mjs";
import { t as createAstro } from "./compiler_Deu_a2P6.mjs";
import { t as $$PrintDoc } from "./PrintDoc_BOrytDYl.mjs";
import { t as resolveLocalizedPost } from "./localizedPost_DSY19fg2.mjs";
// src/pages/en/[slug]/print.astro
var print_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Print,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.tracht-digital.de");
var $$Print = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Print;
	const { slug } = Astro.params;
	const localized = await resolveLocalizedPost(slug, "en");
	if (!localized) return new Response(null, { status: 404 });
	return renderTemplate`${renderComponent($$result, "PrintDoc", $$PrintDoc, {
		"localized": localized,
		"lang": "en"
	})}`;
}, "/src/pages/en/[slug]/print.astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/en/[slug]/print.astro";
var $$url = "/en/[slug]/print";
// \0virtual:astro:page:src/pages/en/[slug]/print@_@astro
var page = () => print_exports;
export { page };
