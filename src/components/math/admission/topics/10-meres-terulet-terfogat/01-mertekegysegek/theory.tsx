import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceScaleMassFigure,
  MixedUnitSplitFigure,
  RulerAndMeasuringCupFigure,
  UnitLadderFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Hosszúság:** $1\\text{ km} = 1000\\text{ m}$, $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm}$, $1\\text{ dm} = 10\\text{ cm}$, $1\\text{ cm} = 10\\text{ mm}$.`,
  `**Tömeg:** $1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$, $1\\text{ dkg} = 10\\text{ g}$. Vigyázz: a $\\text{kg}$ és a $\\text{dkg}$ között **$100$** a váltószám!`,
  `**Űrtartalom:** $1\\text{ l} = 10\\text{ dl} = 1000\\text{ ml}$, $1\\text{ dl} = 100\\text{ ml}$.`,
  `**Alapszabály:** kisebb mértékegységbe váltáskor **szorzunk** (több darab lesz belőle), nagyobb mértékegységbe váltáskor **osztunk** (kevesebb darab lesz belőle).`,
];

const SUMMARY_HATODIK = [
  `**Teljes létrák:** hosszúság ($\\text{mm–cm–dm–m–km}$), tömeg ($\\text{g–dkg–kg–t}$, ahol $1\\text{ t} = 1000\\text{ kg}$), űrtartalom ($\\text{ml–cl–dl–l–hl}$, ahol $1\\text{ hl} = 100\\text{ l}$).`,
  `**Vegyes alakok:** bontsd szét külön a nagyobb és a kisebb egységet, majd váltsd át közös mértékegységbe ($4\\text{ m } 7\\text{ cm} = 407\\text{ cm}$, vigyázz a hiányzó helyiérték-nullára!).`,
  `**Törtrészek:** $\\frac{1}{2}\\text{ m} = 50\\text{ cm}$, $\\frac{3}{4}\\text{ m} = 75\\text{ cm}$, $\\frac{1}{4}\\text{ kg} = 25\\text{ dkg} = 250\\text{ g}$, $\\frac{1}{2}\\text{ l} = 5\\text{ dl} = 500\\text{ ml}$.`,
  `**Összehasonlítás ($<, =, >$):** két mennyiséget csak akkor hasonlíts össze, ha már **ugyanabban a mértékegységben** állnak!`,
];

const SUMMARY_NYOLCADIK = [
  `**Tizedes törtes átváltás:** jobbra (kisebb egység felé) a tizedesvesszőt annyi helyiértékkel toljuk el **jobbra**, ahány $0$ van a váltószámban; balra (nagyobb egység felé) ugyanennyivel **balra**.`,
  `**Klasszikus felvételi csapdák:** $1\\text{ kg} = 100\\text{ dkg}$ (nem $10$!), $1\\text{ km} = 1000\\text{ m}$, $1\\text{ t} = 1000\\text{ kg}$, $1\\text{ hl} = 100\\text{ l} = 1000\\text{ dl}$.`,
  `**Vegyes és tizedes alak kapcsolata:** $2\\text{ m } 5\\text{ cm} = 2{,}05\\text{ m}$ (nem $2{,}5\\text{ m}$!), $4\\text{ kg } 8\\text{ dkg} = 4{,}08\\text{ kg}$.`,
  `**„Tedd igazzá az egyenlőséget!” stratégia:** előbb az egyenlet teljesen ismert oldalát váltsd át a hiányzó egységre, vagy mindkettőt a legkisebb közös egységre!`,
];

/**
 * 10.1 Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás – ELMÉLET (Tananyag fül).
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
    body: `A 6. osztályos felvételin a mértékegység-átváltás szinte minden feladatsorban biztos pontszerzési lehetőség — különösen a **hiányzó mérőszámok pótlása** és a **vegyes alakok** ($3\\text{ m } 25\\text{ cm}$) formájában. Itt már belép a **tonna ($\\text{t}$)**, a **centiliter ($\\text{cl}$)** és a **hektoliter ($\\text{hl}$)** is, valamint a mértékegységek törtrészei ($\\frac{3}{4}\\text{ m}$).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legbiztosabb feladata az átváltás és az **„tedd igazzá az egyenlőségeket”** típusú számolás. Itt a legnagyobb csapda a **tizedes törtek** és a **nem $10$-es váltószámok** ($\\text{dkg} \\leftrightarrow \\text{kg}$ között $100$, $\\text{dl} \\leftrightarrow \\text{l}$ között $10$, de $\\text{l} \\leftrightarrow \\text{hl}$ között $100$) keverése, valamint a nullák elfelejtése vegyes alaknál.`,
  },

  // ── 4. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'A hosszúság mértékegységei és mérése',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Hosszúságmérés és a méter',
    body: `A hosszúság alapegysége a **méter ($\\text{m}$)**. Ennél kisebb távolságokat **deciméterben ($\\text{dm}$)**, **centiméterben ($\\text{cm}$)** és **milliméterben ($\\text{mm}$)** mérünk; a nagy távolságokat (például városok között) pedig **kilométerben ($\\text{km}$)**.

