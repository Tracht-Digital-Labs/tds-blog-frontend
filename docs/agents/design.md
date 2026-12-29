# Design

## The `blog` surface

`<html data-surface="blog">` in `Layout.astro` activates tds-shared's `surfaces/blog.css`: every radius 0, no blurred
elevation, the 800 display voice, the display-face eyebrow, `--tds-flat-tint` / `--tds-flat-hover`. `global.css`
imports `base.css` → `primitives.css` → `prose.css` → `app.css` → `surfaces/blog.css`. Fonts: Lato (display), Plus
Jakarta Sans (body), JetBrains Mono. The blog's own rules follow in partials under `styles/global/`, in cascade order;
tests read the whole sheet through `readStylesheet("global")` (`src/__tests__/stylesheet.ts`).

- **Set a token in the surface layer; never re-declare a shared class in `global.css`.** Removed for good: local
  `--font-*` re-declarations, `.display` / `.display-tight` / `.eyebrow` forks, the `.brand-wordmark` copy,
  `.chip { border-radius: 0 }`, local `--flat-tint` / `--flat-hover`.
- **Decoration is deliberately minimal.** The blog uses none of tds-shared's `.tds-wash`, `.tds-shape*` or
  `.tds-circuit`; it takes `.tds-brandbar` in the footer and `.tds-tone-navy` on the footer. Don't add washes.
- **Long-form typography is `.tds-prose`** from tds-shared's `prose.css`, with `.tds-callout*`, `.tds-block-button`,
  `.tds-video-embed`, `.tds-block-embed`.
- Still local, correctly: `.post-card`, `.post-row`, `.sidenav`, `.toc`, `.btn-flat`, `.btn-back`,
  `.sec-head` / `.sec-body`, `.blog-sidebar` / `.with-sidebar`, `.nav-search`, the hero carousel, the print sheet and
  focus mode.
- **Dark mode:** `themeBootstrapScript` from `tds-shared/astro` via `<script is:inline set:html={…} />` in `<head>`
  (never a template body). Fixed dark surfaces use `--color-surface-navy/-accent/-ink`, elevated ones
  `--color-card`.

## Colour bands, not gaps

Nothing sits on white:

- **The ground is soft:** `body` paints `--color-soft`; the desktop header islands are soft (a blog-only
  `--tds-sitebar-fill` on `.brand-header`). Not in `surfaces/blog.css`, because the tools site and the shop render the same surface.
- **Every section is a band** (`.jnl-band` = `padding-block`) in one tone: `.jnl-tone-sand`, `-tint`, `-accent`
  (bordeaux), `-navy`, `-ink`. Index: navy hero → tint grid → bordeaux tools promo → navy guest-author call → sand "Für dich" → ink newsletter →
  navy footer.
- **Blocks take the band's counter-tone** through `--jnl-tile` / `--jnl-tile-hover`. A container that changes
  `--jnl-tile` must re-declare `--jnl-tile-hover` too (a custom property computes where it is declared).
- **Blocks meet at a 1 px seam:** `.jnl-stack` (vertical runs), `.tds-grid-auto.jnl-mosaic` (grids),
  `.jnl-article-end` (the panel stack after an article). The seam is a `gap`, never a line-coloured parent (empty
  `auto-fill` tracks must show the band). Components that can render nothing (`ProductSlot`, `RelatedArticles`,
  `TagList`) take a `class` prop instead of a wrapper.
- **The tokens are measured:** `--color-muted` is 4.26:1 on the tint, so `body` remaps it to `--jnl-muted` (~5.8:1).
  Coral is 4.18:1 on bordeaux, so the accent tone maps accent and eyebrow to white. Secondary text on dark tones is
  white at 0.8. The dark-theme tint takes 20 % primary. White buttons on navy/ink are coral with
  `--color-surface-ink` text.
- **Dark tones never remap `--color-primary`** (slug covers draw with it).
- White stays on purpose for the print sheet and shared floating overlays (`--color-card` at body level).
- `src/__tests__/bands.test.ts` pins it.

## No shadows (2026-12-11)

- The journal draws **no shadow**: no hard offset on boxes, controls, mosaics or overlays, no inset on fields, none in
  the print view. Bands and 1 px seams separate the blocks; hover answers with colour.
