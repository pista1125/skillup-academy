import type { ExamType, LessonBlock } from '../../../types';
import {
  AgeShiftTimeline,
  ConsecutiveNumbersDiagram,
  RemainderEquationBar,
  TapeToEquationDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 4.7 Szöveges feladatok egyenlettel – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` egy-egy látható szakaszcímére hivatkoznak.
 */
export const szovegesEgyenlettelExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az egyenlettel megoldható szöveges feladatoknál az egyszerűbb **összeg–többszörös**, **egymást követő számok**, **átpakolós** és **életkoros** helyzetek jelennek meg. A kulcs a pontos jelölés ($x$ kiválasztása), a zárójelek helyes használata és a feladat szövegébe történő visszaellenőrzés.`,
    typicalTasks: [
      'Peti és Anna együtt $42$ matricát gyűjtött. Annának $6$-tal több van, mint Peti kétszerese. Hány van külön-külön?',
      'Három egymást követő egész szám összege $78$. Melyik a legnagyobb?',
      'Lili $10$, az édesanyja $38$ éves. Hány év múlva lesz az anya kétszer olyan idős, mint Lili?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin ez az altéma a vizsga csúcspontja: a **10. feladat** szinte mindig egy **7 pontos, kifejtős szöveges feladat** (*„Írd le a számolás menetét!”*). Gyakori benne a **törtrész és maradék** együttes kezelése, az **életkor-eltolás arányváltozással**, a **kétjegyű szám ($10a + b$)**, az **egymást követő páros/páratlan számok** és a **geometriai kerület/szög** összefüggés.`,
    typicalTasks: [
      'Az első héten a szállítmány $\\frac{2}{5}$-ét, a másodikon a maradék $\\frac{3}{4}$-ét és még $12$ darabot pakoltak el, így $33$ maradt. Mennyi volt az összes?',
      'Egy kétjegyű szám jegyeinek összege $12$. A jegyeket felcserélve $18$-cal kisebb számot kapunk. Melyik ez a szám?',
      'Egy téglalap hosszabb oldala $5\\text{ cm}$-rel rövidebb a rövidebb háromszorosánál, kerülete $54\\text{ cm}$. Mekkorák az oldalai?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Összeg és többszörös: szakaszos ábrából egyenlet',
    difficulty: 1,
    basedOn: 'Az egyenletes modellezés 5 lépése',
    problem: `Peti és Anna együtt $42$ matricát gyűjtött. Annának $6$-tal több matricája van, mint Peti matricáinak kétszerese. Hány matricája van Petinek és Annának külön-külön?`,
    figure: <TapeToEquationDiagram hideEquation />,
    steps: [
      { text: `**1. Jelölés:** válasszuk a kisebb mennyiséget, Peti matricáinak számát $x$-nek (darab).` },
      { text: `**2. Kifejezés:** Anna matricáinak száma Peti kétszeresénél $6$-tal több, azaz $2x + 6$.` },
      { text: `**3. Egyenlet:** együtt $42$ matricájuk van, így $x + (2x + 6) = 42$.` },
      { text: `**4. Megoldás:** összevonjuk az $x$-eket: $3x + 6 = 42 \\implies 3x = 36 \\implies x = 12$. Tehát Petinek $12$, Annának $2 \\cdot 12 + 6 = 30$ matricája van.` },
      { text: `**5. Ellenőrzés a szöveg alapján:** $12$ kétszerese $24$, ennél $6$-tal több $30$, és $12 + 30 = 42$. Minden feltétel igaz!` },
    ],
    answer: `Petinek $12$, Annának $30$ matricája van.`,
  },
  {
    type: 'example',
    title: 'Egymást követő számok és egyszerű életkoros feladat',
    difficulty: 1,
    basedOn: 'Összeg, különbség, többszörös és egymást követő számok',
    problem: `a) Három egymást követő egész szám összege $78$. Melyik a **legnagyobb** közülük?
b) Bori és az édesanyja életkorának összege most $48$ év. Az édesanyja pontosan $3$-szor annyi idős, mint Bori. Hány éves Bori, és hány éves az édesanyja?`,
    figure: <ConsecutiveNumbersDiagram labels={['n', 'n + 1', 'n + 2']} totalText="Összeg = 78" hideValues />,
    steps: [
      { text: `**a)** Jelölje a legkisebb számot $n$; ekkor a következő kettő $n + 1$ és $n + 2$. Egyenletük: $n + (n + 1) + (n + 2) = 78$.` },
      { text: `Összevonva: $3n + 3 = 78 \\implies 3n = 75 \\implies n = 25$. A három szám tehát $25, 26, 27$, így a **legnagyobb a $27$**. (Ellenőrzés: $25 + 26 + 27 = 78$.)` },
      { text: `**b)** Legyen Bori életkora $x$ év, ekkor édesanyja $3x$ éves. Egyenlet: $x + 3x = 48 \\implies 4x = 48 \\implies x = 12$.` },
      { text: `Bori $12$ éves, édesanyja $3 \\cdot 12 = 36$ éves. (Ellenőrzés: $12 + 36 = 48$ és $36 = 3 \\cdot 12$.)` },
    ],
    answer: `a) $27$; b) Bori $12$ éves, édesanyja $36$ éves.`,
  },
  {
    type: 'example',
    title: 'Kétjegyű szám felírása egy ismeretlennel',
    difficulty: 1,
    basedOn: 'Páros, páratlan és kétjegyű számok',
    levels: NYOLCADIK,
    problem: `Egy kétjegyű szám számjegyeinek összege $11$. Az egyes számjegye $3$-mal nagyobb a tízes számjegyénél. Melyik ez a kétjegyű szám?`,
    steps: [
      { text: `**Jelölés:** legyen a tízes számjegy $x$ (egész szám $1$ és $9$ között). Ekkor az egyes számjegy $x + 3$.` },
      { text: `**Egyenlet a számjegyek összegére:** $x + (x + 3) = 11$.` },
      { text: `**Megoldás:** $2x + 3 = 11 \\implies 2x = 8 \\implies x = 4$. A tízes számjegy $4$, az egyes számjegy $4 + 3 = 7$.` },
      { text: `**Ellenőrzés:** a $47$ kétjegyű számban $4 + 7 = 11$, és a $7$ valóban $3$-mal nagyobb a $4$-nél.` },
    ],
    answer: `$47$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Könyvespolcos átpakolás egyenlettel',
    difficulty: 2,
    basedOn: 'Az egyenletes modellezés 5 lépése',
    levels: HATODIK,
    problem: `Egy könyvespolc felső polcán **kétszer annyi** könyv van, mint az alsón. Ha a felső polcról leveszünk $9$ könyvet, és áttesszük az alsóra, akkor a két polcon pontosan ugyanannyi könyv lesz. Hány könyv volt eredetileg a két polcon külön-külön?`,
    steps: [
      { text: `**Jelölés:** legyen az alsó polcon eredetileg $x$ könyv, akkor a felső polcon $2x$ könyv volt.` },
      { text: `**Átpakolás után:** a felső polcon $2x - 9$ könyv marad, az alsóra $9$ kerül, így ott $x + 9$ könyv lesz.` },
      { text: `**Egyenlet (egyenlőek lesznek):** $2x - 9 = x + 9$.` },
      { text: `**Megoldás:** kivonunk $x$-et mindkét oldalból: $x - 9 = 9$, majd hozzáadunk $9$-et: $x = 18$. Tehát eredetileg az alsón $18$, a felsőn $2 \\cdot 18 = 36$ könyv volt.` },
      { text: `**Ellenőrzés:** $36 - 9 = 27$ és $18 + 9 = 27$, valóban egyenlő!` },
    ],
    answer: `Az alsó polcon $18$, a felső polcon $36$ könyv volt.`,
  },
  {
    type: 'example',
    title: 'Életkorok eltolása a jövőbe',
    difficulty: 2,
    basedOn: 'Életkoros feladatok egyenlettel',
    problem: `Most az apa pontosan $3$-szor annyi idős, mint a fia. $6$ év múlva kettőjük életkorának összege $68$ év lesz. Hány éves most a fiú és az apa?`,
    figure: <AgeShiftTimeline relationNote="Mindkét életkorhoz +6 év adódik, majd ezek összegére írjuk az egyenletet!" />,
    steps: [
      { text: `**Jelölés (most):** legyen a fiú most $x$ éves, így az apa most $3x$ éves.` },
      { text: `**6 év múlva:** a fiú $x + 6$, az apa $3x + 6$ éves lesz.` },
      { text: `**Egyenlet:** $(x + 6) + (3x + 6) = 68$.` },
      { text: `**Megoldás:** $4x + 12 = 68 \\implies 4x = 56 \\implies x = 14$. Most a fiú $14$, az apa $3 \\cdot 14 = 42$ éves.` },
      { text: `**Ellenőrzés:** $6$ év múlva $14 + 6 = 20$ és $42 + 6 = 48$ évesek lesznek, összegük $20 + 48 = 68$ év.` },
    ],
    answer: `Most a fiú $14$ éves, az apa $42$ éves.`,
  },
  {
    type: 'example',
    title: 'Téglalap kerülete és háromszög szögei egyenlettel',
    difficulty: 2,
    basedOn: 'Geometriai feladatok és a 7 pontos leírás',
    levels: NYOLCADIK,
    problem: `a) Egy téglalap hosszabbik oldala $5\\text{ cm}$-rel rövidebb a rövidebbik oldal háromszorosánál. A téglalap kerülete $54\\text{ cm}$. Mekkorák a téglalap oldalai?
b) Egy háromszög második szöge kétszerese az elsőnek, a harmadik szöge pedig $20^\\circ$-kal nagyobb az elsőnél. Mekkorák a háromszög szögei?`,
    steps: [
      { text: `**a) Jelölés:** legyen a rövidebb oldal $x\\text{ cm}$, ekkor a hosszabb oldal $(3x - 5)\\text{ cm}$.` },
      { text: `A kerület $K = 2(a + b)$, ezért $2(x + 3x - 5) = 54$. Osszunk $2$-vel (félkerület!): $4x - 5 = 27 \\implies 4x = 32 \\implies x = 8\\text{ cm}$. A hosszabb oldal: $3 \\cdot 8 - 5 = 19\\text{ cm}$. (Ellenőrzés: $2 \\cdot (8 + 19) = 54\\text{ cm}$.)` },
      { text: `**b) Jelölés:** az első szög legyen $\\alpha = x^\\circ$, a második $\\beta = 2x^\\circ$, a harmadik $\\gamma = (x + 20)^\\circ$.` },
      { text: `A belső szögek összege $180^\\circ$: $x + 2x + (x + 20) = 180 \\implies 4x + 20 = 180 \\implies 4x = 160 \\implies x = 40^\\circ$. A szögek: $40^\\circ$, $80^\\circ$ és $60^\\circ$. (Ellenőrzés: $40^\\circ + 80^\\circ + 60^\\circ = 180^\\circ$.)` },
    ],
    answer: `a) $8\\text{ cm}$ és $19\\text{ cm}$; b) $40^\\circ$, $80^\\circ$ és $60^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Törtrész és maradék egy háromnapos túrán',
    difficulty: 2,
    basedOn: 'Törtrészek és a maradék egyenletben',
    levels: NYOLCADIK,
    problem: `Egy háromnapos kerékpártúra első napján a csapat megtette a teljes táv $\\frac{1}{3}$-át. A második napon a **maradék** út $\\frac{3}{4}$-ét tették meg, a harmadik napon pedig a hátralévő $6\\text{ km}$-t. Hány kilométeres volt a teljes túra?`,
    figure: <RemainderEquationBar />,
    steps: [
      { text: `**1. Jelölés:** legyen a teljes túratáv $x\\text{ km}$.` },
      { text: `**2. Részek felírása:**
- 1. nap: $\\frac{1}{3}x$.
- Az 1. nap utáni maradék: $x - \\frac{1}{3}x = \\frac{2}{3}x$.
- 2. nap (a maradék $\\frac{3}{4}$-e): $\\frac{3}{4} \\cdot \\frac{2}{3}x = \\frac{1}{2}x$.` },
      { text: `**3. Egyenlet:** a három nap együtt adja a teljes $x$ utat: $\\frac{1}{3}x + \\frac{1}{2}x + 6 = x$.` },
      { text: `**4. Megoldás:** szorozzuk meg mindkét oldalt a közös nevezővel ($6$-tal): $2x + 3x + 36 = 6x \\implies 5x + 36 = 6x \\implies x = 36\\text{ km}$.` },
      { text: `**5. Ellenőrzés:** 1. nap $\\frac{1}{3}\\cdot 36 = 12\\text{ km}$ (marad $24\\text{ km}$); 2. nap $\\frac{3}{4}\\cdot 24 = 18\\text{ km}$; 3. napra marad $24 - 18 = 6\\text{ km}$.` },
    ],
    answer: `A teljes túra $36\\text{ km}$-es volt.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Életkor-arány eltolása a jövőbe és a múltba',
    difficulty: 3,
    basedOn: 'Életkoros feladatok egyenlettel',
    levels: HATODIK,
    problem: `Lili most $10$ éves, az édesanyja $38$ éves.
