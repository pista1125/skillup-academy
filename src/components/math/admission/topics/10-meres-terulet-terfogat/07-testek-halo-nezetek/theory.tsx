import type { ExamType, LessonBlock } from '../../../types';
import {
  CubeAndCuboidNetFigure,
  OrthogonalViewsFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Sík és görbült felületű testek:** a kockának, a téglatestnek és a gúlának csak sík lapjai vannak; a hengernek, a kúpnak és a gömbnek görbült felülete is van (ezért tudnak gurulni).`,
  `**Kocka és téglatest:** mindkettőnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van. A kocka minden lapja egybevágó négyzet, a téglatest lapjai téglalapok (szemköztiek egyformák).`,
  `**A kocka hálója:** $6$ négyzetből álló síkidom, amely összehajtva zárt kockát ad. Ha $4$ négyzet egy sorban $2 \\times 2$-es négyzetet alkot, vagy két lap egymásra hajlik, akkor **nem** kockaháló.`,
  `**Kiskocka-építmények:** az alsó rétegben elbújt, felülről részben takart kockákat is bele kell számolni! Az **elölnézet** az elölről, a **felülnézet** a felülről látható képet mutatja.`,
];

const SUMMARY_HATODIK = [
  `**Lapok ($L$), élek ($\\text{É}$), csúcsok ($Cs$):** kocka és téglatest: $L=6, \\text{É}=12, Cs=8$; háromszög alapú hasáb: $L=5, \\text{É}=9, Cs=6$; négyoldalú gúla: $L=5, \\text{É}=8, Cs=5$.`,
  `**Kocka- és téglatesthálók:** a kockának $11$ lényegesen különböző hálója van; a téglatest hálójában a szemközti téglalapok egybevágók, és az összeillesztendő élek hosszának meg kell egyeznie.`,
  `**Szemközti lapok hálón:** egy $4$ lapos egyenes sávon belül minden **második** lap kerül szembe egymással összehajtás után.`,
  `**Három nézet (elöl-, oldal-, felülnézet):** a felülnézet az alaprajzot adja, az elölnézet és oldalnézet az egyes oszlopok **legnagyobb** magasságát mutatja az adott irányból.`,
];

const SUMMARY_NYOLCADIK = [
  `**$n$-oldalú hasáb:** $2$ egybevágó $n$-szög alaplap és $n$ téglalap oldallap: $L = n+2$, $\\text{É} = 3n$, $Cs = 2n$.`,
  `**$n$-oldalú gúla:** $1$ $n$-szög alaplap és $n$ háromszög oldallap: $L = n+1$, $\\text{É} = 2n$, $Cs = n+1$.`,
  `**Összeragasztott testek és nézetek:** a három nézetből meghatározható az alaprajz és az egyes oszlopok lehetséges **minimális** és **maximális** kiskockaszáma.`,
  `**Befestett nagy kocka ($n \\times n \\times n$):** a $8$ sarokkocka $3$, az éleken lévők $2$, a lapok közepén lévők $1$, a legbelül lévők $0$ lapon festettek.`,
];

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – ELMÉLET (Tananyag fül).
 */
export const testekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Körülöttünk minden tárgy térbeli alakzat: a dobókocka, a cipősdoboz, a konzervdoboz, a fagylalttölcsér vagy a focilabda. A 4. osztályos felvételin megtanuljuk pontosan megnevezni ezeket a **mértani testeket**, megismerjük a **kocka kiterített hálóját**, és kiskockákból rakott építményeket vizsgálunk elölről és felülről.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már rendszerezzük a testek **lapjainak, éleinek és csúcsainak** számát (a kockán és téglatesten túl a háromszög alapú hasábon és a négyoldalú gúlán is), gyakoroljuk a **téglatesthálók** hibáinak kiszűrését, és három irányból (**elölről, oldalról, felülről**) olvassuk le a kiskocka-építményeket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin általánosítjuk az **$n$-oldalú hasábok és gúlák** adatait ($L, \\text{É}, Cs$), bonyolultabb **betűzött/jelölt testhálók** éleinek és lapjainak találkozását követjük nyomon, valamint **három nézetből történő építmény-rekonstrukcióval** és **befestett kockák feldarabolásával** találkozunk.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Mértani testek felismerése',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Mértani testek két nagy csoportja',
    body: `- **Csak sík lapokkal határolt testek** (nem gurulnak): **kocka** (minden lapja egyforma négyzet), **téglatest** (téglalap lapok határolják, pl. gyufásdoboz), **gúla** (alul sokszög, felül egy csúcsban találkozó háromszögek).
- **Görbült felületű testek** (bizonyos helyzetben elgurulnak): **henger** (alul-felül kör, pl. üdítősdoboz), **kúp** (alul kör, felül csúcs, pl. fagyitölcsér), **gömb** (minden irányból kerek, pl. labda).`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <SolidsGalleryFigure variant="basic" />,
    caption: 'A hat legfontosabb térbeli test: kocka, téglatest, gúla, henger, kúp és gömb.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'A kocka és a téglatest számadatai',
    body: `Mind a **kockának**, mind a **téglatestnek**:
- **$6$ lapja** van (alul, felül, elöl, hátul, balra, jobbra),
- **$12$ éle** van ($4$ alul, $4$ felül, $4$ függőlegesen),
- **$8$ csúcsa** van ($4$ alsó és $4$ felső sarok).`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'A kocka hálója és a szemközti lapok',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'A kocka hálója (kockaháló)',
    body: `Ha egy papírdobozt szétvágunk az élei mentén és kiterítjük az asztalra, megkapjuk a **testhálóját**. A kocka hálója **$6$ darab egyforma négyzetből** áll. Összesen $11$-féle alakú kockaháló létezik!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 1, row: 0, label: 'F', tone: 'emerald' },
          { col: 0, row: 1, label: 'B', tone: 'amber' },
          { col: 1, row: 1, label: 'E', tone: 'base' },
          { col: 2, row: 1, label: 'J', tone: 'amber' },
          { col: 3, row: 1, label: 'H', tone: 'base' },
          { col: 1, row: 2, label: 'A', tone: 'emerald' },
        ]}
        title="A klasszikus kereszt alakú kockaháló (szemközti lapok azonos színnel)"
        footer="Az F és A (zöld), a B és J (narancs), valamint az E és H (kék) lesznek egymással szemben."
      />
    ),
    caption: 'Egy egyenes sorban minden második négyzet kerül szembe egymással (pl. E és H, valamint F és A).',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'Miből látszik rögtön, hogy egy 6 négyzetből álló ábra NEM kockaháló?',
    wrong: `„Ha van $6$ négyzet összekötve, az biztosan összehajtható kockává.”`,
    why: `Ha négy négyzet $2 \\times 2$-es nagy négyzetet alkot, vagy ha két „fül” ugyanarra az oldalra esik (pl. $5$ négyzet egy sorban), akkor összehajtás közben két lap **egymásra csúszik**, és egy oldal **nyitva marad**!`,
    right: `Mindig képzeld el az **alsó lapot**, és hajtsd fel mellé a $4$ oldallapot: ha kettő ugyanarra a helyre kerül, vagy az egyik oldalon nincs négyzet, az **nem** kockaháló!`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Kiskocka-építmények és nézetek (elölről, felülről)',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hogyan számoljuk meg a kiskockákat eltévesztés nélkül?',
    body: `1. **Oszloponként vagy rétegenként számolj:** nézd meg először, hány kocka áll közvetlenül a talajon (alsó réteg), majd hány van a második, harmadik emeleten!
2. **Ne felejtsd ki az eltakart kockákat:** a levegőben nem lebeghet kocka! Ha egy oszlop $3$ kocka magas, akkor alatta **biztosan** ott van az $1.$ és a $2.$ kocka is, még ha nem is látszik mindegyik oldala.
3. **Nézetek:** az **elölnézet** azt mutatja, mit látunk pontosan szemből; a **felülnézet** pedig felülről, mintha madártávlatból néznénk le az alaprajzra.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <UnitCubeStackFigure
        heights={[
          [2, 1],
          [1, 1],
        ]}
        title="Példa kiskocka-építményre (5 kiskocka)"
        footer="A hátsó sarokoszlop 2 kocka magas (az alsó nem látszik teljesen), a többi helyen 1-1 kocka áll."
      />
    ),
    caption: 'A kiskockák összeszámolásához képzeljük el az alaprajzot: 2 + 1 + 1 + 1 = 5 kiskocka.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <OrthogonalViewsFigure
        panels={[
          {
            label: 'Elölnézet',
            tone: 'indigo',
            grid: [
              [1, 0],
              [1, 1],
            ],
          },
          {
            label: 'Felülnézet',
            tone: 'emerald',
            grid: [
              [1, 1],
              [1, 1],
            ],
          },
        ]}
        title="A fenti 5 kockás építmény elölnézete és felülnézete"
        footer="Elölről a bal oszlop 2, a jobb oszlop 1 kocka magas; felülről mind a 4 mező foglalt."
      />
    ),
    caption: 'Az elölnézet a magasságokat, a felülnézet a lefedett négyzetrács-mezőket mutatja.',
  },

  // ══════════════════════════════════════════════════════════
  // 6. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'Testek tulajdonságai: lapok, élek, csúcsok',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A leggyakoribb testek adatai',
    body: `| Test neve | Lapok ($L$) | Élek ($\\text{É}$) | Csúcsok ($Cs$) | Lapok alakja |
