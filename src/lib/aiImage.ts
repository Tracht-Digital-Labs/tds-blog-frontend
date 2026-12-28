/**
 * Images made with AI. The CMS keeps the mark at the image and the API adds
 * `ai=1` to its address, so covers and pictures in the text need no other data.
 */
export const isAiImage = (url: string | null | undefined): boolean => /[?&](?:amp;)?ai=1(?:&|$)/.test(url ?? "");

export const AI_LABEL = { de: "KI-Bild", en: "AI image" } as const;

/** An image tag with the label on it, where the address carries the mark. */
export const labelAiImage = (img: string, url: string, lang: "de" | "en"): string =>
  isAiImage(url) ? `<span class="ai-image">${img}<span class="ai-image__label">${AI_LABEL[lang]}</span></span>` : img;
