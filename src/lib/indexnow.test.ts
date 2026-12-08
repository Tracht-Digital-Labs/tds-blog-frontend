// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("../../public/", import.meta.url));

describe("IndexNow key file", () => {
  it("is exactly one public/<32 hex>.txt that contains its own name", () => {
    const keys = readdirSync(publicDir).filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
    expect(keys).toHaveLength(1);
    expect(readFileSync(publicDir + keys[0], "utf8").trim()).toBe(keys[0].slice(0, -4));
  });
});