|---|---|---|---|---|
| **Kocka** | $6$ | $12$ | $8$ | $6$ egybevágó négyzet |
| **Téglatest** | $6$ | $12$ | $8$ | $3$ pár egybevágó téglalap |
| **Háromszög alapú hasáb** | $5$ | $9$ | $6$ | $2$ háromszög alap, $3$ téglalap oldallap |
| **Négyoldalú gúla** | $5$ | $8$ | $5$ | $1$ négyszög alap, $4$ háromszög oldallap |
| **Hatszög alapú hasáb** | $8$ | $18$ | $12$ | $2$ hatszög alap, $6$ téglalap oldallap |`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <SolidsGalleryFigure variant="prisms-pyramids" title="Hasábok és gúlák lapjai, élei, csúcsai" />,
    caption: 'A hasáboknak két párhuzamos alaplapjuk van, a gúla oldallapjai viszont egyetlen csúcsban futnak össze.',
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Kocka- és téglatesthálók',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Mikor helyes egy téglatestháló?',
    body: `Egy téglatest hálójának **három feltételt** kell egyszerre teljesítenie:
1. Pontosan **$6$ téglalapból** álljon, amelyek **páronként egybevágók** ($2$ egyforma alaplap, $2$ elülső-hátsó, $2$ bal-jobb oldallap).
2. Ne fedjék át egymást összehajtáskor (nincs két fedőlap ugyanazon az oldalon).
3. Azok az élek, amelyek összehajtáskor **összeérnek**, pontosan **egyenlő hosszúak** legyenek!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 0, row: 0, label: 'A', tone: 'base' },
          { col: 1, row: 0, label: 'B', tone: 'emerald' },
          { col: 1, row: 1, label: 'C', tone: 'amber' },
          { col: 2, row: 1, label: 'D', tone: 'base' },
          { col: 2, row: 2, label: 'E', tone: 'emerald' },
          { col: 3, row: 2, label: 'F', tone: 'amber' },
        ]}
        title="Lépcsős kockaháló (1–1–1 eltolással)"
        footer="Az azonos színű betűk (A–D, B–E, C–F) lesznek egymással szemben."
      />
    ),
    caption: 'A kocka egyik kevésbé szokványos, de teljesen szabályos „lépcsős” hálója.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Szemközti lapok gyors megkeresése hálón',
    body: `Ha egymás mellett vagy alatt $3$ négyzet van egy egyenes vonalban, a két szélső mindig **szemközti** lesz. Ha $L$-alakban fordul a háló, válassz ki egy lapot „padlónak” (alulra), és képzeld el, melyik négy lap hajlik fel köré falnak — ami marad, az a tető (a padlóval szemben)!`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Nézetek és kiskocka-építmények',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Három nézet: elölnézet, oldalnézet, felülnézet',
    body: `- A **felülnézet** megmutatja, mely mezőkön áll legalább $1$ kiskocka.
- Az **elölnézet** minden oszlopban a mögötte lévő oszlopok **legnagyobb** magasságát mutatja.
- Az **oldalnézet** minden sorban a mellette lévő oszlopok **legnagyobb** magasságát mutatja.
- Emiatt ugyanazokhoz a nézetekhez néha **többféle** kockamennyiség is tartozhat (van **legkevesebb** és **legtöbb** lehetséges kiskocka!).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <UnitCubeStackFigure
        heights={[
          [3, 1, 0],
          [2, 2, 1],
        ]}
        title="Lépcsőzetes építmény: 3 + 1 + 2 + 2 + 1 = 9 kiskocka"
        footer="A hátsó jobb sarokban 0 kocka áll, mégis minden elölről látszó oszlopmagasság leolvasható."
      />
    ),
    caption: 'Oszlopmagasságok: hátsó sor (3, 1, 0), első sor (2, 2, 1).',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <OrthogonalViewsFigure
        panels={[
          {
            label: 'Elölnézet',
            tone: 'indigo',
            grid: [
              [1, 0, 0],
              [1, 1, 0],
              [1, 1, 1],
            ],
          },
          {
            label: 'Oldalnézet (jobbról)',
            tone: 'purple',
            grid: [
              [1, 0],
              [1, 1],
              [1, 1],
            ],
          },
          {
            label: 'Felülnézet',
            tone: 'emerald',
            grid: [
              [1, 1, 0],
              [1, 1, 1],
            ],
          },
        ]}
        title="A 9 kockás építmény három nézete"
        footer="Elölnézetben az oszlopok maximumai (3, 2, 1), oldalnézetben a sorok maximumai (3, 2) látszanak."
      />
    ),
    caption: 'Figyeld meg: az elölnézet oszlopmagasságai (3, 2, 1) az egyes oszlopok legmagasabb tornyait adják.',
  },

  // ══════════════════════════════════════════════════════════
  // 8. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Általános hasábok és gúlák (lapok, élek, csúcsok)',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Általános képletek az n-oldalú alapra',
    body: `Legyen az alaplap egy $n$-oldalú sokszög ($n \\ge 3$):

