import type { ExamType, LessonBlock } from '../../../types';
import {
  CubeAndCuboidNetFigure,
  CubeElevenNetsFigure,
  DiceOppositeFacesFigure,
  HeightMapViewsFigure,
  OrthogonalViewsFigure,
  PaintedCubeBreakdownFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const HAT_NYOLC: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Sík és görbült felületű testek:** a kockának, a téglatestnek és a gúlának csak sík lapjai vannak; a hengernek, a kúpnak és a gömbnek görbült felülete is van (ezért tudnak gurulni).`,
  `**Kocka és téglatest:** mindkettőnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van. A kocka minden lapja egybevágó négyzet, a téglatest lapjai téglalapok (szemköztiek egyformák).`,
  `**A kocka hálója:** $6$ négyzetből álló síkidom, amely összehajtva zárt kockát ad. Ha $4$ négyzet $2 \\times 2$-es négyzetet alkot, vagy két lap egymásra hajlik, akkor **nem** kockaháló.`,
  `**Kiskocka-építmények:** az alsó rétegben elbújt, felülről részben takart kockákat is bele kell számolni! Az **elölnézet** az elölről, a **felülnézet** a felülről látható képet mutatja.`,
];

const SUMMARY_HATODIK = [
  `**Soklapok és forgástestek:** a soklapokat (kocka, téglatest, hasáb, gúla) csak sík lapok határolják; a forgástesteknek (henger, kúp, gömb) görbült felületük is van.`,
  `**Lapok ($L$), élek ($\\text{É}$), csúcsok ($Cs$):** kocka és téglatest: $L=6, \\text{É}=12, Cs=8$; háromszög alapú hasáb: $L=5, \\text{É}=9, Cs=6$; négyoldalú gúla: $L=5, \\text{É}=8, Cs=5$.`,
  `**A kocka $11$ hálója és a dobókocka:** a kockának $11$ különböző hálója van ($1$-$4$-$1$, $2$-$3$-$1$, $2$-$2$-$2$, $3$-$3$). A szemközti lapokat az „1-et átugrunk” vagy a Z-szabály adja meg; szabályos dobókockán a szemközti lapok összege mindig **$7$**.`,
  `**Téglatesthálók és három nézet:** a téglatest hálójában a szemközti téglalapok egybevágók, és az összeérő élek egyenlő hosszúak. A felülnézetbe írt **magasságtérképből** az elöl- és oldalnézet is azonnal leolvasható.`,
];

const SUMMARY_NYOLCADIK = [
  `**$n$-oldalú hasáb és gúla, Euler-összefüggés:** hasáb: $L = n+2, \\text{É} = 3n, Cs = 2n$; gúla: $L = n+1, \\text{É} = 2n, Cs = n+1$. Minden konvex poliéderre teljesül: **$L + Cs - \\text{É} = 2$**.`,
  `**A kocka $11$ hálója, dobókocka és összetett hálók:** a szemközti lapok az „1-et átugrunk” / Z-szabállyal találhatók meg, a $90^\\circ$-os „cipzár” mentén összeérő éleknél a jelölések $90^\\circ$-kal elfordulnak.`,
  `**Téglatest, hasáb, gúla és henger hálói:** a hasáb palástja téglalapokból, a gúláé háromszögekből, a hengeré egyetlen téglalapból áll; az összehajtáskor összeérő élek mindig egyenlő hosszúak.`,
  `**Három nézet (min/max) és befestett nagy kocka ($n \\times n \\times n$):** a magasságtérkép cellánkénti $\\min$-je adja a maximumot. A befestett kockában: $3$ lapon **$8$**, $2$ lapon **$12(n-2)$**, $1$ lapon **$6(n-2)^2$**, $0$ lapon **$(n-2)^3$** kiskocka festett.`,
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
    body: `A 6. osztályos felvételin rendszerezzük a **soklapokat és forgástesteket**, kiszámoljuk a testek **lapjainak, éleinek és csúcsainak** számát, megismerjük a kocka **$11$ testhálóját**, a **dobókocka** szabályát és a **téglatesthálók** hibáit, valamint három irányból (**elölről, oldalról, felülről**) és **magasságtérképpel** vizsgáljuk a kiskocka-építményeket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a térlátás minden típusfeladatát átvesszük: a testek osztályozásától az **$n$-oldalú hasábok, gúlák és az Euler-összefüggés** ($L + Cs - \\text{É} = 2$) alkalmazásán át a kocka **$11$ hálójáig**, a **dobókocka-forgatásig**, a **hasáb-, gúla- és hengerhálókig**, a **jelölt hálók élillesztéséig**, a **három nézetből történő min/max építmény-rekonstrukcióig** és a **befestett kockák feldarabolásáig**.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG (3 szakasz, érintetlenül megőrizve)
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
  // 6. ÉS 8. OSZTÁLYOS TANANYAG (6. o.: 7 szakasz · 8. o.: 9 szakasz)
  // ══════════════════════════════════════════════════════════

  // ── 1. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Testek osztályozása: soklapok és forgástestek',
  },
  {
    type: 'definition',
    levels: HAT_NYOLC,
    term: 'Soklapok (poliéderek) és forgástestek',
    body: `A mértani testeket határoló felületeik alapján két nagy csoportba soroljuk:
- **Soklapok (poliéderek):** kizárólag **sík sokszöglapok** határolják őket, két szomszédos lap találkozása egyenes **él**, az élek találkozása **csúcs**. Ide tartozik a **kocka**, a **téglatest**, minden **hasáb** és minden **gúla**.
- **Forgástestek (görbült felületű testek):** legalább egy **görbült** határoló felületük van, amely egy síkidom tengely körüli megforgatásával keletkezik. Ide tartozik a **henger** ($2$ körlap + görbült köpeny), a **kúp** ($1$ körlap + csúcs + görbült köpeny) és a **gömb** (egyetlen zárt görbült felület, nincs sem éle, sem csúcsa).`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <SolidsGalleryFigure variant="basic" title="Soklapok (kocka, téglatest, gúla) és forgástestek (henger, kúp, gömb)" />,
    caption: 'A soklapoknak egyenes éleik és csúcsaik vannak; a forgástestek görbült felületük mentén gurulni tudnak.',
  },

  // ── 2. szakasz (6. o. és 8. o. külön szintezve) ───────────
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
    levels: NYOLCADIK,
    title: 'Általános hasábok és gúlák (lapok, élek, csúcsok)',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Általános képletek az n-oldalú alapra és az Euler-összefüggés',
    body: `Legyen az alaplap egy $n$-oldalú sokszög ($n \\ge 3$):

| Test | Lapok ($L$) | Élek ($\\text{É}$) | Csúcsok ($Cs$) | Megjegyzés |
|---|---|---|---|---|
| **$n$-oldalú hasáb** | $n + 2$ | $3n$ | $2n$ | $2$ alaplap + $n$ téglalap oldallap |
| **$n$-oldalú gúla** | $n + 1$ | $2n$ | $n + 1$ | $1$ alaplap + $n$ háromszög oldallap |

**Euler-összefüggés** (minden konvex poliéderre igaz!):
$$Cs + L - \\text{É} = 2.$$
Például egy ötoldalú hasábnál: $10 + 7 - 15 = 2$; egy négyoldalú gúlánál: $5 + 5 - 8 = 2$.
Hasznos gyors felismerés:
- A hasáb éleinek száma mindig **$3$-mal osztható** ($3n$), csúcsai száma **páros** ($2n$).
- A gúla lapjainak és csúcsainak száma mindig **egyenlő** ($L = Cs = n + 1$), élei száma **páros** ($2n$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SolidsGalleryFigure variant="prisms-pyramids" title="Hasábok és gúlák szerkezete (Cs + L - É = 2)" />,
    caption: 'Minden hasábnál és gúlánál ellenőrizhető a számolás az Euler-összefüggéssel: Cs + L − É = 2.',
  },

  // ── 3. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'A kocka 11 testhálója és a szemközti lapok',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'A kocka 11 hálójának 4 családja',
    body: `Egy kockát az élei mentén szétvágva pontosan **$11$ különböző** (forgatással és tükrözéssel nem egybeeső) testhálót kaphatunk. Ezeket a soronkénti négyzetek száma szerint $4$ családba rendezzük:
