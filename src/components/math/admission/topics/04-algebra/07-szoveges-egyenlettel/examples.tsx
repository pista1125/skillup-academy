import type { ExamType, LessonBlock } from '../../../types';
import { TapeDiagram } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  AgeShiftTimeline,
  ConsecutiveNumbersDiagram,
  ModelTable,
  RectangleHalfPerimeter,
  RemainderEquationBar,
  TapeToEquationDiagram,
  TransferBalance,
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
    body: `A 6. osztályos felvételin az egyenlettel megoldható szöveges feladatoknál az egyszerűbb **összeg–többszörös** (részes), **egymást követő számok**, **átpakolós**, **kétféle jegy vagy érme** és **életkoros** helyzetek jelennek meg. A kulcs a pontos jelölés ($x$ kiválasztása), a zárójelek helyes használata és a feladat szövegébe történő visszaellenőrzés.`,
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
    title: 'Papírgyűjtés három osztályban',
    difficulty: 1,
    basedOn: 'Részes feladatok: szakaszos ábrából egyenlet',
    levels: HATODIK,
    problem: `A papírgyűjtésen a három hatodik osztály összesen $255\\text{ kg}$ papírt gyűjtött. A 6.b kétszer annyit gyűjtött, mint a 6.a, a 6.c pedig $15\\text{ kg}$-mal többet, mint a 6.a. Hány kilogramm papírt gyűjtött az egyes osztály?`,
    figure: (
      <TapeDiagram
        unit={64}
        labelWidth={50}
        rows={[
          { label: '6.a', segs: [{ w: 1, text: '?' }] },
          { label: '6.b', segs: [{ w: 1 }, { w: 1 }] },
          { label: '6.c', segs: [{ w: 1 }, { w: 0.7, text: '15', tone: 'extra' }] },
        ]}
        total="255 kg"
      />
    ),
    steps: [
      { text: `**1. Jelölés:** mindkét másik osztályt a 6.a-hoz hasonlítják, ezért legyen a 6.a által gyűjtött papír $x\\text{ kg}$.` },
      { text: `**2. Kifejezések:** a 6.b $2x\\text{ kg}$-ot, a 6.c $(x + 15)\\text{ kg}$-ot gyűjtött. Az ábrán ez négy egyforma szakasz és egy $15$-ös többlet.` },
      { text: `**3. Egyenlet:** $x + 2x + (x + 15) = 255$.` },
      { text: `**4. Megoldás:** $4x + 15 = 255 \\implies 4x = 240 \\implies x = 60$. A 6.a $60\\text{ kg}$-ot, a 6.b $2 \\cdot 60 = 120\\text{ kg}$-ot, a 6.c $60 + 15 = 75\\text{ kg}$-ot gyűjtött.` },
      { text: `**5. Ellenőrzés a szövegben:** a $120$ valóban kétszerese a $60$-nak, a $75$ valóban $15$-tel több a $60$-nál, és $60 + 120 + 75 = 255$. ✓` },
    ],
    answer: `A 6.a $60\\text{ kg}$, a 6.b $120\\text{ kg}$, a 6.c $75\\text{ kg}$ papírt gyűjtött.`,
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
    title: 'Mozijegyek kétféle áron',
    difficulty: 2,
    basedOn: 'Kétféle dolog: darabszám és érték',
    problem: `Egy sportegyesület $24$ mozijegyet vett a csapatnak. A gyerekjegy $1400\\text{ Ft}$, a felnőttjegy $2100\\text{ Ft}$ volt, és összesen $38\\,500\\text{ Ft}$-ot fizettek. Hány gyerekjegyet és hány felnőttjegyet vettek?`,
    steps: [
      {
        text: `**1. Jelölés és adattáblázat:** legyen a gyerekjegyek száma $x$. Mivel összesen $24$ jegy volt, a felnőttjegyek száma $24 - x$.`,
        figure: (
          <ModelTable
            headers={['Jegy', 'Darab', 'Egy jegy (Ft)', 'Érték (Ft)']}
            rows={[
              ['gyerek', 'x', '1400', '1400x'],
              ['felnőtt', '24 − x', '2100', '2100 · (24 − x)'],
            ]}
            colWidths={[90, 90, 110, 150]}
            note="Összesen: 38 500 Ft"
          />
        ),
      },
      { text: `**2. Egyenlet:** a kétféle jegy ára együtt $38\\,500\\text{ Ft}$: $1400x + 2100 \\cdot (24 - x) = 38\\,500$.` },
      { text: `**3. Megoldás:** a zárójel felbontása után $1400x + 50\\,400 - 2100x = 38\\,500$, azaz $50\\,400 - 700x = 38\\,500$. Ebből $700x = 11\\,900$, így $x = 17$. Gyerekjegy $17$, felnőttjegy $24 - 17 = 7$ darab.` },
      { text: `**4. Ellenőrzés a szövegben:** $17 + 7 = 24$ jegy ✓; $17 \\cdot 1400 = 23\\,800$ és $7 \\cdot 2100 = 14\\,700$, együtt $38\\,500\\text{ Ft}$ ✓.` },
      { text: `**Másik út (csere, 4.6):** ha mind a $24$ jegy felnőttjegy lenne, $24 \\cdot 2100 = 50\\,400\\text{ Ft}$ lenne az ár, ez $11\\,900$-zal több. Egy felnőttjegy gyerekjegyre cserélése $700\\text{ Ft}$-tal csökkenti az árat, így $11\\,900 : 700 = 17$ gyerekjegy kell. Ugyanaz, mint az egyenlet $50\\,400 - 700x$ sora.` },
    ],
    answer: `$17$ gyerekjegyet és $7$ felnőttjegyet vettek.`,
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
      {
        text: `A kerület $K = 2(a + b)$, ezért két szomszédos oldal összege a félkerület, $54 : 2 = 27\\text{ cm}$.`,
        figure: <RectangleHalfPerimeter halfLabel="x + (3x − 5) = 54 : 2" />,
      },
      { text: `Egyenlettel: $2(x + 3x - 5) = 54$. Osszunk $2$-vel (félkerület!): $4x - 5 = 27 \\implies 4x = 32 \\implies x = 8\\text{ cm}$. A hosszabb oldal: $3 \\cdot 8 - 5 = 19\\text{ cm}$. (Ellenőrzés: $2 \\cdot (8 + 19) = 54\\text{ cm}$.)` },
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
- az első napon: $\\frac{1}{3}x$.
- az első nap utáni maradék: $x - \\frac{1}{3}x = \\frac{2}{3}x$.
- a második napon (a maradék $\\frac{3}{4}$-e): $\\frac{3}{4} \\cdot \\frac{2}{3}x = \\frac{1}{2}x$.` },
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
    title: 'Matricaátadás, amely után megfordul a sorrend',
    difficulty: 3,
    basedOn: 'Összeg, különbség, többszörös és egymást követő számok',
    levels: HATODIK,
    problem: `Emmának háromszor annyi matricája van, mint Daninak. Emma odaad Daninak $14$ matricát, és ezután Daninak $2$-vel több matricája lesz, mint Emmának. Hány matricája volt eredetileg Daninak és Emmának?`,
    steps: [
      {
        text: `**1. Jelölés és kifejezések:** Emmát Danihoz hasonlítják, ezért legyen Dani matricáinak száma eredetileg $x$, Emmáé $3x$. Az átadás után Emmának $3x - 14$, Daninak $x + 14$ matricája lesz.`,
        figure: (
          <TransferBalance
            nameA="Emma"
            nameB="Dani"
            beforeA="3x"
            beforeB="x"
            amount="14"
            afterA="3x − 14"
            afterB="x + 14"
            note="Utána Dani 2-vel több: x + 14 = (3x − 14) + 2"
          />
        ),
      },
      { text: `**2. Egyenlet:** Az átadás után Dani matricáinak száma $2$-vel több, mint Emmáé, vagyis Dani matricái $=$ Emma matricái $+ 2$: $x + 14 = (3x - 14) + 2$.` },
      { text: `**3. Megoldás:** $x + 14 = 3x - 12$. Kivonunk mindkét oldalból $x$-et, és hozzáadunk $12$-t: $26 = 2x$, így $x = 13$. Daninak eredetileg $13$, Emmának $3 \\cdot 13 = 39$ matricája volt.` },
      { text: `**4. Ellenőrzés a szövegben:** $39$ valóban háromszorosa a $13$-nak ✓. Átadás után Emmának $39 - 14 = 25$, Daninak $13 + 14 = 27$ matricája lesz, és $27$ valóban $2$-vel több a $25$-nél ✓. (A sorrend megfordult: eddig Emmának volt több.)` },
    ],
    answer: `Daninak eredetileg $13$, Emmának $39$ matricája volt.`,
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
$$
\\left(\\frac{2}{3}x - 600\\right) - \\left(\\frac{1}{3}x + 100\\right) = 2200
$$
Figyelj a zárójel előtti mínuszra! $\\frac{2}{3}x - 600 - \\frac{1}{3}x - 100 = 2200 \\implies \\frac{1}{3}x - 700 = 2200 \\implies \\frac{1}{3}x = 2900 \\implies x = 8700$.` },
      { text: `**5. Ellenőrzés:** $8700$-ból a könyv $\\frac{8700}{3} + 600 = 2900 + 600 = 3500\\text{ Ft}$, marad $5200\\text{ Ft}$. A játék $\\frac{5200}{2} + 400 = 2600 + 400 = 3000\\text{ Ft}$, marad $5200 - 3000 = 2200\\text{ Ft}$.` },
    ],
    answer: `Tamásnak eredetileg $8700\\text{ Ft}$-ja volt.`,
  },
  {
    type: 'example',
    title: 'Nagymama és unokája: változó arány',
    difficulty: 3,
    basedOn: 'Életkoros feladatok egyenlettel',
    levels: NYOLCADIK,
    problem: `A nagymama most $5$-ször annyi idős, mint az unokája, Zoé. $12$ év múlva a nagymama már csak $3$-szor annyi idős lesz, mint Zoé.
a) Hány éves most Zoé és a nagymama?
b) Hány évvel ezelőtt volt a nagymama $9$-szer annyi idős, mint Zoé?`,
    steps: [
      {
        text: `**a) Jelölés és adattáblázat:** a nagymama korát Zoéhoz hasonlítják, ezért legyen Zoé most $x$ éves. A nagymama most $5x$ éves.`,
        figure: (
          <ModelTable
            headers={['Ki?', 'Most (év)', '12 év múlva (év)']}
            rows={[
              ['Zoé', 'x', 'x + 12'],
              ['nagymama', '5x', '5x + 12'],
            ]}
            note="Még fel nem használt mondat: 12 év múlva 3-szor annyi"
          />
        ),
      },
      { text: `**Egyenlet:** $12$ év múlva a nagymama kora Zoé **akkori** korának háromszorosa: $5x + 12 = 3 \\cdot (x + 12)$.` },
      { text: `**Megoldás:** $5x + 12 = 3x + 36 \\implies 2x = 24 \\implies x = 12$. Zoé most $12$, a nagymama $5 \\cdot 12 = 60$ éves. **Ellenőrzés a szövegben:** $60 = 5 \\cdot 12$ ✓; $12$ év múlva $24$ és $72$ évesek lesznek, és $72 = 3 \\cdot 24$ ✓.` },
      { text: `**b)** Legyen a keresett idő $y$ év. Akkor Zoé $12 - y$, a nagymama $60 - y$ éves volt. Egyenlet: $60 - y = 9 \\cdot (12 - y)$, azaz $60 - y = 108 - 9y$. Mindkét oldalhoz $9y$-t adva és $60$-at kivonva: $8y = 48$, $y = 6$.` },
      { text: `**Ellenőrzés a szövegben:** $6$ évvel ezelőtt Zoé $6$, a nagymama $54$ éves volt, és $54 = 9 \\cdot 6$ ✓. Az $y = 6$ értelmes is, mert kisebb Zoé mostani koránál.` },
    ],
    answer: `a) Zoé most $12$, a nagymama $60$ éves; b) $6$ évvel ezelőtt.`,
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
    wrong: `„Két szám összege $50$, a nagyobbik $8$-cal több a kisebbnél. Melyik a nagyobb?” $x + (x + 8) = 50 \\implies x = 21$. Válasz: $21$.`,
    why: `Az $x = 21$ a **kisebbik** szám, a kérdés viszont a nagyobbikat ($x + 8$) kérdezte!`,
    right: `A nagyobbik szám $21 + 8 = 29$ (ellenőrzés: $21 + 29 = 50$).`,
  },
  {
    type: 'mistake',
    title: 'A saját egyenletébe helyettesít vissza, ezért nem veszi észre a rossz felírást',
    wrong: `„Bálint idén $7$-tel több könyvet olvasott, mint Lili. Együtt $41$ könyvet olvastak.” Diák: Lili $x$, Bálint $x - 7$; $2x - 7 = 41$, $x = 24$, Bálint $17$. Ellenőrzés: $24 + 17 = 41$ ✓.`,
    why: `Az ellenőrzés csak azt mutatja, hogy a **hibás** egyenletet jól oldotta meg. A szövegbe visszaolvasva rögtön kiderül: Bálintnak $17$ könyve kevesebb, mint Lili $24$ könyve, pedig **$7$-tel többet** olvasott.`,
    right: `Bálint $x + 7$ könyvet olvasott: $2x + 7 = 41$, $x = 17$. Lili $17$, Bálint $24$ könyvet olvasott. Szövegben: $24$ valóban $7$-tel több a $17$-nél, és $17 + 24 = 41$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'A maradék törtrésze helyett az egész törtrészét vonja le',
    levels: NYOLCADIK,
    wrong: `„Elköltötte a pénze $\\frac{1}{3}$-át, majd a maradék $\\frac{1}{4}$-ét.” Egyenlethez $\\frac{1}{3}x + \\frac{1}{4}x$-et ír.`,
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
      {
        text: `**Átpakolás (b):** ha $y$ almát teszünk át a másodikból az elsőbe, a másodikban $36 - y$, az elsőben $18 + y$ alma lesz. Ezek egyenlők: $36 - y = 18 + y \\implies 18 = 2y \\implies y = 9$ alma.`,
        figure: (
          <TransferBalance
            nameA="2. kosár"
            nameB="1. kosár"
            beforeA="36"
            beforeB="18"
            amount="y"
            afterA="36 − y"
            afterB="18 + y"
            note="Utána egyenlők: 36 − y = 18 + y"
          />
        ),
      },
      { text: `**Ellenőrzés a szövegben:** $9$ alma áttétele után a második kosárban $36 - 9 = 27$, az elsőben $18 + 9 = 27$ alma van, valóban ugyanannyi ✓. (Gyors ellenőrzés: a különbség $36 - 18 = 18$, ennek a fele $9$, mert minden áttett alma kétszer számít.)` },
      { text: `**Válasz:** az első kosárban $18$, a másodikban $36$, a harmadikban $30$ alma van; a második kosárból $9$ almát kell áttenni az elsőbe.` },
    ],
    answer: `a) Az 1. kosárban $18$, a 2.-ban $36$, a 3.-ban $30$ alma van. b) $9$ almát kell áttenni.`,
    scoring: [
      `1 pont: az ismeretlen jelölése (az első kosárban $x$ alma) és a másik két kosár kifejezése ($2x$ és $2x - 6$).`,
      `1 pont: a helyes egyenlet ($x + 2x + (2x - 6) = 84$).`,
      `1 pont: az egyenlet megoldása ($x = 18$).`,
      `1 pont: a második és a harmadik kosár almái ($36$ és $30$), ellenőrzés a szövegben. Egyenlet nélküli, helyes gondolatmenetért (pl. szakaszos ábra) is jár az a) rész mind a 4 pontja.`,
      `1 pont: b) helyes válasz indoklással ($9$ alma).`,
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
      {
        text: `**1. Adatok felírása (jelölés szöveggel):** *Legyen a teljes szállítmány $x$ darab könyv.* Az első héten $\\frac{2}{5}x$ könyvet pakoltak fel, utána $x - \\frac{2}{5}x = \\frac{3}{5}x$ maradt. A második héten ennek a $\\frac{3}{4}$-ét és még $12$ könyvet pakoltak fel: $\\frac{3}{4} \\cdot \\frac{3}{5}x + 12 = \\frac{9}{20}x + 12$ könyvet.`,
        figure: (
          <ModelTable
            headers={['Hét', 'Felpakolt könyv (db)', 'Utána maradt (db)']}
            rows={[
              ['első', '2/5 · x', '3/5 · x'],
              ['második', '3/4 · 3/5 · x + 12', '33'],
            ]}
            colWidths={[90, 190, 160]}
            note="A harmadik hétre maradt: 33 könyv"
          />
        ),
      },
      { text: `**2. Egyenlet:** a három hét együtt a teljes szállítmányt adja:
