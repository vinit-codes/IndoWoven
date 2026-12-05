const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { test, after } = require("node:test");

// Compile only the pure TypeScript data modules so these tests need no extra runner.
const compiled = mkdtempSync(path.join(tmpdir(), "indowoven-buyer-tests-"));
after(() => rmSync(compiled, { recursive: true, force: true }));
execFileSync(process.execPath, [
  require.resolve("typescript/bin/tsc"),
  "--module",
  "commonjs",
  "--target",
  "es2022",
  "--strict",
  "--skipLibCheck",
  "--outDir",
  compiled,
  "lib/manufacturing-brief.ts",
  "lib/public-routes.ts",
  "lib/analytics.ts",
  "lib/whatsapp-enquiry.ts",
]);
const brief = require(path.join(compiled, "manufacturing-brief.js"));
const { safeReferrer, acquisitionParameters } = require(
  path.join(compiled, "analytics.js"),
);
const { publicPages } = require(path.join(compiled, "public-routes.js"));
const { buyerResources, editableResource } = require(
  path.join(compiled, "buyer-resources.js"),
);
const { knownWalletIds } = require(path.join(compiled, "wallets.js"));
const { contact } = require(path.join(compiled, "site.js"));
const { whatsappEnquiryMessage, whatsappPrefillUrl, whatsappPrefillLimit } =
  require(path.join(compiled, "whatsapp-enquiry.js"));

test("stored shortlist data accepts unique current model identifiers only", () => {
  assert.deepEqual(knownWalletIds(null), []);
  assert.deepEqual(knownWalletIds({ id: "d1" }), []);
  assert.deepEqual(knownWalletIds(["d3", "d1", {}, "d999", "d3", "D2"]), [
    "d3",
    "d1",
  ]);
});

test("brief supports custom references, material advice and unknown values", () => {
  const request = brief.emptyBrief([], "help-me-choose");
  request.recommendation = true;
  request.fields.reference = "My fold design\nPrototype sketch";
  const output = brief.formatBrief(
    brief.makeBriefSections(request),
    "5 December 2026",
  );
  assert.match(output, /Generated 5 December 2026 · Format v1\.0/);
  assert.match(output, /Catalogue models \[Confirm\]: To be agreed/);
  assert.match(
    output,
    /Custom design reference or description \[Requirement\]: My fold design\n  Prototype sketch/,
  );
  assert.match(output, /Leather preference \[Recommend\]: Help me choose/);
  assert.match(output, /Estimated total units \[Confirm\]: To be agreed/);
  assert.match(output, /Manufacturer|manufacturer/);
});

test("model-by-model quantities remain separate and conflicts block review", () => {
  const request = brief.emptyBrief(["d1", "d4"], "");
  request.total = "500";
  request.quantities = { d1: "150", d4: "240", d5: "1000001" };
  assert.match(brief.quantityIssue(request), /disagree/);
  request.quantities.d4 = "350";
  assert.equal(brief.quantityIssue(request), "");
  const output = brief.formatBrief(
    brief.makeBriefSections(request),
    "5 December 2026",
  );
  assert.match(output, /D1 estimated units \[Preference\]: 150/);
  assert.match(output, /D4 estimated units \[Preference\]: 350/);
  assert.doesNotMatch(output, /1000001/);
  for (const input of ["0", "-4", "1.2", "1e5", "10000001", "letters"]) {
    assert.equal(brief.quantityValue(input), undefined, input);
  }
});

test("brief input is bounded and keeps line breaks", () => {
  assert.equal(brief.briefText("notes", "a\u0000b\r\nc"), "ab\nc");
  assert.equal(brief.briefText("notes", "z".repeat(1700)).length, 1500);
});

test("unbranded clears mark details and choosing a method re-enables branding", () => {
  const request = brief.withBrandingMethod(brief.emptyBrief(["d1"], ""), "Foil stamping");
  request.fields.logoPlacement = "Exterior corner";
  request.fields.packaging = "Individually labelled sleeve";
  request.artwork = "ready";

  const unbranded = brief.withLogoRequirement(request, "not-needed");
  const format = (input) => brief.formatBrief(brief.makeBriefSections(input), "6 December 2026");
  assert.equal(unbranded.fields.logoMethod, "");
  assert.equal(unbranded.fields.logoPlacement, "");
  assert.equal(unbranded.artwork, "");
  assert.match(format(unbranded), /Logo requirement \[Requirement\]: Unbranded/);
  assert.match(format(unbranded), /Individually labelled sleeve/);
  assert.doesNotMatch(format({ ...request, logo: "not-needed" }), /Foil stamping|Exterior corner|Artwork available/);
  const branded = brief.withBrandingMethod(unbranded, "Blind deboss");
  assert.equal(branded.logo, "required");
  assert.match(format(branded), /Brand mark requested/);
  assert.match(format(branded), /Blind deboss/);
});

