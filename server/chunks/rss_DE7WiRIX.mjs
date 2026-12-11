import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import "./compiler_Deu_a2P6.mjs";
import { h as createComponent, t as $$Layout } from "./Layout_CcN52t0D.mjs";
import { t as $$RssInfo } from "./RssInfo_g-xj7E4u.mjs";
import { a as breadcrumbSchema, d as websiteSchema, t as asGraph } from "./jsonld_C1pssMwP.mjs";
import { n as siteConfig } from "./seo_Bv_4TBaB.mjs";
// src/pages/rss.astro
var rss_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Rss,
	file: () => $$file,
	url: () => $$url
});
var $$Rss = createComponent(($$result, $$props, $$slots) => {
	const jsonLd = asGraph(websiteSchema("de"), breadcrumbSchema([{
		name: "Ratgeber",
		url: `${siteConfig.url}/`
	}, {
		name: "RSS",
		url: `${siteConfig.url}/rss`
	}]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "RSS abonnieren | Ratgeber",
		"description": "Den Ratgeber per RSS abonnieren: die Feed-Adresse, empfohlene RSS-Programme und was dich in den Beiträgen erwartet.",
		"jsonLd": jsonLd,
		"lang": "de"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main">${renderComponent($$result, "RssInfo", $$RssInfo, { "lang": "de" })}</main>` })}`;
}, "/src/pages/rss.astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/rss.astro";
var $$url = "/rss";
// \0virtual:astro:page:src/pages/rss@_@astro
var page = () => rss_exports;
export { page };
