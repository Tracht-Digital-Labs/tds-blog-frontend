import { jsx } from "react/jsx-runtime";
// src/lib/aiImage.ts
/**
* Images made with AI. The CMS keeps the mark at the image and the API adds
* `ai=1` to its address, so covers and pictures in the text need no other data.
*/
var isAiImage = (url) => /[?&](?:amp;)?ai=1(?:&|$)/.test(url ?? "");
var AI_LABEL = {
	de: "KI-Bild",
	en: "AI image"
};
/** An image tag with the label on it, where the address carries the mark. */
var labelAiImage = (img, url, lang) => isAiImage(url) ? `<span class="ai-image">${img}<span class="ai-image__label">${AI_LABEL[lang]}</span></span>` : img;
// src/components/AiImageLabel.tsx
/** Lies on the picture's lower right corner; the parent has to be positioned. */
function AiImageLabel({ src, lang }) {
	return isAiImage(src) ? /* @__PURE__ */ jsx("span", {
		className: "ai-image__label",
		children: AI_LABEL[lang]
	}) : null;
}
export { labelAiImage as n, AiImageLabel as t };
