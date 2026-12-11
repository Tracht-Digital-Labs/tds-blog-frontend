import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import "./compiler_Deu_a2P6.mjs";
import { h as createComponent, t as $$Layout } from "./Layout_CcN52t0D.mjs";
import { t as $$GuestPostPage } from "./GuestPostPage_DqXWq7L1.mjs";
import { a as breadcrumbSchema, d as websiteSchema, t as asGraph } from "./jsonld_C1pssMwP.mjs";
import { a as GUEST_POST_PATH } from "./sitemapExclusions_DMIv5etG.mjs";
import { n as siteConfig, t as pageTitle } from "./seo_Bv_4TBaB.mjs";
// src/pages/gastbeitrag.astro
var gastbeitrag_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Gastbeitrag,
	file: () => $$file,
	url: () => $$url
});
var $$Gastbeitrag = createComponent(($$result, $$props, $$slots) => {
	const jsonLd = asGraph(websiteSchema("de"), breadcrumbSchema([{
		name: "Ratgeber",
		url: `${siteConfig.url}/`
	}, {
		name: "Gastbeitrag",
		url: `${siteConfig.url}${GUEST_POST_PATH.de}`
	}]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": pageTitle("Gastbeitrag schreiben"),
		"description": "Gastbeitrag im Ratgeber für KMU schreiben: Regeln, Ablauf und Formular für Ihren Themenvorschlag, mit eigenem Autorenprofil und Link.",
		"jsonLd": jsonLd,
		"lang": "de",
		"altUrl": `${siteConfig.url}${GUEST_POST_PATH.en}`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main">${renderComponent($$result, "GuestPostPage", $$GuestPostPage, { "lang": "de" })}</main>` })}`;
}, "/src/pages/gastbeitrag.astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/gastbeitrag.astro";
var $$url = "/gastbeitrag";
// \0virtual:astro:page:src/pages/gastbeitrag@_@astro
var page = () => gastbeitrag_exports;
export { page };
