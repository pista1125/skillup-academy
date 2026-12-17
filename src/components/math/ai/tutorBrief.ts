/**
 * Az AI korrepetitor eligazítása (a rendszerprompt oldalfüggő része).
 *
 * A kliens állítja össze, mert itt van szinkronban a felülettel: ha új fül, menüpont vagy
 * vizsgaszabály kerül az oldalra, ITT kell átírni, különben a korrepetitor rossz helyre küldi a diákot.
 * A szerver (functions/src/index.ts → mathAiAssistant) az általános szabályok után fűzi hozzá, levágva.
 */
import type { LessonBlock } from '../admission/types';

/** Legfeljebb ennyi karakter megy át (a szerver is levágja). */
export const TUTOR_BRIEF_MAX = 9000;

type AnyBlock = LessonBlock<string>;

function forLevel(b: { levels?: string[] }, level: string) {
  return !b.levels || b.levels.includes(level);
}

/** A Tananyag / Kidolgozott feladatok fül tartalomjegyzéke a diák szintjén. */
function outline(blocks: AnyBlock[] | undefined, level: string): string[] {
  if (!blocks) return [];
  const out: string[] = [];
  let section = 0;
  for (const b of blocks) {
    if (!forLevel(b, level)) continue;
    if (b.type === 'section') out.push(`${++section}. ${b.title}`);
    else if (b.type === 'definition') out.push(`   – fogalom: ${b.term}`);
    else if (b.type === 'rule') out.push(`   – szabály: ${b.title}`);
    else if (b.type === 'example') out.push(`   – kidolgozott példa: ${b.title}`);
    else if (b.type === 'exam-task') out.push(`   – vizsgafeladat: ${b.title} (${b.points} pont)`);
    else if (b.type === 'mistake') out.push(`   – tipikus hiba: ${b.title}`);
  }
  return out;
}

function clamp(s: string) {
  return s.length > TUTOR_BRIEF_MAX ? `${s.slice(0, TUTOR_BRIEF_MAX - 1)}…` : s;
}

interface SubtopicInfo {
  number?: string;
  topicTitle: string;
  subtopicTitle: string;
  requirements?: string;
  lesson?: AnyBlock[];
  workedExamples?: AnyBlock[];
  hasQuiz: boolean;
  videoCount: number;
}

/** Az altéma lényege (rövid, mindig belefér). */
function subtopicFacts(s: SubtopicInfo): string {
  return [
    `A DIÁK MOST EZT AZ ALTÉMÁT NÉZI: ${s.number ? `${s.number} ` : ''}${s.subtopicTitle} (témakör: ${s.topicTitle}).`,
    s.requirements ? `Követelmény ennél az altémánál ezen a szinten: ${s.requirements}` : '',
    s.lesson ? '' : 'Ehhez az altémához nincs „Tananyag” fül.',
    s.workedExamples ? '' : 'Ehhez az altémához nincs „Kidolgozott feladatok” fül.',
    s.hasQuiz
      ? 'Van „Gyakorló kvíz” fül: 3 nehézségi szint (könnyű, közepes, nehéz), szintenként 10 kérdés.'
      : 'Ehhez az altémához ezen a szinten még nincs gyakorló kvíz.',
    s.videoCount > 0
      ? `A „Videótár” fülön ${s.videoCount} oktatóvideó van ehhez az altémához.`
      : 'A „Videótár” fülön ehhez az altémához még nincs videó, ne ígérj videót.',
  ]
    .filter(Boolean)
    .join('\n');
}

