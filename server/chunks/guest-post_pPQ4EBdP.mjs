import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import "./compiler_Deu_a2P6.mjs";
import { h as createComponent, t as $$Layout } from "./Layout_CcN52t0D.mjs";
import { t as $$GuestPostPage } from "./GuestPostPage_DqXWq7L1.mjs";
import { a as breadcrumbSchema, d as websiteSchema, t as asGraph } from "./jsonld_C1pssMwP.mjs";
import { a as GUEST_POST_PATH } from "./sitemapExclusions_DMIv5etG.mjs";
import { n as siteConfig, t as pageTitle } from "./seo_Bv_4TBaB.mjs";
// src/pages/en/guest-post.astro
var guest_post_exports = /* @__PURE__ */ __exportAll({
	default: () => $$GuestPost,
	file: () => $$file,
	url: () => $$url
});
var $$GuestPost = createComponent(($$result, $$props, $$slots) => {
	const jsonLd = asGraph(websiteSchema("en"), breadcrumbSchema([{
		name: "Ratgeber",
		url: `${siteConfig.url}/en/`
	}, {
		name: "Guest post",
		url: `${siteConfig.url}${GUEST_POST_PATH.en}`
	}]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": pageTitle("Write a guest post"),
		"description": "Write a guest post for the Ratgeber for SMEs: rules, process and the form for your topic proposal, with your own author profile and link.",
		"jsonLd": jsonLd,
		"lang": "en",
		"altUrl": `${siteConfig.url}${GUEST_POST_PATH.de}`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main">${renderComponent($$result, "GuestPostPage", $$GuestPostPage, { "lang": "en" })}</main>` })}`;
}, "/src/pages/en/guest-post.astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/en/guest-post.astro";
var $$url = "/en/guest-post";
// \0virtual:astro:page:src/pages/en/guest-post@_@astro
var page = () => guest_post_exports;
export { page };