$$
\\frac{2}{5}x + \\left(\\frac{9}{20}x + 12\\right) + 33 = x
$$` },
      { text: `**3. Az egyenlet megoldása (minden lépés látszik):** mindkét oldalt $20$-szal szorozzuk, majd rendezünk:
$$
\\begin{aligned}
8x + 9x + 240 + 660 &= 20x \\\\
17x + 900 &= 20x \\qquad | -17x \\\\
900 &= 3x \\qquad | : 3 \\\\
300 &= x
\\end{aligned}
$$
**a) válasz:** a teljes szállítmány $300$ könyvből állt.` },
      { text: `**4. A kérdezett mennyiségek (b és c):** az első héten $\\frac{2}{5} \\cdot 300 = 120$ könyvet pakoltak fel, maradt $180$. A második héten $\\frac{3}{4} \\cdot 180 + 12 = 135 + 12 = 147$ könyvet. A harmadik hétre $180 - 147 = 33$ könyv maradt. A második héten $147 - 120 = 27$ könyvvel többet pakoltak fel.` },
      { text: `**5. Ellenőrzés a szövegben:** a $120$ valóban a $300$ kétötöde ✓; a maradék $180$, ennek háromnegyede $135$, és még $12$, az $147$ ✓; $300 - 120 - 147 = 33$ ✓, ennyi maradt a harmadik hétre, ahogy a szöveg mondja.` },
      { text: `**6. Szöveges válasz:** *A szállítmány $300$ könyvből állt. Az első héten $120$, a második héten $147$, a harmadik héten $33$ könyvet pakoltak fel. A második héten pakoltak fel többet, $27$ könyvvel.*` },
      { text: `**Másik helyes út:** a második hét utáni maradékra is felírható az egyenlet: $\\frac{3}{5}x - \\left(\\frac{9}{20}x + 12\\right) = 33$, azaz $\\frac{3}{20}x = 45$, $x = 300$. Visszafelé következtetéssel is célba érsz ($33 + 12 = 45$ a maradék negyede, így a maradék $180$, ez az egész háromötöde, tehát az egész $300$). A javítók minden helyes, leírt gondolatmenetet elfogadnak.` },
    ],
    answer: `a) $300$ könyv; b) az első héten $120$, a másodikon $147$, a harmadikon $33$ könyv; c) a második héten, $27$ könyvvel többet.`,
    scoring: [
      `1 pont: az ismeretlen szöveges jelölése (például „a teljes szállítmány $x$ könyv”) és az első heti mennyiség ($\\frac{2}{5}x$). Ez a pont akkor is jár, ha az adatokat táblázatban írja fel.`,
      `1 pont: az első hét utáni maradék ($\\frac{3}{5}x$) és a második heti mennyiség ($\\frac{9}{20}x + 12$) helyes felírása.`,
      `1 pont: a helyes egyenlet (bármelyik helyes alak elfogadható, pl. $\\frac{3}{20}x - 12 = 33$ is).`,
      `2 pont: az egyenlet megoldása látható lépésekkel ($x = 300$). Ha a rendezés során egy számolási hibát vét, de azzal következetesen tovább dolgozik, 1 pont adható.`,
      `1 pont: b) a heti mennyiségek ($120$, $147$ és $33$ könyv) és c) a különbség ($27$ könyv). Hibás $x$-ből következetesen számolt értékekért is jár ez a pont.`,
      `1 pont: ellenőrzés a szövegben és szöveges válasz minden kérdésre. Visszafelé következtetéssel kapott, hibátlanul leírt megoldásért is jár mind a 7 pont.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépésben bizonytalan vagy, tekintsd át újra a Tananyag fülön az 5 lépést és a jelölési mintákat!`,
  },
];
