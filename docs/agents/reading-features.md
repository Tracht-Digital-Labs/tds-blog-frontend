# Pages and reading features

## Index (`src/pages/index.astro`, `src/pages/en/index.astro`)

Featured-post hero (fixed navy), category sidebar with counters (collapsible), flat card grid and live full-text
search, all in the `BlogIndex` island (posts as props, projected by `toIndexPost` to the fields the island reads, client-side filtering, `?q=` round-trips). The filter rules (category, reading-time band, search, order) are `lib/indexFilter.ts`; the rail, the filter panel and the labels sit in `islands/index/`. The header's search
field drives it via `tds-blog-search` events; elsewhere Enter navigates to `/?q=…`. Pages 2..N:
`src/pages/page/[num].astro` and the EN twin. `pagination.ts` slices page windows.

**Filter bar** (tds-shared ≥ 0.53): the toggle (`btn btn-primary tds-filterbar__toggle`) closes the grid's heading row
(`.blog-grid-head`) on the right, the panel opens below it, closed by default: reading time (bis 3 / 4–8 /
ab 9 Min., from `readingMinutes`; posts without a length only under "Alle") and order (Neueste / Meistgelesen by
`viewCount`, which the index pages fill from `listReads()`). Client state only, never in the URL; any choice lifts the
pagination like a category. Categories stay in the rail and the phone strip. The panel only gets the band's tile token.

## Hero slider (`src/components/islands/HeroSlider.tsx`)

A carousel track rotating up to three sets (Empfohlen / Aktuelles / Populär), all rendered side by side in
`.hero-track`; the component translates the track by `-activeIndex * 100%` plus live drag pixels. One set renders as
`islands/hero/HeroSlide.tsx`; the set names and words are `islands/hero/labels.ts`. The drag and pointer handling
stays in `HeroSlider.tsx`, where `HeroSlider.test.tsx` reads it.

**Populär** and the author pages' "Aufrufe" sort read `listReads()` (`/content/analytics/reads`, site key): page views per
article over 90 days from the Besucher-Statistik, so only consented visitors count — a ranking, not an audience size.
Empty statistics fall back to blog-cms's newest-first `/blog/popular`.

- Pointer drag follows the cursor; past `DRAG_THRESHOLD` (64 px) it snaps to the neighbour, else springs back; the ends
  rubber-band (overscroll ÷ 3); a real drag swallows the trailing click (`suppressClick`). Off-screen slides are
  `inert` + `aria-hidden`.
- **Every slide links** (headline, cover and "Artikel lesen" to the lead article, secondary titles to their own):
  - **Never `setPointerCapture` on `pointerdown`.** Capture retargets the compatibility `click` at the capture element,
    so links stop navigating. Capture is taken in `onPointerMove` once past 6 px.
  - **The stage must `preventDefault()` on `dragstart`**, or a press-and-move on a link starts a native drag and Chrome
    fires `pointercancel`.
  - jsdom fires no `pointercancel`, so `HeroSlider.test.tsx` checks both rules in the source; judge changes in a browser.
- **It does not auto-rotate.** Reduced motion drops the track transition (resolved after hydration).
- **Empfohlen** is scored client-side from the `tds-interests` cookie.

## Cards and covers

`src/components/PostCard.tsx` (also static inside `RelatedArticles.astro`). The six abstract covers live in
**tds-shared** (`PostCover` from `./components`, imported directly): the variant is a hash of the slug, and the landing page's journal row
draws the same artwork. Change drawings there. A photo cover is used when `coverHint` is an http URL.

## Article page (`src/pages/[slug].astro`, EN twin)

Both are wrappers over `src/components/Article.astro`: drop cap, marginalia (date, reading time, author), related
strip, reading-progress bar, prev/next, and the consent-gated interest script (`lib/interests.ts`). Each route
passes `onePerSlug(posts, lang)`, one entry per article in the page's language.

