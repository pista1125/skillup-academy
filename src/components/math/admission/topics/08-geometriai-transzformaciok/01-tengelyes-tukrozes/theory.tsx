import type { ExamType, LessonBlock } from '../../../types';
import {
  AxialReflectionPrincipleFigure,
  AxisAngleCalculationFigure,
  AxisFinderPerpBisectorFigure,
  CompassReflectionFigure,
  DoubleReflectionFigure,
  EverydaySymmetryFigure,
  GridReflectionFigure,
  OrientationReversalFigure,
  PolygonSymmetryAxesFigure,
  SymmetricLettersFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Tengelyes tükrözés:** olyan mozgatás, mintha a rajzot egy **tükörtengely** mentén áthajtanánk a lap túloldalára; az alakzat és a tükörképe pontosan fedi egymást.`,
  `**Négyzethálós szabály:** minden pont a tengelytől számolva pontosan **ugyanannyi rácslépésre**, a tengelyre **merőlegesen** kerül a túloldalra.`,
  `**Tengelyesen szimmetrikus alakzat:** van legalább egy olyan egyenese (**szimmetriatengely**), amely mentén félbehajtva a két fele pontosan összeillik.`,
  `**Gyakori szimmetriatengelyek:** a négyzetnek $4$, a téglalapnak $2$, az A, M, T, V betűnek $1$, a H, I, O, X betűnek $2$ szimmetriatengelye van; az F, L, N, P, R, S, Z betűknek nincs.`,
];

const SUMMARY_HATODIK = [
  `**Tengelyes tükrözés definíciója:** egy $P$ pont $t$ tengelyre vonatkozó $P'$ tükörképe úgy adódik, hogy $PP' \\perp t$, és a $t$ tengely felezi a $PP'$ szakaszt ($PT = TP'$).`,
  `**Tükörtengely megtalálása:** ha adott $P$ és $P'$, a $t$ tükörtengely a $PP'$ szakasz **felezőmerőlegese**; $t$ minden pontja egyenlő távolságra van $P$-től és $P'$-től.`,
  `**Tulajdonságok:** a tengelyes tükrözés **távolság-, szög- és területtartó**, és pontosan a $t$ tükörtengely pontjai a **fixpontok** ($F' = F$).`,
  `**Szimmetriatengelyek száma:** egyenlő szárú háromszög: $1$; téglalap: $2$; szabályos háromszög: $3$; négyzet: $4$; szabályos $n$-szög: $n$; kör: **végtelen sok**.`,
];

const SUMMARY_NYOLCADIK = [
  `**Tulajdonságok és körüljárás:** a tengelyes tükrözés távolság-, szög- és területtartó egybevágósági transzformáció, **megfordítja a körüljárási irányt** (pl. $ABC$ óramutatóval ellentétes $\\Rightarrow A'B'C'$ azzal egyező), és a tengely minden pontja fixpont.`,
  `**Szerkesztés és tükörtengely:** $PP' \\perp t$ és $PT = TP'$; adott $P$ és $P'$ pontokból a tükörtengely a $PP'$ szakasz **felezőmerőlegeseként** szerkeszthető meg.`,
  `**Háromszögek, négyszögek, szabályos sokszögek:** egyenlő szárú háromszög ($1$), deltoid ($1$), húrtrapéz ($1$), téglalap ($2$), rombusz ($2$), négyzet ($4$), általános paralelogramma ($0$), szabályos $n$-szög ($n$), kör (végtelen sok).`,
  `**Szögszámítás és kettős tükrözés:** a szimmetriatengely felezi az általa átmetszett csúcsszöget és merőlegesen felezi a rá merőleges átlót/oldalt; két párhuzamos tengelyre tükrözés **$2d$** eltolás, két $\\varphi$ szögű metsző tengelyre tükrözés **$2\\varphi$** elforgatás.`,
];

/**
 * 8.1 Tengelyes tükrözés, tengelyes szimmetria – ELMÉLET (Tananyag fül).
 */
