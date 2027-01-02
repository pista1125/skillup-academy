import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const t = createRequire(import.meta.url)('../lib/tacito.js');

const input = {
  reference: 'cs_live_1', livemode: true, paidAtMs: Date.UTC(2027, 0, 2, 23, 30), buyerName: 'Kiss Anna', buyerEmail: 'a@example.com',
  address: { line1: 'Fő utca 2.', line2: null, city: 'Pécs', postal_code: '7621', country: 'HU' }, itemLabel: 'Felkészítő', unit: 'db', amount: 11990,
};

/** Hálózat nélküli ál-API: sorban adja a válaszokat, és feljegyzi a hívásokat. */
function api(...replies) {
  const calls = [];
  const fetchFn = async (url, init) => {
    calls.push({ url, method: init.method, key: init.headers['Idempotency-Key'], body: init.body && JSON.parse(init.body) });
    const r = replies.shift();
    if (r instanceof Error) throw r;
    return new Response(JSON.stringify(r[1]), { status: r[0] });
  };
  return { calls, o: { apiKey: 'x', fetchFn, sleep: async () => {} } };
}
const issued = [200, { id: 'i1', invoice_number: '2026-000001' }];
const detail = [200, { public_url: 'https://tacito.hu/p/abc' }];

test('éles fizetés: piszkozat, kiállítás fizetettként, link', async () => {
  const { calls, o } = api([201, { id: 'i1' }], issued, detail);
  assert.deepEqual(await t.issueTacitoInvoice(o, input), { success: true, invoiceId: '2026-000001', tacitoId: 'i1', invoiceUrl: 'https://tacito.hu/p/abc' });
  assert.deepEqual(calls.map((c) => c.key), ['diakzona:cs_live_1:create', 'diakzona:cs_live_1:issue', undefined]);
  assert.equal(calls[0].body.lines[0].vat_rate, 'AAM');
  assert.equal(calls[0].body.performance_date, '2027-01-03'); // budapesti nap
  assert.deepEqual(calls[1].body, { send_email: false, mark_paid: true, expected_gross_total: 11990 });
});

test('Stripe-tesztfizetés vagy hiányzó kulcs: egyetlen hívás sem megy ki', async () => {
  const { calls, o } = api();
  assert.equal((await t.issueTacitoInvoice(o, { ...input, livemode: false })).skipped, true);
  assert.equal((await t.issueTacitoInvoice({ ...o, apiKey: undefined }, input)).success, false);
  assert.equal(calls.length, 0);
});

test('átmeneti hiba után ugyanazzal a kulccsal és tartalommal ismétel', async () => {
  const { calls, o } = api([201, { id: 'i1' }], new Error('timeout'), issued, detail);
  assert.equal((await t.issueTacitoInvoice(o, input)).success, true);
  assert.equal(calls[1].key, calls[2].key);
  assert.deepEqual(calls[1].body, calls[2].body);
});

test('tartós és végleges hiba megkülönböztetése', async () => {
  const a = api([503, {}], [503, {}]);
  assert.equal((await t.issueTacitoInvoice(a.o, input)).retryable, true);
  const b = api([422, { message: 'hibás', errors: { buyer: ['x'] } }]);
  const r = await t.issueTacitoInvoice(b.o, input);
  assert.equal(r.retryable, false);
  assert.match(r.error, /422: hibás.*buyer/);
  assert.equal(b.calls.length, 1);
});

test('hiányzó címmel nem állít ki számlát', async () => {
  const { calls, o } = api();
  assert.match((await t.issueTacitoInvoice(o, { ...input, address: undefined })).error, /cím/);
  assert.equal(calls.length, 0);
});

test('a link hibája nem rontja el a kiállított számlát', async () => {
  const { o } = api([201, { id: 'i1' }], issued, [404, {}]);
  const r = await t.issueTacitoInvoice(o, input);
  assert.equal(r.success, true);
  assert.equal(r.invoiceUrl, undefined);
});

test('sztornó: piszkozat és kiállítás külön kulccsal', async () => {
  const { calls, o } = api([201, { id: 's1' }], [200, { id: 's1', invoice_number: '2026-000002' }], detail);
  assert.equal((await t.stornoTacitoInvoice(o, 'i1', 'cs_live_1')).invoiceId, '2026-000002');
  assert.deepEqual(calls.slice(0, 2).map((c) => c.key), ['diakzona:cs_live_1:storno', 'diakzona:cs_live_1:storno-issue']);
  assert.match(calls[1].url, /\/invoices\/s1\/issue$/);
});
