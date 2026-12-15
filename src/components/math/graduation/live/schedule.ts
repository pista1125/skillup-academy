/**
 * Élő érettségi felkészítő órák (középszint), 2027. január – május.
 * Heti két alkalom: KEDD = elmélet (1–2 megértető feladattal), CSÜTÖRTÖK = érettségi feladatok megoldása.
 * A 16. hét próbaérettségi és ismétlés (középszinten az analízis nem kell).
 *
 * Ez az alapórarend: az admin felület ebből hozza létre a hiányzó `live_sessions` dokumentumokat,
 * utána az egyes alkalmak (időpont, cím, leírás, lemondás) a Firestore-ban szerkeszthetők.
 */

export type LiveDay = 'tue' | 'thu';
export type LiveKind = 'elmelet' | 'feladat' | 'proba' | 'ismetles';

export interface LiveWeekPlan {
  week: number;
  /** A graduation registry témakör-azonosítója; a 16. hétnél null. */
  topicId: string | null;
  topicTitle: string;
}

export interface LiveSessionSeed {
  /**
   * Állandó azonosító: az EREDETI alapórarend dátuma, pl. 2027-01-12. Átütemezéskor nem változik
   * (a regisztrációk és a PDF-ek erre hivatkoznak), ezért a tényleges időpont mindig a startsAt.
   */
  id: string;
  week: number;
  day: LiveDay;
  kind: LiveKind;
  topicId: string | null;
  title: string;
  description: string;
  /** ISO időpont budapesti eltolással, pl. 2027-01-12T17:00:00+01:00 */
  startsAtIso: string;
  durationMin: number;
}

export interface LiveClassSettings {
  priceSingle: number;
  priceWeek: number;
  priceFull: number;
  /** Ha hamis, a diákoldalon a regisztráció gomb „Hamarosan” feliratú. */
  registrationOpen: boolean;
  /** Az első hét keddje (YYYY-MM-DD); ebből számoljuk a 16 hét dátumait. */
  firstTuesday: string;
  /** Kezdési idő (HH:MM) kedden és csütörtökön. */
  tueTime: string;
  thuTime: string;
  durationMin: number;
}

export const DEFAULT_LIVE_SETTINGS: LiveClassSettings = {
  priceSingle: 3000,
  priceWeek: 5000,
  priceFull: 69000,
  registrationOpen: false,
  firstTuesday: '2027-01-12',
  tueTime: '17:00',
  thuTime: '17:00',
  durationMin: 60,
};

/** Az eredeti első kedd: csak az állandó azonosítók alapja, a dátumokat a beállítás adja. */
export const FIRST_TUESDAY = { y: 2027, m: 1, d: 12 };

export const LIVE_WEEKS: LiveWeekPlan[] = [
  { week: 1, topicId: 'e-t01-halmazok-logika', topicTitle: 'Halmazok és logika' },
  { week: 2, topicId: 'e-t03-szamok-szamelmelet', topicTitle: 'Számok és számelmélet' },
  { week: 3, topicId: 'e-t04-hatvany-gyok-logaritmus', topicTitle: 'Hatvány, gyök, logaritmus' },
  { week: 4, topicId: 'e-t05-algebrai-kifejezesek', topicTitle: 'Algebrai kifejezések' },
  { week: 5, topicId: 'e-t06-egyenletek', topicTitle: 'Egyenletek és egyenlőtlenségek' },
  { week: 6, topicId: 'e-t07-arany-szazalek-penzugy', topicTitle: 'Arány, százalék, pénzügyek' },
  { week: 7, topicId: 'e-t08-fuggvenyek', topicTitle: 'Függvények' },
  { week: 8, topicId: 'e-t09-sorozatok', topicTitle: 'Sorozatok' },
  { week: 9, topicId: 'e-t11-sikgeometria', topicTitle: 'Síkgeometria' },
  { week: 10, topicId: 'e-t12-trigonometria', topicTitle: 'Trigonometria' },
  { week: 11, topicId: 'e-t13-koordinatageometria', topicTitle: 'Vektorok és koordináta-geometria' },
  { week: 12, topicId: 'e-t14-tergeometria', topicTitle: 'Térgeometria' },
  { week: 13, topicId: 'e-t02-kombinatorika-grafok', topicTitle: 'Kombinatorika és gráfok' },
  { week: 14, topicId: 'e-t15-statisztika', topicTitle: 'Statisztika' },
  { week: 15, topicId: 'e-t16-valoszinuseg', topicTitle: 'Valószínűség-számítás' },
  { week: 16, topicId: null, topicTitle: 'Próbaérettségi és ismétlés' },
];

