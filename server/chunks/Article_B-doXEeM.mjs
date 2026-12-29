import { C as renderComponent, I as unescapeHTML, M as maybeRenderHead, O as renderSlot, P as addAttribute, j as renderTemplate, w as Fragment } from "./sequence_B2Fiescb.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { t as AiImageLabel } from "./AiImageLabel_XHEcjwm2.mjs";
import { C as renderScript, f as ProductCard, g as themeToggleMarkup, h as formatPrice, t as $$Layout, w as createComponent, x as imageHints } from "./Layout_Iyn51Kna.mjs";
import { r as PostCard } from "./PostCard_DNfQ2nFM.mjs";
import { o as emptyPlacement } from "./guestPost_DTpPWN_f.mjs";
import { i as contentApiBase } from "./connection_Be66mklY.mjs";
import { T as readContentJson, f as categorySlug, g as blogSnippets, h as adsConfig, v as effectiveAdsMode, w as memoisedOr } from "./cache_D3v9yB2h.mjs";
import { t as $$TagList } from "./TagList_oz_7cs3L.mjs";
import { a as slugify$1, n as inline, r as renderBlockHtml } from "./localizedPost_DjyVekZ-.mjs";
import { a as portraitAlt, i as formatPostDate, n as countWords, o as readingMinutes, r as fallbackAuthorName, t as authorInitials } from "./postMeta_D96gQugp.mjs";
import { n as siteConfig, t as pageTitle } from "./seo_DvL0-_5L.mjs";
import { a as interestTopics, c as splitProductShortcodes, i as chronologicalNeighbours, o as laterUpdateLabel, r as articlePlainText, t as articleCitations } from "./articleView_Da7ZV1Fy.mjs";
import { a as breadcrumbSchema, l as organizationSchema, r as blogPostingSchema, s as faqPageSchema } from "./jsonld_BKMNLxBL.mjs";
import { i as categoryHref, r as authorHref } from "./nav_fWBXpWwX.mjs";
import { i as postDescription } from "./metaDescription_bd7_dGBI.mjs";
// src/components/RelatedArticles.astro
createAstro("https://blog.tracht-digital.de");
var $$RelatedArticles = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RelatedArticles;
	const { posts, currentSlug, currentCategory, lang, limit = 3, class: className } = Astro.props;
	const byDate = (a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
	let picks = posts.filter((p) => p.slug !== currentSlug && p.category === currentCategory).sort(byDate).slice(0, limit);
	if (picks.length < limit) {
		const fallback = posts.filter((p) => p.slug !== currentSlug && !picks.some((q) => q.slug === p.slug)).sort(byDate).slice(0, limit - picks.length);
		picks = [...picks, ...fallback];
	}
	const labels = {
		de: { eyebrow: "Weiterlesen" },
		en: { eyebrow: "Keep reading" }
	}[lang];
	return renderTemplate`${picks.length > 0 && renderTemplate`${maybeRenderHead($$result)}<aside${addAttribute(["jnl-panel jnl-tone-tint", className], "class:list")} aria-labelledby="related-heading"><p class="section-num mb-3">${labels.eyebrow}</p><h2 id="related-heading" class="display-tight text-3xl mb-6">${lang === "de" ? "Ähnliche Artikel." : "Adjacent articles."}</h2><ul class="tds-grid-auto jnl-mosaic jnl-shelf list-none p-0 m-0">${picks.map((p) => renderTemplate`<li class="post-card-slot">${renderComponent($$result, "PostCard", PostCard, {
		"post": p,
		"lang": lang
	})}</li>`)}</ul></aside>`}`;
}, "/src/components/RelatedArticles.astro", void 0);
// src/lib/productImages.ts
var productImageCatalog = {
	"website-check-mit-massnahmenliste": {
		"slug": "website-check-mit-massnahmenliste",
		"slugs": {
			"de": "website-check-mit-massnahmenliste",
			"en": "website-check-with-action-list"
		},
		"title": {
			"de": "Website-Check mit Maßnahmenliste",
			"en": "Website check with action list"
		},
		"alt": {
			"de": "Laptop mit gescannter Website und Ampelpunkten, daneben eine Maßnahmenliste.",
			"en": "A laptop with a scanned website and traffic-light dots beside an action list."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-check-mit-massnahmenliste.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-check-with-action-list": {
		"slug": "website-check-mit-massnahmenliste",
		"slugs": {
			"de": "website-check-mit-massnahmenliste",
			"en": "website-check-with-action-list"
		},
		"title": {
			"de": "Website-Check mit Maßnahmenliste",
			"en": "Website check with action list"
		},
		"alt": {
			"de": "Laptop mit gescannter Website und Ampelpunkten, daneben eine Maßnahmenliste.",
			"en": "A laptop with a scanned website and traffic-light dots beside an action list."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-check-mit-massnahmenliste.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"digital-check-fuer-ihren-betrieb": {
		"slug": "digital-check-fuer-ihren-betrieb",
		"slugs": {
			"de": "digital-check-fuer-ihren-betrieb",
			"en": "digital-check-for-your-business"
		},
		"title": {
			"de": "Digital-Check für Ihren Betrieb",
			"en": "Digital check for your business"
		},
		"alt": {
			"de": "Tablet mit Netzdiagramm und Checkliste auf einem Ladentisch.",
			"en": "A tablet with a radar chart and a checklist on a shop counter."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/digital-check-fuer-ihren-betrieb.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"digital-check-for-your-business": {
		"slug": "digital-check-fuer-ihren-betrieb",
		"slugs": {
			"de": "digital-check-fuer-ihren-betrieb",
			"en": "digital-check-for-your-business"
		},
		"title": {
			"de": "Digital-Check für Ihren Betrieb",
			"en": "Digital check for your business"
		},
		"alt": {
			"de": "Tablet mit Netzdiagramm und Checkliste auf einem Ladentisch.",
			"en": "A tablet with a radar chart and a checklist on a shop counter."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/digital-check-fuer-ihren-betrieb.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-unternehmensprofil-einrichten": {
		"slug": "google-unternehmensprofil-einrichten",
		"slugs": {
			"de": "google-unternehmensprofil-einrichten",
			"en": "google-business-profile-setup"
		},
		"title": {
			"de": "Google-Unternehmensprofil einrichten",
			"en": "Google Business Profile setup"
		},
		"alt": {
			"de": "Smartphone mit Karte, Standortnadel und Firmeneintrag vor einer Ladentür.",
			"en": "A smartphone with a map, a location pin and a business entry in front of a shop door."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-unternehmensprofil-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-business-profile-setup": {
		"slug": "google-unternehmensprofil-einrichten",
		"slugs": {
			"de": "google-unternehmensprofil-einrichten",
			"en": "google-business-profile-setup"
		},
		"title": {
			"de": "Google-Unternehmensprofil einrichten",
			"en": "Google Business Profile setup"
		},
		"alt": {
			"de": "Smartphone mit Karte, Standortnadel und Firmeneintrag vor einer Ladentür.",
			"en": "A smartphone with a map, a location pin and a business entry in front of a shop door."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-unternehmensprofil-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"ablauf-analyse-ein-arbeitsablauf": {
		"slug": "ablauf-analyse-ein-arbeitsablauf",
		"slugs": {
			"de": "ablauf-analyse-ein-arbeitsablauf",
			"en": "workflow-analysis-one-process"
		},
		"title": {
			"de": "Ablauf-Analyse für einen Arbeitsablauf",
			"en": "Workflow analysis for one process"
		},
		"alt": {
			"de": "Laptop mit Ablaufdiagramm, ein Schritt markiert, davor dieselben Schritte als Haftnotizen.",
			"en": "A laptop with a process diagram, one step marked, the same steps as sticky notes in front."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ablauf-analyse-ein-arbeitsablauf.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"workflow-analysis-one-process": {
		"slug": "ablauf-analyse-ein-arbeitsablauf",
		"slugs": {
			"de": "ablauf-analyse-ein-arbeitsablauf",
			"en": "workflow-analysis-one-process"
		},
		"title": {
			"de": "Ablauf-Analyse für einen Arbeitsablauf",
			"en": "Workflow analysis for one process"
		},
		"alt": {
			"de": "Laptop mit Ablaufdiagramm, ein Schritt markiert, davor dieselben Schritte als Haftnotizen.",
			"en": "A laptop with a process diagram, one step marked, the same steps as sticky notes in front."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ablauf-analyse-ein-arbeitsablauf.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"machbarkeitspruefung-schnittstelle": {
		"slug": "machbarkeitspruefung-schnittstelle",
		"slugs": {
			"de": "machbarkeitspruefung-schnittstelle",
			"en": "integration-feasibility-check"
		},
		"title": {
			"de": "Machbarkeitsprüfung für eine Schnittstelle",
			"en": "Feasibility check for an integration"
		},
		"alt": {
			"de": "Laptop mit zwei verbundenen App-Symbolen und Häkchen, davor zwei Stecker mit Adapter.",
			"en": "A laptop with two connected app icons and a tick, two plugs with an adapter in front."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/machbarkeitspruefung-schnittstelle.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"integration-feasibility-check": {
		"slug": "machbarkeitspruefung-schnittstelle",
		"slugs": {
			"de": "machbarkeitspruefung-schnittstelle",
			"en": "integration-feasibility-check"
		},
		"title": {
			"de": "Machbarkeitsprüfung für eine Schnittstelle",
			"en": "Feasibility check for an integration"
		},
		"alt": {
			"de": "Laptop mit zwei verbundenen App-Symbolen und Häkchen, davor zwei Stecker mit Adapter.",
			"en": "A laptop with two connected app icons and a tick, two plugs with an adapter in front."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/machbarkeitspruefung-schnittstelle.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"onepager-website": {
		"slug": "onepager-website",
		"slugs": {
			"de": "onepager-website",
			"en": "one-page-website"
		},
		"title": {
			"de": "Onepager-Website",
			"en": "One-page website"
		},
		"alt": {
			"de": "Smartphone mit einer langen Website, daneben dieselbe Seite als Papierstreifen in fünf Abschnitten.",
			"en": "A smartphone with a long website, the same page beside it as a paper strip in five sections."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/onepager-website.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"one-page-website": {
		"slug": "onepager-website",
		"slugs": {
			"de": "onepager-website",
			"en": "one-page-website"
		},
		"title": {
			"de": "Onepager-Website",
			"en": "One-page website"
		},
		"alt": {
			"de": "Smartphone mit einer langen Website, daneben dieselbe Seite als Papierstreifen in fünf Abschnitten.",
			"en": "A smartphone with a long website, the same page beside it as a paper strip in five sections."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/onepager-website.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"firmenwebsite-bis-5-seiten": {
		"slug": "firmenwebsite-bis-5-seiten",
		"slugs": {
			"de": "firmenwebsite-bis-5-seiten",
			"en": "business-website-up-to-5-pages"
		},
		"title": {
			"de": "Firmenwebsite bis 5 Seiten",
			"en": "Business website up to 5 pages"
		},
		"alt": {
			"de": "Laptop und Smartphone zeigen dieselbe Firmenwebsite mit mehreren Unterseiten.",
			"en": "A laptop and a smartphone showing the same multi-page business website."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/firmenwebsite-bis-5-seiten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"business-website-up-to-5-pages": {
		"slug": "firmenwebsite-bis-5-seiten",
		"slugs": {
			"de": "firmenwebsite-bis-5-seiten",
			"en": "business-website-up-to-5-pages"
		},
		"title": {
			"de": "Firmenwebsite bis 5 Seiten",
			"en": "Business website up to 5 pages"
		},
		"alt": {
			"de": "Laptop und Smartphone zeigen dieselbe Firmenwebsite mit mehreren Unterseiten.",
			"en": "A laptop and a smartphone showing the same multi-page business website."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/firmenwebsite-bis-5-seiten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"landingpage-fuer-ein-angebot": {
		"slug": "landingpage-fuer-ein-angebot",
		"slugs": {
			"de": "landingpage-fuer-ein-angebot",
			"en": "landing-page-for-one-offer"
		},
		"title": {
			"de": "Landingpage für ein Angebot",
			"en": "Landing page for one offer"
		},
		"alt": {
			"de": "Laptop mit einer Landingpage und einem großen Knopf.",
			"en": "A laptop showing a landing page with one large button."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/landingpage-fuer-ein-angebot.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"landing-page-for-one-offer": {
		"slug": "landingpage-fuer-ein-angebot",
		"slugs": {
			"de": "landingpage-fuer-ein-angebot",
			"en": "landing-page-for-one-offer"
		},
		"title": {
			"de": "Landingpage für ein Angebot",
			"en": "Landing page for one offer"
		},
		"alt": {
			"de": "Laptop mit einer Landingpage und einem großen Knopf.",
			"en": "A laptop showing a landing page with one large button."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/landingpage-fuer-ein-angebot.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"zweite-sprache-fuer-ihre-website": {
		"slug": "zweite-sprache-fuer-ihre-website",
		"slugs": {
			"de": "zweite-sprache-fuer-ihre-website",
			"en": "second-language-for-your-website"
		},
		"title": {
			"de": "Zweite Sprache für Ihre Website",
			"en": "Second language for your website"
		},
		"alt": {
			"de": "Website mit geöffnetem Sprachwähler auf Laptop und Smartphone.",
			"en": "A website with an open language switcher on a laptop and a smartphone."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/zweite-sprache-fuer-ihre-website.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"second-language-for-your-website": {
		"slug": "zweite-sprache-fuer-ihre-website",
		"slugs": {
			"de": "zweite-sprache-fuer-ihre-website",
			"en": "second-language-for-your-website"
		},
		"title": {
			"de": "Zweite Sprache für Ihre Website",
			"en": "Second language for your website"
		},
		"alt": {
			"de": "Website mit geöffnetem Sprachwähler auf Laptop und Smartphone.",
			"en": "A website with an open language switcher on a laptop and a smartphone."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/zweite-sprache-fuer-ihre-website.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"relaunch-konzept": {
		"slug": "relaunch-konzept",
		"slugs": {
			"de": "relaunch-konzept",
			"en": "website-relaunch-plan"
		},
		"title": {
			"de": "Relaunch-Konzept für Ihre Website",
			"en": "Relaunch plan for your website"
		},
		"alt": {
			"de": "Alte und neue Website nebeneinander, dazwischen ein Seitenplan.",
			"en": "An old and a new website side by side with a sitemap between them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/relaunch-konzept.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-relaunch-plan": {
		"slug": "relaunch-konzept",
		"slugs": {
			"de": "relaunch-konzept",
			"en": "website-relaunch-plan"
		},
		"title": {
			"de": "Relaunch-Konzept für Ihre Website",
			"en": "Relaunch plan for your website"
		},
		"alt": {
			"de": "Alte und neue Website nebeneinander, dazwischen ein Seitenplan.",
			"en": "An old and a new website side by side with a sitemap between them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/relaunch-konzept.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"kontaktformular-mit-spamschutz": {
		"slug": "kontaktformular-mit-spamschutz",
		"slugs": {
			"de": "kontaktformular-mit-spamschutz",
			"en": "contact-form-with-spam-protection"
		},
		"title": {
			"de": "Kontaktformular mit Spamschutz",
			"en": "Contact form with spam protection"
		},
		"alt": {
			"de": "Laptop mit Kontaktformular und Schutzschild, daneben Spam im Papierkorb.",
			"en": "A laptop with a contact form and a shield, spam in the wastebasket beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/kontaktformular-mit-spamschutz.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"contact-form-with-spam-protection": {
		"slug": "kontaktformular-mit-spamschutz",
		"slugs": {
			"de": "kontaktformular-mit-spamschutz",
			"en": "contact-form-with-spam-protection"
		},
		"title": {
			"de": "Kontaktformular mit Spamschutz",
			"en": "Contact form with spam protection"
		},
		"alt": {
			"de": "Laptop mit Kontaktformular und Schutzschild, daneben Spam im Papierkorb.",
			"en": "A laptop with a contact form and a shield, spam in the wastebasket beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/kontaktformular-mit-spamschutz.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"online-terminbuchung-einbinden": {
		"slug": "online-terminbuchung-einbinden",
		"slugs": {
			"de": "online-terminbuchung-einbinden",
			"en": "online-booking-on-your-website"
		},
		"title": {
			"de": "Online-Terminbuchung einbinden",
			"en": "Online booking on your website"
		},
		"alt": {
			"de": "Smartphone mit Buchungskalender und ausgewählter Uhrzeit.",
			"en": "A smartphone with a booking calendar and a selected time slot."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/online-terminbuchung-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"online-booking-on-your-website": {
		"slug": "online-terminbuchung-einbinden",
		"slugs": {
			"de": "online-terminbuchung-einbinden",
			"en": "online-booking-on-your-website"
		},
		"title": {
			"de": "Online-Terminbuchung einbinden",
			"en": "Online booking on your website"
		},
		"alt": {
			"de": "Smartphone mit Buchungskalender und ausgewählter Uhrzeit.",
			"en": "A smartphone with a booking calendar and a selected time slot."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/online-terminbuchung-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"keyword-plan-fuer-ihre-leistungen": {
		"slug": "keyword-plan-fuer-ihre-leistungen",
		"slugs": {
			"de": "keyword-plan-fuer-ihre-leistungen",
			"en": "keyword-plan-for-your-services"
		},
		"title": {
			"de": "Keyword-Plan für Ihre Leistungen",
			"en": "Keyword plan for your services"
		},
		"alt": {
			"de": "Suchleiste mit Vorschlägen auf dem Laptop, daneben sortierte Karteikarten.",
			"en": "A search bar with suggestions on a laptop, sorted index cards beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/keyword-plan-fuer-ihre-leistungen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"keyword-plan-for-your-services": {
		"slug": "keyword-plan-fuer-ihre-leistungen",
		"slugs": {
			"de": "keyword-plan-fuer-ihre-leistungen",
			"en": "keyword-plan-for-your-services"
		},
		"title": {
			"de": "Keyword-Plan für Ihre Leistungen",
			"en": "Keyword plan for your services"
		},
		"alt": {
			"de": "Suchleiste mit Vorschlägen auf dem Laptop, daneben sortierte Karteikarten.",
			"en": "A search bar with suggestions on a laptop, sorted index cards beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/keyword-plan-fuer-ihre-leistungen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"ki-sichtbarkeit-geo-verbessern": {
		"slug": "ki-sichtbarkeit-geo-verbessern",
		"slugs": {
			"de": "ki-sichtbarkeit-geo-verbessern",
			"en": "improve-ai-visibility-geo"
		},
		"title": {
			"de": "KI-Sichtbarkeit (GEO) verbessern",
			"en": "Improve AI visibility (GEO)"
		},
		"alt": {
			"de": "Smartphone mit einer KI-Antwort, die eine Website als Quelle nennt.",
			"en": "A smartphone showing an AI answer that cites a website as its source."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ki-sichtbarkeit-geo-verbessern.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"improve-ai-visibility-geo": {
		"slug": "ki-sichtbarkeit-geo-verbessern",
		"slugs": {
			"de": "ki-sichtbarkeit-geo-verbessern",
			"en": "improve-ai-visibility-geo"
		},
		"title": {
			"de": "KI-Sichtbarkeit (GEO) verbessern",
			"en": "Improve AI visibility (GEO)"
		},
		"alt": {
			"de": "Smartphone mit einer KI-Antwort, die eine Website als Quelle nennt.",
			"en": "A smartphone showing an AI answer that cites a website as its source."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ki-sichtbarkeit-geo-verbessern.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"technische-seo-grundlagen": {
		"slug": "technische-seo-grundlagen",
		"slugs": {
			"de": "technische-seo-grundlagen",
			"en": "technical-seo-basics"
		},
		"title": {
			"de": "Technische SEO-Grundlagen umsetzen",
			"en": "Technical SEO basics"
		},
		"alt": {
			"de": "Laptop mit Prüfliste, Tachoanzeige und Seitenbaum, daneben eine Wasserwaage.",
			"en": "A laptop with a checklist, a gauge and a site tree, a spirit level beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/technische-seo-grundlagen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"technical-seo-basics": {
		"slug": "technische-seo-grundlagen",
		"slugs": {
			"de": "technische-seo-grundlagen",
			"en": "technical-seo-basics"
		},
		"title": {
			"de": "Technische SEO-Grundlagen umsetzen",
			"en": "Technical SEO basics"
		},
		"alt": {
			"de": "Laptop mit Prüfliste, Tachoanzeige und Seitenbaum, daneben eine Wasserwaage.",
			"en": "A laptop with a checklist, a gauge and a site tree, a spirit level beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/technische-seo-grundlagen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"strukturierte-daten-einbauen": {
		"slug": "strukturierte-daten-einbauen",
		"slugs": {
			"de": "strukturierte-daten-einbauen",
			"en": "add-structured-data"
		},
		"title": {
			"de": "Strukturierte Daten (Schema.org) einbauen",
			"en": "Add structured data (Schema.org)"
		},
		"alt": {
			"de": "Suchergebnis mit Sternen und Fragen neben einem Codefeld.",
			"en": "A search result with stars and questions beside a code panel."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/strukturierte-daten-einbauen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"add-structured-data": {
		"slug": "strukturierte-daten-einbauen",
		"slugs": {
			"de": "strukturierte-daten-einbauen",
			"en": "add-structured-data"
		},
		"title": {
			"de": "Strukturierte Daten (Schema.org) einbauen",
			"en": "Add structured data (Schema.org)"
		},
		"alt": {
			"de": "Suchergebnis mit Sternen und Fragen neben einem Codefeld.",
			"en": "A search result with stars and questions beside a code panel."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/strukturierte-daten-einbauen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"ladezeit-optimieren": {
		"slug": "ladezeit-optimieren",
		"slugs": {
			"de": "ladezeit-optimieren",
			"en": "website-speed-optimisation"
		},
		"title": {
			"de": "Ladezeit optimieren",
			"en": "Website speed optimisation"
		},
		"alt": {
			"de": "Smartphone mit Website und Tachoanzeige im schnellen Bereich, daneben eine Stoppuhr.",
			"en": "A smartphone with a website and a gauge in the fast zone, a stopwatch beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ladezeit-optimieren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-speed-optimisation": {
		"slug": "ladezeit-optimieren",
		"slugs": {
			"de": "ladezeit-optimieren",
			"en": "website-speed-optimisation"
		},
		"title": {
			"de": "Ladezeit optimieren",
			"en": "Website speed optimisation"
		},
		"alt": {
			"de": "Smartphone mit Website und Tachoanzeige im schnellen Bereich, daneben eine Stoppuhr.",
			"en": "A smartphone with a website and a gauge in the fast zone, a stopwatch beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ladezeit-optimieren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-search-console-einrichten": {
		"slug": "google-search-console-einrichten",
		"slugs": {
			"de": "google-search-console-einrichten",
			"en": "google-search-console-setup"
		},
		"title": {
			"de": "Google Search Console einrichten",
			"en": "Google Search Console setup"
		},
		"alt": {
			"de": "Laptop mit steigender Kurve, Kennzahlkacheln und Suchbegriffen.",
			"en": "A laptop with a rising line, summary tiles and search terms."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-search-console-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-search-console-setup": {
		"slug": "google-search-console-einrichten",
		"slugs": {
			"de": "google-search-console-einrichten",
			"en": "google-search-console-setup"
		},
		"title": {
			"de": "Google Search Console einrichten",
			"en": "Google Search Console setup"
		},
		"alt": {
			"de": "Laptop mit steigender Kurve, Kennzahlkacheln und Suchbegriffen.",
			"en": "A laptop with a rising line, summary tiles and search terms."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-search-console-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-wartung-12-monate": {
		"slug": "website-wartung-12-monate",
		"slugs": {
			"de": "website-wartung-12-monate",
			"en": "website-maintenance-12-months"
		},
		"title": {
			"de": "Website-Wartung für 12 Monate",
			"en": "Website maintenance for 12 months"
		},
		"alt": {
			"de": "Laptop mit abgehakter Update-Liste und Schutzschild neben einer Werkzeugrolle.",
			"en": "A laptop with a ticked update list and a shield beside a tool roll."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-wartung-12-monate.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-maintenance-12-months": {
		"slug": "website-wartung-12-monate",
		"slugs": {
			"de": "website-wartung-12-monate",
			"en": "website-maintenance-12-months"
		},
		"title": {
			"de": "Website-Wartung für 12 Monate",
			"en": "Website maintenance for 12 months"
		},
		"alt": {
			"de": "Laptop mit abgehakter Update-Liste und Schutzschild neben einer Werkzeugrolle.",
			"en": "A laptop with a ticked update list and a shield beside a tool roll."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-wartung-12-monate.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"externe-dienste-pruefen": {
		"slug": "externe-dienste-pruefen",
		"slugs": {
			"de": "externe-dienste-pruefen",
			"en": "external-services-check"
		},
		"title": {
			"de": "Externe Dienste prüfen",
			"en": "External services check"
		},
		"alt": {
			"de": "Website in der Mitte, verbunden mit Symbolen externer Dienste, daneben eine Lupe.",
			"en": "A website in the centre connected to icons of external services, a magnifier beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/externe-dienste-pruefen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"external-services-check": {
		"slug": "externe-dienste-pruefen",
		"slugs": {
			"de": "externe-dienste-pruefen",
			"en": "external-services-check"
		},
		"title": {
			"de": "Externe Dienste prüfen",
			"en": "External services check"
		},
		"alt": {
			"de": "Website in der Mitte, verbunden mit Symbolen externer Dienste, daneben eine Lupe.",
			"en": "A website in the centre connected to icons of external services, a magnifier beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/externe-dienste-pruefen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-wartung-3-monate": {
		"slug": "website-wartung-3-monate",
		"slugs": {
			"de": "website-wartung-3-monate",
			"en": "website-maintenance-3-months"
		},
		"title": {
			"de": "Website-Wartung für 3 Monate",
			"en": "Website maintenance for 3 months"
		},
		"alt": {
			"de": "Laptop mit drei abgehakten Monaten, daneben eine kleine Werkzeugtasche.",
			"en": "A laptop with three ticked months beside a small tool pouch."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-wartung-3-monate.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-maintenance-3-months": {
		"slug": "website-wartung-3-monate",
		"slugs": {
			"de": "website-wartung-3-monate",
			"en": "website-maintenance-3-months"
		},
		"title": {
			"de": "Website-Wartung für 3 Monate",
			"en": "Website maintenance for 3 months"
		},
		"alt": {
			"de": "Laptop mit drei abgehakten Monaten, daneben eine kleine Werkzeugtasche.",
			"en": "A laptop with three ticked months beside a small tool pouch."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-wartung-3-monate.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"sicherheits-update-wordpress": {
		"slug": "sicherheits-update-wordpress",
		"slugs": {
			"de": "sicherheits-update-wordpress",
			"en": "wordpress-security-update"
		},
		"title": {
			"de": "Sicherheits-Update für WordPress",
			"en": "WordPress security update"
		},
		"alt": {
			"de": "Laptop mit vollem Fortschrittsbalken und Schild, daneben ein neues Schloss.",
			"en": "A laptop with a full progress bar and a shield beside a new padlock."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/sicherheits-update-wordpress.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"wordpress-security-update": {
		"slug": "sicherheits-update-wordpress",
		"slugs": {
			"de": "sicherheits-update-wordpress",
			"en": "wordpress-security-update"
		},
		"title": {
			"de": "Sicherheits-Update für WordPress",
			"en": "WordPress security update"
		},
		"alt": {
			"de": "Laptop mit vollem Fortschrittsbalken und Schild, daneben ein neues Schloss.",
			"en": "A laptop with a full progress bar and a shield beside a new padlock."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/sicherheits-update-wordpress.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"backup-einrichten-und-testen": {
		"slug": "backup-einrichten-und-testen",
		"slugs": {
			"de": "backup-einrichten-und-testen",
			"en": "website-backup-setup-and-test"
		},
		"title": {
			"de": "Website-Backup einrichten und testen",
			"en": "Website backup setup and test"
		},
		"alt": {
			"de": "Laptop mit Sicherungsliste und Wiederherstellen-Knopf, daneben eine angeschlossene Festplatte.",
			"en": "A laptop with a backup list and a restore button beside a connected drive."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/backup-einrichten-und-testen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-backup-setup-and-test": {
		"slug": "backup-einrichten-und-testen",
		"slugs": {
			"de": "backup-einrichten-und-testen",
			"en": "website-backup-setup-and-test"
		},
		"title": {
			"de": "Website-Backup einrichten und testen",
			"en": "Website backup setup and test"
		},
		"alt": {
			"de": "Laptop mit Sicherungsliste und Wiederherstellen-Knopf, daneben eine angeschlossene Festplatte.",
			"en": "A laptop with a backup list and a restore button beside a connected drive."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/backup-einrichten-und-testen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-umzug-zu-neuem-hoster": {
		"slug": "website-umzug-zu-neuem-hoster",
		"slugs": {
			"de": "website-umzug-zu-neuem-hoster",
			"en": "website-move-to-new-host"
		},
		"title": {
			"de": "Website-Umzug zu neuem Hoster",
			"en": "Website move to a new host"
		},
		"alt": {
			"de": "Laptop mit Website zwischen zwei Servern, daneben ein Umzugskarton.",
			"en": "A laptop showing a website between two servers beside a moving box."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-umzug-zu-neuem-hoster.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-move-to-new-host": {
		"slug": "website-umzug-zu-neuem-hoster",
		"slugs": {
			"de": "website-umzug-zu-neuem-hoster",
			"en": "website-move-to-new-host"
		},
		"title": {
			"de": "Website-Umzug zu neuem Hoster",
			"en": "Website move to a new host"
		},
		"alt": {
			"de": "Laptop mit Website zwischen zwei Servern, daneben ein Umzugskarton.",
			"en": "A laptop showing a website between two servers beside a moving box."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-umzug-zu-neuem-hoster.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"gehackte-website-bereinigen": {
		"slug": "gehackte-website-bereinigen",
		"slugs": {
			"de": "gehackte-website-bereinigen",
			"en": "hacked-website-clean-up"
		},
		"title": {
			"de": "Gehackte Website bereinigen",
			"en": "Hacked website clean-up"
		},
		"alt": {
			"de": "Laptop mit durchgestrichener Warnung und Schild, daneben ein Reinigungspinsel.",
			"en": "A laptop with a crossed-out warning and a shield beside a cleaning brush."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/gehackte-website-bereinigen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"hacked-website-clean-up": {
		"slug": "gehackte-website-bereinigen",
		"slugs": {
			"de": "gehackte-website-bereinigen",
			"en": "hacked-website-clean-up"
		},
		"title": {
			"de": "Gehackte Website bereinigen",
			"en": "Hacked website clean-up"
		},
		"alt": {
			"de": "Laptop mit durchgestrichener Warnung und Schild, daneben ein Reinigungspinsel.",
			"en": "A laptop with a crossed-out warning and a shield beside a cleaning brush."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/gehackte-website-bereinigen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"https-umstellung": {
		"slug": "https-umstellung",
		"slugs": {
			"de": "https-umstellung",
			"en": "https-switch-with-ssl"
		},
		"title": {
			"de": "HTTPS-Umstellung mit SSL-Zertifikat",
			"en": "HTTPS switch with SSL certificate"
		},
		"alt": {
			"de": "Vergrößerte Adresszeile mit geschlossenem Schloss, daneben ein Vorhängeschloss.",
			"en": "An enlarged address bar with a closed padlock beside a real padlock."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/https-umstellung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"https-switch-with-ssl": {
		"slug": "https-umstellung",
		"slugs": {
			"de": "https-umstellung",
			"en": "https-switch-with-ssl"
		},
		"title": {
			"de": "HTTPS-Umstellung mit SSL-Zertifikat",
			"en": "HTTPS switch with SSL certificate"
		},
		"alt": {
			"de": "Vergrößerte Adresszeile mit geschlossenem Schloss, daneben ein Vorhängeschloss.",
			"en": "An enlarged address bar with a closed padlock beside a real padlock."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/https-umstellung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"impressum-und-datenschutz-einbinden": {
		"slug": "impressum-und-datenschutz-einbinden",
		"slugs": {
			"de": "impressum-und-datenschutz-einbinden",
			"en": "legal-notice-and-privacy-policy-setup"
		},
		"title": {
			"de": "Impressum und Datenschutzerklärung einbinden",
			"en": "Legal notice and privacy policy setup"
		},
		"alt": {
			"de": "Website-Fußzeile mit Links und Paragrafenzeichen, daneben eine Rechtsmappe.",
			"en": "A website footer with links and a section sign beside a legal folder."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/impressum-und-datenschutz-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"legal-notice-and-privacy-policy-setup": {
		"slug": "impressum-und-datenschutz-einbinden",
		"slugs": {
			"de": "impressum-und-datenschutz-einbinden",
			"en": "legal-notice-and-privacy-policy-setup"
		},
		"title": {
			"de": "Impressum und Datenschutzerklärung einbinden",
			"en": "Legal notice and privacy policy setup"
		},
		"alt": {
			"de": "Website-Fußzeile mit Links und Paragrafenzeichen, daneben eine Rechtsmappe.",
			"en": "A website footer with links and a section sign beside a legal folder."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/impressum-und-datenschutz-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"cookie-banner-einrichten": {
		"slug": "cookie-banner-einrichten",
		"slugs": {
			"de": "cookie-banner-einrichten",
			"en": "cookie-consent-banner-setup"
		},
		"title": {
			"de": "Cookie-Banner einrichten",
			"en": "Cookie consent banner setup"
		},
		"alt": {
			"de": "Laptop mit Cookie-Banner am unteren Rand, daneben ein Keks.",
			"en": "A laptop with a cookie banner at the bottom, a biscuit beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/cookie-banner-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"cookie-consent-banner-setup": {
		"slug": "cookie-banner-einrichten",
		"slugs": {
			"de": "cookie-banner-einrichten",
			"en": "cookie-consent-banner-setup"
		},
		"title": {
			"de": "Cookie-Banner einrichten",
			"en": "Cookie consent banner setup"
		},
		"alt": {
			"de": "Laptop mit Cookie-Banner am unteren Rand, daneben ein Keks.",
			"en": "A laptop with a cookie banner at the bottom, a biscuit beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/cookie-banner-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"barrierefreiheits-check-bfsg": {
		"slug": "barrierefreiheits-check-bfsg",
		"slugs": {
			"de": "barrierefreiheits-check-bfsg",
			"en": "accessibility-check"
		},
		"title": {
			"de": "Barrierefreiheits-Check (BFSG)",
			"en": "Accessibility check"
		},
		"alt": {
			"de": "Laptop mit Barrierefreiheitssymbol und Prüfliste, daneben eine Lupe.",
			"en": "A laptop with the accessibility symbol and a findings list, a magnifier beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/barrierefreiheits-check-bfsg.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"accessibility-check": {
		"slug": "barrierefreiheits-check-bfsg",
		"slugs": {
			"de": "barrierefreiheits-check-bfsg",
			"en": "accessibility-check"
		},
		"title": {
			"de": "Barrierefreiheits-Check (BFSG)",
			"en": "Accessibility check"
		},
		"alt": {
			"de": "Laptop mit Barrierefreiheitssymbol und Prüfliste, daneben eine Lupe.",
			"en": "A laptop with the accessibility symbol and a findings list, a magnifier beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/barrierefreiheits-check-bfsg.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"barrierefreiheit-verbessern": {
		"slug": "barrierefreiheit-verbessern",
		"slugs": {
			"de": "barrierefreiheit-verbessern",
			"en": "improve-accessibility"
		},
		"title": {
			"de": "Barrierefreiheit verbessern",
			"en": "Improve accessibility"
		},
		"alt": {
			"de": "Website mit großen Knöpfen und Fokusrahmen, eine Hand an der Tastatur.",
			"en": "A website with large buttons and a focus ring, a hand on the keyboard."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/barrierefreiheit-verbessern.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"improve-accessibility": {
		"slug": "barrierefreiheit-verbessern",
		"slugs": {
			"de": "barrierefreiheit-verbessern",
			"en": "improve-accessibility"
		},
		"title": {
			"de": "Barrierefreiheit verbessern",
			"en": "Improve accessibility"
		},
		"alt": {
			"de": "Website mit großen Knöpfen und Fokusrahmen, eine Hand an der Tastatur.",
			"en": "A website with large buttons and a focus ring, a hand on the keyboard."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/barrierefreiheit-verbessern.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-fonts-lokal-einbinden": {
		"slug": "google-fonts-lokal-einbinden",
		"slugs": {
			"de": "google-fonts-lokal-einbinden",
			"en": "host-google-fonts-locally"
		},
		"title": {
			"de": "Google Fonts lokal einbinden",
			"en": "Host Google Fonts locally"
		},
		"alt": {
			"de": "Schriftdatei wandert von der Cloud auf den eigenen Server, daneben ein Setzkasten.",
			"en": "A font file moving from the cloud to one's own server, a type case beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-fonts-lokal-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"host-google-fonts-locally": {
		"slug": "google-fonts-lokal-einbinden",
		"slugs": {
			"de": "google-fonts-lokal-einbinden",
			"en": "host-google-fonts-locally"
		},
		"title": {
			"de": "Google Fonts lokal einbinden",
			"en": "Host Google Fonts locally"
		},
		"alt": {
			"de": "Schriftdatei wandert von der Cloud auf den eigenen Server, daneben ein Setzkasten.",
			"en": "A font file moving from the cloud to one's own server, a type case beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-fonts-lokal-einbinden.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"erklaerung-zur-barrierefreiheit": {
		"slug": "erklaerung-zur-barrierefreiheit",
		"slugs": {
			"de": "erklaerung-zur-barrierefreiheit",
			"en": "accessibility-statement-setup"
		},
		"title": {
			"de": "Erklärung zur Barrierefreiheit einbinden",
			"en": "Accessibility statement setup"
		},
		"alt": {
			"de": "Website-Seite mit Barrierefreiheitssymbol, Textblöcken und Rückmeldeformular.",
			"en": "A web page with the accessibility symbol, text blocks and a feedback form."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/erklaerung-zur-barrierefreiheit.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"accessibility-statement-setup": {
		"slug": "erklaerung-zur-barrierefreiheit",
		"slugs": {
			"de": "erklaerung-zur-barrierefreiheit",
			"en": "accessibility-statement-setup"
		},
		"title": {
			"de": "Erklärung zur Barrierefreiheit einbinden",
			"en": "Accessibility statement setup"
		},
		"alt": {
			"de": "Website-Seite mit Barrierefreiheitssymbol, Textblöcken und Rückmeldeformular.",
			"en": "A web page with the accessibility symbol, text blocks and a feedback form."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/erklaerung-zur-barrierefreiheit.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"domain-und-e-mail-einrichten": {
		"slug": "domain-und-e-mail-einrichten",
		"slugs": {
			"de": "domain-und-e-mail-einrichten",
			"en": "domain-and-email-setup"
		},
		"title": {
			"de": "Domain und E-Mail einrichten",
			"en": "Domain and email setup"
		},
		"alt": {
			"de": "Adresszeile mit Schloss auf dem Laptop, Posteingang auf dem Smartphone, Visitenkarte mit @.",
			"en": "An address bar with a padlock on a laptop, an inbox on a smartphone and a business card with an @."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/domain-und-e-mail-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"domain-and-email-setup": {
		"slug": "domain-und-e-mail-einrichten",
		"slugs": {
			"de": "domain-und-e-mail-einrichten",
			"en": "domain-and-email-setup"
		},
		"title": {
			"de": "Domain und E-Mail einrichten",
			"en": "Domain and email setup"
		},
		"alt": {
			"de": "Adresszeile mit Schloss auf dem Laptop, Posteingang auf dem Smartphone, Visitenkarte mit @.",
			"en": "An address bar with a padlock on a laptop, an inbox on a smartphone and a business card with an @."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/domain-und-e-mail-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"spf-dkim-dmarc-einrichten": {
		"slug": "spf-dkim-dmarc-einrichten",
		"slugs": {
			"de": "spf-dkim-dmarc-einrichten",
			"en": "spf-dkim-dmarc-setup"
		},
		"title": {
			"de": "SPF, DKIM und DMARC einrichten",
			"en": "SPF, DKIM and DMARC setup"
		},
		"alt": {
			"de": "Posteingang mit geprüfter Mail und abgefangenem Spam, daneben ein versiegelter Umschlag.",
			"en": "An inbox with a verified email and caught spam, a sealed envelope beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/spf-dkim-dmarc-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"spf-dkim-dmarc-setup": {
		"slug": "spf-dkim-dmarc-einrichten",
		"slugs": {
			"de": "spf-dkim-dmarc-einrichten",
			"en": "spf-dkim-dmarc-setup"
		},
		"title": {
			"de": "SPF, DKIM und DMARC einrichten",
			"en": "SPF, DKIM and DMARC setup"
		},
		"alt": {
			"de": "Posteingang mit geprüfter Mail und abgefangenem Spam, daneben ein versiegelter Umschlag.",
			"en": "An inbox with a verified email and caught spam, a sealed envelope beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/spf-dkim-dmarc-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"e-mail-umzug": {
		"slug": "e-mail-umzug",
		"slugs": {
			"de": "e-mail-umzug",
			"en": "email-migration"
		},
		"title": {
			"de": "E-Mail-Umzug zu neuem Anbieter",
			"en": "Email migration to a new provider"
		},
		"alt": {
			"de": "Zwei Laptops, zwischen denen Briefsymbole umziehen.",
			"en": "Two laptops with envelope icons moving between them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/e-mail-umzug.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"email-migration": {
		"slug": "e-mail-umzug",
		"slugs": {
			"de": "e-mail-umzug",
			"en": "email-migration"
		},
		"title": {
			"de": "E-Mail-Umzug zu neuem Anbieter",
			"en": "Email migration to a new provider"
		},
		"alt": {
			"de": "Zwei Laptops, zwischen denen Briefsymbole umziehen.",
			"en": "Two laptops with envelope icons moving between them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/e-mail-umzug.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"einheitliche-e-mail-signaturen": {
		"slug": "einheitliche-e-mail-signaturen",
		"slugs": {
			"de": "einheitliche-e-mail-signaturen",
			"en": "consistent-email-signatures"
		},
		"title": {
			"de": "Einheitliche E-Mail-Signaturen",
			"en": "Consistent email signatures"
		},
		"alt": {
			"de": "Drei Geräte zeigen dieselbe E-Mail-Signatur.",
			"en": "Three devices showing the same email signature."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/einheitliche-e-mail-signaturen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"consistent-email-signatures": {
		"slug": "einheitliche-e-mail-signaturen",
		"slugs": {
			"de": "einheitliche-e-mail-signaturen",
			"en": "consistent-email-signatures"
		},
		"title": {
			"de": "Einheitliche E-Mail-Signaturen",
			"en": "Consistent email signatures"
		},
		"alt": {
			"de": "Drei Geräte zeigen dieselbe E-Mail-Signatur.",
			"en": "Three devices showing the same email signature."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/einheitliche-e-mail-signaturen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"domain-umzug": {
		"slug": "domain-umzug",
		"slugs": {
			"de": "domain-umzug",
			"en": "domain-transfer"
		},
		"title": {
			"de": "Domain-Umzug zu neuem Anbieter",
			"en": "Domain transfer to a new provider"
		},
		"alt": {
			"de": "Laptop mit Umzugspfeil zwischen zwei Servern, daneben ein Schlüssel am Anhänger.",
			"en": "A laptop with a transfer arrow between two servers, a key on a tag beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/domain-umzug.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"domain-transfer": {
		"slug": "domain-umzug",
		"slugs": {
			"de": "domain-umzug",
			"en": "domain-transfer"
		},
		"title": {
			"de": "Domain-Umzug zu neuem Anbieter",
			"en": "Domain transfer to a new provider"
		},
		"alt": {
			"de": "Laptop mit Umzugspfeil zwischen zwei Servern, daneben ein Schlüssel am Anhänger.",
			"en": "A laptop with a transfer arrow between two servers, a key on a tag beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/domain-umzug.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"rechnungen-digital-schreiben": {
		"slug": "rechnungen-digital-schreiben",
		"slugs": {
			"de": "rechnungen-digital-schreiben",
			"en": "digital-invoicing-setup"
		},
		"title": {
			"de": "Rechnungen digital schreiben",
			"en": "Digital invoicing setup"
		},
		"alt": {
			"de": "Laptop mit Rechnungsvorlage, daneben ein abgelöster Rechnungsblock.",
			"en": "A laptop with an invoice template beside a retired invoice pad."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/rechnungen-digital-schreiben.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"digital-invoicing-setup": {
		"slug": "rechnungen-digital-schreiben",
		"slugs": {
			"de": "rechnungen-digital-schreiben",
			"en": "digital-invoicing-setup"
		},
		"title": {
			"de": "Rechnungen digital schreiben",
			"en": "Digital invoicing setup"
		},
		"alt": {
			"de": "Laptop mit Rechnungsvorlage, daneben ein abgelöster Rechnungsblock.",
			"en": "A laptop with an invoice template beside a retired invoice pad."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/rechnungen-digital-schreiben.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"kundendaten-zusammenfuehren": {
		"slug": "kundendaten-zusammenfuehren",
		"slugs": {
			"de": "kundendaten-zusammenfuehren",
			"en": "customer-data-consolidation"
		},
		"title": {
			"de": "Kundendaten zusammenführen (CRM-Start)",
			"en": "Customer data consolidation (CRM start)"
		},
		"alt": {
			"de": "Visitenkarten, Telefon und Notizen fließen in eine Kontaktliste auf dem Laptop.",
			"en": "Business cards, a phone and notes flowing into a contact list on a laptop."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/kundendaten-zusammenfuehren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"customer-data-consolidation": {
		"slug": "kundendaten-zusammenfuehren",
		"slugs": {
			"de": "kundendaten-zusammenfuehren",
			"en": "customer-data-consolidation"
		},
		"title": {
			"de": "Kundendaten zusammenführen (CRM-Start)",
			"en": "Customer data consolidation (CRM start)"
		},
		"alt": {
			"de": "Visitenkarten, Telefon und Notizen fließen in eine Kontaktliste auf dem Laptop.",
			"en": "Business cards, a phone and notes flowing into a contact list on a laptop."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/kundendaten-zusammenfuehren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"digitale-ablage-einrichten": {
		"slug": "digitale-ablage-einrichten",
		"slugs": {
			"de": "digitale-ablage-einrichten",
			"en": "digital-filing-system-setup"
		},
		"title": {
			"de": "Digitale Ablage einrichten",
			"en": "Digital filing system setup"
		},
		"alt": {
			"de": "Laptop mit Ordnerbaum, daneben ein Scanner mit Blatt.",
			"en": "A laptop with a folder tree beside a scanner with a sheet."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/digitale-ablage-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"digital-filing-system-setup": {
		"slug": "digitale-ablage-einrichten",
		"slugs": {
			"de": "digitale-ablage-einrichten",
			"en": "digital-filing-system-setup"
		},
		"title": {
			"de": "Digitale Ablage einrichten",
			"en": "Digital filing system setup"
		},
		"alt": {
			"de": "Laptop mit Ordnerbaum, daneben ein Scanner mit Blatt.",
			"en": "A laptop with a folder tree beside a scanner with a sheet."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/digitale-ablage-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"anfragen-automatisch-als-ticket": {
		"slug": "anfragen-automatisch-als-ticket",
		"slugs": {
			"de": "anfragen-automatisch-als-ticket",
			"en": "enquiries-as-tickets"
		},
		"title": {
			"de": "Anfragen automatisch als Ticket",
			"en": "Enquiries as tickets"
		},
		"alt": {
			"de": "Ticket-Board mit drei Spalten, in das Mails und Formulare einlaufen.",
			"en": "A ticket board with three columns that emails and forms flow into."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/anfragen-automatisch-als-ticket.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"enquiries-as-tickets": {
		"slug": "anfragen-automatisch-als-ticket",
		"slugs": {
			"de": "anfragen-automatisch-als-ticket",
			"en": "enquiries-as-tickets"
		},
		"title": {
			"de": "Anfragen automatisch als Ticket",
			"en": "Enquiries as tickets"
		},
		"alt": {
			"de": "Ticket-Board mit drei Spalten, in das Mails und Formulare einlaufen.",
			"en": "A ticket board with three columns that emails and forms flow into."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/anfragen-automatisch-als-ticket.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"einen-ablauf-automatisieren": {
		"slug": "einen-ablauf-automatisieren",
		"slugs": {
			"de": "einen-ablauf-automatisieren",
			"en": "automate-one-workflow"
		},
		"title": {
			"de": "Einen Arbeitsablauf automatisieren",
			"en": "Automate one workflow"
		},
		"alt": {
			"de": "Laptop mit zwei verbundenen App-Symbolen und Schalter, daneben Zahnräder.",
			"en": "A laptop with two connected app icons and a switch beside gears."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/einen-ablauf-automatisieren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"automate-one-workflow": {
		"slug": "einen-ablauf-automatisieren",
		"slugs": {
			"de": "einen-ablauf-automatisieren",
			"en": "automate-one-workflow"
		},
		"title": {
			"de": "Einen Arbeitsablauf automatisieren",
			"en": "Automate one workflow"
		},
		"alt": {
			"de": "Laptop mit zwei verbundenen App-Symbolen und Schalter, daneben Zahnräder.",
			"en": "A laptop with two connected app icons and a switch beside gears."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/einen-ablauf-automatisieren.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"passwortmanager-fuer-das-team": {
		"slug": "passwortmanager-fuer-das-team",
		"slugs": {
			"de": "passwortmanager-fuer-das-team",
			"en": "password-manager-for-your-team"
		},
		"title": {
			"de": "Passwortmanager für das Team",
			"en": "Password manager for your team"
		},
		"alt": {
			"de": "Laptop mit Passwort-Tresor und Teamsymbol, daneben ein zerknüllter Zettel.",
			"en": "A laptop with a password vault and a team icon beside a crumpled note."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/passwortmanager-fuer-das-team.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"password-manager-for-your-team": {
		"slug": "passwortmanager-fuer-das-team",
		"slugs": {
			"de": "passwortmanager-fuer-das-team",
			"en": "password-manager-for-your-team"
		},
		"title": {
			"de": "Passwortmanager für das Team",
			"en": "Password manager for your team"
		},
		"alt": {
			"de": "Laptop mit Passwort-Tresor und Teamsymbol, daneben ein zerknüllter Zettel.",
			"en": "A laptop with a password vault and a team icon beside a crumpled note."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/passwortmanager-fuer-das-team.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"online-formular-statt-papier": {
		"slug": "online-formular-statt-papier",
		"slugs": {
			"de": "online-formular-statt-papier",
			"en": "online-form-instead-of-paper"
		},
		"title": {
			"de": "Online-Formular statt Papier",
			"en": "Online form instead of paper"
		},
		"alt": {
			"de": "Tablet mit Online-Formular, daneben das abgelöste Papierformular.",
			"en": "A tablet with an online form, the replaced paper form beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/online-formular-statt-papier.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"online-form-instead-of-paper": {
		"slug": "online-formular-statt-papier",
		"slugs": {
			"de": "online-formular-statt-papier",
			"en": "online-form-instead-of-paper"
		},
		"title": {
			"de": "Online-Formular statt Papier",
			"en": "Online form instead of paper"
		},
		"alt": {
			"de": "Tablet mit Online-Formular, daneben das abgelöste Papierformular.",
			"en": "A tablet with an online form, the replaced paper form beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/online-formular-statt-papier.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"referenzseite-anlegen": {
		"slug": "referenzseite-anlegen",
		"slugs": {
			"de": "referenzseite-anlegen",
			"en": "portfolio-page-setup"
		},
		"title": {
			"de": "Referenzseite anlegen",
			"en": "Portfolio page setup"
		},
		"alt": {
			"de": "Laptop mit einem Raster aus Projektfotos und einer Kundenstimme mit Sternen.",
			"en": "A laptop with a grid of project photos and a testimonial with stars."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/referenzseite-anlegen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"portfolio-page-setup": {
		"slug": "referenzseite-anlegen",
		"slugs": {
			"de": "referenzseite-anlegen",
			"en": "portfolio-page-setup"
		},
		"title": {
			"de": "Referenzseite anlegen",
			"en": "Portfolio page setup"
		},
		"alt": {
			"de": "Laptop mit einem Raster aus Projektfotos und einer Kundenstimme mit Sternen.",
			"en": "A laptop with a grid of project photos and a testimonial with stars."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/referenzseite-anlegen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"eintraege-in-branchenverzeichnissen": {
		"slug": "eintraege-in-branchenverzeichnissen",
		"slugs": {
			"de": "eintraege-in-branchenverzeichnissen",
			"en": "business-directory-listings"
		},
		"title": {
			"de": "Einträge in Branchenverzeichnissen",
			"en": "Business directory listings"
		},
		"alt": {
			"de": "Gleicher Firmeneintrag auf Laptop und Smartphone, daneben eine Karte mit Stecknadel.",
			"en": "The same business listing on a laptop and a smartphone with a pinned map beside them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/eintraege-in-branchenverzeichnissen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"business-directory-listings": {
		"slug": "eintraege-in-branchenverzeichnissen",
		"slugs": {
			"de": "eintraege-in-branchenverzeichnissen",
			"en": "business-directory-listings"
		},
		"title": {
			"de": "Einträge in Branchenverzeichnissen",
			"en": "Business directory listings"
		},
		"alt": {
			"de": "Gleicher Firmeneintrag auf Laptop und Smartphone, daneben eine Karte mit Stecknadel.",
			"en": "The same business listing on a laptop and a smartphone with a pinned map beside them."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/eintraege-in-branchenverzeichnissen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"microsoft-365-einrichten": {
		"slug": "microsoft-365-einrichten",
		"slugs": {
			"de": "microsoft-365-einrichten",
			"en": "microsoft-365-setup"
		},
		"title": {
			"de": "Microsoft 365 einrichten",
			"en": "Microsoft 365 setup"
		},
		"alt": {
			"de": "Laptop mit Mail, Kalender und Dateien in einem Fenster, daneben ein Smartphone.",
			"en": "A laptop with mail, calendar and files in one window, a smartphone beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/microsoft-365-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"microsoft-365-setup": {
		"slug": "microsoft-365-einrichten",
		"slugs": {
			"de": "microsoft-365-einrichten",
			"en": "microsoft-365-setup"
		},
		"title": {
			"de": "Microsoft 365 einrichten",
			"en": "Microsoft 365 setup"
		},
		"alt": {
			"de": "Laptop mit Mail, Kalender und Dateien in einem Fenster, daneben ein Smartphone.",
			"en": "A laptop with mail, calendar and files in one window, a smartphone beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/microsoft-365-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-workspace-einrichten": {
		"slug": "google-workspace-einrichten",
		"slugs": {
			"de": "google-workspace-einrichten",
			"en": "google-workspace-setup"
		},
		"title": {
			"de": "Google Workspace einrichten",
			"en": "Google Workspace setup"
		},
		"alt": {
			"de": "Tablet und Smartphone mit gemeinsamen Dokumenten, Kalender und Cloud-Ordner.",
			"en": "A tablet and a smartphone with shared documents, calendar and a cloud folder."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-workspace-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-workspace-setup": {
		"slug": "google-workspace-einrichten",
		"slugs": {
			"de": "google-workspace-einrichten",
			"en": "google-workspace-setup"
		},
		"title": {
			"de": "Google Workspace einrichten",
			"en": "Google Workspace setup"
		},
		"alt": {
			"de": "Tablet und Smartphone mit gemeinsamen Dokumenten, Kalender und Cloud-Ordner.",
			"en": "A tablet and a smartphone with shared documents, calendar and a cloud folder."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-workspace-einrichten.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"website-selbst-pflegen-einweisung": {
		"slug": "website-selbst-pflegen-einweisung",
		"slugs": {
			"de": "website-selbst-pflegen-einweisung",
			"en": "maintain-your-website-yourself"
		},
		"title": {
			"de": "Website selbst pflegen: Einweisung",
			"en": "Maintain your website yourself"
		},
		"alt": {
			"de": "Zwei Hände am Laptop mit Website-Editor, eine zeigt, eine bedient.",
			"en": "Two people's hands at a laptop with a website editor, one pointing, one working."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-selbst-pflegen-einweisung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"maintain-your-website-yourself": {
		"slug": "website-selbst-pflegen-einweisung",
		"slugs": {
			"de": "website-selbst-pflegen-einweisung",
			"en": "maintain-your-website-yourself"
		},
		"title": {
			"de": "Website selbst pflegen: Einweisung",
			"en": "Maintain your website yourself"
		},
		"alt": {
			"de": "Zwei Hände am Laptop mit Website-Editor, eine zeigt, eine bedient.",
			"en": "Two people's hands at a laptop with a website editor, one pointing, one working."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/website-selbst-pflegen-einweisung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"ki-im-buero-workshop": {
		"slug": "ki-im-buero-workshop",
		"slugs": {
			"de": "ki-im-buero-workshop",
			"en": "ai-at-work-workshop"
		},
		"title": {
			"de": "KI im Büro: Praxis-Workshop",
			"en": "AI at work: hands-on workshop"
		},
		"alt": {
			"de": "Workshop-Tisch mit Laptop im Chat-Fenster und Haftnotizen mit Aufgaben.",
			"en": "A workshop table with a laptop showing a chat window and sticky notes with tasks."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ki-im-buero-workshop.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"ai-at-work-workshop": {
		"slug": "ki-im-buero-workshop",
		"slugs": {
			"de": "ki-im-buero-workshop",
			"en": "ai-at-work-workshop"
		},
		"title": {
			"de": "KI im Büro: Praxis-Workshop",
			"en": "AI at work: hands-on workshop"
		},
		"alt": {
			"de": "Workshop-Tisch mit Laptop im Chat-Fenster und Haftnotizen mit Aufgaben.",
			"en": "A workshop table with a laptop showing a chat window and sticky notes with tasks."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/ki-im-buero-workshop.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"it-sicherheit-fuer-mitarbeitende": {
		"slug": "it-sicherheit-fuer-mitarbeitende",
		"slugs": {
			"de": "it-sicherheit-fuer-mitarbeitende",
			"en": "it-security-awareness-training"
		},
		"title": {
			"de": "IT-Sicherheit für Mitarbeitende",
			"en": "IT security awareness training"
		},
		"alt": {
			"de": "Laptop mit verdächtiger E-Mail und Warnsymbol, daneben Angelhaken und Schloss.",
			"en": "A laptop with a suspicious email and a warning sign, a fishing hook and a padlock beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/it-sicherheit-fuer-mitarbeitende.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"it-security-awareness-training": {
		"slug": "it-sicherheit-fuer-mitarbeitende",
		"slugs": {
			"de": "it-sicherheit-fuer-mitarbeitende",
			"en": "it-security-awareness-training"
		},
		"title": {
			"de": "IT-Sicherheit für Mitarbeitende",
			"en": "IT security awareness training"
		},
		"alt": {
			"de": "Laptop mit verdächtiger E-Mail und Warnsymbol, daneben Angelhaken und Schloss.",
			"en": "A laptop with a suspicious email and a warning sign, a fishing hook and a padlock beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/it-sicherheit-fuer-mitarbeitende.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"google-unternehmensprofil-selbst-pflegen": {
		"slug": "google-unternehmensprofil-selbst-pflegen",
		"slugs": {
			"de": "google-unternehmensprofil-selbst-pflegen",
			"en": "maintain-your-google-business-profile"
		},
		"title": {
			"de": "Google-Unternehmensprofil selbst pflegen",
			"en": "Maintain your Google Business Profile"
		},
		"alt": {
			"de": "Hand am Smartphone fügt einem Firmenprofil einen Beitrag hinzu.",
			"en": "A hand on a smartphone adding a post to a business profile."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-unternehmensprofil-selbst-pflegen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"maintain-your-google-business-profile": {
		"slug": "google-unternehmensprofil-selbst-pflegen",
		"slugs": {
			"de": "google-unternehmensprofil-selbst-pflegen",
			"en": "maintain-your-google-business-profile"
		},
		"title": {
			"de": "Google-Unternehmensprofil selbst pflegen",
			"en": "Maintain your Google Business Profile"
		},
		"alt": {
			"de": "Hand am Smartphone fügt einem Firmenprofil einen Beitrag hinzu.",
			"en": "A hand on a smartphone adding a post to a business profile."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/google-unternehmensprofil-selbst-pflegen.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"social-media-grundlagen-fuer-betriebe": {
		"slug": "social-media-grundlagen-fuer-betriebe",
		"slugs": {
			"de": "social-media-grundlagen-fuer-betriebe",
			"en": "social-media-basics-for-businesses"
		},
		"title": {
			"de": "Social-Media-Grundlagen für Betriebe",
			"en": "Social media basics for businesses"
		},
		"alt": {
			"de": "Smartphone mit Beitragsraster, daneben ein Wochenplan mit Post-Skizzen.",
			"en": "A smartphone with a grid of posts beside a weekly planner with post sketches."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/social-media-grundlagen-fuer-betriebe.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"social-media-basics-for-businesses": {
		"slug": "social-media-grundlagen-fuer-betriebe",
		"slugs": {
			"de": "social-media-grundlagen-fuer-betriebe",
			"en": "social-media-basics-for-businesses"
		},
		"title": {
			"de": "Social-Media-Grundlagen für Betriebe",
			"en": "Social media basics for businesses"
		},
		"alt": {
			"de": "Smartphone mit Beitragsraster, daneben ein Wochenplan mit Post-Skizzen.",
			"en": "A smartphone with a grid of posts beside a weekly planner with post sketches."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/social-media-grundlagen-fuer-betriebe.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"e-mail-postfach-im-griff": {
		"slug": "e-mail-postfach-im-griff",
		"slugs": {
			"de": "e-mail-postfach-im-griff",
			"en": "get-your-inbox-under-control"
		},
		"title": {
			"de": "E-Mail-Postfach im Griff",
			"en": "Get your inbox under control"
		},
		"alt": {
			"de": "Laptop mit farbig sortierten Ordnern und leerem Posteingang.",
			"en": "A laptop with colour-sorted folders and an empty inbox."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/e-mail-postfach-im-griff.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"get-your-inbox-under-control": {
		"slug": "e-mail-postfach-im-griff",
		"slugs": {
			"de": "e-mail-postfach-im-griff",
			"en": "get-your-inbox-under-control"
		},
		"title": {
			"de": "E-Mail-Postfach im Griff",
			"en": "Get your inbox under control"
		},
		"alt": {
			"de": "Laptop mit farbig sortierten Ordnern und leerem Posteingang.",
			"en": "A laptop with colour-sorted folders and an empty inbox."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/e-mail-postfach-im-griff.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"microsoft-teams-einfuehrung": {
		"slug": "microsoft-teams-einfuehrung",
		"slugs": {
			"de": "microsoft-teams-einfuehrung",
			"en": "microsoft-teams-introduction"
		},
		"title": {
			"de": "Microsoft 365 und Teams: Einführung",
			"en": "Microsoft 365 and Teams: introduction"
		},
		"alt": {
			"de": "Laptop mit Videobesprechung, Chat und Dateien, daneben ein Konferenzlautsprecher.",
			"en": "A laptop with a video meeting, chat and files, a conference speaker beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/microsoft-teams-einfuehrung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"microsoft-teams-introduction": {
		"slug": "microsoft-teams-einfuehrung",
		"slugs": {
			"de": "microsoft-teams-einfuehrung",
			"en": "microsoft-teams-introduction"
		},
		"title": {
			"de": "Microsoft 365 und Teams: Einführung",
			"en": "Microsoft 365 and Teams: introduction"
		},
		"alt": {
			"de": "Laptop mit Videobesprechung, Chat und Dateien, daneben ein Konferenzlautsprecher.",
			"en": "A laptop with a video meeting, chat and files, a conference speaker beside it."
		},
		"width": 1440,
		"height": 810,
		"src": "/images/products/microsoft-teams-einfuehrung.webp",
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	}
};
var productImage = (slug) => productImageCatalog[slug];
var origin = "https://shop.tracht-digital.de";
function withProductImage(product) {
	const image = productImage(product.slug);
	const own = product.offers.some((o) => o.kind === "own");
	const existing = product.imageUrl;
	const generic = !existing || /^https:\/\/tracht-digital\.de\/images\/services\//.test(existing);
	return image && own && generic ? {
		...product,
		imageUrl: origin + image.src
	} : product;
}
function productImageAttributes(product, lang, detail = false) {
	const image = productImage(product.slug);
	if (!image || product.imageUrl !== origin + image.src) return void 0;
	return {
		alt: image.alt[lang],
		width: image.width,
		height: image.height,
		srcSet: productImageSrcset(image.src),
		sizes: detail ? "(min-width: 64rem) 60vw, 100vw" : "(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw",
		loading: detail ? "eager" : "lazy",
		decoding: "async"
	};
}
function productImageSrcset(src, format = "webp") {
	return [
		480,
		960,
		1440
	].map((w) => `${origin}${src.replace(".webp", (w === 1440 ? "" : "-" + w) + "." + format)} ${w}w`).join(", ");
}
// src/lib/shop-api.ts
/**
* TDShop reads — the journal's half of product placement.
*
* Same fail-soft contract as `content-api.ts`: an unreachable shop must never
* take an article down. The difference is what "fallback" means here. An
* article's own content has a demo fallback because a page with no article is
* not a page; an advertising slot with nothing in it is simply an article
* without advertising, which is a perfectly good article. So these return
* **nothing** rather than substituting anything, and the callers render no
* section at all.
*
* ### The site-key scope, and the failure it causes
*
* These routes live under `/content/shop`, which is a DIFFERENT prefix from the
* journal's own `/content/blog`. `SiteConnectionIdentity::allows()` lets a key
* with no scopes through, but a key that carries scopes only passes the
* prefixes it lists. So a blog site key scoped to `/content/blog` + a rejected
* `/content/shop` read fails — and because everything here is fail-soft, the
* symptom is a product block that silently renders nothing.
*
* If embedded products are blank in production, check the blog connection's
* scopes before anything else.
*/
/**
* Memoised per cache generation (one article often embeds the same product
* twice), and only on success.
*
* A rejected site key is swallowed like every other failure, as it is in
* `content-api.ts`: `assertKeyAccepted` has already counted it, and the
* middleware refuses to store the page. It used to be rethrown here, which
* took the whole ARTICLE down for a product box — the opposite of the contract
* above.
*/
function read(path, fallback, label) {
	return memoisedOr(`shop:${path}`, () => readContentJson(`${contentApiBase()}${path}`), fallback, `shop ${label} (rendering nothing)`);
}
/** One product for an inline block. Null when it does not exist or is unreachable. */
function getShopProduct(slug, lang) {
	return read(`/shop/${encodeURIComponent(slug)}?lang=${lang}`, null, `product ${slug}`);
}
/**
* A resolved advertising slot.
*
* `category` passes the article's own category so an automatic slot can match
* the piece it sits in — the API treats the caller's context as the more
* specific signal and prefers it over the placement's stored selector.
*/
function getShopPlacement(key, lang, category) {
	const params = new URLSearchParams({ lang });
	if (category) params.set("category", category);
	return read(`/shop/placement/${encodeURIComponent(key)}?${params}`, emptyPlacement(key, lang), `placement ${key}`);
}
/**
* Point an offer's link at the shop's click redirect with this surface's
* attribution.
*
* `offer.url` already IS the redirect — the API builds it — so this only adds
* the query. Never rebuild the URL here: the partner tag belongs in one
* database row, not in the journal.
*/
function attributeOffers(product, lang, placement) {
	return {
		...product,
		offers: product.offers.map((offer) => {
			const params = new URLSearchParams({
				source: "blog",
				lang
			});
			if (placement) params.set("placement", placement);
			return {
				...offer,
				url: `${offer.url}?${params}`
			};
		})
	};
}
// src/components/ProductSlot.astro
createAstro("https://blog.tracht-digital.de");
var $$ProductSlot = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductSlot;
	const { slotKey, lang = "de", category, layout = "strip", class: className } = Astro.props;
	const placement = await getShopPlacement(slotKey, lang, category);
	const products = placement.products.map(withProductImage).map((product) => attributeOffers({
		...product,
		offers: product.offers.map((offer) => ({
			...offer,
			priceCents: null,
			priceCheckedAt: null
		}))
	}, lang, slotKey));
	return renderTemplate`${products.length > 0 ? renderTemplate`${maybeRenderHead($$result)}<aside${addAttribute(["tds-product-slot jnl-panel jnl-tone-sand", className], "class:list")}${addAttribute(placement.label, "aria-label")} data-astro-cid-vg5rydmf><p class="tds-product-slot__label" data-astro-cid-vg5rydmf>${placement.label}</p>${placement.heading ? renderTemplate`<h2 class="tds-product-slot__title" data-astro-cid-vg5rydmf>${placement.heading}</h2>` : null}<div${addAttribute(layout === "strip" ? "tds-product-strip" : "", "class")} data-astro-cid-vg5rydmf>${products.map((product) => renderTemplate`${renderComponent($$result, "ProductCard", ProductCard, {
		"image": productImageAttributes(product, lang),
		"product": product,
		"lang": lang,
		"variant": layout === "single" ? "card" : "card",
		"data-astro-cid-vg5rydmf": true
	})}`)}</div></aside>` : null}`;
}, "/src/components/ProductSlot.astro", void 0);
// src/components/AdSlot.astro
createAstro("https://blog.tracht-digital.de");
var $$AdSlot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AdSlot;
	const { client, slot, lang = "de" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<aside class="tds-adslot"${addAttribute(lang === "de" ? "Werbung" : "Advertisement", "aria-label")} data-astro-cid-ygkiugat><span class="tds-adslot__label" data-astro-cid-ygkiugat>${lang === "de" ? "Anzeige" : "Advertisement"}</span><ins class="adsbygoogle" style="display:block"${addAttribute(client, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-ad-format="auto" data-full-width-responsive="true" data-astro-cid-ygkiugat></ins><script>
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  <\/script></aside>`;
}, "/src/components/AdSlot.astro", void 0);
// src/components/ProductEmbed.astro
createAstro("https://blog.tracht-digital.de");
var $$ProductEmbed = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductEmbed;
	const { slug, variant, lang = "de" } = Astro.props;
	const fetched = await getShopProduct(slug, lang);
	const product = fetched ? withProductImage(fetched) : null;
	const shown = product ? attributeOffers({
		...product,
		offers: product.offers.map((offer) => ({
			...offer,
			priceCents: null,
			priceCheckedAt: null
		}))
	}, lang, "blog-inline") : null;
	return renderTemplate`${shown ? renderTemplate`${maybeRenderHead($$result)}<div class="tds-block-product" data-astro-cid-jv3m5vhh>${renderComponent($$result, "ProductCard", ProductCard, {
		"image": productImageAttributes(shown, lang),
		"product": shown,
		"lang": lang,
		"variant": variant,
		"data-astro-cid-jv3m5vhh": true
	})}</div>` : null}`;
}, "/src/components/ProductEmbed.astro", void 0);
// src/components/BlockRenderer.astro
createAstro("https://blog.tracht-digital.de");
var $$BlockRenderer = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlockRenderer;
	const { blocks, ads = null, showAds = false, lang = "de", snippets = [], dropCap = false } = Astro.props;
	const parts = [];
	let buf = "";
	const flush = () => {
		if (buf.trim() !== "") parts.push({
			kind: "prose",
			html: buf
		});
		buf = "";
	};
	for (const block of blocks) {
		if (block.type === "adsense") {
			flush();
			parts.push({
				kind: "ad",
				slot: block.slot ?? null
			});
			continue;
		}
		if (block.type === "product") {
			flush();
			if (block.slug.trim() !== "") parts.push({
				kind: "product",
				slug: block.slug,
				variant: block.variant
			});
			continue;
		}
		if (block.type === "custom") {
			const s = snippets.find((x) => x.id === block.snippetId);
			if (!s) continue;
			if (s.kind === "embed" && typeof s.definition.html === "string") {
				flush();
				parts.push({
					kind: "raw",
					html: s.definition.html
				});
			} else if (s.kind === "preset" && typeof s.definition.type === "string") buf += await renderBlockHtml(s.definition);
			continue;
		}
		buf += await renderBlockHtml(block);
	}
	flush();
	const firstProse = parts.findIndex((p) => p.kind === "prose");
	return renderTemplate`${parts.map((part, i) => part.kind === "prose" ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["tds-prose", dropCap && i === firstProse && "drop-cap"], "class:list")}>${unescapeHTML(part.html)}</div>` : part.kind === "product" ? renderTemplate`${renderComponent($$result, "ProductEmbed", $$ProductEmbed, {
		"slug": part.slug,
		"variant": part.variant,
		"lang": lang
	})}` : part.kind === "raw" ? renderTemplate`<div class="tds-block-embed">${unescapeHTML(part.html)}</div>` : showAds && ads?.publisherId ? renderTemplate`${renderComponent($$result, "AdSlot", $$AdSlot, {
		"client": ads.publisherId,
		"slot": part.slot ?? ads.slotInArticle ?? "",
		"lang": lang
	})}` : null)}`;
}, "/src/components/BlockRenderer.astro", void 0);
// src/components/article/ArticleSection.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleSection;
	const { id, heading } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section class="article-sec"><h2${addAttribute(id, "id")}><button class="sec-head" aria-expanded="true"${addAttribute(`${id}-body`, "aria-controls")}><span>${heading}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></button></h2><div class="sec-body"${addAttribute(`${id}-body`, "id")}><div class="sec-body-inner">${renderSlot($$result, $$slots["default"])}</div></div></section>`;
}, "/src/components/article/ArticleSection.astro", void 0);
// src/components/article/ArticleFaq.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleFaq = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleFaq;
	const { id, heading, items } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ArticleSection", $$ArticleSection, {
		"id": id,
		"heading": heading
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="tds-prose">${items.map((item) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h3>${item.q}</h3>${item.a.split(/\n\s*\n/).map((para) => renderTemplate`<p>${para.trim()}</p>`)}` })}`)}</div>` })}`;
}, "/src/components/article/ArticleFaq.astro", void 0);
// src/components/article/AuthorAvatar.astro
createAstro("https://blog.tracht-digital.de");
var $$AuthorAvatar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AuthorAvatar;
	const { name, avatarUrl, lang, size } = Astro.props;
	const byline = size === "byline";
	return renderTemplate`${avatarUrl ? renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(avatarUrl, "src")}${addAttribute(portraitAlt(name, lang), "alt")}${addAttribute(byline ? "w-7 h-7 rounded-full object-cover" : "w-16 h-16 rounded-full object-cover", "class")}${addAttribute(byline ? "28" : "64", "width")}${addAttribute(byline ? "28" : "64", "height")} loading="lazy">` : byline ? renderTemplate`<span aria-hidden="true" class="w-7 h-7 inline-flex items-center justify-center text-[11px] font-semibold tracking-wide" style="background: var(--tds-flat-tint); color: var(--color-primary);">${authorInitials(name)}</span>` : renderTemplate`<span aria-hidden="true" class="w-16 h-16 inline-flex items-center justify-center text-lg font-semibold tracking-wide text-white" style="background: var(--color-surface-navy); font-family: var(--font-display);">${authorInitials(name)}</span>`}`;
}, "/src/components/article/AuthorAvatar.astro", void 0);
// src/components/article/ArticleHeader.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleHeader;
	const { category, title, excerpt, publishedAt, updatedAt, dateLabel, updatedLabel, readingMinutes, author, translated, homeHref, lang, labels } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<header class="article-header mb-7"><div class="flex flex-wrap items-center gap-3.5 mb-3.5"><p class="eyebrow" style="color: var(--color-accent);">${category}</p><span aria-hidden="true" class="w-1 h-1 bg-[var(--color-line)] max-sm:hidden"></span><p class="text-[0.8125rem] text-[var(--color-muted)] tabular">${dateLabel && publishedAt && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<time${addAttribute(publishedAt, "datetime")}>${dateLabel}</time> ·${" "}` })}`}~${readingMinutes} ${labels.read}${updatedLabel && updatedAt && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${" · "}${labels.updated} <time${addAttribute(updatedAt, "datetime")}>${updatedLabel}</time>` })}`}</p></div><div class="title-row"><a${addAttribute(homeHref, "href")} class="back-rail"${addAttribute(labels.back, "aria-label")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></a><h1 class="display page-title" style="text-wrap: balance;">${title}</h1></div><p class="lead mt-3.5 text-[var(--color-muted)]" style="text-wrap: pretty;">${excerpt}</p><p class="mt-4 inline-flex items-center gap-2.5">${renderComponent($$result, "AuthorAvatar", $$AuthorAvatar, {
		"name": author.name,
		"avatarUrl": author.avatarUrl,
		"lang": lang,
		"size": "byline"
	})}${author.href ? renderTemplate`<a${addAttribute(author.href, "href")} class="text-[0.8125rem] font-medium link-underline">${author.name}</a>` : renderTemplate`<span class="text-[0.8125rem] font-medium">${author.name}</span>`}</p>${translated && renderTemplate`<p class="mt-4 text-[0.8125rem] text-[var(--color-muted)]"><span aria-hidden="true">🌐 </span>${labels.machine}</p>`}</header>`;
}, "/src/components/article/ArticleHeader.astro", void 0);
// src/components/article/ArticleNeighbours.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleNeighbours = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleNeighbours;
	const { newer, older, pfx, labels } = Astro.props;
	return renderTemplate`${(newer || older) && renderTemplate`${maybeRenderHead($$result)}<nav class="focus-hide jnl-panel jnl-tone-tint grid sm:grid-cols-2 gap-px"${addAttribute(labels.nav, "aria-label")}>${newer ? renderTemplate`<a${addAttribute(`${pfx}/${newer.slug}`, "href")} class="jnl-tile block px-5 py-4 group"><p class="eyebrow mb-2">← ${labels.newer}</p><p class="display-tight text-lg group-hover:text-[var(--color-primary)] transition-colors">${newer.title}</p></a>` : renderTemplate`<span class="hidden sm:block" aria-hidden="true"></span>`}${older && renderTemplate`<a${addAttribute(`${pfx}/${older.slug}`, "href")} class="jnl-tile block px-5 py-4 group sm:text-right"><p class="eyebrow mb-2">${labels.older} →</p><p class="display-tight text-lg group-hover:text-[var(--color-primary)] transition-colors">${older.title}</p></a>`}</nav>`}`;
}, "/src/components/article/ArticleNeighbours.astro", void 0);
// src/components/article/ArticleToc.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleToc = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleToc;
	const { sections, labels } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<nav class="toc"${addAttribute(labels.contents, "aria-label")} id="article-toc"><div class="toc-head"><p class="eyebrow toc-title">${labels.contents}</p><button type="button" class="toc-toggle" id="toc-toggle" aria-expanded="true" aria-controls="article-toc"${addAttribute(labels.tocCollapse, "title")}${addAttribute(labels.tocCollapse, "aria-label")}${addAttribute(labels.tocCollapse, "data-label-collapse")}${addAttribute(labels.tocExpand, "data-label-expand")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg></button></div><ol class="toc-list jnl-stack">${sections.map((sec) => renderTemplate`<li><a${addAttribute(`#${sec.id}`, "href")}${addAttribute(sec.id, "data-toc")} class="toc-link"><span class="toc-tick" aria-hidden="true"></span><span class="toc-label">${sec.heading}</span></a></li>`)}</ol></nav><script>
  (function () {
    try {
      var saved = (window.__tdsPrefs || {}).reader_toc || localStorage.getItem("tds-blog-toc");
      if (saved === "collapsed") {
        var m = document.getElementById("main");
        if (m) m.classList.add("toc-collapsed");
        var t = document.getElementById("toc-toggle");
        if (t) t.setAttribute("aria-expanded", "false");
      }
    } catch (e) {
      /* storage disabled — start expanded */
    }
  })();
<\/script>`;
}, "/src/components/article/ArticleToc.astro", void 0);
// src/components/article/AuthorBio.astro
createAstro("https://blog.tracht-digital.de");
var $$AuthorBio = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AuthorBio;
	const { author, fallback, lang, labels, credentials } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<aside class="focus-hide jnl-panel jnl-tone-tint grid grid-cols-[64px_1fr] gap-5 items-start">${renderComponent($$result, "AuthorAvatar", $$AuthorAvatar, {
		"name": author.name,
		"avatarUrl": author.avatarUrl,
		"lang": lang,
		"size": "bio"
	})}<div><p class="eyebrow mb-2">${labels.aboutAuthor}</p><p class="font-semibold">${author.href ? renderTemplate`<a${addAttribute(author.href, "href")} class="link-underline">${author.name}</a>` : author.name}${fallback && renderTemplate`<span class="font-normal text-sm text-[var(--color-muted)]">· ${labels.owner}</span>`}</p>${credentials && renderTemplate`<p class="text-sm mt-1">${credentials.line}</p>`}<p class="text-sm leading-relaxed text-[var(--color-muted)] mt-2" style="text-wrap: pretty;">${author.bio}</p>${credentials && renderTemplate`<p class="text-sm mt-3"><a${addAttribute(credentials.profile.href, "href")} class="link-underline" data-track="author-profile">${credentials.profile.label} →</a></p>`}</div></aside>`;
}, "/src/components/article/AuthorBio.astro", void 0);
// src/components/article/ArticleContact.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleContact = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleContact;
	const { href, labels } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<aside class="focus-hide jnl-panel jnl-tone-accent flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"${addAttribute(labels.contactHead, "aria-label")}><div><p class="eyebrow mb-1.5">${labels.contactHead}</p><p class="text-sm text-[var(--color-muted)]" style="max-width: 44ch; text-wrap: pretty;">${labels.contactLead}</p></div><a${addAttribute(href, "href")} class="btn-flat shrink-0" data-track="article-contact"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16"></rect><path d="m22 6-10 7L2 6"></path></svg><span>${labels.contactCta}</span></a></aside>`;
}, "/src/components/article/ArticleContact.astro", void 0);
// src/lib/articleFaq.ts
var FAQ_HEADING = /^(häufige fragen|fragen und antworten|faq|frequently asked questions|common questions)$/i;
var text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
/** Questions and answers from the article's FAQ section, if it has one. */
function faqFromSections(sections) {
	const section = sections.find((s) => FAQ_HEADING.test(s.heading.trim()));
	if (!section) return [];
	const out = [];
	const pieces = section.html.split(/<h3\b[^>]*>/i).slice(1);
	for (const piece of pieces) {
		const end = piece.search(/<\/h3>/i);
		if (end < 0) continue;
		const q = text(piece.slice(0, end));
		const a = text(piece.slice(end + 5));
		if (q !== "" && a !== "") out.push({
			q,
			a
		});
	}
	return out;
}
// src/lib/articleAnswer.ts
/** The short answer, or null when the post has none. */
function shortAnswerOf(post) {
	const text = post.shortAnswer?.trim() ?? "";
	return text === "" ? null : text;
}
/** The shop slug of the matching service, or null. */
function relatedProductOf(post) {
	const slug = post.relatedProduct?.trim() ?? "";
	return slug === "" ? null : slug;
}
/** The FAQ the editor entered for this post, without empty pairs. */
function faqOf(post) {
	return (post.faq ?? []).map((item) => ({
		q: item.question.trim(),
		a: item.answer.trim()
	})).filter((item) => item.q !== "" && item.a !== "");
}
/**
* The questions for `FAQPage`: the FAQ field when the post has one, otherwise
* the article's own `## Häufige Fragen` section. Never both, so a page carries
* at most one FAQPage node.
*/
function faqForSchema(post, sections) {
	const fromField = faqOf(post);
	return fromField.length > 0 ? fromField : faqFromSections(sections);
}
/**
* The from-price of a service: the lowest price among OUR OWN offers.
*
* An own price is ours to state and never goes stale, so it may sit on a cached
* page. An affiliate price may not (it expires after 24 hours, see
* `ProductEmbed.astro`), so affiliate offers never count here.
*/
function fromPrice(product) {
	let best = null;
	for (const offer of product.offers) {
		if (offer.kind !== "own" || offer.priceCents === null) continue;
		if (best === null || offer.priceCents < best.cents) best = {
			cents: offer.priceCents,
			currency: offer.currency
		};
	}
	return best;
}
// src/components/article/RelatedService.astro
createAstro("https://blog.tracht-digital.de");
var $$RelatedService = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RelatedService;
	const { slug, lang, contactHref, labels } = Astro.props;
	const product = slug ? await getShopProduct(slug, lang) : null;
	const price = product ? fromPrice(product) : null;
	return renderTemplate`${product ? renderTemplate`${maybeRenderHead($$result)}<aside class="focus-hide jnl-panel jnl-tone-accent flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"${addAttribute(labels.serviceHead, "aria-label")}><div><p class="eyebrow mb-1.5">${labels.serviceHead}</p><p class="font-semibold">${product.title}${price && renderTemplate`<span class="whitespace-nowrap">${" · "}${labels.serviceFrom} ${formatPrice(price.cents, price.currency, lang)}</span>`}</p><p class="text-sm text-[var(--color-muted)] mt-1" style="max-width: 52ch; text-wrap: pretty;">${product.teaser}</p></div><div class="flex flex-col items-start sm:items-end gap-2 shrink-0"><a${addAttribute(product.url, "href")} class="btn-flat" data-track="article-service"><span>${labels.serviceCta}</span></a><a${addAttribute(contactHref, "href")} class="link-underline text-sm" data-track="article-contact">${labels.contactCta}</a></div></aside>` : renderTemplate`${renderComponent($$result, "ArticleContact", $$ArticleContact, {
		"href": contactHref,
		"labels": labels
	})}`}`;
}, "/src/components/article/RelatedService.astro", void 0);
// src/components/article/ShortAnswer.astro
createAstro("https://blog.tracht-digital.de");
var $$ShortAnswer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShortAnswer;
	const { text, lang, labels } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="tds-prose" data-astro-cid-jxlc7qdy><aside class="tds-callout tds-callout--tip short-answer"${addAttribute(labels.shortAnswer, "aria-label")} data-astro-cid-jxlc7qdy><p data-astro-cid-jxlc7qdy><strong data-astro-cid-jxlc7qdy>${labels.shortAnswer}:</strong> ${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(inline(text, lang))}` })}</p></aside></div>`;
}, "/src/components/article/ShortAnswer.astro", void 0);
// src/lib/authorCredentials.ts
/**
* What the author box adds for Julian (2026-12-15, tds-blog-frontend#3 A):
* his role, how long he has worked in software development, and the link to
* the freelance profile that backs both. A guest author has no such data and
* shows the bio from the CMS alone; nothing here is invented for them.
*/
function authorCredentials(authorSlug, lang) {
	const f = siteConfig.founder;
	if (authorSlug !== f.slug) return null;
	return lang === "de" ? {
		line: `Inhaber & Entwickler, ${siteConfig.name} · Seit ${f.careerStartYear} in der Softwareentwicklung`,
		profile: {
			href: f.profileUrl,
			label: "Projekte und Werdegang im Freelancer-Profil"
		}
	} : {
		line: `Owner & developer, ${siteConfig.name} · In software development since ${f.careerStartYear}`,
		profile: {
			href: f.profileUrl,
			label: "Projects and career on the freelance profile"
		}
	};
}
// src/components/article/ReaderTools.astro
createAstro("https://blog.tracht-digital.de");
var $$ReaderTools = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ReaderTools;
	const { printHref, labels } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="reader-tools-anchor"><div class="reader-tools" role="toolbar"${addAttribute(labels.tools, "aria-label")} aria-orientation="vertical"><button type="button" class="reader-tool" id="zoom-in"${addAttribute(labels.zoomIn, "aria-label")}${addAttribute(labels.zoomIn, "title")}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path><path d="M11 8v6"></path><path d="M8 11h6"></path></svg></button><button type="button" class="reader-tool" id="zoom-out"${addAttribute(labels.zoomOut, "aria-label")}${addAttribute(labels.zoomOut, "title")}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path><path d="M8 11h6"></path></svg></button><button type="button" class="reader-tool" id="focus-toggle" aria-pressed="false"${addAttribute(labels.focus, "aria-label")}${addAttribute(labels.focusTitle, "title")}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path></svg></button><a${addAttribute(printHref, "href")} target="_blank" rel="noopener" class="reader-tool"${addAttribute(labels.print, "aria-label")}${addAttribute(labels.print, "title")}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v8H6z"></path></svg></a>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(themeToggleMarkup({
		labelToDark: labels.toDark,
		labelToLight: labels.toLight
	}))}` })}</div></div>`;
}, "/src/components/article/ReaderTools.astro", void 0);
// src/components/article/labels.ts
var LABELS = {
	de: {
		back: "Alle Beiträge",
		read: "Min. Lesezeit",
		updated: "aktualisiert",
		contents: "Inhalt",
		tocCollapse: "Inhalt einklappen",
		tocExpand: "Inhalt ausklappen",
		aboutAuthor: "Über den Autor",
		owner: "Inhaber, Tracht Digital Solutions",
		bio: "Entwickelt Software, Websites und Digitalisierungslösungen für kleine und mittlere Unternehmen, ansässig nahe Hamburg.",
		newer: "Neuerer Artikel",
		older: "Älterer Artikel",
		nav: "Artikel-Navigation",
		allArticles: "Alle Artikel",
		rss: "RSS abonnieren",
		print: "Drucken",
		tools: "Lesewerkzeuge",
		zoomIn: "Text vergrößern",
		toDark: "Auf Dunkel umschalten",
		toLight: "Auf Hell umschalten",
		zoomOut: "Text verkleinern",
		focus: "Fokusmodus",
		focusTitle: "Fokusmodus (Taste F)",
		machine: "Automatisch übersetzt, das Original ist auf Englisch verfasst.",
		contactHead: "Zusammenarbeiten",
		contactLead: "Tracht Digital Solutions mit Sitz nahe Hamburg entwickelt Websites, Onlineshops und individuelle Lösungen für Selbstständige sowie kleine und mittlere Unternehmen.",
		contactCta: "Unverbindlich anfragen",
		shortAnswer: "Kurz gesagt",
		faqHead: "Häufige Fragen",
		serviceHead: "Passende Leistung",
		serviceFrom: "ab",
		serviceCta: "Leistung ansehen"
	},
	en: {
		back: "All posts",
		read: "min read",
		updated: "updated",
		contents: "Contents",
		tocCollapse: "Collapse contents",
		tocExpand: "Expand contents",
		aboutAuthor: "About the author",
		owner: "Owner, Tracht Digital Solutions",
		bio: "Builds software, websites and digitalization solutions for small and medium-sized businesses, based near Hamburg.",
		newer: "Newer article",
		older: "Older article",
		nav: "Article navigation",
		allArticles: "All articles",
		rss: "Subscribe via RSS",
		print: "Print",
		tools: "Reading tools",
		zoomIn: "Larger text",
		toDark: "Switch to dark mode",
		toLight: "Switch to light mode",
		zoomOut: "Smaller text",
		focus: "Focus mode",
		focusTitle: "Focus mode (press F)",
		machine: "Machine-translated, the original is written in German.",
		contactHead: "Work together",
		contactLead: "I build websites, online shops and custom solutions for freelancers and small and mid-sized businesses, based near Hamburg.",
		contactCta: "Get in touch",
		shortAnswer: "In short",
		faqHead: "Frequently asked questions",
		serviceHead: "Matching service",
		serviceFrom: "from",
		serviceCta: "View the service"
	}
};
// src/lib/sections.ts
function slugify(text) {
	return text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "abschnitt";
}
function stripTags(html) {
	return html.replace(/<[^>]+>/g, "").trim();
}
function splitSections(html) {
	const matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)];
	if (matches.length === 0) return {
		intro: html,
		sections: []
	};
	const intro = html.slice(0, matches[0].index);
	const sections = [];
	const seen = /* @__PURE__ */ new Set();
	matches.forEach((m, i) => {
		const heading = stripTags(m[1]);
		let id = slugify(heading);
		while (seen.has(id)) id = `${id}-${i}`;
		seen.add(id);
		const bodyStart = (m.index ?? 0) + m[0].length;
		const bodyEnd = i + 1 < matches.length ? matches[i + 1].index : html.length;
		sections.push({
			id,
			heading,
			html: html.slice(bodyStart, bodyEnd)
		});
	});
	return {
		intro,
		sections
	};
}
// src/lib/blockSections.ts
function splitBlockSections(blocks) {
	const intro = [];
	const sections = [];
	const seen = /* @__PURE__ */ new Set();
	let current = null;
	for (const block of blocks) {
		if (block.type === "heading" && block.level === 2) {
			let id = slugify$1(block.text);
			while (seen.has(id)) id = `${id}-${sections.length}`;
			seen.add(id);
			current = {
				id,
				heading: block.text,
				blocks: []
			};
			sections.push(current);
			continue;
		}
		if (current) current.blocks.push(block);
		else intro.push(block);
	}
	return {
		intro,
		sections
	};
}
// src/components/Article.astro
createAstro("https://blog.tracht-digital.de");
var $$Article = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Article;
	const { localized, lang, posts, indexing } = Astro.props;
	const { post, bodyHtml, blocks, translated } = localized;
	const labels = LABELS[lang];
	const isBlocks = blocks != null;
	const snippets = isBlocks ? await blogSnippets() : [];
	const ads = await adsConfig();
	const adsMode = effectiveAdsMode(post.adsMode, ads);
	const showManualAds = adsMode === "manual" && !isBlocks;
	const showBlockAds = adsMode !== "off";
	const pfx = lang === "en" ? "/en" : "";
	const homeHref = `${pfx}/`;
	const printHref = `${pfx}/${post.slug}/print`;
	const mdSplit = isBlocks ? {
		intro: "",
		sections: []
	} : splitSections(bodyHtml);
	const blkSplit = isBlocks ? splitBlockSections(blocks) : {
		intro: [],
		sections: []
	};
	const faqItems = faqOf(post);
	const faqSection = {
		id: "artikel-faq",
		heading: labels.faqHead
	};
	const sections = [...(isBlocks ? blkSplit.sections : mdSplit.sections).map((s) => ({
		id: s.id,
		heading: s.heading
	})), ...faqItems.length > 0 ? [faqSection] : []];
	const shortAnswer = shortAnswerOf(post);
	const introParts = splitProductShortcodes(mdSplit.intro);
	const sectionParts = mdSplit.sections.map((sec) => ({
		...sec,
		parts: splitProductShortcodes(sec.html)
	}));
	const faq = faqForSchema(post, isBlocks ? [] : mdSplit.sections);
	const showToc = sections.length >= 2;
	const { newer, older } = chronologicalNeighbours(posts, post.slug);
	const explicitCover = post.coverHint?.startsWith("http") ? post.coverHint : void 0;
	const cover = explicitCover ? imageHints(explicitCover, lang) : void 0;
	const plain = articlePlainText(localized);
	const wordCount = countWords(plain);
	const readingMinutes$1 = readingMinutes(wordCount);
	const ogImagePath = explicitCover ?? `/og/${lang}/${post.slug}.png`;
	const imageUrl = ogImagePath.startsWith("http") ? ogImagePath : new URL(ogImagePath, siteConfig.url).toString();
	const postUrl = new URL(`${pfx}/${post.slug}`, siteConfig.url).toString();
	const contactUrl = `https://tracht-digital.de${pfx}/#contact`;
	const metaDesc = postDescription(post.metaDescription, post.excerpt, lang);
	const byline = {
		name: post.author?.name ?? fallbackAuthorName(lang),
		href: post.author ? authorHref(lang, post.author.slug) : null,
		avatarUrl: post.author?.avatarUrl ?? null,
		bio: post.author?.bio ?? labels.bio
	};
	const jsonLd = [
		blogPostingSchema({
			slug: post.slug,
			title: post.title,
			excerpt: metaDesc,
			body: plain,
			category: post.category,
			publishedAt: post.publishedAt,
			updatedAt: post.updatedAt ?? null,
			lang,
			imageUrl,
			wordCount,
			readingMinutes: readingMinutes$1,
			citations: articleCitations(localized),
			author: post.author ? {
				name: post.author.name,
				url: byline.href ? new URL(byline.href, siteConfig.url).toString() : null
			} : null,
			tags: post.tags
		}),
		organizationSchema(),
		breadcrumbSchema([
			{
				name: "Ratgeber",
				url: `${siteConfig.url}${homeHref}`
			},
			{
				name: post.category,
				url: new URL(categoryHref(lang, categorySlug(post.category)), siteConfig.url).toString()
			},
			{
				name: post.title,
				url: postUrl
			}
		]),
		...faq.length > 0 ? [faqPageSchema(faq)] : []
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": pageTitle(post.title),
		"description": metaDesc,
		"lang": lang,
		"ogImage": explicitCover,
		"article": {
			publishedTime: post.publishedAt,
			modifiedTime: post.updatedAt,
			author: byline.name,
			section: post.category,
			slug: post.slug
		},
		"jsonLd": jsonLd,
		"noindex": indexing.noindex,
		"altUrl": indexing.hasTwin ? void 0 : null,
		"switchPath": indexing.noindex ? `${lang === "en" ? "" : "/en"}/${post.slug}` : void 0,
		"sidebar": true,
		"focusable": true,
		"adsMode": adsMode,
		"reader": { printHref },
		"hasToc": showToc
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div id="reading-progress" class="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left scale-x-0 bg-[var(--color-accent)]" aria-hidden="true"></div><main id="main"${addAttribute(["article-shell px-5 sm:px-6 md:px-8 py-10 lg:py-12", showToc && "has-toc"], "class:list")}>${showToc && renderTemplate`${renderComponent($$result, "ArticleToc", $$ArticleToc, {
		"sections": sections,
		"labels": labels
	})}`}<article class="article-col"><div class="article-read" data-season-find="article" data-season-find-edge="br"><div class="article-zoom">${renderComponent($$result, "ArticleHeader", $$ArticleHeader, {
		"category": post.category,
		"title": post.title,
		"excerpt": post.excerpt,
		"publishedAt": post.publishedAt,
		"updatedAt": post.updatedAt,
		"dateLabel": formatPostDate(post.publishedAt, lang),
		"updatedLabel": laterUpdateLabel(post.publishedAt, post.updatedAt, lang),
		"readingMinutes": readingMinutes$1,
		"author": byline,
		"translated": translated,
		"homeHref": homeHref,
		"lang": lang,
		"labels": labels
	})}${explicitCover && renderTemplate`<div class="article-cover relative mb-7"><img${addAttribute(explicitCover, "src")}${addAttribute(cover?.alt ?? post.title, "alt")}${addAttribute(cover?.srcSet, "srcset")} sizes="(min-width: 64rem) 82rem, 100vw"${addAttribute(cover?.width ?? 1440, "width")}${addAttribute(cover?.height ?? 960, "height")} loading="eager" decoding="async" class="w-full aspect-[3/2] object-cover">${renderComponent($$result, "AiImageLabel", AiImageLabel, {
		"src": explicitCover,
		"lang": lang
	})}</div>`}</div>${renderComponent($$result, "ReaderTools", $$ReaderTools, {
		"printHref": printHref,
		"labels": labels
	})}<div class="article-zoom mt-4 pb-10">${shortAnswer && renderTemplate`${renderComponent($$result, "ShortAnswer", $$ShortAnswer, {
		"text": shortAnswer,
		"lang": lang,
		"labels": labels
	})}`}${isBlocks ? blkSplit.intro.length > 0 && renderTemplate`${renderComponent($$result, "BlockRenderer", $$BlockRenderer, {
		"blocks": blkSplit.intro,
		"ads": ads,
		"showAds": showBlockAds,
		"lang": lang,
		"snippets": snippets,
		"dropCap": true
	})}` : introParts.map((part, i) => part.kind === "html" ? renderTemplate`<div${addAttribute(["tds-prose", i === 0 && "drop-cap"], "class:list")}>${unescapeHTML(part.html)}</div>` : renderTemplate`${renderComponent($$result, "ProductEmbed", $$ProductEmbed, {
		"slug": part.slug,
		"variant": part.variant,
		"lang": lang
	})}`)}${showManualAds && ads.slotInArticle && renderTemplate`${renderComponent($$result, "AdSlot", $$AdSlot, {
		"client": ads.publisherId,
		"slot": ads.slotInArticle,
		"lang": lang
	})}`}${isBlocks ? blkSplit.sections.map((sec) => renderTemplate`${renderComponent($$result, "ArticleSection", $$ArticleSection, {
		"id": sec.id,
		"heading": sec.heading
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlockRenderer", $$BlockRenderer, {
		"blocks": sec.blocks,
		"ads": ads,
		"showAds": showBlockAds,
		"lang": lang,
		"snippets": snippets
	})}` })}`) : sectionParts.map((sec) => renderTemplate`${renderComponent($$result, "ArticleSection", $$ArticleSection, {
		"id": sec.id,
		"heading": sec.heading
	}, { "default": ($$result) => renderTemplate`${sec.parts.map((part) => part.kind === "html" ? renderTemplate`<div class="tds-prose">${unescapeHTML(part.html)}</div>` : renderTemplate`${renderComponent($$result, "ProductEmbed", $$ProductEmbed, {
		"slug": part.slug,
		"variant": part.variant,
		"lang": lang
	})}`)}` })}`)}${faqItems.length > 0 && renderTemplate`${renderComponent($$result, "ArticleFaq", $$ArticleFaq, {
		"id": faqSection.id,
		"heading": faqSection.heading,
		"items": faqItems
	})}`}${showManualAds && ads.slotEndArticle && renderTemplate`${renderComponent($$result, "AdSlot", $$AdSlot, {
		"client": ads.publisherId,
		"slot": ads.slotEndArticle,
		"lang": lang
	})}`}</div></div><div class="jnl-article-end">${renderComponent($$result, "RelatedService", $$RelatedService, {
		"slug": relatedProductOf(post),
		"lang": lang,
		"contactHref": contactUrl,
		"labels": labels
	})}${renderComponent($$result, "AuthorBio", $$AuthorBio, {
		"author": byline,
		"fallback": !post.author,
		"lang": lang,
		"labels": labels,
		"credentials": authorCredentials(post.author?.slug, lang)
	})}${renderComponent($$result, "ProductSlot", $$ProductSlot, {
		"class": "focus-hide",
		"slotKey": "blog-article-end",
		"lang": lang,
		"category": post.category
	})}${renderComponent($$result, "RelatedArticles", $$RelatedArticles, {
		"class": "focus-hide",
		"posts": posts,
		"currentSlug": post.slug,
		"currentCategory": post.category,
		"lang": lang
	})}${renderComponent($$result, "TagList", $$TagList, {
		"class": "focus-hide jnl-panel jnl-tone-sand",
		"tags": post.tags,
		"lang": lang,
		"label": "Tags"
	})}${renderComponent($$result, "ArticleNeighbours", $$ArticleNeighbours, {
		"newer": newer,
		"older": older,
		"pfx": pfx,
		"labels": labels
	})}<footer class="jnl-panel jnl-tone-sand flex flex-wrap items-baseline justify-between gap-4 text-sm"><a${addAttribute(homeHref, "href")} class="link-underline text-[var(--color-accent)]">← ${labels.allArticles}</a><a${addAttribute(`${pfx}/rss`, "href")} class="link-underline text-[var(--color-muted)]">${labels.rss}</a></footer></div></article></main>${renderScript($$result, "/src/components/Article.astro?astro&type=script&index=0&lang.ts")}${renderScript($$result, "/src/components/Article.astro?astro&type=script&index=1&lang.ts")}${renderScript($$result, "/src/components/Article.astro?astro&type=script&index=2&lang.ts")}${renderScript($$result, "/src/components/Article.astro?astro&type=script&index=3&lang.ts")}<div hidden${addAttribute(JSON.stringify(interestTopics(post)), "data-interest-topics")}></div>${renderScript($$result, "/src/components/Article.astro?astro&type=script&index=4&lang.ts")}` })}`;
}, "/src/components/Article.astro", void 0);
export { $$Article as t };
