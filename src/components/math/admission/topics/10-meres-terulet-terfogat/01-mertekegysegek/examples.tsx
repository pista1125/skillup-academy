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

/**
 * 10.1 Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás – KIDOLGOZOTT FELADATOK.
 */
export const mertekegysegekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin az átváltások mellett nagyon gyakori, hogy a hétköznapi tárgyakhoz kell kiválasztani a **helyes mértékegységet**, vagy egy szöveges feladatban közös mértékegységre kell hozni a hosszúságot, tömeget, illetve űrtartalmat (pl. $\\text{kg}$ és $\\text{dkg}$, vagy $\\text{l}$ és $\\text{dl}$).`,
    typicalTasks: [
      'Egész számok átváltása mm–cm–dm–m–km, g–dkg–kg és ml–dl–l között.',
      'Hiányzó mértékegység beírása valós tárgyakhoz (ceruza, iskola, bögre, autó).',
      'Egyszerű vegyes mértékegységek (pl. 3 m 40 cm) átszámítása és szöveges feladatok.',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételi egyik klasszikus első vagy harmadik feladata a **mértékegység-átváltás** és a **hiányzó mérőszámok pótlása**. Itt már szerepel a tonna ($\\text{t}$), a hektoliter ($\\text{hl}$), a vegyes alakok ($4\\text{ m } 7\\text{ cm}$), a mértékegységek törtrészei ($\\frac{3}{4}\\text{ m}$), valamint az összehasonlító ($<, =, >$) feladatok.`,
    typicalTasks: [
      '„Pótold a hiányzó mérőszámokat!” táblázatos és egyenlőséges feladatok.',
      'Összehasonlítás (<, =, >) különböző mértékegységek között.',
      'Törtrészek átszámítása (3/4 m, 2/5 kg, 1/2 hl) és többlépéses szöveges feladatok.',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbelin a 2. vagy 3. feladat rendszeresen **tizedes törtes és vegyes mértékegységes egyenlőségeket** kérdez („Tedd igazzá az egyenlőségeket!”). Minden apró figyelmetlenség ($\\text{kg} \\leftrightarrow \\text{dkg}$ százas váltószáma, hiányzó nulla $2{,}05\\text{ m}$-ben) pontvesztéssel jár — ezért érdemes közös, kisebb egységre váltva számolni.`,
    typicalTasks: [
      'Tedd igazzá az egyenlőségeket (vegyes + tizedes mértékegységekkel).',
      'Kivonásos és összeadásos mértékegység-láncok (pl. 1,4 hl − 250 dl = ... l).',
      'Szöveges adagolási, csomagolási és hosszúságmérési feladatok.',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapvető átváltások és megfelelő mértékegység',
    difficulty: 1,
    basedOn: 'A hosszúság mértékegységei és mérése',
    levels: NEGYEDIK,
    problem: `a) Váltsd át a következő hosszúságokat: $6\\text{ m} = \\square\\text{ cm}$, $4000\\text{ m} = \\square\\text{ km}$, $8\\text{ cm} = \\square\\text{ mm}$.
