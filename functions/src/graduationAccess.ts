/**
 * Érettségi felkészítő – egyszeri díjas hozzáférés. Tiszta (mellékhatás nélküli) logika,
 * amelyet a Cloud Functionök ÉS a frontend (src/lib/graduationPaywall.ts) is használ,
 * hogy az ár és a lejárat a két oldalon ne térhessen el.
 *
 * Adatmodell:
 *   config/graduation          – { paywallEnabled, price, nextPrice, nextPriceFrom } (mindenki olvassa, admin írja)
 *   graduationAccess/{uid}     – { sources: { [kulcs]: GraduationSource }, validUntil } (csak function írja)
 *   graduationOrders/{session} – a Stripe-fizetések (csak function írja)
 */

export const DEFAULT_GRADUATION_PRICE = 11990;
export const DEFAULT_GRADUATION_NEXT_PRICE = 14990;
const MIN_PRICE = 1000;
const MAX_PRICE = 100_000;

export interface GraduationPricing {
  price: number;
  /** A bevezető időszak utáni ár és az első napja (ÉÉÉÉ-HH-NN); null, ha nincs meghirdetett váltás. */
  nextPrice: number | null;
  nextPriceFrom: string | null;
}

const validPrice = (v: unknown): number | null => {
  const n = typeof v === 'number' ? v : NaN;
  return Number.isInteger(n) && n >= MIN_PRICE && n <= MAX_PRICE ? n : null;
};

/** Mai dátum Budapest szerint, ÉÉÉÉ-HH-NN. */
export function budapestDay(nowMs: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(nowMs));
}

/** A most érvényes ár: a meghirdetett napon magától átvált a következő árra. */
export function readGraduationPricing(raw: Record<string, unknown> | undefined, nowMs: number = Date.now()): GraduationPricing {
  const price = validPrice(raw?.price) ?? DEFAULT_GRADUATION_PRICE;
  const next = validPrice(raw?.nextPrice);
  const from = typeof raw?.nextPriceFrom === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.nextPriceFrom) ? raw.nextPriceFrom : null;
  if (next === null || from === null) return { price, nextPrice: null, nextPriceFrom: null };
  if (budapestDay(nowMs) >= from) return { price: next, nextPrice: null, nextPriceFrom: null };
  return { price, nextPrice: next, nextPriceFrom: from };
}

/** A hozzáférés vége: a vásárlást követő év december 31. 23:59:59 (Budapest, téli idő). */
export function graduationValidUntilMs(purchasedAtMs: number): number {
  const year = Number(budapestDay(purchasedAtMs).slice(0, 4));
  return Date.UTC(year + 1, 11, 31, 22, 59, 59);
}

export type GraduationSourceKind = 'purchase' | 'live_package' | 'admin';

/** Egy jogcím. Egy fióknak több is lehet (pl. vásárlás + élő csomag), ezért külön vonhatók vissza. */
export interface GraduationSource {
  kind: GraduationSourceKind;
  validUntilMs: number;
  revoked?: boolean;
  /** Csak vásárlásnál: a fizetés ideje (a 14 napos visszakérés innen számít) és a visszakérés ideje. */
  purchasedAtMs?: number;
  refundRequestedAtMs?: number;
}

/** Ennyi napon belül kérhető vissza a teljes ár indoklás nélkül. */
export const REFUND_DAYS = 14;

/** A visszakérés határideje: a vásárlás utáni 14. nap vége (Budapest, téli és nyári időben is). */
export function refundDeadlineMs(purchasedAtMs: number): number {
  const [y, m, d] = budapestDay(purchasedAtMs).split('-').map(Number);
  const winter = Date.UTC(y, m - 1, d + REFUND_DAYS, 22, 59, 59);
  const target = new Date(Date.UTC(y, m - 1, d + REFUND_DAYS)).toISOString().slice(0, 10);
  return budapestDay(winter) === target ? winter : winter - 60 * 60 * 1000;
}

export type RefundState = { key: string; state: 'open' | 'requested'; deadlineMs: number };

/** Az élő vásárlás visszakérésének állapota; null, ha nincs mit visszakérni (vagy lejárt a határidő). */
export function purchaseRefundState(sources: Record<string, GraduationSource> | undefined, nowMs: number = Date.now()): RefundState | null {
  for (const [key, s] of Object.entries(sources ?? {})) {
    if (s?.kind !== 'purchase' || s.revoked || typeof s.purchasedAtMs !== 'number') continue;
    const deadlineMs = refundDeadlineMs(s.purchasedAtMs);
    if (s.refundRequestedAtMs) return { key, state: 'requested', deadlineMs };
    if (nowMs <= deadlineMs) return { key, state: 'open', deadlineMs };
  }
  return null;
}

/** Az összes élő jogcím közül a legkésőbbi lejárat, vagy null, ha nincs ilyen. */
export function latestValidUntilMs(sources: Record<string, GraduationSource> | undefined): number | null {
  const ends = Object.values(sources ?? {}).filter((s) => s && !s.revoked && typeof s.validUntilMs === 'number').map((s) => s.validUntilMs);
  return ends.length ? Math.max(...ends) : null;
}

export const graduationAccessLive = (validUntilMs: number | null | undefined, nowMs: number = Date.now()): boolean =>
  typeof validUntilMs === 'number' && nowMs < validUntilMs;

/** A fizetős videók mappája a Storage-ban; a szabályok közvetlenül senkinek sem engedik. */
export const PAID_VIDEO_PREFIX = 'fizetos/';
export const isPaidVideoPath = (path: unknown): path is string =>
  typeof path === 'string' && /^fizetos\/erettsegi\/[A-Za-z0-9_-]+\.mp4$/.test(path);

/** Az AI Korrepetitor napi kerete fiókonként. */
export const AI_DAILY_LIMIT = 40;