| Összefüggés | Példa a hétköznapokból |
|---|---|
| $1\\text{ mm}$ | egy vonalzó legkisebb beosztása, egy bankkártya vastagsága |
| $1\\text{ cm} = 10\\text{ mm}$ | nagyjából egy kisujj köröm szélessége |
| $1\\text{ dm} = 10\\text{ cm}$ | egy tenyér vagy egy kisebb bögre magassága |
| $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm}$ | egy nagy lépés hossza, az ajtó szélessége |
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
    levels: NEGYEDIK,
    figure: <RulerAndMeasuringCupFigure mode="ruler" objectLengthCm={4.6} objectLengthLabel="4 cm 6 mm = 46 mm" />,
    caption: 'A vonalzón két számozott cm-jel között 10 egyenlő milliméter-beosztás van.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Az átváltás alapszabálya',
    body: `- Ha **kisebb** mértékegységbe váltunk (lépünk a létrán jobbra), a mérőszám **nagyobb** lesz, tehát **szorzunk**:
  $$3\\text{ m} = 3 \\cdot 100\\text{ cm} = 300\\text{ cm}, \\qquad 4\\text{ km} = 4 \\cdot 1000\\text{ m} = 4000\\text{ m}.$$
- Ha **nagyobb** mértékegységbe váltunk (lépünk a létrán balra), a mérőszám **kisebb** lesz, tehát **osztunk**:
  $$500\\text{ cm} = 500 : 100\\text{ m} = 5\\text{ m}, \\qquad 70\\text{ mm} = 70 : 10\\text{ cm} = 7\\text{ cm}.$$`,
  },
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'A tömeg és az űrtartalom mértékegységei',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <UnitLadderFigure kind="mass" gradeLevel="4" />,
    caption: 'Figyelj a két számszomszédra: 1 kg = 100 dkg, viszont 1 dkg = 10 g!',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <UnitLadderFigure kind="capacity" gradeLevel="4" />,
    caption: 'Űrtartalomnál 1 liter = 10 dl, és 1 dl = 100 ml, tehát 1 liter = 1000 ml.',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'Összekeveri a kg és a dkg váltószámát',
    wrong: `„$1\\text{ kg} = 10\\text{ dkg}$, ezért $3\\text{ kg} = 30\\text{ dkg}$.”`,
    why: `A **deka** ($\\text{dkg}$) $10\\text{ grammot}$ jelent, a **kiló** ($\\text{kg}$) pedig $1000\\text{ grammot}$. A $1000 : 10 = 100$, ezért a váltószám nem $10$, hanem **$100$**!`,
    right: `$1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$, tehát $3\\text{ kg} = 300\\text{ dkg}$.`,
  },
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Mértékegység-becslés és vegyes alakok',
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
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Hogyan válaszd ki a valószerű mértékegységet?',
    body: `Mindig hasonlítsd valami ismert dologhoz a mért tárgyat:
- **Ceruza hossza:** kb. $15\\text{ cm}$ (nem $15\\text{ m}$ és nem $15\\text{ mm}$).
- **Személyautó tömege:** kb. $1200\\text{ kg}$ (egy kenyér $1\\text{ kg}$, egy tábla csoki $10\\text{ dkg} = 100\\text{ g}$).
- **Kakaós bögre / vizespohár:** kb. $2\\text{–}3\\text{ dl}$ ($200\\text{–}300\\text{ ml}$), egy vödör víz kb. $10\\text{ l}$.`,
  },

  // ── 6. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Teljes mértékegység-létrák (t és hl is)',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A hosszúság, tömeg és űrtartalom teljes táblázata',
    body: `6. osztályban az alapegységek kiegészülnek a nagy és kis egységekkel:
- **Hosszúság:** $1\\text{ km} = 1000\\text{ m}$, $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm} = 1000\\text{ mm}$.
- **Tömeg:** $1\\text{ t (tonna)} = 1000\\text{ kg}$, $1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$, $1\\text{ dkg} = 10\\text{ g}$.
- **Űrtartalom:** $1\\text{ hl (hektoliter)} = 100\\text{ l}$, $1\\text{ l} = 10\\text{ dl} = 100\\text{ cl} = 1000\\text{ ml}$.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <UnitLadderFigure kind="mass" gradeLevel="6-8" />,
    caption: 'A tömeg teljes váltószám-létrája a tonnától a grammig: 1 t = 1000 kg, 1 kg = 100 dkg, 1 dkg = 10 g.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <UnitLadderFigure kind="capacity" gradeLevel="6-8" />,
    caption: 'Az űrtartalom teljes váltószám-létrája a hektolitertől a milliliterig.',
  },
  {
    type: 'section',
    levels: HATODIK,
    title: 'Vegyes mértékegységek és hiányzó mérőszámok',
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
    type: 'mistake',
    levels: HATODIK,
    title: 'Elmarad a belső nulla vegyes alaknál',
    wrong: `„$4\\text{ kg } 5\\text{ dkg} = 45\\text{ dkg}$.”`,
    why: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, a $4\\text{ kg}$ pontosan $400\\text{ dkg}$-ot ér. Ehhez jön még $5\\text{ dkg}$.`,
    right: `$4\\text{ kg } 5\\text{ dkg} = 400\\text{ dkg} + 5\\text{ dkg} = \\mathbf{405\\text{ dkg}}$.`,
  },
  {
    type: 'section',
    levels: HATODIK,
    title: 'Mértékegységek törtrészei és összehasonlítás',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Gyakori törtrészek átszámítása',
    body: `Ha egy mértékegység **törtrészét** kérdezik, váltsd át a $1$ egységet kisebb mértékegységbe, majd számold ki a törtet!
- $\\frac{1}{2}\\text{ m} = 100 : 2 = 50\\text{ cm}$, $\\quad \\frac{3}{4}\\text{ m} = (100 : 4) \\cdot 3 = 75\\text{ cm}$
- $\\frac{1}{4}\\text{ kg} = 100 : 4 = 25\\text{ dkg} = 250\\text{ g}$, $\\quad \\frac{2}{5}\\text{ t} = (1000 : 5) \\cdot 2 = 400\\text{ kg}$
- $\\frac{3}{5}\\text{ l} = (1000 : 5) \\cdot 3 = 600\\text{ ml} = 6\\text{ dl}$`,
  },
  {
    type: 'figure',
    levels: HATODIK,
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

  // ── 8. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Átváltás tizedes törtekkel és helyiérték-tolással',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <UnitLadderFigure kind="length" gradeLevel="6-8" />,
    caption: 'Minden ugrás jobbra szorzást jelent (tizedesvessző jobbra tolódik), minden ugrás balra osztást (balra tolódik).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tizedesvessző-eltolás szabálya',
    body: `A váltószám nulláinak száma pontosan megadja, hány helyiértékkel mozdul el a tizedesvessző:
- **Kisebb mértékegységbe (szorzás):** a tizedesvessző **jobbra** lép:
  $$2{,}45\\text{ km} = 2{,}45 \\cdot 1000\\text{ m} = \\mathbf{2450\\text{ m}}, \\qquad 0{,}08\\text{ t} = 0{,}08 \\cdot 1000\\text{ kg} = \\mathbf{80\\text{ kg}}.$$
- **Nagyobb mértékegységbe (osztás):** a tizedesvessző **balra** lép:
  $$35\\text{ cm} = 35 : 100\\text{ m} = \\mathbf{0{,}35\\text{ m}}, \\qquad 45\\text{ g} = 45 : 1000\\text{ kg} = \\mathbf{0{,}045\\text{ kg}}.$$`,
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
    type: 'section',
    levels: NYOLCADIK,
    title: 'Vegyes mértékegységek és a nullás csapda',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A 2 m 5 cm-t 2,5 m-nek írja',
    wrong: `„$2\\text{ m } 5\\text{ cm} = 2{,}5\\text{ m}$, illetve $3\\text{ kg } 4\\text{ dkg} = 3{,}4\\text{ kg}$.”`,
    why: `A $0{,}5\\text{ m}$ az fél méter, azaz $50\\text{ cm}$ ($5\\text{ dm}$)! Az $5\\text{ cm}$ viszont a méter **század** része ($0{,}05\\text{ m}$).`,
    right: `$2\\text{ m } 5\\text{ cm} = 2{,}05\\text{ m}$, és $3\\text{ kg } 4\\text{ dkg} = 3{,}04\\text{ kg}$.`,
  },
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tedd igazzá az egyenlőségeket és többlépcsős feladatok',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <UnitLadderFigure kind="capacity" gradeLevel="6-8" />,
    caption: 'Űrtartalomnál a hl → l lépés 100-as, a l → dl → cl → ml lépések 10-es váltószámúak.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Biztos módszer a „Tedd igazzá az egyenlőséget!” feladatokhoz',
    body: `Ha például ez áll a feladatlapon: $1{,}8\\text{ m} + \\square\\text{ cm} = 2{,}35\\text{ m}$ vagy $4{,}2\\text{ l} - 750\\text{ ml} = \\square\\text{ dl}$:
1. Először **mindent válts át a feladatban szereplő legkisebb mértékegységbe** (az elsőnél $\\text{cm}$-be, a másodiknál $\\text{ml}$-be).
2. Végezd el a műveletet egész számokkal — így nem rontod el a tizedesvesszőt!
3. A végén váltsd át a kért egységre: $4200\\text{ ml} - 750\\text{ ml} = 3450\\text{ ml} = \\mathbf{34{,}5\\text{ dl}}$.`,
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