export const tengelyesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Képzeld el, hogy egy papírlapra festékkel rajzolsz egy mintát, majd félbehajtod a lapot, és a két oldalát összenyomod! A hajtásvonal túloldalán megjelenő lenyomat éppen az eredeti rajz **tükörképe**. A 4. osztályos felvételin négyzethálón tükrözöl pontokat és egyszerű alakzatokat, valamint megkeresed a betűk és síkidomok **szimmetriatengelyeit**.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már nemcsak négyzethálón számoljuk a lépéseket, hanem megértjük a **tengelyes tükrözés pontos geometriai szabályát** ($PP' \\perp t$ és egyenlő távolság), elsajátítjuk a **körzővel és vonalzóval történő szerkesztést**, megtaláljuk a tükörtengelyt két tükörképpontból, és biztosan megadjuk a síkidomok, szabályos sokszögek és mindennapi jelek szimmetriatengelyeinek számát.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a tengelyes tükrözés összes tulajdonsága (távolság-, szög- és területtartás, **ellentétes körüljárás**, fixpontok, fixegyenesek) mellett kulcsfontosságú a **szakaszfelező merőleges szerkesztése**, a **háromszögek, speciális négyszögek és szabályos sokszögek** tengelyes szimmetriája, a **szögszámítás**, valamint a **két egymás utáni tengelyes tükrözés** eredményének felismerése.`,
  },

  // ── 1. Tengelyes tükrözés és a tükörkép (Minden szint: 4., 6., 8.) ────────
  { type: 'section', title: 'Tengelyes tükrözés és a tükörkép' },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Tükörtengely és tükörkép',
    body: `Ha egy alakzatot egy adott egyenes — a **tükörtengely** — mentén áthajtunk a túloldalra, megkapjuk az alakzat **tükörképét**. A tükörtengelyen lévő pontok nem mozdulnak el, minden más pont ugyanannyira kerül a túloldalra, mint amennyire az innenső oldalon volt.`,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Tengelyes tükrözés',
    body: `Adott egy $t$ egyenes (**tükörtengely**). Egy $P$ pont $t$-re vonatkozó $P'$ tükörképét úgy kapjuk, hogy:
- ha $P$ nincs rajta a $t$ egyenesen, akkor a $PP'$ szakasz **merőleges** a $t$ tengelyre ($PP' \\perp t$), és a $t$ tengely **felezi** a $PP'$ szakaszt ($PT = TP'$);
- ha $P$ rajta van a $t$ tengelyen ($P \\in t$), akkor $P'$ **egybeesik** $P$-vel ($P' = P$, ezek a **fixpontok**).`,
  },
  {
    type: 'figure',
    figure: <AxialReflectionPrincipleFigure showFixedPoint />,
    caption: "A tükörtengely (t) felezi a pontot és tükörképét összekötő merőleges szakaszokat; a tengelyen lévő F pont helyben marad (F = F').",
  },
  {
    type: 'mistake',
    title: 'Ferdén méri a távolságot a tengelyig',
    wrong: `„Ha a tükörtengely ferde, akkor is vízszintesen vagy függőlegesen számolom a kockákat a tengelyig.”`,
    why: `A pont és a tengely távolságát **mindig a tengelyre merőleges irányban** mérjük, akkor is, ha a tükörtengely átlós!`,
    right: `Mindig a **tengelyre merőlegesen** lépj át a túloldalra, és ellenőrizd a derékszöget!`,
  },

  // ── 4. OSZTÁLY: 2. Tükrözés négyzethálón ─────────────────────────────────
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Tükörkép rajzolása négyzethálón',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Lépések a négyzethálón',
    body: `1. Jelöld meg az alakzat **sarokpontjait** (csúcsait)!
2. Mindegyik sarokpontból indulj el **merőlegesen** a tükörtengely felé, és számold meg a rácslépéseket (vagy átlós félkockákat)!
3. A tengely túloldalán lépj pontosan **ugyanannyit** tovább ugyanabban az irányban, és jelöld meg az új pontot!
4. Kösd össze a kapott új pontokat ugyanabban a sorrendben, mint az eredeti alakzaton!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <GridReflectionFigure
        cols={10}
        rows={6}
        axis={{ x1: 5, y1: 0, x2: 5, y2: 6 }}
        polygon={[
          [1, 1],
          [3, 1],
          [4, 4],
          [2, 5],
        ]}
        reflectedPolygon={[
          [9, 1],
          [7, 1],
          [6, 4],
          [8, 5],
        ]}
        segments={[
          { x1: 2, y1: 5, x2: 8, y2: 5, dashed: true, tone: 'emerald' },
          { x1: 4, y1: 4, x2: 6, y2: 4, dashed: true, tone: 'emerald' },
        ]}
        rightAngles={[
          { vx: 5, vy: 5, ux: -1, uy: 0, wx: 0, wy: -1, color: 'emerald' },
          { vx: 5, vy: 4, ux: -1, uy: 0, wx: 0, wy: -1, color: 'emerald' },
        ]}
        points={[
          { x: 2, y: 5, label: 'A', dx: -12, dy: -6, tone: 'indigo' },
          { x: 8, y: 5, label: "A'", dx: 6, dy: -6, tone: 'purple' },
        ]}
        title="Tükrözés függőleges tengelyre négyzethálón"
        footer="Az A pont 3 egységre van t-től balra, így A' pontosan 3 egységre lesz jobbra."
      />
    ),
    caption: 'A tükrözött alakzat csúcsait egyesével tükrözzük a tengelyre merőlegesen, majd összekötjük őket.',
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Átlós tükörtengely trükkje négyzethálón',
    body: `Ha a tükörtengely pontosan átlósan halad a rácskockákon ($45^\\circ$-ban), akkor egy vízszintes lépés tükörképe **függőleges** lesz! Például ha a ponttól a tengelyig **$2$-t jobbra** jutsz el, akkor a tengelytől a tükörképhez **$2$-t lefelé** (vagy felfelé, amerre a túloldal van) kell lépned — vagy számolj átlósan a kockák átlói mentén!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <GridReflectionFigure
        cols={7}
        rows={6}
        axis={{ x1: 0.5, y1: 0.5, x2: 5.5, y2: 5.5 }}
        points={[
          { x: 1, y: 4, label: 'P', dx: -14, dy: -6, tone: 'indigo' },
          { x: 4, y: 1, label: "P'", dx: 8, dy: 14, tone: 'purple' },
        ]}
        segments={[{ x1: 1, y1: 4, x2: 4, y2: 1, dashed: true, tone: 'emerald' }]}
        rightAngles={[{ vx: 2.5, vy: 2.5, ux: -1, uy: 1, wx: 1, wy: 1, color: 'emerald' }]}
        title="Átlós tükörtengely: a PP' szakasz merőleges a t tengelyre"
        footer="P másfél kockaátlóra van t-től balra-felfelé, így P' másfél kockaátlóra kerül jobbra-lefelé."
      />
    ),
    caption: 'Átlós tükörtengelynél is derékszögben (a másik átló irányában) lépünk át a túloldalra.',
  },

  // ── 4. OSZTÁLY: 3. Szimmetrikus alakzatok, betűk és szimmetriatengelyek ──
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Szimmetrikus alakzatok, betűk és szimmetriatengelyek',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Tengelyesen szimmetrikus alakzat',
    body: `Egy alakzat **tengelyesen szimmetrikus**, ha van olyan egyenes — ez a **szimmetriatengely** —, amelyre tükrözve az alakzat **önmagába** kerül (vagyis ha a tengely mentén félbehajtjuk, a két fele pontosan fedi egymást).`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <SymmetricLettersFigure letters={['A', 'B', 'H', 'M', 'F', 'N']} showAxes />,
    caption: 'Az A és M betűnek függőleges, a B-nek vízszintes, a H-nak két szimmetriatengelye van; az F és az N nem tengelyesen szimmetrikus.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Fontos betűk és alakzatok szimmetriatengelyei',
    body: `| Alakzat vagy betű | Szimmetriatengelyek száma | Irányuk |
|---|---|---|
| **A, M, T, U, V** | $1$ | függőleges |
| **B, C, D, E** | $1$ | vízszintes |
| **H, I, O, X** | $2$ | függőleges és vízszintes |
| **F, G, J, L, N, P, R, S, Z** | $0$ | egyik irányban sem szimmetrikus |
| **Téglalap** (nem négyzet) | $2$ | a szemközti oldalak felezőegyenesei |
| **Négyzet** | $4$ | $2$ oldalfelező + $2$ átló |
| **Kör** | végtelen sok | minden középponton átmenő egyenes |`,
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'A téglalap átlóját szimmetriatengelynek hiszi',
    wrong: `„A téglalapnak is $4$ szimmetriatengelye van, mert az átlója két egyforma háromszögre vágja.”`,
    why: `Igaz, hogy az átló két egyforma részre vágja a téglalapot, de ha **félbehajtod az átló mentén**, a két csúcs nem fedi egymást (kilógnak)!`,
    right: `A nem négyzet téglalapnak csak **$2$ szimmetriatengelye** van (a két szemközti oldal felezőpontjait összekötő egyenesek).`,
  },

  // ── 6. OSZTÁLY: 2. Tükrözés négyzethálón és szerkesztéssel ───────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Tükrözés négyzethálón és szerkesztéssel',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Pont és sokszög tükörképének szerkesztése',
    body: `Ha nincs négyzetháló, **derékszögű vonalzóval és körzővel** (vagy két vonalzóval) szerkesztünk:
1. Állíts **merőlegest** a $P$ pontból a $t$ tükörtengelyre (a metszéspont legyen $T$)!
2. Nyisd ki a körződet a $TP$ távolságra, majd $T$ középpontból mérd fel ugyanazt a távolságot a merőleges **túloldalára**! Így kapod a $P'$ pontot ($PT = TP'$).
3. Sokszög tükrözésénél ismételd meg ezt minden csúccsal ($A', B', C', \\dots$), majd kösd össze őket sorban!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CompassReflectionFigure />,
    caption: 'Szerkesztés két lépésben: 1. merőleges bocsátása (derékszög-jelölés T-nél), 2. a TP távolság átmérése körzővel.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <GridReflectionFigure
        cols={8}
        rows={6}
        axis={{ x1: 1, y1: 1, x2: 6, y2: 6 }}
        polygon={[
          [1, 4],
          [2, 5],
          [3, 4],
        ]}
        reflectedPolygon={[
          [4, 1],
          [5, 2],
          [4, 3],
        ]}
        segments={[{ x1: 2, y1: 5, x2: 5, y2: 2, dashed: true, tone: 'emerald' }]}
        rightAngles={[{ vx: 3.5, vy: 3.5, ux: -1, uy: 1, wx: 1, wy: 1, color: 'emerald' }]}
        points={[
          { x: 2, y: 5, label: 'B', dx: -12, dy: -6, tone: 'indigo' },
          { x: 5, y: 2, label: "B'", dx: 8, dy: 12, tone: 'purple' },
        ]}
        title="Ferde (45°-os) tengelyre való tükrözés rácson"
        footer="A B ponttól 1,5 kockaátlót lépünk merőlegesen a tengelyig, majd még 1,5 kockaátlót tovább."
      />
    ),
    caption: 'Ferde tükörtengely esetén is a tengelyre merőleges irányban mérjük az egyenlő távolságokat.',
  },

  // ── 6. OSZTÁLY: 3. Tulajdonságok és szimmetriatengelyek száma ────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'A tengelyes tükrözés tulajdonságai és a szimmetriatengelyek száma',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A tengelyes tükrözés alapvető tulajdonságai',
    body: `- **Távolságtartó:** bármely szakasz és tükörképe egyenlő hosszú ($A'B' = AB$).
