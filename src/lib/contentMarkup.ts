/**
 * How the articles' markdown renders links and images, for both body formats.
 */
import type { MarkedExtension } from "marked";
import { labelAiImage } from "./aiImage";

/** The shop's click redirect: every affiliate link in an article goes through it. */
const AFFILIATE = "https://shop.tracht-digital.de/go/";

const attr = (value: string): string =>
  value.replace(/&(?!#?\w+;)/g, "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * - An affiliate link says that it is advertising, visibly for the reader
 *   (§ 5a Abs. 4 UWG) and as `rel="sponsored"` for search engines.
 * - An image loads when it is needed. The panel puts its size into the address
 *   (`?size=1200x800`), so the text below does not jump when it arrives.
 */
export function contentMarkup(lang: "de" | "en" = "de"): MarkedExtension {
  return {
    renderer: {
      link({ href, title, tokens }) {
        if (!href.startsWith(AFFILIATE)) return false;
        const titled = title ? ` title="${attr(title)}"` : "";
        const label = lang === "de" ? "Anzeige" : "Advertisement";
        return `<a href="${attr(href)}"${titled} rel="sponsored nofollow noopener">${this.parser.parseInline(tokens)}</a> (${label})`;
      },
      image({ href, title, text }) {
        const size = /[?&]size=(\d+)x(\d+)/.exec(href);
        const dimensions = size ? ` width="${size[1]}" height="${size[2]}"` : "";
        const titled = title ? ` title="${attr(title)}"` : "";
        const img = `<img src="${attr(href)}" alt="${attr(text)}"${titled}${dimensions} loading="lazy" decoding="async">`;
        return labelAiImage(img, href, lang);
      },
    },
  };
}