a) Hány év múlva lesz az édesanyja pontosan **kétszer** annyi idős, mint Lili?
b) Hány évvel ezelőtt volt az édesanyja **ötször** annyi idős, mint Lili?`,
    steps: [
      { text: `**a)** Jelölje $x$ a keresett évek számát ($x$ év múlva). Ekkor Lili $10 + x$, az édesanyja $38 + x$ éves lesz.` },
      { text: `A feltétel szerint: $38 + x = 2(10 + x) \\implies 38 + x = 20 + 2x \\implies 18 = x$. Tehát **$18$ év múlva** (Lili $28$, édesanyja $56$ éves lesz).` },
      { text: `**b)** Jelölje $y$ a keresett múltbeli évek számát ($y$ évvel ezelőtt). Ekkor Lili $10 - y$, az édesanyja $38 - y$ éves volt.` },
      { text: `A feltétel szerint: $38 - y = 5(10 - y) \\implies 38 - y = 50 - 5y \\implies 4y = 12 \\implies y = 3$. Tehát **$3$ évvel ezelőtt** (Lili $7$, édesanyja $35$ éves volt).` },
    ],
    answer: `a) $18$ év múlva; b) $3$ évvel ezelőtt.`,
  },
  {
    type: 'example',
    title: 'Törtrészek és maradék konstans összeggel',
    difficulty: 3,
    basedOn: 'Törtrészek és a maradék egyenletben',
    levels: NYOLCADIK,
    problem: `Tamás a zsebpénzéből először elköltötte a pénze $\\frac{1}{3}$-át és még $600\\text{ Ft}$-ot egy könyvre. Ezután a **maradék** pénzének a felét és még $400\\text{ Ft}$-ot költött egy társasjátékra. Így végül $2200\\text{ Ft}$-ja maradt. Mennyi pénze volt eredetileg?`,
    steps: [
      { text: `**1. Jelölés:** legyen Tamás eredeti pénze $x\\text{ Ft}$.` },
      { text: `**2. A könyv után megmaradt pénz:** $x - \\left(\\frac{1}{3}x + 600\\right) = \\frac{2}{3}x - 600$.` },
      { text: `**3. A társasjáték ára (a maradék fele + 400):** $\\frac{1}{2}\\left(\\frac{2}{3}x - 600\\right) + 400 = \\frac{1}{3}x - 300 + 400 = \\frac{1}{3}x + 100$.` },
      { text: `**4. Egyenlet a megmaradt $2200\\text{ Ft}$-ra:** a könyv utáni maradékból kivonjuk a társasjáték árát:
