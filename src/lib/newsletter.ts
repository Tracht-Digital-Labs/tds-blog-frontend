/**
 * The newsletter's public side: signup, confirmation and unsubscribing
 * against the content API (tds-ext-blog-cms `NewsletterRoutes`).
 *
 * The mails link to one page per language and put the action and its token in
 * the URL fragment (`/newsletter#unsubscribe=<token>`). A browser never sends
 * a fragment, so the page stays cacheable and no token reaches a log.
 */
import { runtimeSetting } from "@tracht-digital-labs/tds-shared/api";

export type Lang = "de" | "en";

/** Where each language's page lives. `NewsletterMail::PAGE` in the API links here. */
export const NEWSLETTER_PATH: Record<Lang, string> = {
  de: "/newsletter",
  en: "/en/newsletter",
};

const CONTENT_API_URL =
  (import.meta.env.PUBLIC_CONTENT_API_URL as string | undefined) || "https://api.tracht-digital.de/content";
const API_BASE = CONTENT_API_URL.trim().replace(/\/+$/, "").replace(/\/content$/, "");

/** POST to a newsletter route. Null when the request never reached the API. */
export async function newsletterRequest(
  route: "subscribe" | "confirm" | "unsubscribe",
  body: Record<string, string>,
): Promise<Response | null> {
  try {
    const base = await runtimeSetting("apiBase", API_BASE);
    return await fetch(`${base.replace(/\/+$/, "")}/newsletter/${route}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return null;
  }
}

export interface MailLink {
  action: "confirm" | "unsubscribe";
  token: string;
}

/** The action a mail link asks for, or null for any other fragment. */
export function parseMailLink(hash: string): MailLink | null {
  const match = /^#(confirm|unsubscribe)=([a-z0-9]{1,100})$/.exec(hash);
  return match ? { action: match[1] as MailLink["action"], token: match[2]! } : null;
}