b) Melyik mértékegység illik a mondatba ($\\text{mm}, \\text{cm}, \\text{m}, \\text{km}$)?
- Egy radír hossza körülbelül $4\\text{ ...}$
- Két szomszédos falu távolsága körülbelül $6\\text{ ...}$`,
    figure: (
      <UnitLadderFigure
        kind="length"
        gradeLevel="4"
        title="Hosszúság-átváltás a létra segítségével"
        footer="Jobbra szorzunk, balra osztunk!"
        maxWidth={460}
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $1\\text{ m} = 100\\text{ cm}$, ezért $6\\text{ m} = 6 \\cdot 100 = \\mathbf{600\\text{ cm}}$.
Mivel $1\\text{ km} = 1000\\text{ m}$, ezért $4000\\text{ m} = 4000 : 1000 = \\mathbf{4\\text{ km}}$.
Mivel $1\\text{ cm} = 10\\text{ mm}$, ezért $8\\text{ cm} = 8 \\cdot 10 = \\mathbf{80\\text{ mm}}$.`,
      },
      {
        text: `**b)** Egy radír néhány centiméteres ($4\\text{ cm}$), két falu közötti távolságot pedig kilométerben mérünk ($6\\text{ km}$).`,
      },
    ],
    answer: `a) $600\\text{ cm}$; $4\\text{ km}$; $80\\text{ mm}$; b) $\\text{cm}$; $\\text{km}$.`,
  },
  {
    type: 'example',
    title: 'Tonna, hektoliter és vegyes alakok átváltása',
    difficulty: 1,
    basedOn: 'Teljes mértékegység-létrák (t és hl is)',
    levels: HATODIK,
    problem: `Pótold a hiányzó mérőszámokat!
a) $3\\text{ t } 40\\text{ kg} = \\square\\text{ kg}$
b) $5\\text{ hl } 6\\text{ l} = \\square\\text{ l}$
c) $720\\text{ dkg} = \\square\\text{ kg } \\square\\text{ dkg}$`,
    figure: (
      <MixedUnitSplitFigure
        leftLabel="5 hl 6 l"
        partALabel="5 hl = 500 l"
        partBLabel="6 l"
        totalLabel="?"
        note="1 hl = 100 l. Ne felejtsd ki a belső nullát!"
        title="Vegyes űrtartalom átszámítása literbe"
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `**a)** $1\\text{ t} = 1000\\text{ kg}$, így $3\\text{ t} = 3000\\text{ kg}$. Ehhez jön $40\\text{ kg}$: $3000 + 40 = \\mathbf{3040\\text{ kg}}$.`,
      },
      {
        text: `**b)** $1\\text{ hl} = 100\\text{ l}$, így $5\\text{ hl} = 500\\text{ l}$. Ehhez jön $6\\text{ l}$: $500 + 6 = \\mathbf{506\\text{ l}}$.`,
      },
      {
        text: `**c)** Mivel $1\\text{ kg} = 100\\text{ dkg}$, a $720$-ban a százasok száma adja a kilogrammot ($7\\text{ kg}$), a maradék pedig a dekagrammot ($20\\text{ dkg}$): $\\mathbf{7\\text{ kg } 20\\text{ dkg}}$.`,
      },
    ],
    answer: `a) $3040\\text{ kg}$; b) $506\\text{ l}$; c) $7\\text{ kg } 20\\text{ dkg}$.`,
  },
  {
    type: 'example',
    title: 'Tizedes törtes átváltások mindhárom mennyiségfajtánál',
    difficulty: 1,
    basedOn: 'Átváltás tizedes törtekkel és helyiérték-tolással',
    levels: NYOLCADIK,
    problem: `Váltsd át a következő mennyiségeket!
a) $3{,}45\\text{ km} = \\square\\text{ m}$
b) $0{,}07\\text{ kg} = \\square\\text{ g}$
c) $480\\text{ ml} = \\square\\text{ dl}$
d) $65\\text{ kg} = \\square\\text{ t}$`,
    steps: [
      {
        text: `**a)** $1\\text{ km} = 1000\\text{ m}$ ($3$ helyiérték jobbra): $3{,}45 \\cdot 1000 = \\mathbf{3450\\text{ m}}$.`,
      },
      {
        text: `**b)** $1\\text{ kg} = 1000\\text{ g}$ ($3$ helyiérték jobbra): $0{,}07 \\cdot 1000 = \\mathbf{70\\text{ g}}$.`,
      },
      {
        text: `**c)** $1\\text{ dl} = 100\\text{ ml}$ ($2$ helyiérték balra): $480 : 100 = \\mathbf{4{,}8\\text{ dl}}$.`,
      },
      {
        text: `**d)** $1\\text{ t} = 1000\\text{ kg}$ ($3$ helyiérték balra): $65 : 1000 = \\mathbf{0{,}065\\text{ t}}$.`,
      },
    ],
    answer: `a) $3450\\text{ m}$; b) $70\\text{ g}$; c) $4{,}8\\text{ dl}$; d) $0{,}065\\text{ t}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Műveletek vegyes tömeg- és űrtartalom-egységekkel',
    difficulty: 2,
    basedOn: 'A tömeg és az űrtartalom mértékegységei',
    levels: NEGYEDIK,
    problem: `Bence két kancsóban limonádét készített. Az egyik kancsóban $1\\text{ l } 4\\text{ dl}$ limonádé van, a másikban $800\\text{ ml}$.
a) Hány deciliter limonádé van a két kancsóban összesen?
b) Hány darab $2\\text{ dl}$-es poharat tudnak vele teljesen megtölteni?`,
    figure: (
      <RulerAndMeasuringCupFigure
        mode="cup"
        liquidMl={400}
        liquidLabel="400 ml = 4 dl"
        title="Űrtartalom átszámítása: 1 dl = 100 ml"
        footer="Ha mindent dl-re váltasz, könnyen összeadhatod a kancsókat!"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** Váltsunk át mindent deciliterre!
- Az első kancsó: $1\\text{ l} = 10\\text{ dl}$, tehát $1\\text{ l } 4\\text{ dl} = 10 + 4 = 14\\text{ dl}$.
- A második kancsó: $1\\text{ dl} = 100\\text{ ml}$, tehát $800\\text{ ml} = 800 : 100 = 8\\text{ dl}$.
Összesen: $14 + 8 = \\mathbf{22\\text{ dl}}$.`,
      },
      {
        text: `**b)** Egy pohárba $2\\text{ dl}$ fér, így a megtölthető poharak száma:
$$22 : 2 = \\mathbf{11\\text{ pohár}}.$$`,
      },
    ],
    answer: `a) $22\\text{ dl}$; b) $11$ pohár.`,
  },
  {
    type: 'example',
    title: 'Összehasonlítás és törtrészek a mérlegen',
    difficulty: 2,
    basedOn: 'Mértékegységek törtrészei és összehasonlítás',
    levels: HATODIK,
    problem: `Tedd ki a megfelelő jelet ($<$, $=$, $>$) a következő párok közé, és indokold a választ!
a) $\\frac{3}{4}\\text{ kg} \\;\\square\\; 75\\text{ dkg}$
b) $2\\text{ m } 8\\text{ cm} \\;\\square\\; 280\\text{ cm}$
c) $\\frac{2}{5}\\text{ l} \\;\\square\\; 350\\text{ ml}$`,
    figure: (
      <BalanceScaleMassFigure
        leftLabel="3/4 kg"
        rightLabel="75 dkg"
        tilt="equal"
        title="Melyik oldal a nehezebb?"
        footer="1 kg = 100 dkg, számold ki a 100 dkg háromnegyedét!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** $1\\text{ kg} = 100\\text{ dkg}$, ezért $\\frac{3}{4}\\text{ kg} = (100 : 4) \\cdot 3 = 25 \\cdot 3 = 75\\text{ dkg}$. Tehát: $\\mathbf{=}$.`,
      },
      {
        text: `**b)** $2\\text{ m } 8\\text{ cm} = 200\\text{ cm} + 8\\text{ cm} = 208\\text{ cm}$. Mivel $208 < 280$, a jel: $\\mathbf{<}$.`,
      },
      {
        text: `**c)** $1\\text{ l} = 1000\\text{ ml}$, ezért $\\frac{2}{5}\\text{ l} = (1000 : 5) \\cdot 2 = 200 \\cdot 2 = 400\\text{ ml}$. Mivel $400 > 350$, a jel: $\\mathbf{>}$.`,
      },
    ],
    answer: `a) $=$; b) $<$; c) $>$.`,
  },
  {
    type: 'example',
    title: 'Nullás csapda vegyes és tizedes mértékegységeknél',
    difficulty: 2,
    basedOn: 'Vegyes mértékegységek és a nullás csapda',
    levels: NYOLCADIK,
    problem: `Írd fel a következő mennyiségeket a zárójelben megadott mértékegységben!
a) $4\\text{ m } 6\\text{ cm} = \\square\\text{ m}$
b) $5\\text{ kg } 3\\text{ dkg} = \\square\\text{ kg}$
c) $1{,}05\\text{ hl} = \\square\\text{ dl}$`,
    steps: [
      {
        text: `**a)** $1\\text{ m} = 100\\text{ cm}$, ezért $6\\text{ cm} = \\frac{6}{100}\\text{ m} = 0{,}06\\text{ m}$. Így $4\\text{ m } 6\\text{ cm} = \\mathbf{4{,}06\\text{ m}}$.`,
      },
      {
        text: `**b)** $1\\text{ kg} = 100\\text{ dkg}$, ezért $3\\text{ dkg} = \\frac{3}{100}\\text{ kg} = 0{,}03\\text{ kg}$. Így $5\\text{ kg } 3\\text{ dkg} = \\mathbf{5{,}03\\text{ kg}}$.`,
      },
      {
        text: `**c)** Haladjunk lépésről lépésre: $1\\text{ hl} = 100\\text{ l}$, $1\\text{ l} = 10\\text{ dl}$, tehát $1\\text{ hl} = 1000\\text{ dl}$. Így $1{,}05 \\cdot 1000 = \\mathbf{1050\\text{ dl}}$.`,
      },
    ],
    answer: `a) $4{,}06\\text{ m}$; b) $5{,}03\\text{ kg}$; c) $1050\\text{ dl}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Szöveges feladat közös egységre hozással és maradékkal',
    difficulty: 3,
    basedOn: 'Mértékegység-becslés és vegyes alakok',
    levels: NEGYEDIK,
    problem: `Egy $3\\text{ m } 20\\text{ cm}$ hosszú színes szalagból le szeretnénk vágni minél több egyforma, $45\\text{ cm}$-es darabot ajándékcsomagoláshoz.
a) Hány darab $45\\text{ cm}$-es szalagot tudunk levágni?
b) Hány milliméter szalag marad a végén?`,
    steps: [
      {
        text: `**a)** Váltsuk át a teljes hosszt centiméterre:
