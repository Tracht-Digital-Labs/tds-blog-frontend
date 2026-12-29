import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_B2Fiescb.mjs";
import { w as createComponent } from "./Layout_Iyn51Kna.mjs";
import "./compiler_1WDe2ELJ.mjs";
import { t as $$NewsletterPage } from "./NewsletterPage_DtmQSlWK.mjs";
// src/pages/newsletter.astro
var newsletter_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Newsletter,
	file: () => $$file,
	url: () => $$url
});
var $$Newsletter = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "NewsletterPage", $$NewsletterPage, { "lang": "de" })}`;
}, "/src/pages/newsletter.astro", void 0);
var $$file = "/home/runner/work/tds-blog-frontend/tds-blog-frontend/src/pages/newsletter.astro";
var $$url = "/newsletter";
// \0virtual:astro:page:src/pages/newsletter@_@astro
var page = () => newsletter_exports;
export { page };
