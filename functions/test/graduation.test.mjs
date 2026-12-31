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
  const html = m.buildGraduationMail({ name: '<b>X</b>', amount: 11990, validUntilMs: Date.UTC(2028, 11, 31, 22, 59, 59), refundUntilMs: Date.UTC(2027, 0, 26, 22, 59, 59) });
  assert.ok(html.includes('2027. január 26. végéig') && !html.includes('elállási'));
  assert.ok(m.buildGraduationRefundMail({ name: '<i>', amount: 11990, stornoId: 'E-1' }).includes('E-1'));
  assert.ok(!html.includes('<b>X</b>') && html.includes('2028. december 31.'));
});

test('visszakérés határideje: a 14. nap vége, óraátállításkor is', () => {
  assert.equal(g.refundDeadlineMs(Date.UTC(2027, 0, 12, 10)), Date.UTC(2027, 0, 26, 22, 59, 59));
  assert.equal(g.refundDeadlineMs(Date.UTC(2027, 5, 1, 22, 30)), Date.UTC(2027, 5, 16, 21, 59, 59)); // Budapesten már jún. 2.
  assert.equal(g.refundDeadlineMs(Date.UTC(2027, 2, 20, 10)), Date.UTC(2027, 3, 3, 21, 59, 59)); // közben nyári időszámítás
});

test('visszakérés állapota', () => {
  const at = Date.UTC(2027, 0, 12, 10);
  const s = { kind: 'purchase', validUntilMs: 9e12, purchasedAtMs: at };
  const end = g.refundDeadlineMs(at);
  assert.equal(g.purchaseRefundState({ a: s }, end).state, 'open');
  assert.equal(g.purchaseRefundState({ a: s }, end + 1), null);
  assert.equal(g.purchaseRefundState({ a: { ...s, refundRequestedAtMs: at } }, end + 1).state, 'requested');
  assert.equal(g.purchaseRefundState({ a: { ...s, revoked: true } }, at), null);
  assert.equal(g.purchaseRefundState({ a: { kind: 'live_package', validUntilMs: 9e12 }, b: { kind: 'admin', validUntilMs: 9e12 } }, at), null);
  assert.equal(g.purchaseRefundState({ r: { ...s, revoked: true }, uj: s }, at).key, 'uj');
  assert.equal(g.purchaseRefundState(undefined), null);
});
