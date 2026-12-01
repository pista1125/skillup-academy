/**
 * Villámszámolás – közös típusok.
 *
 * Egy kérdés mindig egyetlen beírható választ vár. A válasz ellenőrzését a `kind`
 * határozza meg (lásd answerCheck.ts).
 */

export type AnswerKind =
  /** Egész szám (negatív is lehet, ezres tagolás szóközzel megengedett). */
  | 'int'
  /** Tizedes tört – vessző és pont is elfogadott. */
  | 'decimal'
  /** Tört „a/b” alakban; egész számot is elfogadunk, ha az értéke egyezik. */
  | 'fraction'
  /** Tört, de csak a legegyszerűbb (tovább nem egyszerűsíthető) alak a jó. */
  | 'fraction-reduced'
  /** igen / nem (i / n). */
  | 'yesno'
  /** Rövid szó (ékezet-, kis-nagybetű- és szóköztűrő összevetés az `accepted` listával). */
  | 'word'
  /** Római szám (nagybetűsítve vetjük össze). */
  | 'roman'
  /** Relációjel: <, > vagy =. */
  | 'relation';

export interface Question {
  typeId: string;
  /** A kérdés szövege, pl. „7 · 8”. */
  prompt: string;
  /** Rövid segédsor a kérdés alatt (pl. „Írd be a mértékegység nélkül!”). */
  hint?: string;
  /** A beviteli mező után kiírt mértékegység vagy utótag (pl. „cm”). */
  suffix?: string;
  /** A beviteli mező előtt kiírt szöveg (pl. „x =”). */
  prefix?: string;
  kind: AnswerKind;
  /** A helyes válasz kanonikus alakja – ezt mutatjuk a hibáknál. */
  answer: string;
  /** `word` típusnál az elfogadott alakok (normalizálatlanul is megadhatók). */
  accepted?: string[];
  /** Statisztikai kulcs, pl. a szorzótábla-hőtérképhez: „m:7:8”. */
  key?: string;
}

export type QuestionDraft = Omit<Question, 'typeId'>;

export type Rng = () => number;

export interface QuestionType {
  id: string;
  /** Évfolyam (1–8), ahol a típus először megjelenik. */
  grade: number;
  title: string;
  /** Példa a választólistához, pl. „7 · 8 = ?”. */
  example: string;
  gen: (rng: Rng) => QuestionDraft;
}

/** Egy megválaszolt kérdés a kör közben. */
export interface AnsweredItem {
  typeId: string;
  key?: string;
  prompt: string;
  given: string;
  correct: string;
  ok: boolean;
  ms: number;
  /** A diák az „Ugrás” gombbal továbblépett (0 pont, hibának számít). */
  skipped?: boolean;
}

export interface RoundStats {
  /** Pontszám = helyes válaszok + sorozat-bónusz. */
  score: number;
  answered: number;
  correct: number;
  /** Sorozat-bónusz pontok (ha be van kapcsolva). */
  bonus: number;
  skipped: number;
  avgMs: number;
  fastestMs: number | null;
}

export interface RoundResult extends RoundStats {
  items: AnsweredItem[];
  durationSec: number;
  typeIds: string[];
  /** Szintlépő módban az elért legmagasabb évfolyam-szint. */
  maxLevel?: number;
}
