import type { ExamType, LessonBlock } from '../../../types';
import { BackwardChain } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  BalanceScaleEquation,
  BalanceSequence,
  EquationStepsFlow,
  FractionLcmCancelDiagram,
  SpecialCasesComparison,
  TwoColumnCompare,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const egyenletekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos központi írásbelin az egyenletek sokszor **rejtett műveletként, mérlegként** vagy **egyszerű kétoldali egyenletként** jelennek meg. A feladatok jelentős része gyorsan ellenőrizhető behelyettesítéssel ($\\text{B.o.} = \\text{J.o.}$), így ha megtanulod a tiszta mérlegelv-írást és a lebontogatást, biztos pontokat szerezhetsz.`,
    typicalTasks: [
      'Oldd meg a következő egyenletet, és ellenőrizd a megoldást: 4x − 7 = 21!',
      'Milyen számot kell az x helyére írni, hogy az 5x + 3 = 2x + 18 egyenlőség teljesüljön?',
      'Egy kétkarú mérleg bal serpenyőjében 3 egyforma doboz és 4 kg, a jobb serpenyőjében 1 doboz és 16 kg van. Hány kg egy doboz?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az elsőfokú egyenletek szinte mindig **zárójeles vagy törtes formában** szerepelnek (gyakran a 4–7 pontos kidolgozós feladatok részeként). A vizsgakészítők kifejezetten tesztelik a **mínusz előjelű zárójel** és a **törtvonal előtti mínusz jel** kezelését, valamint azt, hogy felismered-e az **azonosságot** ($0 = 0$) és az **ellentmondást** ($0 = 5$).`,
    typicalTasks: [
      'Oldd meg a valós számok halmazán: 3(2x − 1) − 4(x + 2) = 5!',
      'Oldd meg az egyenletet: (x + 2)/3 − (x − 1)/2 = 1!',
      'Döntsd el, hány megoldása van a 2(3x − 4) + 5 = 6x − 3 egyenletnek!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Gyök felismerése behelyettesítéssel',
    difficulty: 1,
    basedOn: 'Az egyenlet és a megoldás (gyök) jelentése',
    problem: `Döntsd el behelyettesítéssel, hogy a megadott számok közül melyik megoldása az egyenletnek!
a) $4x - 5 = 19$, jelöltek: $x = 5$ vagy $x = 6$
b) $2x + 7 = 3x - 1$, jelöltek: $x = 6$ vagy $x = 8$`,
    steps: [
      {
        text: `**a)** Helyettesítsük be először az $x = 5$-öt a bal oldalba:
$\\text{B.o.} = 4 \\cdot 5 - 5 = 20 - 5 = 15 \\neq 19$ (nem megoldás).

Próbáljuk ki az $x = 6$-ot:
$\\text{B.o.} = 4 \\cdot 6 - 5 = 24 - 5 = 19 = \\text{J.o.}$ ✓`,
      },
      {
        text: `**b)** Itt **mindkét** oldalban szerepel az $x$, ezért mindkettőt ki kell számolni!
- $x = 6$-ra: $\\text{B.o.} = 2 \\cdot 6 + 7 = 19$, $\\text{J.o.} = 3 \\cdot 6 - 1 = 17$ ($19 \\neq 17$, nem jó).
- $x = 8$-ra: $\\text{B.o.} = 2 \\cdot 8 + 7 = 23$, $\\text{J.o.} = 3 \\cdot 8 - 1 = 23$ ($23 = 23$ ✓).`,
      },
    ],
    answer: `a) x = 6; b) x = 8.`,
  },
  {
    type: 'example',
    title: 'Kétlépéses egyenletek lebontogatással',
    difficulty: 1,
    basedOn: 'Egyszerű egyenletek megoldása lebontogatással',
    problem: `Oldd meg az alábbi egyenleteket lebontogatással, és ellenőrizz!
a) $3x + 8 = 29$
b) $42 - 2x = 18$`,
    steps: [
      {
        text: `**a)** Az utolsó művelet a $+8$, ezért először kivonunk $8$-at:
$$
3x = 29 - 8 = 21
$$
Majd elosztunk $3$-mal: $x = 21 : 3 = \\mathbf{7}$.
*Ellenőrzés:* $3 \\cdot 7 + 8 = 21 + 8 = 29$ ✓.`,
      },
      {
        text: `**b)** Figyeljünk a kivonandóra! A $2x$-et vontuk ki a $42$-ből, tehát a $2x$ egyenlő a különbséggel ($42 - 18$):
$$
2x = 42 - 18 = 24
$$
Elosztva $2$-vel: $x = 24 : 2 = \\mathbf{12}$.
*Ellenőrzés:* $42 - 2 \\cdot 12 = 42 - 24 = 18$ ✓.`,
      },
    ],
    answer: `a) x = 7; b) x = 12.`,
  },
  {
    type: 'example',
    title: 'Gondolt szám visszafelé',
    difficulty: 1,
    basedOn: 'Egyszerű egyenletek megoldása lebontogatással',
    levels: HATODIK,
    problem: `Lili gondolt egy számra. Megszorozta $4$-gyel, az eredményhez hozzáadott $7$-et, és így $43$-at kapott. Írd fel az egyenletet, és add meg, melyik számra gondolt Lili!`,
    figure: <BackwardChain boxes={['?', '', '43']} ops={['· 4', '+ 7']} />,
    steps: [
      {
        text: `Legyen a gondolt szám $x$. A műveletek sorrendjében: $4x + 7 = 43$.`,
      },
      {
        text: `Bontsuk ki visszafelé: az utolsó művelet a $+7$ volt, ezt $-7$-tel csináljuk vissza, utána a $\\cdot 4$-et $: 4$-gyel.`,
        figure: <BackwardChain boxes={['9', '36', '43']} ops={['· 4', '+ 7']} inverse={[': 4', '− 7']} />,
      },
      {
        text: `$$
4x = 43 - 7 = 36 \\implies x = 36 : 4 = \\mathbf{9}
$$
*Ellenőrzés a szövegben:* $9 \\cdot 4 = 36$, $36 + 7 = 43$ ✓.`,
      },
    ],
    answer: `$4x + 7 = 43$, Lili a $9$-re gondolt.`,
  },
  {
    type: 'example',
    title: 'Kétoldali egyenlet mérlegelvvel',
    difficulty: 1,
    basedOn: 'A mérlegelv és a kétoldali egyenletek',
    levels: NYOLCADIK,
    problem: `Oldd meg a mérlegelv segítségével:
$$
7x - 9 = 4x + 12
$$`,
    steps: [
      {
        text: `Gyűjtsük az $x$-eket a bal oldalra (mert $7 > 4$), azaz vonjunk ki $4x$-et mindkét oldalból:
$$
3x - 9 = 12
$$`,
      },
      {
        text: `Adjunk $9$-et mindkét oldalhoz, majd osszunk $3$-mal:
$$
3x = 21 \\implies x = \\mathbf{7}
$$
*Ellenőrzés:* $\\text{B.o.} = 7 \\cdot 7 - 9 = 40$, $\\text{J.o.} = 4 \\cdot 7 + 12 = 40$. ✓`,
      },
    ],
    answer: `x = 7.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mérleg és kétoldali egyenlet lépésről lépésre',
    difficulty: 2,
    basedOn: 'A mérlegelv és a kétoldali egyenletek',
    problem: `Egy kétkarú mérleg egyensúlyban van: a bal serpenyőben $3$ egyforma súlyú doboz és egy $2\\text{ kg}$-os súly, a jobb serpenyőben $1$ doboz és egy $14\\text{ kg}$-os súly található. Írd fel az egyenletet, és határozd meg egy doboz tömegét!`,
    figure: (
      <BalanceScaleEquation
        leftUnknownCount={3}
        leftConstant={2}
        rightUnknownCount={1}
        rightConstant={14}
        unknownLabel="x"
        footerText="3x + 2 = x + 14"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Legyen egy doboz tömege $x\\text{ kg}$. Az egyensúly miatt:
$$
3x + 2 = x + 14
$$`,
      },
      {
        text: `Alkalmazzuk a mérlegelvet lépésről lépésre:`,
        figure: (
          <EquationStepsFlow
            steps={[
              { equation: '3x + 2 = x + 14', op: '− x' },
              { equation: '2x + 2 = 14', op: '− 2' },
              { equation: '2x = 12', op: ': 2' },
              { equation: 'x = 6', note: '1 doboz = 6 kg ✓', highlight: 'result' },
            ]}
            maxWidth={410}
          />
        ),
      },
      {
        text: `*Ellenőrzés:* $\\text{B.o.} = 3 \\cdot 6 + 2 = 20\\text{ kg}$, $\\text{J.o.} = 6 + 14 = 20\\text{ kg}$. ✓`,
      },
    ],
    answer: `Egy doboz tömege 6 kg (x = 6).`,
  },
  {
    type: 'example',
    title: 'Krumpliszsákok a piaci mérlegen',
    difficulty: 2,
    basedOn: 'Egyenlet felírása mérlegről és gondolt számból',
    levels: HATODIK,
    problem: `Bence a piacon egy kétkarú mérlegen egyforma krumpliszsákokat mér. A bal serpenyőben $4$ zsák és egy $3\\text{ kg}$-os súly van, a jobb serpenyőben $1$ zsák és egy $18\\text{ kg}$-os súly. A mérleg egyensúlyban van. Hány kilogramm egy zsák krumpli?`,
    figure: (
      <BalanceScaleEquation
        leftUnknownCount={4}
        leftConstant={3}
        rightUnknownCount={1}
        rightConstant={18}
        unknownLabel="?"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Legyen egy zsák tömege $x\\text{ kg}$. A bal serpenyő a bal oldal, a jobb serpenyő a jobb oldal:
$$
4x + 3 = x + 18
$$`,
      },
      {
        text: `Mindkét serpenyőből leveszünk egy zsákot, aztán $3\\text{ kg}$-ot, végül a maradékot $3$ egyenlő részre osztjuk:`,
        figure: (
          <BalanceSequence
            steps={[
              { left: [4, 3], right: [1, 18], equation: '4x + 3 = x + 18', op: '− x' },
              { left: [3, 3], right: [0, 18], equation: '3x + 3 = 18', op: '− 3' },
              { left: [3, 0], right: [0, 15], equation: '3x = 15', op: ': 3' },
              { left: [1, 0], right: [0, 5], equation: 'x = 5' },
            ]}
            maxWidth={420}
          />
        ),
      },
      {
        text: `*Ellenőrzés:* bal serpenyő $4 \\cdot 5 + 3 = 23\\text{ kg}$, jobb serpenyő $5 + 18 = 23\\text{ kg}$ ✓.`,
      },
    ],
    answer: `Egy zsák krumpli 5 kg.`,
  },
  {
    type: 'example',
    title: 'Mínuszos zárójelek mindkét oldalon',
    difficulty: 2,
    basedOn: 'Zárójeles elsőfokú egyenletek',
    levels: NYOLCADIK,
    problem: `Oldd meg a valós számok halmazán:
$$
5(x - 2) - 2(3x - 4) = 3 - 2(x + 1)
$$`,
    steps: [
      {
        text: `Bontsuk fel a zárójeleket. Mindkét oldalon mínusz áll egy zárójel előtt: $-2(3x - 4) = -6x + 8$ és $-2(x + 1) = -2x - 2$.
$$
5x - 10 - 6x + 8 = 3 - 2x - 2
$$`,
      },
      {
        text: `Összevonás után a mérlegelv lépései:`,
        figure: (
          <EquationStepsFlow
            steps={[
              { equation: '5x − 10 − 6x + 8 = 3 − 2x − 2', op: 'összevonás', opKind: 'rewrite' },
              { equation: '−x − 2 = 1 − 2x', op: '+ 2x' },
              { equation: 'x − 2 = 1', op: '+ 2' },
              { equation: 'x = 3', highlight: 'result' },
            ]}
            maxWidth={420}
          />
        ),
      },
      {
        text: `Itt az $x$-eket a **bal** oldalra gyűjtöttük, mert ott nagyobb az együttható ($-1 > -2$), így pozitív marad az $x$ együtthatója.
*Ellenőrzés:* $\\text{B.o.} = 5 \\cdot 1 - 2 \\cdot 5 = 5 - 10 = -5$; $\\text{J.o.} = 3 - 2 \\cdot 4 = 3 - 8 = -5$ ✓.`,
      },
    ],
    answer: `x = 3.`,
  },
  {
    type: 'example',
    title: 'Zárójeles egyenlet mindkét oldalon',
    difficulty: 2,
    basedOn: 'A mérlegelv és a kétoldali egyenletek',
    levels: HATODIK,
    problem: `Oldd meg az egyenletet és ellenőrizd a megoldást:
$$
3 \\cdot (x + 4) = 5x - 2
$$`,
    steps: [
      {
        text: `Először bontsuk fel a zárójelet a bal oldalon (a $3$-assal mindkét tagot megszorozzuk):
$$
3x + 12 = 5x - 2
$$`,
      },
      {
        text: `A jobb oldalon nagyobb az $x$ együtthatója ($5 > 3$), ezért vonjunk ki mindkét oldalból $3x$-et:
$$
12 = 2x - 2
$$`,
      },
      {
        text: `Adjunk hozzá $2$-t mindkét oldalhoz ($/ + 2$), majd osszunk $2$-vel ($/ : 2$):
$$
14 = 2x \\implies x = \\mathbf{7}
$$
*Ellenőrzés:* $\\text{B.o.} = 3 \\cdot (7 + 4) = 3 \\cdot 11 = 33$; $\\text{J.o.} = 5 \\cdot 7 - 2 = 35 - 2 = 33$. ✓`,
      },
    ],
    answer: `x = 7.`,
  },
  {
    type: 'example',
    title: 'Több zárójel és mínusz előjel kezelése',
    difficulty: 2,
    basedOn: 'Zárójeles elsőfokú egyenletek',
    levels: NYOLCADIK,
    problem: `Oldd meg a valós számok halmazán:
$$
4(2x - 3) - (5x - 7) = 2(x + 1) + 3
$$`,
    steps: [
      {
        text: `Bontsuk fel a zárójeleket! Vigyázz a második zárójel előtti mínuszra: $-(5x - 7) = -5x + 7$!
$$
8x - 12 - 5x + 7 = 2x + 2 + 3
$$`,
      },
      {
        text: `Vonjuk össze az egynemű tagokat mindkét oldalon külön-külön:
$$
3x - 5 = 2x + 5
$$`,
      },
      {
        text: `Rendezzünk mérlegelvvel ($/ - 2x$, majd $/ + 5$):
$$
x - 5 = 5 \\implies x = \\mathbf{10}
$$
*Ellenőrzés:* $\\text{B.o.} = 4(20 - 3) - (50 - 7) = 68 - 43 = 25$; $\\text{J.o.} = 2(10 + 1) + 3 = 22 + 3 = 25$. ✓`,
      },
    ],
    answer: `x = 10.`,
  },
  {
    type: 'example',
    title: 'Törtes egyenlet nevezők eltüntetésével',
    difficulty: 2,
    basedOn: 'Törtes egyenletek és a mínusz előjel csapdája',
    levels: NYOLCADIK,
    problem: `Oldd meg az egyenletet:
$$
\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1
$$`,
    figure: <FractionLcmCancelDiagram lcm={6} hideExpanded maxWidth={420} />,
    steps: [
      {
        text: `A nevezők ($3$ és $2$) legkisebb közös többszöröse a $6$. Szorozzuk meg az egyenlet **minden tagját** $6$-tal (a jobb oldali $1$-et is!):
$$
6 \\cdot \\frac{x + 2}{3} - 6 \\cdot \\frac{x - 1}{2} = 6 \\cdot 1
$$
Egyszerűsítve (a számláló köré tesszük a zárójelet!):
$$
2(x + 2) - 3(x - 1) = 6
$$`,
      },
      {
        text: `Bontsuk fel a zárójeleket (figyelve a $-3 \\cdot (-1) = +3$ előjelre!):
$$
2x + 4 - 3x + 3 = 6
$$
Összevonva: $-x + 7 = 6$.`,
      },
      {
        text: `Vonjunk ki $7$-et ($/ - 7$), majd szorozzunk $(-1)$-gyel:
$$
-x = -1 \\implies x = \\mathbf{1}
$$
*Ellenőrzés:* $\\text{B.o.} = \\frac{1 + 2}{3} - \\frac{1 - 1}{2} = \\frac{3}{3} - 0 = 1 = \\text{J.o.}$ ✓`,
      },
    ],
    answer: `x = 1.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Többlépcsős egyenlet zárójellel és ellenőrzéssel',
    difficulty: 3,
    basedOn: 'A mérlegelv és a kétoldali egyenletek',
    levels: HATODIK,
    problem: `Oldd meg az egyenletet, és ellenőrizd a gyököt az eredeti egyenletbe való behelyettesítéssel:
$$
5 \\cdot (x - 2) + 18 = 2 \\cdot (x + 7) + 12
$$`,
    steps: [
      {
        text: `Bontsuk fel mindkét oldalon a zárójeleket:
$$
5x - 10 + 18 = 2x + 14 + 12
$$`,
      },
      {
        text: `Vonjuk össze a számokat mindkét oldalon:
$$
5x + 8 = 2x + 26
$$`,
      },
      {
        text: `Alkalmazzuk a mérlegelvet ($/ - 2x$, majd $/ - 8$, végül $/ : 3$):
$$
3x + 8 = 26 \\implies 3x = 18 \\implies x = \\mathbf{6}
$$`,
      },
      {
        text: `*Ellenőrzés az eredeti egyenletbe:*
- $\\text{B.o.} = 5 \\cdot (6 - 2) + 18 = 5 \\cdot 4 + 18 = 20 + 18 = 38$
- $\\text{J.o.} = 2 \\cdot (6 + 7) + 12 = 2 \\cdot 13 + 12 = 26 + 12 = 38$

Mivel $\\text{B.o.} = \\text{J.o.}$, a megoldás helyes! ✓`,
      },
    ],
    answer: `x = 6.`,
  },
  {
    type: 'example',
    title: 'Panni gondolt száma',
    difficulty: 3,
    basedOn: 'Egyenlet felírása mérlegről és gondolt számból',
    levels: HATODIK,
    problem: `Panni gondolt egy számra. Ha a szám háromszorosánál $5$-tel kisebb számot megduplázza, ugyanannyit kap, mint ha a szám négyszereséhez $12$-t ad. Melyik számra gondolt Panni?`,
    steps: [
      {
        text: `Fordítsuk le a szöveget darabonként! Legyen a gondolt szám $x$.
- a szám háromszorosa: $3x$
- annál $5$-tel kisebb: $3x - 5$
- ezt megduplázza: $2 \\cdot (3x - 5)$
- a szám négyszereséhez $12$-t ad: $4x + 12$

Az egyenlet: $2 \\cdot (3x - 5) = 4x + 12$.`,
      },
      {
        text: `Az $x$ mindkét oldalon szerepel, ezért felbontjuk a zárójelet, és a mérlegelvvel rendezünk:`,
        figure: (
          <EquationStepsFlow
            steps={[
              { equation: '2 · (3x − 5) = 4x + 12', op: 'zárójelbontás', opKind: 'rewrite' },
              { equation: '6x − 10 = 4x + 12', op: '− 4x' },
              { equation: '2x − 10 = 12', op: '+ 10' },
              { equation: '2x = 22', op: ': 2' },
              { equation: 'x = 11', highlight: 'result' },
            ]}
            maxWidth={420}
          />
        ),
      },
      {
        text: `*Ellenőrzés a szövegben:* $3 \\cdot 11 = 33$, ennél $5$-tel kisebb a $28$, ennek kétszerese $56$. A másik oldal: $4 \\cdot 11 + 12 = 44 + 12 = 56$ ✓.`,
      },
    ],
    answer: `$2(3x - 5) = 4x + 12$, Panni a $11$-re gondolt.`,
  },
  {
    type: 'example',
    title: 'Összetett törtes egyenlet ellentmondással',
    difficulty: 3,
    basedOn: 'Törtes egyenletek és a mínusz előjel csapdája',
    levels: NYOLCADIK,
    problem: `Oldd meg az alábbi egyenletet a valós számok halmazán:
$$
\\frac{2x - 1}{4} - \\frac{x + 5}{6} = \\frac{x - 2}{3} - 1
$$`,
    steps: [
      {
        text: `A nevezők ($4, 6, 3$) legkisebb közös többszöröse a $12$. Szorozzuk meg **mind a négy tagot** $12$-vel:
$$
3(2x - 1) - 2(x + 5) = 4(x - 2) - 12
$$`,
      },
      {
        text: `Bontsuk fel a zárójeleket (különösen figyeljünk a $-2(x + 5) = -2x - 10$ szorzásra):
$$
6x - 3 - 2x - 10 = 4x - 8 - 12
$$`,
      },
      {
        text: `Vonjunk össze mindkét oldalon:
$$
4x - 13 = 4x - 20
$$
Vonjunk ki $4x$-et mindkét oldalból ($/ - 4x$):
$$
-13 = -20
$$
Ez **hamis állítás (ellentmondás)**! Semmilyen valós $x$ behelyettesítésével nem tehető igazzá.`,
      },
    ],
    answer: `Nincs megoldás (∅), az egyenlet ellentmondás.`,
  },
  {
    type: 'example',
    title: 'Különleges esetek felismerése átalakítással',
    difficulty: 3,
    basedOn: 'Különleges esetek: azonosság és ellentmondás',
    levels: NYOLCADIK,
    problem: `Add meg az alábbi két egyenlet megoldáshalmazát a valós számok halmazán!
a) $3(2x - 4) + 5 = 2(3x - 1) - 5$
b) $\\frac{4x + 6}{2} - 1 = 2x + 5$`,
    figure: <SpecialCasesComparison maxWidth={440} />,
    steps: [
      {
        text: `**a)** Bontsuk fel a zárójeleket és vonjuk össze a tagokat:
$$
6x - 12 + 5 = 6x - 2 - 5 \\implies 6x - 7 = 6x - 7
$$
Vonjunk ki $6x$-et ($/ - 6x$) és adjunk hozzá $7$-et ($/ + 7$):
$$
0 = 0
$$
Ez **azonosság** ($0 \\cdot x = 0$), tehát **minden valós szám** megoldás ($\\mathbb{R}$).`,
      },
      {
        text: `**b)** Szorozzunk $2$-vel ($/ \\cdot 2$):
$$
(4x + 6) - 2 = 4x + 10 \\implies 4x + 4 = 4x + 10
$$
Vonjunk ki $4x$-et ($/ - 4x$):
$$
4 = 10
$$
Ez **ellentmondás**, tehát az egyenletnek **nincs megoldása** ($\\emptyset$).`,
      },
    ],
    answer: `a) Minden valós szám megoldás (azonosság); b) nincs megoldás (ellentmondás).`,
  },
  {
    type: 'example',
    title: 'Milyen szám kerüljön a négyzetbe?',
    difficulty: 3,
    basedOn: 'Különleges esetek: azonosság és ellentmondás',
    levels: NYOLCADIK,
    problem: `Tekintsük a következő egyenletet, ahol a $\\square$ helyére egy számot írunk:
$$
3(x + 2) - x = 2x + \\square
$$
a) Milyen számot írjunk a $\\square$ helyére, hogy az egyenletnek **végtelen sok** megoldása legyen?
b) Milyen számot írhatunk, hogy **ne legyen** megoldása?
c) Elérhető-e, hogy **pontosan egy** megoldása legyen?`,
    steps: [
      {
        text: `Egyszerűsítsük a bal oldalt: $3(x + 2) - x = 3x + 6 - x = 2x + 6$. Vessük össze a jobb oldallal:`,
        figure: (
          <TwoColumnCompare
            left={{ title: 'B.o.', lines: ['3(x + 2) − x', '= 3x + 6 − x', '= 2x + 6'] }}
            right={{ title: 'J.o.', lines: ['2x + □'] }}
            result="B.o. − J.o. = 6 − □"
            resultTone="neutral"
            ariaLabel="A bal és a jobb oldal összevetése: a különbség nem függ x-től"
            maxWidth={420}
          />
        ),
      },
      {
        text: `A két oldalon ugyanannyi $x$ van ($2x$), ezért a $/ - 2x$ után az $x$ **mindig kiesik**, és $6 = \\square$ marad.
- **a)** Ha $\\square = 6$, akkor $6 = 6$, ez azonosság: **minden valós szám** megoldás. (Próba: $x = 7$-re $\\text{B.o.} = 27 - 7 = 20$, $\\text{J.o.} = 14 + 6 = 20$ ✓.)
- **b)** Ha $\\square$ **bármely $6$-tól különböző szám** (pl. $1$), akkor $6 = 1$, ellentmondás: nincs megoldás.`,
      },
      {
        text: `**c)** Nem érhető el. Egyetlen megoldáshoz az kellene, hogy rendezés után $a \\cdot x = b$ maradjon $a \\neq 0$-val, de itt az $x$ együtthatója mindkét oldalon $2$, így a különbségük mindig $0$. A $\\square$ csak a számokon változtat, az $x$-eken nem.`,
      },
    ],
    answer: `a) 6 (azonosság); b) bármely 6-tól különböző szám (ellentmondás); c) nem, az x mindig kiesik.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Nem az ellentétes művelettel tünteti el a tagot',
    wrong: `„$3x + 5 = 20 \\implies 3x = 20 + 5 = 25$.”`,
    why: `A $+5$ eltüntetéséhez **kivonni** kell $5$-öt mindkét oldalból, nem hozzáadni! Ha összeadsz, a bal oldalon $3x + 10$ lenne.`,
    right: `$3x + 5 = 20 \\quad / - 5 \\implies 3x = 15 \\quad / : 3 \\implies x = 5$.`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Osztásnál csak az egyik tagot osztja',
    wrong: `„$6x + 12 = 42 \\quad / : 6 \\implies x + 12 = 7$.”`,
    why: `A mérlegelv szerint a **teljes** bal oldalt kell $6$-tal osztani, vagyis a $12$-t is: $(6x + 12) : 6 = x + 2$. Különben a két oldal már nem egyenlő.`,
    right: `$6x + 12 = 42 \\quad / : 6 \\implies x + 2 = 7 \\implies x = 5$. (Vagy előbb $/ - 12$: $6x = 30$, $x = 5$.) Ellenőrzés: $30 + 12 = 42$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'Közbülső sorba helyettesít az ellenőrzésnél',
    wrong: `„$3(x - 2) = x + 4 \\implies 3x - 2 = x + 4 \\implies 2x = 6 \\implies x = 3$. Ellenőrzés a második sorba: $3 \\cdot 3 - 2 = 7$ és $3 + 4 = 7$ ✓.”`,
    why: `A hiba már a zárójelfelbontásnál történt ($3 \\cdot 2 = 6$, nem $2$). Ha a hibás sorba helyettesítesz, az ellenőrzés „igazolja” a hibát. Az eredeti egyenletben: $3 \\cdot (3 - 2) = 3 \\neq 7$.`,
    right: `$3x - 6 = x + 4 \\implies 2x = 10 \\implies x = 5$. Ellenőrzés az **eredetibe**: $3 \\cdot (5 - 2) = 9$ és $5 + 4 = 9$ ✓.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Törtes egyenletnél az egész számot kihagyja a szorzásból',
    wrong: `„$\\frac{x}{2} + 3 = 7 \\quad / \\cdot 2 \\implies x + 3 = 14$.”`,
    why: `A mérlegelv szerint a **teljes bal oldalt** meg kell szorozni $2$-vel: $2 \\cdot \\left(\\frac{x}{2} + 3\\right) = x + 6$, nem pedig $x + 3$!`,
    right: `$\\frac{x}{2} + 3 = 7 \\quad / \\cdot 2 \\implies x + 6 = 14 \\implies x = 8$.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'A 15 másodperces ellenőrző próba',
    body: `Ha bizonytalan vagy abban, hogy egy egyenletnek tényleg **végtelen sok** megoldása van-e, vagy **nincs** megoldása, helyettesíts be gyorsan fejben két egyszerű számot, például $x = 0$-t és $x = 1$-et az eredeti egyenletbe!
- Ha **mindkettőre** igaz ($\\text{B.o.} = \\text{J.o.}$), egy elsőfokú egyenletnél ez biztosan azonosság.
- Ha **egyikre sem** igaz, és a két oldal **mindkét számnál ugyanannyival** tér el, akkor ellentmondás.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Mérleges és kétoldali egyenletek ellenőrzéssel (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Oldd meg a következő egyenleteket, és ellenőrizd a megoldást!
a) $4x - 9 = 23$
b) $5x + 3 = 2x + 21$
c) Írd fel és oldd meg azt az egyenletet, amely azt mondja ki, hogy egy szám háromszorosánál $4$-gyel nagyobb érték ugyanannyi, mint a szám kétszeresénél $11$-gyel nagyobb érték!`,
    steps: [
      {
        text: `**a)** $4x - 9 = 23 \\quad / + 9$
$4x = 32 \\quad / : 4 \\implies x = \\mathbf{8}$.
*Ellenőrzés:* $4 \\cdot 8 - 9 = 32 - 9 = 23$ ✓.`,
      },
      {
        text: `**b)** $5x + 3 = 2x + 21 \\quad / - 2x$
$3x + 3 = 21 \\quad / - 3$
$3x = 18 \\quad / : 3 \\implies x = \\mathbf{6}$.
*Ellenőrzés:* $\\text{B.o.} = 5 \\cdot 6 + 3 = 33$, $\\text{J.o.} = 2 \\cdot 6 + 21 = 33$ ✓.`,
      },
      {
        text: `**c)** Legyen a keresett szám $x$. Az egyenlet:
$$
3x + 4 = 2x + 11
$$
Vonjunk ki $2x$-et ($/ - 2x$): $x + 4 = 11$, majd vonjunk ki $4$-et ($/ - 4$): $x = \\mathbf{7}$.
*Ellenőrzés:* $3 \\cdot 7 + 4 = 25$ és $2 \\cdot 7 + 11 = 25$ ✓.`,
      },
    ],
    answer: `a) $x = 8$; b) $x = 6$; c) $3x + 4 = 2x + 11$, a keresett szám $7$.`,
    scoring: [
      `a) 1 pont: a helyes megoldásért ($x = 8$) és ellenőrzésért.`,
      `b) 2 pont: 1 pont a kétoldali rendezésért ($3x = 18$), 1 pont a helyes eredményért ($x = 6$) és ellenőrzésért.`,
      `c) 2 pont: 1 pont a helyes egyenlet felírásáért ($3x + 4 = 2x + 11$), 1 pont a helyes végeredményért ($x = 7$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Zárójeles és törtes egyenlet, valamint különleges eset (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Oldd meg az alábbi egyenleteket a valós számok halmazán! Írd le a számolás menetét is!
a) $2(3x - 5) - 3(x - 1) = 8$
b) $\\frac{2x + 1}{3} - \\frac{x - 2}{4} = 2$
c) Döntsd el, hány megoldása van az alábbi egyenletnek: $4(x - 2) + 1 = 2(2x - 3) - 1$!`,
    steps: [
      {
        text: `**a)** Zárójelfelbontás és összevonás:
$$
6x - 10 - 3x + 3 = 8 \\implies 3x - 7 = 8
$$
Mérlegelv ($/ + 7$, majd $/ : 3$):
$$
3x = 15 \\implies x = \\mathbf{5}
$$
*Ellenőrzés:* $2(15 - 5) - 3(5 - 1) = 20 - 12 = 8$ ✓.`,
      },
      {
        text: `**b)** Szorozzuk meg az egyenlet minden tagját az $\\text{LKKT}(3; 4) = 12$-vel:
$$
4(2x + 1) - 3(x - 2) = 24
$$
Zárójelfelbontás (figyelve a $-3 \\cdot (-2) = +6$-ra!):
$$
8x + 4 - 3x + 6 = 24 \\implies 5x + 10 = 24
$$
Mérlegelv ($/ - 10$, majd $/ : 5$):
$$
5x = 14 \\implies x = \\frac{14}{5} = \\mathbf{2{,}8}
$$
*Ellenőrzés:* $\\frac{2 \\cdot 2{,}8 + 1}{3} - \\frac{2{,}8 - 2}{4} = \\frac{6{,}6}{3} - \\frac{0{,}8}{4} = 2{,}2 - 0{,}2 = 2$ ✓.`,
      },
      {
        text: `**c)** Bontsuk fel mindkét oldalon a zárójeleket:
$$
4x - 8 + 1 = 4x - 6 - 1 \\implies 4x - 7 = 4x - 7
$$
Vonjunk ki $4x$-et és adjunk hozzá $7$-et: $0 = 0$.
Ez **azonosság**, tehát az egyenletnek **végtelen sok megoldása** van (minden valós szám megoldás).`,
      },
    ],
    answer: `a) x = 5; b) x = 14/5 = 2,8; c) végtelen sok megoldás (minden valós szám, azonosság).`,
    scoring: [
      `a) 2 pont: 1 pont a hibátlan zárójelfelbontásért és összevonásért, 1 pont a helyes megoldásért ($x = 5$).`,
      `b) 2 pont: 1 pont a 12-vel való helyes szorzásért és előjelkezelésért ($5x + 10 = 24$), 1 pont a helyes végeredményért ($14/5$ vagy $2{,}8$).`,
      `c) 2 pont: 1 pont az átalakításért ($4x - 7 = 4x - 7$ vagy $0 = 0$), 1 pont a „végtelen sok megoldás / minden valós szám” megállapításért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépésben bizonytalan vagy, nézd át újra az elméleti összefoglalót és a mérlegelv ábráit.`,
  },
];
