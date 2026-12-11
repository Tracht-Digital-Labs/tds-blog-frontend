import { useEffect, useState } from "react";
import { BookMeta } from "../PostCard";
import { bookClass } from "../../lib/book";
import { clearInterests, readInterests, recommend } from "../../lib/interestWeights";

/**
 * "Für Sie" — interest-based recommendations on the journal index.
 *
 * Reads the `tds-interests` cookie (topic → weight, counted on article
 * pages with the Komfort consent, `lib/interests.ts`), fetches the
 * build-time /interests-index.json and ranks its posts with
 * `recommend()` (`lib/interestWeights.ts`), the same scoring as the
 * hero's personal tab.
 * Renders nothing when there is no profile or no scoring match, so
 * first-time visitors never see an empty shell.
 *
 * Everything stays in the browser: the cookie is first-party, the
 * index is a static file baked at build time — no runtime call to the
 * content-api, no server-side tracking. The reset action deletes the
 * cookie and hides the section.
 */

interface IndexedPost {
  slug: string;
  lang: string;
  category: string;
  title: string;
  excerpt: string;
  tags: string | null;
  publishedAt: string | null;
  readingMinutes?: number | null;
}

const LABELS = {
  de: {
    eyebrow: "Für Sie",
    heading: "Passend zu Ihren gelesenen Artikeln",
    reset: "Zurücksetzen",
    read: "Lesen →",
  },
  en: {
    eyebrow: "For you",
    heading: "Based on what you have read",
    reset: "Reset",
    read: "Read →",
  },
} as const;

export default function ForYou({ lang, limit = 3 }: { lang: "de" | "en"; limit?: number }) {
  const [picks, setPicks] = useState<IndexedPost[]>([]);
  const t = LABELS[lang];

  useEffect(() => {
    const weights = readInterests(document.cookie);
    if (Object.keys(weights).length === 0) return;

    fetch("/interests-index.json")
      .then((res) => (res.ok ? (res.json() as Promise<IndexedPost[]>) : null))
      .then((all) => {
        if (!all) return;
        const scored = recommend(
          all.filter((p) => p.lang === lang),
          weights,
          limit,
        );
        if (scored.length > 0) setPicks(scored);
      })
      .catch(() => {
        /* static index missing — stay invisible */
      });
  }, [lang, limit]);

  const reset = () => {
    clearInterests();
    setPicks([]);
  };

  if (picks.length === 0) return null;

  const locale = lang === "de" ? "de-DE" : "en-US";

  // The sand band between the bordeaux tools promo and the ink newsletter.
  // It renders its own ground and shell, and the picks are tint tiles on 1px
  // seams — the hairline and the margins that used to frame it are gone.
  return (
    <aside className="jnl-band jnl-tone-sand" aria-labelledby="for-you-heading">
      <div className="tds-shell">
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-8">
          <div>
            <p className="section-num mb-3">{t.eyebrow}</p>
            <h2 id="for-you-heading" className="display-tight text-3xl">
              {t.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={reset}
            className="link-underline text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
          >
            {t.reset}
          </button>
        </div>

        <ul className="tds-grid-auto tds-grid-roomy jnl-mosaic jnl-shelf">
          {picks.map((p) => (
            <li key={p.slug}>
              {/* Article pages for both languages live at the root route. */}
              <a href={`/${p.slug}`} className={`jnl-tile ${bookClass(p.readingMinutes)} block group h-full p-5 pl-7`}>
                <p className="eyebrow mb-2">{p.category}</p>
                <h3 className="display-tight text-xl mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3 mb-3">
                  {p.excerpt}
                </p>
                <div className="text-xs text-[var(--color-muted)] flex items-center justify-between gap-3">
                  {p.publishedAt && (
                    <time className="tabular" dateTime={p.publishedAt}>
                      {new Date(p.publishedAt).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                      })}
                    </time>
                  )}
                  <BookMeta minutes={p.readingMinutes} lang={lang} />
                  <span className="link-underline text-[var(--color-accent)]">{t.read}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