export const LIVE_KIND_LABEL: Record<LiveKind, string> = {
  elmelet: 'Elmélet',
  feladat: 'Feladatmegoldás',
  proba: 'Próbaérettségi',
  ismetles: 'Ismétlés',
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Az adott hónap utolsó vasárnapja (1–31). */
function lastSunday(y: number, m: number): number {
  const last = new Date(Date.UTC(y, m, 0)); // m 1-alapú → a hónap utolsó napja
  return last.getUTCDate() - last.getUTCDay();
}

/** Budapesti UTC-eltolás az adott helyi napon (nyári idő: március utolsó vasárnapjától október utolsó vasárnapjáig). */
export function budapestOffset(y: number, m: number, d: number): '+01:00' | '+02:00' {
  const key = m * 100 + d;
  const start = 3 * 100 + lastSunday(y, 3);
  const end = 10 * 100 + lastSunday(y, 10);
  return key >= start && key < end ? '+02:00' : '+01:00';
}

/** Helyi dátum + napok (naptári léptetés UTC-ben, hogy az óraátállítás ne zavarjon). */
function addDays(base: { y: number; m: number; d: number }, days: number) {
  const t = new Date(Date.UTC(base.y, base.m - 1, base.d + days));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export function localIso(date: { y: number; m: number; d: number }, time: string): string {
  return `${date.y}-${pad(date.m)}-${pad(date.d)}T${time}:00${budapestOffset(date.y, date.m, date.d)}`;
}

export type LiveScheduleSettings = Pick<LiveClassSettings, 'firstTuesday' | 'tueTime' | 'thuTime' | 'durationMin'>;

const parseDay = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return { y, m, d };
};
const dayId = (x: { y: number; m: number; d: number }) => `${x.y}-${pad(x.m)}-${pad(x.d)}`;

/** Hibaüzenet, ha az ütemezés nem használható; egyébként null. */
export function scheduleError(s: LiveScheduleSettings): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.firstTuesday)) return 'Add meg az első óra dátumát!';
  if (new Date(`${s.firstTuesday}T12:00:00Z`).getUTCDay() !== 2) return 'Az első óra napja kedd legyen!';
  if (!/^\d{2}:\d{2}$/.test(s.tueTime) || !/^\d{2}:\d{2}$/.test(s.thuTime)) return 'Add meg mindkét kezdési időt!';
  if (!(s.durationMin > 0)) return 'Az óra hossza legyen pozitív!';
  return null;
}

/** A teljes alapórarend (32 alkalom) a megadott beállításokkal. */
export function buildLiveSchedule(settings: LiveScheduleSettings = DEFAULT_LIVE_SETTINGS): LiveSessionSeed[] {
  const out: LiveSessionSeed[] = [];
  const start = parseDay(settings.firstTuesday);
  for (const w of LIVE_WEEKS) {
    const tue = addDays(start, (w.week - 1) * 7);
    const idTue = addDays(FIRST_TUESDAY, (w.week - 1) * 7);
    const thu = addDays(tue, 2);
    const last = w.topicId === null;
    out.push({
      id: dayId(idTue),
      week: w.week,
      day: 'tue',
      kind: last ? 'proba' : 'elmelet',
      topicId: w.topicId,
      title: last ? 'Próbaérettségi – közös megoldás' : `${w.topicTitle} – elmélet`,
      description: last
        ? 'Egy teljes középszintű feladatsor közös, időre menő megoldása és a pontozás megbeszélése.'
        : `Elméleti óra: a legfontosabb fogalmak, tételek és képletek, 1–2 megértető feladattal.`,
      startsAtIso: localIso(tue, settings.tueTime),
      durationMin: settings.durationMin,
    });
    out.push({
      id: dayId(addDays(idTue, 2)),
      week: w.week,
      day: 'thu',
      kind: last ? 'ismetles' : 'feladat',
      topicId: w.topicId,
      title: last ? 'Ismétlés – a leggyakoribb hibák és utolsó tippek' : `${w.topicTitle} – érettségi feladatok`,
      description: last
        ? 'Összefoglaló ismétlés az írásbeli előtt: tipikus hibák, időbeosztás, függvénytábla és számológép.'
        : 'Korábbi érettségi feladatok (OH, 2020–2026) közös megoldása, pontozási útmutatóval.',
      startsAtIso: localIso(thu, settings.thuTime),
      durationMin: settings.durationMin,
    });
  }
  return out;
}

