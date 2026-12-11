/**
 * Keeps the reader's place when an article switches language (2026-12-12).
 *
 * The twin is the same article with the same sections, but its text runs
 * longer or shorter, so a pixel offset lands somewhere else. The place is kept
 * as "section n, this far through it": the reading frame's start and each
 * `.article-sec` are the landmarks. Above or below the article (the closing
 * panels) it falls back to the share of the page scrolled.
 *
 * The click on a `[data-locale-link]` writes the place to sessionStorage with
 * the target path; the twin reads it once on load and removes it.
 */

const KEY = "tds-blog-lang-scroll";
/** A place older than this belongs to some other navigation. */
const MAX_AGE_MS = 30_000;

export type Place =
  | { kind: "section"; index: number; within: number }
  | { kind: "page"; ratio: number };

type Stored = { to: string; at: number; place: Place };

/** The landmarks, top to bottom: the reading frame's start, then each section; plus where the frame ends. */
function landmarks(doc: Document): { tops: number[]; end: number } | null {
  const frame = doc.querySelector<HTMLElement>(".article-read");
  if (!frame) return null;
  const y = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
  const tops = [y(frame), ...Array.from(doc.querySelectorAll(".article-read .article-sec"), y)];
  return { tops, end: frame.getBoundingClientRect().bottom + window.scrollY };
}

const maxScroll = (doc: Document) => Math.max(0, doc.documentElement.scrollHeight - window.innerHeight);

/** Where the reader is now. */
export function readPlace(doc: Document = document): Place {
  const y = window.scrollY;
  const marks = landmarks(doc);
  if (marks && y >= marks.tops[0]! && y < marks.end) {
    let index = 0;
    while (index + 1 < marks.tops.length && marks.tops[index + 1]! <= y) index++;
    const next = marks.tops[index + 1] ?? marks.end;
    const span = next - marks.tops[index]!;
    return { kind: "section", index, within: span > 0 ? (y - marks.tops[index]!) / span : 0 };
  }
  const max = maxScroll(doc);
  return { kind: "page", ratio: max > 0 ? y / max : 0 };
}

/** The scroll offset for a place on this page. */
export function placeToY(place: Place, doc: Document = document): number {
  const max = maxScroll(doc);
  if (place.kind === "section") {
    const marks = landmarks(doc);
    if (marks && place.index < marks.tops.length) {
      const top = marks.tops[place.index]!;
      const next = marks.tops[place.index + 1] ?? marks.end;
      return Math.min(max, Math.round(top + place.within * (next - top)));
    }
    return 0;
  }
  return Math.round(place.ratio * max);
}

/** Store the place for the link's target before the browser follows it. */
export function rememberOnLocaleSwitch(doc: Document = document): void {
  doc.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-locale-link]");
      if (!link || link.getAttribute("aria-current") === "true") return;
      const to = new URL(link.href, location.href).pathname;
      if (to === location.pathname) return;
      try {
        const stored: Stored = { to, at: Date.now(), place: readPlace(doc) };
        sessionStorage.setItem(KEY, JSON.stringify(stored));
      } catch {
        /* storage disabled: the twin opens at the top */
      }
    },
    true,
  );
}

/** On the twin: go to the stored place once, if it was meant for this page. */
export function restoreAfterLocaleSwitch(doc: Document = document): void {
  let stored: Stored | null = null;
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    stored = raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return;
  }
  if (!stored || stored.to !== location.pathname || Date.now() - stored.at > MAX_AGE_MS) return;
  const place = stored.place;
  const go = () => window.scrollTo({ top: placeToY(place, doc), behavior: "instant" as ScrollBehavior });
  go();
  // Webfonts change line lengths and with them every offset: once they are in,
  // place again, unless the reader has moved on.
  const placed = window.scrollY;
  doc.fonts?.ready
    .then(() => {
      if (Math.abs(window.scrollY - placed) < 2) go();
    })
    .catch(() => {});
}