- **$1$-$4$-$1$ család ($6$ db):** középen $4$ négyzet egy sorban, alatta és felette $1$-$1$ „fül” (pl. a klasszikus kereszt és a T-alak).
- **$2$-$3$-$1$ család ($3$ db):** középen $3$ négyzet, az egyik oldalán $2$-es csík, a másikon $1$ négyzet.
- **$2$-$2$-$2$ család ($1$ db):** a szabályos **lépcsős** háló ($1$-$1$-$1$ eltolással).
- **$3$-$3$ család ($1$ db):** két $3$-as csík $1$ négyzettel átfedve.

**Szemközti lapok két aranyszabálya:**
1. **„1-et átugrunk” szabály:** egy egyenes sorban vagy oszlopban álló $3$ egymás melletti négyzet közül a két szélső mindig **szemközti** lesz.
2. **Z-szabály:** ha a hálóban két négyzet között egy Z-alakú (lépcsős: $1$ előre, $1$ oldalra, $1$ előre) út vezet, akkor a Z két vége mindig **szemközti** lap!`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <CubeElevenNetsFigure />,
    caption: 'A kocka 11 érvényes hálójának 4 típusa és a két leggyakoribb hibás hatnégyzetes ábra.',
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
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
        title="Lépcsős kockaháló (2-2-2) – a Z-szabály szemléltetése"
        footer="Az azonos színű betűk (A–D, B–E, C–F) Z-alakban állnak, így összehajtáskor szembe kerülnek."
      />
    ),
    caption: 'A 2-2-2 lépcsős hálón nincs 3-as egyenes sor, ezért itt a Z-szabály adja meg pillanatok alatt a szemközti párokat.',
  },

  // ── 4. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Dobókocka és forgatott, kiterített kockák',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'A szabályos dobókocka törvénye és forgatási trükkök',
    body: `A **szabályos dobókockán** az $1, 2, 3, 4, 5, 6$ pöttyértékek mindig úgy helyezkednek el, hogy a **szemközti lapokon lévő számok összege pontosan $7$**:
$$1 + 6 = 7, \\qquad 2 + 5 = 7, \\qquad 3 + 4 = 7.$$
- **Szomszédos lapok:** ha két szám összege $7$ (pl. $2$ és $5$), akkor azok **soha** nem lehetnek szomszédosak egy szabályos dobókockán!
- **Forgatás / billentés lépésről lépésre:** ha egy kockát $90^\\circ$-kal előrebillentesz, akkor a bal és a jobb oldallap **helyben marad** (csak elfordul a síkjában), a többi négy lap pedig ciklikusan továbbcsúszik: $\\text{felül} \\to \\text{elöl} \\to \\text{alul} \\to \\text{hátul} \\to \\text{felül}$.`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <DiceOppositeFacesFigure />,
    caption: 'A dobókocka kiterített hálóján és 3D képén is a 7-es összegű párok állnak egymással szemben.',
  },
  {
    type: 'tip',
    levels: HAT_NYOLC,
    title: 'Gyors ellenőrzés dobókockás felvételi feladatnál',
    body: `Ha egy 3D-s ábrán két különböző nézetből látod ugyanazt a kockát, figyeld meg, melyik szám **szomszédos** melyikkel! Ha az $1$-es mellett látod a $2$-est, a $3$-ast, a $4$-est és az $5$-öst is, akkor a vele **szemben** lévő lap már biztosan csak a **$6$-os** lehet.`,
  },

  // ── 5. szakasz (6. o.: téglatesthálók; 8. o.: hasáb, gúla, henger hálói) ──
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
    type: 'section',
    levels: NYOLCADIK,
    title: 'Téglatest, hasáb, gúla és henger hálói',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan néz ki a különböző testek kiterített hálója?',
    body: `| Test | Miből áll a kiterített háló? | Mire kell figyelni összehajtáskor? |