$$3\\text{ m } 20\\text{ cm} = 300 + 20 = 320\\text{ cm}.$$
Osszuk el a $320$-at $45$-tel! Ellenőrizzük szorzással: $7 \\cdot 45 = 315\\text{ cm}$ (a $8 \\cdot 45 = 360\\text{ cm}$ már sok). Tehát **7 darab** $45\\text{ cm}$-es szalag vágható le.`,
      },
      {
        text: `**b)** A maradék szalag centiméterben: $320 - 315 = 5\\text{ cm}$.
Váltsuk át milliméterre ($1\\text{ cm} = 10\\text{ mm}$):
$$5\\text{ cm} = 5 \\cdot 10 = \\mathbf{50\\text{ mm}}.$$`,
      },
    ],
    answer: `a) $7$ darab; b) $50\\text{ mm}$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó tagok pótlása kétféle mértékegységgel',
    difficulty: 3,
    basedOn: 'Vegyes mértékegységek és hiányzó mérőszámok',
    levels: HATODIK,
    problem: `Pótold a hiányzó számokat!
a) $2\\text{ km} - 650\\text{ m} = \\square\\text{ dm}$
b) $\\frac{3}{4}\\text{ kg} + \\square\\text{ g} = 1\\text{ kg } 20\\text{ dkg}$
c) $4\\text{ hl} : 8 = \\square\\text{ dl}$`,
    steps: [
      {
        text: `**a)** Előbb számoljunk méterben: $2\\text{ km} = 2000\\text{ m}$, így $2000 - 650 = 1350\\text{ m}$.
Mivel $1\\text{ m} = 10\\text{ dm}$, ezért $1350\\text{ m} = \\mathbf{13\\,500\\text{ dm}}$.`,
      },
      {
        text: `**b)** Váltsunk mindent grammba!
$\\frac{3}{4}\\text{ kg} = 750\\text{ g}$, a jobb oldal pedig $1\\text{ kg } 20\\text{ dkg} = 1000 + 200 = 1200\\text{ g}$.
A hiányzó rész: $1200 - 750 = \\mathbf{450\\text{ g}}$.`,
      },
      {
        text: `**c)** $4\\text{ hl} = 400\\text{ l}$. Ennek az nyolcada: $400 : 8 = 50\\text{ l}$.
Váltsuk deciliterbe ($1\\text{ l} = 10\\text{ dl}$): $50 \\cdot 10 = \\mathbf{500\\text{ dl}}$.`,
      },
    ],
    answer: `a) $13\\,500\\text{ dm}$; b) $450\\text{ g}$; c) $500\\text{ dl}$.`,
  },
  {
    type: 'example',
    title: 'Többlépcsős átváltásos műveletek és összehasonlítás',
    difficulty: 3,
    basedOn: 'Tedd igazzá az egyenlőségeket és többlépcsős feladatok',
    levels: NYOLCADIK,
    problem: `Egy pékségben reggel $0{,}12\\text{ t}$ liszt volt raktáron. Délelőtt felhasználtak $48\\text{ kg } 50\\text{ dkg}$-ot, majd szállítottak még $35\\,500\\text{ g}$-ot.
a) Hány kilogramm liszt maradt délutánra?
b) Ha $25\\text{ dkg}$-os kis csomagokba szeretnék mérni a maradék felét, hány csomagot tölthetnek meg?`,
    steps: [
      {
        text: `**a)** Váltsunk minden tömeget kilogrammra:
- Kezdeti liszt: $0{,}12\\text{ t} = 0{,}12 \\cdot 1000 = 120\\text{ kg}$.
- Felhasznált: $48\\text{ kg } 50\\text{ dkg} = 48{,}5\\text{ kg}$.
- Új szállítmány: $35\\,500\\text{ g} = 35{,}5\\text{ kg}$.
Délutáni készlet: $120 - 48{,}5 + 35{,}5 = 71{,}5 + 35{,}5 = \\mathbf{107\\text{ kg}}$.`,
      },
      {
        text: `**b)** A maradék fele: $107 : 2 = 53{,}5\\text{ kg}$.
Mivel $1\\text{ kg}$-ba pontosan $4$ darab $25\\text{ dkg}$-os csomag fér ($100\\text{ dkg} : 25\\text{ dkg} = 4$), a csomagok száma:
$$53{,}5 \\cdot 4 = \\mathbf{214\\text{ csomag}}.$$`,
      },
    ],
    answer: `a) $107\\text{ kg}$; b) $214$ csomag.`,
  },

  // ── Tipikus hiba ──────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Kisebb vagy nagyobb egység felé tévesztett irány',
    levels: NEGYEDIK,
    wrong: `„$300\\text{ cm} = 30\\,000\\text{ m}$, mert $100$ a váltószám.”`,
    why: `A méter **nagyobb**, mint a centiméter! Nagyobb mértékegységből **kevesebb** kell ugyanahhoz a hosszhoz, ezért **osztani** kell $100$-zal, nem szorozni.`,
    right: `$300\\text{ cm} = 300 : 100 = \\mathbf{3\\text{ m}}$. Mindig kérdezd meg: „a cél-egység nagyobb vagy kisebb?”`,
  },
  {
    type: 'tip',
    title: 'Ellenőrző kérdés minden átváltás után (6. és 8. osztály)',
    levels: HATODIK,
    body: `Miután átváltottál egy mennyiséget, tedd fel magadnak ezt az egy kérdést: **„Nagyobb vagy kisebb lett a mérőszám, mint ami józan ésszel várható?”** Például egy focipálya hossza $100\\text{ m}$ — kilométerben ennek egy **$1$-nél kisebb** számnak ($0{,}1\\text{ km}$) kell lennie, nem pedig $100\\,000\\text{ km}$-nek!`,
  },
  {
    type: 'mistake',
    title: 'A 0,4 dl-t és a 0,4 l-t keveri a milliliteres átszámításnál',
    levels: NYOLCADIK,
    wrong: `„$0{,}4\\text{ dl} = 400\\text{ ml}$, mert a folyadékoknál mindig $1000$-rel szorzunk.”`,
    why: `Csak a **liter** és a **milliliter** között $1000$ a váltószám! A **deciliter** ($\\text{dl}$) és a **milliliter** ($\\text{ml}$) között csak $100$ a váltószám ($1\\text{ dl} = 10\\text{ cl} = 100\\text{ ml}$).`,
    right: `$0{,}4\\text{ dl} = 0{,}4 \\cdot 100 = \\mathbf{40\\text{ ml}}$.`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Mértékegységek pótlása és szöveges számolás (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) Pótold a hiányzó mérőszámokat!
- $3\\text{ m } 5\\text{ cm} = \\square\\text{ cm}$
- $4\\text{ kg } 20\\text{ dkg} = \\square\\text{ dkg}$
- $250\\text{ dl} = \\square\\text{ l}$
b) Anna táskája üresen $85\\text{ dkg}$. Beleteszi az $1\\text{ kg } 25\\text{ dkg}$-os könyvcsomagot és egy $400\\text{ g}$-os kulacsot. Hány dekagramm lesz a megpakolt táska tömege?`,
    steps: [
      {
        text: `**a)** Átváltások:
