import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceScaleMassFigure,
  DecimalShiftPlaceValueFigure,
  MissingUnitEquationFigure,
  MixedUnitSplitFigure,
  RulerAndMeasuringCupFigure,
  UnitComparisonBarFigure,
  UnitLadderFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Hosszúság:** $1\\text{ km} = 1000\\text{ m}$, $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm}$, $1\\text{ dm} = 10\\text{ cm}$, $1\\text{ cm} = 10\\text{ mm}$.`,
  `**Tömeg:** $1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$, $1\\text{ dkg} = 10\\text{ g}$. Vigyázz: a $\\text{kg}$ és a $\\text{dkg}$ között **$100$** a váltószám!`,
  `**Űrtartalom:** $1\\text{ l} = 10\\text{ dl} = 1000\\text{ ml}$, $1\\text{ dl} = 100\\text{ ml}$.`,
  `**Alapszabály:** kisebb mértékegységbe váltáskor **szorzunk** (több darab lesz belőle), nagyobb mértékegységbe váltáskor **osztunk** (kevesebb darab lesz belőle).`,
];

const SUMMARY_HATODIK = [
  `**Teljes létrák:** hosszúság ($\\text{mm–cm–dm–m–km}$), tömeg ($\\text{g–dkg–kg–q–t}$, ahol $1\\text{ q} = 100\\text{ kg}$, $1\\text{ t} = 1000\\text{ kg}$), űrtartalom ($\\text{ml–cl–dl–l–hl}$, ahol $1\\text{ hl} = 100\\text{ l}$).`,
  `**Vegyes alakok:** bontsd szét külön a nagyobb és a kisebb egységet, majd váltsd át közös mértékegységbe ($4\\text{ m } 7\\text{ cm} = 407\\text{ cm}$, vigyázz a hiányzó helyiérték-nullára!).`,
  `**Törtrészek:** $\\frac{1}{2}\\text{ m} = 50\\text{ cm}$, $\\frac{3}{4}\\text{ m} = 75\\text{ cm}$, $\\frac{1}{4}\\text{ kg} = 25\\text{ dkg} = 250\\text{ g}$, $\\frac{1}{2}\\text{ l} = 5\\text{ dl} = 500\\text{ ml}$.`,
  `**Összehasonlítás és műveletek:** két mennyiséget csak akkor hasonlíts össze vagy adj össze, ha már **ugyanabban a mértékegységben** állnak!`,
];

const SUMMARY_NYOLCADIK = [
  `**Tizedes törtes átváltás:** jobbra (kisebb egység felé) a tizedesvesszőt annyi helyiértékkel toljuk el **jobbra**, ahány $0$ van a váltószámban; balra (nagyobb egység felé) ugyanennyivel **balra**.`,
  `**Klasszikus felvételi csapdák:** $1\\text{ kg} = 100\\text{ dkg}$ (nem $10$!), $1\\text{ q} = 100\\text{ kg}$, $1\\text{ t} = 10\\text{ q} = 1000\\text{ kg}$, $1\\text{ hl} = 100\\text{ l} = 1000\\text{ dl}$.`,
  `**Vegyes és tizedes alak kapcsolata:** $2\\text{ m } 5\\text{ cm} = 2{,}05\\text{ m}$ (nem $2{,}5\\text{ m}$!), $4\\text{ kg } 8\\text{ dkg} = 4{,}08\\text{ kg}$.`,
  `**„Tedd igazzá az egyenlőséget!” stratégia:** előbb mindent válts át a feladatban szereplő **legkisebb közös egységbe**, számolj egészekkel, majd a végén válts a kért egységre!`,
];

/**
 * 10.1 Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák!
 */
export const mertekegysegekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A mindennapi életben és a 4. osztályos felvételin is gyakran kell megmérni valaminek a **hosszát**, a **tömegét** vagy az **űrtartalmát**, és átszámolni egyik mértékegységből a másikba. Ebben a leckében megtanulod a pontos váltószámokat, a helyes mértékegység-becslést, és elkerülöd a leggyakoribb tízes–százas eltévesztéseket.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a mértékegység-átváltás szinte minden feladatsorban biztos pontszerzési lehetőség — különösen a **hiányzó mérőszámok pótlása**, a **vegyes alakok** ($3\\text{ m } 25\\text{ cm}$) és az **összehasonlítás** formájában. Itt már belép a **mázsa ($\\text{q}$)**, a **tonna ($\\text{t}$)**, a **centiliter ($\\text{cl}$)** és a **hektoliter ($\\text{hl}$)** is, valamint a mértékegységek törtrészei ($\\frac{3}{4}\\text{ m}$).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legbiztosabb pontszerző feladata az átváltás és az **„tedd igazzá az egyenlőségeket”** típusú számolás. Itt a legnagyobb csapda a **tizedes törtek** helyiérték-tolása és a **nem $10$-es váltószámok** ($\\text{dkg} \\leftrightarrow \\text{kg}$ között $100$, $\\text{dl} \\leftrightarrow \\text{l}$ között $10$, de $\\text{l} \\leftrightarrow \\text{hl}$ között $100$) keverése, valamint a nullák elfelejtése vegyes alaknál.`,
  },

  // ── 1. Hosszúság mértékegységei (4, 6, 8) ─────────────────────────────────
  {
    type: 'section',
    title: 'A hosszúság mértékegységei és mérése',
  },
  {
    type: 'definition',
    term: 'Hosszúságmérés és a méter',
    body: `A hosszúság alapegysége a **méter ($\\text{m}$)**. Ennél kisebb távolságokat **deciméterben ($\\text{dm}$)**, **centiméterben ($\\text{cm}$)** és **milliméterben ($\\text{mm}$)** mérünk; a nagy távolságokat (például városok között) pedig **kilométerben ($\\text{km}$)**.

| Összefüggés | Példa a hétköznapokból |
|---|---|
| $1\\text{ mm}$ | egy vonalzó legkisebb beosztása, egy bankkártya vastagsága |
| $1\\text{ cm} = 10\\text{ mm}$ | nagyjából egy kisujj köröm szélessége |
| $1\\text{ dm} = 10\\text{ cm}$ | egy tenyér vagy egy kisebb bögre magassága |
| $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm} = 1000\\text{ mm}$ | egy nagy lépés hossza, egy ajtó szélessége |
| $1\\text{ km} = 1000\\text{ m}$ | kb. $10\\text{–}12$ percnyi gyaloglás |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <UnitLadderFigure kind="length" gradeLevel="4" />,
    caption: 'A hosszúság mértékegységei közötti váltószámok: az m és km között 1000 a váltószám, a többi szomszédos egység között 10.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <UnitLadderFigure kind="length" gradeLevel="6-8" />,
    caption: 'Hosszúság-lépcső: az m és km között 1000 a váltószám (3 nulla), míg m–dm–cm–mm között minden lépés 10-es.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <RulerAndMeasuringCupFigure mode="ruler" objectLengthCm={4.6} objectLengthLabel="4 cm 6 mm = 46 mm" />,
    caption: 'A vonalzón két számozott cm-jel között 10 egyenlő milliméter-beosztás van.',
  },
  {
    type: 'rule',
    title: 'Az átváltás alapszabálya',
    body: `- Ha **kisebb** mértékegységbe váltunk (lépünk a létrán jobbra), a mérőszám **nagyobb** lesz, tehát **szorzunk**:
  $$3\\text{ m} = 3 \\cdot 100\\text{ cm} = 300\\text{ cm}, \\qquad 4\\text{ km} = 4 \\cdot 1000\\text{ m} = 4000\\text{ m}.$$
- Ha **nagyobb** mértékegységbe váltunk (lépünk a létrán balra), a mérőszám **kisebb** lesz, tehát **osztunk**:
  $$500\\text{ cm} = 500 : 100\\text{ m} = 5\\text{ m}, \\qquad 70\\text{ mm} = 70 : 10\\text{ cm} = 7\\text{ cm}.$$`,
  },

  // ── 2. Tömeg mértékegységei (4, 6, 8) ─────────────────────────────────────
  {
    type: 'section',
    title: 'A tömeg mértékegységei és a dkg–kg csapda',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'A tömeg alapegységei (g, dkg, kg)',
    body: `A tömeg alapegysége a **kilogramm ($\\text{kg}$)**. Kisebb tárgyakat **dekagrammban ($\\text{dkg}$)** és **grammban ($\\text{g}$)** mérünk:
- $1\\text{ dkg} = 10\\text{ g}$ (egy teáskanál cukor kb. $1\\text{ dkg}$)
- $1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$ (egy egész kenyér vagy egy zacskó liszt)`,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'A tömeg teljes rendszere (g, dkg, kg, q, t)',
    body: `Felső tagozatban a tömegmérés kiegészül a **mázsával ($\\text{q}$)** és a **tonnával ($\\text{t}$)** is:

| Egység | Kapcsolat a kisebb egységgel | Hétköznapi viszonyítás |
|---|---|---|
| $1\\text{ dkg}$ | $10\\text{ g}$ | egy evőkanál liszt vagy két szem kockacukor |
| $1\\text{ kg}$ | $100\\text{ dkg} = 1000\\text{ g}$ | egy csomag cukor, egy liter víz tömege |
| $1\\text{ q (mázsa)}$ | $100\\text{ kg}$ | egy felnőtt ember + teli hátizsák, két zsák burgonya |
| $1\\text{ t (tonna)}$ | $10\\text{ q} = 1000\\text{ kg}$ | egy kisebb személyautó tömege |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <UnitLadderFigure kind="mass" gradeLevel="4" />,
    caption: 'Figyelj a két számszomszédra: 1 kg = 100 dkg, viszont 1 dkg = 10 g!',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <UnitLadderFigure kind="mass" gradeLevel="6-8" />,
    caption: 'A tömeg váltószám-létrája a tonnától a grammig: 1 t = 1000 kg (10 q), 1 kg = 100 dkg, 1 dkg = 10 g.',
  },
  {
    type: 'mistake',
    title: 'Összekeveri a kg és a dkg váltószámát',
    wrong: `„$1\\text{ kg} = 10\\text{ dkg}$, ezért $3\\text{ kg} = 30\\text{ dkg}$.”`,
    why: `A **deka** ($\\text{dkg}$) $10\\text{ grammot}$ jelent, a **kiló** ($\\text{kg}$) pedig $1000\\text{ grammot}$. Mivel $1000 : 10 = 100$, a váltószám nem $10$, hanem **$100$**!`,
    right: `$1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$, tehát $3\\text{ kg} = \\mathbf{300\\text{ dkg}}$.`,
  },

  // ── 3. Űrtartalom mértékegységei (4, 6, 8) ────────────────────────────────
  {
    type: 'section',
    title: 'Az űrtartalom mértékegységei',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Űrtartalom (ml, dl, l)',
    body: `Folyadékok és edények befogadóképességét **literben ($\\text{l}$)**, **deciliterben ($\\text{dl}$)** és **milliliterben ($\\text{ml}$)** mérjük:
- $1\\text{ l} = 10\\text{ dl} = 1000\\text{ ml}$
- $1\\text{ dl} = 100\\text{ ml}$ (kb. fél vizespohár)`,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Az űrtartalom teljes létrája (ml, cl, dl, l, hl)',
    body: `A folyadékok mérésénél a mindennapi liter és deciliter mellett szerepel a **centiliter ($\\text{cl}$)** és a nagy tárolóknál a **hektoliter ($\\text{hl}$)** is:

| Egység | Váltás kisebb egységbe | Példa |
|---|---|---|
| $1\\text{ cl}$ | $10\\text{ ml}$ | két teáskanálnyi folyadék |
| $1\\text{ dl}$ | $10\\text{ cl} = 100\\text{ ml}$ | egy kis kávéscsésze |
| $1\\text{ l}$ | $10\\text{ dl} = 100\\text{ cl} = 1000\\text{ ml}$ | egy tejesdoboz |
| $1\\text{ hl}$ | $100\\text{ l} = 1000\\text{ dl}$ | egy nagy kerti hordó vagy fél fürdőkád |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <UnitLadderFigure kind="capacity" gradeLevel="4" />,
    caption: 'Űrtartalomnál 1 liter = 10 dl, és 1 dl = 100 ml, tehát 1 liter = 1000 ml.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <UnitLadderFigure kind="capacity" gradeLevel="6-8" />,
    caption: 'Űrtartalomnál a hl → l lépés 100-as, a l → dl → cl → ml lépések 10-es váltószámúak.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <RulerAndMeasuringCupFigure mode="cup" liquidMl={350} liquidLabel="350 ml = 3,5 dl" title="Mérőpohár leolvasása (ml és dl)" />,
    caption: 'A mérőpoháron minden 100 ml pontosan 1 deciliternek felel meg.',
  },

  // ── 4. Vegyes alakok, bontás és becslés (4, 6, 8) ─────────────────────────
  {
    type: 'section',
    title: 'Vegyes alakok, bontás és mértékegység-becslés',
  },
  {
    type: 'rule',
    title: 'Vegyes alak átváltása és szétbontása',
    body: `Ha egy mennyiség két mértékegységben van megadva (pl. $3\\text{ m } 25\\text{ cm}$), **bontsd két részre**:
1. Váltsd át a **nagyobb** egységet a kisebb egységbe ($3\\text{ m} = 300\\text{ cm}$).
2. Add hozzá a megmaradó kisebb részt ($300\\text{ cm} + 25\\text{ cm} = 325\\text{ cm}$).
3. **Visszafelé (bontás):** oszd fel a váltószám szerint! Például $720\\text{ dkg}$-ban a százasok száma adja a kilogrammot: $720\\text{ dkg} = 7\\text{ kg } 20\\text{ dkg}$.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <MixedUnitSplitFigure
        leftLabel="2 m 35 cm"
        partALabel="2 m = 200 cm"
        partBLabel="35 cm"
        totalLabel="235 cm"
        note="Előbb a nagyobb egységet (2 m) váltsuk át cm-re, majd adjuk hozzá a 35 cm-t!"
        title="Vegyes mértékegység átváltása 4. osztályban"
      />
    ),
    caption: 'Vegyes mértékegység átszámítása: váltsuk át a nagyobb egységet, majd adjuk össze a részeket.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <MixedUnitSplitFigure
        leftLabel="3 m 8 cm"
        partALabel="3 m = 300 cm"
        partBLabel="8 cm"
        totalLabel="308 cm"
        note="Vigyázat: 3 m 8 cm = 308 cm, NEM 38 cm és NEM 380 cm!"
        title="Nulla a tízesek helyén vegyes mértékegységnél"
      />
    ),
    caption: 'Ha a kisebb egység egyjegyű, de a váltószám 100 (pl. m → cm, kg → dkg, hl → l), egy 0 kerül középre!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MixedUnitSplitFigure
        leftLabel="2,45 kg"
        partALabel="2 kg = 200 dkg"
        partBLabel="0,45 kg = 45 dkg"
        totalLabel="245 dkg = 2450 g"
        note="Mivel 1 kg = 100 dkg, a tizedesvessző két helyiértékkel lép jobbra!"
        title="Tizedes alak és vegyes mértékegység kapcsolata"
      />
    ),
    caption: 'A tizedes tört egész része adja a nagyobb egységet, a törtrész pedig a kisebb egységekre eső részt.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Elmarad a belső nulla vegyes alaknál',
    wrong: `„$4\\text{ kg } 5\\text{ dkg} = 45\\text{ dkg}$.”`,
    why: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, a $4\\text{ kg}$ pontosan $400\\text{ dkg}$-ot ér. Ehhez jön még $5\\text{ dkg}$.`,
    right: `$4\\text{ kg } 5\\text{ dkg} = 400\\text{ dkg} + 5\\text{ dkg} = \\mathbf{405\\text{ dkg}}$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A 2 m 5 cm-t 2,5 m-nek írja',
    wrong: `„$2\\text{ m } 5\\text{ cm} = 2{,}5\\text{ m}$, illetve $3\\text{ kg } 4\\text{ dkg} = 3{,}4\\text{ kg}$.”`,
    why: `A $0{,}5\\text{ m}$ az fél méter, azaz $50\\text{ cm}$ ($5\\text{ dm}$)! Az $5\\text{ cm}$ viszont a méter **század** része ($0{,}05\\text{ m}$).`,
    right: `$2\\text{ m } 5\\text{ cm} = \\mathbf{2{,}05\\text{ m}}$, és $3\\text{ kg } 4\\text{ dkg} = \\mathbf{3{,}04\\text{ kg}}$.`,
  },
  {
    type: 'tip',
    title: 'Hogyan válaszd ki a valószerű mértékegységet?',
    body: `Mindig hasonlítsd valami ismert dologhoz a mért tárgyat — ez a **józan ész ellenőrzés** 4.-től 8. osztályig megment a nagyságrendi hibáktól:
- **Ceruza hossza:** kb. $15\\text{ cm}$ (nem $15\\text{ m}$ és nem $15\\text{ mm}$).
- **Személyautó tömege:** kb. $1200\\text{ kg}$ (egy kenyér $1\\text{ kg}$, egy tábla csoki $10\\text{ dkg} = 100\\text{ g}$).
- **Kakaós bögre / vizespohár:** kb. $2\\text{–}3\\text{ dl}$ ($200\\text{–}300\\text{ ml}$), egy vödör víz kb. $10\\text{ l}$.`,
  },

  // ── 5. Törtrészek, összehasonlítás és sorbarendezés (6, 8) ────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Mértékegységek törtrészei, összehasonlítás és sorbarendezés',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Gyakori törtrészek átszámítása',
    body: `Ha egy mértékegység **törtrészét** kérdezik, váltsd át az $1$ egységet kisebb mértékegységbe, majd számold ki a törtet!

| Törtrész | Hosszúság | Tömeg | Űrtartalom |
|---|---|---|---|
| $\\frac{1}{2}$ | $\\frac{1}{2}\\text{ m} = 50\\text{ cm}$ | $\\frac{1}{2}\\text{ kg} = 50\\text{ dkg} = 500\\text{ g}$ | $\\frac{1}{2}\\text{ l} = 5\\text{ dl} = 500\\text{ ml}$ |
| $\\frac{1}{4}$ | $\\frac{1}{4}\\text{ m} = 25\\text{ cm}$ | $\\frac{1}{4}\\text{ kg} = 25\\text{ dkg} = 250\\text{ g}$ | $\\frac{1}{4}\\text{ l} = 250\\text{ ml}$ |
| $\\frac{3}{4}$ | $\\frac{3}{4}\\text{ m} = 75\\text{ cm}$ | $\\frac{3}{4}\\text{ kg} = 75\\text{ dkg} = 750\\text{ g}$ | $\\frac{3}{4}\\text{ l} = 750\\text{ ml}$ |
| $\\frac{1}{5}$ | $\\frac{1}{5}\\text{ km} = 200\\text{ m}$ | $\\frac{1}{5}\\text{ t} = 200\\text{ kg}$ | $\\frac{1}{5}\\text{ hl} = 20\\text{ l}$ |`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <BalanceScaleMassFigure
        leftLabel="1 kg 20 dkg"
        rightLabel="1200 g"
        tilt="equal"
        title="Összehasonlítás: 1 kg 20 dkg és 1200 g"
        footer="Mindkettő 1200 g (azaz 120 dkg), így a kétkarú mérleg egyensúlyban van!"
      />
    ),
    caption: 'Különböző egységek összehasonlításakor váltsuk át mindkét oldalt ugyanabba a mértékegységbe.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <UnitComparisonBarFigure />,
    caption: 'Több mennyiség sorbarendezésekor írd át mindegyiket ugyanabba (lehetőleg a legkisebb) egységbe, majd hasonlítsd össze a mérőszámokat.',
  },

  // ── 6. Tizedes törtek átváltása (8 ONLY) ──────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tizedes törtek átváltása és tizedesvessző-eltolás',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tizedesvessző-eltolás szabálya',
    body: `A váltószám nulláinak száma pontosan megadja, hány helyiértékkel mozdul el a tizedesvessző:
- **Kisebb mértékegységbe (szorzás):** a tizedesvessző **jobbra** lép:
  $$2{,}45\\text{ km} = 2{,}45 \\cdot 1000\\text{ m} = \\mathbf{2450\\text{ m}}, \\qquad 0{,}08\\text{ t} = 0{,}08 \\cdot 1000\\text{ kg} = \\mathbf{80\\text{ kg}}.$$
- **Nagyobb mértékegységbe (osztás):** a tizedesvessző **balra** lép:
  $$35\\text{ cm} = 35 : 100\\text{ m} = \\mathbf{0{,}35\\text{ m}}, \\qquad 45\\text{ g} = 45 : 1000\\text{ kg} = \\mathbf{0{,}045\\text{ kg}}.$$
- Ha elfogynak a számjegyek, **nullákkal pótoljuk** a hiányzó helyiértékeket ($0{,}7\\text{ km} = 700\\text{ m}$; $8\\text{ mm} = 0{,}008\\text{ m}$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DecimalShiftPlaceValueFigure />,
    caption: 'Jobbra lépve szorzunk: 1 km = 1000 m (három nulla), így a tizedesvessző 3 helyiértékkel lép jobbra.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <DecimalShiftPlaceValueFigure
        direction="left"
        sourceLabel="35 cm"
        factorLabel=": 100 (2 helyiérték balra)"
        resultLabel="0,35 m"
        digits={['0', '3', '5']}
        fromCommaAfter={2}
        toCommaAfter={0}
        title="Nagyobb egységbe váltás: osztás 100-zal"
        footer="Balra lépve osztunk: 1 m = 100 cm, ezért a tizedesvessző 2 helyiértékkel lép balra."
      />
    ),
    caption: 'Nagyobb egység felé a tizedesvessző balra lép, és ha kell, elöl 0-val pótoljuk az egész részt.',
  },

  // ── 7. Tedd igazzá az egyenlőséget (6, 8) ─────────────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Tedd igazzá az egyenlőséget és hiányzó mérőszámok',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Biztos 3 lépéses stratégia hiányzó mérőszámokhoz',
    body: `A felvételik kedvenc feladata, amikor egy egyenlőségből egy szám hiányzik (pl. $2\\text{ km} - 650\\text{ m} = \\square\\text{ dm}$ vagy $4{,}2\\text{ l} - 750\\text{ ml} = \\square\\text{ dl}$):
