import test from "node:test";
import assert from "node:assert/strict";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatNPR,
  generateQuotationReference,
  safeUrl,
  sanitizePhoneForWhatsApp,
  slugify,
} from "../src/lib/utils";
import {
  inquiryCreateSchema,
  loginSchema,
  quotationCreateSchema,
  settingsSchema,
} from "../src/lib/validators";
import { DEFAULT_LOCATION, getBusinessContacts } from "../src/lib/contacts";
import { DEFAULT_LEADERS } from "../src/lib/leaders";
import { checkRateLimit } from "../src/lib/rate-limit";

test("slugify creates clean SEO slugs", () => {
  assert.equal(slugify("Aluminium Sliding Window 3-Track!"), "aluminium-sliding-window-3-track");
  assert.equal(slugify("  ACP Cladding & Railings  "), "acp-cladding-railings");
});

test("formatNPR formats Nepalese Rupees properly", () => {
  assert.equal(formatNPR(15000), "NPR 15,000");
  assert.equal(formatNPR(2500.5), "NPR 2,500.50");
  assert.equal(formatNPR(Number.NaN), "NPR 0");
});

test("buildWhatsAppUrl handles valid and unconfigured numbers", () => {
  assert.equal(buildWhatsAppUrl("", "Hello"), null);
  assert.equal(buildWhatsAppUrl("123", "Hello"), null);
  assert.equal(sanitizePhoneForWhatsApp("+977 980-000-0000"), "9779800000000");
  const url = buildWhatsAppUrl("+977 980-000-0000", "Hello Sharma Aluminium Udhyog");
  assert.ok(url?.startsWith("https://wa.me/9779800000000?text="));
});

test("safeUrl blocks javascript: and invalid URLs", () => {
  assert.equal(safeUrl("javascript:alert(1)"), null);
  assert.equal(safeUrl("https://example.com/page"), "https://example.com/page");
  assert.equal(safeUrl("/images/hero.jpg"), "/images/hero.jpg");
});

test("generateQuotationReference follows SAU-YYMMDD-XXXX format", () => {
  const ref = generateQuotationReference();
  assert.match(ref, /^SAU-\d{6}-[A-Z0-9]{4}$/);
});

test("quotationCreateSchema validates required fields and positive dimensions", () => {
  const ok = quotationCreateSchema.safeParse({
    fullName: "Ramesh Kumar",
    phone: "+9779801234567",
    email: "ramesh@example.com",
    projectLocation: "Janakpur",
    serviceCategory: "Aluminium Windows",
    width: 4.5,
    height: 5,
    quantity: 3,
    unit: "ft",
    preferredContact: "WhatsApp",
  });
  assert.equal(ok.success, true);

  const bad = quotationCreateSchema.safeParse({
    fullName: "A",
    phone: "123",
    projectLocation: "",
    serviceCategory: "",
    width: -5,
    quantity: 0,
  });
  assert.equal(bad.success, false);
});

test("inquiryCreateSchema and loginSchema reject invalid payloads", () => {
  assert.equal(loginSchema.safeParse({ email: "not-an-email", password: "123" }).success, false);
  assert.equal(
    inquiryCreateSchema.safeParse({
      name: "Test User",
      phone: "9801234567",
      subject: "Window Inquiry",
      message: "Looking for sliding windows.",
    }).success,
    true
  );
});

test("checkRateLimit blocks after max requests", () => {
  const key = `test-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, false);
});

test("settingsSchema keeps every team profile field and requires a name", () => {
  const saved = settingsSchema.safeParse({ leaders: DEFAULT_LEADERS });
  assert.equal(saved.success, true);
  assert.deepEqual(saved.data?.leaders, DEFAULT_LEADERS);
  assert.deepEqual(settingsSchema.parse({ leaders: [] }).leaders, []);

  const unnamed = settingsSchema.safeParse({ leaders: [{ ...DEFAULT_LEADERS[0], name: " " }] });
  assert.equal(unnamed.success, false);
});

test("business contacts come from the co-founders unless other numbers are entered", () => {
  const phones = ["+977-9817606222", "+977-9810038424"];
  assert.deepEqual(getBusinessContacts("", DEFAULT_LEADERS).map((c) => c.phone), phones);
  assert.deepEqual(getBusinessContacts("", []), []);
  assert.equal(getBusinessContacts("9807867734", DEFAULT_LEADERS)[0].name, "Ojit Sharma");
  const everyone = DEFAULT_LEADERS.map((leader) => ({ ...leader, businessContact: true }));
  assert.equal(getBusinessContacts("", everyone).length, 3);

  const typed = getBusinessContacts("041-520000 / 9810038424", DEFAULT_LEADERS);
  assert.deepEqual(typed.map((c) => [c.phone, c.name]), [
    ["041-520000", ""],
    ["9810038424", "Bijay Sharma"],
  ]);
  assert.equal(buildTelUrl("+977-9810038424"), "tel:+9779810038424");
});

test("settingsSchema takes the map link out of a pasted Google iframe", () => {
  const link = DEFAULT_LOCATION.googleMapsEmbedUrl;
  const snippet = `<iframe src="${link}" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>`;
  assert.equal(settingsSchema.parse({ googleMapsEmbedUrl: snippet }).googleMapsEmbedUrl, link);
  assert.equal(settingsSchema.parse({ googleMapsEmbedUrl: link }).googleMapsEmbedUrl, link);
  assert.equal(settingsSchema.parse({ googleMapsEmbedUrl: "" }).googleMapsEmbedUrl, "");
});
