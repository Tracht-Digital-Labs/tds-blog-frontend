import { useState, type CSSProperties, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { transitionUpdate } from "@tracht-digital-labs/tds-shared/motion";
import { Spinner } from "@tracht-digital-labs/tds-shared/components";
import { LEGAL_LINKS } from "@tracht-digital-labs/tds-shared/nav";
import { newsletterRequest } from "~/lib/newsletter";

/**
 * Newsletter block from the design-system blog kit: inverse ink panel,
 * single e-mail field, flat white submit. A signup only counts once the
 * link in the confirmation mail is used (`/newsletter`), which is what the
 * success text has to say.
 */

const COPY = {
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
    legal:
      "Mit dem Absenden stimmen Sie zu, dass wir Ihnen den Newsletter per E-Mail schicken. Jede Ausgabe enthält einen Link zum Abbestellen.",
    privacy: "Datenschutzerklärung",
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
    privacy: "Privacy policy",
  },
} as const;

export default function NewsletterSignup({ lang }: { lang: "de" | "en" }) {
  const t = COPY[lang];
  const [email, setEmail] = useState("");
  /** Honeypot. A person never sees it, so anything in it is a bot. */
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "done" | "error" | "tooMany" | "invalid">("idle");
  const failed = state === "error" || state === "tooMany" || state === "invalid";

  const submit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (!email.trim() || state === "submitting") return;
    setState("submitting");
    const res = await newsletterRequest("subscribe", { email: email.trim(), lang, website: trap });
    // The confirmation cross-fades over the form (native View Transition on
    // the named box below) instead of replacing it in one frame.
    if (res?.ok) transitionUpdate(() => flushSync(() => setState("done")));
    else setState(res?.status === 429 ? "tooMany" : res?.status === 422 ? "invalid" : "error");
  };

  return (
    <section style={{ background: "var(--color-surface-ink)", color: "#fff", padding: "52px 0" }}>
      <div className="tds-shell grid lg:grid-cols-2 items-center" style={{ gap: 40 }}>
        <div>
          <p className="eyebrow" style={{ color: "var(--color-accent-pink)", marginBottom: 18 }}>
            {t.eyebrow}
          </p>
          <h2
            className="display"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.375rem)", margin: 0, textWrap: "balance" }}
          >
            {t.title}
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.6,
              color: "rgba(255,255,255,.7)",
              margin: "12px 0 0",
              maxWidth: "48ch",
            }}
          >
            {t.body}
          </p>
        </div>
        <div className="tds-vt-item" style={{ "--tds-vt-name": "newsletter-signup" } as CSSProperties}>
          {state === "done" ? (
            /* The success case replaces the form outright. Without a live
               region that is a submit followed by silence: the control the
               user was on is gone and nothing says why. `role="status"`
               announces the confirmation where it appears. */
            <p
              role="status"
              style={{
                fontSize: 16,
                lineHeight: 1.6,
                fontWeight: 500,
                margin: 0,
                padding: "16px 20px",
                background: "rgba(255,255,255,.12)",
              }}
            >
              {t.done}
            </p>
          ) : (
            <form onSubmit={submit} className="newsletter-form" data-track-form="newsletter">
              <input
                className="newsletter-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                aria-invalid={state === "invalid" || undefined}
                aria-describedby="newsletter-note"
              />
              <input className="newsletter-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
              <button
                type="submit"
                className="btn-flat"
                disabled={state === "submitting"}
                aria-busy={state === "submitting"}
                style={{ height: 48, background: "var(--color-accent-pink)", color: "var(--color-surface-ink)" }}
              >
                {state === "submitting" ? (<><Spinner size="sm" /> {t.cta}</>) : t.cta}
              </button>
            </form>
          )}
          {/* One line carries two jobs: the standing legal note (which the
              field points at via aria-describedby) and, on failure, the
              error. The error used to replace the text with no role at all,
              so a submit that failed changed a paragraph nothing was
              listening to. `role="alert"` appears only in the error state,
              which is what makes the swap an announcement.

              .45 white on --color-surface-ink measured 4.49:1 at 12px —
              under AA by a hundredth. .55 lands at ~5.6:1 and is not
              distinguishable from the old value on the panel. */}
          <p
            id="newsletter-note"
            className="newsletter-legal"
            role={failed ? "alert" : undefined}
            style={{
              fontSize: 12,
              lineHeight: 1.5,
              color: failed ? "var(--color-accent-pink)" : "rgba(255,255,255,.55)",
              margin: "14px 0 0",
            }}
          >
            {failed ? t[state] : <>{t.legal} <a href={`${LEGAL_LINKS.privacy}#newsletter`}>{t.privacy}</a></>}
          </p>
        </div>
      </div>
    </section>
  );
}
