import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const g = createRequire(import.meta.url)('../lib/graduationAccess.js');
const m = createRequire(import.meta.url)('../lib/graduationMail.js');

test('ár: alapérték, hibás érték, meghirdetett váltás budapesti éjfélkor', () => {
  assert.deepEqual(g.readGraduationPricing(undefined), { price: 11990, nextPrice: null, nextPriceFrom: null });
  assert.equal(g.readGraduationPricing({ price: 5 }).price, 11990);
  const cfg = { price: 11990, nextPrice: 14990, nextPriceFrom: '2027-03-01' };
  assert.deepEqual(g.readGraduationPricing(cfg, Date.UTC(2027, 1, 28, 22, 59)), cfg);
  assert.equal(g.readGraduationPricing(cfg, Date.UTC(2027, 1, 28, 23, 0)).price, 14990);
});

test('lejárat: a következő év vége, budapesti évszám szerint', () => {
  const end28 = Date.UTC(2028, 11, 31, 22, 59, 59);
  assert.equal(g.graduationValidUntilMs(Date.UTC(2027, 0, 12)), end28);
  assert.equal(g.graduationValidUntilMs(Date.UTC(2026, 11, 31, 23, 30)), end28); // Budapesten már 2027
  assert.equal(g.graduationValidUntilMs(Date.UTC(2026, 11, 31, 12)), Date.UTC(2027, 11, 31, 22, 59, 59));
});

test('jogcímek: a visszavont nem számít, a többi megmarad', () => {
  assert.equal(g.latestValidUntilMs(undefined), null);
  const s = { a: { kind: 'purchase', validUntilMs: 20, revoked: true }, b: { kind: 'admin', validUntilMs: 10 } };
  assert.equal(g.latestValidUntilMs(s), 10);
  assert.equal(g.latestValidUntilMs({ a: s.a }), null);
  assert.equal(g.graduationAccessLive(10, 9), true);
  assert.equal(g.graduationAccessLive(10, 10), false);
  assert.equal(g.graduationAccessLive(null), false);
});

test('fizetős videó útvonala', () => {
  assert.equal(g.isPaidVideoPath('fizetos/erettsegi/e_03_01_oszthatosag.mp4'), true);
  for (const bad of ['videok/x.mp4', 'fizetos/erettsegi/../x.mp4', 'fizetos/erettsegi/a.pdf', 'fizetos/erettsegi/a/b.mp4', null]) assert.equal(g.isPaidVideoPath(bad), false);
});

test('levél: a név escape-elt', () => {
  const html = m.buildGraduationMail({ name: '<b>X</b>', amount: 11990, validUntilMs: Date.UTC(2028, 11, 31, 22, 59, 59) });
  assert.ok(!html.includes('<b>X</b>') && html.includes('2028. december 31.'));
});
