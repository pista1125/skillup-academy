/**
 * Érettségi felkészítő – ki mit láthat (2026-12-31-i döntés).
 * Ingyenes, bejelentkezve: az 1–2. témakör és szintenként az 1. próbaérettségi. Minden más témakör és próba
 * egyszeri díjas, szintenként külön (vagy a kettő együtt, kedvezménnyel). Admin és jóváhagyott tanár mindent lát; a tanári licenc
 * a diákoknak nem nyitja meg. Az ár és a lejárat szabálya közös a szerverrel (functions/src/graduationAccess.ts).
 */
import type { GraduationLevel } from '../../functions/src/graduationAccess';
export { GRADUATION_LEVELS, GRADUATION_LEVEL_ADJ, GRADUATION_LEVEL_NAME, levelWithArticle, LevelWithArticle, latestValidUntilMs, productPrice, type GraduationLevel, type GraduationProduct } from '../../functions/src/graduationAccess';
export { readGraduationPricing, graduationAccessLive, graduationValidUntilMs, purchaseRefundState, REFUND_DAYS, type GraduationPricing, type GraduationSource, type RefundState } from '../../functions/src/graduationAccess';

export const FREE_GRADUATION_TOPICS: readonly string[] = ['e-t01-halmazok-logika', 'e-t02-kombinatorika-grafok'];
export const FREE_MOCK_INDEX = 1;
export const FREE_PROOF_COUNT = 3;

export interface GraduationAccessContext {
  signedIn: boolean;
  fullAccess: boolean;
  graduation: { paywallEnabled: boolean; levels: Record<GraduationLevel, { hasAccess: boolean }> };
}

export type GraduationDecision = 'allowed' | 'login' | 'buy';

/** Van-e teljes hozzáférés az adott szinthez (vagy ki van kapcsolva a fizetőfal). */
export const graduationUnlocked = (ctx: GraduationAccessContext, level: GraduationLevel): boolean =>
  !ctx.graduation.paywallEnabled || ctx.fullAccess || ctx.graduation.levels[level].hasAccess;

/** Ingyenes rész: bejelentkezés kell; fizetős rész: vásárlás (belépés nélkül is a vásárlási kártya látszik). */
export const decideGraduation = (free: boolean, ctx: GraduationAccessContext, level: GraduationLevel): GraduationDecision => {
  if (graduationUnlocked(ctx, level)) return 'allowed';
  if (!free) return 'buy';
  return ctx.signedIn ? 'allowed' : 'login';
};

export const isFreeGraduationTopic = (topicId: string) => FREE_GRADUATION_TOPICS.includes(topicId);

/** „2027. 12. 31-ig” */
export const huUntil = (ms: number) =>
  `${new Date(ms).toLocaleDateString('hu-HU', { timeZone: 'Europe/Budapest' }).replace(/\.$/, '')}-ig`;

export const formatHuf = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')} Ft`;