- tds-shared's `--tds-shadow-hard*` / `--tds-shadow-inset*` are set to `none !important` on every element in
  `styles/global/shadows.css` (the kit re-declares them on dark tones and filled buttons, where an inherited value
  never reaches); the kit's hover lift and press translate are switched off there too.
- Don't add a `drop-shadow` or a `box-shadow` with an offset. `src/__tests__/article-page.test.ts` pins it.

## Posts are books

Every post card, list row, "Für dich" tile and the hero cover carries `book book--1…5` (`src/lib/book.ts`): a spine and
a page block whose thickness follows `readingMinutes` (blog-cms ≥ 0.3.0). The page block is drawn as 1 px paper/edge
lines (box-shadow as a drawing tool, no cast shadow behind it). Book grids are `.jnl-shelf` (real gaps, at most three a row). Without a length: neutral level 2 and
no label, never an invented page count.

## Fluid layout

- **One shell, one token:** every page container is `.tds-shell`; the blog sets `--tds-shell-max: 120rem` (shared
  default 90rem), plus `--tds-shell-wide` and `--tds-rail`. Not in `surfaces/blog.css` (the tools site shares it).
  1920 and 2560 px render identically by design.
- **The card grid has no breakpoint:** `.tds-grid-auto` (auto-fill, `--tds-grid-min`); `.tds-grid-roomy` (22rem floor);
  `.grid-span-all` for a lead item.
- **The card is a container-query component, and the container is the slot.** `.post-card-slot` declares
  `container-type: inline-size`; `.post-card` responds. An element can never respond to its own `container-type`.
  Above 34rem of slot width the card goes cover-beside-text.
- **Never wrap a `PostCard` in a flex item** (size containment makes `max-content` zero; it collapses invisibly).
- **`container-type` must never land on `body`, `.with-sidebar`, `.article-shell`, `.brand-header` or `.print-shell`**
  (containment makes them containing blocks for fixed descendants).
- **The article shell reserves its rails** (`.with-sidebar` margin, `.article-shell.has-toc` padding); the column
  centres in what's left. No `left` offsets, no `100vw`.
- **Headings are fluid** (`.page-title` = `clamp(2.25rem, 1.75rem + 2.2vw, 4rem)`).
- `src/__tests__/layout.test.ts` pins all of this.

## Header, phone and account

- **The phone is an app** (tds-shared ≥ 0.47): `AppChrome.astro` renders a bottom tab bar (Start · Themen · Suche ·
  [Inhalt on articles] · Mehr), one sheet per tab (`tds-shared/app`, `styles/app-shell.css`). No hamburger, no top bar;
  the header is the page's first line (navy with a light logo over `.hero-stage`, via `body:has(.hero-stage)`) and tucks
  away while reading (`mountAppHeader`). "Themen" lists taxonomy only; sibling sites live under "Mehr".
  `header.test.ts` pins this.
  - **The tab bar owns `--tds-tabbar-lane`**; anything fixed at the bottom must add it.
  - **"Mehr" holds the settings** (theme, language; on articles text size, focus mode, print). Theme, language, text
    size, sidebar and TOC state go through `tds-shared/prefs` (cookie on `.tracht-digital.de` + account sync); focus
    mode stays per device. Pre-paint restores read `window.__tdsPrefs` first, old `tds-blog-*` keys as fallback.
  - **PWA:** prerendered `manifest.webmanifest.ts` and `sw.js.ts`; `/offline` and `/en/offline` list the last 30 kept
    articles. Icons in `public/app-icons/`, never `/icons/`: Apache serves that path from its own folder.
