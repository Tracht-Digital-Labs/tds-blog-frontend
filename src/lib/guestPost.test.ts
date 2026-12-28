import { describe, expect, it } from "vitest";
import { EMPTY_FIELDS, RULES, STEPS, buildApplication, type GuestPostFields } from "./guestPost";

const complete: GuestPostFields = {
  ...EMPTY_FIELDS,
  name: "Erika Muster",
  email: "erika@example.org",
  website: "https://example.org",
  topic: "E-Rechnung im Handwerk",
  summary: "Was Handwerksbetriebe seit 2025 beim Empfang von E-Rechnungen beachten müssen.",
  consent: true,
};

describe("buildApplication", () => {
  it("puts the topic into the subject, so the inbox list shows it", () => {
    const result = buildApplication(complete, "de");
    expect(result.ok && result.payload.subject).toBe("Gastbeitrag: E-Rechnung im Handwerk");
    // The inbox confirms in this language.
    expect(result.ok && result.payload.lang).toBe("de");
  });

  it("carries website and writing sample in the message, because the inbox has no fields for them", () => {
    const result = buildApplication({ ...complete, sample: "https://example.org/artikel" }, "de");
    if (!result.ok) throw new Error("expected a valid application");
    expect(result.payload.message).toContain("Website: https://example.org");
    expect(result.payload.message).toContain("Arbeitsprobe: https://example.org/artikel");
    expect(result.payload.message).toContain(complete.summary);
  });

  it("leaves out empty optional lines", () => {
    const result = buildApplication({ ...complete, website: "" }, "en");
    if (!result.ok) throw new Error("expected a valid application");
    expect(result.payload.message).not.toContain("Website:");
    expect(result.payload.subject).toBe("Guest post: E-Rechnung im Handwerk");
  });

  it("names every field that fails, not only the first", () => {
    const result = buildApplication({ ...EMPTY_FIELDS }, "de");
    expect(result.ok).toBe(false);
    if (result.ok) return;
    // In form order: the form focuses the first one.
    expect(result.invalid).toEqual(["name", "email", "topic", "summary", "consent"]);
  });

  it("rejects a short summary even though the labels alone pass the schema's 20 characters", () => {
    const result = buildApplication({ ...complete, summary: "Kurz." }, "de");
    expect(result.ok === false && result.invalid).toEqual(["summary"]);
  });

  it("refuses a filled honeypot", () => {
    expect(buildApplication({ ...complete, trap: "x" }, "de").ok).toBe(false);
  });
});

describe("guest-post copy", () => {
  it("gives both languages the same rules and steps", () => {
    expect(RULES.en).toHaveLength(RULES.de.length);
    expect(STEPS.en).toHaveLength(STEPS.de.length);
  });
});