1. **Közös kis egység:** válts át minden ismert tagot a feladatban előforduló **legkisebb** mértékegységbe!
2. **Számolás egész számokkal:** végezd el az összeadást, kivonást vagy osztást (így elkerülöd a tizedesvessző-hibát).
3. **Visszaváltás a kért egységre:** az eredményt végül váltsd át a $\\square$ mögötti mértékegységbe!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <MissingUnitEquationFigure
        equation="2 km − 650 m = ? dm"
        step1="1. Közös egység (m): 2000 m − 650 m"
        step2="2. Kivonás egészekkel: 2000 − 650 = 1350 m"
        step3="3. Átváltás dm-be (× 10): 1350 m = 13 500 dm"
        title="Hiányzó mérőszám pótlása 3 lépésben"
        footer="Lépésenként haladva a kettős váltás (km → m → dm) sem okoz gondot!"
      />
    ),
    caption: 'Előbb a közös egységben számolj, majd a legvégén válts a kérdőjel mögötti mértékegységre!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MissingUnitEquationFigure />,
    caption: 'Tizedes törtekkel kevert egyenlőségnél a legkisebb egységre (ml) váltva teljesen eltűnnek a tizedesvesszők.',
  },

  // ── 8. Szöveges mértékegységes műveletek (6, 8) ───────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Szöveges mértékegységes műveletek',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Összeadás, kivonás és osztás szöveges feladatokban',
    body: `Szöveges feladatokban (szalag darabolása, folyadék palackozása, liszt csomagolása, szállítás) **soha ne végezz műveletet eltérő mértékegységű számokkal**!

| Feladattípus | Mit válts közös egységre? | Példa |
|---|---|---|
| **Összesítés / maradék** | Mindent a kérdésben kért (vagy kisebb) egységbe | $1\\text{ l } 4\\text{ dl} + 800\\text{ ml} = 14\\text{ dl} + 8\\text{ dl} = 22\\text{ dl}$ |
| **Darabolás / csomagolás** | A teljes mennyiséget és 1 adag méretét ugyanabba az egységbe | $3\\text{ m } 20\\text{ cm} : 45\\text{ cm} = 320 : 45 = 7$ db, maradék $5\\text{ cm}$ |
| **Többszörözés** | Szorozz, majd szükség esetén válts nagyobb egységbe | $12 \\cdot 25\\text{ dkg} = 300\\text{ dkg} = 3\\text{ kg}$ |`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Figyelj a maradék mértékegységére!',
    body: `Darabolós vagy palackozós feladatoknál a maradék **mindig abban a mértékegységben** jön ki, amelyben az osztást elvégezted! Ha a kérdés más egységben kérdezi a maradékot (pl. $\\text{cm}$ helyett $\\text{mm}$-ben, vagy $\\text{dl}$ helyett $\\text{ml}$-ben), a legvégén ne felejtsd el még egyszer átváltani!`,
  },

  // ── 9. Tipikus felvételi csapdák és ellenőrzés (6, 8) ─────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Tipikus felvételi csapdák és ellenőrzés',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'A dl és a ml között 1000-rel számol',
    wrong: `„$4\\text{ dl} = 4000\\text{ ml}$, mert a folyadékoknál mindig $1000$ a váltószám.”`,
    why: `Csak a **liter** ($\\text{l}$) és a **milliliter** ($\\text{ml}$) között $1000$ a váltószám! A **deciliter** ($\\text{dl}$) és a **milliliter** ($\\text{ml}$) között csak **$100$** a váltószám ($1\\text{ dl} = 10\\text{ cl} = 100\\text{ ml}$).`,
    right: `$4\\text{ dl} = 4 \\cdot 100 = \\mathbf{400\\text{ ml}}$ (és $0{,}4\\text{ dl} = 40\\text{ ml}$).`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'A 3 másodperces ellenőrzés minden átváltás után',
    body: `Minden válasz leírása előtt tedd fel ezt a két villámkérdést:
1. **Irány:** „Kisebb egységbe váltottam? Akkor a számnak **nagyobbnak** kell lennie! Nagyobb egységbe váltottam? Akkor **kisebbnek**!”
2. **Valósság:** „Reális ez az érték? Egy focipálya ($100\\text{ m}$) kilométerben $1$-nél kisebb ($0{,}1\\text{ km}$), nem pedig $100\\,000\\text{ km}$!”`,
  },

  // ── Összefoglalók ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ────────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány centiméter $4\\text{ m } 7\\text{ cm}$?`,
        levels: NEGYEDIK,
        options: ['$47\\text{ cm}$', '$407\\text{ cm}$', '$470\\text{ cm}$'],
        correct: 1,
        feedback: `$4\\text{ m} = 400\\text{ cm}$, ehhez adunk még $7\\text{ cm}$-t: $400 + 7 = \\mathbf{407\\text{ cm}}$.`,
      },
      {
        question: `Melyik mértékegység hiányzik: egy tanterem ajtaja körülbelül $200\\text{ ...}$ magas?`,
        levels: NEGYEDIK,
        options: ['$\\text{mm}$', '$\\text{cm}$', '$\\text{m}$'],
        correct: 1,
        feedback: `Egy ajtó kb. $2\\text{ m}$ magas, és $2\\text{ m} = \\mathbf{200\\text{ cm}}$.`,
      },
      {
        question: `Hány dekagramm $3\\text{ kg } 20\\text{ dkg}$?`,
        levels: NEGYEDIK,
        options: ['$50\\text{ dkg}$', '$320\\text{ dkg}$', '$3020\\text{ dkg}$'],
        correct: 1,
        feedback: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, ezért $3\\text{ kg} = 300\\text{ dkg}$, és $300 + 20 = \\mathbf{320\\text{ dkg}}$.`,
      },
      {
        question: `Mennyi $\\frac{3}{4}\\text{ m} + 15\\text{ cm}$ centiméterben?`,
        levels: HATODIK,
        options: ['$65\\text{ cm}$', '$90\\text{ cm}$', '$105\\text{ cm}$'],
        correct: 1,
        feedback: `$\\frac{3}{4}\\text{ m} = 75\\text{ cm}$, tehát $75 + 15 = \\mathbf{90\\text{ cm}}$.`,
      },
      {
        question: `Hány kilogramm $2\\text{ t } 45\\text{ kg}$?`,
        levels: HATODIK,
        options: ['$245\\text{ kg}$', '$2045\\text{ kg}$', '$2450\\text{ kg}$'],
        correct: 1,
        feedback: `Mivel $1\\text{ t} = 1000\\text{ kg}$, $2\\text{ t} = 2000\\text{ kg}$, így $2000 + 45 = \\mathbf{2045\\text{ kg}}$.`,
      },
      {
        question: `Hány deciliter $2\\text{ hl } 5\\text{ l}$?`,
        levels: HATODIK,
        options: ['$25\\text{ dl}$', '$205\\text{ dl}$', '$2050\\text{ dl}$'],
        correct: 2,
        feedback: `$2\\text{ hl } 5\\text{ l} = 205\\text{ l}$, és mivel $1\\text{ l} = 10\\text{ dl}$, ez $\\mathbf{2050\\text{ dl}}$.`,
      },
      {
        question: `Mennyi $1{,}25\\text{ hl} - 35\\text{ l}$ literben?`,
        levels: NYOLCADIK,
        options: ['$90\\text{ l}$', '$9\\text{ l}$', '$121{,}5\\text{ l}$'],
        correct: 0,
        feedback: `Mivel $1\\text{ hl} = 100\\text{ l}$, $1{,}25\\text{ hl} = 125\\text{ l}$. Így $125 - 35 = \\mathbf{90\\text{ l}}$.`,
      },
      {
        question: `Melyik szám teszi igazzá az egyenlőséget: $3\\text{ kg } 6\\text{ dkg} = \\square\\text{ kg}$?`,
        levels: NYOLCADIK,
        options: ['$3{,}6$', '$3{,}06$', '$3{,}006$'],
        correct: 1,
        feedback: `$1\\text{ kg} = 100\\text{ dkg}$, ezért $6\\text{ dkg} = 0{,}06\\text{ kg}$, tehát $3\\text{ kg } 6\\text{ dkg} = \\mathbf{3{,}06\\text{ kg}}$.`,
      },
      {
        question: `Hány milliliter $0{,}35\\text{ dl}$?`,
        levels: NYOLCADIK,
        options: ['$3{,}5\\text{ ml}$', '$35\\text{ ml}$', '$350\\text{ ml}$'],
        correct: 1,
        feedback: `$1\\text{ dl} = 100\\text{ ml}$, ezért $0{,}35 \\cdot 100 = \\mathbf{35\\text{ ml}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a mértékegység-átváltásos és becslős mintapéldákat!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a vegyes alakú és törtrészes felvételi mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a tizedes törtes és „tedd igazzá az egyenlőséget” felvételi feladatokat!`,
  },
];
