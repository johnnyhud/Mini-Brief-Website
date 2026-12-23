import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { POST } from "../app/api/crm-lead/route.ts";

const valid = {
  intent: "walkthrough",
  name: "Sam Lee",
  email: "sam@example.com",
  shopName: "Example Prints",
  currentSetup: "Printavo",
  notes: "Mornings",
  website: "",
};

let sent: Array<Record<string, unknown>> = [];
let resendStatus: number[] = [];
let ip = 0;

function post(body: unknown, from = `10.0.0.${++ip}`) {
  return POST(
    new Request("http://localhost/api/crm-lead", {
      method: "POST",
      headers: { "x-forwarded-for": from },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  sent = [];
  resendStatus = [];
  process.env.RESEND_API_KEY = "test-key";
  delete process.env.RESEND_FROM_EMAIL;
  mock.method(console, "error", () => {});
  mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "https://api.resend.com/emails");
    sent.push(JSON.parse(init.body as string));
    return new Response("{}", { status: resendStatus.shift() ?? 200 });
  });
});
afterEach(() => mock.restoreAll());

test("sends the lead to Michael and a confirmation to the sender", async () => {
  const res = await post(valid);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  const [lead, confirmation] = sent;
  assert.equal(sent.length, 2);
  assert.equal(lead.from, "MiniBrief <hello@mail.minibrief.app>");
  assert.deepEqual(lead.to, ["michael@minibrief.app"]);
  assert.equal(lead.reply_to, "sam@example.com");
  assert.equal(lead.subject, "[MiniBrief CRM Walkthrough] Example Prints");
  for (const value of ["Sam Lee", "sam@example.com", "Example Prints", "Printavo", "Mornings"]) {
    assert.ok((lead.text as string).includes(value), value);
  }
  assert.deepEqual(confirmation.to, ["sam@example.com"]);
  assert.equal(confirmation.reply_to, "michael@minibrief.app");
  assert.equal(confirmation.subject, "Got your MiniBrief CRM request");
});

test("a Founding Shop application has its own subject, kept to one line", async () => {
  await post({ ...valid, intent: "founding_shop", shopName: "Example\r\nPrints" });
  assert.equal(sent[0].subject, "[Founding Shop Application] Example Prints");
});

test("the confirmation does not echo a name that is not a name", async () => {
  await post({ ...valid, name: "https://spam.example buy now" });
  assert.match(sent[1].text as string, /^Hi there,/);
});

test("a filled honeypot reports success and sends nothing", async () => {
  const res = await post({ ...valid, website: "https://spam.example" });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 0);
});

test("invalid input is a 400 with a message", async () => {
  const bad = [
    { ...valid, name: " " },
    { ...valid, email: "sam@example" },
    { ...valid, shopName: "" },
    { ...valid, intent: "other" },
    null,
    "not json",
  ];
  for (const body of bad) {
    const res = await post(body);
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.ok((await res.json()).error);
  }
  assert.equal(sent.length, 0);
});

test("the sixth request from one IP in the window is a 429", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await post(valid, "10.1.1.1")).status, 200);
  assert.equal((await post(valid, "10.1.1.1")).status, 429);
  assert.equal((await post(valid, "10.1.1.2")).status, 200);
});

test("a missing key is a 500 and a failed lead email a 502", async () => {
  delete process.env.RESEND_API_KEY;
  const res = await post(valid);
  assert.equal(res.status, 500);
  assert.match((await res.json()).error, /RESEND_API_KEY/);
  process.env.RESEND_API_KEY = "test-key";
  resendStatus = [500];
  assert.equal((await post(valid)).status, 502);
  assert.equal(sent.length, 1);
});

test("a failed confirmation still counts as sent", async () => {
  resendStatus = [200, 500];
  assert.equal((await post(valid)).status, 200);
});