- **Szögtartó:** bármely szög és tükörképe egyenlő nagyságú ($\\alpha' = \\alpha$).
- **Területtartó:** egy sokszög és tükörképe egybevágó, ezért a kerületük és a területük is egyenlő.
- **Merőlegesség és felezés:** ha $P \\notin t$, akkor $PP' \\perp t$, és a $t$ tengely felezi a $PP'$ szakaszt.
- **Fixpontok:** pontosan a $t$ tükörtengely pontjai maradnak helyben ($F' = F$).`,
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Alapvető síkidomok szimmetriatengelyeinek száma',
    body: `| Síkidom | Szimmetriatengelyek száma | Megjegyzés |
|---|---|---|
| Általános háromszög | $0$ | három különböző oldal |
| Egyenlő szárú háromszög (nem szabályos) | $1$ | az alap felezőmerőlegese |
| Szabályos (egyenlő oldalú) háromszög | $3$ | mindhárom oldal felezőmerőlegese |
| Téglalap (nem négyzet) | $2$ | az oldalak felezőmerőlegesei (átló nem!) |
| Négyzet | $4$ | $2$ oldalfelező merőleges + $2$ átló |
| Kör | **végtelen sok** | minden középponton átmenő egyenes |`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <PolygonSymmetryAxesFigure shape="equilateral-triangle" title="Szabályos háromszög: 3 szimmetriatengely" maxWidth={300} />,
    caption: 'A szabályos háromszög minden szimmetriatengelye átmegy egy csúcson és merőlegesen felezi a szemközti oldalt.',
  },

  // ── 8. OSZTÁLY: 2. Tulajdonságok és körüljárás ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A tengelyes tükrözés tulajdonságai és a körüljárás',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A tengelyes tükrözés összes jellemzője',
    body: `A tengelyes tükrözés **egybevágósági transzformáció**, amelynek pontos tulajdonságai:
1. **Távolságtartó:** minden szakasz hossza változatlan marad ($A'B' = AB$).
2. **Szögtartó:** minden szög nagysága változatlan marad ($\\angle A'B'C' = \\angle ABC$).
3. **Terület- és kerülettartó:** a tükörkép egybevágó az eredeti alakzattal, így a kerülete ($K' = K$) és a területe ($T' = T$) is megegyezik.
4. **Megfordítja a körüljárási irányt:** ha az $ABC$ csúcsok sorrendje az óramutató járásával ellentétes, akkor az $A'B'C'$ tükörképen az óramutató járásával megegyező lesz (**ellentétes körüljárás**).
5. **Fixpontjai:** a $t$ tükörtengely összes pontja (és csak azok).
6. **Fixegyenesei:** maga a $t$ tengely pontonként is fix, valamint a $t$-re **merőleges** összes egyenes (egészként önmagába megy át).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrientationReversalFigure />,
    caption: "A körüljárási irány megfordulása: az ABC háromszög pozitív (óramutatóval ellentétes) körüljárásából az A'B'C' tükörképen negatív (óramutatóval megegyező) lesz.",
  },

  // ── 8. OSZTÁLY: 3. Pont, szakasz és alakzat szerkesztése tengelyre ───────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Pont, szakasz és alakzat szerkesztése tengelyre',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Szerkesztési lépések körzővel és vonalzóval',
    body: `- **Pont tükrözése ($P \\to P'$):** bocsássunk merőlegest $P$-ből a $t$ tengelyre (talppont $T$), majd a $TP$ távolságot mérjük át körzővel $T$-ből a merőleges túloldalára ($TP' = PT$).
- **Szakasz tükrözése ($AB \\to A'B'$):** elég a két végpontot ($A$-t és $B$-t) tükrözni, majd összekötni $A'$-t és $B'$-t! Ha az $AB$ szakasz metszi a $t$ tengelyt egy $M$ pontban, akkor $M$ **fixpont** ($M' = M$), így az $A'B'$ tükörkép is pontosan az $M$ ponton halad át.
- **Sokszög és kör tükrözése:** sokszögnél a csúcsokat tükrözzük és azonos sorrendben kötjük össze; körnél elég a $K$ középpontot tükrözni ($K'$), majd $K'$ középponttal az eredeti $r$ sugárral kört rajzolni!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CompassReflectionFigure title="Pont és szakasz szerkesztése merőleges állítással és körzővel" />,
    caption: "A tükörkép szerkesztéséhez merőlegest állítunk a t tengelyre, majd körzővel átmérjük a PT távolságot a túloldalra.",
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Metsző egyenesek és tengelyen lévő pontok',
    body: `Ha egy $e$ egyenes az $M$ pontban metszi a $t$ tükörtengelyt, akkor a tükörképe ($e'$) szintén áthalad az $M$ ponton, és a $t$ tengely **felezi** az $e$ és $e'$ egyenesek által bezárt szöget!`,
  },

  // ── 6. és 8. OSZTÁLY: 4. A tükörtengely megtalálása (szakaszfelező merőleges)
  {
    type: 'section',
    levels: FELSO,
    title: 'A tükörtengely megtalálása: a szakaszfelező merőleges',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Szakaszfelező merőleges mint tükörtengely',
    body: `Ha ismerjük egy $P$ pontot és annak $P'$ tükörképét ($P \\ne P'$), akkor a $t$ tükörtengely egyértelműen meghatározható: ez pontosan a **$PP'$ szakasz felezőmerőlegese** (az az egyenes, amely merőleges a $PP'$ szakaszra, és áthalad a $T$ felezőpontján).`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Hogyan szerkeszd meg a tükörtengelyt körzővel?',
    body: `1. Kösd össze a $P$ és $P'$ pontokat!
2. Válassz olyan körzőnyílást, amely **nagyobb a $PP'$ szakasz felénél** ($r > \\frac{PP'}{2}$)!
3. Rajzolj egy-egy körívet $P$, illetve $P'$ középponttal a szakasz mindkét oldalán! Az ívek két metszéspontja legyen $M_1$ és $M_2$.
4. Az $M_1M_2$ egyenes a $PP'$ szakasz **felezőmerőlegese** — ez a keresett $t$ tükörtengely!
5. **Fontos tulajdonság:** a $t$ tengely minden egyes $X$ pontja **egyenlő távolságra** van $P$-től és $P'$-től ($XP = XP'$).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <AxisFinderPerpBisectorFigure />,
    caption: "Adott P és P' pontból két azonos sugarú körív metszéspontjai (M1, M2) pontosan kijelölik a t tükörtengelyt.",
  },

  // ── 8. OSZTÁLY: 5. Tengelyesen szimmetrikus háromszögek és négyszögek ────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tengelyesen szimmetrikus háromszögek és négyszögek',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Háromszögek és négyszögek szimmetriatengelyei — teljes áttekintés',
    body: `| Alakzat | Szimmetriatengelyek száma | A tengelyek helyzete |
|---|---|---|
| Általános háromszög | $0$ | — |
| Egyenlő szárú háromszög | $1$ | az alap felezőmerőlegese (a szárszög felezője) |
| Szabályos háromszög | $3$ | a három oldal felezőmerőlegese |
| Általános trapéz | $0$ | — |
| Egyenlő szárú (húr)trapéz | $1$ | a két párhuzamos alap közös felezőmerőlegese |
| Általános paralelogramma | $0$ | **nincs** szimmetriatengelye! |
| Deltoid | $1$ | a szimmetriaátló (két ellentétes szög felezője) |
| Rombusz | $2$ | a két átló egyenese (merőlegesek!) |
| Téglalap (nem négyzet) | $2$ | a két szemközti oldalpár felezőmerőlegese |
| Négyzet | $4$ | $2$ oldalfelező merőleges + $2$ átló |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PolygonSymmetryAxesFigure shape="rhombus" title="Rombusz: 2 merőleges szimmetriatengely (az átlók)" maxWidth={300} />,
    caption: 'A rombusz szimmetriatengelyei az átlói, amelyek merőlegesen felezik egymást és felezik a belső szögeket.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A paralelogrammát tengelyesen szimmetrikusnak hiszi',
    wrong: `„A paralelogrammának van két egyenlő szemközti oldala, tehát van szimmetriatengelye.”`,
    why: `Ha a ferde oldalú paralelogrammát akár az egyik átlója, akár egy oldalfelező egyenese mentén tükrözzük, az elhajló csúcsok **nem** fedik egymást!`,
    right: `Az általános paralelogrammának **$0$ szimmetriatengelye** van (középpontos szimmetriája van, tengelyes csak akkor, ha téglalap vagy rombusz).`,
  },

  // ── 6. és 8. OSZTÁLY: 6. Szabályos sokszögek és a kör szimmetriatengelyei
  {
    type: 'section',
    levels: FELSO,
    title: 'Szabályos sokszögek és a kör szimmetriatengelyei',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A szabályos n-szög és a kör szabálya',
    body: `Minden **szabályos $n$-szögnek** (amelynek minden oldala és minden belső szöge egyenlő) pontosan **$n$ darab szimmetriatengelye** van:
- **Páratlan $n$ esetén** (pl. szabályos háromszög: $3$, szabályos ötszög: $5$): minden szimmetriatengely egy **csúcson** és a szemközti oldal **felezőpontján** halad át.
- **Páros $n$ esetén** (pl. négyzet: $4$, szabályos hatszög: $6$, szabályos nyolcszög: $8$): $\\frac{n}{2}$ tengely két **szemközti csúcsot** köt össze (átló), és $\\frac{n}{2}$ tengely két **szemközti oldal felezőpontját** köti össze!
- **A kör:** minden középponton átmenő egyenese (minden átmérőjének egyenese) szimmetriatengely, ezért a körnek **végtelen sok** szimmetriatengelye van.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PolygonSymmetryAxesFigure shape="regular-hexagon" title="Szabályos hatszög: 6 szimmetriatengely (3 átló + 3 oldalfelező)" maxWidth={310} />,
    caption: 'A szabályos hatszögnek 3 csúcson átmenő (piros) és 3 oldalfelező (lila) szimmetriatengelye van — összesen 6.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PolygonSymmetryAxesFigure shape="circle" title="Kör: végtelen sok szimmetriatengely" maxWidth={300} />,
    caption: 'A kör bármely középponton átmenő egyenesre tükrözve önmagába megy át.',
  },

  // ── 6. és 8. OSZTÁLY: 7. Betűk, számok és mindennapi tengelyes szimmetria
  {
    type: 'section',
    levels: FELSO,
    title: 'Betűk, számok és mindennapi tengelyes szimmetria',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételin gyakran szerepelnek **nyomtatott nagybetűk, számjegyek, szavak, közlekedési táblák vagy digitális órakijelzők** tengelyes szimmetriáját kérdező feladatok. Ilyenkor mindig a szabályos, nyomtatott formát vizsgáljuk!`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Betűk és számjegyek szimmetriatáblázata',
    body: `| Kategória | $1$ függőleges tengely | $1$ vízszintes tengely | $2$ tengely (függ. + vízs.) | $0$ tengely |
|---|---|---|---|---|
| **Nagybetűk** | A, M, T, U, V, W, Y | B, C, D, E, K | H, I, O, X | F, G, J, L, N, P, Q, R, S, Z |
| **Számjegyek** | — | $3$ (szabályos forma) | $0$, $8$ | $1, 2, 4, 5, 6, 7, 9$ |`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <EverydaySymmetryFigure />,
    caption: 'A 0 és 8 számjegynek két, a szabályos 3-nak egy vízszintes, a pajzs/tábla formának egy függőleges szimmetriatengelye van.',
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Szavak és tükörírás vizsgálata',
    body: `Egy több betűből álló szó akkor szimmetrikus **vízszintes** tengelyre, ha minden betűje külön-külön szimmetrikus vízszintes tengelyre (pl. **CODE**, **BED**, **HÍD**). **Függőleges** tengelyre pedig akkor szimmetrikus, ha előrefelé és visszafelé olvasva ugyanaz, és minden betűje függőlegesen szimmetrikus (pl. **MOM**, **TOT**, **AHA**)!`,
  },

  // ── 8. OSZTÁLY: 8. Tengelyes szimmetria a szögszámításban ────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tengelyes szimmetria a szögszámításban',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három aranyszabály szimmetrikus alakzatok szögeihez',
    body: `1. **Tükörképszögek egyenlők:** a szimmetriatengely két oldalán egymásnak megfelelő szögek nagysága megegyezik (pl. egyenlő szárú háromszög alapon fekvő szögei, húrtrapéz alapjain fekvő szögpárok, deltoid két oldalcsúcsán lévő szögei).
2. **A tengely szögfelező:** ha a szimmetriatengely áthalad egy csúcson (pl. deltoid, rombusz, egyenlő szárú háromszög szárszöge), akkor **felezi** az ott lévő belső szöget.
3. **Merőleges metszés:** ha egy szakasz vagy átló két végpontja egymás tükörképe (pl. deltoid vagy rombusz másik átlója, egyenlő szárú háromszög alapja), akkor a szimmetriatengely **derékszögben ($90^\\circ$)** metszi azt!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AxisAngleCalculationFigure
        variant="kite-symmetry"
        givenLabel="108°"
        askedLabel="108°"
        title="Deltoid: a t tengelyre tükrös B és D csúcsok szöge egyenlő"
      />
    ),
    caption: 'A deltoid t szimmetriatengelye merőlegesen felezi a BD átlót, és B tükörképe D, ezért a B-nél és D-nél lévő szögek egyenlők.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AxisAngleCalculationFigure
        variant="reflected-angle"
        givenLabel="54°"
        askedLabel="54°"
        title="Tükrözött háromszögek megfelelő szögei egyenlők"
      />
    ),
    caption: "A szögtartás miatt a tükörkép A' csúcsánál pontosan akkora szög van, mint az eredeti A csúcsnál.",
  },

  // ── 8. OSZTÁLY: 9. Két egymás utáni tengelyes tükrözés ───────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Két egymás utáni tengelyes tükrözés',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Párhuzamos és metsző tengelyek szabálya',
    body: `Mi történik, ha egy alakzatot először a $t_1$, majd a kapott képet a $t_2$ tükörtengelyre tükrözzük? Mivel a körüljárási irány **kétszer fordul meg**, a végeredmény **körüljárástartó** transzformáció lesz!
- **Párhuzamos tengelyek ($t_1 \\parallel t_2$, távolságuk $d$):** a két tükrözés egymás után egy olyan **eltolással** egyenértékű, amely merőleges a tengelyekre, $t_1$-től $t_2$ felé mutat, és a nagysága a tengelyek távolságának **kétszerese ($2d$)**!
- **Metsző tengelyek ($t_1 \\cap t_2 = \\{O\\}$, bezárt szögük $\\varphi$):** a két tükrözés egymás után az $O$ metszéspont körüli **$2\\varphi$ szögű elforgatással** egyenértékű (a forgatás iránya $t_1$-től $t_2$ felé mutat).
- **Merőleges tengelyek ($\\varphi = 90^\\circ$):** speciális esetként $2 \\cdot 90^\\circ = 180^\\circ$-os elforgatást, vagyis **$O$ pontra való középpontos tükrözést** kapunk!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DoubleReflectionFigure mode="parallel" />,
    caption: 'Két d távolságú párhuzamos tengelyre végzett egymás utáni tükrözés 2d nagyságú eltolást ad.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DoubleReflectionFigure mode="intersecting" />,
    caption: 'Két φ szögben metsző tengelyre végzett egymás utáni tükrözés a metszéspont körüli 2φ szögű elforgatást ad.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Elfelejti a kétszeres szorzót kettős tükrözésnél',
    wrong: `„Ha két párhuzamos tükörtengely $3\\text{ cm}$-re van egymástól, akkor a kettős tükrözés $3\\text{ cm}$-es eltolás.”`,
    why: `Az első tükrözés átviszi a pontot $t_1$ túloldalára, a második pedig tovább tükrözi $t_2$ túloldalára — a teljes elmozdulás mindig a tengelyek távolságának **kétszerese**!`,
    right: `Mindig szorozz **$2$-vel**: párhuzamos tengelyeknél **$2d$** eltolás ($2 \\cdot 3 = 6\\text{ cm}$), metsző tengelyeknél **$2\\varphi$** elforgatás!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés) ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik nyomtatott nagybetűnek van **pontosan két** szimmetriatengelye?`,
        levels: NEGYEDIK,
        options: ['A', 'H', 'N'],
        correct: 1,
        feedback: `A **H** betűnek van függőleges és vízszintes szimmetriatengelye is ($2$ db). Az A-nak $1$, az N-nek $0$ szimmetriatengelye van.`,
      },
      {
        question: `Egy pont $4$ rácsegységre van balra a függőleges tükörtengelytől. Hány rácsegységre van a tükörképe az eredeti ponttól?`,
        levels: NEGYEDIK,
        options: ['$4$ egységre', '$8$ egységre', '$2$ egységre'],
        correct: 1,
        feedback: `A pont $4$ egységre van a tengelytől balra, a tükörképe pedig $4$ egységre jobbra, így a két pont távolsága $4 + 4 = \\mathbf{8}$ egység.`,
      },
      {
        question: `A $P$ pontot a $t$ egyenesre tükröztük, így kaptuk a $P'$ pontot. Melyik állítás **IGAZ** mindig?`,
        levels: HATODIK,
        options: [
          "A $PP'$ szakasz párhuzamos a $t$ tengellyel.",
          "A $t$ tengely merőlegesen felezi a $PP'$ szakaszt.",
          "A $PP'$ szakasz minden pontja fixpont.",
        ],
        correct: 1,
        feedback: `Ha $P \\notin t$, akkor $PP' \\perp t$, és a $t$ tengely pontosan **felezi** a $PP'$ szakaszt ($PT = TP'$).`,
      },
      {
        question: `Adott a $P$ és a $P'$ pont. Hogyan kapjuk meg azt a $t$ tükörtengelyt, amelyre $P$ tükörképe $P'$?`,
        levels: FELSO,
        options: [
          "A $PP'$ szakaszon átmenő egyenessel",
          "A $PP'$ szakasz felezőmerőlegesével",
          "A $P$ ponton átmenő merőlegessel",
        ],
        correct: 1,
        feedback: `Mivel $PP' \\perp t$ és $PT = TP'$, a $t$ tükörtengely pontosan a $PP'$ szakasz **felezőmerőlegese**.`,
      },
      {
        question: `Hány szimmetriatengelye van egy **szabályos nyolcszögnek**?`,
        levels: FELSO,
        options: ['$4$', '$8$', '$16$'],
        correct: 1,
        feedback: `Minden szabályos $n$-szögnek pontosan **$n$** szimmetriatengelye van, tehát a szabályos nyolcszögnek **$8$** ($4$ átló és $4$ oldalfelező egyenes).`,
      },
      {
        question: `Egy deltoid egyik szimmetriatengelyen kívüli szöge $115^\\circ$. Mekkora a vele szemközti szöge?`,
        levels: NYOLCADIK,
        options: ['$65^\\circ$', '$115^\\circ$', '$57{,}5^\\circ$'],
        correct: 1,
        feedback: `A deltoid két szimmetriatengelyen kívüli csúcsa egymás tükörképe, ezért a két szög egyenlő: **$115^\\circ$**.`,
      },
      {
        question: `Két párhuzamos tükörtengely távolsága $3{,}5\\text{ cm}$. Mekkora eltolással egyenértékű az erre a két tengelyre végzett egymás utáni tükrözés?`,
        levels: NYOLCADIK,
        options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$1{,}75\\text{ cm}$'],
        correct: 1,
        feedback: `Két párhuzamos tengelyre tükrözés a távolságuk **kétszeresével** történő eltolás: $2 \\cdot 3{,}5 = \\mathbf{7\\text{ cm}}$.`,
      },
      {
        question: `Két metsző tükörtengely $40^\\circ$-os szöget zár be. Mekkora szögű elforgatást ad a két tengelyre végzett egymás utáni tükrözés?`,
        levels: NYOLCADIK,
        options: ['$20^\\circ$', '$40^\\circ$', '$80^\\circ$'],
        correct: 2,
        feedback: `Két $\\varphi$ szögű metsző tengelyre végzett egymás utáni tükrözés a metszéspont körüli **$2\\varphi$** szögű elforgatás: $2 \\cdot 40^\\circ = \\mathbf{80^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a négyzethálós, szerkesztéses, szimmetriatengely-számolós, szögszámításos és kettős tükrözéses mintapéldákat!`,
  },
];
