/**
 * Érettségi felkészítő – ki mit láthat (2026-12-31-i döntés).
 * Ingyenes, bejelentkezve: az 1–2. témakör és szintenként az 1. próbaérettségi. Minden más témakör és próba
 * egyszeri díjas (közép- és emelt szint együtt). Admin és jóváhagyott tanár mindent lát; a tanári licenc
 * a diákoknak nem nyitja meg. Az ár és a lejárat szabálya közös a szerverrel (functions/src/graduationAccess.ts).
 */
export { readGraduationPricing, graduationAccessLive, graduationValidUntilMs, purchaseRefundState, REFUND_DAYS, type GraduationPricing, type GraduationSource, type RefundState } from '../../functions/src/graduationAccess';

export const FREE_GRADUATION_TOPICS: readonly string[] = ['e-t01-halmazok-logika', 'e-t02-kombinatorika-grafok'];
export const FREE_MOCK_INDEX = 1;
export const FREE_PROOF_COUNT = 3;

export interface GraduationAccessContext {
  signedIn: boolean;
  fullAccess: boolean;
  graduation: { paywallEnabled: boolean; hasAccess: boolean };
}

export type GraduationDecision = 'allowed' | 'login' | 'buy';

/** Van-e teljes hozzáférés (vagy ki van kapcsolva a fizetőfal). */
export const graduationUnlocked = (ctx: GraduationAccessContext): boolean =>
  !ctx.graduation.paywallEnabled || ctx.fullAccess || ctx.graduation.hasAccess;

/** Ingyenes rész: bejelentkezés kell; fizetős rész: vásárlás (belépés nélkül is a vásárlási kártya látszik). */
export const decideGraduation = (free: boolean, ctx: GraduationAccessContext): GraduationDecision => {
  if (graduationUnlocked(ctx)) return 'allowed';
  if (!free) return 'buy';
  return ctx.signedIn ? 'allowed' : 'login';
};

export const isFreeGraduationTopic = (topicId: string) => FREE_GRADUATION_TOPICS.includes(topicId);

/** „2027. 12. 31-ig” */
export const huUntil = (ms: number) =>
  `${new Date(ms).toLocaleDateString('hu-HU', { timeZone: 'Europe/Budapest' }).replace(/\.$/, '')}-ig`;

export const formatHuf = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')} Ft`;
