import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
function load(path, aliases = {}) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const script = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function("require", "module", "exports", script)(
    (name) => aliases[name] ?? require(name), mod, mod.exports,
  );
  return mod.exports;
}

const helpers = load("../src/lib/form-integrations.ts");
const aliases = { "@/lib/form-integrations": helpers };
const contact = load("../src/app/api/contact/route.ts", aliases);
const newsletter = load("../src/app/api/newsletter/route.ts", aliases);
const { pageSeo } = load("../src/lib/site-url.ts");

Object.assign(process.env, {
  TECHVELIA_CRM_ORIGIN: "https://crm.example.test",
  TECHVELIA_WEBSITE_CRM_API_KEY: "fixture-crm-only",
  RESEND_NOTIFICATION_API_KEY: "fixture-mail-only",
  TECHVELIA_CONTACT_FROM: "website@example.test",
  TECHVELIA_CONTACT_TO: "team@example.test",
  RESEND_NEWSLETTER_API_KEY: "fixture-newsletter-only",
  RESEND_NEWSLETTER_SEGMENT_ID: "fixture-segment",
});

const submit = (handler, body) => handler.POST(new Request("https://www.techvelia.com/", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
}));
const inquiry = { name: "Fixture", email: "customer@example.test", company: "Fixture brand", message: "Project details" };
let calls = [];
let responses = [];
globalThis.fetch = async (url, init) => {
  calls.push({ url, init, payload: init.body && JSON.parse(init.body) });
  assert.ok(responses.length, "Unexpected outbound request");
  return responses.shift();
};

assert.equal((await submit(contact, { name: [], email: inquiry.email })).status, 400);
assert.equal(calls.length, 0);
responses = [Response.json({}, { status: 409 }), Response.json({ id: "LD-301" }), Response.json({ id: "fixture-message" })];
assert.equal((await submit(contact, inquiry)).status, 201);
assert.deepEqual(calls.map(({ url }) => url), [
  "https://crm.example.test/api/leads", "https://crm.example.test/api/leads", "https://api.resend.com/emails",
]);
assert.match(calls[0].payload.notes, /Project details/);
assert.match(calls[0].payload.notes, /customer@example.test/);
assert.equal(calls[0].init.headers.Authorization, "Bearer fixture-crm-only");
assert.equal(calls[2].payload.reply_to, inquiry.email);
assert.equal(calls[2].init.headers["Idempotency-Key"], "techvelia-website-lead-LD-301");
calls = [];
responses = [Response.json({}, { status: 503 })];
assert.equal((await submit(contact, inquiry)).status, 502);
assert.equal(calls.length, 1);
calls = [];
responses = [Response.json({ id: "LD-302" }), Response.json({}, { status: 503 })];
assert.equal((await submit(contact, inquiry)).status, 201);
assert.equal(calls.length, 2);

calls = [];
responses = [Response.json({}, { status: 404 }), Response.json({ id: "fixture-contact" })];
assert.equal((await submit(newsletter, { email: "NEW@EXAMPLE.TEST" })).status, 200);
assert.deepEqual(calls[1].payload, { email: "new@example.test", unsubscribed: false, segments: [{ id: "fixture-segment" }] });
calls = [];
responses = [Response.json({ id: "fixture-contact", unsubscribed: false }), Response.json({ id: "fixture-segment" })];
assert.equal((await submit(newsletter, { email: "existing@example.test" })).status, 200);
assert.match(calls[1].url, /fixture-contact\/segments\/fixture-segment$/);
calls = [];
responses = [Response.json({ id: "fixture-contact", unsubscribed: true })];
assert.equal((await submit(newsletter, { email: "opted-out@example.test" })).status, 422);
assert.equal(calls.length, 1);
assert.equal(pageSeo("/").alternates.canonical, "https://www.techvelia.com/");
assert.equal(pageSeo("/services/example").openGraph.url, "https://www.techvelia.com/services/example");
console.log("PASS contact save, notification request, provider failures, newsletter enrollment, opt-out and canonical URL tests");
