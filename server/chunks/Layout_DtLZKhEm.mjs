import { At as AstroError, C as renderComponent, F as defineScriptVars, Ht as InvalidComponentArgs, I as unescapeHTML, L as createRenderInstruction, M as maybeRenderHead, N as renderHead, O as renderSlot, P as addAttribute, j as renderTemplate, w as Fragment$2 } from "./sequence_B2Fiescb.mjs";
import { n as GUEST_POST_PATH } from "./guestPost_DTpPWN_f.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { D as createImageCatalog, F as serializeJsonLd, I as tdsPlaceholder, _ as cookieBannerEnabled, c as byAuthor, d as corpus, f as categorySlug, h as adsConfig, l as byCategory, p as getTaxonomy, s as archivePage, u as byTag } from "./cache_CW3Zlk0E.mjs";
import { a as entdeckenLabels, c as primaryNav, d as LEGAL_LINKS, f as propertyContact, i as categoryHref, l as tagHref, n as TOOLS_URL, o as isActiveNav, p as propertyNav, s as isEntdeckenActive, t as SHOP_URL, u as topicsHref } from "./nav_fWBXpWwX.mjs";
import { n as siteConfig } from "./seo_DvL0-_5L.mjs";
import { i as isIndexedTag, r as isExcluded } from "./sitemapExclusions_DSv5kppZ.mjs";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { flushSync } from "react-dom";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/lib/imageCatalog.ts
/**
* The generated editorial image catalogue (tds-shared helper). The pictures are
* served by the marketing site, not by this host, so the `srcset` has to be
* absolute: a site-relative candidate resolves to blog.tracht-digital.de and 404s.
*/
var { imageInfo, imageHints, imageObject } = createImageCatalog({
	"/images/services/04-webauftritt-editorial.webp": {
		"src": "/images/services/04-webauftritt-editorial.webp",
		"width": 1536,
		"height": 960,
		"alt": {
			"de": "Laptop, Telefon und Layoutkarten als Symbol für Webauftritte und Onlineshops.",
			"en": "Laptop, phone and layout cards illustrating websites and online shops."
		},
		"variants": [
			{
				"src": "/images/services/04-webauftritt-editorial-480.webp",
				"width": 480,
				"height": 300,
				"hash": "60f5b6478bf8",
				"bytes": 19936
			},
			{
				"src": "/images/services/04-webauftritt-editorial-800.webp",
				"width": 800,
				"height": 500,
				"hash": "39435f9b3ea9",
				"bytes": 38584
			},
			{
				"src": "/images/services/04-webauftritt-editorial-960.webp",
				"width": 960,
				"height": 600,
				"hash": "a566c32dfcda",
				"bytes": 48868
			},
			{
				"src": "/images/services/04-webauftritt-editorial-1440.webp",
				"width": 1440,
				"height": 900,
				"hash": "d0b35926e427",
				"bytes": 81590
			},
			{
				"src": "/images/services/04-webauftritt-editorial.webp",
				"width": 1536,
				"height": 960,
				"hash": "b7c19dfb25c7",
				"bytes": 88872
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/services/01-beratung-editorial.webp": {
		"src": "/images/services/01-beratung-editorial.webp",
		"width": 1536,
		"height": 960,
		"alt": {
			"de": "Hände und Planungskarten als Symbol für Beratung und Konzeption.",
			"en": "Hands and planning cards illustrating consulting and planning."
		},
		"variants": [
			{
				"src": "/images/services/01-beratung-editorial-480.webp",
				"width": 480,
				"height": 300,
				"hash": "c96a5c5b6190",
				"bytes": 20724
			},
			{
				"src": "/images/services/01-beratung-editorial-800.webp",
				"width": 800,
				"height": 500,
				"hash": "ae2317dc601b",
				"bytes": 41964
			},
			{
				"src": "/images/services/01-beratung-editorial-960.webp",
				"width": 960,
				"height": 600,
				"hash": "0f0f4762e72e",
				"bytes": 53052
			},
			{
				"src": "/images/services/01-beratung-editorial-1440.webp",
				"width": 1440,
				"height": 900,
				"hash": "a5acf2608937",
				"bytes": 94196
			},
			{
				"src": "/images/services/01-beratung-editorial.webp",
				"width": 1536,
				"height": 960,
				"hash": "ea83ab5c2f1b",
				"bytes": 104394
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/services/02-prozesse-editorial.webp": {
		"src": "/images/services/02-prozesse-editorial.webp",
		"width": 1536,
		"height": 960,
		"alt": {
			"de": "Geordnete Ablagen und Paket als Symbol für betriebliche Prozessoptimierung.",
			"en": "Organised trays and a parcel illustrating business process optimisation."
		},
		"variants": [
			{
				"src": "/images/services/02-prozesse-editorial-480.webp",
				"width": 480,
				"height": 300,
				"hash": "f828d102d4bc",
				"bytes": 25666
			},
			{
				"src": "/images/services/02-prozesse-editorial-800.webp",
				"width": 800,
				"height": 500,
				"hash": "abd69aa2bc41",
				"bytes": 53876
			},
			{
				"src": "/images/services/02-prozesse-editorial-960.webp",
				"width": 960,
				"height": 600,
				"hash": "ca405e056fcc",
				"bytes": 69158
			},
			{
				"src": "/images/services/02-prozesse-editorial-1440.webp",
				"width": 1440,
				"height": 900,
				"hash": "b9bb140329b7",
				"bytes": 126318
			},
			{
				"src": "/images/services/02-prozesse-editorial.webp",
				"width": 1536,
				"height": 960,
				"hash": "c0083d387fbb",
				"bytes": 140234
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/services/03-loesungen-editorial.webp": {
		"src": "/images/services/03-loesungen-editorial.webp",
		"width": 1536,
		"height": 960,
		"alt": {
			"de": "Verbundene Geräte als Symbol für individuelle digitale Lösungen.",
			"en": "Connected devices illustrating tailored digital solutions."
		},
		"variants": [
			{
				"src": "/images/services/03-loesungen-editorial-480.webp",
				"width": 480,
				"height": 300,
				"hash": "79252947ebee",
				"bytes": 18048
			},
			{
				"src": "/images/services/03-loesungen-editorial-800.webp",
				"width": 800,
				"height": 500,
				"hash": "c2b80de7d62c",
				"bytes": 35080
			},
			{
				"src": "/images/services/03-loesungen-editorial-960.webp",
				"width": 960,
				"height": 600,
				"hash": "2be9a41555f2",
				"bytes": 44272
			},
			{
				"src": "/images/services/03-loesungen-editorial-1440.webp",
				"width": 1440,
				"height": 900,
				"hash": "a17d1dc12dae",
				"bytes": 74422
			},
			{
				"src": "/images/services/03-loesungen-editorial.webp",
				"width": 1536,
				"height": 960,
				"hash": "a629dd4011fb",
				"bytes": 81458
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/sections/hero-editorial.webp": {
		"src": "/images/sections/hero-editorial.webp",
		"width": 1642,
		"height": 924,
		"alt": {
			"de": "Ruhiger digitaler Arbeitsplatz als redaktionelles Symbolbild.",
			"en": "A calm digital workspace as an editorial illustration."
		},
		"variants": [
			{
				"src": "/images/sections/hero-editorial-480.webp",
				"width": 480,
				"height": 270,
				"hash": "b85e2de66e2c",
				"bytes": 10466
			},
			{
				"src": "/images/sections/hero-editorial-800.webp",
				"width": 800,
				"height": 450,
				"hash": "4d8d5e84e591",
				"bytes": 23228
			},
			{
				"src": "/images/sections/hero-editorial-960.webp",
				"width": 960,
				"height": 540,
				"hash": "69f1e6f51c3a",
				"bytes": 30538
			},
			{
				"src": "/images/sections/hero-editorial-1440.webp",
				"width": 1440,
				"height": 810,
				"hash": "f63677c76ccb",
				"bytes": 57630
			},
			{
				"src": "/images/sections/hero-editorial.webp",
				"width": 1642,
				"height": 924,
				"hash": "e5f5aab461ca",
				"bytes": 70074
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/sections/why-me-editorial.webp": {
		"src": "/images/sections/why-me-editorial.webp",
		"width": 1860,
		"height": 840,
		"alt": {
			"de": "Bücher und Notizbuch als Symbol für sorgfältige digitale Arbeit.",
			"en": "Books and a notebook illustrating careful digital work."
		},
		"variants": [
			{
				"src": "/images/sections/why-me-editorial-480.webp",
				"width": 480,
				"height": 217,
				"hash": "2a5ccfdbf1c5",
				"bytes": 11394
			},
			{
				"src": "/images/sections/why-me-editorial-800.webp",
				"width": 800,
				"height": 361,
				"hash": "8434d65dbfa1",
				"bytes": 24146
			},
			{
				"src": "/images/sections/why-me-editorial-960.webp",
				"width": 960,
				"height": 434,
				"hash": "e78232600815",
				"bytes": 32518
			},
			{
				"src": "/images/sections/why-me-editorial-1440.webp",
				"width": 1440,
				"height": 650,
				"hash": "e49416a74857",
				"bytes": 72534
			},
			{
				"src": "/images/sections/why-me-editorial.webp",
				"width": 1860,
				"height": 840,
				"hash": "157cf2cbf983",
				"bytes": 110768
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/sections/contact-editorial.webp": {
		"src": "/images/sections/contact-editorial.webp",
		"width": 1860,
		"height": 840,
		"alt": {
			"de": "Telefon und Notizbuch als Symbol für ein Projektgespräch.",
			"en": "Phone and notebook illustrating a project conversation."
		},
		"variants": [
			{
				"src": "/images/sections/contact-editorial-480.webp",
				"width": 480,
				"height": 217,
				"hash": "d230c8706ef2",
				"bytes": 6158
			},
			{
				"src": "/images/sections/contact-editorial-800.webp",
				"width": 800,
				"height": 361,
				"hash": "ed6272bf21b0",
				"bytes": 11294
			},
			{
				"src": "/images/sections/contact-editorial-960.webp",
				"width": 960,
				"height": 434,
				"hash": "288f00ebc757",
				"bytes": 14250
			},
			{
				"src": "/images/sections/contact-editorial-1440.webp",
				"width": 1440,
				"height": 650,
				"hash": "6db10079139a",
				"bytes": 24616
			},
			{
				"src": "/images/sections/contact-editorial.webp",
				"width": 1860,
				"height": 840,
				"hash": "1c3384c084ae",
				"bytes": 35340
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/power-2026.webp": {
		"src": "/images/editorial/power-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Notstromgerät und Steckdosenleiste als Symbol für Stromschutz im Büro.",
			"en": "Backup power unit and power strip illustrating office power protection."
		},
		"variants": [
			{
				"src": "/images/editorial/power-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "d7d784fd1a74",
				"bytes": 23748
			},
			{
				"src": "/images/editorial/power-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "5e6bdc0dddfe",
				"bytes": 48930
			},
			{
				"src": "/images/editorial/power-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "68c39a3ea19d",
				"bytes": 62758
			},
			{
				"src": "/images/editorial/power-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "642c15deea08",
				"bytes": 107984
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/mobile-2026.webp": {
		"src": "/images/editorial/mobile-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop und Zubehör am Zugfenster als Symbol für mobiles Arbeiten.",
			"en": "Laptop and accessories beside a train window illustrating mobile work."
		},
		"variants": [
			{
				"src": "/images/editorial/mobile-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "974e4b65c144",
				"bytes": 20622
			},
			{
				"src": "/images/editorial/mobile-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "6228bc1db9c6",
				"bytes": 43988
			},
			{
				"src": "/images/editorial/mobile-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "0d186e209549",
				"bytes": 57432
			},
			{
				"src": "/images/editorial/mobile-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "29b802a6bbb9",
				"bytes": 99894
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/paper-2026.webp": {
		"src": "/images/editorial/paper-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Dokumentenscanner und Ablage als Symbol für ein papierloses Büro.",
			"en": "Document scanner and filing folder illustrating a paperless office."
		},
		"variants": [
			{
				"src": "/images/editorial/paper-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "0ce3319555c0",
				"bytes": 19424
			},
			{
				"src": "/images/editorial/paper-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "d30174e3d275",
				"bytes": 37118
			},
			{
				"src": "/images/editorial/paper-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "afe10fa2153d",
				"bytes": 48562
			},
			{
				"src": "/images/editorial/paper-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "1aa58949cda4",
				"bytes": 84206
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/video-2026.webp": {
		"src": "/images/editorial/video-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Kamera, Mikrofon und Bildschirm als Symbol für Videocalls und Homeoffice.",
			"en": "Camera, microphone and monitor illustrating video calls and home working."
		},
		"variants": [
			{
				"src": "/images/editorial/video-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "af9bd6a52ad9",
				"bytes": 24514
			},
			{
				"src": "/images/editorial/video-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "e69c48f9024b",
				"bytes": 52054
			},
			{
				"src": "/images/editorial/video-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "5924499c51ad",
				"bytes": 68362
			},
			{
				"src": "/images/editorial/video-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "ea5797b08b7b",
				"bytes": 121580
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/keys-2026.webp": {
		"src": "/images/editorial/keys-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "USB-Sicherheitsschlüssel als Symbol für Passkeys und sichere Anmeldung.",
			"en": "USB security keys illustrating passkeys and secure sign-in."
		},
		"variants": [
			{
				"src": "/images/editorial/keys-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "20834be31ba0",
				"bytes": 21128
			},
			{
				"src": "/images/editorial/keys-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "ab2100c24f76",
				"bytes": 51312
			},
			{
				"src": "/images/editorial/keys-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "222a82cb2467",
				"bytes": 69380
			},
			{
				"src": "/images/editorial/keys-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "873c586892da",
				"bytes": 128932
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/backup-2026.webp": {
		"src": "/images/editorial/backup-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Separate Datenträger als Symbol für betriebliche Datensicherung.",
			"en": "Separate storage drives illustrating business backups."
		},
		"variants": [
			{
				"src": "/images/editorial/backup-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "d405f4bd64d8",
				"bytes": 19032
			},
			{
				"src": "/images/editorial/backup-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "a217dab7afd4",
				"bytes": 38504
			},
			{
				"src": "/images/editorial/backup-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "3ae1fe347856",
				"bytes": 51218
			},
			{
				"src": "/images/editorial/backup-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "050426db9d20",
				"bytes": 93992
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/wifi-2026.webp": {
		"src": "/images/editorial/wifi-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Netzwerkgerät und Kabel als Symbol für Büro-WLAN.",
			"en": "Network device and cable illustrating office Wi-Fi."
		},
		"variants": [
			{
				"src": "/images/editorial/wifi-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "3d4d63b8bc7b",
				"bytes": 19572
			},
			{
				"src": "/images/editorial/wifi-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "7b6501d118a3",
				"bytes": 39786
			},
			{
				"src": "/images/editorial/wifi-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "f79cec252daf",
				"bytes": 51660
			},
			{
				"src": "/images/editorial/wifi-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "deefaf77136c",
				"bytes": 101872
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/inventory-2026.webp": {
		"src": "/images/editorial/inventory-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Smartphone am Warenregal als Symbol für mobile Produktpflege.",
			"en": "Smartphone beside a product shelf illustrating mobile inventory management."
		},
		"variants": [
			{
				"src": "/images/editorial/inventory-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "46c40b23427a",
				"bytes": 19154
			},
			{
				"src": "/images/editorial/inventory-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "4c80e50ecce2",
				"bytes": 37068
			},
			{
				"src": "/images/editorial/inventory-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "2bb5aa995d36",
				"bytes": 47028
			},
			{
				"src": "/images/editorial/inventory-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "177d5f30a803",
				"bytes": 79974
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/services/05-kundenportale-editorial.webp": {
		"src": "/images/services/05-kundenportale-editorial.webp",
		"width": 1536,
		"height": 960,
		"alt": {
			"de": "Geordnete Unterlagen und Geräte als Symbol für Kundenportale.",
			"en": "Organised documents and devices illustrating customer portals."
		},
		"variants": [
			{
				"src": "/images/services/05-kundenportale-editorial-480.webp",
				"width": 480,
				"height": 300,
				"hash": "1ce9f0a7d5c8",
				"bytes": 22124
			},
			{
				"src": "/images/services/05-kundenportale-editorial-800.webp",
				"width": 800,
				"height": 500,
				"hash": "8ed3bd85e3d5",
				"bytes": 47446
			},
			{
				"src": "/images/services/05-kundenportale-editorial-960.webp",
				"width": 960,
				"height": 600,
				"hash": "49e09738d2ec",
				"bytes": 62984
			},
			{
				"src": "/images/services/05-kundenportale-editorial-1440.webp",
				"width": 1440,
				"height": 900,
				"hash": "bf3fe4109e85",
				"bytes": 113342
			},
			{
				"src": "/images/services/05-kundenportale-editorial.webp",
				"width": 1536,
				"height": 960,
				"hash": "9390500621fd",
				"bytes": 125462
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/pi-imager-android-2026.webp": {
		"src": "/images/editorial/pi-imager-android-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Pi Imager für Android auf Tablet und Handy, mit fertig vorbereitetem Image und Modellauswahl.",
			"en": "Pi Imager for Android on tablet and phone, with a prepared image and the model picker (German interface)."
		},
		"variants": [
			{
				"src": "/images/editorial/pi-imager-android-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "5b0c7d5f701d",
				"bytes": 11582
			},
			{
				"src": "/images/editorial/pi-imager-android-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "78b368ab7005",
				"bytes": 27026
			},
			{
				"src": "/images/editorial/pi-imager-android-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "5634d70a0499",
				"bytes": 35362
			},
			{
				"src": "/images/editorial/pi-imager-android-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "56d1a5608056",
				"bytes": 62258
			}
		]
	},
	"/images/editorial/wparted-2026.webp": {
		"src": "/images/editorial/wparted-2026.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "WParted mit Datenträgerkarte, Partitionsliste und einer ausstehenden Operation.",
			"en": "WParted with a disk map, a partition list and one pending operation (German interface)."
		},
		"variants": [
			{
				"src": "/images/editorial/wparted-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "a86ca87d26e2",
				"bytes": 11576
			},
			{
				"src": "/images/editorial/wparted-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "aa1b2897d159",
				"bytes": 25430
			},
			{
				"src": "/images/editorial/wparted-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "ca8350fdfff1",
				"bytes": 33132
			},
			{
				"src": "/images/editorial/wparted-2026.webp",
				"width": 1440,
				"height": 960,
				"hash": "e2a9ebbc0807",
				"bytes": 58300
			}
		]
	}
}, {
	origin: "https://tracht-digital.de",
	about: "page",
	absoluteSrcSet: true
});
// node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url
var plus_jakarta_sans_latin_wght_normal_default = "/_astro/plus-jakarta-sans-latin-wght-normal.eXO_dkmS.woff2";
// node_modules/@fontsource/lato/files/lato-latin-900-normal.woff2?url
var lato_latin_900_normal_default = "/_astro/lato-latin-900-normal.C3uaq3BA.woff2";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ACLT4QON.js
var translations = {
	de: {
		nav: {
			about: "Über mich",
			services: "Leistungen",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Prozess",
			blog: "Ratgeber",
			contact: "Kontakt",
			cta: "Unverbindlich anfragen",
			pricing: "Preise"
		},
		blog: {
			label: "Ratgeber",
			headline: "Ratgeber für",
			headlineAccent: "Betriebe",
			readMore: "Weiterlesen",
			allPosts: "Alle Artikel",
			posts: [
				{
					category: "Digitalisierung",
					title: "Digitalisierung fängt nicht beim Großprojekt an.",
					excerpt: "Sie fängt bei dem einen Ablauf an, der Sie jede Woche Stunden kostet, und den außer Ihnen niemand sieht.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "Handgeschriebene Liste auf einem Klemmbrett neben einem Laptop, warmes Morgenlicht, Werkstatt im Hintergrund."
				},
				{
					category: "Webshop",
					title: "Lohnt sich ein Webshop für mein Ladengeschäft?",
					excerpt: "Nicht für jedes Sortiment. Vier Fragen, die die Antwort meist schon vorwegnehmen.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "Ladentheke von oben, Produkte, ein Notizblock und ein Smartphone mit offener Produktliste."
				},
				{
					category: "Werkzeuge",
					title: "Excel-Tabelle oder eigenes Werkzeug?",
					excerpt: "Eine Tabelle ist erstaunlich weit tragfähig. Es gibt aber drei Punkte, an denen sie zuverlässig kippt.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "Bildschirm mit einer weit gescrollten Tabelle, daneben ein Notizzettel mit Formelfragment."
				}
			]
		},
		contact: {
			label: "Kontakt",
			headline: "Kontakt",
			headlineAccent: "",
			sub: "Zwei Sätze dazu, wo es hakt, genügen. Antwort in der Regel innerhalb von 24 Stunden.",
			form: {
				name: "Name",
				namePlaceholder: "Hanna Schmidt",
				email: "E-Mail",
				emailPlaceholder: "hanna@manufaktur.de",
				company: "Unternehmen (optional)",
				companyPlaceholder: "Schmidt Manufaktur",
				message: "Nachricht",
				messagePlaceholder: "Wir pflegen unsere Preise noch in drei Listen gleichzeitig. Das kostet jede Woche einen halben Tag.",
				consent: "Ich willige in die Verarbeitung meiner Daten gemäß der",
				consentLink: "Datenschutzerklärung",
				consentSuffix: "ein.",
				submit: "Nachricht senden",
				submitting: "Wird gesendet …",
				successTitle: "Nachricht erhalten!",
				successMessage: "Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von 24 Stunden.",
				errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal."
			},
			info: {
				emailLabel: "E-Mail",
				phoneLabel: "Handy",
				locationLabel: "Standort",
				socialLabel: "Social",
				email: "kontakt@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · nähe Hamburg"
			}
		},
		footer: {
			slogan: "Websites, Software und Digitalisierung für Betriebe.",
			tagline: "Aus der Nähe von Hamburg.",
			nav: "Navigation",
			contactTitle: "Kontakt",
			copyright: "© 2026 Tracht Digital Solutions. Alle Rechte vorbehalten.",
			impressum: "Impressum",
			datenschutz: "Datenschutz",
			pricing: "Preise"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			message: "Mindestens 20 Zeichen, bitte.",
			consent: "Zustimmung erforderlich."
		},
		cookieNotice: {
			label: "Hinweis zu Cookies und Datenschutz",
			siteText: "Keine Tracking-Cookies: Nur technisch nötige Einstellungen wie das Farbschema bleiben lokal im Browser.",
			panelText: "Dieser Bereich verwendet ausschließlich ein technisch notwendiges Cookie für die sichere Anmeldung (Session-Cookie). Es findet kein Tracking statt.",
			privacy: "Mehr in der Datenschutzerklärung.",
			accept: "Verstanden",
			consentText: "Wir zeigen auf diesem Blog Werbung von Google AdSense. Dafür werden nur mit Ihrer Einwilligung Cookies und ähnliche Technologien zu Werbezwecken gesetzt. Ihre Wahl ist freiwillig und jederzeit änderbar.",
			consentAccept: "Akzeptieren",
			consentDecline: "Ablehnen"
		},
		consent: {
			label: "Datenschutz-Einstellungen",
			title: "Ihre Auswahl",
			intro: "Notwendige Speicherung ist immer aktiv, alles Weitere nur mit Zustimmung.",
			privacy: "Datenschutzerklärung",
			imprint: "Impressum",
			acceptAll: "Alle akzeptieren",
			necessaryOnly: "Nur notwendige",
			settings: "Einstellungen",
			save: "Auswahl speichern",
			close: "Schließen",
			manage: "Cookie-Einstellungen",
			alwaysOn: "Immer aktiv",
			categories: {
				necessary: {
					label: "Notwendig",
					description: "Speichert, was die Seite zum Betrieb braucht: Ihr Farbschema, Ihre Sprache, den Inhalt Ihres Warenkorbs und diese Auswahl selbst. Ohne diese Speicherung funktioniert die Seite nicht, deshalb ist sie nicht abwählbar (§ 25 Abs. 2 Nr. 2 TDDDG)."
				},
				functional: {
					label: "Komfort",
					description: "Merkt sich, was die Bedienung angenehmer macht, für den Betrieb aber nicht nötig ist: die zuletzt gewählte Ansicht, dass Sie die Startanimation schon gesehen haben, und im Journal, welche Themen Sie gelesen haben, um passende Artikel vorzuschlagen. Gespeichert nur in Ihrem Browser, höchstens 180 Tage."
				},
				analytics: {
					label: "Statistik",
					description: "Eigene Reichweitenmessung: welche Seiten gelesen werden, woher Besucher kommen, welche Schaltflächen sie nutzen und wo sie abbrechen. Dafür speichert Ihr Browser eine zufällige Kennung für 30 Tage. Ihre IP-Adresse wird nicht gespeichert, die Daten liegen auf unserem Server in Deutschland und gehen an niemanden weiter."
				},
				marketing: {
					label: "Werbung",
					description: "Erlaubt Werbeanzeigen und die dafür nötigen Cookies unserer Werbepartner. Ohne Ihre Einwilligung wird kein Werbeskript geladen."
				}
			},
			placeholder: {
				title: "Externer Inhalt",
				body: "Dieser Inhalt wird von {provider} geladen. Dabei werden Ihre IP-Adresse und Angaben zu Ihrem Gerät an {provider} übertragen.",
				load: "Inhalt laden",
				settings: "Dauerhaft entscheiden"
			}
		},
		season: {
			greeting: {
				christmas: "Frohe Weihnachten und erholsame Feiertage",
				newyear: "Einen guten Start ins neue Jahr",
				easter: "Frohe Ostern",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
				newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
				easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
				halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“."
			},
			/** Beside the logo: "[Logo] wünscht Ihnen …". */
			wish: {
				christmas: "wünscht Ihnen frohe Weihnachten",
				newyear: "wünscht Ihnen einen guten Rutsch",
				easter: "wünscht Ihnen frohe Ostern",
				halloween: "wünscht Ihnen ein schaurig-schönes Halloween"
			},
			/** A hidden figure's accessible name (`mountSeasonFinds`); nothing visible. */
			find: "Versteckte Figur"
		},
		a11y: { skipToContent: "Zum Inhalt springen" },
		toast: { dismiss: "Schließen" }
	},
	en: {
		nav: {
			about: "About",
			services: "Services",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Process",
			blog: "Ratgeber",
			contact: "Contact",
			cta: "Get in touch",
			pricing: "Pricing"
		},
		blog: {
			label: "Guides",
			headline: "Guides for",
			headlineAccent: "businesses",
			readMore: "Read more",
			allPosts: "All articles",
			posts: [
				{
					category: "Digitalization",
					title: "Digitalization doesn't start with a big project.",
					excerpt: "It starts with the one routine that costs you hours every week, the one nobody but you can see.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "A handwritten list on a clipboard beside a laptop, warm morning light, workshop in the background."
				},
				{
					category: "Online shop",
					title: "Is an online shop worth it for my local business?",
					excerpt: "Not for every range of products. Four questions that usually answer it for you.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "A shop counter from above, products, a notepad and a phone showing an open product list."
				},
				{
					category: "Tools",
					title: "Spreadsheet or a tool of your own?",
					excerpt: "A spreadsheet carries you surprisingly far. There are three points, though, where it reliably tips over.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "A screen showing a spreadsheet scrolled far down, next to a sticky note with a fragment of a formula."
				}
			]
		},
		contact: {
			label: "Contact",
			headline: "Contact",
			headlineAccent: "",
			sub: "Two sentences on where things are stuck are enough. Replies usually within 24 hours.",
			form: {
				name: "Name",
				namePlaceholder: "Alex Marlow",
				email: "Email",
				emailPlaceholder: "alex@marlow.studio",
				company: "Company (optional)",
				companyPlaceholder: "Marlow Studios",
				message: "Message",
				messagePlaceholder: "We still keep our prices in three separate lists. It costs us half a day every week.",
				consent: "I consent to the processing of my data in accordance with the",
				consentLink: "Privacy Policy",
				consentSuffix: ".",
				submit: "Send message",
				submitting: "Sending …",
				successTitle: "Message received!",
				successMessage: "Thank you for your message. I'll get back to you within 24 hours.",
				errorMessage: "Something went wrong. Please try again."
			},
			info: {
				emailLabel: "Email",
				phoneLabel: "Mobile",
				locationLabel: "Location",
				socialLabel: "Social",
				email: "contact@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · near Hamburg"
			}
		},
		footer: {
			slogan: "Websites, software and digitalization for businesses.",
			tagline: "From near Hamburg.",
			nav: "Navigation",
			contactTitle: "Contact",
			copyright: "© 2026 Tracht Digital Solutions. All rights reserved.",
			impressum: "Legal Notice",
			datenschutz: "Privacy Policy",
			pricing: "Pricing"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			message: "At least 20 characters, please.",
			consent: "Consent required."
		},
		cookieNotice: {
			label: "Cookie and privacy notice",
			siteText: "No tracking cookies: only necessary preferences such as your colour scheme stay local in your browser.",
			panelText: "This area only uses one technically necessary cookie for secure sign-in (session cookie). No tracking takes place.",
			privacy: "More in the privacy policy.",
			accept: "Got it",
			consentText: "This blog shows advertising from Google AdSense. Cookies and similar technologies are set for advertising only with your consent. Your choice is free and can be changed at any time.",
			consentAccept: "Accept",
			consentDecline: "Decline"
		},
		consent: {
			label: "Privacy settings",
			title: "Your choice",
			intro: "Necessary storage is always on; anything else only with consent.",
			privacy: "Privacy policy",
			imprint: "Legal notice",
			acceptAll: "Accept all",
			necessaryOnly: "Necessary only",
			settings: "Settings",
			save: "Save choice",
			close: "Close",
			manage: "Cookie settings",
			alwaysOn: "Always on",
			categories: {
				necessary: {
					label: "Necessary",
					description: "Stores what the site needs to operate: your colour scheme, your language, the contents of your basket and this choice itself. The site does not work without it, which is why it cannot be switched off (sec. 25(2) no. 2 TDDDG)."
				},
				functional: {
					label: "Convenience",
					description: "Remembers what makes the site nicer to use but is not required to operate it: the view you last picked, that you have already seen the opening animation, and in the journal which topics you read, so it can suggest matching articles. Stored only in your browser, for at most 180 days."
				},
				analytics: {
					label: "Statistics",
					description: "Our own audience measurement: which pages get read, where visitors come from, which buttons they use and where they drop off. Your browser stores a random identifier for 30 days. Your IP address is not stored; the data stays on our server in Germany and is shared with no one."
				},
				marketing: {
					label: "Advertising",
					description: "Allows advertisements and the cookies our advertising partners need for them. Without your consent no advertising script is loaded."
				}
			},
			placeholder: {
				title: "External content",
				body: "This content is loaded from {provider}. Doing so transmits your IP address and details about your device to {provider}.",
				load: "Load content",
				settings: "Decide permanently"
			}
		},
		season: {
			greeting: {
				christmas: "Merry Christmas and happy holidays",
				newyear: "A happy start to the new year",
				easter: "Happy Easter",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
				newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
				easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
				halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page."
			},
			/** Beside the logo: "[Logo] wishes you …". */
			wish: {
				christmas: "wishes you a merry Christmas",
				newyear: "wishes you a happy new year",
				easter: "wishes you a happy Easter",
				halloween: "wishes you a spooky Halloween"
			},
			find: "Hidden figure"
		},
		a11y: { skipToContent: "Skip to content" },
		toast: { dismiss: "Dismiss" }
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/seasons/index.js
var pad = (n) => String(n).padStart(2, "0");
var day = (year, month, date) => `${year}-${pad(month)}-${pad(date)}`;
function easterSunday(year) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor(b / 4);
	const e = b % 4;
	const f = Math.floor((b + 8) / 25);
	const g = Math.floor((b - f + 1) / 3);
	const h = (19 * a + b - d - g + 15) % 30;
	const i = Math.floor(c / 4);
	const k = c % 4;
	const l = (32 + 2 * e + 2 * i - h - k) % 7;
	const m = Math.floor((a + 11 * h + 22 * l) / 451);
	return {
		month: Math.floor((h + l - 7 * m + 114) / 31),
		day: (h + l - 7 * m + 114) % 31 + 1
	};
}
var shift = (year, month, date, offset) => {
	const at = new Date(Date.UTC(year, month - 1, date + offset));
	return day(at.getUTCFullYear(), at.getUTCMonth() + 1, at.getUTCDate());
};
function seasonWindows(year) {
	const easter = easterSunday(year);
	return [
		{
			season: "easter",
			from: shift(year, easter.month, easter.day, -2),
			to: shift(year, easter.month, easter.day, 1)
		},
		{
			season: "halloween",
			from: day(year, 10, 24),
			to: day(year, 10, 31)
		},
		{
			season: "christmas",
			from: day(year, 12, 1),
			to: day(year, 12, 26)
		},
		{
			season: "newyear",
			from: day(year, 12, 27),
			to: day(year + 1, 1, 6)
		}
	];
}
var SEASON_PREVIEW = {
	christmas: "christmas",
	weihnachten: "christmas",
	newyear: "newyear",
	jahreswechsel: "newyear",
	silvester: "newyear",
	easter: "easter",
	ostern: "easter",
	halloween: "halloween",
	off: "off",
	aus: "off"
};
function seasonBootScript(now = /* @__PURE__ */ new Date()) {
	const year = now.getFullYear();
	const windows = [
		year - 1,
		year,
		year + 1
	].flatMap(seasonWindows).map((w) => [
		w.season,
		w.from,
		w.to
	]);
	return `try{var w=${JSON.stringify(windows)},p=${JSON.stringify(SEASON_PREVIEW)},q=new URLSearchParams(location.search).get("season"),s=null;if(q&&p[q.toLowerCase()]){s=p[q.toLowerCase()]}else{var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);for(var i=0;i<w.length;i++)if(w[i][1]<=t&&t<=w[i][2]){s=w[i][0];break}}if(s&&s!=="off")document.documentElement.setAttribute("data-season",s)}catch(e){}`;
}
var COUNT = 32;
var PHI = .618033988749895;
var frac = (n) => n - Math.floor(n);
var round = (n, places = 2) => Math.round(n * 10 ** places) / 10 ** places;
function particles() {
	return Array.from({ length: COUNT }, (_, i) => {
		const a = frac((i + 1) * PHI);
		const depth = frac((i + 1) * PHI * PHI);
		return `<span class="tds-season-scene__p" style="${[
			`--x: ${round(a * 100, 1)}%`,
			`--y: ${round(frac((i + 1) * .381966 + .13) * 100, 1)}%`,
			`--z: ${round(depth)}`,
			`--fall: ${round(26 - depth * 12, 1)}s`,
			`--sway: ${round(3.2 + a * 2.6, 1)}s`,
			`--delay: ${-round(frac((i + 1) * .7548776662) * 26, 1)}s`
		].join("; ")}"></span>`;
	}).join("");
}
function seasonSceneMarkup({ local = false, sky = false } = {}) {
	return `<div class="${local ? "tds-season-scene tds-season-scene--local" : "tds-season-scene"}" aria-hidden="true">${particles()}${sky ? seasonSkyMarkup() : ""}</div>`;
}
function seasonSkyMarkup() {
	return `<div class="tds-season-sky"><svg class="tds-season-sky__art tds-season-sky__art--christmas" viewBox="0 0 120 40"><path d="M34 23 80 19" class="tds-season-sky__rein"/><g class="tds-season-sky__deer"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="tds-season-sky__leg tds-season-sky__leg--back tds-season-sky__leg--far" d="M83 22l-2 6 1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--front tds-season-sky__leg--far" d="M97 21l2 6-1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--back" d="M79 22l-2 6 1 6" stroke="#6b4a2b"/><path class="tds-season-sky__leg tds-season-sky__leg--front" d="M93 22l2 6-1 6" stroke="#6b4a2b"/></g><ellipse cx="88" cy="19" rx="12" ry="5.5" fill="#6b4a2b"/><path d="M77 16l-4-3" stroke="#6b4a2b" stroke-width="2.6" stroke-linecap="round"/><g class="tds-season-sky__head"><path d="M96 17l5-6" stroke="#6b4a2b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="104" cy="10" rx="5.2" ry="3.3" fill="#6b4a2b"/><path d="M102 7l-2-5M100.5 4l-4-1M105 7l2-5M106.5 3.5l4-1" stroke="#6b4a2b" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="109" cy="10.5" r="2" fill="#d7263d"/></g></g><g class="tds-season-sky__sleigh"><path d="M4 22h32l-4 10H10z" fill="#d7263d"/><path d="M2 34h38" stroke="#f2b84b" stroke-width="2.4" stroke-linecap="round"/><rect x="12" y="14" width="16" height="9" rx="3" fill="#4fbf7b"/></g></svg><svg class="tds-season-sky__art tds-season-sky__art--newyear" viewBox="0 0 120 40"><path d="M6 30 96 12" stroke="#f2b84b" stroke-width="2" stroke-linecap="round" opacity="0.6"/><path d="M100 4l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f2b84b"/></svg><svg class="tds-season-sky__art tds-season-sky__art--easter" viewBox="0 0 120 40"><g class="tds-season-sky__wing"><path d="M60 20C48 4 36 8 40 18c-8 2-6 14 6 10 4-2 10-6 14-8z" fill="#ffc2d1"/><path d="M60 20c12-16 24-12 20-2 8 2 6 14-6 10-4-2-10-6-14-8z" fill="#ffc2d1"/></g><path d="M60 12v18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="tds-season-sky__art tds-season-sky__art--halloween" viewBox="0 0 120 40"><path d="M22 30 110 24" stroke="#6b4a2b" stroke-width="3" stroke-linecap="round"/><path d="M24 30c-6-4-14-5-20-1 6 3 14 5 20 1z" fill="#c9a26b"/><path d="M44 28c-2-8 2-14 8-16l4 14z" fill="#2a2140"/><circle cx="54" cy="10" r="4.5" fill="#9fd48a"/><path d="M47 8l9-10 3 10z" fill="#2a2140"/><path d="M44 8h18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg></div>`;
}
function seasonHatMarkup() {
	return `<span class="tds-season-hat" aria-hidden="true"><svg class="tds-season-hat__art tds-season-hat__art--christmas" viewBox="0 0 32 28"><path d="M4 22C8 10 16 3 26 6l-4 6c2 3 2 6 1 10z" fill="#d7263d"/><rect x="2" y="20" width="23" height="6" rx="3" fill="#fff"/><circle cx="26" cy="7" r="3.6" fill="#fff"/></svg><svg class="tds-season-hat__art tds-season-hat__art--newyear" viewBox="0 0 32 28"><path d="M6 25 16 3l10 22z" fill="#8f9cff"/><path d="m8.8 19 3.4-7.6 7.6 3.8 2.4 5.4zM14 7.4l2-4.4 2.3 5z" fill="#f2b84b"/><rect x="4" y="23" width="24" height="3" rx="1.5" fill="#ff6f9c"/><circle cx="16" cy="3" r="2.6" fill="#ff6f9c"/></svg><svg class="tds-season-hat__art tds-season-hat__art--easter" viewBox="0 0 32 28"><ellipse cx="10" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(-14 10 13)"/><ellipse cx="10" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(-14 10 14)"/><ellipse cx="22" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(12 22 13)"/><ellipse cx="22" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(12 22 14)"/></svg><svg class="tds-season-hat__art tds-season-hat__art--halloween" viewBox="0 0 32 28"><path d="M9 21 15 4c3-2 7-2 9 1-3 0-5 1-6 4l4 12z" fill="#2a2140"/><rect x="1" y="20" width="30" height="5" rx="2.5" fill="#2a2140"/><rect x="10" y="17" width="12.5" height="3.2" fill="#ff8a2a"/></svg></span>`;
}
var BULBS = 18;
var STREAMERS = [
	6,
	19,
	33,
	52,
	67,
	81,
	94
];
function seasonEdgeMarkup() {
	const w = 1e3 / BULBS;
	return `<div class="tds-season-edge" aria-hidden="true"><div class="tds-season-edge__art tds-season-edge__art--christmas"><svg class="tds-season-edge__wire" viewBox="0 0 1000 30" preserveAspectRatio="none"><path d="M0 4 ${Array.from({ length: BULBS }, (_, i) => `Q${round((i + .5) * w)} 26 ${round((i + 1) * w)} 4`).join(" ")}"/></svg>${Array.from({ length: BULBS }, (_, i) => `<span class="tds-season-edge__bulb" style="--x: ${round((i + .5) / BULBS * 100, 1)}%"></span>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--newyear">${STREAMERS.map((x) => `<svg class="tds-season-edge__streamer" style="--x: ${x}%" viewBox="0 0 16 64"><path d="M8 0c-8 6 8 10 0 16s8 10 0 16 8 10 0 16 8 10 0 16"/></svg>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--easter"><svg class="tds-season-edge__nest" viewBox="0 0 64 40"><rect class="tds-season-hit" x="14" y="0" width="40" height="40"/><g class="tds-season-edge__chick"><circle cx="34" cy="18" r="7" fill="#ffd84d"/><circle cx="31.5" cy="16.5" r="1.1" fill="#2a2140"/><circle cx="36.5" cy="16.5" r="1.1" fill="#2a2140"/><path d="m32.5 19.5 1.5 2 1.5-2z" fill="#ff8a2a"/></g><path d="M23 22q0 16 11 16t11-16l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><g class="tds-season-edge__shell"><path d="M23 22c0-9 5-12 11-12s11 3 11 12l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><path d="M24.5 17h19v3.6h-19z" fill="#ff8fab"/><circle cx="29" cy="14" r="1.6" fill="#fff"/><circle cx="38" cy="13" r="1.6" fill="#fff"/></g><path d="M0 40V28l5-10 4 12 5-14 5 14 6-11 4 11 6-13 5 13 6-10 5 10 5-12 4 12 4-9v18z" fill="#4fbf7b"/></svg></div><div class="tds-season-edge__art tds-season-edge__art--halloween"><svg class="tds-season-edge__web" viewBox="0 0 80 80"><path d="M0 0l78 22M0 0l60 60M0 0l22 78M0 18q9 -4 12 -14M0 36q19 -9 26 -28M0 54q28 -14 38 -40M8 64q20 -20 44 -24M30 70q8 -24 34 -30"/></svg><svg class="tds-season-edge__eyes" viewBox="0 0 30 10"><ellipse cx="6" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/><ellipse cx="22" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/></svg><span class="tds-season-edge__spider"><svg viewBox="0 0 24 40"><path d="M12 -80v102" class="tds-season-edge__thread"/><path d="M5 22l-4-3M5 26l-5 0M5 30l-4 3M19 22l4-3M19 26l5 0M19 30l4 3" class="tds-season-edge__legs"/><ellipse cx="12" cy="27" rx="6.5" ry="7.5" fill="#9d8fd6"/><circle cx="10" cy="25" r="1.4" fill="#ff8a2a"/><circle cx="14" cy="25" r="1.4" fill="#ff8a2a"/></svg></span></div></div>`;
}
Math.max(...Object.values({
	christmas: ["schnee", "snow"],
	newyear: ["prost", "cheers"],
	easter: ["hase", "bunny"],
	halloween: ["buh", "boo"]
}).flat().map((w) => w.length));
var svg = (body) => `<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">${body}</svg>`;
svg("<circle cx=\"16\" cy=\"22\" r=\"8\" fill=\"#fff\" stroke=\"#9fb3d1\"/><circle cx=\"16\" cy=\"11\" r=\"5.5\" fill=\"#fff\" stroke=\"#9fb3d1\"/><rect x=\"11\" y=\"3\" width=\"10\" height=\"3\" fill=\"#1d2a52\"/><rect x=\"13\" y=\"0\" width=\"6\" height=\"4\" fill=\"#1d2a52\"/><path d=\"M16 12l4 1-4 1z\" fill=\"#f08a24\"/><circle cx=\"14\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/><circle cx=\"18\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/>"), svg("<path d=\"M16 1v5\" stroke=\"#c9a227\" stroke-width=\"1.5\"/><rect x=\"13\" y=\"5\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#c9a227\"/><circle cx=\"16\" cy=\"19\" r=\"11\" fill=\"#c8102e\"/><path d=\"M6 17q10 5 20 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"8\" r=\"6\" fill=\"#b5651d\"/><path d=\"M8 14h16l4 5-4 1-1 3 3 8h-6l-4-6-4 6H6l3-8-1-3-4-1z\" fill=\"#b5651d\"/><path d=\"M13 7h.1M19 7h.1\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M13 10q3 2 6 0\" stroke=\"#fff\" fill=\"none\"/><circle cx=\"16\" cy=\"17\" r=\"1\" fill=\"#fff\"/><circle cx=\"16\" cy=\"21\" r=\"1\" fill=\"#fff\"/>"), svg("<path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#c8102e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/>"), svg("<ellipse cx=\"16\" cy=\"18\" rx=\"9\" ry=\"12\" fill=\"#1d2a52\"/><ellipse cx=\"16\" cy=\"20\" rx=\"6\" ry=\"9\" fill=\"#fff\"/><circle cx=\"13.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><circle cx=\"18.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><path d=\"M14 14h4l-2 2z\" fill=\"#f08a24\"/><path d=\"M11 30h4M17 30h4\" stroke=\"#f08a24\" stroke-width=\"2\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 2l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L16 23.6 7.6 28l1.6-9.4L2.4 12l9.4-1.4z\" fill=\"#f2c230\" stroke=\"#c9a227\"/>"), svg("<circle cx=\"11\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"11\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><path d=\"M16 16q4 8 9 14\" stroke=\"#1e7a3a\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"11\" fill=\"#f4a6b7\"/><path d=\"M7 10l2-7 5 5zM25 10l-2-7-5 5z\" fill=\"#e57f98\"/><ellipse cx=\"16\" cy=\"21\" rx=\"5\" ry=\"3.5\" fill=\"#e57f98\"/><circle cx=\"14.2\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"17.8\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"12\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/><circle cx=\"20\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/>"), svg("<path d=\"M8 28V15a8 8 0 0 1 16 0v13\" stroke=\"#8a8f99\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"8\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"24\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"10\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"22\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/>"), svg("<path d=\"M16 2L6 29h20z\" fill=\"#7b4bd6\"/><path d=\"M11 16l9 4M8.6 23l13 5M13.5 9l5 2.5\" stroke=\"#f2c230\" stroke-width=\"2.4\"/><circle cx=\"16\" cy=\"3\" r=\"2.6\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#fff\" stroke=\"#1d2a52\" stroke-width=\"2\"/><path d=\"M16 16V6M16 16l1 0\" stroke=\"#1d2a52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M16 4.5v2M27.5 16h-2M16 27.5v-2M4.5 16h2\" stroke=\"#1d2a52\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"16\" r=\"1.6\" fill=\"#c8102e\"/>"), svg("<path d=\"M6 30L18 14\" stroke=\"#8a8f99\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M20 12l-4-6M20 12l6-4M20 12l7 2M20 12l2 8M20 12l-7 0M20 12l1-9\" stroke=\"#f2c230\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"#fff4c2\"/>"), svg("<ellipse cx=\"12\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><ellipse cx=\"20\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"16\" cy=\"20\" r=\"9\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"13\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><path d=\"M15 21h2l-1 1.2z\" fill=\"#ec8fa8\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"10\" fill=\"#f7d33c\"/><path d=\"M14 4q2-3 3 1\" stroke=\"#e0a800\" fill=\"none\" stroke-width=\"1.5\"/><circle cx=\"13\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><path d=\"M14.5 18h3l-1.5 2z\" fill=\"#f08a24\"/>"), svg("<path d=\"M16 2c6 0 11 9 11 17a11 11 0 0 1-22 0C5 11 10 2 16 2z\" fill=\"#9ad0f5\"/><path d=\"M6 15q5 3 10 0t10 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/><path d=\"M5.6 22q5 3 10.4 0t10.4 0\" stroke=\"#ec8fa8\" stroke-width=\"2\" fill=\"none\"/>"), svg("<path d=\"M10 13l13-2-12 19z\" fill=\"#f08a24\"/><path d=\"M19 11l3-9M20 11l7-5M21 12l8 0\" stroke=\"#2e9e4f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 30V16\" stroke=\"#2e9e4f\" stroke-width=\"2\"/><path d=\"M16 24q-7-1-8-7 6 0 8 5z\" fill=\"#2e9e4f\"/><path d=\"M9 5l3.5 4L16 3l3.5 6L23 5v8a7 7 0 0 1-14 0z\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"11\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"21\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"12\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"20\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><ellipse cx=\"25\" cy=\"12\" rx=\"4\" ry=\"3.4\" fill=\"#3b2f2a\"/><circle cx=\"26\" cy=\"11.4\" r=\"0.8\" fill=\"#fff\"/><path d=\"M12 26v4M20 26v4\" stroke=\"#3b2f2a\" stroke-width=\"2\"/>"), svg("<path d=\"M6 30V14a10 10 0 0 1 20 0v16l-3.4-3-3.3 3-3.3-3-3.3 3-3.4-3z\" fill=\"#f5f5f7\" stroke=\"#c7c3d6\"/><ellipse cx=\"12.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/><ellipse cx=\"19.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/>"), svg("<path d=\"M16 12c-2-4-7-6-14-4 3 2 3 5 2 8 3-2 6-1 7 2 1-3 3-4 5-4s4 1 5 4c1-3 4-4 7-2-1-3-1-6 2-8-7-2-12 0-14 4z\" fill=\"#2a1f3d\"/><circle cx=\"14.6\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/><circle cx=\"17.4\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/>"), svg("<path d=\"M7 14l1-9 6 5h4l6-5 1 9v6a9 9 0 0 1-18 0z\" fill=\"#1c1626\"/><ellipse cx=\"12.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><ellipse cx=\"19.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><path d=\"M15 21h2l-1 1z\" fill=\"#ec8fa8\"/>"), svg("<path d=\"M16 0v10\" stroke=\"#8a8f99\"/><circle cx=\"16\" cy=\"18\" r=\"6\" fill=\"#1c1626\"/><path d=\"M10 16L3 11M10 18H2M10 20l-7 5M22 16l7-5M22 18h8M22 20l7 5\" stroke=\"#1c1626\" stroke-width=\"1.6\"/><circle cx=\"14\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/><circle cx=\"18\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/>"), svg("<path d=\"M4 9l6 5-6 4zM28 9l-6 5 6 4z\" fill=\"#f08a24\"/><ellipse cx=\"16\" cy=\"14\" rx=\"7\" ry=\"5.5\" fill=\"#7b4bd6\"/><path d=\"M11 11q5 6 10 0\" stroke=\"#f2c230\" stroke-width=\"1.6\" fill=\"none\"/>"), svg("<path d=\"M2 26q14-6 28 0-14 4-28 0z\" fill=\"#2a1f3d\"/><path d=\"M9 24l5-15 9-7-3 9 3 12z\" fill=\"#2a1f3d\"/><path d=\"M10 21q7-2 13 0\" stroke=\"#f08a24\" stroke-width=\"3\" fill=\"none\"/>");
var STATE_KEY = /* @__PURE__ */ Symbol.for("@tracht-digital-labs/tds-shared:api-state");
var state = (() => {
	const host = globalThis;
	const existing = host[STATE_KEY];
	if (existing !== void 0) return existing;
	const fresh = {
		cached: null,
		runtimePromise: null,
		runtimeValue: null,
		onUnauthorized: null,
		headersProvider: null
	};
	host[STATE_KEY] = fresh;
	return fresh;
})();
var trimEnd$1 = (value) => value.replace(/\/+$/, "");
var RUNTIME_CONFIG_PATH = "/tds-runtime.json";
async function runtimeConfig() {
	if (state.runtimePromise !== null) return state.runtimePromise;
	if (typeof document === "undefined" || typeof fetch !== "function") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	let declared = "";
	try {
		declared = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	if (declared.trim() !== "") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	state.runtimePromise = (async () => {
		try {
			const res = await fetch(RUNTIME_CONFIG_PATH, {
				credentials: "same-origin",
				headers: { Accept: "application/json" },
				signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(3e3) : void 0
			});
			if (!res.ok) return null;
			if (!(res.headers.get("content-type") ?? "").includes("json")) return null;
			const parsed = await res.json();
			if (parsed === null || typeof parsed !== "object") return null;
			const config = parsed;
			if (typeof config.apiBase === "string" && config.apiBase !== "") state.cached = trimEnd$1(config.apiBase);
			state.runtimeValue = config;
			return config;
		} catch {
			return null;
		}
	})();
	return state.runtimePromise;
}
async function runtimeSetting(key, fallback) {
	const value = (await runtimeConfig())?.[key];
	return typeof value === "string" && value !== "" ? value : fallback;
}
async function runtimeAbsolute(key, fallback) {
	const value = await runtimeSetting(key, "");
	return trimEnd$1(/^https?:\/\//i.test(value) ? value : fallback);
}
function apiBase() {
	if (state.cached !== null) return state.cached;
	const env = typeof import.meta !== "undefined" ? Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"PUBLIC_DEMO_MODE": "false",
		"SITE": "https://blog.tracht-digital.de",
		"SSR": true
	}, {
		_: "/opt/hostedtoolcache/node/22.24.0/x64/bin/npm",
		PATH: "/home/runner/work/tds-blog-frontend/tds-blog-frontend/node_modules/.bin:/home/runner/work/tds-blog-frontend/node_modules/.bin:/home/runner/work/node_modules/.bin:/home/runner/node_modules/.bin:/home/node_modules/.bin:/node_modules/.bin:/opt/hostedtoolcache/node/22.24.0/x64/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/opt/hostedtoolcache/node/22.24.0/x64/bin:/snap/bin:/home/runner/.local/bin:/opt/pipx_bin:/home/runner/.cargo/bin:/home/runner/.config/composer/vendor/bin:/usr/local/.ghcup/bin:/home/runner/.dotnet/tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
	})?.PUBLIC_API_BASE ?? "" : "";
	if (typeof document === "undefined") return trimEnd$1(env || "https://api.tracht-digital.de");
	let meta = "";
	try {
		meta = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	state.cached = trimEnd$1(meta.trim() || env || "https://api.tracht-digital.de");
	return state.cached;
}
function apiUrl(path) {
	if (/^(https?:)?\/\//i.test(path)) return path;
	return `${apiBase()}${path.startsWith("/") ? "" : "/"}${path}`;
}
async function apiFetch(path, init = {}) {
	await runtimeConfig();
	const url = apiUrl(path);
	let extra = {};
	if (state.headersProvider !== null) try {
		extra = state.headersProvider(url);
	} catch {}
	const res = await fetch(url, {
		credentials: "include",
		...init,
		headers: {
			...extra,
			...init.headers
		}
	});
	if (res.status === 401 && state.onUnauthorized !== null) try {
		await state.onUnauthorized(url);
	} catch {}
	return res;
}
var ACCOUNT_HINT_KEY = "tds_pub_account";
var ACCOUNT_LABEL_KEY = "tds_pub_account_label";
var trimEnd = (value) => value.replace(/\/+$/, "");
async function accountEndpoints(fallbacks = {}) {
	const base = await runtimeSetting("apiBase", fallbacks.apiBase ?? "https://api.tracht-digital.de");
	const login = await runtimeSetting("loginUrl", fallbacks.loginUrl ?? "https://auth.tracht-digital.de");
	const write = await runtimeAbsolute("authBase", fallbacks.authApi ?? "https://api.tracht-digital.de/auth");
	return {
		read: `${trimEnd(base)}/auth`,
		write,
		login: trimEnd(login)
	};
}
var mePromise = null;
async function fetchAccount(endpoints) {
	if (mePromise === null) {
		mePromise = (async () => {
			try {
				const res = await fetch(`${endpoints.read}/me`, { credentials: "include" });
				if (!res.ok) return null;
				return await res.json();
			} catch {
				return null;
			}
		})();
		mePromise = mePromise.then((me) => {
			if (me === null) mePromise = null;
			else setAccountHint(me.label ?? me.name ?? me.email ?? "");
			return me;
		});
	}
	return mePromise;
}
function invalidateAccount() {
	mePromise = null;
}
async function tryRefreshAccount(endpoints) {
	try {
		if (!(await fetch(`${endpoints.write}/refresh`, {
			method: "POST",
			credentials: "include"
		})).ok) return false;
		return (await fetch(`${endpoints.write}/me`, { credentials: "include" })).ok;
	} catch {
		return false;
	}
}
async function logoutAccount(endpoints) {
	try {
		await fetch(`${endpoints.write}/logout`, {
			method: "DELETE",
			credentials: "include"
		});
	} catch {}
	invalidateAccount();
	clearAccountHint();
}
var SIGNED_IN_COOKIE = "tds_signed_in";
function mayHaveSession() {
	if (hasAccountHint()) return true;
	try {
		return typeof document !== "undefined" && new RegExp(`(?:^|;\\s*)${SIGNED_IN_COOKIE}=1`).test(document.cookie);
	} catch {
		return false;
	}
}
function storage() {
	try {
		return typeof localStorage !== "undefined" ? localStorage : null;
	} catch {
		return null;
	}
}
function hasAccountHint() {
	try {
		return storage()?.getItem(ACCOUNT_HINT_KEY) === "1";
	} catch {
		return false;
	}
}
function setAccountHint(label = "") {
	try {
		const store = storage();
		store?.setItem(ACCOUNT_HINT_KEY, "1");
		if (label !== "") store?.setItem(ACCOUNT_LABEL_KEY, label);
	} catch {}
}
function clearAccountHint() {
	try {
		const store = storage();
		store?.removeItem(ACCOUNT_HINT_KEY);
		store?.removeItem(ACCOUNT_LABEL_KEY);
	} catch {}
}
function accountHintLabel() {
	try {
		return storage()?.getItem("tds_pub_account_label") ?? "";
	} catch {
		return "";
	}
}
function here() {
	return typeof location !== "undefined" ? location.href : "";
}
function loginHref(login, next = here()) {
	return `${trimEnd(login)}?next=${encodeURIComponent(next)}`;
}
function passwordHref(login, next = here()) {
	return `${trimEnd(login)}/passwort?next=${encodeURIComponent(next)}`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-JQBEG2B3.js
var SEMANTIC_CHIP_VARIANTS = [
	"neutral",
	"success",
	"warning",
	"danger",
	"info"
];
var CATEGORICAL_CHIP_VARIANTS = [
	"cat-violet",
	"cat-teal",
	"cat-amber",
	"cat-rose",
	"cat-cyan"
];
var CHIP_VARIANTS = [...SEMANTIC_CHIP_VARIANTS, ...CATEGORICAL_CHIP_VARIANTS];
new Set(CHIP_VARIANTS);
var THEME_STORAGE_KEY = "tds-theme";
var THEME_ATTRIBUTE = "data-theme";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-46TDSZHT.js
function initialsOf(name) {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "?";
	const head = (value) => Array.from(value ?? "")[0] ?? "";
	return (head(words[0]) + (words.length > 1 ? head(words[words.length - 1]) : "")).toUpperCase() || "?";
}
function hash(value) {
	let h = 5381;
	for (let i = 0; i < value.length; i += 1) h = (h << 5) + h + value.charCodeAt(i) | 0;
	return Math.abs(h);
}
function Avatar({ name, src, seed, size = "md", decorative = false, className }) {
	const [failed, setFailed] = useState(false);
	const label = (name ?? "").trim();
	const classes = ["tds-avatar"];
	if (size === "sm") classes.push("tds-avatar--sm");
	else if (size === "lg") classes.push("tds-avatar--lg");
	if (className) classes.push(className);
	const showImage = Boolean(src) && !failed;
	const variant = CATEGORICAL_CHIP_VARIANTS[hash(String(seed ?? label ?? "")) % CATEGORICAL_CHIP_VARIANTS.length];
	const a11y = decorative ? { "aria-hidden": true } : {
		role: "img",
		"aria-label": label || "Profilbild"
	};
	if (showImage) return /* @__PURE__ */ jsx("img", {
		...a11y,
		alt: decorative ? "" : label,
		src: src ?? void 0,
		className: classes.join(" "),
		onError: () => setFailed(true),
		loading: "lazy",
		decoding: "async"
	});
	return /* @__PURE__ */ jsx("span", {
		...a11y,
		className: classes.join(" "),
		"data-avatar-variant": variant,
		children: /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			children: initialsOf(label)
		})
	});
}
var ICON = {
	user: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "7",
		r: "4"
	})] }),
	grid: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1"
		})
	] }),
	shield: /* @__PURE__ */ jsx("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
	key: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }), /* @__PURE__ */ jsx("circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	})] }),
	logout: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
		/* @__PURE__ */ jsx("polyline", { points: "16 17 21 12 16 7" }),
		/* @__PURE__ */ jsx("line", {
			x1: "21",
			x2: "9",
			y1: "12",
			y2: "12"
		})
	] }),
	chevron: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" })
};
function Glyph({ children, size = 16 }) {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children
	});
}
var STR$1 = {
	de: {
		menuLabel: "Kontomenü",
		portal: "Kundenportal",
		management: "Verwaltung",
		password: "Passwort ändern",
		logout: "Abmelden",
		signIn: "Anmelden"
	},
	en: {
		menuLabel: "Account menu",
		portal: "Customer portal",
		management: "Administration",
		password: "Change password",
		logout: "Sign out",
		signIn: "Sign in"
	}
};
var DEFAULT_LINKS = [{
	key: "portal",
	href: "https://app.tracht-digital.de",
	icon: "grid"
}, {
	key: "management",
	href: "https://management.tracht-digital.de",
	icon: "shield",
	adminOnly: true
}];
function AccountMenu({ lang = "de", compact = false, loggedOut = "nothing", afterLogout = "reload", apiBase, authApi, loginUrl, links = DEFAULT_LINKS, className }) {
	const s = STR$1[lang] ?? STR$1.de;
	const [me, setMe] = useState(null);
	const [loading, setLoading] = useState(true);
	const [endpoints, setEndpoints] = useState(null);
	const [open, setOpen] = useState(false);
	const [seenBefore] = useState(() => hasAccountHint());
	const [cachedLabel] = useState(() => accountHintLabel());
	const rootRef = useRef(null);
	const triggerRef = useRef(null);
	const panelRef = useRef(null);
	useEffect(() => {
		let cancelled = false;
		(async () => {
			const resolved = await accountEndpoints({
				apiBase,
				authApi,
				loginUrl
			});
			if (cancelled) return;
			setEndpoints(resolved);
			if (!mayHaveSession()) {
				setMe(null);
				setLoading(false);
				return;
			}
			let principal = await fetchAccount(resolved);
			if (principal === null && seenBefore) {
				if (await tryRefreshAccount(resolved)) {
					invalidateAccount();
					principal = await fetchAccount(resolved);
				}
			}
			if (cancelled) return;
			if (principal === null) clearAccountHint();
			setMe(principal);
			setLoading(false);
		})();
		return () => {
			cancelled = true;
		};
	}, []);
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!rootRef.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("mousedown", onPointerDown);
		return () => document.removeEventListener("mousedown", onPointerDown);
	}, [open]);
	useEffect(() => {
		if (!open) return;
		panelRef.current?.querySelector("[data-menu-item]")?.focus();
	}, [open]);
	const onRootKeyDown = useCallback((event) => {
		if (event.key === "Escape") {
			setOpen(false);
			triggerRef.current?.focus();
			return;
		}
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		const items = Array.from(panelRef.current?.querySelectorAll("[data-menu-item]") ?? []);
		if (items.length === 0) return;
		items[(items.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
	}, []);
	const label = useMemo(() => me?.label ?? me?.name ?? me?.email ?? "", [me]);
	const login = endpoints?.login ?? loginUrl ?? "https://auth.tracht-digital.de";
	const signOut = useCallback(async () => {
		if (endpoints === null) return;
		await logoutAccount(endpoints);
		if (afterLogout === "reload") {
			location.reload();
			return;
		}
		setMe(null);
		setOpen(false);
	}, [endpoints, afterLogout]);
	const signInLink = /* @__PURE__ */ jsx("a", {
		className: `btn btn-ghost${className ? ` ${className}` : ""}`,
		href: loginHref(login),
		children: s.signIn
	});
	if (loading) {
		if (seenBefore) return /* @__PURE__ */ jsx("div", {
			className: `tds-dropdown${className ? ` ${className}` : ""}`,
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "tds-dropdown__trigger",
				disabled: true,
				tabIndex: -1,
				children: [
					/* @__PURE__ */ jsx("span", { className: "tds-avatar tds-avatar--sm" }),
					!compact && cachedLabel !== "" && /* @__PURE__ */ jsx("span", {
						className: "min-w-0 hidden sm:block",
						children: /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: cachedLabel
						})
					}),
					/* @__PURE__ */ jsx("span", {
						style: { color: "var(--color-muted)" },
						children: /* @__PURE__ */ jsx(Glyph, {
							size: 14,
							children: ICON.chevron
						})
					})
				]
			})
		});
		return loggedOut === "login" ? signInLink : null;
	}
	if (me === null) return loggedOut === "login" ? signInLink : null;
	const rows = links.filter((link) => !link.adminOnly || me.isAdmin);
	return /* @__PURE__ */ jsxs("div", {
		className: `tds-dropdown${className ? ` ${className}` : ""}`,
		ref: rootRef,
		onKeyDown: onRootKeyDown,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			ref: triggerRef,
			className: "tds-dropdown__trigger",
			"aria-haspopup": "menu",
			"aria-expanded": open,
			onClick: () => setOpen((v) => !v),
			children: [
				/* @__PURE__ */ jsx(Avatar, {
					name: label,
					src: me.hasAvatar ? me.avatarUrl : null,
					seed: me.userId,
					size: "sm",
					decorative: true
				}),
				!compact && /* @__PURE__ */ jsx("span", {
					className: "min-w-0 hidden sm:block",
					children: /* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__label text-sm font-medium",
						children: label
					})
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					style: { color: "var(--color-muted)" },
					children: /* @__PURE__ */ jsx(Glyph, {
						size: 14,
						children: ICON.chevron
					})
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "sr-only",
					children: [s.menuLabel, label ? `: ${label}` : ""]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			ref: panelRef,
			className: "tds-dropdown__panel",
			role: "menu",
			"aria-label": s.menuLabel,
			hidden: !open,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "tds-dropdown__head",
					children: [/* @__PURE__ */ jsx(Avatar, {
						name: label,
						src: me.hasAvatar ? me.avatarUrl : null,
						seed: me.userId,
						decorative: true
					}), /* @__PURE__ */ jsxs("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: label
						}), /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-xs",
							style: { color: "var(--color-muted)" },
							children: me.email
						})]
					})]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				rows.map((link) => /* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: link.href,
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON[link.icon ?? "user"] })
					}), link.label ?? s[link.key] ?? link.key]
				}, link.key)),
				/* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: passwordHref(login),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.key })
					}), s.password]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "tds-dropdown__item tds-dropdown__item--danger",
					role: "menuitem",
					"data-menu-item": true,
					onClick: () => void signOut(),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.logout })
					}), s.logout]
				})
			]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-CKIWAE4V.js
var PREFS_COOKIE = "tds_prefs";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-37JAZLHG.js
var VIEW_TRANSITION_SCOPE = "tds-vt-list";
function transitionUpdate(update, types = ["list"]) {
	if (typeof document === "undefined") {
		update();
		return;
	}
	const start = document.startViewTransition;
	const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (typeof start !== "function" || reduce) {
		update();
		return;
	}
	const root = document.documentElement;
	root.classList.add(VIEW_TRANSITION_SCOPE);
	let transition;
	try {
		transition = start.call(document, {
			update,
			types
		});
	} catch {
		transition = start.call(document, update);
	}
	transition.finished.finally(() => root.classList.remove(VIEW_TRANSITION_SCOPE));
}
var ease = [
	.2,
	.8,
	.2,
	1
];
`${ease.join(", ")}`, `${[
	.4,
	0,
	.2,
	1
].join(", ")}`;
var durations = {
	fast: 160,
	base: 200,
	slow: 320
};
var transitions = {
	fast: {
		duration: durations.fast / 1e3,
		ease
	},
	base: {
		duration: durations.base / 1e3,
		ease
	},
	slow: {
		duration: durations.slow / 1e3,
		ease
	}
};
durations.slow / 1e3;
transitions.base, transitions.fast;
transitions.base, transitions.fast;
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-DQ3T2NT7.js
var MOON_PATH = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
var SUN_RAYS = [
	[
		12,
		2,
		12,
		5
	],
	[
		12,
		19,
		12,
		22
	],
	[
		2,
		12,
		5,
		12
	],
	[
		19,
		12,
		22,
		12
	],
	[
		4.93,
		4.93,
		6.99,
		6.99
	],
	[
		17.01,
		17.01,
		19.07,
		19.07
	],
	[
		4.93,
		19.07,
		6.99,
		17.01
	],
	[
		17.01,
		6.99,
		19.07,
		4.93
	]
];
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-QA2JLIZJ.js
var CONSENT_KEY = "tds-consent";
var CONSENT_EVENT = "tds:consent-change";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-OQTQZJ4F.js
var DEFAULT_PRIVACY_URL = "https://tracht-digital.de/legal/datenschutz";
var attr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function consentBannerHostMarkup({ lang = "de", categories = [], askAgainFor = [], variant = "site", privacyUrl = DEFAULT_PRIVACY_URL, imprintUrl } = {}) {
	return `<div data-tds-consent-banner data-lang="${attr(lang)}" data-categories="${attr(categories.join(","))}"` + (askAgainFor.length > 0 ? ` data-ask-again="${attr(askAgainFor.join(","))}"` : "") + ` data-variant="${attr(variant)}" data-privacy="${attr(privacyUrl)}"` + (imprintUrl ? ` data-imprint="${attr(imprintUrl)}"` : "") + ` style="display: contents"></div>`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-J7OBMTKV.js
var BOUNCE_KEYFRAMES = [
	{ translate: "0px 0px" },
	{
		translate: "-7px 0px",
		offset: .16
	},
	{
		translate: "6px 0px",
		offset: .36
	},
	{
		translate: "-4px 0px",
		offset: .56
	},
	{
		translate: "2px 0px",
		offset: .76
	},
	{ translate: "0px 0px" }
];
var BOUNCE_OPTIONS = {
	duration: 420,
	easing: "ease-out",
	composite: "add"
};
// node_modules/@tracht-digital-labs/tds-shared/dist/dom/index.js
var escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var ICON_ATTRS = "aria-hidden=\"true\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"";
function themeToggleMarkup({ labelToDark = "Auf Dunkel umschalten", labelToLight = "Auf Hell umschalten" } = {}) {
	const toDark = escapeAttr(labelToDark);
	return `<button type="button" data-tds-theme-toggle data-label-dark="${toDark}" data-label-light="${escapeAttr(labelToLight)}" aria-label="${toDark}" title="${toDark}" class="tds-theme-toggle inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer"><svg ${ICON_ATTRS} class="tds-theme-toggle__moon"><path d="${MOON_PATH}"/></svg><svg ${ICON_ATTRS} class="tds-theme-toggle__sun"><circle cx="12" cy="12" r="4"/>${SUN_RAYS.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join("")}</svg></button>`;
}
function consentLinkMarkup({ lang = "de", className } = {}) {
	return `<button type="button" data-tds-consent-open class="${escapeAttr(className ? `consent-link ${className}` : "consent-link")}">${escapeAttr(translations[lang].consent.manage)}</button>`;
}
// src/components/JournalHeader.astro
createAstro("https://blog.tracht-digital.de");
var $$JournalHeader = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JournalHeader;
	const { lang = "de", class: className, langHrefs } = Astro.props;
	const home = lang === "de" ? "/" : "/en/";
	const nav = primaryNav(lang);
	const path = Astro.url.pathname;
	const labels = entdeckenLabels(lang);
	const { categories, topTags } = await getTaxonomy(lang);
	const entdeckenActive = isEntdeckenActive(path);
	const searchPlaceholder = lang === "de" ? "Suchen …" : "Search …";
	const cta = lang === "de" ? "Unverbindlich anfragen" : "Get in touch";
	const contact = propertyContact(lang);
	const currentFor = (node) => {
		if (node.key !== "journal") return void 0;
		if (isActiveNav(node.href, path)) return "page";
		return entdeckenActive ? void 0 : "true";
	};
	return renderTemplate`${maybeRenderHead($$result)}<header${addAttribute([
		"brand-header",
		"tds-app-header",
		className
	], "class:list")} id="journal-header"><div class="tds-shell tds-sitebar"><div class="tds-sitebar__island"><a${addAttribute(home, "href")} aria-label="Ratgeber von Tracht Digital Solutions" class="tds-sitebar__brand brand-wordmark tds-season-hat-host"><span class="brand-logo" aria-hidden="true"></span>${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonHatMarkup())}` })}<span class="accent-italic">Ratgeber</span></a><span class="tds-sitebar__divider" aria-hidden="true"></span><nav class="tds-sitebar__nav" aria-label="Navigation">${nav.map((node) => node.kind === "link" ? renderTemplate`<a${addAttribute(node.href, "href")} class="tds-sitebar__link"${addAttribute(currentFor(node), "aria-current")}>${node.label}</a>` : renderTemplate`<div class="jnav-dd" id="jnl-entdecken"><button type="button" id="jnl-entdecken-btn" class="tds-sitebar__link jnav-dd-btn" aria-expanded="false" aria-controls="jnl-entdecken-panel"${addAttribute(entdeckenActive ? "true" : void 0, "aria-current")}><span>${node.label}</span><svg class="jnav-dd-caret" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></button><div id="jnl-entdecken-panel" class="jnav-dropdown" data-open="false" role="group"${addAttribute(node.label, "aria-label")}><div class="jnav-dd-col"><p class="jnav-dd-head">${labels.categories}</p>${categories.length === 0 ? renderTemplate`<p class="jnav-dd-empty">—</p>` : renderTemplate`<div class="jnav-dd-links">${categories.map((c) => renderTemplate`<a${addAttribute(categoryHref(lang, c.slug), "href")} class="jnav-dd-link"><span>${c.name}</span><span class="jnav-dd-count">${c.count}</span></a>`)}</div>`}</div><div class="jnav-dd-col"><p class="jnav-dd-head">${labels.tags}</p>${topTags.length === 0 ? renderTemplate`<p class="jnav-dd-empty">—</p>` : renderTemplate`<div class="jnav-dd-chips">${topTags.map((t) => renderTemplate`<a${addAttribute(tagHref(lang, t.name), "href")} class="chip-flat chip-flat--sm">#${t.name}</a>`)}</div>`}</div><div class="jnav-dd-col"><p class="jnav-dd-head">${labels.topics}</p><a${addAttribute(topicsHref(lang), "href")} class="jnav-dd-link jnav-dd-link--lead"><span>${labels.topics}</span><span aria-hidden="true">→</span></a></div></div></div>`)}</nav></div><div class="tds-sitebar__island"><div class="nav-search hidden lg:flex" role="search"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.8 10.8L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg><input type="search" id="jnl-search" class="js-blog-search"${addAttribute(searchPlaceholder, "placeholder")}${addAttribute(searchPlaceholder, "aria-label")}${addAttribute(home, "data-index-url")}></div><div class="tds-sitebar__desktop"><div class="tds-lang-toggle" role="group" aria-label="Sprache / Language"><a${addAttribute(langHrefs.de, "href")} hreflang="de" data-locale-link="de"${addAttribute(lang === "de" ? "on" : "", "class")}${addAttribute(lang === "de" ? "true" : void 0, "aria-current")}>DE</a><a${addAttribute(langHrefs.en, "href")} hreflang="en" data-locale-link="en"${addAttribute(lang === "en" ? "on" : "", "class")}${addAttribute(lang === "en" ? "true" : void 0, "aria-current")}>EN</a></div>${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(themeToggleMarkup({
		labelToDark: lang === "en" ? "Switch to dark mode" : "Auf Dunkel umschalten",
		labelToLight: lang === "en" ? "Switch to light mode" : "Auf Hell umschalten"
	}))}` })}<div class="tds-sitebar__wide"><a${addAttribute(contact, "href")} class="btn btn-primary no-underline">${cta}</a></div></div><div class="tds-sitebar__actions">${renderComponent($$result, "AccountMenu", AccountMenu, {
		"client:when": "session",
		"lang": lang,
		"client:component-hydration": "when",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/account-menu",
		"client:component-export": "AccountMenu"
	})}</div></div></div></header>${renderScript($$result, "/src/components/JournalHeader.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/JournalHeader.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-5OYAWIY6.js
function localeOf(lang = "de") {
	return lang === "en" ? "en-GB" : "de-DE";
}
function formatCents(cents, opts = {}) {
	if (cents === null || cents === void 0 || !Number.isFinite(cents)) return opts.fallback ?? "—";
	const currency = opts.currency ?? "EUR";
	try {
		return new Intl.NumberFormat(localeOf(opts.lang), {
			style: "currency",
			currency
		}).format(cents / 100);
	} catch {
		return `${(cents / 100).toFixed(2)} ${currency}`;
	}
}
function formatPrice(cents, currency, lang = "de") {
	return formatCents(cents, {
		currency,
		lang
	});
}
function clampToWord(text, max = 160) {
	const clean = text.replace(/\s+/g, " ").trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	const lastSpace = cut.lastIndexOf(" ");
	return `${(lastSpace > max * .5 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}\u2026`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-6NUK6EOF.js
var STR = {
	de: {
		close: "Schließen",
		hide: "Ausblenden",
		chat: "Chat",
		faq: "FAQ",
		docs: "Hilfe",
		contact: "Kontakt",
		startPrompt: "Schreib uns, wir antworten so schnell wie möglich.",
		namePh: "Name (optional)",
		emailPh: "E-Mail (optional)",
		msgPh: "Nachricht …",
		send: "Senden",
		start: "Chat starten",
		subjectPh: "Betreff (optional)",
		contactMsgPh: "Deine Nachricht …",
		contactSend: "Absenden",
		contactOk: "Danke! Wir melden uns.",
		contactErr: "Bitte Name, gültige E-Mail und eine Nachricht (min. 20 Zeichen) angeben.",
		rate: "Zu viele Anfragen. Bitte später erneut versuchen.",
		empty: "Noch keine Nachrichten."
	},
	en: {
		close: "Close",
		hide: "Hide",
		chat: "Chat",
		faq: "FAQ",
		docs: "Help",
		contact: "Contact",
		startPrompt: "Message us, we reply as soon as we can.",
		namePh: "Name (optional)",
		emailPh: "Email (optional)",
		msgPh: "Message …",
		send: "Send",
		start: "Start chat",
		subjectPh: "Subject (optional)",
		contactMsgPh: "Your message …",
		contactSend: "Submit",
		contactOk: "Thanks! We'll be in touch.",
		contactErr: "Please provide a name, a valid email and a message (min. 20 chars).",
		rate: "Too many requests. Please try again later.",
		empty: "No messages yet."
	}
};
var POLL_MS = 4e3;
function sessionKey(frontend) {
	return `tds-live-chat-session:${frontend}`;
}
function ChatPane({ api, frontend, greeting, t }) {
	const [session, setSession] = useState(null);
	const [messages, setMessages] = useState([]);
	const [draft, setDraft] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [busy, setBusy] = useState(false);
	const endRef = useRef(null);
	const cursor = useRef(0);
	useEffect(() => {
		try {
			const raw = localStorage.getItem(sessionKey(frontend));
			if (raw) setSession(JSON.parse(raw));
		} catch {}
	}, [frontend]);
	const poll = useCallback(async () => {
		if (!session) return;
		const res = await api(`/live-chat-cta/chat/${session.id}/messages?since=${cursor.current}`, { headers: { "X-Chat-Token": session.token } });
		if (res.ok) {
			const incoming = (await res.json()).messages ?? [];
			if (incoming.length > 0) {
				cursor.current = incoming[incoming.length - 1].id;
				setMessages((m) => [...m, ...incoming]);
			}
		}
	}, [api, session]);
	useEffect(() => {
		if (!session) return;
		poll();
		const timer = setInterval(() => void poll(), POLL_MS);
		return () => clearInterval(timer);
	}, [session, poll]);
	useEffect(() => {
		endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);
	const start = async () => {
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api("/live-chat-cta/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				frontend,
				message: body
			})
		});
		setBusy(false);
		if (res.ok) {
			const d = await res.json();
			const s = {
				id: d.id,
				token: d.token
			};
			try {
				localStorage.setItem(sessionKey(frontend), JSON.stringify(s));
			} catch {}
			setSession(s);
			setDraft("");
		}
	};
	const send = async () => {
		if (!session) return;
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api(`/live-chat-cta/chat/${session.id}/messages`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Chat-Token": session.token
			},
			body: JSON.stringify({ body })
		});
		setBusy(false);
		if (res.ok) {
			setDraft("");
			await poll();
		}
	};
	if (!session) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__greeting",
				children: greeting
			}),
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__hint",
				children: t.startPrompt
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 3
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: start,
				disabled: busy || !draft.trim(),
				children: t.start
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__messages",
			role: "log",
			"aria-live": "polite",
			children: [
				messages.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "live-chat-cta__hint",
					children: greeting
				}) : null,
				messages.map((m) => /* @__PURE__ */ jsx("div", {
					className: `live-chat-cta__msg live-chat-cta__msg--${m.author}`,
					children: m.body
				}, m.id)),
				/* @__PURE__ */ jsx("div", { ref: endRef })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__compose",
			children: [/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 2,
				onKeyDown: (e) => {
					if (e.key === "Enter" && !e.shiftKey) {
						e.preventDefault();
						send();
					}
				}
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: send,
				disabled: busy || !draft.trim(),
				children: t.send
			})]
		})]
	});
}
function FaqPane({ faqs }) {
	const [open, setOpen] = useState(null);
	if (faqs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__faq",
		children: faqs.map((f) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-expanded": open === f.id,
			onClick: () => setOpen(open === f.id ? null : f.id),
			children: f.question
		}), open === f.id ? /* @__PURE__ */ jsx(Prose, {
			text: f.answer,
			className: "live-chat-cta__faq-answer"
		}) : null] }, f.id))
	});
}
function DocsPane({ docs }) {
	const [active, setActive] = useState(null);
	if (docs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	const current = docs.find((d) => d.id === active) ?? null;
	if (current) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__doc",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "live-chat-cta__back",
				onClick: () => setActive(null),
				children: "← "
			}),
			/* @__PURE__ */ jsx("h4", { children: current.title }),
			/* @__PURE__ */ jsx(Prose, {
				text: current.body_markdown,
				className: "live-chat-cta__doc-body"
			})
		]
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__docs",
		children: docs.map((d) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => setActive(d.id),
			children: d.title
		}) }, d.id))
	});
}
function ContactPane({ api, frontend, t }) {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState("");
	const [busy, setBusy] = useState(false);
	const [status, setStatus] = useState(null);
	const [done, setDone] = useState(false);
	const submit = async () => {
		setBusy(true);
		setStatus(null);
		const res = await api("/live-chat-cta/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				subject,
				message,
				frontend,
				website
			})
		});
		setBusy(false);
		if (res.ok) setDone(true);
		else if (res.status === 429) setStatus(t.rate);
		else setStatus(t.contactErr);
	};
	if (done) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__ok",
		role: "status",
		children: t.contactOk
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__contact",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: subject,
				onChange: (e) => setSubject(e.target.value),
				placeholder: t.subjectPh,
				"aria-label": t.subjectPh
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: message,
				onChange: (e) => setMessage(e.target.value),
				placeholder: t.contactMsgPh,
				"aria-label": t.contactMsgPh,
				rows: 4
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: website,
				onChange: (e) => setWebsite(e.target.value),
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				style: {
					position: "absolute",
					left: "-9999px",
					width: 1,
					height: 1,
					opacity: 0
				}
			}),
			status ? /* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__err",
				role: "alert",
				children: status
			}) : null,
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: submit,
				disabled: busy,
				children: t.contactSend
			})
		]
	});
}
function Prose({ text, className }) {
	const paragraphs = text.split(/\n{2,}/);
	return /* @__PURE__ */ jsx("div", {
		className,
		children: paragraphs.map((p, i) => /* @__PURE__ */ jsx("p", { children: p.split("\n").map((line, j) => /* @__PURE__ */ jsxs("span", { children: [line, j < p.split("\n").length - 1 ? /* @__PURE__ */ jsx("br", {}) : null] }, j)) }, i))
	});
}
var HIDDEN_KEY = "tds-live-chat-hidden";
function LiveChatCta({ frontend, apiBase, lang = "de" }) {
	const t = STR[lang === "en" ? "en" : "de"];
	const [config, setConfig] = useState(null);
	const [hidden, setHidden] = useState(true);
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState("chat");
	const launcherRef = useRef(null);
	const launcherButtonRef = useRef(null);
	const closeRef = useRef(null);
	const tabListRef = useRef(null);
	const wasOpen = useRef(false);
	const idPrefix = useId();
	useEffect(() => {
		if (open) closeRef.current?.focus();
		else if (wasOpen.current) launcherButtonRef.current?.focus();
		wasOpen.current = open;
	}, [open]);
	const api = useCallback((path, init) => apiBase ? fetch(`${apiBase}${path}`, {
		credentials: "include",
		...init
	}) : apiFetch(path, init), [apiBase]);
	useEffect(() => {
		let alive = true;
		let dismissed = false;
		try {
			dismissed = localStorage.getItem(`${HIDDEN_KEY}:${frontend}`) === "1";
		} catch {}
		api(`/live-chat-cta/config?frontend=${encodeURIComponent(frontend)}&lang=${lang}`).then((r) => r.ok ? r.json() : null).then((d) => {
			if (!alive || !d || !d.enabled) return;
			setConfig(d);
			setHidden(dismissed);
			const first = [
				"chat",
				"faq",
				"docs",
				"contact"
			].find((k) => d.tabs[k]);
			if (first) setTab(first);
		}).catch(() => {});
		return () => {
			alive = false;
		};
	}, [
		api,
		frontend,
		lang
	]);
	useEffect(() => {
		const el = launcherRef.current;
		const root = typeof document === "undefined" ? null : document.documentElement;
		if (!root) return;
		if (!el || open || hidden || !config) {
			root.style.removeProperty("--tds-right-lane");
			return;
		}
		const publish = () => {
			root.style.setProperty("--tds-right-lane", `${Math.ceil(el.getBoundingClientRect().height)}px`);
		};
		publish();
		const ro = typeof ResizeObserver === "function" ? new ResizeObserver(publish) : null;
		ro?.observe(el);
		window.addEventListener("resize", publish);
		return () => {
			ro?.disconnect();
			window.removeEventListener("resize", publish);
			root.style.removeProperty("--tds-right-lane");
		};
	}, [
		config,
		hidden,
		open
	]);
	const hide = () => {
		setHidden(true);
		setOpen(false);
		try {
			localStorage.setItem(`${HIDDEN_KEY}:${frontend}`, "1");
		} catch {}
	};
	const onTabKey = (event, keys) => {
		const index = keys.indexOf(tab);
		let next = -1;
		if (event.key === "ArrowRight") next = (index + 1) % keys.length;
		else if (event.key === "ArrowLeft") next = (index - 1 + keys.length) % keys.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = keys.length - 1;
		if (next < 0) return;
		event.preventDefault();
		const key = keys[next];
		setTab(key);
		tabListRef.current?.querySelector(`#${CSS.escape(`${idPrefix}-tab-${key}`)}`)?.focus();
	};
	if (!config || hidden) return null;
	const enabledTabs = [
		"chat",
		"faq",
		"docs",
		"contact"
	].filter((k) => config.tabs[k]);
	if (enabledTabs.length === 0) return null;
	const accent = config.cta.accent || "#050f68";
	if (!open) return /* @__PURE__ */ jsxs("div", {
		ref: launcherRef,
		className: "live-chat-cta live-chat-cta--closed",
		style: { "--lc-accent": accent },
		children: [/* @__PURE__ */ jsxs("button", {
			ref: launcherButtonRef,
			type: "button",
			className: "live-chat-cta__launcher",
			"aria-haspopup": "dialog",
			"aria-expanded": "false",
			onClick: () => setOpen(true),
			children: [/* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-icon",
				"aria-hidden": "true",
				children: "💬"
			}), /* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-label",
				children: config.cta.label
			})]
		}), /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "live-chat-cta__hide",
			onClick: hide,
			"aria-label": t.hide,
			title: t.hide,
			children: "×"
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta live-chat-cta--open",
		style: { "--lc-accent": accent },
		role: "dialog",
		"aria-label": config.cta.label,
		onKeyDown: (e) => {
			if (e.key === "Escape") {
				e.stopPropagation();
				setOpen(false);
			}
		},
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "live-chat-cta__head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "live-chat-cta__title",
					children: config.cta.label
				}), /* @__PURE__ */ jsx("button", {
					ref: closeRef,
					type: "button",
					className: "live-chat-cta__close",
					onClick: () => setOpen(false),
					"aria-label": t.close,
					title: t.close,
					children: "−"
				})]
			}),
			enabledTabs.length > 1 ? /* @__PURE__ */ jsx("div", {
				ref: tabListRef,
				className: "live-chat-cta__tabs",
				role: "tablist",
				"aria-label": config.cta.label,
				onKeyDown: (e) => onTabKey(e, enabledTabs),
				children: enabledTabs.map((k) => /* @__PURE__ */ jsx("button", {
					type: "button",
					role: "tab",
					id: `${idPrefix}-tab-${k}`,
					"aria-selected": tab === k,
					"aria-controls": `${idPrefix}-panel`,
					tabIndex: tab === k ? 0 : -1,
					className: tab === k ? "is-active" : "",
					onClick: () => setTab(k),
					children: t[k]
				}, k))
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "live-chat-cta__body",
				id: `${idPrefix}-panel`,
				role: enabledTabs.length > 1 ? "tabpanel" : void 0,
				"aria-labelledby": enabledTabs.length > 1 ? `${idPrefix}-tab-${tab}` : void 0,
				children: [
					tab === "chat" && config.tabs.chat ? /* @__PURE__ */ jsx(ChatPane, {
						api,
						frontend,
						greeting: config.cta.greeting,
						t
					}) : null,
					tab === "faq" && config.tabs.faq ? /* @__PURE__ */ jsx(FaqPane, { faqs: config.faqs }) : null,
					tab === "docs" && config.tabs.docs ? /* @__PURE__ */ jsx(DocsPane, { docs: config.docs }) : null,
					tab === "contact" && config.tabs.contact ? /* @__PURE__ */ jsx(ContactPane, {
						api,
						frontend,
						t
					}) : null
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ASVQSFGC.js
var PRICE_MAX_AGE_MS = 864e5;
function isPriceStale(offer, now = Date.now()) {
	if (offer.priceCents === null || offer.priceCheckedAt === null) return true;
	const checked = Date.parse(offer.priceCheckedAt);
	if (Number.isNaN(checked)) return true;
	return now - checked > PRICE_MAX_AGE_MS;
}
function displayPrice(offer, now = Date.now()) {
	if (offer.kind === "own" && offer.priceCents !== null) return {
		cents: offer.priceCents,
		currency: offer.currency
	};
	if (isPriceStale(offer, now)) return null;
	return {
		cents: offer.priceCents,
		currency: offer.currency
	};
}
// node_modules/@tracht-digital-labs/tds-shared/dist/components/index.js
function Spinner({ size = "md", tone = "current", label = "Wird geladen", className }) {
	const classes = ["tds-spinner"];
	if (size === "sm") classes.push("tds-spinner--sm");
	else if (size === "lg") classes.push("tds-spinner--lg");
	if (tone === "primary") classes.push("tds-spinner--primary");
	if (className) classes.push(className);
	return /* @__PURE__ */ jsx("span", {
		className: classes.join(" "),
		role: "status",
		"aria-label": label
	});
}
var TX = {
	de: {
		label: "Anzeige",
		checkPrice: "Preis beim Anbieter prüfen",
		at: "bei",
		asOf: "Stand",
		toOffer: "Zum Angebot",
		toProduct: "Ansehen",
		details: "Details ansehen",
		requestQuote: "Angebot anfordern",
		inclVat: "inkl. 19 % MwSt.",
		exclVat: "zzgl. 19 % MwSt.",
		from: "ab",
		outOfStock: "Derzeit nicht verfügbar",
		amazonNote: "Preis und Verfügbarkeit können sich geändert haben. Maßgeblich ist der Preis, der zum Kaufzeitpunkt auf der Anbieterseite steht."
	},
	en: {
		label: "Advertisement",
		checkPrice: "Check price at the merchant",
		at: "at",
		asOf: "as of",
		toOffer: "View offer",
		toProduct: "View",
		details: "View details",
		requestQuote: "Request a quote",
		inclVat: "incl. 19% VAT",
		exclVat: "plus 19% VAT",
		from: "from",
		outOfStock: "Currently unavailable",
		amazonNote: "Price and availability may have changed. The price shown on the merchant's page at the time of purchase applies."
	}
};
function formatChecked(iso, lang) {
	const t = Date.parse(iso);
	if (Number.isNaN(t)) return "";
	return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(new Date(t));
}
function primaryOffer(offers) {
	if (offers.length === 0) return null;
	return [...offers].sort((a, b) => {
		if (a.kind !== b.kind) return a.kind === "own" ? -1 : 1;
		return a.position - b.position;
	})[0] ?? null;
}
function OfferRow({ offer, product, lang, now, onOfferClick, quoteHref }) {
	const tx = TX[lang];
	const price = displayPrice(offer, now);
	const affiliate = offer.kind === "affiliate";
	const netCents = offer.netCents ?? (price ? Math.round(price.cents / 1.19) : 0);
	const switchable = Boolean(quoteHref && !affiliate && price);
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-product-offer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "tds-product-offer__info",
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: "tds-product-offer__merchant",
					children: [
						tx.at,
						" ",
						offer.merchant
					]
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "tds-product-price",
					children: [price && !affiliate ? /* @__PURE__ */ jsxs("span", {
						className: "tds-product-price__from",
						children: [tx.from, " "]
					}) : null, price ? switchable ? /* @__PURE__ */ jsx("span", {
						"data-price-amount": true,
						"data-price-gross": formatPrice(price.cents, price.currency, lang),
						"data-price-net": formatPrice(netCents, price.currency, lang),
						children: formatPrice(price.cents, price.currency, lang)
					}) : formatPrice(price.cents, price.currency, lang) : tx.checkPrice]
				}),
				switchable ? /* @__PURE__ */ jsx("span", {
					className: "tds-product-offer__asof",
					"data-price-note": true,
					"data-price-gross": tx.inclVat,
					"data-price-net": tx.exclVat,
					children: tx.inclVat
				}) : null,
				price && offer.priceCheckedAt ? /* @__PURE__ */ jsxs("span", {
					className: "tds-product-offer__asof",
					children: [
						tx.asOf,
						" ",
						formatChecked(offer.priceCheckedAt, lang)
					]
				}) : null,
				offer.availability === "out_of_stock" ? /* @__PURE__ */ jsx("span", {
					className: "tds-product-offer__stock",
					children: tx.outOfStock
				}) : null
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "tds-product-offer__actions",
			children: affiliate ? /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: offer.url,
				rel: "sponsored nofollow noopener",
				target: "_blank",
				onClick: () => onOfferClick?.(offer, product),
				children: tx.toOffer
			}) : quoteHref ? /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: quoteHref(product),
				rel: "nofollow",
				"data-quote-request": product.slug,
				onClick: () => onOfferClick?.(offer, product),
				children: tx.requestQuote
			}) : /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: product.url,
				children: tx.details
			})
		})]
	});
}
function ProductCard({ image, product, variant = "card", lang = "de", affiliateLabel, now = Date.now(), onOfferClick, quoteHref, className, style }) {
	const tx = TX[lang];
	const offers = product.offers ?? [];
	const hasAffiliate = offers.some((o) => o.kind === "affiliate");
	const hasAmazon = offers.some((o) => o.network === "amazon");
	const label = affiliateLabel?.trim() || tx.label;
	const primary = primaryOffer(offers);
	const classes = [
		"tds-product-card",
		`tds-product-card--${variant}`,
		className
	].filter(Boolean).join(" ");
	if (variant === "inline") return /* @__PURE__ */ jsxs("div", {
		className: classes,
		style,
		children: [
			hasAffiliate ? /* @__PURE__ */ jsx("span", {
				className: "tds-product-badge",
				children: label
			}) : null,
			/* @__PURE__ */ jsx("a", {
				className: "tds-product-card__title",
				href: product.url,
				children: product.title
			}),
			primary ? /* @__PURE__ */ jsx(OfferRow, {
				offer: primary,
				product,
				lang,
				now,
				onOfferClick,
				quoteHref
			}) : null
		]
	});
	return /* @__PURE__ */ jsxs("article", {
		className: classes,
		style,
		children: [
			hasAffiliate ? /* @__PURE__ */ jsx("span", {
				className: "tds-product-badge",
				children: label
			}) : null,
			product.imageUrl ? /* @__PURE__ */ jsx("a", {
				className: "tds-product-card__media",
				href: product.url,
				children: /* @__PURE__ */ jsx("img", {
					src: product.imageUrl,
					alt: image?.alt ?? product.title,
					loading: "lazy",
					decoding: "async",
					...image
				})
			}) : variant === "card" ? /* @__PURE__ */ jsx("a", {
				className: "tds-product-card__media",
				href: product.url,
				tabIndex: -1,
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsx("span", {
					className: "tds-product-card__placeholder",
					style: { backgroundImage: `url("${tdsPlaceholder({
						seed: product.slug,
						monogram: product.title.charAt(0)
					})}")` }
				})
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "tds-product-card__body",
				children: [/* @__PURE__ */ jsx("a", {
					className: "tds-product-card__title",
					href: product.url,
					children: product.title
				}), /* @__PURE__ */ jsx("p", {
					className: "tds-product-card__teaser",
					children: product.teaser
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-product-card__buy",
				children: [hasAmazon ? /* @__PURE__ */ jsx("p", {
					className: "tds-affiliate-note",
					children: tx.amazonNote
				}) : null, variant === "list" ? offers.map((offer) => /* @__PURE__ */ jsx(OfferRow, {
					offer,
					product,
					lang,
					now,
					onOfferClick,
					quoteHref
				}, offer.id)) : primary ? /* @__PURE__ */ jsx(OfferRow, {
					offer: primary,
					product,
					lang,
					now,
					onOfferClick,
					quoteHref
				}) : /* @__PURE__ */ jsx("a", {
					className: "btn btn-ghost",
					href: product.url,
					children: tx.toProduct
				})]
			})
		]
	});
}
function AbstractCover({ variant, style, className }) {
	return /* @__PURE__ */ jsx("div", {
		"aria-hidden": "true",
		className,
		style: {
			display: "block",
			width: "100%",
			height: "100%",
			backgroundImage: `url("${tdsPlaceholder({ seed: `cover-${variant}` })}")`,
			backgroundSize: "cover",
			backgroundPosition: "center",
			...style
		}
	});
}
function coverVariant(slug) {
	let h = 0;
	for (let i = 0; i < slug.length; i++) h = h * 31 + slug.charCodeAt(i) | 0;
	return Math.abs(h) % 6 + 1;
}
function hasPhotoCover(coverHint) {
	if (!coverHint) return false;
	return /^https?:\/\//i.test(coverHint) || /^\/.+\.(webp|avif|png|jpe?g|svg)$/i.test(coverHint);
}
function PostCover({ slug, coverHint, title, style, className, image }) {
	if (hasPhotoCover(coverHint)) return /* @__PURE__ */ jsx("img", {
		src: coverHint,
		alt: image?.alt ?? title ?? "",
		loading: "lazy",
		decoding: "async",
		...image,
		className,
		style: {
			width: "100%",
			height: "100%",
			objectFit: "cover",
			display: "block",
			...style
		}
	});
	return /* @__PURE__ */ jsx(AbstractCover, {
		variant: coverVariant(slug),
		style,
		className
	});
}
// src/lib/newsletter.ts
/**
* The newsletter's public side: signup, confirmation and unsubscribing
* against the content API (tds-ext-blog-cms `NewsletterRoutes`).
*
* The mails link to one page per language and put the action and its token in
* the URL fragment (`/newsletter#unsubscribe=<token>`). A browser never sends
* a fragment, so the page stays cacheable and no token reaches a log.
*/
/** Where each language's page lives. `NewsletterMail::PAGE` in the API links here. */
var NEWSLETTER_PATH = {
	de: "/newsletter",
	en: "/en/newsletter"
};
var API_BASE = "https://api.tracht-digital.de/content".trim().replace(/\/+$/, "").replace(/\/content$/, "");
/** POST to a newsletter route. Null when the request never reached the API. */
async function newsletterRequest(route, body) {
	try {
		const base = await runtimeSetting("apiBase", API_BASE);
		return await fetch(`${base.replace(/\/+$/, "")}/newsletter/${route}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		});
	} catch {
		return null;
	}
}
/** The action a mail link asks for, or null for any other fragment. */
function parseMailLink(hash) {
	const match = /^#(confirm|unsubscribe)=([a-z0-9]{1,100})$/.exec(hash);
	return match ? {
		action: match[1],
		token: match[2]
	} : null;
}
// src/components/islands/NewsletterSignup.tsx
/**
* Newsletter block from the design-system blog kit: inverse ink panel,
* single e-mail field, flat white submit. A signup only counts once the
* link in the confirmation mail is used (`/newsletter`), which is what the
* success text has to say.
*/
var COPY = {
	de: {
		eyebrow: "Newsletter",
		title: "Digitalisierung, einmal im Monat.",
		body: "Neue Artikel, Praxisbeispiele und Werkzeuge für den Mittelstand, direkt in Ihr Postfach. Kein Spam, jederzeit abbestellbar.",
		placeholder: "Ihre E-Mail-Adresse",
		cta: "Anmelden",
		done: "Fast geschafft: Bitte öffnen Sie die E-Mail, die wir Ihnen geschickt haben, und bestätigen Sie Ihre Anmeldung. Falls Sie schon angemeldet sind, kommt keine weitere E-Mail.",
		tooMany: "Das waren zu viele Anmeldungen in kurzer Zeit. Bitte versuchen Sie es in zehn Minuten noch einmal.",
		invalid: "Bitte prüfen Sie Ihre E-Mail-Adresse.",
		error: "Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal.",
		legal: "Mit dem Absenden stimmen Sie zu, dass wir Ihnen den Newsletter per E-Mail schicken. Jede Ausgabe enthält einen Link zum Abbestellen.",
		privacy: "Datenschutzerklärung"
	},
	en: {
		eyebrow: "Newsletter",
		title: "Digitalization, once a month.",
		body: "New articles, case studies and tools for SMEs, straight to your inbox. No spam, unsubscribe anytime.",
		placeholder: "Your email address",
		cta: "Subscribe",
		done: "Almost done: please open the email we sent you and confirm your signup. If you are already subscribed, no further email arrives.",
		tooMany: "Too many signups in a short time. Please try again in ten minutes.",
		invalid: "Please check your email address.",
		error: "That didn't work. Please try again later.",
		legal: "By submitting you agree that we send you the newsletter by email. Every issue contains a link to unsubscribe.",
		privacy: "Privacy policy"
	}
};
function NewsletterSignup({ lang }) {
	const t = COPY[lang];
	const [email, setEmail] = useState("");
	/** Honeypot. A person never sees it, so anything in it is a bot. */
	const [trap, setTrap] = useState("");
	const [state, setState] = useState("idle");
	const failed = state === "error" || state === "tooMany" || state === "invalid";
	const submit = async (e) => {
		e.preventDefault();
		if (!email.trim() || state === "submitting") return;
		setState("submitting");
		const res = await newsletterRequest("subscribe", {
			email: email.trim(),
			lang,
			website: trap
		});
		if (res?.ok) transitionUpdate(() => flushSync(() => setState("done")));
		else setState(res?.status === 429 ? "tooMany" : res?.status === 422 ? "invalid" : "error");
	};
	return /* @__PURE__ */ jsx("section", {
		style: {
			background: "var(--color-surface-ink)",
			color: "#fff",
			padding: "52px 0"
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "tds-shell grid lg:grid-cols-2 items-center",
			style: { gap: 40 },
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("p", {
					className: "eyebrow",
					style: {
						color: "var(--color-accent-pink)",
						marginBottom: 18
					},
					children: t.eyebrow
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "display",
					style: {
						fontSize: "clamp(1.75rem, 3.5vw, 2.375rem)",
						margin: 0,
						textWrap: "balance"
					},
					children: t.title
				}),
				/* @__PURE__ */ jsx("p", {
					style: {
						fontSize: 16,
						lineHeight: 1.6,
						color: "rgba(255,255,255,.7)",
						margin: "12px 0 0",
						maxWidth: "48ch"
					},
					children: t.body
				})
			] }), /* @__PURE__ */ jsxs("div", {
				className: "tds-vt-item",
				style: { "--tds-vt-name": "newsletter-signup" },
				children: [state === "done" ? /* @__PURE__ */ jsx("p", {
					role: "status",
					style: {
						fontSize: 16,
						lineHeight: 1.6,
						fontWeight: 500,
						margin: 0,
						padding: "16px 20px",
						background: "rgba(255,255,255,.12)"
					},
					children: t.done
				}) : /* @__PURE__ */ jsxs("form", {
					onSubmit: submit,
					className: "newsletter-form",
					"data-track-form": "newsletter",
					children: [
						/* @__PURE__ */ jsx("input", {
							className: "newsletter-input",
							type: "email",
							required: true,
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: t.placeholder,
							"aria-label": t.placeholder,
							"aria-invalid": state === "invalid" || void 0,
							"aria-describedby": "newsletter-note"
						}),
						/* @__PURE__ */ jsx("input", {
							className: "newsletter-trap",
							name: "website",
							tabIndex: -1,
							autoComplete: "off",
							"aria-hidden": "true",
							value: trap,
							onChange: (e) => setTrap(e.target.value)
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "btn-flat",
							disabled: state === "submitting",
							"aria-busy": state === "submitting",
							style: {
								height: 48,
								background: "var(--color-accent-pink)",
								color: "var(--color-surface-ink)"
							},
							children: state === "submitting" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
								/* @__PURE__ */ jsx(Spinner, { size: "sm" }),
								" ",
								t.cta
							] }) : t.cta
						})
					]
				}), /* @__PURE__ */ jsx("p", {
					id: "newsletter-note",
					className: "newsletter-legal",
					role: failed ? "alert" : void 0,
					style: {
						fontSize: 12,
						lineHeight: 1.5,
						color: failed ? "var(--color-accent-pink)" : "rgba(255,255,255,.55)",
						margin: "14px 0 0"
					},
					children: failed ? t[state] : /* @__PURE__ */ jsxs(Fragment$1, { children: [
						t.legal,
						" ",
						/* @__PURE__ */ jsx("a", {
							href: `${LEGAL_LINKS.privacy}#newsletter`,
							children: t.privacy
						})
					] })
				})]
			})]
		})
	});
}
// src/components/JournalFooter.astro
createAstro("https://blog.tracht-digital.de");
var $$JournalFooter = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JournalFooter;
	const { lang = "de" } = Astro.props;
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const labels = entdeckenLabels(lang);
	const { categories } = await getTaxonomy(lang);
	const blurb = lang === "de" ? "Software, Web und Digitalisierung für kleine und mittlere Unternehmen, passgenau statt von der Stange, ansässig nahe Hamburg." : "Software, web, and digitalization for small and medium-sized businesses, built to fit, not off the shelf, based near Hamburg.";
	const entdeckenItems = [...categories.slice(0, 5).map((c) => ({
		label: c.name,
		href: categoryHref(lang, c.slug)
	})), {
		label: labels.topics,
		href: topicsHref(lang)
	}];
	const groups = lang === "de" ? [
		{
			head: labels.group,
			items: entdeckenItems
		},
		{
			head: "Tracht Digital",
			items: [
				{
					label: "Startseite",
					href: "https://tracht-digital.de/"
				},
				{
					label: "Online-Tools",
					href: TOOLS_URL
				},
				{
					label: "Shop",
					href: SHOP_URL
				},
				{
					label: "Kundenportal",
					href: "https://app.tracht-digital.de"
				},
				{
					label: "Kontakt",
					href: "https://tracht-digital.de/#contact"
				}
			]
		},
		{
			head: "Ressourcen",
			items: [
				{
					label: "RSS",
					href: "/rss"
				},
				{
					label: "Gastbeitrag schreiben",
					href: GUEST_POST_PATH.de
				},
				{
					label: "WParted: GParted-Alternative für Windows",
					href: "https://wparted.tracht-digital.de/"
				},
				{
					label: "English edition",
					href: "/en/"
				}
			]
		},
		{
			head: "Rechtliches",
			items: [
				{
					label: "Impressum",
					href: LEGAL_LINKS.imprint
				},
				{
					label: "Datenschutz",
					href: LEGAL_LINKS.privacy
				},
				{
					label: "Barrierefreiheit",
					href: LEGAL_LINKS.accessibility
				}
			]
		}
	] : [
		{
			head: labels.group,
			items: entdeckenItems
		},
		{
			head: "Tracht Digital",
			items: [
				{
					label: "Home",
					href: "https://tracht-digital.de/en/"
				},
				{
					label: "Online-Tools",
					href: TOOLS_URL
				},
				{
					label: "Shop",
					href: SHOP_URL
				},
				{
					label: "Customer portal",
					href: "https://app.tracht-digital.de"
				},
				{
					label: "Contact",
					href: "https://tracht-digital.de/#contact"
				}
			]
		},
		{
			head: "Resources",
			items: [
				{
					label: "RSS",
					href: "/en/rss"
				},
				{
					label: "Write a guest post",
					href: GUEST_POST_PATH.en
				},
				{
					label: "WParted: GParted alternative for Windows",
					href: "https://wparted.tracht-digital.de/en/"
				},
				{
					label: "Deutsche Ausgabe",
					href: "/"
				}
			]
		},
		{
			head: "Legal",
			items: [
				{
					label: "Imprint",
					href: LEGAL_LINKS.imprint
				},
				{
					label: "Privacy",
					href: LEGAL_LINKS.privacy
				},
				{
					label: "Accessibility",
					href: LEGAL_LINKS.accessibility
				}
			]
		}
	];
	return renderTemplate`${renderComponent($$result, "NewsletterSignup", NewsletterSignup, {
		"lang": lang,
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "~/components/islands/NewsletterSignup.tsx",
		"client:component-export": "default"
	})}${maybeRenderHead($$result)}<footer class="blog-footer tds-tone-navy tds-season-edge-host" style="padding: 48px 0 28px;">${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonEdgeMarkup())}` })}<div class="tds-shell"><div class="grid gap-9 sm:grid-cols-2 lg:[grid-template-columns:1.4fr_repeat(4,1fr)]"><div><p class="brand-wordmark text-lg mb-3 inline-flex items-center gap-2" style="color: #fff;"><span class="brand-logo brand-logo--inverse" aria-hidden="true"></span><span style="color: var(--color-accent-pink);">Digital</span></p><span aria-hidden="true" class="tds-brandbar tds-brandbar--sm tds-brandbar--on-dark mb-4"></span><p class="text-sm leading-relaxed" style="color: rgb(255 255 255 / 0.65); max-width: 32ch;">${blurb}</p><p class="mt-5 text-[0.8125rem]" style="font-family: var(--font-mono); color: rgb(255 255 255 / 0.6);">Schwarzenbek</p></div>${groups.map((g) => renderTemplate`<div><p class="eyebrow mb-4" style="color: rgb(255 255 255 / 0.6);">${g.head}</p><ul class="list-none p-0 m-0 flex flex-col gap-2.5">${g.items.map((it) => renderTemplate`<li><a${addAttribute(it.href, "href")} class="text-sm no-underline text-white/75 hover:text-white transition-colors">${it.label}</a></li>`)}</ul></div>`)}</div><div class="mt-9 pt-4 flex flex-wrap justify-between items-center gap-4 text-xs" style="border-top: 1px solid rgb(255 255 255 / 0.1); font-family: var(--font-mono); color: rgb(255 255 255 / 0.6);"><p>© ${year} Tracht Digital Solutions</p><div class="flex items-center gap-4">${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(consentLinkMarkup({
		lang,
		className: "text-white/60 hover:text-white transition-colors"
	}))}` })}<p>DE / EN</p></div></div></div></footer>`;
}, "/src/components/JournalFooter.astro", void 0);
// src/components/ArticleSidebar.astro
createAstro("https://blog.tracht-digital.de");
var $$ArticleSidebar = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleSidebar;
	const { lang = "de", langHrefs } = Astro.props;
	const home = lang === "de" ? "/" : "/en/";
	const nav = primaryNav(lang);
	const path = Astro.url.pathname;
	const labels = entdeckenLabels(lang);
	const { categories, topTags } = await getTaxonomy(lang);
	const links = nav.map((node) => node.kind === "link" ? node : {
		href: topicsHref(lang),
		label: labels.topics
	});
	const hasDiscover = nav.some((node) => node.kind === "group");
	const cta = lang === "de" ? "Unverbindlich anfragen" : "Get in touch";
	const toggleLabel = lang === "de" ? "Seitennavigation" : "Side navigation";
	const contact = propertyContact(lang);
	return renderTemplate`${maybeRenderHead($$result)}<button class="sidebar-toggle" id="sidebar-toggle" aria-controls="article-sidebar"${addAttribute(toggleLabel, "aria-label")} aria-expanded="false"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg></button><aside class="blog-sidebar collapsed" id="article-sidebar"><a${addAttribute(home, "href")} class="sidebar-brand brand-wordmark text-[1.0625rem] tracking-tight no-underline sidebar-hide-collapsed tds-season-hat-host tds-season-hat-host--text" style="color: var(--color-ink);">${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonHatMarkup())}` })}Tracht <span class="accent-italic">Ratgeber</span></a><nav class="snav sidebar-hide-collapsed" aria-label="Navigation">${links.map((link) => renderTemplate`<a${addAttribute(link.href, "href")} class="snav-item"${addAttribute(isActiveNav(link.href, path) ? "page" : void 0, "aria-current")}>${link.label}</a>`)}${hasDiscover && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<div class="snav-section"><p class="snav-section-head">${labels.categories}</p>${categories.length === 0 ? renderTemplate`<p class="jnav-dd-empty px-3">—</p>` : categories.map((c) => renderTemplate`<a${addAttribute(categoryHref(lang, c.slug), "href")} class="snav-item snav-item--count"${addAttribute(isActiveNav(categoryHref(lang, c.slug), path) ? "page" : void 0, "aria-current")}><span>${c.name}</span><span class="jnav-dd-count">${c.count}</span></a>`)}</div>${topTags.length > 0 && renderTemplate`<div class="snav-section"><p class="snav-section-head">${labels.tags}</p><div class="jnav-dd-chips px-3">${topTags.map((t) => renderTemplate`<a${addAttribute(tagHref(lang, t.name), "href")}${addAttribute([
		"chip-flat",
		"chip-flat--sm",
		{ on: isActiveNav(tagHref(lang, t.name), path) }
	], "class:list")}>#${t.name}</a>`)}</div></div>`}` })}`}</nav><div class="sidebar-foot sidebar-hide-collapsed"><div class="tds-lang-toggle" role="group" aria-label="Sprache / Language"><a${addAttribute(langHrefs.de, "href")} hreflang="de" data-locale-link="de"${addAttribute(lang === "de" ? "on" : "", "class")}${addAttribute(lang === "de" ? "true" : void 0, "aria-current")}>DE</a><a${addAttribute(langHrefs.en, "href")} hreflang="en" data-locale-link="en"${addAttribute(lang === "en" ? "on" : "", "class")}${addAttribute(lang === "en" ? "true" : void 0, "aria-current")}>EN</a></div><a${addAttribute(contact, "href")} class="btn-flat">${cta}</a></div><a${addAttribute(contact, "href")} class="btn-flat sidebar-show-collapsed sidebar-rail-cta"${addAttribute(cta, "title")}${addAttribute(cta, "aria-label")}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></a></aside>${renderScript($$result, "/src/components/ArticleSidebar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/ArticleSidebar.astro", void 0);
// src/lib/book.ts
/** Minutes → thickness: Heft · dünn · mittel · dick · Wälzer. */
function bookLevel(minutes) {
	if (minutes == null || !Number.isFinite(minutes)) return 2;
	if (minutes <= 2) return 1;
	if (minutes <= 4) return 2;
	if (minutes <= 7) return 3;
	if (minutes <= 12) return 4;
	return 5;
}
/** The class pair for a book-shaped element. */
function bookClass(minutes) {
	return `book book--${bookLevel(minutes)}`;
}
/**
* Printed pages the text would fill: ~250 words a page at the 220 words a
* minute the reading time assumes. At least one.
*/
function bookPages(minutes) {
	return Math.max(1, Math.round(minutes * 220 / 250));
}
/** "~7 Min. · 6 Seiten" / "~7 min · 6 pages", or null without a length. */
function bookLabel(minutes, lang) {
	if (minutes == null || !Number.isFinite(minutes) || minutes <= 0) return null;
	const pages = bookPages(minutes);
	return lang === "de" ? `~${minutes} Min. · ${pages} ${pages === 1 ? "Seite" : "Seiten"}` : `~${minutes} min · ${pages} ${pages === 1 ? "page" : "pages"}`;
}
// src/components/AppChrome.astro
createAstro("https://blog.tracht-digital.de");
var $$AppChrome = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AppChrome;
	const { lang, langHrefs, reader = null, hasToc = false } = Astro.props;
	const de = lang === "de";
	const home = de ? "/" : "/en/";
	const pfx = de ? "" : "/en";
	const labels = entdeckenLabels(lang);
	const { categories, topTags } = await getTaxonomy(lang);
	let posts = [];
	try {
		posts = await corpus(lang);
	} catch {
		posts = [];
	}
	const ordered = [...posts].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
	const others = propertyNav("journal", lang, home).filter((p) => !p.current);
	const contact = propertyContact(lang);
	const t = de ? {
		tabs: "App-Navigation",
		start: "Start",
		discover: "Entdecken",
		contents: "Inhalt",
		more: "Mehr",
		discoverLead: "Suchen oder stöbern, in allen Beiträgen.",
		searchLabel: "Im Ratgeber suchen",
		searchPh: "Thema, Frage oder Stichwort",
		none: "Kein Beitrag passt dazu.",
		latest: "Neueste Beiträge",
		contentsLead: "Springe direkt zu einem Kapitel.",
		reading: "Lesen",
		size: "Textgröße",
		smaller: "Kleiner",
		larger: "Größer",
		focus: "Fokusmodus",
		print: "Drucken / PDF",
		look: "Darstellung",
		light: "Hell",
		dark: "Dunkel",
		auto: "Auto",
		language: "Sprache",
		elsewhere: "Mehr von Tracht Digital",
		cta: "Unverbindlich anfragen",
		count: (n) => n === 1 ? "1 Beitrag" : `${n} Beiträge`
	} : {
		tabs: "App navigation",
		start: "Home",
		discover: "Discover",
		contents: "Contents",
		more: "More",
		discoverLead: "Search or browse, across every post.",
		searchLabel: "Search the journal",
		searchPh: "Topic, question or keyword",
		none: "No post matches that.",
		latest: "Latest posts",
		contentsLead: "Jump straight to a chapter.",
		reading: "Reading",
		size: "Text size",
		smaller: "Smaller",
		larger: "Larger",
		focus: "Focus mode",
		print: "Print / PDF",
		look: "Appearance",
		light: "Light",
		dark: "Dark",
		auto: "Auto",
		language: "Language",
		elsewhere: "More from Tracht Digital",
		cta: "Get in touch",
		count: (n) => n === 1 ? "1 post" : `${n} posts`
	};
	return renderTemplate`${maybeRenderHead($$result)}<nav class="tds-tabbar" id="app-tabbar"${addAttribute(t.tabs, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-tabbar__item"${addAttribute(home, "href")}${addAttribute(`${home} ${de ? "/page" : "/en/page"}`, "data-tab-match")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M3 10.5 12 3l9 7.5" data-astro-cid-xmtaa75r></path><path d="M5 9.5V21h14V9.5" data-astro-cid-xmtaa75r></path><path d="M10 21v-6h4v6" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${t.start}</span></a><button type="button" class="tds-tabbar__item" data-tab-page="discover" aria-controls="tabpage-discover" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${t.discover}</span></button>${hasToc && renderTemplate`<button type="button" class="tds-tabbar__item" data-tab-page="toc" aria-controls="tabpage-toc" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M8 6h13M8 12h13M8 18h13" data-astro-cid-xmtaa75r></path><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${t.contents}</span></button>`}<button type="button" class="tds-tabbar__item" data-tab-page="more" aria-controls="tabpage-more" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M4 7h10M18 7h2M4 17h4M12 17h8" data-astro-cid-xmtaa75r></path><circle cx="16" cy="7" r="2" data-astro-cid-xmtaa75r></circle><circle cx="10" cy="17" r="2" data-astro-cid-xmtaa75r></circle></svg><span data-astro-cid-xmtaa75r>${t.more}</span></button></nav><section class="tds-tabpage" id="tabpage-discover" data-tab-page-id="discover" aria-labelledby="tabpage-discover-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-discover-title" tabindex="-1" data-astro-cid-xmtaa75r>${t.discover}</h2><p data-astro-cid-xmtaa75r>${t.discoverLead}</p></header><div class="tds-tabpage__body" data-astro-cid-xmtaa75r><form class="tds-searchfield" role="search"${addAttribute(home, "action")} method="get" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><label class="sr-only" for="discover-q" data-astro-cid-xmtaa75r>${t.searchLabel}</label><input id="discover-q" class="tds-searchfield__input" name="q" type="search" enterkeyhint="search" autocomplete="off"${addAttribute(t.searchPh, "placeholder")} data-autofocus data-astro-cid-xmtaa75r></form><p class="sr-only" role="status" aria-live="polite" id="discover-status" data-astro-cid-xmtaa75r></p><div class="tds-tabpage__section discover-results" id="discover-results" hidden data-astro-cid-xmtaa75r><ul class="discover-list" data-astro-cid-xmtaa75r>${ordered.map((p) => renderTemplate`<li${addAttribute(`${p.title} ${p.excerpt} ${p.category} ${p.tags ?? ""}`.toLowerCase(), "data-search")} data-astro-cid-xmtaa75r><a${addAttribute(`${pfx}/${p.slug}`, "href")} class="discover-hit" data-astro-cid-xmtaa75r><span class="discover-hit__meta" data-astro-cid-xmtaa75r>${p.category}${bookLabel(p.readingMinutes, lang) ? ` · ${bookLabel(p.readingMinutes, lang)}` : ""}</span><strong data-astro-cid-xmtaa75r>${p.title}</strong><small data-astro-cid-xmtaa75r>${p.excerpt}</small></a></li>`)}</ul><p class="discover-empty" id="discover-empty" hidden data-astro-cid-xmtaa75r>${t.none}</p></div><div id="discover-idle" data-astro-cid-xmtaa75r><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${labels.categories}</p><div class="tds-tilegrid" data-astro-cid-xmtaa75r>${categories.map((c) => renderTemplate`<a class="tds-tile"${addAttribute(categoryHref(lang, c.slug), "href")} data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${c.name}</strong><small data-astro-cid-xmtaa75r>${t.count(c.count)}</small></a>`)}<a class="tds-tile tile-accent"${addAttribute(topicsHref(lang), "href")} data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${labels.topics}</strong><small data-astro-cid-xmtaa75r>→</small></a></div></div>${topTags.length > 0 && renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${labels.tags}</p><div class="jnav-dd-chips" data-astro-cid-xmtaa75r>${topTags.map((tag) => renderTemplate`<a${addAttribute(tagHref(lang, tag.name), "href")} class="chip-flat chip-flat--sm" data-astro-cid-xmtaa75r>#${tag.name}</a>`)}</div></div>`}${ordered.length > 0 && renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.latest}</p><ul class="discover-list" data-astro-cid-xmtaa75r>${ordered.slice(0, 3).map((p) => renderTemplate`<li data-astro-cid-xmtaa75r><a${addAttribute(`${pfx}/${p.slug}`, "href")} class="discover-hit" data-astro-cid-xmtaa75r><span class="discover-hit__meta" data-astro-cid-xmtaa75r>${p.category}</span><strong data-astro-cid-xmtaa75r>${p.title}</strong></a></li>`)}</ul></div>`}</div></div></section>${hasToc && renderTemplate`<section class="tds-tabpage" id="tabpage-toc" data-tab-page-id="toc" aria-labelledby="tabpage-toc-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-toc-title" tabindex="-1" data-astro-cid-xmtaa75r>${t.contents}</h2><p data-astro-cid-xmtaa75r>${t.contentsLead}</p></header><div class="tds-tabpage__body" data-astro-cid-xmtaa75r><ol class="toc-pages" id="tabpage-toc-list" data-astro-cid-xmtaa75r></ol></div></section>`}<section class="tds-tabpage" id="tabpage-more" data-tab-page-id="more" aria-labelledby="tabpage-more-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-more-title" tabindex="-1" data-astro-cid-xmtaa75r>${t.more}</h2></header><div class="tds-tabpage__body" id="tabpage-more-body" data-astro-cid-xmtaa75r>${reader && renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.reading}</p><div class="tds-segmented" role="group"${addAttribute(t.size, "aria-label")} data-astro-cid-xmtaa75r><button type="button" class="tds-segmented__option" data-zoom-step="-1"${addAttribute(t.smaller, "aria-label")} data-astro-cid-xmtaa75r>A−</button><button type="button" class="tds-segmented__option" data-zoom-reset${addAttribute(t.size, "aria-label")} data-astro-cid-xmtaa75r><span data-zoom-label data-astro-cid-xmtaa75r>100 %</span></button><button type="button" class="tds-segmented__option" data-zoom-step="1"${addAttribute(t.larger, "aria-label")} data-astro-cid-xmtaa75r>A+</button></div><div class="more-actions" data-astro-cid-xmtaa75r><button type="button" class="tds-sheet-row more-row" data-focus-toggle aria-pressed="false" data-astro-cid-xmtaa75r><span data-astro-cid-xmtaa75r>${t.focus}</span><span aria-hidden="true" class="more-key" data-astro-cid-xmtaa75r>F</span></button><a class="tds-sheet-row more-row"${addAttribute(reader.printHref, "href")} target="_blank" rel="noopener" data-astro-cid-xmtaa75r><span data-astro-cid-xmtaa75r>${t.print}</span><span aria-hidden="true" data-astro-cid-xmtaa75r>↗</span></a></div></div>`}<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.look}</p><div class="tds-segmented tds-segmented--icons" role="group"${addAttribute(t.look, "aria-label")} data-astro-cid-xmtaa75r><button type="button" class="tds-segmented__option" data-theme-choice="light" aria-pressed="false"${addAttribute(t.light, "aria-label")}${addAttribute(t.light, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="4" data-astro-cid-xmtaa75r></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="dark" aria-pressed="false"${addAttribute(t.dark, "aria-label")}${addAttribute(t.dark, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="system" aria-pressed="false"${addAttribute(t.auto, "aria-label")}${addAttribute(t.auto, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="8.5" data-astro-cid-xmtaa75r></circle><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" data-astro-cid-xmtaa75r></path></svg></button></div></div><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.language}</p><div class="tds-segmented" role="group"${addAttribute(t.language, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-segmented__option"${addAttribute(langHrefs.de, "href")} data-locale-link="de" hreflang="de"${addAttribute(de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>Deutsch</a><a class="tds-segmented__option"${addAttribute(langHrefs.en, "href")} data-locale-link="en" hreflang="en"${addAttribute(!de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>English</a></div></div><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.elsewhere}</p><div class="tds-linkgroup" data-astro-cid-xmtaa75r>${others.map((p) => renderTemplate`<a${addAttribute(p.href, "href")} data-astro-cid-xmtaa75r>${p.label}</a>`)}</div><a${addAttribute(contact, "href")} class="btn-flat more-cta" data-astro-cid-xmtaa75r>${t.cta}</a></div></div></section>${renderScript($$result, "/src/components/AppChrome.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/AppChrome.astro", void 0);
// src/components/JsonLd.astro
createAstro("https://blog.tracht-digital.de");
var $$JsonLd = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JsonLd;
	const { data } = Astro.props;
	return renderTemplate`${(Array.isArray(data) ? data : [data]).map((graph) => renderTemplate`<script type="application/ld+json">${unescapeHTML(serializeJsonLd(graph))}<\/script>`)}`;
}, "/src/components/JsonLd.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/astro/index.js
var pageTransitionOptIn = "@view-transition{navigation:auto;types:page}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}";
var themeBootstrapScript = `(function () {
  /* The cross-site preference cookie (tds-shared/prefs), parsed once and
     published as window.__tdsPrefs for the other pre-paint scripts of a site
     (reader zoom, sidebar state) \u2014 so none of them re-implements the parse. */
  var prefs = {};
  try {
    var m = document.cookie.match(/(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)/);
    if (m) prefs = JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { prefs = {}; }
  window.__tdsPrefs = prefs;
  function apply(root) {
    try {
      var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (saved === "light" || saved === "dark") {
        root.setAttribute("${THEME_ATTRIBUTE}", saved);
        return;
      }
    } catch (e) { /* storage disabled \u2014 fall through to the cookie / OS */ }
    if (prefs.theme === "light" || prefs.theme === "dark") {
      root.setAttribute("${THEME_ATTRIBUTE}", prefs.theme);
      return;
    }
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("${THEME_ATTRIBUTE}", dark ? "dark" : "light");
  }
  apply(document.documentElement);
  document.addEventListener("astro:before-swap", function (event) {
    apply(event.newDocument.documentElement);
  });
})();`;
var pageDirectionScript = `(function () {
  window.addEventListener("pagereveal", function (e) {
    try {
      if (!e.viewTransition || !window.navigation || !navigation.activation) return;
      var a = navigation.activation;
      var back = a.navigationType === "traverse" && a.from && a.entry && a.entry.index < a.from.index;
      /* A tab or the language switch said which way (tds-shared/app
         setNavDirection); one hop, at most 4 s old. */
      try {
        var hint = JSON.parse(sessionStorage.getItem("tds-nav-dir") || "null");
        sessionStorage.removeItem("tds-nav-dir");
        if (hint && Date.now() - hint.t < 4000 && a.navigationType !== "traverse") back = hint.d === "back";
      } catch (err) {}
      e.viewTransition.types.add(back ? "back" : "forward");
    } catch (err) { /* older engine \u2014 the fade applies */ }
  });
})();`;
function speculationRules(excludePrefixes = []) {
	const never = [
		"/tds/",
		"/install",
		"/api/",
		...excludePrefixes
	];
	return JSON.stringify({ prerender: [{
		where: { and: [
			{ href_matches: "/*" },
			...never.map((p) => ({ not: { href_matches: `${p.replace(/\/$/, "")}*` } })),
			{ not: { selector_matches: "[rel~=nofollow], [target=_blank], [download], [data-no-prerender]" } }
		] },
		eagerness: "moderate"
	}] });
}
var errorBounceScript = `(function () {
  if (window.__tdsBounce) return;
  var KF = ${JSON.stringify(BOUNCE_KEYFRAMES)};
  var OPT = ${JSON.stringify(BOUNCE_OPTIONS)};
  var ERR = '[role="alert"], .form-alert, .tds-toast--error, .tds-alert--danger, [data-error]';
  function still() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function bounce(el) {
    if (!el || !el.animate || still()) return;
    if (el.closest && el.closest("[inert], .tds-theme-preview")) return;
    var running = el.getAnimations ? el.getAnimations() : [];
    for (var i = 0; i < running.length; i++) if (running[i].id === "tds-bounce") running[i].cancel();
    try { el.animate(KF, OPT).id = "tds-bounce"; } catch (e) { /* no Web Animations */ }
  }
  window.__tdsBounce = bounce;

  var last = null, lastAt = 0;
  function remember(el) { if (el) { last = el; lastAt = Date.now(); } }
  function blame() {
    if (last && last.isConnected && Date.now() - lastAt < 4000) bounce(last);
    last = null;
  }
  document.addEventListener("submit", function (e) { remember(e.submitter); }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    remember(t && t.closest ? t.closest('button, [role="button"], input[type="submit"], input[type="button"]') : null);
  }, true);
  document.addEventListener("invalid", function (e) { bounce(e.target); blame(); }, true);

  var live = document.readyState !== "loading";
  if (!live) document.addEventListener("DOMContentLoaded", function () { live = true; });
  document.addEventListener("astro:before-swap", function () { live = false; });
  document.addEventListener("astro:after-swap", function () {
    requestAnimationFrame(function () { live = true; });
  });

  function errorIn(node) {
    if (node.nodeType !== 1) return null;
    if (node.matches(ERR)) return node;
    return node.firstElementChild ? node.querySelector(ERR) : null;
  }
  new MutationObserver(function (records) {
    if (!live) return;
    var hits = [];
    function add(el) {
      if (!el || el.getAttribute("data-bounce") === "off" || hits.indexOf(el) >= 0) return;
      if (!(el.textContent || "").trim() && !el.matches("[aria-invalid]")) return;
      hits.push(el);
    }
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") {
        if (r.target.getAttribute("aria-invalid") === "true" && r.oldValue !== "true") add(r.target);
        continue;
      }
      var found = false;
      for (var j = 0; j < r.addedNodes.length; j++) {
        var n = r.addedNodes[j];
        var err = errorIn(n);
        if (err) { add(err); found = true; }
        if (n.nodeType === 1 && n.matches('[aria-invalid="true"]')) { add(n); found = true; }
      }
      if (!found) {
        var host = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        var owner = host && host.closest ? host.closest(ERR) : null;
        if (owner && (r.type === "characterData" || r.addedNodes.length)) add(owner);
      }
    }
    if (!hits.length) return;
    for (var k = 0; k < hits.length; k++) {
      var nested = false;
      for (var m = 0; m < hits.length; m++) if (m !== k && hits[m].contains(hits[k])) nested = true;
      if (!nested) bounce(hits[k]);
    }
    blame();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-invalid"],
    attributeOldValue: true,
  });
})();`;
var offscreenAnimationScript = `(function () {
  if (window.__tdsOffscreen || !window.IntersectionObserver || !document.getAnimations) return;
  window.__tdsOffscreen = true;
  var ATTR = "data-tds-offscreen";
  var watched = new WeakSet();
  var ours = new WeakSet();
  function endless(a) {
    var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    return !!t && t.iterations === Infinity;
  }
  function isCss(a) { return typeof a.animationName === "string"; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target, off = !entries[i].isIntersecting;
      if (off) el.setAttribute(ATTR, ""); else el.removeAttribute(ATTR);
      var list = el.getAnimations ? el.getAnimations() : [];
      for (var j = 0; j < list.length; j++) {
        var a = list[j];
        if (isCss(a) || !endless(a)) continue;
        if (off && a.playState === "running") { a.pause(); ours.add(a); }
        else if (!off && ours.has(a)) { ours.delete(a); a.play(); }
      }
    }
  }, { rootMargin: "128px" });
  function watch(el) {
    if (!el || el.nodeType !== 1 || watched.has(el)) return;
    watched.add(el);
    io.observe(el);
  }
  function scan() {
    var all = document.getAnimations();
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      var el = a.effect && a.effect.target;
      if (!el || !endless(a)) continue;
      watch(el);
      if (!isCss(a) && a.playState === "running" && el.hasAttribute(ATTR)) { a.pause(); ours.add(a); }
    }
  }
  document.addEventListener("animationstart", function (e) {
    var el = e.target;
    if (!el || !el.getAnimations) return;
    var list = el.getAnimations();
    for (var i = 0; i < list.length; i++) if (endless(list[i])) { watch(el); return; }
  }, true);
  var timer = 0;
  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(scan, { timeout: 1000 }); else scan();
    }, ms);
  }
  new MutationObserver(function () { later(400); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "complete") later(0); else window.addEventListener("load", function () { later(0); setTimeout(scan, 3000); });
  document.addEventListener("astro:page-load", function () { later(200); });
})();`;
var hoverTipScript = `(function () {
  if (window.__tdsHoverTip || !window.matchMedia) return;
  window.__tdsHoverTip = true;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var DELAY = 700, WARM = 400, GAP = 8, OFFSET = 16;
  var SEL = "button, [role=button], [role=tab], summary, input[type=submit], input[type=button], input[type=reset], [data-tip], .btn, a[class*=btn], a[class*=button], a[class*=cta], a[class*=action], a[aria-label]";
  var tip = null, current = null, timer = 0, warmUntil = 0, px = 0, py = 0;
  function de() { return (document.documentElement.lang || "de").toLowerCase().indexOf("en") !== 0; }
  function norm(s) { return (s || "").toLowerCase().split(/[^a-z0-9\xE4\xF6\xFC\xDF]+/).join(" ").trim(); }
  function linkHint(a) {
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return "";
    if (href.indexOf("mailto:") === 0) return (de() ? "E-Mail an " : "Email ") + decodeURIComponent(href.slice(7).split("?")[0]);
    if (href.indexOf("tel:") === 0) return (de() ? "Anrufen: " : "Call ") + decodeURIComponent(href.slice(4));
    if (a.hasAttribute("download")) return de() ? "Datei herunterladen" : "Download the file";
    var url;
    try { url = new URL(href, location.href); } catch (e) { return ""; }
    var tab = a.getAttribute("target") === "_blank";
    if (url.host && url.host !== location.host) {
      return (de() ? "\xD6ffnet " : "Opens ") + url.host.replace(/^www[.]/, "") + (tab ? (de() ? " in einem neuen Tab" : " in a new tab") : "");
    }
    return tab ? (de() ? "\xD6ffnet in einem neuen Tab" : "Opens in a new tab") : "";
  }
  function textFor(el) {
    var own = el.getAttribute("data-tip");
    if (own !== null) return own.trim();
    var visible = norm(el.textContent);
    var title = el.getAttribute("title");
    if (title) {
      if (!el.getAttribute("aria-label") && !visible) el.setAttribute("aria-label", title);
      el.setAttribute("data-tip", norm(title) === visible ? "" : title);
      el.removeAttribute("title");
      return norm(title) === visible ? "" : title.trim();
    }
    var label = el.getAttribute("aria-label");
    if (label && norm(label) !== visible) return label.trim();
    if (el.tagName === "A") return linkHint(el);
    if (el.tagName === "SUMMARY" && el.parentElement && el.parentElement.tagName === "DETAILS") {
      if (el.parentElement.open) return de() ? "Zuklappen" : "Collapse";
      return de() ? "Aufklappen" : "Expand";
    }
    return "";
  }
  function ensure() {
    if (tip && tip.isConnected) return tip;
    tip = document.createElement("div");
    tip.className = "tds-hover-tip";
    tip.setAttribute("aria-hidden", "true");
    if (tip.showPopover) tip.setAttribute("popover", "manual");
    document.body.appendChild(tip);
    return tip;
  }
  function place() {
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var left = px + OFFSET + w + GAP > vw ? px - OFFSET - w : px + OFFSET;
    var top = py + OFFSET + h + GAP > vh ? py - OFFSET - h : py + OFFSET;
    tip.style.left = Math.round(Math.max(GAP, left)) + "px";
    tip.style.top = Math.round(Math.max(GAP, top)) + "px";
    tip.setAttribute("data-side", top < py ? "top" : "bottom");
  }
  function show(el, text) {
    ensure();
    tip.textContent = text;
    if (tip.showPopover) {
      try { if (tip.matches(":popover-open")) tip.hidePopover(); tip.showPopover(); } catch (e) {}
    }
    tip.setAttribute("data-open", "");
    place();
  }
  function hide() {
    clearTimeout(timer);
    if (tip && tip.hasAttribute("data-open")) {
      warmUntil = Date.now() + WARM;
      tip.removeAttribute("data-open");
      if (tip.hidePopover) { try { tip.hidePopover(); } catch (e) {} }
    }
    current = null;
  }
  function dismiss() {
    if (!current && !(tip && tip.hasAttribute("data-open"))) return;
    hide();
    warmUntil = 0;
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    px = e.clientX;
    py = e.clientY;
    if (tip && tip.hasAttribute("data-open")) place();
  }, { capture: true, passive: true });
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse" || !fine.matches) return;
    px = e.clientX;
    py = e.clientY;
    var t = e.target;
    var el = t && t.closest ? t.closest(SEL) : null;
    if (el && el === current) return;
    hide();
    if (!el || el.closest("[data-no-tip]") || el.hasAttribute("disabled")) return;
    var text = textFor(el);
    if (!text) return;
    current = el;
    timer = setTimeout(function () {
      if (current === el && el.isConnected) show(el, text);
    }, Date.now() < warmUntil ? 0 : DELAY);
  }, true);
  document.addEventListener("pointerout", function (e) {
    if (!current) return;
    var to = e.relatedTarget;
    if (!to || !current.contains(to)) hide();
  }, true);
  ["pointerdown", "keydown", "wheel", "scroll"].forEach(function (type) {
    window.addEventListener(type, dismiss, { capture: true, passive: true });
  });
  document.addEventListener("astro:before-swap", dismiss);
})();`;
var SPLASH_SESSION_KEY = "tds-splash";
var SPLASH_MIN_MS = 1400;
var SPLASH_MAX_MS = 2400;
var EASE_OUT = "cubic-bezier(.16,1,.3,1)";
var EASE_CURTAIN = "cubic-bezier(.7,0,.2,1)";
var TILES = [
	[173, 151],
	[251, 233],
	[331, 307]
];
var SPOTS = [
	"31% 23%",
	"72% 61%",
	"13% 83%"
];
var SPLASH_SEASONS = {
	christmas: {
		dots: [
			["#fff", 2.2],
			["rgba(255,255,255,.85)", 3.4],
			["rgba(255,255,255,.7)", 4.6]
		],
		dir: [.1, 1],
		ms: 6e3
	},
	newyear: {
		dots: [
			["#e9b455", 2.6],
			["#ff7a9c", 3.2],
			["#fff3c4", 2]
		],
		dir: [0, -1],
		ms: 4600,
		trail: "#c99a3c"
	},
	easter: {
		dots: [
			["#f9c6d3", 3.6],
			["#cfe8b0", 4.2],
			["#fde7a0", 3.4]
		],
		dir: [.35, 1],
		ms: 7600,
		trail: "#5f8f45"
	},
	halloween: {
		dots: [
			["#ff9a3c", 2.6],
			["#b07cd8", 3.2],
			["#ffc06b", 2]
		],
		dir: [-.1, -1],
		ms: 5200,
		trail: "#d9661f"
	}
};
var layers = (season) => season.dots.map(([colour, r], i) => `radial-gradient(circle at ${SPOTS[i]},${colour} 0 ${r}px,transparent ${r + .6}px)`).join(",");
var drift = (season) => TILES.map(([w, h]) => `${Math.round(season.dir[0] * w)}px ${Math.round(season.dir[1] * h)}px`).join(",");
var SEASON_CSS = [
	"#tds-splash>u::before{content:\"\";position:absolute;inset:0;pointer-events:none;display:none;",
	`background-size:${TILES.map(([w, h]) => `${w}px ${h}px`).join(",")}}`,
	"html[data-season] #tds-splash>u::before{display:block}",
	...Object.entries(SPLASH_SEASONS).flatMap(([name, season]) => [
		`html[data-season=${name}] #tds-splash>u::before{background-image:${layers(season)};`,
		`animation:tds-splash-${name} ${season.ms}ms linear infinite}`,
		`@keyframes tds-splash-${name}{from{background-position:0 0,0 0,0 0}to{background-position:${drift(season)}}}`,
		...season.trail ? [`html[data-season=${name}] #tds-splash>s{background:${season.trail}}`] : []
	])
];
var CSS$1 = [
	"#tds-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff}",
	"#tds-splash.is-out{pointer-events:none}",
	"#tds-splash>s,#tds-splash>u{position:absolute;inset:0;clip-path:inset(0 0 0 0);",
	`transition:clip-path 620ms ${EASE_CURTAIN}}`,
	"#tds-splash>s{background:#a4153f}",
	"#tds-splash>u{background:var(--color-surface-navy,#050f68)}",
	"#tds-splash.is-out>u{clip-path:inset(0 0 100% 0);transition-delay:80ms}",
	"#tds-splash.is-out>s{clip-path:inset(0 0 100% 0);transition-delay:150ms}",
	"#tds-splash>span{position:relative;display:grid;justify-items:center;gap:.6em;padding-inline:1.5rem;",
	"text-align:center;font-size:clamp(1.5rem,1rem + 1.5vw,2.5rem);",
	"transition:transform 300ms cubic-bezier(.4,0,1,1),opacity 300ms linear}",
	"#tds-splash.is-out>span{transform:translateY(-.5em);opacity:0}",
	"#tds-splash b{font:700 1em/1.15 var(--font-display,\"Lato\",\"Helvetica Neue\",Arial,sans-serif);letter-spacing:-.015em}",
	"#tds-splash b>span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}",
	`#tds-splash b>span>span{display:inline-block;animation:tds-splash-rise 700ms ${EASE_OUT} both}`,
	"#tds-splash b>span:nth-of-type(2)>span{animation-delay:90ms}",
	"#tds-splash b>span:nth-of-type(3)>span{animation-delay:180ms}",
	"@keyframes tds-splash-rise{from{transform:translateY(110%)}to{transform:none}}",
	"#tds-splash>span>i{display:flex;gap:.33em;height:.22em}",
	`#tds-splash>span>i>i{border-radius:999px;transform-origin:left;animation:tds-splash-draw 520ms ${EASE_OUT} both}`,
	"#tds-splash>span>i>i:nth-child(1){width:2.35em;background:#a4153f;animation-delay:480ms}",
	"#tds-splash>span>i>i:nth-child(2){width:1.1em;background:#ff7a9c;animation-delay:600ms}",
	"#tds-splash>span>i>i:nth-child(3){width:.68em;background:#e9b455;animation-delay:700ms}",
	"@keyframes tds-splash-draw{from{transform:scaleX(0)}to{transform:none}}",
	"html.tds-splash-lock{overflow:hidden}",
	...SEASON_CSS
].join("");
var splashScript = `(function () {
  try {
    var d = document, r = d.documentElement, w = window, KEY = ${JSON.stringify(SPLASH_SESSION_KEY)};
    var ss, ls = null;
    try { ss = w.sessionStorage; } catch (e) { return; }
    if (!ss) return;
    try { ls = w.localStorage; } catch (e) { ls = null; }

    var comfort = false;
    if (ls) {
      try {
        var c = JSON.parse(ls.getItem(${JSON.stringify(CONSENT_KEY)}) || "null");
        comfort = !!(c && c.v === 2 && c.choices && c.choices.functional === true);
      } catch (e) { comfort = false; }
      if (!comfort) ls.removeItem(KEY);
    }

    var now = Date.now(), seen = !!ss.getItem(KEY);
    if (comfort) {
      var at = Number(ls.getItem(KEY));
      if (at > 0 && now - at < 30 * 864e5) seen = true;
      else ls.setItem(KEY, String(now));
    }
    ss.setItem(KEY, "1");
    // A decision made on this page counts at once: granted, the splash this
    // tab has shown is remembered; withdrawn, the remembered time goes.
    if (ls) w.addEventListener(${JSON.stringify(CONSENT_EVENT)}, function (e) {
      try {
        var granted = !!(e.detail && e.detail.choices && e.detail.choices.functional === true);
        if (granted) { if (!ls.getItem(KEY)) ls.setItem(KEY, String(Date.now())); }
        else ls.removeItem(KEY);
      } catch (err) { /* storage refused: nothing to remember */ }
    });
    if (seen) return;
    if (r.hasAttribute("data-no-splash") || r.hasAttribute("data-a11y-motion")) return;
    if (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var style = d.createElement("style");
    style.textContent = ${JSON.stringify(CSS$1)};
    var layer = d.createElement("div");
    layer.id = "tds-splash";
    layer.setAttribute("aria-hidden", "true");
    layer.appendChild(d.createElement("s"));
    layer.appendChild(d.createElement("u"));
    var mark = d.createElement("span");
    var name = d.createElement("b");
    ["Tracht", "Digital", "Solutions"].forEach(function (word, i) {
      if (i) name.appendChild(d.createTextNode(" "));
      var mask = d.createElement("span"), inner = d.createElement("span");
      inner.textContent = word;
      mask.appendChild(inner);
      name.appendChild(mask);
    });
    var bar = d.createElement("i");
    for (var k = 0; k < 3; k++) bar.appendChild(d.createElement("i"));
    mark.appendChild(name);
    mark.appendChild(bar);
    layer.appendChild(mark);
    (d.head || r).appendChild(style);
    r.appendChild(layer);
    r.classList.add("tds-splash-lock");

    var done = false;
    function leave() {
      if (done) return;
      done = true;
      setTimeout(function () {
        layer.classList.add("is-out");
        r.classList.remove("tds-splash-lock");
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        }, 800);
      }, Math.max(0, ${SPLASH_MIN_MS} - (Date.now() - now)));
    }
    setTimeout(leave, ${SPLASH_MAX_MS});
    function ready() {
      var h = w.innerHeight, waits = [];
      d.querySelectorAll("img").forEach(function (img) {
        var b = img.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h && b.width > 0 && !img.complete) {
          waits.push(new Promise(function (f) {
            img.addEventListener("load", f, { once: true });
            img.addEventListener("error", f, { once: true });
          }));
        }
      });
      if (d.fonts && d.fonts.ready) waits.push(d.fonts.ready);
      Promise.all(waits).then(leave, leave);
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", ready, { once: true });
    else ready();
  } catch (e) { /* a splash must never break a page */ }
})();`;
// src/lib/alternates.ts
/**
* `hreflang` for the LISTING pages — tag, category, author and archive.
*
* ### Why they had none
*
* Every listing route passes `altUrl={null}` to the layout, so only articles,
* the two home pages, `/aktuelles` and `/rss` ever carried alternates. The
* reason was sound: the two trees do not mirror by prefix. `/kategorie/…`
* becomes `/en/category/…`, `/autor/…` becomes `/en/author/…`, and — the part
* that actually bites — the *content* differs. German posts are tagged
* `webshop`, their English twins `online-shop`. A prefix-swapped alternate on
* a tag page would have pointed at a 404 on most tags, and one dangling
* alternate invalidates the whole set on both sides.
*
* ### What this does instead
*
* It asks. Each helper looks the counterpart page up in the other language's
* corpus and returns its path only when that page really exists. The corpus is
* fetched once per render generation and cached, so the check costs nothing
* beyond a list scan.
*
* The result is deliberately CONSERVATIVE. A German category whose English
* twin is filed under a different name gets no alternate — there genuinely is
* no page at the mirrored URL, and inventing a link to the nearest equivalent
* would be a claim this module cannot verify. Tags, authors and archive pages,
* whose keys really are identical across trees, gain the alternates they
* should always have had.
*/
/** The other tree. */
function otherLang(lang) {
	return lang === "de" ? "en" : "de";
}
var PREFIX = {
	de: "",
	en: "/en"
};
var SEGMENTS = {
	de: {
		category: "kategorie",
		author: "autor"
	},
	en: {
		category: "category",
		author: "author"
	}
};
/** `/en/tag/x` for `/tag/x`, when the other tree really has that tag. */
async function tagAlternate(lang, tag) {
	const other = otherLang(lang);
	const tagPath = (value) => `${PREFIX[other]}/tag/${encodeURIComponent(value.trim().toLowerCase())}`;
	const group = await byTag(other, tag);
	if (group && isIndexedTag(group.posts.length)) return tagPath(tag);
	if (group) return null;
	return derivedTagTwin(lang, tag).then((twin) => twin ? tagPath(twin) : null);
}
var tagsOf = (post) => (post.tags ?? "").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
/**
* The tag the SAME ARTICLES carry in the other tree (2026-11-11), the way
* `categoryAlternate` derives a category: German posts tagged `digitalisierung`
* are tagged `digitalization` in English, so a slug match never finds them.
*
* Strict, because a wrong pair invalidates both hreflang sets: every
* translated article of this tag must carry the candidate, the candidate's
* page must be indexed, and the candidate's articles that have a twin here
* must be exactly this tag's translated articles. More than one such tag →
* no alternate.
*/
async function derivedTagTwin(lang, tag) {
	const other = otherLang(lang);
	const here = await byTag(lang, tag);
	if (!here || here.posts.length === 0) return null;
	const otherCorpus = await corpus(other);
	const twins = new Map(otherCorpus.map((post) => [post.slug, post]));
	const translated = here.posts.map((post) => twins.get(post.slug)).filter((post) => post !== void 0);
	if (translated.length === 0) return null;
	let candidates = new Set(tagsOf(translated[0]));
	for (const twin of translated.slice(1)) {
		const has = new Set(tagsOf(twin));
		candidates = new Set([...candidates].filter((t) => has.has(t)));
	}
	const hereSlugs = new Set(here.posts.map((post) => post.slug));
	const thisCorpus = new Set((await corpus(lang)).map((post) => post.slug));
	const matches = [];
	for (const candidate of candidates) {
		const group = await byTag(other, candidate);
		if (!group || !isIndexedTag(group.posts.length)) continue;
		const back = group.posts.filter((post) => thisCorpus.has(post.slug));
		if (back.length === translated.length && back.every((post) => hereSlugs.has(post.slug))) matches.push(candidate);
	}
	return matches.length === 1 ? matches[0] : null;
}
/**
* `/en/category/<y>` for `/kategorie/<x>`, where `<y>` is the category the
* SAME ARTICLES are filed under in the other tree.
*
* The slug match is tried first and still covers a category whose name happens
* not to be translated. When it misses — which is the normal case, because
* "Digitalisierung" is filed as "Digitalization" — the counterpart is derived
* from the articles themselves: an article and its translation share a slug,
* so the category its translations sit in IS this category in the other
* language.
*
* That is not "the nearest equivalent", which the module comment above rightly
* refuses. It is the pairing the corpus already states. The derivation is
* still conservative in two ways: at least one article must have a
* translation, and ALL translated articles must agree on one category. A
* category whose articles scatter across several in the other tree is not one
* page in two languages, and gets no alternate.
*/
async function categoryAlternate(lang, slug) {
	const other = otherLang(lang);
	const path = (value) => `${PREFIX[other]}/${SEGMENTS[other].category}/${categorySlug(value)}`;
	const direct = await byCategory(other, slug);
	if (direct && direct.posts.length > 0) return `${PREFIX[other]}/${SEGMENTS[other].category}/${slug.trim().toLowerCase()}`;
	const here = await byCategory(lang, slug);
	if (!here || here.posts.length === 0) return null;
	const twins = new Map((await corpus(other)).map((post) => [post.slug, post]));
	const categories = /* @__PURE__ */ new Set();
	for (const post of here.posts) {
		const twin = twins.get(post.slug);
		if (twin) categories.add(twin.category);
	}
	if (categories.size !== 1) return null;
	return path([...categories][0]);
}
/** `/en/author/x` for `/autor/x`, when that author has posts in the other tree. */
async function authorAlternate(lang, slug) {
	const other = otherLang(lang);
	const group = await byAuthor(other, slug);
	if (!group || group.posts.length === 0) return null;
	return `${PREFIX[other]}/${SEGMENTS[other].author}/${slug.trim()}`;
}
/**
* `/en/page/N` for `/page/N`, when the other tree is long enough to have that
* page. Both trees hold the same articles today, but a page count is derived
* from a live list and must not be assumed.
*/
async function archiveAlternate(lang, page) {
	if (!Number.isInteger(page) || page < 2) return null;
	const other = otherLang(lang);
	return await archivePage(other, String(page)) ? `${PREFIX[other]}/page/${page}` : null;
}
/**
* Where the language switch on a page leads: its hreflang twin, else the
* `switchPath` the page names, else the other language's home. An untranslated
* article has no hreflang twin, but its original is still the right target.
*/
function languageSwitchPath(lang, altUrl, switchPath) {
	if (altUrl) return new URL(altUrl).pathname;
	return switchPath ?? (lang === "de" ? "/en/" : "/");
}
// src/layouts/Layout.astro
createAstro("https://blog.tracht-digital.de");
var $$Layout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description: descriptionProp, lang = "de", canonical, altUrl: altUrlProp, switchPath, ogImage, article, jsonLd, noindex = false, sidebar = false, bare = false, focusable = false, adsMode, reader = null, hasToc = false } = Astro.props;
	const description = descriptionProp ?? siteConfig.description[lang];
	const resolvedOgImage = ogImage ?? (article?.slug ? `/og/${lang}/${article.slug}.png` : "/og-default.png");
	const site = Astro.site?.origin ?? "https://blog.tracht-digital.de";
	const pathname = Astro.url.pathname.replace(/(.)\/+$/, "$1").replace(/^\/en$/, "/en/");
	const url = canonical ?? new URL(pathname, site).toString();
	const ogImageAbs = resolvedOgImage.startsWith("http") ? resolvedOgImage : new URL(resolvedOgImage, site).toString();
	const autoAltPath = lang === "de" ? pathname.replace(/^\//, "/en/") : pathname.replace(/^\/en(\/|$)/, "/");
	const artworkHints = imageHints(ogImageAbs, lang);
	const hidden = noindex || await isExcluded(pathname);
	const altUrl = altUrlProp === null || hidden ? null : altUrlProp ?? new URL(autoAltPath, site).toString();
	const altLang = lang === "de" ? "en" : "de";
	const appAltHref = languageSwitchPath(lang, altUrl, switchPath);
	const langHrefs = lang === "de" ? {
		de: pathname,
		en: appAltHref
	} : {
		de: appAltHref,
		en: pathname
	};
	const isHome = pathname === "/" || pathname === "/en/" || pathname === "/en";
	const rssHref = lang === "en" ? "/en/rss.xml" : "/rss.xml";
	const ads = bare ? null : await adsConfig();
	const adsActive = !!ads && ads.enabled && (adsMode ?? ads.defaultMode) !== "off";
	const consentCategories = !!ads && ads.enabled ? [
		"functional",
		"analytics",
		"marketing"
	] : ["functional", "analytics"];
	const showConsent = !bare && (consentCategories.length > 0 || await cookieBannerEnabled());
	return renderTemplate`<!-- data-surface selects the geometry layer from tds-shared's design
     library (surfaces/blog.css): the flat "kantig" kit, every radius 0,
     no elevation, the 800 display voice, --tds-flat-tint/-hover. Do not
     author radii locally; that is what made this repo fork .chip,
     .display, .display-tight and .eyebrow in the first place. --><html${addAttribute(lang, "lang")} data-surface="blog" class="tds-app"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="preload"${addAttribute(plus_jakarta_sans_latin_wght_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload"${addAttribute(lato_latin_900_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload" href="/brand/td-logomark.webp" as="image" type="image/webp" fetchpriority="high"><!-- The cross-page transition switch, as early as it can be: Chrome decides the
         incoming page's opt-in at its first render, and the stylesheet linked at the
         end of this head often arrives later (tds-shared pageTransitionOptIn). --><style>${unescapeHTML(pageTransitionOptIn)}</style><script>${unescapeHTML(pageDirectionScript)}<\/script><meta name="description"${addAttribute(description, "content")}><meta name="theme-color" content="#fafaf7" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#070a14" media="(prefers-color-scheme: dark)"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/app-icons/apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Ratgeber"><meta name="robots"${addAttribute(hidden ? "noindex,nofollow,max-image-preview:large" : "index,follow,max-image-preview:large", "content")}><link rel="icon" type="image/png" href="/favicon-tds-2026.png" sizes="64x64"><script>${unescapeHTML(themeBootstrapScript)}<\/script>${!bare && renderTemplate`<script>${unescapeHTML(seasonBootScript())}<\/script>`}${!bare && renderTemplate`<script>${unescapeHTML(splashScript)}<\/script>`}<script>${unescapeHTML(errorBounceScript)}<\/script><script>${unescapeHTML(offscreenAnimationScript)}<\/script><script>${unescapeHTML(hoverTipScript)}<\/script>${focusable && renderTemplate`<script>
        /* No-flash restore of the reading settings. Gated behind \`focusable\` so
           the classes are only ever set on article pages.
           Text size comes from the cross-site preference record the theme
           bootstrap above published (window.__tdsPrefs, cookie on
           .tracht-digital.de); the old per-origin key is the fallback for a
           reader who set it before the move. Focus mode stays per device. */
        (function () {
          try {
            if (localStorage.getItem("tds-blog-focus") === "1") {
              document.documentElement.classList.add("focus-mode");
            }
            var prefs = window.__tdsPrefs || {};
            var z = parseFloat(prefs.reader_zoom || localStorage.getItem("tds-blog-zoom") || "");
            if (z >= 0.85 && z <= 1.5 && z !== 1) {
              document.documentElement.style.setProperty("--reader-zoom", String(z));
            }
          } catch (e) { /* storage disabled — start unfocused */ }
        })();
      <\/script>`}${isHome && altUrl && renderTemplate`<script>(function(){${defineScriptVars({
		pageLang: lang,
		homeAlt: altUrl
	})}
        /* A returning visitor who chose the other language lands there — only
           when arriving from outside our sites (tds-shared/prefs
           redirectToSavedLocale, inlined so it acts before anything paints).
           Crawlers carry no cookie; hreflang stays authoritative. */
        (function () {
          try {
            var saved = (window.__tdsPrefs || {}).locale;
            if (!saved || saved === pageLang) return;
            var ref = document.referrer ? new URL(document.referrer).hostname : "";
            if (/(^|\\.)tracht-digital\\.de$/i.test(ref)) return;
            location.replace(homeAlt);
          } catch (e) {}
        })();
      })();<\/script>`}<link rel="canonical"${addAttribute(url, "href")}>${altUrl !== null && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<link rel="alternate"${addAttribute(lang, "hreflang")}${addAttribute(url, "href")}><link rel="alternate"${addAttribute(altLang, "hreflang")}${addAttribute(altUrl, "href")}><link rel="alternate" hreflang="x-default"${addAttribute(lang === "de" ? url : altUrl, "href")}>` })}`}<link rel="alternate" type="application/rss+xml" title="Ratgeber von Tracht Digital Solutions"${addAttribute(rssHref, "href")}><!-- Resource hints, open early connections to the API origin
         (content-api at build time, in case any runtime asset
         resolves to it) and the sibling marketing site. --><link rel="preconnect" href="https://api.tracht-digital.de" crossorigin><link rel="dns-prefetch" href="https://api.tracht-digital.de"><link rel="preconnect" href="https://tracht-digital.de" crossorigin><link rel="dns-prefetch" href="https://tracht-digital.de">${adsActive && renderTemplate`<link rel="preconnect" href="https://pagead2.googlesyndication.com" crossorigin>`}<meta name="generator"${addAttribute(Astro.generator, "content")}><title>${title}</title><meta property="og:type"${addAttribute(article ? "article" : "website", "content")}><meta property="og:url"${addAttribute(url, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(ogImageAbs, "content")}><meta property="og:image:width"${addAttribute(String(artworkHints?.width ?? 1200), "content")}><meta property="og:image:height"${addAttribute(String(artworkHints?.height ?? 630), "content")}><meta property="og:image:alt"${addAttribute(artworkHints?.alt ?? title, "content")}><meta property="og:locale"${addAttribute(lang === "de" ? "de_DE" : "en_GB", "content")}><meta property="og:site_name" content="Ratgeber von Tracht Digital Solutions">${article?.publishedTime && renderTemplate`<meta property="article:published_time"${addAttribute(article.publishedTime, "content")}>`}${article?.modifiedTime && renderTemplate`<meta property="article:modified_time"${addAttribute(article.modifiedTime, "content")}>`}${article?.author && renderTemplate`<meta property="article:author"${addAttribute(article.author, "content")}>`}${article?.section && renderTemplate`<meta property="article:section"${addAttribute(article.section, "content")}>`}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageAbs, "content")}><meta name="twitter:image:alt"${addAttribute(artworkHints?.alt ?? title, "content")}>${jsonLd && renderTemplate`${renderComponent($$result, "JsonLd", $$JsonLd, { "data": jsonLd })}`}<script type="speculationrules">${unescapeHTML(speculationRules(["/og/", "/rss"]))}<\/script>${renderHead($$result)}</head><body${addAttribute(bare ? "" : void 0, "data-bare")}>${!bare && renderTemplate`<a href="#main" class="absolute -top-full left-0 z-50 px-6 py-3 bg-[var(--color-surface-navy)] text-white text-sm font-semibold focus:top-0 motion-safe:transition-[top]">${lang === "de" ? "Zum Inhalt springen" : "Skip to content"}</a>`}${bare ? renderTemplate`${renderSlot($$result, $$slots["default"])}` : sidebar ? renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ArticleSidebar", $$ArticleSidebar, {
		"lang": lang,
		"langHrefs": langHrefs
	})}<div class="with-sidebar nav-collapsed" id="page-shift"><script>
              (function () {
                try {
                  var saved = (window.__tdsPrefs || {}).reader_sidenav || localStorage.getItem("tds-blog-sidenav");
                  if (saved === "open") {
                    document.getElementById("article-sidebar").classList.remove("collapsed");
                    document.getElementById("page-shift").classList.remove("nav-collapsed");
                    var btn = document.getElementById("sidebar-toggle");
                    if (btn) btn.setAttribute("aria-expanded", "true");
                  }
                } catch (e) {
                  /* storage disabled — stay collapsed */
                }
              })();
            <\/script>${renderComponent($$result, "JournalHeader", $$JournalHeader, {
		"lang": lang,
		"langHrefs": langHrefs
	})}${renderSlot($$result, $$slots["default"])}${renderComponent($$result, "JournalFooter", $$JournalFooter, { "lang": lang })}</div>` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "JournalHeader", $$JournalHeader, {
		"lang": lang,
		"langHrefs": langHrefs
	})}${renderSlot($$result, $$slots["default"])}${renderComponent($$result, "JournalFooter", $$JournalFooter, { "lang": lang })}` })}`}${!bare && renderTemplate`${renderComponent($$result, "AppChrome", $$AppChrome, {
		"lang": lang,
		"langHrefs": langHrefs,
		"reader": reader,
		"hasToc": hasToc
	})}`}${showConsent && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(consentBannerHostMarkup({
		lang,
		categories: consentCategories,
		privacyUrl: LEGAL_LINKS.privacy,
		imprintUrl: LEGAL_LINKS.imprint
	}))}` })}`}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}${!bare && renderTemplate`${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts")}`}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=2&lang.ts")}${!bare && renderTemplate`${renderComponent($$result, "LiveChatCta", LiveChatCta, {
		"client:when": `chat:blog:${lang}`,
		"frontend": "blog",
		"lang": lang,
		"client:component-hydration": "when",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/live-chat",
		"client:component-export": "LiveChatCta"
	})}`}${adsActive && ads && renderTemplate`<script>(function(){${defineScriptVars({ adsClient: ads.publisherId })}
        (function () {
          function load() {
            if (window.__tdsAdsLoaded) return;
            window.__tdsAdsLoaded = true;
            var s = document.createElement("script");
            s.async = true;
            s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + adsClient;
            s.crossOrigin = "anonymous";
            document.head.appendChild(s);
          }
          try {
            if (localStorage.getItem("tds-ad-consent") === "granted") { load(); return; }
          } catch (e) {}
          window.addEventListener("tds-ad-consent", function (e) {
            if (e && e.detail === "granted") load();
          });
        })();
      })();<\/script>`}</body></html>`;
}, "/src/layouts/Layout.astro", void 0);
export { renderScript as C, imageObject as S, transitionUpdate as _, tagAlternate as a, translations as b, NEWSLETTER_PATH as c, PostCover as d, ProductCard as f, themeToggleMarkup as g, formatPrice as h, categoryAlternate as i, newsletterRequest as l, clampToWord as m, archiveAlternate as n, bookClass as o, Spinner as p, authorAlternate as r, bookLabel as s, $$Layout as t, parseMailLink as u, runtimeSetting as v, createComponent as w, imageHints as x, seasonSceneMarkup as y };
