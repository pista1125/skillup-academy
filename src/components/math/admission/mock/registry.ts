import type { ExamType } from '../types';
import type { MockExam } from './types';

/**
 * Az összes próbafelvételi feladatsor: a `sets/*.tsx` fájlok minden MockExam-exportja automatikusan bekerül
 * (új feladatsorhoz elég a fájlt létrehozni). Ellenőrzés: src/test/admissionMock.test.ts.
 */
const modules = import.meta.glob<Record<string, unknown>>('./sets/*.tsx', { eager: true });

const isExam = (x: unknown): x is MockExam =>
  !!x && typeof x === 'object' && 'tasks' in x && 'examType' in x && Array.isArray((x as MockExam).tasks);

export const MOCK_EXAMS: MockExam[] = Object.values(modules)
  .flatMap((m) => Object.values(m))
  .filter(isExam)
  .sort((a, b) => a.id.localeCompare(b.id));

/**
 * Az 1. témakör (átdolgozott altémák) feladattípusai → altéma. A többi témakörnél a témakör első altémája a cél.
 * Kulcsszó a badge-ben (kisbetűvel) → altéma-id.
 */
const TOPIC1_SUBTOPIC: [RegExp, string][] = [
  [/ülésrend|sorrend.*kiválaszt/, 'a-comb-sorrend'],
  [/kombinatorika|színez|utak|útvonal|torony|tornyok/, 'a-comb-elemi'],
  [/biztos|lehetséges|lehetetlen|állítás|igaz|hamis/, 'a-logic-allitasok'],
  [/halmaz|venn/, 'a-logic-halmazok'],
  [/sorozat|gyöngysor|csempesor|szabály|minta/, 'a-logic-sorozatok'],
  [/ki-kicsoda|ki ért|sorba rendezés|logikai|helyezés|tipp/, 'a-logic-szoveges'],
];
/**
 * Témakörszám → [kulcsszó a badge-ben, altéma-id]. Minden próbafelvételi feladatnak legyen altémája
 * (src/test/admissionMock.test.ts ellenőrzi); a „Hamarosan” altémánál az eredménylap ezt jelzi.
 */
const TOPIC_SUBTOPIC: Record<number, [RegExp, string][]> = {
  1: TOPIC1_SUBTOPIC,
  2: [[/művelet/, 'a-num-tortek']],
  3: [
    [/kerekít|becsl/, 'a-num-kerekites'],
    [/helyi érték|számkárty|számjegy/, 'a-num-helyiertek'],
    [/művelet|számpiramis|számolás|feleletválasztás/, 'a-num-muveletek'],
  ],
  4: [
    [/alakzatok értéke/, 'a-alg-hianyzo-szam'],
    [/egyenlet/, 'a-alg-szoveges'],
    [/vásárlás|életkor|gyűjtöget|pénzváltás|törtrész/, 'a-alg-kovetkeztetes'],
  ],
  5: [
    [/keverék|ár-összehasonlítás/, 'a-szaz-tobblepeses'],
    [/százalék/, 'a-szaz-alapok'],
  ],
  6: [
    [/lineáris/, 'a-fug-linearis'],
    [/koordináta/, 'a-fug-alakzatok'],
  ],
  7: [
    [/szögszámítás/, 'a-geo-szogszamitas'],
  ],
  8: [[/szögszámítás|forgat/, 'a-trans-forgatas']],
  9: [[/szögszámítás|szögfelező/, 'a-hvon-szogfelezo']],
  10: [
    [/idő/, 'a-mer-ido'],
    [/mértékegység/, 'a-mer-mertkegységek'],
    [/kiskock|kockahál/, 'a-mer-testek'],
    [/térgeometria/, 'a-mer-teglatest'],
    [/négyzetrács|rácssokszög|terület|kerület|téglalap/, 'a-mer-kerulet-terulet'],
  ],
  11: [
    [/biztos|lehetséges|valószín/, 'a-stat-valoszinuseg'],
    [/táblázat|menetrend/, 'a-stat-adatok'],
    [/diagram|grafikon/, 'a-stat-diagramok'],
  ],
};
for (const e of MOCK_EXAMS)
  for (const t of e.tasks)
    if (!t.subtopic) t.subtopic = TOPIC_SUBTOPIC[t.topic]?.find(([rx]) => rx.test(t.badge.toLowerCase()))?.[1];

export const mockExamsFor = (t: ExamType) => MOCK_EXAMS.filter((e) => e.examType === t).sort((a, b) => a.index - b.index);