|---|---|---|
| **Téglatest** | $3$ pár egybevágó téglalap ($6$ lap) | Az összeérő élek hossza pontosan egyenlő legyen |
| **$n$-oldalú egyenes hasáb** | $2$ egybevágó $n$-szög alap + $n$ téglalap oldallap | Az oldallapok szélességeinek összege az alaplap kerülete |
| **$n$-oldalú gúla** | $1$ $n$-szög alaplap + $n$ háromszög oldallap | A háromszögek szomszédos szárai egyenlő hosszúak |
| **Egyenes körhenger** | $2$ egybevágó körlap + $1$ nagy téglalap palást | A téglalap egyik oldala a kör kerülete ($2r\\pi$), a másik a magasság ($m$) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 1, row: 0, label: 'a×b', tone: 'emerald' },
          { col: 0, row: 1, label: 'b×c', tone: 'amber', hScale: 2 },
          { col: 1, row: 1, label: 'a×c', tone: 'base', hScale: 2 },
          { col: 2, row: 1, label: 'b×c', tone: 'amber', hScale: 2 },
          { col: 3, row: 1, label: 'a×c', tone: 'base', hScale: 2 },
          { col: 2, row: 3, label: 'a×b', tone: 'emerald' },
        ]}
        cellSize={32}
        title="Téglatest hálója: páronként egybevágó lapok és illeszkedő élek"
        footer="A 4 oldallap (palást) egyetlen nagy téglalapot alkot, a két alaplap pedig ellentétes oldalra csatlakozik."
      />
    ),
    caption: 'A téglatest (és minden egyenes hasáb) hálójában a két alaplap mindig a palástsáv ellentétes oldalára esik.',
  },

  // ── 6. szakasz (csak 8. o.) ───────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Összetett hálók: élek és csúcsok illeszkedése',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan követjük nyomon az összehajtott háló éleit és csúcsait?',
    body: `1. **$90^\\circ$-os „cipzár” szabály:** ha két négyzet derékszögű L-alakban találkozik egy csúcsnál a hálóban, akkor az ott lévő két szabad él összehajtáskor **összeragad** (cipzárszerűen záródik).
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
        footer="Az azonos színű lapok szemben állnak (A–D, B–F, C–E). A B és C közti saroknál A alsó és C bal éle ragad össze."
      />
    ),
    caption: 'A B és C lap derékszögű csúcsa mellett A alsó oldala és C bal oldala találkozik összehajtáskor.',
  },

  // ── 7. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Nézetek és kiskocka-építmények',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'Elölnézet, oldalnézet, felülnézet és a magasságtérkép',
    body: `A kiskocka-építmények legerősebb eszköze a **magasságtérkép**: a felülnézet minden négyzetébe beleírjuk, hány kiskocka áll abban az oszlopban ($0, 1, 2, 3, \\dots$).
