// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { primeRuntimeConfig } from "@tracht-digital-labs/tds-shared/api";
import NewsletterAction from "./NewsletterAction";
import NewsletterSignup from "./NewsletterSignup";
import { parseMailLink } from "~/lib/newsletter";

const request = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();
const answer = (status: number) => request.mockResolvedValue(new Response("{}", { status }));
const sent = () => request.mock.calls.map(([url, init]) => [url, JSON.parse(String(init.body))]);

beforeEach(() => {
  primeRuntimeConfig(null);
  request.mockReset();
  vi.stubGlobal("fetch", request);
  window.location.hash = "";
});
afterEach(cleanup);

const signUp = (lang: "de" | "en" = "de") => {
  render(<NewsletterSignup lang={lang} />);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: " a@example.org " } });
  fireEvent.submit(screen.getByRole("textbox").closest("form")!);
};

it("signs up in the page's language and asks for the confirmation", async () => {
  answer(202);
  signUp("en");
  await screen.findByText(/confirm your signup/);
  expect(sent()).toEqual([["https://api.tracht-digital.de/newsletter/subscribe", { email: "a@example.org", lang: "en", website: "" }]]);
});

it.each([
  [503, /nicht geklappt/],
  [429, /zu viele Anmeldungen/],
  [422, /prüfen Sie Ihre E-Mail-Adresse/],
])("shows a failed signup (HTTP %i) and keeps the form", async (status, text) => {
  answer(status);
  signUp();
  expect((await screen.findByRole("alert")).textContent).toMatch(text);
  expect(screen.getByRole("textbox")).toBeTruthy();
});

it("unsubscribes on the click, never on opening the link", async () => {
  answer(200);
  window.location.hash = "#unsubscribe=abc123";
  render(<NewsletterAction lang="de" />);
  const button = await screen.findByRole("button", { name: "Newsletter abbestellen" });
  expect(request).not.toHaveBeenCalled();
  fireEvent.click(button);
  await screen.findByText(/Sie sind abgemeldet/);
  expect(sent()).toEqual([["https://api.tracht-digital.de/newsletter/unsubscribe", { token: "abc123" }]]);
});

it("names an expired confirmation link", async () => {
  answer(404);
  window.location.hash = "#confirm=abc123";
  render(<NewsletterAction lang="de" />);
  fireEvent.click(await screen.findByRole("button", { name: "Anmeldung bestätigen" }));
  expect((await screen.findByRole("alert")).textContent).toContain("abgelaufen");
});

it("does not report an unreachable API as unsubscribed", async () => {
  request.mockRejectedValue(new TypeError("Failed to fetch"));
  window.location.hash = "#unsubscribe=abc123";
  render(<NewsletterAction lang="de" />);
  fireEvent.click(await screen.findByRole("button"));
  expect((await screen.findByRole("alert")).textContent).toContain("nicht geklappt");
  expect(screen.getByRole("button")).toBeTruthy();
});

it("explains how to unsubscribe without a link", async () => {
  render(<NewsletterAction lang="de" />);
  await screen.findByText(/Link am Ende einer Newsletter-E-Mail/);
  expect(parseMailLink("#main")).toBeNull();
});