- **Parts:** `Article.astro` resolves the data and lays out the page; its pieces live in `src/components/article/`
  (`ArticleHeader`, `ArticleToc`, `ReaderTools`, `ArticleSection` for both body formats, `ArticleContact`,
  `AuthorBio`, `ArticleNeighbours`, `AuthorAvatar`) with the words in `labels.ts`.
- **Derived values are in `src/lib/`, with tests:** `articleView.ts` (plain text, citations, prev/next, the
  "aktualisiert" date, interest topics) and `postMeta.ts` (byline fallback, initials, portrait alt, the long date,
  word count, reading minutes). The print view, cards, hero and OG card read the same `postMeta` helpers.

- **`ArticleSidebar.astro`:** fixed collapsible left nav (lg+), a 64 px icon rail when collapsed. Its open content keeps
  the open width while the width animates and is clipped (`overflow: hidden`), never reflowed into the narrowing rail. **Collapsed by
  default**; only `reader_sidenav` = `"open"` (tds-shared prefs; old key `tds-blog-sidenav`) opens it. The pre-paint
  restore sits in `Layout.astro` as the first child of `#page-shift` (a script beside the `<aside>` ran too early).
  The collapse toggle hangs half over the right edge in both states; it is a fixed sibling **before** the `<aside>`
  (inside, the clip would cut it) and takes its place from `aria-expanded`. Order: the links (Startseite, Ratgeber,
  Aktuelle Themen, sibling sites), then one headed section each for Kategorien (count right) and Beliebte Tags, then
  language and CTA as a separate foot. Collapsed, the rail keeps only the phone CTA at its foot.
- **Sections and TOC** (`src/lib/sections.ts`; `blockSections.ts` for block posts): article HTML is split at h2 into
  collapsible sections with a scrollspy TOC (only with ≥ 2 sections). The TOC is a fixed rail on the right edge
  (`right: 14px`, z-30); the shell reserves `--toc-w`. Expanded, rows rest small (never dimmed: contrast) and
  grow on `:hover` / `:focus-within`; the in-view row stays full size. Collapsible to a tick rail (`reader_toc`, pre-paint restore);
  collapsed labels show only on hover/focus of a tick. It fades out (`.rail-off`) past the article column.
- **Back control:** one 52 px arrow (`.back-rail`) directly left of the heading (`.title-row`), hanging into the margin on lg+.
- **The reading column is window-centred on sidebar pages** and never moves when a rail folds
  (`margin-left: -var(--nav-w)` on lg+, symmetric padding, `margin-inline: auto`).
- **Two widths:** `.article-col` runs at the page's article width (`--tds-shell-article`, between the rails). Only
  body text sits at the reading measure (`--read-w: 38rem`): section headings, each prose block, product embeds. The
  header (`.article-header`: category, title, author; its lede capped at 48rem), the cover (`.article-cover`), a
  figure or a picture alone in a paragraph, and the panels after the article take the full column.
- **Floating reading tools** (`.reader-tools`): zoom, focus mode, print, light/dark (the article's only theme toggle on
  lg+; the sidebar carries none). lg+: a column left of the text on a sticky
  anchor; below lg: a cluster bottom right above `--tds-bottom-lane` / `--tds-right-lane`. Zoom sets `--reader-zoom`
  on `<html>` (0.9–1.4, `reader_zoom`, pre-paint restore) and scales `.article-zoom` with CSS `zoom`.
- **Behaviour lives in `src/lib/`:** `readerTools.ts` (`mountFocusMode`, `mountReaderZoom`), `articleNav.ts`
  (`mountArticleNav`: folding rail, collapsible sections, scroll spy, rail fade) and `readingProgress.ts`
  (`mountReadingProgress`), called from `Article.astro`'s scripts and tested in jsdom next to them.
- **Language switch keeps the place** (`lib/langScroll.ts`): the click stores "section n, this far through it" for the
  twin in sessionStorage; the twin restores it once (and again after webfonts). Outside the article: share of the page.
- Markdown bodies use `set:html` (admin-authored). If user content ever ships, sanitise.

## Reader focus mode