export interface ScheduleChange {
  id: string;
  title: string;
  from: Date;
  to: Date;
  durationMin: number;
  /** Az óra napját korábban egyenként áthelyezték (nem a mentett órarend szerinti napon van). */
  individual: boolean;
}

/**
 * Mely meglévő, még el nem kezdődött órák térnek el az új ütemezéstől?
 * `saved` a jelenleg mentett ütemezés: ebből látszik, melyik órát helyezték át egyenként.
 */
export function planReschedule(
  next: LiveScheduleSettings,
  saved: LiveScheduleSettings,
  sessions: { id: string; title: string; startsAt: Date; durationMin: number }[],
  now: number,
): ScheduleChange[] {
  if (scheduleError(next)) return [];
  const target = new Map(buildLiveSchedule(next).map((s) => [s.id, s]));
  const savedDay = new Map(buildLiveSchedule(saved).map((s) => [s.id, s.startsAtIso.slice(0, 10)]));
  const budapestDay = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Budapest' });
  return sessions.flatMap((s) => {
    const t = target.get(s.id);
    if (!t || s.startsAt.getTime() <= now) return [];
    const to = new Date(t.startsAtIso);
    if (to.getTime() === s.startsAt.getTime() && t.durationMin === s.durationMin) return [];
    return [{ id: s.id, title: s.title, from: s.startsAt, to, durationMin: t.durationMin, individual: budapestDay(s.startsAt) !== savedDay.get(s.id) }];
  });
}

/** Forint formázás: 69 000 Ft */
export const formatFt = (n: number) => `${n.toLocaleString('hu-HU').replace(/ /g, ' ')} Ft`;

export interface PricedSession {
  id: string;
  week: number;
}

export interface LivePrice {
  total: number;
  /** a heti párként (kedd + csütörtök) számolt hetek */
  pairWeeks: number;
  singles: number;
  /** a teljes csomag ára érvényesült-e */
  fullPackage: boolean;
  /** megtakarítás az egyenkénti árhoz képest */
  saving: number;
}

/**
 * Ár a kiválasztott alkalmakra. Egy héten belül a két alkalom együtt heti pár ára; a többi egyenként.
 * Ha a diák az összes még megvásárolható alkalmat kiválasztja, legfeljebb a teljes csomag árát fizeti.
 * FONTOS: a Cloud Function (L3) ugyanezt számolja – a kettőt együtt kell módosítani.
 */
export function priceSelection(
  selected: PricedSession[],
  purchasable: PricedSession[],
  prices: Pick<LiveClassSettings, 'priceSingle' | 'priceWeek' | 'priceFull'>,
): LivePrice {
  const perWeek = new Map<number, number>();
  selected.forEach((s) => perWeek.set(s.week, (perWeek.get(s.week) || 0) + 1));
  let pairWeeks = 0;
  let singles = 0;
  perWeek.forEach((n) => {
    pairWeeks += Math.floor(n / 2);
    singles += n % 2;
  });
  const sum = pairWeeks * prices.priceWeek + singles * prices.priceSingle;
  const ids = new Set(selected.map((s) => s.id));
  const all = purchasable.length > 0 && purchasable.every((s) => ids.has(s.id));
  const fullPackage = all && prices.priceFull < sum;
  const total = fullPackage ? prices.priceFull : sum;
  return { total, pairWeeks, singles, fullPackage, saving: selected.length * prices.priceSingle - total };
}
