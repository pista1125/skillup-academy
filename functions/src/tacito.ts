/**
 * TACITo (tacito.hu) számlázás. A kulcs éles: a kiállított számla azonnal a NAV-hoz megy, nem törölhető, csak sztornózható.
 * Minden írás állandó hivatkozást (Idempotency-Key) kap, így egy megismételt Stripe-esemény nem állít ki második számlát.
 */
const BASE_URL = 'https://tacito.hu/api/v1';
const TIMEOUT_MS = 15000;
const ATTEMPTS = 2;

export interface TacitoAddress {
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  postal_code?: string | null;
  country?: string | null;
}

export interface TacitoInvoiceInput {
  /** A fizetés állandó azonosítója (Stripe session vagy invoice id). */
  reference: string;
  /** A Stripe-objektum livemode mezője: tesztfizetésre soha nem készül valódi számla. */
  livemode: boolean;
  /** A fizetés időpontja; ez a teljesítés napja. Újrapróbáláskor is ugyanaz legyen. */
  paidAtMs: number;
  buyerName: string;
  buyerEmail: string;
  address?: TacitoAddress;
  itemLabel: string;
  unit: string;
  amount: number;
}

export interface TacitoResult {
  success: boolean;
  /** Számlaszám (ezt látja a vevő). */
  invoiceId?: string;
  /** A TACITo belső azonosítója (a sztornóhoz kell). */
  tacitoId?: string;
  invoiceUrl?: string;
  error?: string;
  /** Átmeneti hiba: ugyanazzal a hivatkozással később meg kell ismételni. */
  retryable?: boolean;
  /** Stripe-tesztfizetés: szándékosan nem készült számla. */
  skipped?: boolean;
}

export interface TacitoOptions {
  apiKey: string | undefined;
  fetchFn?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

class TacitoApiError extends Error {
  constructor(message: string, readonly retryable: boolean) {
    super(message);
  }
}

const budapestDate = (ms: number) =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' }).format(new Date(ms));

export function buildTacitoInvoice(d: TacitoInvoiceInput) {
  const street = [d.address?.line1, d.address?.line2].filter(Boolean).join(' ');
  const city = d.address?.city || '';
  if (!d.buyerName || !street || !city) throw new TacitoApiError('Hiányzó számlázási név vagy cím.', false);
  const day = budapestDate(d.paidAtMs);
  return {
    buyer: {
      name: d.buyerName,
      country_code: d.address?.country || 'HU',
      postal_code: d.address?.postal_code || '-',
      city,
      address: street,
      is_taxable_person: false,
      ...(d.buyerEmail ? { email: d.buyerEmail } : {}),
    },
    lines: [{ description: d.itemLabel, quantity: 1, unit: d.unit, unit_price_gross: d.amount, vat_rate: 'AAM' }],
    currency: 'HUF',
    payment_method: 'CARD',
    payment_provider: 'stripe',
    payment_reference: d.reference,
    performance_date: day,
    due_date: day,
    invoice_note: 'Stripe bankkártyás fizetéssel kiegyenlítve (DiákZóna Akadémia)',
  };
}

async function request(o: TacitoOptions, method: string, path: string, body?: unknown, idempotencyKey?: string): Promise<any> {
  const fetchFn = o.fetchFn || fetch;
  const sleep = o.sleep || ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  for (let attempt = 1; ; attempt++) {
    let error: TacitoApiError;
    try {
      const res = await fetchFn(`${BASE_URL}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${o.apiKey}`,
          'Content-Type': 'application/json',
          ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const data: any = await res.json().catch(() => null);
      if (res.ok && data) return data;
      const message = String(data?.message || 'ismeretlen hiba');
      const details = data?.errors ? ` ${JSON.stringify(data.errors).slice(0, 300)}` : '';
      const retryable = res.ok || res.status === 429 || res.status >= 500 || (res.status === 409 && /please retry/i.test(message));
      error = new TacitoApiError(`TACITo ${res.status}: ${message}${details}`, retryable);
    } catch (e: any) {
      error = new TacitoApiError(`TACITo hálózati hiba: ${e?.message || e}`, true);
    }
    if (!error.retryable || attempt >= ATTEMPTS) throw error;
    await sleep(1000 * attempt);
  }
}

/** A nyilvános számlalink. Ha nem kérhető le, a számla attól még érvényes, ezért itt nem dobunk hibát. */
async function publicUrl(o: TacitoOptions, id: string): Promise<string | undefined> {
  try {
    const url = (await request(o, 'GET', `/invoices/${encodeURIComponent(id)}/detail`)).public_url;
    if (typeof url !== 'string' || !url) return undefined;
    const abs = new URL(url, 'https://tacito.hu');
    return abs.protocol === 'https:' ? abs.href : undefined;
  } catch {
    return undefined;
  }
}

async function finish(o: TacitoOptions, issued: any): Promise<TacitoResult> {
  if (!issued?.invoice_number || !issued?.id) throw new TacitoApiError('A TACITo nem adott számlaszámot.', true);
  return { success: true, invoiceId: issued.invoice_number, tacitoId: issued.id, invoiceUrl: await publicUrl(o, issued.id) };
}

const failure = (e: any): TacitoResult => ({ success: false, error: e?.message || 'ismeretlen hiba', retryable: e?.retryable === true });

/** Számla létrehozása és kiállítása, fizetettként. Az e-mailt mi küldjük, nem a TACITo. */
export async function issueTacitoInvoice(o: TacitoOptions, d: TacitoInvoiceInput): Promise<TacitoResult> {
  if (!d.livemode) return { success: false, skipped: true, error: 'Stripe-tesztfizetés: nem készült számla.' };
  if (!o.apiKey) return { success: false, error: 'Hiányzó TACITO_API_KEY.' };
  const ref = `diakzona:${d.reference}`;
  try {
    const draft = await request(o, 'POST', '/invoices', buildTacitoInvoice(d), `${ref}:create`);
    const issued = await request(
      o, 'POST', `/invoices/${encodeURIComponent(draft.id)}/issue`,
      { send_email: false, mark_paid: true, expected_gross_total: d.amount },
      `${ref}:issue`,
    );
    return await finish(o, issued);
  } catch (e) {
    return failure(e);
  }
}

/** Sztornó számla egy TACITo-val kiállított számlához. */
export async function stornoTacitoInvoice(o: TacitoOptions, tacitoId: string, reference: string): Promise<TacitoResult> {
  if (!o.apiKey) return { success: false, error: 'Hiányzó TACITO_API_KEY.' };
  const ref = `diakzona:${reference}`;
  try {
    const draft = await request(o, 'POST', `/invoices/${encodeURIComponent(tacitoId)}/storno`, undefined, `${ref}:storno`);
    const issued = await request(o, 'POST', `/invoices/${encodeURIComponent(draft.id)}/issue`, { send_email: false }, `${ref}:storno-issue`);
    return await finish(o, issued);
  } catch (e) {
    return failure(e);
  }
}
