import type { ExamType, LessonBlock } from '../../../types';
import { FractionBars, FractionPies, bar } from '../figures';
import { FractionTransform, GroupedGrid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/** 2.2 Törtek bővítése és egyszerűsítése – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const bovitesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az egyszerűsítés minden számolási feladat kötelező végső lépése – a legtöbb javítási útmutató **legegyszerűbb alakot** vár. Önálló feladatként gyakran előkerülnek negatív előjeles törtek, nagy számok vagy szorzatalakok egyszerűsítése, illetve feltételes szöveges feladatok ($\\frac{k \\cdot a}{k \\cdot b}$).`,
    typicalTasks: [
      'Írd fel legegyszerűbb alakban: $\\frac{126}{168}$ vagy $\\frac{18 \\cdot 35}{28 \\cdot 45}$!',
      'Melyik egész $x$-re igaz, hogy $\\frac{-12}{16} = \\frac{15}{x}$?',
      'Keress olyan $\\frac{4}{7}$-del egyenlő törtet, amelynek a számlálója és nevezője összege 55!',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin önállóan is kérhetnek hiányzó számlálót vagy nevezőt, illetve legegyszerűbb alakot, de közös nevezőre hozásnál és arányos szöveges feladatoknál is elengedhetetlen. Sok pontot ment meg a **„előbb egyszerűsíts, aztán bővíts”** szabály.`,
    typicalTasks: [
      'Írd fel legegyszerűbb alakban: $\\frac{45}{75}$!',
      'Pótold a hiányzó számot: $\\frac{14}{21} = \\frac{?}{15}$!',
      'Bővítsd a $\\frac{3}{5}$ törtet 100-as nevezőre!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosoknál a bővítés és egyszerűsítés szinte mindig **ábrákhoz, pizzákhoz és szalagokhoz** kötve jelenik meg: ugyanannyi színes rész más felosztásban, kakukktojás keresése, egyszerűsítés rajz segítségével.`,
    typicalTasks: [
      'Hány nyolcad egyenlő $\\frac{3}{4}$-del?',
      'Melyik pizza mutat ugyanannyi színes részt, mint a $\\frac{2}{3}$?',
      'Egy 10 kockás csokiból 4 kockát ettünk meg. Hányad része ez egyszerűbben?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Ugyanannyi pizza más szeletekkel',
    difficulty: 1,
    basedOn: 'Egyenlő törtek: ugyanaz a rész többféleképpen',
    levels: NEGYEDIK,
    problem: `Három egyforma téglalap alakú pizzából az elsőt 3 egyenlő szeletre vágták, és 2 szeletet ettek meg ($\\frac{2}{3}$).
a) A másodikat 6 egyenlő szeletre vágták: hány szelet felel meg a $\\frac{2}{3}$-nak?
b) A harmadikat 9 egyenlő szeletre vágták: hány szelet felel meg ugyanennek?
c) Írd fel az egyenlőséget!`,
    figure: (
      <FractionBars
        rows={[
          bar(3, 2, { label: { n: 2, d: 3 } }),
          bar(6, 0, { label: { n: '?', d: 6 } }),
          bar(9, 0, { label: { n: '?', d: 9 } }),
        ]}
      />
    ),
    steps: [
      { text: `**a)** 6 szelet kétszer annyi, mint 3 szelet ($3 \\cdot 2 = 6$). Minden harmadot kettévágva a 2 színes szeletből is kétszer annyi lesz: $2 \\cdot 2 = 4$ szelet.` },
      { text: `**b)** 9 szelet háromszor annyi, mint 3 szelet ($3 \\cdot 3 = 9$). A színes szeletekből is háromszor annyi kell: $2 \\cdot 3 = 6$ szelet.` },
      {
        text: `**c)** Mindhárom szalagon ugyanakkora a színes rész, tehát a három tört egyenlő.`,
        figure: (
          <FractionBars
            rows={[
              bar(3, 2, { label: { n: 2, d: 3 } }),
              bar(6, 4, { label: { n: 4, d: 6 } }),
              bar(9, 6, { label: { n: 6, d: 9 } }),
            ]}
          />
        ),
      },
    ],
    answer: `a) 4 szelet; b) 6 szelet; c) $\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9}$.`,
  },
  {
    type: 'example',
    title: 'Csokoládékockák összevonása',
    difficulty: 1,
    basedOn: 'Egyszerűsítés: összevonás nagyobb darabokká',
    levels: NEGYEDIK,
    problem: `Egy $2 \\times 5$-ös (10 kockás) csokitáblából Dani megevett 4 kockát.
a) A tábla hányad részét ette meg tizedekben?
b) Ha két-két kockát (oszloponként) egy-egy nagyobb darabnak veszünk, 5 egyforma darabból hányat evett meg?
c) Írd fel a $\\frac{4}{10}$-et egyszerűbb törtként!`,
    figure: <GroupedGrid rows={2} cols={5} filled={4} byColumn />,
    steps: [
      { text: `**a)** Az egész tábla 10 egyforma kocka, ebből 4 színes: $\\frac{4}{10}$.` },
      {
        text: `**b)** Ha minden oszlop 2 kockáját összefogjuk egy nagyobb darabbá, összesen $10 : 2 = 5$ darab lesz, és ebből $4 : 2 = 2$ darabot evett meg Dani.`,
        figure: <GroupedGrid rows={2} cols={5} filled={4} byColumn colGroups />,
      },
      { text: `**c)** Mindkét számot 2-vel osztva: $\\frac{4 : 2}{10 : 2} = \\frac{2}{5}$. Ennél egyszerűbben már nem írható fel.` },
    ],
    answer: `a) $\\frac{4}{10}$; b) 5 darabból 2-t; c) $\\frac{2}{5}$.`,
  },
  {
    type: 'example',
    title: 'Melyik a kakukktojás?',
    difficulty: 1,
    basedOn: 'Egyenlő törtek: ugyanaz a rész többféleképpen',
    levels: NEGYEDIK,
    problem: `Négy egyforma pizza közül az elsőnek $\\frac{1}{2}$, a másodiknak $\\frac{3}{6}$, a harmadiknak $\\frac{2}{5}$, a negyediknek $\\frac{4}{8}$ része színes.
a) Melyik az egyetlen kakukktojás?
b) A $\\frac{2}{5}$ kisebb vagy nagyobb a félnél?
c) Hány tized egyenlő az $\\frac{1}{2}$-del?`,
    figure: (
      <FractionPies
        r={38}
        pies={[
          { parts: 2, filled: 1, label: { n: 1, d: 2 } },
          { parts: 6, filled: 3, label: { n: 3, d: 6 } },
          { parts: 5, filled: 2, label: { n: 2, d: 5 } },
          { parts: 8, filled: 4, label: { n: 4, d: 8 } },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Az első, a második és a negyedik pizza pontosan félig színes: $\\frac{1}{2} = \\frac{3}{6} = \\frac{4}{8}$. A kakukktojás tehát a **$\\frac{2}{5}$**.` },
      { text: `**b)** 5 szelet fele két és fél szelet lenne; a 2 szelet kevesebb ennél, tehát a $\\frac{2}{5}$ **kisebb** a félnél.` },
      { text: `**c)** 10 szelet fele 5 szelet ($1 \\cdot 5 = 5$, $2 \\cdot 5 = 10$): $\\frac{1}{2} = \\frac{5}{10}$, vagyis 5 tized.` },
    ],
    answer: `a) $\\frac{2}{5}$; b) kisebb; c) $\\frac{5}{10}$ (5 tized).`,
  },
  {
    type: 'example',
    title: 'Bővítés megadott nevezőre és számlálóra',
    difficulty: 1,
    basedOn: 'Bővítés: finomabb felosztás',
    levels: FELSO,
    problem: `a) Bővítsd a $\\frac{4}{7}$ törtet úgy, hogy a nevezője 35 legyen!
b) Bővítsd az $\\frac{5}{8}$ törtet úgy, hogy a számlálója 30 legyen!
c) Írd fel a 4 egész számot hatodokban!`,
    figure: (
      <FractionTransform
        steps={[
          { n: 4, d: 7 },
          { n: '?', d: 35 },
        ]}
        arrows={[{ op: '· ?' }]}
      />
    ),
    steps: [
      { text: `**a)** Megnézzük, hányszorosára nőtt a nevező: $35 : 7 = 5$. Ezért 5-tel bővítünk: $\\frac{4 \\cdot 5}{7 \\cdot 5} = \\frac{20}{35}$.` },
      { text: `**b)** Itt a számlálót hasonlítjuk össze: $30 : 5 = 6$. Ezért 6-tal bővítünk: $\\frac{5 \\cdot 6}{8 \\cdot 6} = \\frac{30}{48}$.` },
      { text: `**c)** A 4 egész tört alakban $\\frac{4}{1}$. Hatodokra 6-tal bővítünk: $\\frac{4 \\cdot 6}{1 \\cdot 6} = \\frac{24}{6}$.` },
    ],
    answer: `a) $\\frac{20}{35}$; b) $\\frac{30}{48}$; c) $\\frac{24}{6}$.`,
  },
  {
    type: 'example',
    title: 'Egyszerűsítés a legegyszerűbb alakra',
    difficulty: 1,
    basedOn: 'A tört legegyszerűbb alakja',
    levels: FELSO,
    problem: `Írd fel legegyszerűbb alakban az alábbi törteket!
a) $\\frac{16}{24}$
b) $\\frac{45}{75}$
c) $\\frac{42}{70}$`,
    steps: [
      { text: `**a)** Mindkettő osztható 8-cal ($\\text{LNKO}(16, 24) = 8$): $\\frac{16 : 8}{24 : 8} = \\frac{2}{3}$. A 2 és a 3 relatív prímek, kész.` },
      { text: `**b)** Mindkettő 5-re végződik, osszunk 5-tel: $\\frac{45 : 5}{75 : 5} = \\frac{9}{15}$. Még mindkettő osztható 3-mal: $\\frac{9 : 3}{15 : 3} = \\frac{3}{5}$. (Egy lépésben 15-tel is oszthattunk volna.)` },
      { text: `**c)** Mindkettő páros: $\\frac{42 : 2}{70 : 2} = \\frac{21}{35}$. Mindkettő osztható 7-tel: $\\frac{21 : 7}{35 : 7} = \\frac{3}{5}$. (Egy lépésben 14-gyel is oszthattunk volna.)` },
    ],
    answer: `a) $\\frac{2}{3}$; b) $\\frac{3}{5}$; c) $\\frac{3}{5}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szalagok továbbosztása és összevetése',
    difficulty: 2,
    basedOn: 'Bővítés: finomabb felosztás',
    levels: NEGYEDIK,
    problem: `Három egyforma papírcsíkból az elsőnek $\\frac{3}{4}$ része színes.
a) Hány nyolcadot színezzünk ki a másodikon, hogy ugyanakkora legyen?
b) A harmadikat 12 részre osztottuk, és 8 részt színeztünk ki ($\\frac{8}{12}$). Ugyanannyi ez, mint a $\\frac{3}{4}$?
c) Milyen egyszerűbb tört egyenlő a $\\frac{8}{12}$-del, ha 4-gyel osztunk?`,
    figure: (
      <FractionBars
        rows={[
          bar(4, 3, { label: { n: 3, d: 4 }, sub: 2 }),
          bar(8, 0, { label: { n: '?', d: 8 } }),
          bar(12, 8, { label: { n: 8, d: 12 } }),
        ]}
      />
    ),
    steps: [
      { text: `**a)** A 4 negyedből kettévágással 8 nyolcad lesz ($4 \\cdot 2 = 8$). A 3 színes részből is kétszer annyi kell: $3 \\cdot 2 = 6$, tehát **6 nyolcadot** ($\\frac{6}{8}$).` },
      { text: `**b)** Nézzük meg, hány tizenketted egyenlő a $\\frac{3}{4}$-del: $12 : 4 = 3$, tehát 3-mal bővítve $\\frac{3 \\cdot 3}{4 \\cdot 3} = \\frac{9}{12}$. A 8 tizenketted kevesebb, mint a 9 tizenketted, tehát **nem egyenlő** vele.` },
      { text: `**c)** A 8-at és a 12-t is 4-gyel elosztva: $\\frac{8 : 4}{12 : 4} = \\frac{2}{3}$.` },
    ],
    answer: `a) 6 nyolcadot; b) nem; c) $\\frac{2}{3}$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó szám kétlépéses úton',
    difficulty: 2,
    basedOn: 'Hiányzó számláló vagy nevező megkeresése',
    levels: FELSO,
    problem: `Pótold a hiányzó számokat!
a) $\\frac{14}{21} = \\frac{?}{15}$
b) $\\frac{20}{32} = \\frac{25}{?}$
c) $\\frac{?}{28} = \\frac{15}{35}$`,
    figure: (
      <FractionTransform
        steps={[
          { n: 14, d: 21 },
          { n: 2, d: 3 },
          { n: '?', d: 15 },
        ]}
        arrows={[{ op: ': 7' }, { op: '· 5' }]}
      />
    ),
    steps: [
      { text: `**a)** A 21 nem osztója a 15-nek, ezért **előbb egyszerűsítsünk** 7-tel: $\\frac{14}{21} = \\frac{2}{3}$. Most már könnyű 15-ös nevezőre bővíteni ($15 : 3 = 5$): $\\frac{2 \\cdot 5}{3 \\cdot 5} = \\frac{10}{15}$, tehát a hiányzó szám **10**.` },
      { text: `**b)** Egyszerűsítsünk 4-gyel: $\\frac{20}{32} = \\frac{5}{8}$. A 25-ös számlálóhoz 5-tel bővítünk ($25 : 5 = 5$): $\\frac{5 \\cdot 5}{8 \\cdot 5} = \\frac{25}{40}$, tehát a hiányzó szám **40**.` },
      { text: `**c)** Egyszerűsítsük a jobb oldalt 5-tel: $\\frac{15}{35} = \\frac{3}{7}$. A 28-as nevezőhöz 4-gyel bővítünk ($28 : 7 = 4$): $\\frac{3 \\cdot 4}{7 \\cdot 4} = \\frac{12}{28}$, tehát a hiányzó szám **12**.` },
    ],
    answer: `a) 10; b) 40; c) 12.`,
  },
  {
    type: 'example',
    title: 'Vegyes számok és egész számok egyszerűsítése',
    difficulty: 2,
    basedOn: 'Egész számok és vegyes számok egyszerűsítése',
    levels: FELSO,
    problem: `a) Egyszerűsítsd a $3\\frac{12}{18}$ vegyes szám törtrészét!
b) Írd fel legegyszerűbb vegyes számként a $\\frac{36}{15}$-öt!
c) Melyik nagyobb: $2\\frac{6}{10}$ vagy $\\frac{52}{20}$?`,
    steps: [
      { text: `**a)** A 3 egész változatlan marad, csak a $\\frac{12}{18}$-at egyszerűsítjük 6-tal: $\\frac{12 : 6}{18 : 6} = \\frac{2}{3}$. Eredmény: $3\\frac{2}{3}$.` },
      { text: `**b)** Előbb egyszerűsítsünk 3-mal: $\\frac{36}{15} = \\frac{12}{5}$. Ezután alakítsuk vegyes számmá ($12 : 5 = 2$, maradék 2): $2\\frac{2}{5}$.` },
      { text: `**c)** Hozzuk mindkettőt legegyszerűbb vegyes számmá: $2\\frac{6}{10} = 2\\frac{3}{5}$, és $\\frac{52}{20} = \\frac{13}{5} = 2\\frac{3}{5}$. A két szám tehát **egyenlő**.` },
    ],
    answer: `a) $3\\frac{2}{3}$; b) $2\\frac{2}{5}$; c) egyenlők.`,
  },
  {
    type: 'example',
    title: 'Szavazás és 100-as nevező',
    difficulty: 2,
    basedOn: 'Bővítés: finomabb felosztás',
    levels: FELSO,
    problem: `Egy 40 fős csoportból 24-en a kirándulásra szavaztak.
a) A csoport hányad része szavazott így (legegyszerűbb alakban)?
b) Írd fel ezt a törtet 100-as nevezővel!
c) Egy 25 fős csoportban ugyanilyen arányban hányan szavaztak a kirándulásra?`,
    steps: [
      { text: `**a)** A szavazók aránya $\\frac{24}{40}$. Mindkettő osztható 8-cal: $\\frac{24 : 8}{40 : 8} = \\frac{3}{5}$.` },
      { text: `**b)** Bővítsük a $\\frac{3}{5}$-öt 100-as nevezőre ($100 : 5 = 20$): $\\frac{3 \\cdot 20}{5 \\cdot 20} = \\frac{60}{100}$.` },
      { text: `**c)** Bővítsük a $\\frac{3}{5}$-öt 25-ös nevezőre ($25 : 5 = 5$): $\\frac{3 \\cdot 5}{5 \\cdot 5} = \\frac{15}{25}$, tehát **15 fő** szavazott a kirándulásra.` },
    ],
    answer: `a) $\\frac{3}{5}$; b) $\\frac{60}{100}$; c) 15 fő.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Nagy számok és szorzatok egyszerűsítése',
    difficulty: 3,
    basedOn: 'A tört legegyszerűbb alakja',
    levels: FELSO,
    problem: `Egyszerűsítsd legegyszerűbb alakra az alábbi kifejezéseket!
a) $\\frac{84}{126}$
b) $\\frac{135}{180}$
c) $\\frac{18 \\cdot 25}{15 \\cdot 24}$`,
    steps: [
      { text: `**a)** Mindkettő páros: $\\frac{84}{126} = \\frac{42}{63}$. A 42 és a 63 is osztható 21-gyel (vagy 3-mal, majd 7-tel): $\\frac{42 : 21}{63 : 21} = \\frac{2}{3}$.` },
      { text: `**b)** Mindkettő osztható 5-tel: $\\frac{135}{180} = \\frac{27}{36}$. Mindkettő osztható 9-cel: $\\frac{27 : 9}{36 : 9} = \\frac{3}{4}$.` },
      { text: `**c)** Ne szorozzunk össze! Tényezőnként egyszerűsítünk: 18 és 24 osztható 6-tal (marad 3 és 4); 25 és 15 osztható 5-tel (marad 5 és 3). Így $\\frac{3 \\cdot 5}{3 \\cdot 4}$ marad, ahol a 3-asok is kiesnek: $\\frac{5}{4} = 1\\frac{1}{4}$.` },
    ],
    answer: `a) $\\frac{2}{3}$; b) $\\frac{3}{4}$; c) $\\frac{5}{4} = 1\\frac{1}{4}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő törtek adott feltételekkel',
    difficulty: 3,
    basedOn: 'Egyenlő törtek adott feltételekkel',
    levels: NYOLCADIK,
    problem: `a) Keress olyan $\\frac{4}{7}$-del egyenlő törtet, amelyben a számláló és a nevező összege 55!
b) Keress olyan $\\frac{5}{9}$-del egyenlő törtet, amelyben a nevező 24-gyel nagyobb a számlálónál!
c) Hány olyan $\\frac{3}{8}$-dal egyenlő pozitív tört van, amelynek a nevezője 50-nél kisebb?`,
    steps: [
      { text: `**a)** A keresett tört $\\frac{4k}{7k}$ alakú. Az összeg feltétele: $4k + 7k = 55 \\Rightarrow 11k = 55 \\Rightarrow k = 5$. A tört tehát $\\frac{4 \\cdot 5}{7 \\cdot 5} = \\frac{20}{35}$.` },
      { text: `**b)** A keresett tört $\\frac{5k}{9k}$ alakú. A különbség: $9k - 5k = 24 \\Rightarrow 4k = 24 \\Rightarrow k = 6$. A tört tehát $\\frac{5 \\cdot 6}{9 \\cdot 6} = \\frac{30}{54}$.` },
      { text: `**c)** A tört $\\frac{3k}{8k}$ alakú ($k$ pozitív egész). A feltétel: $8k < 50 \\Rightarrow k \\le 6$, vagyis $k \\in \\{1, 2, 3, 4, 5, 6\\}$. Ez **6 darab** tört.` },
    ],
    answer: `a) $\\frac{20}{35}$; b) $\\frac{30}{54}$; c) 6 darab.`,
  },
  {
    type: 'example',
    title: 'Eltolásos feladat és előjelcsapda',
    difficulty: 3,
    basedOn: 'Negatív törtek és előjelek',
    levels: NYOLCADIK,
    problem: `a) Ha a $\\frac{3}{4}$ tört számlálójához 6-ot adunk, mennyit kell a nevezőjéhez adni, hogy a tört értéke ne változzon?
b) Melyik egész $x$-re igaz, hogy $\\frac{-18}{24} = \\frac{x}{-12}$?
c) Egyszerűsítsd pozitív nevezőjűre: $\\frac{-15}{-25}$.`,
    steps: [
      { text: `**a)** Az új számláló $3 + 6 = 9$, ami az eredeti 3-nak a **3-szorosa**. Hogy az érték maradjon, a nevezőt is 3-szorosára bővítjük: $4 \\cdot 3 = 12$. Tehát $12 - 4 = 8$-at kell hozzáadni.` },
      { text: `**b)** Egyszerűsítsük a bal oldalt 6-tal: $\\frac{-18}{24} = -\\frac{3}{4}$. Tegyük a mínuszjelet a nevezőbe, mert a jobb oldalon is ott van: $\\frac{3}{-4}$. Innen 3-mal bővítve $\\frac{9}{-12}$, tehát **$x = 9$**. *(Vigyázat: $x = -9$ esetén $\\frac{-9}{-12} = +\\frac{3}{4}$ lenne!)*` },
      { text: `**c)** Mindkét tag negatív, így a tört pozitív: $\\frac{-15}{-25} = \\frac{15}{25} = \\frac{3}{5}$.` },
    ],
    answer: `a) 8-at; b) $x = 9$; c) $\\frac{3}{5}$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Hozzáadással bővít vagy kivonással egyszerűsít',
    wrong: `$\\frac{3}{4} = \\frac{3 + 2}{4 + 2} = \\frac{5}{6}$`,
    why: `A tört értéke csak akkor marad változatlan, ha mindkét tagot ugyanazzal a számmal **szorozzuk** vagy **osztjuk**. Hozzáadáskor és kivonáskor eltolódik az arány.`,
    right: `Mindig ellenőrizd, hogy **szoroztál** vagy **osztottál**-e – soha ne adj hozzá és ne vonj ki!`,
  },
  {
    type: 'mistake',
    title: 'Félúton megáll egyszerűsítéskor',
    levels: FELSO,
    wrong: `„A $\\frac{30}{45}$ legegyszerűbb alakja $\\frac{10}{15}$, mert elosztottam 3-mal.”`,
    why: `A 10 és a 15 még mindkettő osztható 5-tel, tehát a tört nincs legegyszerűbb alakban.`,
    right: `Egyszerűsítés után mindig nézd meg, maradt-e 1-nél nagyobb közös osztó: $\\frac{10 : 5}{15 : 5} = \\frac{2}{3}$.`,
  },
  {
    type: 'mistake',
    title: 'Összeget egyszerűsít szorzat helyett',
    levels: FELSO,
    wrong: `$\\frac{3 + 5}{3 + 7} = \\frac{5}{7}$`,
    why: `Összeadás tagjait nem szabad kihúzni! $\\frac{3 + 5}{3 + 7} = \\frac{8}{10} = \\frac{4}{5} \\neq \\frac{5}{7}$.`,
    right: `Csak **szorzótényezővel** egyszerűsíts; összeget előbb add össze, és csak az eredményt egyszerűsítsd!`,
  },
  {
    type: 'tip',
    title: 'Gyorspróba 2-vel, 3-mal, 5-tel',
    body: `Amikor úgy érzed, végeztél az egyszerűsítéssel, futtass le egy 3 másodperces ellenőrzést: mindkét szám **páros** (osztható 2-vel)? Mindkettő **0-ra vagy 5-re** végződik (osztható 5-tel)? Mindkettőben a **számjegyek összege** osztható 3-mal? Ha egyik sem, már csak nagyobb prímek (7, 11, 13…) jöhetnek szóba.`,
  },
  {
    type: 'tip',
    title: 'Előbb egyszerűsíts, aztán bővíts!',
    levels: FELSO,
    body: `Ha két tört egyenlőségében a két nevező nem osztója egymásnak (például $\\frac{14}{21} = \\frac{?}{15}$), ne keress törtszámú szorzót: hozd legegyszerűbb alakra az ismert törtet ($\\frac{2}{3}$), és onnan egy lépés a cél ($\\frac{10}{15}$).`,
  },

  // ── Így jöhet a felvételin (exam-task, 3 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Egyenlő törtek és előjelek a felvételin',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Írd fel legegyszerűbb alakban: $\\frac{108}{144}$!
b) Melyik egész $x$-re igaz, hogy $\\frac{-12}{16} = \\frac{15}{x}$?
c) Keress olyan $\\frac{3}{4}$-del egyenlő pozitív törtet, amelynek számlálója és nevezője összege 91!
d) Hány olyan $\\frac{3}{4}$-del egyenlő pozitív tört van, amelynek a nevezője kétjegyű szám?`,
    steps: [
      { text: `**a)** Mindkettő osztható 36-tal (vagy lépésenként $:12 \\to \\frac{9}{12}$, majd $:3 \\to \\frac{3}{4}$): $\\frac{108}{144} = \\frac{3}{4}$.` },
      { text: `**b)** Egyszerűsítsünk 4-gyel: $\\frac{-12}{16} = -\\frac{3}{4} = \\frac{3}{-4}$. A 15-ös számlálóhoz 5-tel bővítünk: $\\frac{15}{-20}$, tehát $x = -20$.` },
      { text: `**c)** A tört $\\frac{3k}{4k}$ alakú. $3k + 4k = 7k = 91 \\Rightarrow k = 13$. A keresett tört: $\\frac{3 \\cdot 13}{4 \\cdot 13} = \\frac{39}{52}$.` },
      { text: `**d)** A nevező $4k$, és kétjegyű: $10 \\le 4k \\le 99$. A legkisebb megfelelő $k = 3$ ($4 \\cdot 3 = 12$), a legnagyobb $k = 24$ ($4 \\cdot 24 = 96$). A darabszám: $24 - 3 + 1 = 22$.` },
    ],
    answer: `a) $\\frac{3}{4}$; b) $x = -20$; c) $\\frac{39}{52}$; d) 22 darab.`,
    scoring: [
      `a) 1 pont: csak a legegyszerűbb alak ($\\frac{3}{4}$) ér pontot.`,
      `b) 1 pont: helyes előjellel ($x = -20$).`,
      `c) 1 pont: $k = 13$ és a $\\frac{39}{52}$ tört.`,
      `d) 2 pont: 1 pont a $3 \\le k \\le 24$ határok megtalálásáért, 1 pont a 22 db-ért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Egyszerűsítés, hiányzó szám, versenyarány',
    points: 4,
    levels: HATODIK,
    problem: `a) Írd fel legegyszerűbb alakban: $\\frac{36}{60}$!
b) Pótold a hiányzó számot: $\\frac{18}{27} = \\frac{?}{21}$!
c) Írd fel legegyszerűbb alakú vegyes számként: $\\frac{46}{12}$!
d) Egy kvízen Anna 20 kérdésből 16-ra, Bence 25 kérdésből 20-ra válaszolt helyesen. Írd fel mindkettőt legegyszerűbb törtként, és döntsd el, kinek jobb az aránya!`,
    steps: [
      { text: `**a)** Mindkettő osztható 12-vel (vagy $:6 \\to \\frac{6}{10}$, majd $:2 \\to \\frac{3}{5}$): $\\frac{36}{60} = \\frac{3}{5}$.` },
      { text: `**b)** Előbb egyszerűsítünk 9-cel: $\\frac{18}{27} = \\frac{2}{3}$. Ezután 7-tel bővítünk: $\\frac{2 \\cdot 7}{3 \\cdot 7} = \\frac{14}{21}$, tehát a hiányzó szám **14**.` },
      { text: `**c)** Egyszerűsítsünk 2-vel: $\\frac{46}{12} = \\frac{23}{6}$. Vegyes számként ($23 : 6 = 3$, maradék 5): $3\\frac{5}{6}$.` },
      { text: `**d)** Anna: $\\frac{16}{20} = \\frac{4}{5}$. Bence: $\\frac{20}{25} = \\frac{4}{5}$. Mindkettőjük aránya pontosan **egyforma**.` },
    ],
    answer: `a) $\\frac{3}{5}$; b) 14; c) $3\\frac{5}{6}$; d) Anna: $\\frac{4}{5}$, Bence: $\\frac{4}{5}$, egyforma az arányuk.`,
    scoring: [
      `a) 1 pont: legegyszerűbb alak.`,
      `b) 1 pont.`,
      `c) 1 pont: mind az egész, mind a legegyszerűbb törtrész helyes.`,
      `d) 1 pont: mindkét egyszerűsítés és a helyes döntés.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Színes szalagok',
    points: 4,
    levels: NEGYEDIK,
    problem: `Az ábrán a felső szalag 12 egyenlő részből áll.
a) A felső szalag hányad része színes?
b) Ha négyesével összeragasztjuk a kis részeket, 3 nagy rész lesz. Hány nagy rész lesz színes, és milyen egyszerűbb tört ez?
c) Egy ugyanakkora, 6 egyenlő részre vágott szalagból hány részt kell kiszínezni, hogy ugyanannyi legyen, mint a $\\frac{2}{3}$?
d) Igaz-e, hogy $\\frac{4}{6} = \\frac{2}{3}$? Indokold meg egy mondatban!`,
    figure: (
      <FractionBars
        rows={[
          bar(12, 8, { label: { n: 8, d: 12 } }),
          bar(3, 0, { label: { n: '?', d: 3 } }),
        ]}
      />
    ),
    steps: [
      { text: `**a)** 12 részből 8 színes: $\\frac{8}{12}$.` },
      { text: `**b)** $8 : 4 = 2$ nagy rész lesz színes a 3-ból, ez a **$\\frac{2}{3}$** tört.` },
      { text: `**c)** 6 rész kétszer annyi, mint 3 rész, ezért $2 \\cdot 2 = 4$ részt kell kiszínezni ($\\frac{4}{6}$).` },
      { text: `**d)** Igen, mert ha minden harmadot kettévágunk, kétszer annyi színes rész és kétszer annyi összes rész lesz, de a színes terület nem változik.` },
    ],
    answer: `a) $\\frac{8}{12}$; b) 2 nagy rész, $\\frac{2}{3}$; c) 4 részt ($\\frac{4}{6}$); d) igen (minden harmadot kettévágva kétszer annyi színes és kétszer annyi összes rész lesz).`,
    scoring: [
      `a) 1 pont.`,
      `b) 1 pont: 2 nagy rész és $\\frac{2}{3}$.`,
      `c) 1 pont.`,
      `d) 1 pont: helyes válasz rövid indoklással.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