/** A fülek tartalomjegyzéke – a brief VÉGÉRE kerül, hosszú altémánál ez vágódik le. */
function subtopicToc(s: SubtopicInfo, level: string): string {
  const lessonToc = outline(s.lesson, level);
  const examplesToc = outline(s.workedExamples, level);
  return [
    lessonToc.length ? `A „Tananyag” fül tartalma (sorrendben):\n${lessonToc.join('\n')}` : '',
    examplesToc.length ? `A „Kidolgozott feladatok” fül tartalma:\n${examplesToc.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

// ─────────────────────────────────────────────────────────────
// Felvételi
// ─────────────────────────────────────────────────────────────

export type AdmissionLevel = '9-osztaly' | '6-osztaly' | '8-osztaly';

export const ADMISSION_LEVEL_TEXT: Record<AdmissionLevel, string> = {
  '9-osztaly': '8. osztályos diák, a 9. évfolyamra (4 évfolyamos középiskolába) felvételizik',
  '6-osztaly': '6. osztályos diák, 6 évfolyamos gimnáziumba felvételizik',
  '8-osztaly': '4. osztályos diák, 8 évfolyamos gimnáziumba felvételizik',
};

const ADMISSION_SITE = `AZ OLDAL FELÉPÍTÉSE (DiákZóna → Felvételi felkészítő):
- Fent a fejlécben a szintválasztó: „9. évf. (8-ról)”, „6 évf. gimn.”, „8 évf. gimn.”. A tartalom (tananyag, kvíz, feladatsorok) a választott szinthez igazodik.
- Bal oldali menü (mobilon alul felhúzható „Témakörök” fiók):
  • „Áttekintés” (kezdőoldal): visszaszámláló a központi írásbeliig, a vizsga szerkezete, a 11 témakör és hozzávetőleges pontsúlyuk.
  • „Gyakorlás és vizsga” (lenyitható) blokk: „OH-feladatsorok” (az Oktatási Hivatal 2020–2026-os központi írásbeli feladatsorai, 45 perc alatt megírhatók, utána javítás a hivatalos útmutató alapján) és „Próbafelvételi” (saját, azonos felépítésű feladatsorok: 10 feladat, 50 pont, 45 perc, témakörönkénti eredménnyel; a rövid válaszokat a gép javítja), „Feladattérkép” (melyik altémából hány pontot kérdeztek az egyes években), „Villámteszt” (időre menő vegyes rövid feladatsor), „Hibanapló” (a rontott kérdések gyűjteménye, újragyakorlással; kétszer egymás után helyesen megoldva kijavított lesz), „Javítsd ki!” (hibakereső feladatok: egy diák megoldásában egy lépés hibás), „Képlettár” (a szint képletei és szabályai példával, letakarva önellenőrzésre is jó), „Pontkalkulátor” (várható felvételi pontszám az iskola súlyai szerint).
  • Alatta a 11 témakör; egy témakörre kattintva lenyílnak az altémái (pl. 1.1, 1.2 …). A „Hamarosan” címkés altémákhoz még nincs tartalom.
  • A menü alján a felvételi XP és a teljesített kvízszintek száma (≥80%).
- Egy altéma fülei, ebben a sorrendben: „Tananyag”, „Kidolgozott feladatok”, „AI Korrepetitor” (ez vagy te), „Videótár”, „Gyakorló Kvíz”.
  • Tananyag: elmélet, fogalmak, szabályok, ábrák, rövid önellenőrző kérdések. PDF-be menthető.
  • Kidolgozott feladatok: lépésenként lenyitható megoldások, „Így jöhet a felvételin” pontozott feladatok, tipikus hibák.
  • Gyakorló Kvíz: 3 nehézségi szint, az eredmény mentődik (bejelentkezve a profilba is).

A VIZSGA (központi írásbeli, matematika): 45 perc, 10 feladat, 50 pont. Zsebszámológép NEM használható; körző, vonalzó, szögmérő igen. A feladatok nagy része nyílt végű, a megoldás menetét is le kell írni.`;

export function admissionTutorBrief(args: SubtopicInfo & { level: AdmissionLevel }): string {
  return clamp(
    [
      `VIZSGA: középiskolai központi felvételi, matematika. A DIÁK: ${ADMISSION_LEVEL_TEXT[args.level]}. Ennek a korosztálynak megfelelő nyelvezettel és módszerekkel magyarázz (pl. 4. osztályosnak ne egyenletrendszerrel, hanem rajzzal, próbálgatással, visszafelé számolással).`,
      subtopicFacts(args),
      ADMISSION_SITE,
      subtopicToc(args, args.level),
    ]
      .filter(Boolean)
      .join('\n\n'),
  );
}

// ─────────────────────────────────────────────────────────────
// Érettségi
// ─────────────────────────────────────────────────────────────

export type GraduationLevel = 'kozep' | 'emelt';

const GRADUATION_SITE = (level: GraduationLevel) => `AZ OLDAL FELÉPÍTÉSE (DiákZóna → Érettségi felkészítő):
- Fent a fejlécben a szintváltó: „Középszint” / „Emelt szint”. A tartalom a választott szinthez igazodik; a csak emelt szintű anyag „E” jelvénnyel látszik, középszinten el van rejtve (pl. az Analízis témakör).
- Bal oldali „Érettségi menü” (mobilon alul felhúzható „Témakörök” fiók):
  • „Áttekintés”: a vizsga szerkezete, a témakör-blokkok aránya, minden témakör egy helyen.
  • „Gyakorlás és vizsga” (lenyitható) blokk:
    – Vizsgasorok: „OH-feladatsorok” (az Oktatási Hivatal 2020–2026-os érettségi feladatsorai, feladatlap + javítási útmutató, időre megírható, önértékelés), „Próbaérettségi” (saját teljes feladatsor a valódi vizsga szerkezetében: időre megírható, nyomtatható; a rövid válaszokat a gép javítja, a hosszú megoldásokat a diák pontozza javítókulccsal)${level === 'emelt' ? ', „Szóbeli tételek” (emelt szintű szóbeli: definíciók, tételek, bizonyítás-kirakó)' : ''}.
    – Gyakorló eszközök: „Feladattérkép” (melyik altémából hány pontot kérdeztek az egyes feladatsorokban), „Villámteszt” (időre menő vegyes rövid feladatsor), „Hibanapló” (a rontott feladataid gyűjteménye), „Javítsd ki!” (hibakereső feladatok: egy diák megoldásában egy lépés hibás), „Jegykalkulátor” (várható jegy és felvételi pont), „Függvénytábla” (mi van a függvénytáblázatban, és mit kell fejben tudni).
  • Alatta az 5 blokk (I. Gondolkodási módszerek, II. Számelmélet, algebra, III. Függvények, analízis, IV. Geometria, V. Statisztika, valószínűség) és a 16 témakör; egy témakörre kattintva lenyílnak az altémái (pl. 6.1, 6.2 …). A „Hamarosan” címkés altémákhoz még nincs tartalom. A sorszám fix, ezért középszinten kimaradhat egy-egy szám (a csak emelt szintű altémák helye).
  • A menü alján az érettségi XP (a kvízekből és a próbaírásokból, csak javulásért jár) és a teljesített kvízszintek száma (≥80%).
- Egy altéma fülei, ebben a sorrendben: „Tananyag”, „Kidolgozott feladatok”, „AI Korrepetitor” (ez vagy te), „Videótár”, „Gyakorló kvíz”.
  • Tananyag: elmélet, fogalmak, szabályok, ábrák, önellenőrző kérdések; az alján „Így fordult elő az érettségin” (a valódi OH-feladatok, ahol ez az altéma szerepelt) és a kapcsolódó évfolyamos leckék linkjei.
  • Kidolgozott feladatok: lépésenként lenyitható megoldások, pontozott érettségi feladatok, tipikus hibák; az alján a „Javítsd ki!” hibakereső feladatai ehhez az altémához (ha van).
  • Gyakorló kvíz: 3 nehézségi szint; a rontott kérdések a Hibanaplóba kerülnek.`;

const GRADUATION_EXAM: Record<GraduationLevel, string> = {
  kozep: `A VIZSGA (középszintű matematika írásbeli, 2024-től érvényes leírás): 180 perc, 100 pont.
- I. feladatlap: 45 perc, kb. 12 rövid feladat, 30 pont.
- II. feladatlap: 135 perc. A rész: 3 kötelező feladat (együtt 36 pont). B rész: 3 × 17 pontos feladat, ebből 2-t kell megoldani (a vizsgázó jelöli, melyik NEM értékelendő).
- Segédeszköz: függvénytáblázat, szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő. Középszinten a szóbeli nem kötelező.
- A II. feladatlapon a megoldás menetét is le kell írni; puszta eredményre nem jár teljes pont.`,
  emelt: `A VIZSGA (emelt szintű matematika, 2024-től érvényes leírás): írásbeli 240 perc, 115 pont.
- I. rész: 4 feladat (51 pont). II. rész: 5 × 16 pontos feladat, ebből 4-et kell megoldani (64 pont). Az idő a két rész között szabadon beosztható.
- Kötelező szóbeli: 35 pont, legalább 20 tételből; részei: definíció, tétel kimondása és bizonyítása, kitűzött feladat, alkalmazás.
- Segédeszköz: függvénytáblázat, szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő.
- Minden lépést indokolni kell; a felhasznált tételt meg kell nevezni.`,
};

export function graduationTutorBrief(args: SubtopicInfo & { level: GraduationLevel }): string {
  return clamp(
    [
      `VIZSGA: magyar matematika érettségi, ${args.level === 'kozep' ? 'KÖZÉPSZINT' : 'EMELT SZINT'}. A DIÁK: középiskolás (11–12. évfolyam), erre a szintre készül. ${args.level === 'kozep' ? 'Emelt szintű módszert (pl. deriválás, integrálás) csak akkor használj, ha kéri, és jelezd, hogy az emelt anyag.' : ''}`,
      subtopicFacts(args),
      GRADUATION_SITE(args.level),
      GRADUATION_EXAM[args.level],
      subtopicToc(args, args.level),
    ].filter(Boolean).join('\n\n'),
  );
}
