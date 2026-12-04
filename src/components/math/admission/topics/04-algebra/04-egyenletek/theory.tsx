import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceScaleEquation,
  EquationStepsFlow,
  FractionLcmCancelDiagram,
  SpecialCasesComparison,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egyenlet és gyök:** az egyenlet két kifejezés egyenlősége; a megoldás (gyök) az a szám, amelyet az ismeretlen helyére írva a bal oldal (**B.o.**) és a jobb oldal (**J.o.**) egyenlő lesz.`,
  `**Lebontogatás:** az utoljára elvégzett művelettől visszafelé haladva „csomagoljuk ki” az ismeretlent. Kivonandó ($a - x = b$) és osztó ($a : x = b$) esetén vigyázz: itt $x = a - b$, illetve $x = a : b$!`,
  `**Mérlegelv:** az egyenlet mindkét oldalával **ugyanazt** a műveletet végezzük el (hozzáadjuk/kivonjuk ugyanazt, vagy megszorozzuk/elosztjuk ugyanazzal a nem nulla számmal).`,
  `**Kétoldali egyenlet:** előbb az egyik oldalról tüntessük el az ismeretlent (pl. $/ - 2x$), majd a számokat vigyük a másik oldalra, végül osszunk az $x$ együtthatójával!`,
  `**Ellenőrzés:** a kapott számot mindig helyettesítsük vissza az **eredeti egyenlet** mindkét oldalába külön-külön ($\\text{B.o.} = \\text{J.o.}$)!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Zárójeles egyenlet:** először bontsd fel a zárójeleket (mínusz előjel előtt minden belső tag előjele megfordul!), vond össze az egynemű tagokat mindkét oldalon, és csak ezután alkalmazd a mérlegelvet.`,
  `**Törtes egyenlet:** szorozd meg **az egyenlet minden tagját** (az egész számokat is!) a nevezők legkisebb közös többszörösével (**LKKT**). Ha törtvonal előtt **mínusz** áll, tegyél zárójelet a számláló köré!`,
  `**Különleges esetek:** ha az egyenlet $0 \\cdot x = 0$ (azaz $0 = 0$) alakra jut, **minden valós szám** megoldás (azonosság); ha $0 \\cdot x = c$ ($c \\neq 0$, pl. $0 = 5$), akkor **nincs megoldás** ($\\emptyset$, ellentmondás).`,
];

/**
 * 4.4 Elsőfokú egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenletekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **egyenletek** segítségével olyan rejtett számokat találunk meg gyorsan és biztosan, amelyeket próbálgatással nehéz lenne kitalálni. Megismerkedsz két biztos módszerrel: a **lebontogatással** és a **mérlegelvvel**, és megtanulod, hogyan ellenőrizd egyetlen percen belül, hogy biztosan jól számoltál-e.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az **elsőfokú egyenletek** egyszerre tesztelik a biztos algebrai technikát (zárójelfelbontás, nevezők eltüntetése LKKT-val, negatív előjel a törtvonal előtt) és a fogalmi megértést (mikor van egy megoldás, mikor **végtelen sok**, és mikor **nincs megoldás**). Emellett ez adja az alapot a 4.7-es és 4.8-as szöveges feladatok hibamentes megoldásához is.`,
  },

  // ── 1. Az egyenlet és a megoldás (gyök) jelentése ─────────────
  { type: 'section', title: 'Az egyenlet és a megoldás (gyök) jelentése' },
  {
    type: 'definition',
    term: 'Egyenlet, bal oldal, jobb oldal, megoldás (gyök)',
    body: `Az **egyenlet** két kifejezés egyenlőségét kimondó nyitott mondat, amelyben legalább egy ismeretlen (legtöbbször $x$) szerepel.
- Az egyenlőségjel előtti kifejezés az egyenlet **bal oldala** (röviden **B.o.**).
- Az egyenlőségjel utáni kifejezés az egyenlet **jobb oldala** (röviden **J.o.**).
- Az egyenlet **megoldása** (más néven **gyöke**) az a szám, amelyet az ismeretlen helyére behelyettesítve a bal oldal és a jobb oldal értéke **egyenlő** lesz (igaz állítást kapunk).

*Példa:* a $3x + 2 = 14$ egyenlet megoldása $x = 4$, mert behelyettesítve:
- $\\text{B.o.} = 3 \\cdot 4 + 2 = 12 + 2 = 14$
- $\\text{J.o.} = 14$
- Mivel $\\text{B.o.} = \\text{J.o.}$, a $4$ valóban megoldás!`,
  },
  {
    type: 'rule',
    title: 'Mit jelent, hogy egyenletet „megoldunk”?',
    body: `Egyenletet megoldani azt jelenti, hogy **megkeressük az összes** olyan számot az alaphalmazból, amely igazzá teszi az egyenlőséget. Egy elsőfokú egyenletben az ismeretlen csak az első hatványon szerepel (nincs benne $x^2$, $x^3$, vagy nevezőben $x$).`,
  },

  // ── 2. Egyszerű egyenletek megoldása lebontogatással ──────────
  { type: 'section', title: 'Egyszerű egyenletek megoldása lebontogatással' },
  {
    type: 'text',
    body: `Ha az ismeretlen csak **egyszer** szerepel az egyenletben (például $3x - 5 = 16$ vagy $2 \\cdot (x + 4) = 18$), akkor gondolhatunk rá úgy, mint egy becsomagolt ajándékra: a műveletek sorrendjében nézve az **utolsó** művelet van legkívül, ezért **fordított sorrendben** csomagoljuk ki az ellentétes műveletekkel.`,
  },
  {
    type: 'rule',
    title: 'Lebontogatás lépései (visszafelé fejtés)',
    body: `Nézzük meg, mi történik az $x$-szel a $3x - 5 = 16$ egyenletben:
1. Először megszorozzuk $3$-mal ($3x$), aztán kivonunk belőle $5$-öt ($3x - 5$).
2. Az **utolsó** művelet a $-5$ volt, ezért először ezt bontjuk le az ellentettjével ($+5$): $3x = 16 + 5 = 21$.
3. Ezután a $\\cdot 3$-at bontjuk le osztással ($: 3$): $x = 21 : 3 = 7$.

*Ellenőrzés:* $3 \\cdot 7 - 5 = 21 - 5 = 16$. ✓`,
  },
  {
    type: 'mistake',
    title: 'Kivonandó és osztó keresésekor elrontott fordítás',
    wrong: `„$24 - x = 9$, tehát $x = 24 + 9 = 33$.” Vagy: „$36 : x = 4$, tehát $x = 36 \\cdot 4 = 144$.”`,
    why: `A kivonás és az osztás **nem felcserélhető**! Ha a kivonandót vagy az osztót keressük ($a - x = b$ vagy $a : x = b$), a művelet továbbra is kivonás, illetve osztás marad — kipróbálva $24 - 33 = -9 \\neq 9$!`,
    right: `$24 - x = 9 \\implies x = 24 - 9 = 15$; és $36 : x = 4 \\implies x = 36 : 4 = 9$.`,
  },

  // ── 3. A mérlegelv és a kétoldali egyenletek ─────────────────
  { type: 'section', title: 'A mérlegelv és a kétoldali egyenletek' },
  {
    type: 'text',
    body: `Amikor az ismeretlen **az egyenlet mindkét oldalán** szerepel (például $2x + 3 = x + 7$), a sima lebontogatás már nem elég. Ekkor használjuk az algebra legfontosabb eszközét, a **mérlegelvet**. Képzelj el egy kétkarú mérleget, amely egyensúlyban van: ha mindkét serpenyőből ugyanannyit veszel le, vagy mindkettőre ugyanannyit teszel rá, az egyensúly megmarad!`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceScaleEquation
        leftUnknownCount={2}
        leftConstant={3}
        rightUnknownCount={1}
        rightConstant={7}
        operationHint="Mindkét oldalról: − x, majd − 3"
        footerText="2x + 3 = x + 7  →  x + 3 = 7  →  x = 4"
      />
    ),
    caption: 'A mérlegelv: ha mindkét serpenyőből elveszünk egy x-et és 3 egységet, az egyensúly megmarad, és leolvashatjuk, hogy x = 4.',
  },
  {
    type: 'rule',
    title: 'A mérlegelv szabályai (ekvivalens átalakítások)',
    body: `Az egyenlet megoldása **nem változik** (ekvivalens egyenletet kapunk), ha:
1. Mindkét oldalhoz **ugyanazt a számot vagy kifejezést** hozzáadjuk, vagy mindkét oldalból kivonjuk ($/ + a$, $/ - a$, $/ - 2x$).
2. Mindkét oldalt **ugyanazzal a nullától különböző számmal** megszorozzuk vagy elosztjuk ($/ \\cdot a$, $/ : a$, ahol $a \\neq 0$).

*Fontos:* a jobb oldalon egy ferde vonal mögött (**$/ - 2x$**, **$/ + 5$**, **$/ : 3$**) mindig jelöljük, milyen műveletet hajtunk végre mindkét oldalon!`,
  },
  {
    type: 'figure',
    figure: (
      <EquationStepsFlow
        title="Mérlegelv lépésről lépésre: 5x − 4 = 2x + 11"
        steps={[
          { equation: '5x − 4 = 2x + 11', op: '− 2x' },
          { equation: '3x − 4 = 11', op: '+ 4' },
          { equation: '3x = 15', op: ': 3' },
          { equation: 'x = 5', note: 'Ellenőrzés: 21 = 21 ✓', highlight: 'result' },
        ]}
      />
    ),
    caption: 'A kétoldali egyenlet rendezése: előbb az ismeretleneket gyűjtjük egy oldalra, majd a számokat a másik oldalra, végül osztunk az x együtthatójával.',
  },
  {
    type: 'tip',
    title: 'Melyik oldalra érdemes rendezni az ismeretlent?',
    body: `Mindig **oda gyűjtsd az $x$-eket, ahol nagyobb az együttható** (vagyis a kisebbet vond ki mindkét oldalból)! Így elkerülöd a negatív együtthatót és az előjelhibákat.
- Például $2x + 9 = 5x - 3$ esetén vonj ki $2x$-et: $9 = 3x - 3 \\implies 12 = 3x \\implies x = 4$. (Ha $x = 4$, ugyanaz, mintha $4 = x$!)`,
  },

  // ── 4. Zárójeles elsőfokú egyenletek (8. osztály) ──────────
  { type: 'section', levels: NYOLCADIK, title: 'Zárójeles elsőfokú egyenletek' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Zárójeles egyenletek megoldási menete',
    body: `Ha az egyenlet zárójeleket tartalmaz, a mérlegelv alkalmazása előtt **egyszerűsítsd mindkét oldalt**:
1. **Bontsd fel a zárójeleket!** Szorzásnál a külső tényezővel **minden belső tagot** szorozz meg.
   - Ha a zárójel előtt **mínusz** áll (pl. $-(2x - 5)$ vagy $-4(x + 2)$), akkor **minden belső tag előjele megfordul**!
2. **Vond össze az egynemű tagokat** külön-külön a bal oldalon és a jobb oldalon!
3. **Alkalmazd a mérlegelvet** (rendezés $x$-re, osztás), majd ellenőrizz!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Mínusz előjelű szorzó a zárójel előtt',
    wrong: `„$3(2x - 1) - 4(x + 2) = 5 \\implies 6x - 3 - 4x + 8 = 5$.”`,
    why: `A $-4$-gyel a $+2$-t is meg kell szorozni: $(-4) \\cdot (+2) = -8$, nem pedig $+8$! Sok diák csak az első tagnál veszi figyelembe a mínuszt.`,
    right: `$6x - 3 - 4x - 8 = 5 \\implies 2x - 11 = 5 \\implies 2x = 16 \\implies x = 8$.`,
  },

  // ── 5. Törtes egyenletek és a mínusz előjel csapdája (8. osztály) ─
  { type: 'section', levels: NYOLCADIK, title: 'Törtes egyenletek és a mínusz előjel csapdája' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha az egyenletben számok vannak a nevezőben (például $\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1$), a leggyorsabb út, ha **eltüntetjük a nevezőket**: megszorozzuk az **egyenlet minden egyes tagját** a nevezők legkisebb közös többszörösével (**LKKT**).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <FractionLcmCancelDiagram lcm={6} />,
    caption: 'Mindegyik tagot megszorozzuk a nevezők LKKT-jával (6-tal). A törtvonal előtti mínusz jel miatt a (x − 1) számláló zárójelben marad!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A törtes egyenletek két aranyszabálya',
    body: `1. **Minden tagot szorozz meg az LKKT-val** — azokat a tagokat is (például az $= 1$-et vagy a $+ 2x$-et), amelyekben nincs tört!
2. **A törtvonal zárójelként működik!** Ha a tört előtt mínusz van, például $-\\frac{x - 1}{2}$, és $6$-tal szorzol, akkor a maradék $3$-ast **zárójellel** írd: $-3(x - 1) = -3x + 3$, különben elrontod a második tag előjelét!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Elfelejtett egész tag és elmaradt zárójel a számláló körül',
    wrong: `„$\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1 \\quad / \\cdot 6 \\implies 2x + 4 - 3x - 3 = 1$.”`,
    why: `Két klasszikus hiba egyszerre: (1) a jobb oldalon lévő $1$-et elfelejtette megszorozni $6$-tal; (2) $-3(x - 1) = -3x + 3$, nem $-3x - 3$!`,
    right: `$2(x + 2) - 3(x - 1) = 6 \\cdot 1 \\implies 2x + 4 - 3x + 3 = 6 \\implies -x + 7 = 6 \\implies x = 1$.`,
  },

  // ── 6. Különleges esetek: azonosság és ellentmondás (8. osztály) ─
  { type: 'section', levels: NYOLCADIK, title: 'Különleges esetek: azonosság és ellentmondás' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Előfordul, hogy a mérlegelv során az $x$-ek **mindkét oldalról teljesen kiesnek** (azaz $0 \\cdot x$ marad). Ilyenkor két teljesen eltérő eset lehetséges attól függően, hogy mi marad a számok oldalán:`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SpecialCasesComparison />,
    caption: 'Egyetlen megoldás (x = 4), azonosság (0 = 0, minden szám megoldás) és ellentmondás (0 = −5, nincs megoldás).',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Azonosság és ellentmondás',
    body: `Miután összevontuk és egy oldalra rendeztük az $x$-eket:

| Végeredmény | Matematikai alak | Jelentés | Megoldáshalmaz |
|---|---|---|---|
| $a \\cdot x = b$ ($a \\neq 0$) | Egyetlen érték | Egyértelmű megoldás | $x = \\frac{b}{a}$ |
| $0 = 0$ (igaz állítás) | $0 \\cdot x = 0$ | **Azonosság:** bármely $x$-re teljesül | Végtelen sok megoldás ($\\mathbb{R}$) |
| $0 = c$ ($c \\neq 0$, hamis állítás) | $0 \\cdot x = c$ | **Ellentmondás:** semelyik $x$-re nem igaz | Nincs megoldás ($\\emptyset$) |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A 0 = 0 és az x = 0 összekeverése',
    wrong: `„Ha a végén $0 = 0$ jön ki, akkor az egyenlet megoldása $x = 0$.”`,
    why: `A $0 = 0$ állításban már nincs benne az $x$, és $x$ bármilyen értéke mellett igaz (pl. $x = 5$-re is $2(5+3) = 2 \\cdot 5 + 6$). Ha viszont $3x = 0$ jön ki, annak valóban az egyetlen megoldása $x = 0$!`,
    right: `$3x = 0 \\implies x = 0$ (1 megoldás); $0 \\cdot x = 0$ (vagy $0 = 0$) $\\implies$ **minden valós szám** megoldás (végtelen sok megoldás).`,
  },

  // ── 7. Ellenőrzés lépései ────────────────────────────────────
  { type: 'section', title: 'Ellenőrzés: hogyan szerezz biztos pontokat?' },
  {
    type: 'rule',
    title: 'A hibamentes ellenőrzés aranyszabálya',
    body: `Az ellenőrzésnél a kapott gyököt **mindig az eredeti, legelső sorban álló egyenletbe** helyettesítsd vissza — ne egy közbülső sorba, mert ha ott rontottál, az ellenőrzés is becsap!
- Számítsd ki külön a bal oldalt (**B.o.**) és külön a jobb oldalt (**J.o.**).
- Ha $\\text{B.o.} = \\text{J.o.}$, biztos lehetsz benne, hogy a válaszod $100\\%$ helyes.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik egyenletnek megoldása (gyöke) az $x = 4$?`,
        options: ['$2x + 3 = 11$', '$3x - 2 = 14$', '$20 - x = 24$'],
        correct: 0,
        feedback: `Behelyettesítve: $2 \\cdot 4 + 3 = 8 + 3 = 11$ ($\\text{B.o.} = \\text{J.o.}$). A másik kettőnél $3 \\cdot 4 - 2 = 10 \\neq 14$ és $20 - 4 = 16 \\neq 24$.`,
      },
      {
        question: `Mi a $42 - x = 15$ egyenlet megoldása?`,
        options: ['$x = 57$', '$x = 27$', '$x = -27$'],
        correct: 1,
        feedback: `A kivonandót keressük: $x = 42 - 15 = \\mathbf{27}$. Ellenőrzés: $42 - 27 = 15$. ✓`,
      },
      {
        question: `Oldd meg a mérlegelvvel: $5x - 4 = 2x + 11$!`,
        options: ['$x = 3$', '$x = 5$', '$x = 7$'],
        correct: 1,
        feedback: `Kivonunk $2x$-et: $3x - 4 = 11$, hozzáadunk $4$-et: $3x = 15$, osztunk $3$-mal: $x = \\mathbf{5}$.`,
      },
      {
        question: `Ha egy egyenlet ellenőrzésekor $\\text{B.o.} = 17$ és $\\text{J.o.} = 19$ jön ki, mit jelent ez?`,
        options: [
          'A kapott szám majdnem jó megoldás',
          'A kapott szám nem megoldása az egyenletnek, újra kell számolni',
          'Az egyenletnek végtelen sok megoldása van',
        ],
        correct: 1,
        feedback: `Megoldás csak akkor jó, ha $\\text{B.o.} = \\text{J.o.}$ pontosan teljesül. Ha eltér, valahol számolási vagy előjelhiba történt.`,
      },
      {
        question: `Mi történik, ha a $\\frac{x + 1}{2} - \\frac{x - 3}{4} = 2$ egyenletet megszorzod $4$-gyel?`,
        levels: NYOLCADIK,
        options: [
          '$2(x + 1) - (x - 3) = 8$',
          '$2(x + 1) - x - 3 = 2$',
          '$2x + 1 - x + 3 = 8$',
        ],
        correct: 0,
        feedback: `Minden tagot megszorzunk $4$-gyel ($2 \\cdot 4 = 8$), és a második tört számlálója körül zárójel marad: $2(x + 1) - (x - 3) = 8$.`,
      },
      {
        question: `Hány megoldása van a $3(x + 2) = 3x + 1$ egyenletnek a valós számok halmazán?`,
        levels: NYOLCADIK,
        options: ['Egy megoldása van ($x = 0$)', 'Végtelen sok megoldása van', 'Nincs megoldása ($\\emptyset$)'],
        correct: 2,
        feedback: `Felbontva: $3x + 6 = 3x + 1 \\implies 6 = 1$ (ellentmondás, $0 \\cdot x = -5$). Semelyik $x$ nem teszi igazzá, tehát **nincs megoldás**.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésről lépésre kidolgozott feladatok mérleggel, zárójelekkel, törtekkel, különleges esetekkel és pontozott felvételi mintafeladatokkal.`,
  },
];
