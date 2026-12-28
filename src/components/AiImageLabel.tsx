import { AI_LABEL, isAiImage } from "../lib/aiImage";

/** Lies on the picture's lower right corner; the parent has to be positioned. */
export default function AiImageLabel({ src, lang }: { src?: string | null; lang: "de" | "en" }) {
  return isAiImage(src) ? <span className="ai-image__label">{AI_LABEL[lang]}</span> : null;
}