- $3\\text{ m } 5\\text{ cm} = 300 + 5 = \\mathbf{305\\text{ cm}}$
- $4\\text{ kg } 20\\text{ dkg} = 400 + 20 = \\mathbf{420\\text{ dkg}}$
- $250\\text{ dl} = 250 : 10 = \\mathbf{25\\text{ l}}$`,
      },
      {
        text: `**b)** Váltsuk át az összes tömeget dekagrammra:
- Üres táska: $85\\text{ dkg}$
- Könyvcsomag: $1\\text{ kg } 25\\text{ dkg} = 100 + 25 = 125\\text{ dkg}$
- Kulacs: $400\\text{ g} = 400 : 10 = 40\\text{ dkg}$
Összesen: $85 + 125 + 40 = \\mathbf{250\\text{ dkg}}$ (vagy $2\\text{ kg } 50\\text{ dkg}$).`,
      },
    ],
    answer: `a) $305\\text{ cm}$, $420\\text{ dkg}$, $25\\text{ l}$; b) $250\\text{ dkg}$.`,
    scoring: [
      `a) 3 pont: 1-1 pont minden helyesen kitöltött egyenlőségért.`,
      `b) 2 pont: 1 pont az összes adat dkg-ra való átváltásáért, 1 pont a 250 dkg végeredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hiányzó mérőszámok és összehasonlítás (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `a) Pótold a hiányzó mérőszámokat!
- $4\\text{ km } 60\\text{ m} = \\square\\text{ m}$
- $\\frac{3}{5}\\text{ hl} = \\square\\text{ l}$
- $2\\text{ t } 50\\text{ kg} - 450\\text{ kg} = \\square\\text{ kg}$
b) Három csomag tömege: $A = 1\\text{ kg } 8\\text{ dkg}$, $B = 1800\\text{ g}$, $C = \\frac{3}{2}\\text{ kg}$. Állítsd növekvő sorrendbe a csomagokat!`,
    steps: [
      {
        text: `**a)** Átváltások:
- $4\\text{ km } 60\\text{ m} = 4000 + 60 = \\mathbf{4060\\text{ m}}$
- $\\frac{3}{5}\\text{ hl} = (100 : 5) \\cdot 3 = \\mathbf{60\\text{ l}}$
- $2\\text{ t } 50\\text{ kg} - 450\\text{ kg} = 2050 - 450 = \\mathbf{1600\\text{ kg}}$`,
      },
      {
        text: `**b)** Váltsuk át mindhárom csomag tömegét grammra:
- $A = 1\\text{ kg } 8\\text{ dkg} = 1000 + 80 = 1080\\text{ g}$
- $B = 1800\\text{ g}$
- $C = \\frac{3}{2}\\text{ kg} = 1500\\text{ g}$
Növekvő sorrend: $\\mathbf{A < C < B}$ ($1080\\text{ g} < 1500\\text{ g} < 1800\\text{ g}$).`,
      },
    ],
    answer: `a) $4060\\text{ m}$, $60\\text{ l}$, $1600\\text{ kg}$; b) $A < C < B$.`,
    scoring: [
      `a) 3 pont: 1-1 pont minden helyes átváltásért.`,
      `b) 3 pont: 2 pont mindhárom tömeg közös egységre hozásáért, 1 pont a helyes A < C < B sorrendért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Tedd igazzá az egyenlőségeket! (8. osztályos felvételi 2. feladat)',
    points: 4,
    levels: NYOLCADIK,
    problem: `Írd a négyzetek helyére a megfelelő számot úgy, hogy az egyenlőségek igazak legyenek!
a) $3{,}04\\text{ km} - 850\\text{ m} = \\square\\text{ m}$
b) $4\\text{ kg } 5\\text{ dkg} + \\square\\text{ g} = 4{,}8\\text{ kg}$
c) $2{,}5\\text{ hl} - 650\\text{ dl} = \\square\\text{ l}$
d) $1\\text{ m } 4\\text{ dm } 5\\text{ mm} = \\square\\text{ cm}$`,
    steps: [
      {
        text: `**a)** $3{,}04\\text{ km} = 3040\\text{ m}$, így $3040 - 850 = \\mathbf{2190\\text{ m}}$.`,
      },
      {
        text: `**b)** $4\\text{ kg } 5\\text{ dkg} = 4050\\text{ g}$, a jobb oldal $4{,}8\\text{ kg} = 4800\\text{ g}$. Így a hiányzó tömeg: $4800 - 4050 = \\mathbf{750\\text{ g}}$.`,
      },
      {
        text: `**c)** Váltsunk literre: $2{,}5\\text{ hl} = 250\\text{ l}$, és $650\\text{ dl} = 65\\text{ l}$. Így $250 - 65 = \\mathbf{185\\text{ l}}$.`,
      },
      {
        text: `**d)** Váltsunk centiméterre: $1\\text{ m} = 100\\text{ cm}$, $4\\text{ dm} = 40\\text{ cm}$, $5\\text{ mm} = 0{,}5\\text{ cm}$. Összesen: $100 + 40 + 0{,}5 = \\mathbf{140{,}5\\text{ cm}}$.`,
      },
    ],
    answer: `a) $2190$; b) $750$; c) $185$; d) $140{,}5$.`,
    scoring: [
      `a) 1 pont: a 2190 megadásáért.`,
      `b) 1 pont: a 750 megadásáért.`,
      `c) 1 pont: a 185 megadásáért.`,
      `d) 1 pont: a 140,5 megadásáért.`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Szeretnéd átismételni a hosszúság-, tömeg- és űrtartalom-létrákat? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a teljes váltószám-létrákat és a törtrészek átszámítását? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a tizedesvessző-eltolást és a nullás csapdák elkerülését? Kattints vissza a Tananyag fülre!`,
  },
];
