/**
 * The guest-post application (2026-12-11): copy, rules and the request it sends.
 *
 * There is no application backend. The form posts to the contact inbox
 * (`POST /contact`, tds-ext-contact-tickets-pkg),
 * so an application lands in the panel under "Kontaktanfragen" with the
 * subject "Gastbeitrag: <topic>" and reaches Julian by mail. The payload is
 * checked against tds-shared's `ContactSchema` before it leaves the browser,
 * the same schema the landingpage's contact form uses.
 */
import { ContactSchema, type ContactFormData } from "@tracht-digital-labs/tds-shared/schemas";

export type Lang = "de" | "en";

/** Where each language's page lives. The two trees do not mirror by prefix. */
export const GUEST_POST_PATH: Record<Lang, string> = {
  de: "/gastbeitrag",
  en: "/en/guest-post",
};

export interface GuestPostFields {
  name: string;
  email: string;
  website: string;
  topic: string;
  summary: string;
  sample: string;
  consent: boolean;
  /** Honeypot. A person never sees it, so anything in it is a bot. */
  trap: string;
}

export const EMPTY_FIELDS: GuestPostFields = {
  name: "",
  email: "",
  website: "",
  topic: "",
  summary: "",
  sample: "",
  consent: false,
  trap: "",
};

/** The contact API trims `subject` to 200 characters; trim here so it reads whole. */
const SUBJECT_LIMIT = 200;

const LABELS = {
  de: { prefix: "Gastbeitrag", topic: "Thema", website: "Website", sample: "Arbeitsprobe", summary: "Inhalt" },
  en: { prefix: "Guest post", topic: "Topic", website: "Website", sample: "Writing sample", summary: "Content" },
} as const;

/**
 * Turn the form into a contact request, or report which fields fail.
 *
 * The topic goes into the subject so the inbox list shows it; the message
 * repeats it with the optional website and writing sample, because the inbox
 * has no fields for them.
 */
export function buildApplication(
  fields: GuestPostFields,
  lang: Lang,
): { ok: true; payload: ContactFormData & { lang: Lang } } | { ok: false; invalid: (keyof GuestPostFields)[] } {
  const l = LABELS[lang];
  const topic = fields.topic.trim();
  const summary = fields.summary.trim();

  const invalid: (keyof GuestPostFields)[] = [];
  if (topic.length < 4) invalid.push("topic");

  const website = fields.website.trim();
  const sample = fields.sample.trim();
  const lines = [
    `${l.topic}: ${topic}`,
    ...(website ? [`${l.website}: ${website}`] : []),
    ...(sample ? [`${l.sample}: ${sample}`] : []),
    "",
    `${l.summary}:`,
    summary,
  ];

  const candidate = {
    name: fields.name.trim(),
    email: fields.email.trim(),
    subject: `${l.prefix}: ${topic}`.slice(0, SUBJECT_LIMIT),
    message: lines.join("\n"),
    consent: fields.consent,
    website: fields.trap,
  };

  const parsed = ContactSchema.safeParse(candidate);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "consent") invalid.push(key);
    }
  }
  // The schema's 20-character floor counts the whole message, labels
  // included, so it cannot tell an empty summary apart. Check it directly.
  if (summary.length < 40) invalid.push("summary");

  if (invalid.length > 0 || !parsed.success) {
    // In form order, so the caller can focus the first failing field.
    const order = Object.keys(EMPTY_FIELDS) as (keyof GuestPostFields)[];
    return { ok: false, invalid: order.filter((key) => invalid.includes(key)) };
  }
  // The schema has no language; the inbox answers in it.
  return { ok: true, payload: { ...parsed.data, lang } };
}

export const RULES: Record<Lang, { title: string; body: string }[]> = {
  de: [
    {
      title: "Themen für kleine und mittlere Betriebe",
      body: "Der Ratgeber schreibt für Inhaber und Teams in KMU. Ihr Thema sollte ihnen bei einer konkreten Frage weiterhelfen. Wir stimmen es ab, bevor Sie schreiben.",
    },
    {
      title: "Ein Link in Ihrer Autorenbio",
      body: "Sie bekommen ein Autorenprofil mit Kurzbio und einem Link zu Ihrer Website. Bezahlte Links und Werbetexte nehmen wir nicht an.",
    },
    {
      title: "Nur unveröffentlichte Texte",
      body: "Der Beitrag erscheint zum ersten Mal im Ratgeber und nicht gleichzeitig an anderer Stelle.",
    },
    {
      title: "Redaktion und Freigabe",
      body: "Kürzungen und Änderungen am Text behalten wir uns vor. Vor der Veröffentlichung sehen Sie die endgültige Fassung und geben sie frei.",
    },
  ],
  en: [
    {
      title: "Topics for small and mid-sized businesses",
      body: "The Ratgeber is written for owners and teams in SMEs. Your topic should help them with a concrete question. We agree on it before you write.",
    },
    {
      title: "One link in your author bio",
      body: "You get an author profile with a short bio and one link to your website. We do not accept paid links or advertising copy.",
    },
    {
      title: "Unpublished texts only",
      body: "The article appears in the Ratgeber first and not elsewhere at the same time.",
    },
    {
      title: "Editing and approval",
      body: "We may shorten or edit the text. Before publication you see the final version and approve it.",
    },
  ],
};

export const STEPS: Record<Lang, string[]> = {
  de: [
    "Sie schicken über das Formular Ihr Thema und ein paar Sätze zum Inhalt.",
    "Sie bekommen eine Antwort per E-Mail, bei Zusage mit Hinweisen zu Umfang und Termin.",
    "Sie schreiben den Beitrag, wir bearbeiten ihn gemeinsam, Sie geben die endgültige Fassung frei.",
    "Der Beitrag erscheint unter Ihrem Namen, auf Wunsch zu einem geplanten Termin.",
  ],
  en: [
    "Send your topic and a few sentences on the content through the form.",
    "You get an answer by email, with notes on length and date if we accept.",
    "You write the article, we edit it together, you approve the final version.",
    "The article appears under your name, at a planned date if you like.",
  ],
};
