import assert from "node:assert/strict";
import { test } from "node:test";
import { faq } from "../content/faq.ts";
import { crm, footer, founding, getStarted, hero, nav } from "../content/home.ts";
import { FOUNDING_SHOP_MAILTO, WALKTHROUGH_MAILTO } from "./brand.ts";
import { PORTAL_GET_STARTED_URL, PORTAL_SIGN_IN_URL } from "./portal.ts";

const ctas: ReadonlyArray<{ label: string; href: string }> = [
  nav.signIn,
  nav.walkthrough,
  hero.primary,
  hero.secondary,
  crm.preview.cta,
  founding.primary,
  founding.secondary,
  ...footer.product.links.filter((l) => /^(https?|mailto):/.test(l.href)),
];

const labelsByHref: Record<string, readonly string[]> = {
  [PORTAL_SIGN_IN_URL]: ["Sign in"],
  [WALKTHROUGH_MAILTO]: ["Book a 15-min shop walkthrough", "Book a walkthrough", "Book a 15-min walkthrough"],
  [FOUNDING_SHOP_MAILTO]: ["Apply as a Founding Shop"],
  [`#${founding.id}`]: ["Apply as a Founding Shop"],
};

test("no CTA label in content/home.ts says free", () => {
  for (const { label } of [...ctas, getStarted]) assert.doesNotMatch(label, /\bfree\b/i, label);
});

test("no FAQ answer says free", () => {
  for (const item of faq.items) assert.doesNotMatch(item.a, /\bfree\b/i, item.q);
});

test("every CTA goes to sign in, a mailto or the Founding Shop section", () => {
  assert.equal(ctas.length, 9);
  for (const { label, href } of ctas) assert.ok(href in labelsByHref, `${label}: ${href}`);
});

test("CTA wording is consistent", () => {
  for (const { label, href } of ctas) assert.ok(labelsByHref[href].includes(label), `${label}: ${href}`);
});

test("the mailto links go to michael@minibrief.app with their subjects", () => {
  assert.equal(WALKTHROUGH_MAILTO, "mailto:michael@minibrief.app?subject=15-min%20shop%20walkthrough");
  assert.equal(FOUNDING_SHOP_MAILTO, "mailto:michael@minibrief.app?subject=Founding%20Shop%20application");
});

test("the guide and /for pages keep their Get started link", () => {
  assert.deepEqual(getStarted, { label: "Get started", href: PORTAL_GET_STARTED_URL });
});