Article pages pass `focusable` to `Layout` (`html.focus-mode`), restored pre-paint (key `tds-blog-focus`, articles
only). Toggle: the focus button or `f`; `Escape` exits. It hides sidebar, header, footer, TOC, ads and every
`.focus-hide` extra, centring `.article-col`.

## Print / PDF view (`src/pages/[slug]/print.astro`, EN twin)

Wrappers over `src/components/PrintDoc.astro`, rendered `bare` + `noindex`, excluded from the sitemap. Colourless
(`.prose-print`, hard-coded neutrals).

- `PrintControls` (a floating bar; on a phone a sticky bar with back · print · settings): page size A5/A4/A3 (a
  `size-<x>` class plus an injected `@page` rule), font size S/M/L (`--print-fs`), highlighting, and toggles for cover,
  category, summary, date, reading time, author, link, tags (cover off by default). Size, font and toggles persist in
  localStorage. Its choices, paper geometry (`fitScale`, `pageRule`) and words sit in `islands/print/`.
- **The sheet keeps its true size in mm** and is scaled to the screen with CSS `zoom` (`--print-scale`), never
  `max-width: 100%`. Views: Seite / Breite / 100 %.
- **The preview is measured at true size:** `paginate()` lifts `zoom` while laying out; a heading moves to the next page
  with its block; nothing on the sheet may size by the viewport (`printPaginate.test.ts`). The page number prints from an
  `@page` `@bottom-right` margin box.
- **Preview = paper:** the print view pins the root size (`html:has(#print-root) { font-size: 100% }`, since tds-shared's
  Full-HD scale grows it on wide screens and paper never sees that), the sheet's edge is an `outline` (a border took
  2 px of text width), `.print-page__inner` is `flow-root` (a first margin collapsing through moved the page box), and
  `paginate()` measures in fractional px. Check with a real PDF after changes here (headless Chrome `page.pdf()`).
- **Highlighting** works by selection on every device ("Markieren", "Markierung entfernen"). Marks are made text node by
  text node, never `extractContents()`; pieces of one selection share `data-mark`. Marker mode is mouse-only.
  Four colours (`MARK_COLORS`, persisted): swatches in the panel and in the selection bar; a tapped highlight can be
  recoloured (`recolorHighlight`). Each mark keeps its colour in `data-color`.
- No shadows on screen or paper.

## Other pages and islands

- **`/aktuelles`** (`aktuelles.astro`, EN twin): curated topics (`listTopics`) as `.topic-card`s, then the newest ~6
  posts (`BlogPostCard`). A missing topics block leaves just the list.
- **"Für dich"** (`islands/ForYou.tsx`): reads the `tds-interests` cookie (topic → weight, written by `lib/interests.ts`
  on article pages from category and tags; 180 days, SameSite=Lax, ≤ 12 topics). **Written only with the "Komfort"
  (`functional`) consent**; without it, or on withdrawal, the cookie is deleted and the strip stays generic. Fetches `interests-index.json`, scores by
  overlap and recency, renders the top 3 with a transparency note and a reset. Renders nothing without a profile.
- **Newsletter** (`islands/NewsletterSignup.tsx`, requests in `lib/newsletter.ts`): `POST /newsletter/subscribe`
  (tds-ext-blog-cms). The API sends a confirmation mail and answers the same for known and new addresses, so the success
  text asks for the confirmation and never claims a subscription.
- **`/newsletter`, `/en/newsletter`** (`NewsletterPage.astro`, `islands/NewsletterAction.tsx`): the target of the mail
  links, `noindex` and not in the sitemap. Action and token sit in the **fragment** (`#confirm=…`, `#unsubscribe=…`), so
  the page is cacheable and no token reaches a log. It acts **only on a click**: mail scanners open links. The paths are
  repeated in the API's `NewsletterMail::PAGE`; change both.
- **Chrome:** `JournalHeader.astro` / `JournalFooter.astro`; nav items from `src/lib/nav.ts` (Journal, Aktuelles, RSS;
  "Kundenportal" only in the footer). Active state is a flat accent underline.
- **RSS:** `/rss.xml` (DE) and `/en/rss.xml`; `/rss` explains feeds.