$$\\left(\\frac{2}{3}x - 600\\right) - \\left(\\frac{1}{3}x + 100\\right) = 2200$$
Figyelj a zárójel előtti mínuszra! $\\frac{2}{3}x - 600 - \\frac{1}{3}x - 100 = 2200 \\implies \\frac{1}{3}x - 700 = 2200 \\implies \\frac{1}{3}x = 2900 \\implies x = 8700$.` },
      { text: `**5. Ellenőrzés:** $8700$-ból a könyv $\\frac{8700}{3} + 600 = 2900 + 600 = 3500\\text{ Ft}$, marad $5200\\text{ Ft}$. A játék $\\frac{5200}{2} + 400 = 2600 + 400 = 3000\\text{ Ft}$, marad $5200 - 3000 = 2200\\text{ Ft}$.` },
    ],
    answer: `Tamásnak eredetileg $8700\\text{ Ft}$-ja volt.`,
  },
  {
    type: 'example',
    title: 'Számjegycsere kétjegyű számnál és négy páratlan szám',
    difficulty: 3,
    basedOn: 'Páros, páratlan és kétjegyű számok',
    levels: NYOLCADIK,
    problem: `a) Egy kétjegyű szám számjegyeinek összege $12$. Ha a két számjegyet felcseréljük, az eredeti számnál $18$-cal kisebb számot kapunk. Melyik az eredeti szám?
