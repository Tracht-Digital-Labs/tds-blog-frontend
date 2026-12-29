import { C as renderComponent, M as maybeRenderHead, j as renderTemplate } from "./sequence_B2Fiescb.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { c as NEWSLETTER_PATH, l as newsletterRequest, p as Spinner, t as $$Layout, u as parseMailLink, w as createComponent } from "./Layout_DtLZKhEm.mjs";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as pageTitle } from "./seo_DvL0-_5L.mjs";
// src/components/islands/NewsletterAction.tsx
var COPY = {
	de: {
		confirm: {
			ask: "Möchten Sie den Newsletter bekommen? Bitte bestätigen Sie Ihre Anmeldung.",
			button: "Anmeldung bestätigen",
			done: "Ihre Anmeldung ist bestätigt. Sie bekommen ab jetzt den Newsletter.",
			invalid: "Dieser Link ist ungültig oder abgelaufen. Bitte melden Sie sich unten noch einmal an."
		},
		unsubscribe: {
			ask: "Möchten Sie den Newsletter abbestellen? Ihre E-Mail-Adresse wird dabei gelöscht.",
			button: "Newsletter abbestellen",
			done: "Sie sind abgemeldet. Ihre E-Mail-Adresse ist aus der Liste gelöscht.",
			invalid: "Dieser Link ist ungültig. Bitte schreiben Sie an kontakt@tracht-digital.de, dann tragen wir Sie aus."
		},
		error: "Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie an kontakt@tracht-digital.de.",
		noLink: "Zum Abbestellen öffnen Sie bitte den Link am Ende einer Newsletter-E-Mail. Ohne E-Mail schreiben Sie an kontakt@tracht-digital.de, dann tragen wir Sie aus. Anmelden können Sie sich unten auf dieser Seite."
	},
	en: {
		confirm: {
			ask: "Do you want to get the newsletter? Please confirm your signup.",
			button: "Confirm signup",
			done: "Your signup is confirmed. You will get the newsletter from now on.",
			invalid: "This link is invalid or has expired. Please sign up again below."
		},
		unsubscribe: {
			ask: "Do you want to unsubscribe from the newsletter? Your email address will be deleted.",
			button: "Unsubscribe",
			done: "You are unsubscribed. Your email address is deleted from the list.",
			invalid: "This link is invalid. Please write to kontakt@tracht-digital.de and we will remove you."
		},
		error: "That didn't work. Please try again later or write to kontakt@tracht-digital.de.",
		noLink: "To unsubscribe, please open the link at the end of a newsletter email. Without an email, write to kontakt@tracht-digital.de and we will remove you. You can sign up at the bottom of this page."
	}
};
/**
* Carries out what a mail link asks for, after a click. Never on load: mail
* scanners open every link in a mail, and some run the page's scripts.
*/
function NewsletterAction({ lang }) {
	const t = COPY[lang];
	const [link, setLink] = useState(void 0);
	const [state, setState] = useState("idle");
	useEffect(() => {
		const read = () => {
			setLink(parseMailLink(window.location.hash));
			setState("idle");
		};
		read();
		window.addEventListener("hashchange", read);
		return () => window.removeEventListener("hashchange", read);
	}, []);
	if (link === void 0) return null;
	if (link === null) return /* @__PURE__ */ jsx("p", {
		className: "newsletter-action",
		children: t.noLink
	});
	const copy = t[link.action];
	const run = async () => {
		setState("busy");
		const res = await newsletterRequest(link.action, { token: link.token });
		if (res?.ok) setState("done");
		else setState(res?.status === 404 || res?.status === 422 ? "invalid" : "error");
	};
	if (state === "done") return /* @__PURE__ */ jsx("p", {
		role: "status",
		className: "newsletter-action",
		children: copy.done
	});
	if (state === "invalid") return /* @__PURE__ */ jsx("p", {
		role: "alert",
		className: "newsletter-action",
		children: copy.invalid
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "newsletter-action",
		children: [
			/* @__PURE__ */ jsx("p", { children: copy.ask }),
			/* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "btn-flat newsletter-action__button",
				disabled: state === "busy",
				"aria-busy": state === "busy",
				onClick: () => void run(),
				children: [
					state === "busy" ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : null,
					" ",
					copy.button
				]
			}),
			state === "error" ? /* @__PURE__ */ jsx("p", {
				role: "alert",
				children: t.error
			}) : null
		]
	});
}
// src/components/NewsletterPage.astro
createAstro("https://blog.tracht-digital.de");
var $$NewsletterPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NewsletterPage;
	const { lang } = Astro.props;
	const heading = lang === "de" ? "Newsletter verwalten" : "Manage the newsletter";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": pageTitle(heading),
		"lang": lang,
		"noindex": true,
		"switchPath": NEWSLETTER_PATH[lang === "de" ? "en" : "de"]
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main"><section class="jnl-tone-navy"><div class="tds-shell py-14 md:py-20"><p class="eyebrow" style="color: var(--color-accent-pink);">Ratgeber</p><h1 class="display page-title mt-3">${heading}</h1></div></section><section class="jnl-band jnl-tone-sand"><div class="tds-shell">${renderComponent($$result, "NewsletterAction", NewsletterAction, {
		"lang": lang,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "~/components/islands/NewsletterAction.tsx",
		"client:component-export": "default"
	})}</div></section></main>` })}`;
}, "/src/components/NewsletterPage.astro", void 0);
export { $$NewsletterPage as t };