| Test | Lapok ($L$) | Élek ($\\text{É}$) | Csúcsok ($Cs$) | Megjegyzés |
|---|---|---|---|---|
| **$n$-oldalú hasáb** | $n + 2$ | $3n$ | $2n$ | $2$ alaplap + $n$ téglalap oldallap |
| **$n$-oldalú gúla** | $n + 1$ | $2n$ | $n + 1$ | $1$ alaplap + $n$ háromszög oldallap |

**Euler-összefüggés** (minden konvex poliéderre igaz!):
$$L + Cs - \\text{É} = 2.$$
Például egy ötoldalú hasábnál: $7 + 10 - 15 = 2$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SolidsGalleryFigure variant="prisms-pyramids" title="Hasábok és gúlák szerkezete (L + Cs - É = 2)" />,
    caption: 'A hasáb éleinek száma mindig 3-mal, csúcsainak száma 2-vel osztható; a gúla élei mindig páros számúak.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Összetett hálók: élek és csúcsok illeszkedése',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan követjük nyomon az összehajtott háló éleit és csúcsait?',
    body: `1. **$90^\\circ$-os „cipzár” szabály:** ha két négyzet derékszögű L-alakban találkozik egy csúcsnál a hálóban, akkor az ott lévő két szabad él összehajtáskor **összeragad**.
2. **Szemközti lapok kizárása:** minden laphoz pontosan $4$ szomszédos lap csatlakozik a kockán, és csak $1$ lap van vele szemben.
3. **Feliratos vagy mintás lapok forgása:** ha egy lapot a „cipzár” mentén átfordítunk, a rajta lévő jel/betű iránya $90^\\circ$-kal elfordul!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 0, row: 0, label: 'A', tone: 'base' },
          { col: 1, row: 0, label: 'B', tone: 'rose' },
          { col: 1, row: 1, label: 'C', tone: 'emerald' },
          { col: 2, row: 1, label: 'D', tone: 'base' },
          { col: 3, row: 1, label: 'E', tone: 'emerald' },
          { col: 3, row: 2, label: 'F', tone: 'rose' },
        ]}
        title="Jelölt kockaháló: mely élek és lapok találkoznak?"
        footer="Az azonos színű lapok szemben állnak (A–D, B–F, C–E)."
      />
    ),
    caption: 'A B és C lap derékszögű csúcsa mellett A alsó oldala és C bal oldala találkozik összehajtáskor.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Kiskocka-építmények, nézetek és festett kockák',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Minimális és maximális kiskockaszám három nézetből',
    body: `Ha adott az **elölnézet**, az **oldalnézet** és a **felülnézet**:
