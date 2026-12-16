import { admissionTopics } from './registry';
import { subtopicInfo } from './subtopicIndex';
import { mappedExams, subtopicExamMatrix } from './taskMap/ohTaskMap';
import { isForLevel, type ExamType } from './types';

/**
 * A központi írásbeli (matematika) szerkezete. Minden szinten 10 feladat, 50 pont, 45 perc;
 * a feladatonkénti pontszám a 2020–2026-os OH-feladatsorokból (archive/ohMirror.json), a típusok a mock/BLUEPRINT.md-ből.
 */
export interface AdmissionFormat {
  taskPoints: string;
  /** a jellemző feladatok, rövid címmel */
  tasks: { icon: string; name: string; description: string }[];
}

export const ADMISSION_FORMAT: Record<ExamType, AdmissionFormat> = {
  '9-osztaly': {
    taskPoints: 'Egy feladat 3–8 pontot ér, a legnehezebbek általában a végén vannak.',
    tasks: [
      { icon: '🔢', name: 'Számolás', description: 'törtek, hatványok, osztók és többszörösök, kerekítés' },
      { icon: '📏', name: 'Mértékegységek', description: 'hossz, terület, űrtartalom, idő átváltása' },
      { icon: '🔀', name: 'Összeszámolás', description: 'az összes lehetőség felsorolása feltételekkel' },
      { icon: '📊', name: 'Adatok, diagramok', description: 'leolvasás, átlag, százalék' },
      { icon: '📈', name: 'Koordináta-rendszer', description: 'pontok, tükrözés, alakzatok területe' },
      { icon: '📐', name: 'Szögek', description: 'háromszögek szögei, szögfelező, külső szög' },
      { icon: '🧊', name: 'Testek', description: 'kockákból épített testek térfogata, felszíne' },
      { icon: '📝', name: 'Szöveges feladatok', description: 'arány, százalék, egyenlettel megoldható feladat' },
    ],
  },
  '6-osztaly': {
    taskPoints: 'Egy feladat 4–6 pontot ér, a legtöbb 5 pontos.',
    tasks: [
      { icon: '🔢', name: 'Műveletek', description: 'műveleti sorrend, negatív számok, törtek, tizedes törtek' },
      { icon: '📊', name: 'Táblázat, diagram', description: 'adatok leolvasása, átlag, változás' },
      { icon: '📏', name: 'Mértékegységek', description: 'a hiányzó mérőszámok pótlása' },
      { icon: '🎲', name: 'Biztos, lehetséges, lehetetlen', description: 'állítások eldöntése' },
      { icon: '🔀', name: 'Számok feltételekkel', description: 'az összes megfelelő szám felsorolása' },
      { icon: '📐', name: 'Kerület, terület', description: 'összerakott téglalapok, négyzetrács' },
      { icon: '🧊', name: 'Testek', description: 'kiskockákból épített testek, kockaháló' },
      { icon: '🧩', name: 'Logika, szabályok', description: 'sorrendek, sorozatok, szöveges feladatok' },
    ],
  },
  '8-osztaly': {
    taskPoints: 'Egy feladat 3–7 pontot ér.',
    tasks: [
      { icon: '🔢', name: 'Számok', description: 'számkártyák, helyi érték, kerekítés' },
      { icon: '➕', name: 'Műveletek', description: 'műveleti sorrend, számpiramis' },
      { icon: '⏰', name: 'Mérés', description: 'hossz, tömeg, idő, mértékegységek' },
      { icon: '🎨', name: 'Lehetőségek', description: 'színezés, utak, választás' },
      { icon: '📊', name: 'Táblázat, diagram', description: 'adatok leolvasása, menetrend' },
      { icon: '🧩', name: 'Logika', description: 'ki az idősebb, ki ért be előbb' },
      { icon: '📿', name: 'Minták', description: 'gyöngysorok, sorozatok folytatása' },
      { icon: '🧊', name: 'Síkidomok, testek', description: 'négyzetrács, kockaépítmények' },
    ],
  },
};

export const ADMISSION_NOTES: string[] = [
  'Zsebszámológép nem használható.',
  'Vihetsz vonalzót, körzőt és szögmérőt.',
  'A feladatokat tetszőleges sorrendben oldhatod meg: kezdd azzal, ami könnyen megy!',
  'Ahol a számolás menetét is kérik, a részeredményekért is jár pont.',
];

/** Témakörszám → egy feladatsor 50 pontjából átlagosan mennyi jut rá, a szint 2020–2026-os OH-feladatsorai alapján (fő téma szerint). */
export function topicPoints(examType: ExamType): Map<number, number> {
  const m = new Map<number, number>();
  const exams = mappedExams(examType).length;
  for (const [subtopic, row] of subtopicExamMatrix(examType)) {
    const no = subtopicInfo(subtopic)!.topicNo;
    for (const c of row.values()) if (c.primaryPoints > 0) m.set(no, (m.get(no) ?? 0) + c.primaryPoints / exams);
  }
  return m;
}

/** A szinten látható témakörök a sorszámukkal és látható altémáikkal. */
export const topicsForLevel = (examType: ExamType) =>
  admissionTopics
    .map((topic, i) => ({ topic, no: i + 1, subs: topic.subtopics.filter((s) => isForLevel(s.levels, examType)) }))
    .filter((t) => t.subs.length > 0);
