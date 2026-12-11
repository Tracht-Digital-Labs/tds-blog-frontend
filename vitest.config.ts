import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

/**
 * Unit-test harness for the blog's framework-agnostic logic. Astro stays
 * on `npm run type-check`; this only covers `src/lib` helpers and React
 * islands. Default env is jsdom so island tests work; pure suites don't care.
 */
/**
 * Node 25+ ships its own `localStorage` global, empty and without a backing
 * file, and it shadows jsdom's: every suite that touches storage failed with
 * "reading 'clear'" (interests, readerTools). The flag switches Node's off;
 * CI on Node 22 has no such global and gets no flag. Same fix as
 * tds-landingpage-frontend's config.
 */
const nodeMajor = Number(process.versions.node.split(".")[0]);
const execArgv = nodeMajor >= 25 ? ["--no-experimental-webstorage"] : [];

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    environment: "jsdom",
    execArgv,
  },
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
