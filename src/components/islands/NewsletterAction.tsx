import { useEffect, useState } from "react";
import { Spinner } from "@tracht-digital-labs/tds-shared/components";
import { newsletterRequest, parseMailLink, type Lang, type MailLink } from "~/lib/newsletter";

const COPY = {
  de: {
    confirm: {
      ask: "Möchten Sie den Newsletter bekommen? Bitte bestätigen Sie Ihre Anmeldung.",
      button: "Anmeldung bestätigen",
      done: "Ihre Anmeldung ist bestätigt. Sie bekommen ab jetzt den Newsletter.",
      invalid: "Dieser Link ist ungültig oder abgelaufen. Bitte melden Sie sich unten noch einmal an.",
    },
    unsubscribe: {
      ask: "Möchten Sie den Newsletter abbestellen? Ihre E-Mail-Adresse wird dabei gelöscht.",
      button: "Newsletter abbestellen",
      done: "Sie sind abgemeldet. Ihre E-Mail-Adresse ist aus der Liste gelöscht.",
      invalid: "Dieser Link ist ungültig. Bitte schreiben Sie an kontakt@tracht-digital.de, dann tragen wir Sie aus.",
    },
    error: "Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie an kontakt@tracht-digital.de.",
    noLink: "Zum Abbestellen öffnen Sie bitte den Link am Ende einer Newsletter-E-Mail. Ohne E-Mail schreiben Sie an kontakt@tracht-digital.de, dann tragen wir Sie aus. Anmelden können Sie sich unten auf dieser Seite.",
  },
  en: {
    confirm: {
      ask: "Do you want to get the newsletter? Please confirm your signup.",
      button: "Confirm signup",
      done: "Your signup is confirmed. You will get the newsletter from now on.",
      invalid: "This link is invalid or has expired. Please sign up again below.",
    },
    unsubscribe: {
      ask: "Do you want to unsubscribe from the newsletter? Your email address will be deleted.",
      button: "Unsubscribe",
      done: "You are unsubscribed. Your email address is deleted from the list.",
      invalid: "This link is invalid. Please write to kontakt@tracht-digital.de and we will remove you.",
    },
    error: "That didn't work. Please try again later or write to kontakt@tracht-digital.de.",
    noLink: "To unsubscribe, please open the link at the end of a newsletter email. Without an email, write to kontakt@tracht-digital.de and we will remove you. You can sign up at the bottom of this page.",
  },
} as const;

type State = "idle" | "busy" | "done" | "invalid" | "error";

/**
 * Carries out what a mail link asks for, after a click. Never on load: mail
 * scanners open every link in a mail, and some run the page's scripts.
 */
export default function NewsletterAction({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  // undefined until the browser has read the fragment, which the server never sees.
  const [link, setLink] = useState<MailLink | null | undefined>(undefined);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const read = () => {
      setLink(parseMailLink(window.location.hash));
      setState("idle");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  if (link === undefined) return null;
  if (link === null) return <p className="newsletter-action">{t.noLink}</p>;

  const copy = t[link.action];
  const run = async () => {
    setState("busy");
    const res = await newsletterRequest(link.action, { token: link.token });
    if (res?.ok) setState("done");
    else setState(res?.status === 404 || res?.status === 422 ? "invalid" : "error");
  };

  if (state === "done") return <p role="status" className="newsletter-action">{copy.done}</p>;
  if (state === "invalid") return <p role="alert" className="newsletter-action">{copy.invalid}</p>;
  return (
    <div className="newsletter-action">
      <p>{copy.ask}</p>
      <button type="button" className="btn-flat newsletter-action__button" disabled={state === "busy"} aria-busy={state === "busy"} onClick={() => void run()}>
        {state === "busy" ? <Spinner size="sm" /> : null} {copy.button}
      </button>
      {state === "error" ? <p role="alert">{t.error}</p> : null}
    </div>
  );
}