test("standard WhatsApp enquiry includes entered fields and encodes them at the shared destination", () => {
  const fields = new FormData();
  for (const [name, value] of Object.entries({
    from_name: "Zoë D’Silva", company: "A & B", from_email: "zoe+buyer@example.test",
    phone: "+91 555 0123", destination: "Côte d’Ivoire", buyer_type: "Brand",
    wallet_model: "d4", request_type: "sample", colour: "Café noir",
    material: "Soft leather", branding: "Blind deboss", packaging: "Paper sleeve",
    website: "https://example.test/a?one=1&two=2", delivery: "2027-02-10",
    requirements: "Line one\nAdd 10% extra 🔎",
  })) fields.set(name, value);

  const message = whatsappEnquiryMessage(fields);
  for (const [, value] of fields) {
    if (value === "d4" || value === "sample") continue;
    assert.ok(message.includes(value), value);
  }
  assert.match(message, /Wallet model: D4 Structured Bifold/);
  assert.match(message, /Enquiry type: Sample request/);
  assert.match(message, /Estimated quantity: To be agreed/);
  const url = new URL(whatsappPrefillUrl(message));
  assert.equal(url.origin + url.pathname, contact.whatsapp);
  assert.equal(url.pathname, "/" + contact.phone.slice(1));
  assert.equal(url.searchParams.get("text"), message);
  const minimal = whatsappEnquiryMessage(new FormData());
  assert.match(minimal, /Still deciding/);
  assert.doesNotMatch(minimal, /Phone:|Customization Preferences|Additional Requirements/);
});

test("WhatsApp includes one exact copy of the reviewed brief and uses full-text fallback for long messages", () => {
  const fields = new FormData();
  fields.set("from_name", "Buyer");
  fields.set("from_email", "buyer@example.test");
  const request = brief.emptyBrief(["d1", "d4"], "full-grain");
  request.fields.destination = "Canada";
  request.fields.packaging = "Paper sleeve";
  request.quantities = { d1: "150", d4: "350" };
  const reviewed = brief.formatBrief(brief.makeBriefSections(request), "6 December 2026");
  const message = whatsappEnquiryMessage(fields, reviewed);
  assert.ok(message.includes(reviewed));
  assert.equal(message.split(reviewed).length, 2);
  assert.equal(message.match(/Canada/g).length, 1);
  assert.match(message, /D4 estimated units \[Preference\]: 350/);
  assert.ok(whatsappPrefillUrl(message));
  const longBrief = reviewed + "\n" + "暮色🧵".repeat(150) + "\nEnd marker";
  const longMessage = whatsappEnquiryMessage(fields, longBrief);
  assert.ok(longMessage.includes(longBrief));
  assert.ok(longMessage.includes("End marker"));
  assert.ok(longMessage.length < whatsappPrefillLimit);
  assert.equal(whatsappPrefillUrl(longMessage), null);
});

test("acquisition context strips sensitive URLs and accepts only approved campaign values", () => {
  const origin = "https://www.indowoven.in";
  assert.equal(
    safeReferrer(
      "https://linkedin.com/private/name?q=user@example.test#fragment",
      origin,
      [],
    ),
    "https://linkedin.com",
  );
  assert.equal(
    safeReferrer(origin + "/products?email=user@example.test", origin, [
      "/products",
    ]),
    origin + "/products",
  );
  assert.equal(
    safeReferrer(origin + "/unknown/private", origin, ["/products"]),
    origin + "/",
  );
  assert.equal(safeReferrer("javascript:alert(1)", origin, []), "");
  assert.deepEqual(
    acquisitionParameters(
      "?utm_source=LinkedIn&utm_medium=social&utm_campaign=secret",
    ),
    { campaign_source: "linkedin", campaign_medium: "social" },
  );
  assert.deepEqual(
    acquisitionParameters("?utm_source=user@example.test&utm_medium=social"),
    {},
  );
});

test("public route inventory includes the new tools and excludes drafts and downloads", () => {
  const names = publicPages().map(({ path }) => path);
  assert.equal(names.length, new Set(names).size);
  for (const route of [
    "/products/compare",
    "/tools/wallet-spec-builder",
    "/materials",
    "/insights/bifold-vs-trifold-wallets",
  ])
    assert(names.includes(route), route);
  assert(
    !names.some(
      (route) =>
        route.endsWith("/download") ||
        route.includes("moq-guide") ||
        route.includes("?"),
    ),
  );
});

test("editable buyer resources carry instructions, decision space and supplier confirmation", () => {
  assert.equal(buyerResources.length, 4);
  for (const resource of buyerResources) {
    const text = editableResource(resource);
    assert.match(text, /INDOWOVEN \| BUYER RESOURCES/);
    assert.match(text, /Template v1\.1/);
    assert.match(text, /MANUFACTURER CONFIRMATION/);
    assert.match(text, /Decision \/ observations/);
  }
});
