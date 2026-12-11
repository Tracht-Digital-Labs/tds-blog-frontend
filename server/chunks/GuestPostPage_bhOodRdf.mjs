import { C as renderComponent, I as addAttribute, M as maybeRenderHead, j as renderTemplate } from "./sequence_zkKepSVS.mjs";
import { t as createAstro } from "./compiler_Deu_a2P6.mjs";
import { useRef, useState } from "react";
import { d as runtimeSetting, h as createComponent, o as Spinner } from "./Layout_CDjt6Gc4.mjs";
import { c as buildApplication, i as EMPTY_FIELDS, o as RULES, s as STEPS } from "./sitemapExclusions_DRznl-St.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { d as LEGAL_LINKS } from "./nav_fWBXpWwX.mjs";
// src/components/islands/GuestPostForm.tsx
/**
* The guest-post application form. Sends to the contact inbox, see
* `lib/guestPost.ts`. The endpoint resolves the same way as the newsletter
* signup's: `tds-runtime.json` first, the build-time fallback second.
*/
var CONTACT_API_URL = "https://api.tracht-digital.de/contact";
var COPY = {
	de: {
		name: "Name",
		email: "E-Mail",
		website: "Website (optional)",
		topic: "Themenvorschlag",
		topicHint: "Ein Arbeitstitel genügt.",
		summary: "Worum geht es?",
		summaryHint: "Zwei, drei Sätze: Für wen ist der Beitrag, und was nehmen Leser mit?",
		sample: "Link zu einer Arbeitsprobe (optional)",
		consentBefore: "Meine Angaben dürfen zur Bearbeitung der Anfrage gespeichert werden. Details in der ",
		consentLink: "Datenschutzerklärung",
		submit: "Bewerbung senden",
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			topic: "Bitte nennen Sie ein Thema.",
			summary: "Bitte beschreiben Sie den Inhalt in mindestens 40 Zeichen.",
			consent: "Bitte stimmen Sie der Speicherung zu."
		},
		failed: "Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie an kontakt@tracht-digital.de.",
		done: "Vielen Dank für Ihren Vorschlag. Sie bekommen eine Antwort per E-Mail."
	},
	en: {
		name: "Name",
		email: "Email",
		website: "Website (optional)",
		topic: "Proposed topic",
		topicHint: "A working title is enough.",
		summary: "What is it about?",
		summaryHint: "Two or three sentences: who is the article for, and what do readers take away?",
		sample: "Link to a writing sample (optional)",
		consentBefore: "I agree that my details are stored to handle this request. Details in the ",
		consentLink: "privacy policy",
		submit: "Send application",
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			topic: "Please name a topic.",
			summary: "Please describe the content in at least 40 characters.",
			consent: "Please agree to the storage of your details."
		},
		failed: "That didn't work. Please try again later or write to kontakt@tracht-digital.de.",
		done: "Thank you for your proposal. You will get an answer by email."
	}
};
function GuestPostForm({ lang, privacyUrl }) {
	const t = COPY[lang];
	const [fields, setFields] = useState(EMPTY_FIELDS);
	const [invalid, setInvalid] = useState([]);
	const [state, setState] = useState("idle");
	const formRef = useRef(null);
	const set = (key, value) => setFields((prev) => ({
		...prev,
		[key]: value
	}));
	const submit = async (e) => {
		e.preventDefault();
		if (state === "submitting") return;
		const result = buildApplication(fields, lang);
		if (!result.ok) {
			const keys = result.invalid.filter((k) => k in t.errors);
			setInvalid(keys);
			if (keys[0]) formRef.current?.querySelector(`#guest-${keys[0]}`)?.focus();
			return;
		}
		setInvalid([]);
		setState("submitting");
		try {
			const endpoint = await runtimeSetting("contactUrl", CONTACT_API_URL);
			const res = await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(result.payload)
			});
			setState(res.ok ? "done" : "error");
		} catch {
			setState("error");
		}
	};
	if (state === "done") return /* @__PURE__ */ jsx("p", {
		role: "status",
		className: "guest-form__done",
		children: t.done
	});
	/**
	* One labelled field. Hint and error sit OUTSIDE the label and are joined
	* through aria-describedby, so a screen reader reads the label as the name
	* and hint and error once each, not all three as the name.
	*/
	const row = (key, label, control, hint) => {
		const id = `guest-${key}`;
		const failing = invalid.includes(key) ? key : null;
		const describedBy = [hint && `${id}-hint`, failing && `${id}-error`].filter(Boolean).join(" ") || void 0;
		return /* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [
				/* @__PURE__ */ jsx("label", {
					htmlFor: id,
					children: label
				}),
				control({
					id,
					name: key,
					"aria-invalid": failing ? true : void 0,
					"aria-describedby": describedBy
				}),
				hint ? /* @__PURE__ */ jsx("span", {
					id: `${id}-hint`,
					className: "guest-form__hint",
					children: hint
				}) : null,
				failing ? /* @__PURE__ */ jsx("span", {
					id: `${id}-error`,
					className: "guest-form__error",
					children: t.errors[failing]
				}) : null
			]
		});
	};
	const consentFailing = invalid.includes("consent");
	return /* @__PURE__ */ jsxs("form", {
		ref: formRef,
		onSubmit: submit,
		noValidate: true,
		className: "guest-form",
		"data-track-form": "guest-post",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "guest-form__pair",
				children: [row("name", t.name, (p) => /* @__PURE__ */ jsx("input", {
					...p,
					className: "field-boxed",
					autoComplete: "name",
					required: true,
					value: fields.name,
					onChange: (e) => set("name", e.target.value)
				})), row("email", t.email, (p) => /* @__PURE__ */ jsx("input", {
					...p,
					className: "field-boxed",
					type: "email",
					autoComplete: "email",
					required: true,
					value: fields.email,
					onChange: (e) => set("email", e.target.value)
				}))]
			}),
			row("website", t.website, (p) => /* @__PURE__ */ jsx("input", {
				...p,
				name: "site",
				className: "field-boxed",
				type: "url",
				autoComplete: "url",
				inputMode: "url",
				value: fields.website,
				onChange: (e) => set("website", e.target.value)
			})),
			row("topic", t.topic, (p) => /* @__PURE__ */ jsx("input", {
				...p,
				className: "field-boxed",
				required: true,
				maxLength: 150,
				value: fields.topic,
				onChange: (e) => set("topic", e.target.value)
			}), t.topicHint),
			row("summary", t.summary, (p) => /* @__PURE__ */ jsx("textarea", {
				...p,
				className: "field-boxed",
				required: true,
				rows: 5,
				value: fields.summary,
				onChange: (e) => set("summary", e.target.value)
			}), t.summaryHint),
			row("sample", t.sample, (p) => /* @__PURE__ */ jsx("input", {
				...p,
				className: "field-boxed",
				type: "url",
				inputMode: "url",
				value: fields.sample,
				onChange: (e) => set("sample", e.target.value)
			})),
			/* @__PURE__ */ jsx("input", {
				className: "guest-form__trap",
				name: "website",
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				value: fields.trap,
				onChange: (e) => set("trap", e.target.value)
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "guest-form__consent",
				children: [
					/* @__PURE__ */ jsx("input", {
						id: "guest-consent",
						name: "consent",
						type: "checkbox",
						checked: fields.consent,
						onChange: (e) => set("consent", e.target.checked),
						"aria-invalid": consentFailing || void 0,
						"aria-describedby": consentFailing ? "guest-consent-error" : void 0
					}),
					/* @__PURE__ */ jsxs("label", {
						htmlFor: "guest-consent",
						children: [
							t.consentBefore,
							/* @__PURE__ */ jsx("a", {
								href: privacyUrl,
								children: t.consentLink
							}),
							"."
						]
					}),
					consentFailing ? /* @__PURE__ */ jsx("span", {
						id: "guest-consent-error",
						className: "guest-form__error",
						children: t.errors.consent
					}) : null
				]
			}),
			/* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("button", {
				type: "submit",
				className: "btn-flat guest-form__submit",
				disabled: state === "submitting",
				"aria-busy": state === "submitting",
				children: state === "submitting" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
					/* @__PURE__ */ jsx(Spinner, { size: "sm" }),
					" ",
					t.submit
				] }) : t.submit
			}) }),
			state === "error" ? /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "guest-form__error",
				children: t.failed
			}) : null
		]
	});
}
// src/components/GuestPostPage.astro
createAstro("https://blog.tracht-digital.de");
var $$GuestPostPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GuestPostPage;
	const { lang } = Astro.props;
	const t = {
		de: {
			eyebrow: "Ratgeber · Gastautoren",
			heading: "Gastbeitrag im Ratgeber schreiben",
			lede: "Sie kennen sich mit einem Thema aus, das kleine und mittlere Betriebe betrifft? Erhöhen Sie Ihre Reichweite mit einem Gastbeitrag: Ihr Artikel erscheint unter Ihrem Namen und mit eigenem Autorenprofil.",
			rulesHead: "Welche Regeln gelten für Gastbeiträge?",
			stepsHead: "Wie läuft ein Gastbeitrag ab?",
			formHead: "Thema vorschlagen",
			formLede: "Einen fertigen Text brauchen Sie noch nicht. Thema und ein paar Sätze zum Inhalt genügen."
		},
		en: {
			eyebrow: "Ratgeber · Guest authors",
			heading: "Write a guest post for the Ratgeber",
			lede: "Do you know a subject that matters to small and mid-sized businesses? Grow your reach with a guest post: your article appears under your name, with an author profile of your own.",
			rulesHead: "Which rules apply to guest posts?",
			stepsHead: "How does a guest post work?",
			formHead: "Suggest a topic",
			formLede: "You do not need a finished text yet. A topic and a few sentences on the content are enough."
		}
	}[lang];
	return renderTemplate`${maybeRenderHead($$result)}<section class="jnl-tone-navy"><div class="tds-shell py-14 md:py-20"><p class="eyebrow" style="color: var(--color-accent-pink);">${t.eyebrow}</p><h1 class="display page-title mt-3">${t.heading}</h1><p class="mt-4 max-w-prose" style="color: rgba(255,255,255,.75); line-height: 1.6;">${t.lede}</p></div></section><section class="jnl-band jnl-tone-sand" aria-labelledby="guest-rules"><div class="tds-shell"><h2 id="guest-rules" class="display text-2xl md:text-3xl mb-6">${t.rulesHead}</h2><ul class="list-none p-0 m-0 tds-grid-auto tds-grid-roomy jnl-mosaic">${RULES[lang].map((rule) => renderTemplate`<li class="list-none topic-card"><h3 class="topic-title">${rule.title}</h3><p class="topic-desc">${rule.body}</p></li>`)}</ul></div></section><section class="jnl-band jnl-tone-tint" aria-labelledby="guest-steps"><div class="tds-shell"><h2 id="guest-steps" class="display text-2xl md:text-3xl mb-4">${t.stepsHead}</h2><ol class="guest-steps marginalia max-w-prose">${STEPS[lang].map((step) => renderTemplate`<li>${step}</li>`)}</ol></div></section><section class="jnl-band jnl-tone-sand" aria-labelledby="guest-form-heading"${addAttribute(lang === "de" ? "bewerbung" : "apply", "id")}><div class="tds-shell"><h2 id="guest-form-heading" class="display text-2xl md:text-3xl mb-2">${t.formHead}</h2><p class="marginalia max-w-prose mb-6">${t.formLede}</p>${renderComponent($$result, "GuestPostForm", GuestPostForm, {
		"lang": lang,
		"privacyUrl": LEGAL_LINKS.privacy,
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "~/components/islands/GuestPostForm.tsx",
		"client:component-export": "default"
	})}</div></section>`;
}, "/src/components/GuestPostPage.astro", void 0);
export { $$GuestPostPage as t };