- **Összes kiskocka:** egyszerűen a magasságtérkép számainak összege!
- **Felülnézet:** pontosan azok a mezők színezettek, ahol a szám legalább $1$.
- **Elölnézet:** minden oszlopban az oszlop **legnagyobb** száma adja meg a látható magasságot.
- **Oldalnézet:** minden sorban a sor **legnagyobb** száma adja meg a látható magasságot.`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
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
    levels: HAT_NYOLC,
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
    caption: 'Az elölnézet az oszlopok, az oldalnézet a sorok legmagasabb tornyait mutatja.',
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <HeightMapViewsFigure />,
    caption: 'A magasságtérkép (felülnézetbe írt számok) egyetlen táblázatban összeköti az összes nézetet és a kockaszámot.',
  },

  // ── 8. szakasz (csak 8. o.) ───────────────────────────────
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
- A **felülnézet** jelöli ki azokat a mezőket, ahol legalább $1$ kocka áll (az üres mezőkbe $0$ kerül).
- **Maximális kockaszám:** minden foglalt mezőbe az adott sor oldalnézeti és az adott oszlop elölnézeti magasságának **kisebbikét** ($\\min$) írjuk!
- **Minimális kockaszám:** minden foglalt mezőbe először $1$-et írunk, majd a lehető legkevesebb mezőt emeljük fel — mindig az azonos sor- és oszlopmaximumok **kereszteződésénél**, hogy egyetlen magas torony két nézetet is kielégítsen!`,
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PaintedCubeBreakdownFigure />,
    caption: 'Minden n × n × n-es befestett kockában a 4 típus összege pontosan n³.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Általános képlet befestett n × n × n-es nagy kockára (n ≥ 2)',
    body: `- **$3$ festett lap** (sarokkockák): mindig **$8$** darab.
- **$2$ festett lap** (élek belseje): $12 \\cdot (n - 2)$ darab.
- **$1$ festett lap** (lapok belseje): $6 \\cdot (n - 2)^2$ darab.
- **$0$ festett lap** (belső, festetlen mag): $(n - 2)^3$ darab.
Ellenőrzés ($n=4$): $8 + 12\\cdot 2 + 6\\cdot 4 + 8 = 8 + 24 + 24 + 8 = 64 = 4^3$.`,
  },

  // ── 9. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Tipikus térlátási csapdák és ellenőrzés',
  },
  {
    type: 'mistake',
    levels: HAT_NYOLC,
    title: 'Összekeveri a hasáb és a gúla adatainak arányát',
    wrong: `„Egy ötoldalú gúlának $15$ éle van, mert $3 \\cdot 5 = 15$.”`,
    why: `A $3n$ képlet a **hasábra** vonatkozik ($n$ alsó alapél, $n$ felső alapél és $n$ oldalél). A **gúlának** nincs felső alaplapja, ezért csak $n$ alapéle és $n$ oldaléle van ($2n$)!`,
    right: `Ötoldalú gúla: $\\text{É} = 2 \\cdot 5 = \\mathbf{10}$ él, $L = 5 + 1 = 6$ lap, $Cs = 5 + 1 = 6$ csúcs.`,
  },
  {
    type: 'tip',
    levels: HAT_NYOLC,
    title: '4 pontos gyors ellenőrzőlista térlátási feladatokhoz',
    body: `1. **Kockaháló:** van benne $2 \\times 2$-es négyzetblokk vagy $5$ négyzet egy sorban? Ha igen, **biztosan nem** kockaháló!
2. **Dobókocka:** minden szemközti pár összege pontosan **$7$**? ($1+6$, $2+5$, $3+4$).
3. **Kiskocka-építmény:** számoltad a magas oszlopok alatti **takart** kockákat is? Írj magasságtérképet!
4. **Oldalnézet iránya:** mindig nézd meg, **balról** vagy **jobbról** kéri-e az oldalnézetet a feladat — a kettő egymás tükörképe!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (9 kérdés) ───────────────────────────────────────────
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
        feedback: `A **henger** alul és felül egy-egy kör alakú lappal, oldalt pedig görbült köpennyel rendelkezik.`,
      },
      {
        question: `Egy szabályos dobókocka felső lapján a **$2$-es** látható. Melyik szám van alul (az asztalon)?`,
        levels: NEGYEDIK,
        options: ['$4$', '$5$', '$6$'],
        correct: 1,
        feedback: `A szabályos dobókockán a szemközti lapok összege mindig $7$, ezért $7 - 2 = \\mathbf{5}$ van alul.`,
      },
      {
        question: `Hány lapja, éle és csúcsa van egy **háromszög alapú hasábnak**?`,
        levels: HATODIK,
        options: ['$5$ lap, $9$ él, $6$ csúcs', '$6$ lap, $9$ él, $5$ csúcs', '$5$ lap, $8$ él, $5$ csúcs'],
        correct: 0,
        feedback: `Alul és felül $2$ háromszög alap, oldalt $3$ téglalap ($L = 5$). Élek: $3 + 3 + 3 = 9$. Csúcsok: $3 + 3 = 6$.`,
      },
      {
        question: `Egy sorban $4$ négyzet helyezkedik el egymás mellett ($1, 2, 3, 4$), a $2$-es felett van egy, a $3$-as alatt egy négyzet. Összehajtáskor melyik négyzet kerül a **$2$-essel** szembe?`,
        levels: HATODIK,
        options: ['Az $1$-es', 'A $3$-as', 'A $4$-es'],
        correct: 2,
        feedback: `A négyes sávban minden második négyzet áll szemben egymással: az $1$-es a $3$-assal, a **$2$-es pedig a $4$-essel**!`,
      },
      {
        question: `Összesen hány különböző testhálója van a kockának?`,
        levels: HATODIK,
        options: ['$6$', '$9$', '$11$'],
        correct: 2,
        feedback: `A kockának pontosan **$11$** különböző testhálója létezik ($6$ db $1$-$4$-$1$, $3$ db $2$-$3$-$1$, $1$ db $2$-$2$-$2$ és $1$ db $3$-$3$).`,
      },
      {
        question: `Hány **éle** van egy **hétoldalú gúlának**?`,
        levels: NYOLCADIK,
        options: ['$8$', '$14$', '$21$'],
        correct: 1,
        feedback: `Az $n$-oldalú gúlának $n$ alapéle és $n$ oldaléle van, tehát $\\text{É} = 2n = 2 \\cdot 7 = \\mathbf{14}$.`,
      },
      {
        question: `Egy konvex soklapnak $12$ csúcsa és $8$ lapja van. Az Euler-összefüggés szerint hány **éle** van?`,
        levels: NYOLCADIK,
        options: ['$16$', '$18$', '$20$'],
        correct: 1,
        feedback: `$Cs + L - \\text{É} = 2 \\implies 12 + 8 - \\text{É} = 2 \\implies \\text{É} = \\mathbf{18}$ (ez a hatszög alapú hasáb!).`,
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
    body: `Nézd meg a Kidolgozott feladatok fülön a lapok-élek-csúcsok, dobókocka, testhálók és három nézetes kiskocka-építmények mintapéldáit!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön az Euler-összefüggésről, $n$-oldalú testekről, összetett hálókról, min/max nézetekről és festett kockákról szóló feladatokat!`,
  },
];
