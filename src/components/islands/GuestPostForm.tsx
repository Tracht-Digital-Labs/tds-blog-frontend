import { useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { Spinner } from "@tracht-digital-labs/tds-shared/components";
import { runtimeSetting } from "@tracht-digital-labs/tds-shared/api";
import { EMPTY_FIELDS, buildApplication, type GuestPostFields, type Lang } from "~/lib/guestPost";

/**
 * The guest-post application form. Sends to the contact inbox, see
 * `lib/guestPost.ts`. The endpoint resolves the same way as the newsletter
 * signup's: `tds-runtime.json` first, the build-time fallback second.
 */
const CONTACT_API_URL =
  (import.meta.env.PUBLIC_CONTACT_API_URL as string | undefined) ??
  "https://api.tracht-digital.de/contact";

const COPY = {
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
      consent: "Bitte stimmen Sie der Speicherung zu.",
    },
    failed: "Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie an kontakt@tracht-digital.de.",
    done: "Vielen Dank für Ihren Vorschlag. Sie bekommen eine Antwort per E-Mail.",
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
      consent: "Please agree to the storage of your details.",
    },
    failed: "That didn't work. Please try again later or write to kontakt@tracht-digital.de.",
    done: "Thank you for your proposal. You will get an answer by email.",
  },
} as const;

type ErrorKey = keyof (typeof COPY)["de"]["errors"];

export default function GuestPostForm({ lang, privacyUrl }: { lang: Lang; privacyUrl: string }) {
  const t = COPY[lang];
  const [fields, setFields] = useState<GuestPostFields>(EMPTY_FIELDS);
  const [invalid, setInvalid] = useState<ErrorKey[]>([]);
  const [state, setState] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof GuestPostFields>(key: K, value: GuestPostFields[K]) =>
    setFields((prev) => ({ ...prev, [key]: value }));

  const submit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (state === "submitting") return;
    const result = buildApplication(fields, lang);
    if (!result.ok) {
      const keys = result.invalid.filter((k): k is ErrorKey => k in t.errors);
      setInvalid(keys);
      // Move focus to the first failing field, so the error is where the user is.
      if (keys[0]) formRef.current?.querySelector<HTMLElement>(`#guest-${keys[0]}`)?.focus();
      return;
    }
    setInvalid([]);
    setState("submitting");
    try {
      const endpoint = await runtimeSetting("contactUrl", CONTACT_API_URL);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.payload),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <p role="status" className="guest-form__done">
        {t.done}
      </p>
    );
  }

  /**
   * One labelled field. Hint and error sit OUTSIDE the label and are joined
   * through aria-describedby, so a screen reader reads the label as the name
   * and hint and error once each, not all three as the name.
   */
  const row = (
    key: Exclude<keyof GuestPostFields, "consent" | "trap">,
    label: string,
    control: (props: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode,
    hint?: string,
  ) => {
    const id = `guest-${key}`;
    const failing = (invalid as string[]).includes(key) ? (key as ErrorKey) : null;
    const describedBy = [hint && `${id}-hint`, failing && `${id}-error`].filter(Boolean).join(" ") || undefined;
    return (
      <div className="tds-field-row">
        <label htmlFor={id}>{label}</label>
        {control({ id, name: key, "aria-invalid": failing ? true : undefined, "aria-describedby": describedBy })}
        {hint ? <span id={`${id}-hint`} className="guest-form__hint">{hint}</span> : null}
        {failing ? <span id={`${id}-error`} className="guest-form__error">{t.errors[failing]}</span> : null}
      </div>
    );
  };
  const consentFailing = invalid.includes("consent");

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="guest-form" data-track-form="guest-post">
      <div className="guest-form__pair">
        {row("name", t.name, (p) => <input {...p} className="field-boxed" autoComplete="name" required value={fields.name} onChange={(e) => set("name", e.target.value)} />)}
        {row("email", t.email, (p) => <input {...p} className="field-boxed" type="email" autoComplete="email" required value={fields.email} onChange={(e) => set("email", e.target.value)} />)}
      </div>
      {row("website", t.website, (p) => <input {...p} name="site" className="field-boxed" type="url" autoComplete="url" inputMode="url" value={fields.website} onChange={(e) => set("website", e.target.value)} />)}
      {row("topic", t.topic, (p) => <input {...p} className="field-boxed" required maxLength={150} value={fields.topic} onChange={(e) => set("topic", e.target.value)} />, t.topicHint)}
      {row("summary", t.summary, (p) => <textarea {...p} className="field-boxed" required rows={5} value={fields.summary} onChange={(e) => set("summary", e.target.value)} />, t.summaryHint)}
      {row("sample", t.sample, (p) => <input {...p} className="field-boxed" type="url" inputMode="url" value={fields.sample} onChange={(e) => set("sample", e.target.value)} />)}
      {/* Honeypot: off-screen and out of the tab order; the API rejects it filled. */}
      <input className="guest-form__trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={fields.trap} onChange={(e) => set("trap", e.target.value)} />
      <div className="guest-form__consent">
        <input id="guest-consent" name="consent" type="checkbox" checked={fields.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={consentFailing || undefined} aria-describedby={consentFailing ? "guest-consent-error" : undefined} />
        <label htmlFor="guest-consent">
          {t.consentBefore}
          <a href={privacyUrl}>{t.consentLink}</a>.
        </label>
        {consentFailing ? <span id="guest-consent-error" className="guest-form__error">{t.errors.consent}</span> : null}
      </div>
      <p>
        <button type="submit" className="btn-flat guest-form__submit" disabled={state === "submitting"} aria-busy={state === "submitting"}>
          {state === "submitting" ? (<><Spinner size="sm" /> {t.submit}</>) : t.submit}
        </button>
      </p>
      {state === "error" ? (
        <p role="alert" className="guest-form__error">
          {t.failed}
        </p>
      ) : null}
    </form>
  );
}
