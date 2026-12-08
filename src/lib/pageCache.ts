/**
 * The one page-cache instance this site uses.
 *
 * Both halves must share it — the middleware that stores renders and the
 * control endpoint that triggers them read the same store, the same token and
 * the same event map.
 */

import { pageCache, resolveCacheDirs } from "@tracht-digital-labs/tds-shared/cache";

import { alwaysPaths, cacheEvents, contentCache } from "./cache";
import { connection } from "./connection";

export const siteCache = pageCache({
  ...resolveCacheDirs({ logger: (m) => console.warn(`[tds-blog] ${m}`) }),
  events: cacheEvents,
  alwaysPaths,
  // The public URL a rebuild fetches from; behind Passenger the control
  // request's own origin is http://localhost, where nothing listens.
  origin: import.meta.env.SITE,
  tokenProvider: () => connection.cacheToken(),
  // Without this a rebuild re-renders whatever the process read at boot and
  // reports success.
  onInvalidate: () => contentCache.invalidate(),
  logger: (message) => console.warn(`[tds-blog] ${message}`),
});