- A **felülnézet** jelöli ki azokat a mezőket, ahol legalább $1$ kocka áll.
- Minden foglalt mezőbe írható **felső korlát** az adott sor és oszlop elöl-/oldalnézeti magasságának **kisebbike** ($\\min$). Így kapjuk a **maximális** kockaszámot!
- A **minimális** kockaszámhoz először minden foglalt mezőbe $1$-et teszünk, majd a lehető legkevesebb mezőt emeljük fel úgy, hogy két nézet magasságát egyszerre elégítsük ki (az azonos sor- és oszlopmaximumok kereszteződésénél!).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <UnitCubeStackFigure
        heights={[
          [3, 3, 3],
          [3, 3, 3],
          [3, 3, 3],
        ]}
        cubeSize={22}
        showLayerHint
        title="Befestett 3 × 3 × 3-as nagy kocka (27 kiskocka)"
        footer="8 sarok (3 festett lap) · 12 élközép (2 lap) · 6 lapközép (1 lap) · 1 belső mag (0 lap)."
      />
    ),
    caption: 'Egy 3×3×3-as nagy kocka külső befestése és szétszedése klasszikus felvételi feladat.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Általános képlet befestett n × n × n-es nagy kockára (n ≥ 2)',
    body: `- **$3$ festett lap** (sarokkockák): mindig **$8$** darab.
- **$2$ festett lap** (élek belseje): $12 \\cdot (n - 2)$ darab.
- **$1$ festett lap** (lapok belseje): $6 \\cdot (n - 2)^2$ darab.
- **$0$ festett lap** (belső, festetlen mag): $(n - 2)^3$ darab.
Ellenőrzés ($n=3$): $8 + 12\\cdot 1 + 6\\cdot 1 + 1 = 27$.`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány éle van egy kockának?`,
        levels: NEGYEDIK,
        options: ['$6$', '$8$', '$12$'],
        correct: 2,
        feedback: `A kockának $6$ lapja, $8$ csúcsa és **$12$ éle** van ($4$ alul, $4$ felül, $4$ függőlegesen).`,
      },
      {
        question: `Melyik testnek van **görbült** felülete és két kör alakú lapja?`,
        levels: NEGYEDIK,
        options: ['Gúla', 'Henger', 'Téglatest'],
        correct: 1,
        feedback: `A **henger** alul és felül egy-egy kör alakú lappal, oldalt pedig görbült palásttal rendelkezik.`,
      },
      {
        question: `Hány lapja, éle és csúcsa van egy **háromszög alapú hasábnak**?`,
        levels: HATODIK,
        options: ['$5$ lap, $9$ él, $6$ csúcs', '$6$ lap, $9$ él, $5$ csúcs', '$5$ lap, $8$ él, $5$ csúcs'],
        correct: 0,
        feedback: `Alul és felül $2$ háromszög alap, oldalt $3$ téglalap ($L = 5$). Élek: $3 + 3 + 3 = 9$. Csúcsok: $3 + 3 = 6$.`,
      },
      {
        question: `Egy sorban $4$ négyzet helyezkedik el egymás mellett ($1, 2, 3, 4$), az $1$-es felett és alatt nincs semmi, a $2$-es felett van egy, a $3$-as alatt egy négyzet. Összehajtáskor melyik négyzet kerül a **$2$-essel** szembe?`,
        levels: HATODIK,
        options: ['Az $1$-es', 'A $3$-as', 'A $4$-es'],
        correct: 2,
        feedback: `A négyes sávban minden második négyzet áll szemben egymással: az $1$-es a $3$-assal, a **$2$-es pedig a $4$-essel**!`,
      },
      {
        question: `Hány **éle** van egy **hétoldalú gúlának**?`,
        levels: NYOLCADIK,
        options: ['$8$', '$14$', '$21$'],
        correct: 1,
        feedback: `Az $n$-oldalú gúlának $n$ alapéle és $n$ oldaléle van, tehát $\\text{É} = 2n = 2 \\cdot 7 = \\mathbf{14}$.`,
      },
      {
        question: `Egy $4 \\times 4 \\times 4$-es nagy kockát kívülről befestünk, majd kiskockákra vágunk. Hány kiskockának lesz **pontosan $2$ lapja** befestve?`,
        levels: NYOLCADIK,
        options: ['$12$', '$24$', '$48$'],
        correct: 1,
        feedback: `Minden élen $(n - 2) = 4 - 2 = 2$ darab kétoldalasan festett kiskocka van. A $12$ élen összesen $12 \\cdot 2 = \\mathbf{24}$ ilyen kiskocka van.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a testek felismeréséről, kockahálókról és kiskocka-építményekről szóló mintapéldákat!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lapok-élek-csúcsok, testhálók és három nézetes kiskocka-építmények mintapéldáit!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön az $n$-oldalú testekről, összetett hálókról, min/max nézetekről és festett kockákról szóló feladatokat!`,
  },
];
