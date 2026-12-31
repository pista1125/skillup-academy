/**
 * Érettségi felkészítő – egyszeri díjas hozzáférés. Tiszta (mellékhatás nélküli) logika,
 * amelyet a Cloud Functionök ÉS a frontend (src/lib/graduationPaywall.ts) is használ,
 * hogy az ár és a lejárat a két oldalon ne térhessen el.
 *
 * Adatmodell:
 *   config/graduation          – { paywallEnabled, price, nextPrice, nextPriceFrom, bundleDiscount } (mindenki olvassa, admin írja)
 *   graduationAccess/{uid}     – { sources: { [kulcs]: GraduationSource }, autoRefundUsed } (csak function írja)
 *   graduationOrders/{session} – a Stripe-fizetések, { product: GraduationProduct, … } (csak function írja)
 *
 * A közép- és az emelt szint két külön termék: külön vásárlás, hozzáférés, számla és visszakérés. Az áruk azonos.
 * A kettő együtt, kedvezménnyel is megvehető ('both'): az egy vásárlás, egy számla, és csak egyben kérhető vissza.
 */

export type GraduationLevel = 'kozep' | 'emelt';
export const GRADUATION_LEVELS: readonly GraduationLevel[] = ['kozep', 'emelt'];
export const isGraduationLevel = (v: unknown): v is GraduationLevel => v === 'kozep' || v === 'emelt';
/** Amit meg lehet venni: az egyik szint vagy mindkettő együtt. */
export type GraduationProduct = GraduationLevel | 'both';
export const isGraduationProduct = (v: unknown): v is GraduationProduct => v === 'both' || isGraduationLevel(v);
export const productLevels = (p: GraduationProduct): readonly GraduationLevel[] => (p === 'both' ? GRADUATION_LEVELS : [p]);
export const GRADUATION_LEVEL_NAME: Record<GraduationProduct, string> = { kozep: 'középszint', emelt: 'emelt szint', both: 'közép- és emelt szint' };
/** Jelzőként: „középszintű érettségi felkészítő”. */
export const GRADUATION_LEVEL_ADJ: Record<GraduationProduct, string> = { kozep: 'középszintű', emelt: 'emelt szintű', both: 'közép- és emelt szintű' };
/** Névelővel: „a középszintű”, „az emelt szintű”. */
export const levelWithArticle = (p: GraduationProduct): string => (p === 'emelt' ? 'az ' : 'a ') + GRADUATION_LEVEL_ADJ[p];
export const LevelWithArticle = (p: GraduationProduct): string => (p === 'emelt' ? 'Az ' : 'A ') + GRADUATION_LEVEL_ADJ[p];
/** Az élő órák középszintűek, ezért a teljes csomaghoz a középszintű felkészítő jár. */
export const LIVE_PACKAGE_LEVEL: GraduationLevel = 'kozep';

export const DEFAULT_GRADUATION_PRICE = 11990;
export const DEFAULT_GRADUATION_NEXT_PRICE = 14990;
/** Ennyivel olcsóbb a két szint együtt, mint külön-külön. */
export const DEFAULT_BUNDLE_DISCOUNT = 3990;
const MIN_PRICE = 1000;
const MAX_PRICE = 100_000;

export interface GraduationPricing {
  price: number;
  /** A bevezető időszak utáni ár és az első napja (ÉÉÉÉ-HH-NN); null, ha nincs meghirdetett váltás. */
  nextPrice: number | null;
  nextPriceFrom: string | null;
  bundleDiscount: number;
}

/** Egy szint ára, illetve a két szint együttes, kedvezményes ára. */
export const productPrice = (p: Pick<GraduationPricing, 'price' | 'bundleDiscount'>, product: GraduationProduct): number =>
  product === 'both' ? 2 * p.price - p.bundleDiscount : p.price;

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
  const d = raw?.bundleDiscount;
  const bundleDiscount = typeof d === 'number' && Number.isInteger(d) && d >= 0 && d < price ? d : DEFAULT_BUNDLE_DISCOUNT < price ? DEFAULT_BUNDLE_DISCOUNT : 0;
  const next = validPrice(raw?.nextPrice);
  const from = typeof raw?.nextPriceFrom === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.nextPriceFrom) ? raw.nextPriceFrom : null;
  if (next === null || from === null) return { price, nextPrice: null, nextPriceFrom: null, bundleDiscount };
  if (budapestDay(nowMs) >= from) return { price: next, nextPrice: null, nextPriceFrom: null, bundleDiscount };
  return { price, nextPrice: next, nextPriceFrom: from, bundleDiscount };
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
  /** Melyik szintet nyitja meg; ha hiányzik, mindkettőt (a két szint együttes vásárlása). */
  level?: GraduationLevel;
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

export type RefundState = { key: string; state: 'open' | 'requested'; deadlineMs: number; bundle: boolean };

const coversLevel = (s: GraduationSource | undefined, level: GraduationLevel): boolean => Boolean(s) && (!s!.level || s!.level === level);

/** Az adott szint élő vásárlásának visszakérési állapota; null, ha nincs mit visszakérni (vagy lejárt a határidő). */
export function purchaseRefundState(sources: Record<string, GraduationSource> | undefined, level: GraduationLevel, nowMs: number = Date.now()): RefundState | null {
  for (const [key, s] of Object.entries(sources ?? {})) {
    if (s?.kind !== 'purchase' || !coversLevel(s, level) || s.revoked || typeof s.purchasedAtMs !== 'number') continue;
    const deadlineMs = refundDeadlineMs(s.purchasedAtMs);
    const bundle = !s.level;
    if (s.refundRequestedAtMs) return { key, state: 'requested', deadlineMs, bundle };
    if (nowMs <= deadlineMs) return { key, state: 'open', deadlineMs, bundle };
  }
  return null;
}

/** Az adott szint összes élő jogcíme közül a legkésőbbi lejárat, vagy null, ha nincs ilyen. */
export function latestValidUntilMs(sources: Record<string, GraduationSource> | undefined, level: GraduationLevel): number | null {
  const ends = Object.values(sources ?? {}).filter((s) => coversLevel(s, level) && !s.revoked && typeof s.validUntilMs === 'number').map((s) => s.validUntilMs);
  return ends.length ? Math.max(...ends) : null;
}

export const graduationAccessLive = (validUntilMs: number | null | undefined, nowMs: number = Date.now()): boolean =>
  typeof validUntilMs === 'number' && nowMs < validUntilMs;

/** A fizetős videó szintje az útvonalából (fizetos/erettsegi/<szint>/<név>.mp4); null, ha az útvonal érvénytelen. */
export const paidVideoLevel = (path: unknown): GraduationLevel | null => {
  const m = typeof path === 'string' ? /^fizetos\/erettsegi\/(kozep|emelt)\/[A-Za-z0-9_-]+\.mp4$/.exec(path) : null;
  return m ? (m[1] as GraduationLevel) : null;
};

/** Az AI Korrepetitor napi kerete fiókonként. */
export const AI_DAILY_LIMIT = 40;