- **Language switch:** `.tds-lang-toggle` from tds-shared (`JournalHeader`, `ArticleSidebar`) and the phone's
  language row take `langHrefs` from `Layout.astro`: this page and its twin (an article's other language), or the
  other home where a page has no twin.
- **Account menu:** `AccountMenu` from `tds-shared/components`.
  - **Signed out it renders nothing** (the bar already has a contact CTA).
  - Mounted outside the `hidden lg:flex` cluster; utilities on the wrapper `<div>`, never on `<AccountMenu>`.
  - Signing out reloads the page. `ArticleSidebar` gets no second one.
  - The `blog` install profile publishes `loginUrl`; fallback `https://auth.tracht-digital.de`.
- **`.nav-search` must not declare `display`** in `global.css` (unlayered CSS beats `.hidden` from
  `@layer utilities`); `hidden lg:flex` on the element supplies it.
- **Tools promo** (`ToolsPromo.astro`): the bordeaux band after the grid; links white and underlined;
  origin from `TOOLS_URL` (`lib/nav.ts`). The footer label is "Werkzeuge" / "Tools" (most tools aren't free).
- **Guest authors** (`GuestAuthorPromo.astro`, 2026-12-11): the navy band after the tools promo; asks for a topic by
  mail to `siteConfig.email`. Both bands share their type in `styles/global/promo-band.css`.
- Favicon: `public/favicon.png`, the shared logomark.
- A layout script prefixes the tab title with the visible section name.

## No React for chrome (#27)

Theme toggles and the footer's consent link are plain DOM from `tds-shared/dom`, wired once by the
script in `Layout.astro`. `AccountMenu`, `ConsentBanner` and `LiveChatCta` use `client:when` (registered in
`astro.config.mjs`, typed in `src/client-directives.d.ts`), so an article loads React only when one of them
is needed or the reader scrolls to the newsletter form. Don't put a new React island on every page.

## No decorative motion

Removed for good: scroll reveal (and the `html.js` flag), the 404's looping animations, the hero's auto-rotation
(WCAG 2.2.2), card hover lift and arrow nudges, the category rail's width transition.

| Kept | Because |
|---|---|
| Colour / border / opacity transitions on hover and focus | Affordance |
| Nav underline (`scaleX`), dropdown caret, section chevron | They encode state |
| Mobile menu slide | Spatial |
| Disclosure `grid-template-rows` | Ties the panel to its control |
| Carousel track transform | Response to a deliberate action; dropped under reduced motion |
| tds-shared's `tds-spin`, `tds-skeleton-pulse`, `tds-toast-in`, `tds-modal-in`, … | Loading or outcome |
| Cross-page fade (`page-transitions.css`) | Replaces the white flash; opacity only |
| Index filter and newsletter confirmation (`transitionUpdate`) | They report a result; native View Transitions, no animation library |
| tds-shared 0.65 quality-of-life layer: press dip on controls, growing `<details>`, eased link colour, `:target` heading flash (`tds-target-flash`) | Answers the reader's own press, open or TOC jump; nothing moves unprompted |
| Holiday seasons (`tds-season-*`, see below) | Asked for (2026-12-22): the landing page's seasonal themes on the blog too. Only in a season's days, never under reduced motion or the motion switch |

## Holiday seasons (tds-shared `./seasons`, 2026-12-22)

Christmas 1–26 Dec, New Year 27 Dec–6 Jan, Easter Good Friday–Easter Monday, Halloween 24–31 Oct, by the visitor's
own date (`seasonBootScript()` inline in `<head>`, not on bare pages; the cache never carries a season). Preview:
`?season=weihnachten|jahreswechsel|ostern|halloween`, `?season=aus`. Everything comes from tds-shared
(`styles/seasons.css`, the markup functions); `styles/global/seasons.css` only places it.

- **The particles live in the navy hero** (`HeroSlider`: a local scene with a visitor in the sky, behind
  `.hero-season__content`), because every band is opaque and a scene under the page would never show. On navy the
  bats fly orange (`--tds-season-bat`).
- **Article pages stay calm:** only the hat on the wordmark (header and sidebar) and the footer's top edge.
- The magic word (`mountSeasonEggs()`) never collides with the `f` focus shortcut; print hides all of it.
- **A press in the season** (`mountSeasonPress`, also `.more-cta`, tds-shared ≥ 0.68.16, asked for: themed
  animations on a press): a click on a button fills it briefly with the season's particles, behind its label and
  clipped to its shape, so text stays in front. Hat and footer edge lie behind their host's letters.
- `src/__tests__/seasons.test.ts` pins the wiring.
**Hidden figures** (2026-12-22, asked for: other figures on every site): tds-shared `mountSeasonFinds` in `Layout.astro`
puts the blog's two figures (gingerbread and candy cane, horseshoe and party hat, egg and carrot, cat and spider) into the
places `lib/seasonFinds.ts` lists: the article's end, the tools and guest-author bands, the RSS page. Hosts never clip and
are never links; `seasonFinds.test.ts` holds that every place is marked once.


Regression check on the built bundle:
`npm run build && cat dist/_astro/*.css | grep -o "animation:[^;}]*" | sort -u`. Anything not prefixed `tds-` is new
decoration. `npm run type-check` doesn't parse CSS.
