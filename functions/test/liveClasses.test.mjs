// A functions/src/liveClasses.ts tesztjei. Futtatás: cd functions && npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const l = require('../lib/liveClasses.js');

test('parseSessionIds: csak YYYY-MM-DD, egyedi, rendezett, max 40', () => {
  assert.deepEqual(l.parseSessionIds(['2027-01-14', '2027-01-12', '2027-01-12']), ['2027-01-12', '2027-01-14']);
  for (const bad of [[], null, 'x', ['2027-1-12'], ['../x'], Array(41).fill('2027-01-12')]) {
    assert.equal(l.parseSessionIds(bad), null, JSON.stringify(bad));
  }
});

test('readPrices: hibás értéknél az alapár', () => {
  assert.deepEqual(l.readPrices({ priceSingle: 3000, priceWeek: 5000, priceFull: 69000 }), { priceSingle: 3000, priceWeek: 5000, priceFull: 69000 });
  assert.deepEqual(l.readPrices({ priceSingle: -1, priceWeek: 'x', priceFull: 1e9 }), l.DEFAULT_LIVE_PRICES);
  assert.deepEqual(l.readPrices(undefined), l.DEFAULT_LIVE_PRICES);
});

test('priceSelection: pár, egyedi, teljes csomag', () => {
  const p = l.DEFAULT_LIVE_PRICES;
  const all = Array.from({ length: 32 }, (_, i) => ({ id: `s${i}`, week: Math.floor(i / 2) + 1 }));
  assert.equal(l.priceSelection([all[0], all[1]], all, p).total, 5000);
  assert.equal(l.priceSelection([all[0], all[2]], all, p).total, 6000);
  assert.equal(l.priceSelection(all, all, p).total, 69000);
});

test('buildIcs: eseményenként VEVENT, UTC időpont, CRLF, 75 oktetes sorok', () => {
  const ms = Date.parse('2027-01-12T17:00:00+01:00');
  const ics = l.buildIcs([{ id: '2027-01-12', title: 'Halmazok és logika – elmélet', startsAtMs: ms, durationMin: 60 }], 'https://meet.google.com/abc-defg-hij', 0);
  assert.match(ics, /DTSTART:20270112T160000Z\r\n/);
  assert.match(ics, /DTEND:20270112T170000Z\r\n/);
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 1);
  assert.ok(ics.split('\r\n').every((line) => Buffer.byteLength(line, 'utf8') <= 75));
  assert.ok(!/[^\r]\n/.test(ics));
});

test('buildConfirmationHtml: magyar idő, Meet-gomb, HTML-escape', () => {
  const ms = Date.parse('2027-03-30T17:00:00+02:00');
  const html = l.buildConfirmationHtml({ name: '<b>Anna</b>', sessions: [{ id: '2027-03-30', title: 'Trig', startsAtMs: ms, durationMin: 60 }], total: 3000, meetLink: 'https://meet.google.com/x', attachedPdfIds: [] });
  assert.ok(html.includes('17:00'));
  assert.ok(html.includes('&lt;b&gt;Anna'));
  assert.ok(html.includes('https://meet.google.com/x') && !html.includes('Ajándékod'));
  assert.ok(l.buildConfirmationHtml({ name: 'A', sessions: [], total: 69000, meetLink: null, attachedPdfIds: [], fullPackage: true }).includes('középszintű online érettségi felkészítőt'));
  assert.ok(html.includes('3 000 Ft') || html.includes('3000 Ft'));
});

test('reminderDue: 24 órás, 1 órás, és semmi', () => {
  const start = Date.parse('2027-01-12T17:00:00+01:00');
  const H = 3600_000;
  const none = { r24: false, r1: false };
  assert.equal(l.reminderDue(start, start - 30 * H, none), null);
  assert.equal(l.reminderDue(start, start - 23 * H, none), '24h');
  assert.equal(l.reminderDue(start, start - 23 * H, { r24: true, r1: false }), null);
  assert.equal(l.reminderDue(start, start - 70 * 60_000, { r24: true, r1: false }), '1h');
  assert.equal(l.reminderDue(start, start - 30 * 60_000, { r24: false, r1: false }), '1h');
  assert.equal(l.reminderDue(start, start - 30 * 60_000, { r24: true, r1: true }), null);
  assert.equal(l.reminderDue(start, start + 10 * 60_000, none), null);
});

test('admin-levelek: tárgy és escape', () => {
  const s = { id: '2027-01-12', title: 'Halmazok', startsAtMs: Date.parse('2027-01-12T17:00:00+01:00'), durationMin: 60 };
  assert.match(l.noticeSubject('material', s, ''), /anyaga: Halmazok/);
  assert.equal(l.noticeSubject('custom', null, '  Szia  '), 'Szia');
  const html = l.buildNoticeHtml({ kind: 'custom', session: null, message: '<script>\nx', meetLink: null });
  assert.ok(html.includes('&lt;script&gt;<br/>x'));
  assert.deepEqual(l.chunk([1, 2, 3], 2), [[1, 2], [3]]);
});