b) Négy egymást követő **páratlan** szám összege $104$. Melyik ez a négy szám?`,
    steps: [
      { text: `**a)** Legyen a tízes számjegy $x$, ekkor az egyes számjegy $12 - x$.
Az eredeti szám értéke: $10x + (12 - x) = 9x + 12$.
A felcserélt szám értéke: $10(12 - x) + x = 120 - 9x$.` },
      { text: `A felcserélt szám $18$-cal kisebb az eredetinél: $120 - 9x = (9x + 12) - 18 \\implies 120 - 9x = 9x - 6 \\implies 126 = 18x \\implies x = 7$.
Az egyes jegy $12 - 7 = 5$, így az eredeti szám **$75$**. (Ellenőrzés: $7 + 5 = 12$, és $57 = 75 - 18$.)` },
      { text: `**b)** Jelölje a négy egymást követő páratlan számot $n, n + 2, n + 4, n + 6$.
Egyenletük: $n + (n + 2) + (n + 4) + (n + 6) = 104 \\implies 4n + 12 = 104 \\implies 4n = 92 \\implies n = 23$.` },
      { text: `Mivel $23$ valóban **páratlan** egész, a négy szám: **$23, 25, 27, 29$**. (Ellenőrzés: $23 + 25 + 27 + 29 = 104$.)` },
    ],
    answer: `a) $75$; b) $23, 25, 27, 29$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Csak az x-et számolja ki, de a kérdés másik mennyiségre vonatkozik',
    wrong: `„Két szám összege $50$, a nagyobbik $8$-cal több a kisebbnél. Melyik a nagyobb?” — $x + (x + 8) = 50 \\implies x = 21$. Válasz: $21$.`,
    why: `Az $x = 21$ a **kisebbik** szám, a kérdés viszont a nagyobbikat ($x + 8$) kérdezte!`,
    right: `A nagyobbik szám $21 + 8 = 29$ (ellenőrzés: $21 + 29 = 50$).`,
  },
  {
    type: 'mistake',
    title: 'A maradék törtrésze helyett az egész törtrészét vonja le',
    levels: NYOLCADIK,
    wrong: `„Elköltötte a pénze $\\frac{1}{3}$-át, majd a maradék $\\frac{1}{4}$-ét.” — Egyenlethez $\\frac{1}{3}x + \\frac{1}{4}x$-et ír.`,
    why: `A második törtrész **nem** a teljes $x$-nek, hanem a megmaradt $\\frac{2}{3}x$-nek a negyede!`,
    right: `A második rész: $\\frac{1}{4} \\cdot \\left(\\frac{2}{3}x\\right) = \\frac{1}{6}x$, így együtt $\\frac{1}{3}x + \\frac{1}{6}x = \\frac{1}{2}x$ fogyott el.`,
  },
  {
    type: 'tip',
    title: 'Józan ész próba: életszerű-e a kapott szám?',
    body: `Ha darabszámra, életkorra vagy egymást követő egész számokra **tört** vagy **negatív** szám jön ki, ne add be a megoldást! Azonnal nézd át: nem hagytál-e ki egy zárójelet (pl. $2(x+6)$ helyett $2x+6$), vagy nem cserélted-e fel az $a - 5$ sorrendet $5 - a$-ra.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Szöveges feladat kosarakkal és átpakolással',
    points: 5,
    levels: HATODIK,
    problem: `Három kosárban összesen $84$ alma van. A második kosárban **kétszer annyi** alma van, mint az elsőben, a harmadik kosárban pedig $6$-tal kevesebb van, mint a másodikban.
a) Hány alma van az egyes kosarakban?
b) Hány almát kell áttenni a második kosárból az elsőbe, hogy abban a két kosárban ugyanannyi alma legyen?`,
    steps: [
      { text: `**Jelölés:** legyen az első kosárban $x$ alma. Ekkor a másodikban $2x$, a harmadikban $2x - 6$ alma van.` },
      { text: `**Egyenlet és megoldás (a):** $x + 2x + (2x - 6) = 84 \\implies 5x - 6 = 84 \\implies 5x = 90 \\implies x = 18$.` },
      { text: `**Kosarak tartalma:** 1. kosár $18$ alma; 2. kosár $2 \\cdot 18 = 36$ alma; 3. kosár $36 - 6 = 30$ alma. (Ellenőrzés: $18 + 36 + 30 = 84$.)` },
      { text: `**Átpakolás (b):** ha $y$ almát teszünk át a másodikból az elsőbe: $36 - y = 18 + y \\implies 18 = 2y \\implies y = 9$ alma (ekkor mindkettőben $27$ alma lesz).` },
    ],
    answer: `a) Az 1. kosárban $18$, a 2.-ban $36$, a 3.-ban $30$ alma van. b) $9$ almát kell áttenni.`,
    scoring: [
      `1 pont: a három kosár almáinak helyes jelölése ($x$, $2x$, $2x - 6$).`,
      `1 pont: az egyenlet felírása ($x + 2x + 2x - 6 = 84$).`,
      `2 pont: az egyenlet megoldása ($x = 18$) és mindhárom kosár darabszáma ($18$, $36$, $30$).`,
      `1 pont: a b) rész helyes megválaszolása ($9$ alma).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Könyvtári szállítmány: törtrészek és maradék (10. feladat)',
    points: 7,
    levels: NYOLCADIK,
    problem: `Egy iskola könyvtárába három héten át érkeztek új regények. Az első héten a teljes szállítmány $\\frac{2}{5}$-ét pakolták fel a polcokra. A második héten a **maradék** $\\frac{3}{4}$-ét és még $12$ könyvet helyeztek el. A harmadik hétre így még $33$ könyv maradt a dobozokban.

**Írd le a számolás menetét!**
a) Hány könyvből állt a teljes szállítmány?
b) Hány könyvet pakoltak fel az egyes heteken külön-külön?
c) Az első vagy a második héten pakoltak fel többet, és mennyivel?`,
    steps: [
      { text: `**1. Jelölés:** legyen a teljes szállítmány $x$ könyv. Az első héten felpakolt mennyiség $\\frac{2}{5}x$ könyv.` },
      { text: `**2. Maradék és második hét:** az első hét utáni maradék $x - \\frac{2}{5}x = \\frac{3}{5}x$. A második héten ennek $\\frac{3}{4}$-ét és még $12$ könyvet pakoltak fel: $\\frac{3}{4} \\cdot \\frac{3}{5}x + 12 = \\frac{9}{20}x + 12$.` },
      { text: `**3. Egyenlet felírása:** a három hét együtt adja a teljes szállítmányt:
$$\\frac{2}{5}x + \\frac{9}{20}x + 12 + 33 = x$$` },
      { text: `**4. Az egyenlet megoldása:** szorozzunk a közös nevezővel ($20$-szal):
$$8x + 9x + 900 = 20x \\implies 17x + 900 = 20x \\implies 3x = 900 \\implies x = 300$$
Tehát a teljes szállítmány **$300$ könyv**.` },
      { text: `**5. Heti bontás (b) és összehasonlítás (c):**
- 1. hét: $\\frac{2}{5} \\cdot 300 = 120$ könyv (marad $180$).
- 2. hét: $\\frac{3}{4} \\cdot 180 + 12 = 135 + 12 = 147$ könyv.
- 3. hét: $33$ könyv. (Ellenőrzés: $120 + 147 + 33 = 300$.)
A **második héten** pakoltak fel többet, mégpedig $147 - 120 = 27$ könyvvel.` },
    ],
    answer: `a) $300$ könyv; b) 1. héten $120$, 2. héten $147$, 3. héten $33$ könyv; c) a második héten, $27$ könyvvel többet.`,
    scoring: [
      `1 pont: az ismeretlen jelölése ($x$ könyv) és az első hét felírása ($\\frac{2}{5}x$).`,
      `1 pont: az első hét utáni maradék ($\\frac{3}{5}x$) és a második hét mennyiségének ($\\frac{9}{20}x + 12$) felírása.`,
      `1 pont: a teljes szállítmányra vonatkozó egyenlet helyes felírása.`,
      `2 pont: az egyenlet rendezése és hibátlan megoldása ($x = 300$).`,
      `1 pont: az első és a második heti mennyiségek kiszámítása ($120$ és $147$ könyv).`,
      `1 pont: a c) kérdés megválaszolása és szöveges ellenőrzés ($27$ könyvvel több a második héten).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépésben bizonytalan vagy, tekintsd át újra a Tananyag fülön az 5 lépést és a jelölési mintákat!`,
  },
];
