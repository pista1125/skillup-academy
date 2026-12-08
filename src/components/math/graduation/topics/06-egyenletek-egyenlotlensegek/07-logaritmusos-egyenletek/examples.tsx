import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BaseChangeDiagram,
  DomainIntersectionLine,
  ExtraneousRootTrap,
  LogDefinitionRewrite,
  LogInequalityMonotonicity,
  LogSubstitutionBox,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.7 Logaritmusos egyenletek – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const logaritmusosEgyenletekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Alap logaritmusos egyenlet a 4 arany lépéssel',
    difficulty: 1,
    basedOn: 'A logaritmusos egyenlet és az értelmezési tartomány',
    problem: 'Oldja meg a valós számok halmazán a $\\log_3(2x - 1) = 2$ egyenletet!',
    steps: [
      {
        text: '**1. Értelmezési tartomány:** Az argumentum pozitív kell legyen: $2x - 1 > 0 \\implies x > \\dfrac{1}{2}$.',
      },
      {
        text: '**2. Megoldás definícióval:** $2x - 1 = 3^2 = 9 \\implies 2x = 10 \\implies x = 5$.',
      },
      {
        text: '**3. Kikötés és visszahelyettesítés:** $5 > \\dfrac{1}{2}$ teljesül. Az eredeti egyenlet bal oldala: $\\log_3(2 \\cdot 5 - 1) = \\log_3 9 = 2$, ami egyenlő a jobb oldallal.',
      },
    ],
    answer: '$x = 5$.',
  },
  {
    type: 'example',
    title: 'Tízes alapú logaritmus negatív jobb oldallal',
    difficulty: 1,
    basedOn: 'Definícióra épülő logaritmusos egyenletek',
    problem: 'Oldja meg a valós számok halmazán a $\\lg(3x + 4) = -1$ egyenletet!',
    figure: <LogDefinitionRewrite />,
    steps: [
      {
        text: '**1. Értelmezési tartomány:** $3x + 4 > 0 \\implies x > -\\dfrac{4}{3}$. (A jobb oldal $-1$, de a logaritmus értéke **lehet negatív**!)',
      },
      {
        text: '**2. Definíció alkalmazása ($\\lg = \\log_{10}$):** $3x + 4 = 10^{-1} = 0{,}1$.',
      },
      {
        text: '**3. Rendezés:** $3x = 0{,}1 - 4 = -3{,}9 \\implies x = -1{,}3$.',
      },
      {
        text: '**4. Ellenőrzés az eredetiben:** $3 \\cdot (-1{,}3) + 4 = -3{,}9 + 4 = 0{,}1 > 0$, és $\\lg(0{,}1) = \\lg(10^{-1}) = -1$ (igaz).',
      },
    ],
    answer: '$x = -1{,}3$.',
  },
  {
    type: 'example',
    title: 'Azonos alapú logaritmusok és hamis gyök kiszűrése',
    difficulty: 2,
    basedOn: 'Azonos alapú logaritmusok egyenlősége',
    problem: 'Oldja meg a valós számok halmazán a $\\log_2(x^2 - 3x) = \\log_2(4x - 10)$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötések az eredetiből:** $x^2 - 3x > 0$ és $4x - 10 > 0 \\implies x > 2{,}5$.',
      },
      {
        text: '**2. Azonos alap elhagyása:** $x^2 - 3x = 4x - 10 \\implies x^2 - 7x + 10 = 0$.',
      },
      {
        text: '**3. Másodfokú egyenlet megoldása:** $(x - 2)(x - 5) = 0 \\implies x_1 = 2$ és $x_2 = 5$.',
      },
      {
        text: '**4. Kikötés és ellenőrzés:** $x_1 = 2$ esetén $4 \\cdot 2 - 10 = -2 < 0$ (és $2^2 - 6 = -2 < 0$), tehát **$x_1 = 2$ hamis gyök**! $x_2 = 5$ esetén: $\\log_2(25 - 15) = \\log_2 10$ és $\\log_2(20 - 10) = \\log_2 10$ (igaz).',
      },
    ],
    answer: '$x = 5$ (az $x = 2$ hamis gyök).',
  },
  {
    type: 'example',
    title: 'Két kikötés metszete számegyenesen',
    difficulty: 2,
    basedOn: 'Az értelmezési tartomány metszete és a hamis gyökök',
    problem: 'Oldja meg a valós számok halmazán a $\\log_5(x + 2) = \\log_5(2x - 3)$ egyenletet!',
    figure: <DomainIntersectionLine />,
    steps: [
      {
        text: '**1. Kikötések és metszetük:** $x + 2 > 0 \\implies x > -2$, illetve $2x - 3 > 0 \\implies x > 1{,}5$. A két feltétel közös része: $x > 1{,}5$.',
      },
      {
        text: '**2. Azonos alap elhagyása:** $x + 2 = 2x - 3 \\implies 5 = x$.',
      },
      {
        text: '**3. Ellenőrzés:** $5 > 1{,}5$ teljesül. Behelyettesítve: $\\log_5(5 + 2) = \\log_5 7$ és $\\log_5(2 \\cdot 5 - 3) = \\log_5 7$ (igaz).',
      },
    ],
    answer: '$x = 5$.',
  },
  {
    type: 'example',
    title: 'Hangintenzitás kiszámítása decibelből',
    difficulty: 2,
    basedOn: 'Logaritmusos egyenletek alkalmazása szöveges feladatokban',
    problem: 'A hangintenzitás-szint $L = 10 \\cdot \\lg\\dfrac{I}{I_0}$ (dB), ahol $I_0 = 10^{-12}\\ \\text{W/m}^2$ a hallásküszöb. Mekkora az $I$ hangintenzitás egy forgalmas utcán, ahol $L = 80\\ \\text{dB}$?',
    steps: [
      {
        text: '**1. Behelyettesítés:** $80 = 10 \\cdot \\lg\\dfrac{I}{10^{-12}}$, ahol $I > 0$.',
      },
      {
        text: '**2. Osztás 10-zel:** $\\lg\\dfrac{I}{10^{-12}} = 8$.',
      },
      {
        text: '**3. Definíció alkalmazása:** $\\dfrac{I}{10^{-12}} = 10^8 \\implies I = 10^8 \\cdot 10^{-12} = 10^{-4}\\ \\text{W/m}^2$.',
      },
      {
        text: '**4. Ellenőrzés:** $10 \\cdot \\lg\\dfrac{10^{-4}}{10^{-12}} = 10 \\cdot \\lg(10^8) = 10 \\cdot 8 = 80\\ \\text{dB}$ (igaz).',
      },
    ],
    answer: 'A hangintenzitás $I = 10^{-4}\\ \\text{W/m}^2$ ($0{,}0001\\ \\text{W/m}^2$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Összevonás logaritmus-azonossággal és hamis gyök',
    difficulty: 2,
    basedOn: 'Logaritmus-azonosságok alkalmazása egyenletekben',
    problem: 'Oldja meg a valós számok halmazán a $\\lg x + \\lg(x - 3) = 1$ egyenletet!',
    figure: <ExtraneousRootTrap />,
    steps: [
      {
        text: '**1. Értelmezési tartomány (eredetiből!):** $x > 0$ és $x - 3 > 0 \\implies x > 3$.',
      },
      {
        text: '**2. Összevonás szorzattá:** $\\lg(x(x - 3)) = 1$. (Figyelem: ez bővíti az ÉT-t, következményegyenlet!)',
      },
      {
        text: '**3. Definíció és másodfokú egyenlet:** $x(x - 3) = 10^1 = 10 \\implies x^2 - 3x - 10 = 0 \\implies (x - 5)(x + 2) = 0$. Gyökök: $x_1 = 5$, $x_2 = -2$.',
      },
      {
        text: '**4. Szűrés és ellenőrzés:** $x_2 = -2$ nem eleme az $x > 3$ tartománynak (hamis gyök). $x_1 = 5$ esetén: $\\lg 5 + \\lg 2 = \\lg 10 = 1$ (igaz).',
      },
    ],
    answer: '$x = 5$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Új ismeretlen bevezetése másodfokú logaritmusos egyenletnél',
    difficulty: 2,
    basedOn: 'Másodfokúra vezető egyenletek: új ismeretlen bevezetése',
    problem: 'Oldja meg a valós számok halmazán a $\\log_2^2 x - 3\\log_2 x - 4 = 0$ egyenletet!',
    figure: <LogSubstitutionBox />,
    steps: [
      {
        text: '**1. Kikötés:** $x > 0$.',
      },
      {
        text: '**2. Új ismeretlen:** Legyen $u = \\log_2 x$ ($u \\in \\mathbb{R}$, lehet negatív is!). Az egyenlet: $u^2 - 3u - 4 = 0$.',
      },
      {
        text: '**3. Megoldás $u$-ra:** $(u - 4)(u + 1) = 0 \\implies u_1 = 4$ és $u_2 = -1$.',
      },
      {
        text: '**4. Visszaírás és ellenőrzés:** $\\log_2 x_1 = 4 \\implies x_1 = 2^4 = 16$; $\\log_2 x_2 = -1 \\implies x_2 = 2^{-1} = \\dfrac{1}{2}$. Ellenőrzés: $x = 16$-ra $4^2 - 3 \\cdot 4 - 4 = 0$; $x = \\dfrac{1}{2}$-re $(-1)^2 - 3(-1) - 4 = 1 + 3 - 4 = 0$ (mindkettő igaz!).',
      },
    ],
    answer: '$x_1 = 16$ és $x_2 = \\dfrac{1}{2}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Különböző alapok: közös alapra hozás alapváltással',
    difficulty: 3,
    basedOn: 'Különböző alapú logaritmusok: alapváltás',
    problem: 'Oldja meg a valós számok halmazán a $\\log_2 x + \\log_4 x + \\log_8 x = 11$ egyenletet!',
    figure: <BaseChangeDiagram />,
    steps: [
      {
        text: '**1. Kikötés:** $x > 0$.',
      },
      {
        text: '**2. Áttérés $2$-es alapra:** Mivel $4 = 2^2$ és $8 = 2^3$, a hatványalap szabályával $\\log_4 x = \\dfrac{1}{2}\\log_2 x$ és $\\log_8 x = \\dfrac{1}{3}\\log_2 x$.',
      },
      {
        text: '**3. Összevonás:** $\\left(1 + \\dfrac{1}{2} + \\dfrac{1}{3}\\right)\\log_2 x = 11 \\implies \\dfrac{11}{6}\\log_2 x = 11 \\implies \\log_2 x = 6$.',
      },
      {
        text: '**4. Definíció és ellenőrzés:** $x = 2^6 = 64 > 0$. Eredetiben: $\\log_2 64 + \\log_4 64 + \\log_8 64 = 6 + 3 + 2 = 11$ (igaz).',
      },
    ],
    answer: '$x = 64$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Csökkenő alapú logaritmusos egyenlőtlenség',
    difficulty: 2,
    basedOn: 'Logaritmusos egyenlőtlenségek: növekvő és csökkenő eset',
    problem: 'Oldja meg a valós számok halmazán a $\\log_{1/3}(2x - 1) \\ge -2$ egyenlőtlenséget!',
    figure: <LogInequalityMonotonicity />,
    steps: [
      {
        text: '**1. Értelmezési tartomány:** $2x - 1 > 0 \\implies x > \\dfrac{1}{2}$.',
      },
      {
        text: '**2. Irányváltás ($0 < \\dfrac{1}{3} < 1$):** Mivel az alap $0$ és $1$ közötti, a relációjel **megfordul**: $2x - 1 \\le \\left(\\dfrac{1}{3}\\right)^{-2} = 9$.',
      },
      {
        text: '**3. Rendezés:** $2x \\le 10 \\implies x \\le 5$.',
      },
      {
        text: '**4. Metszet az értelmezési tartománnyal és próba:** $x > \\dfrac{1}{2}$ és $x \\le 5$ közös része $x \\in \\left]\\dfrac{1}{2};\\ 5\\right]$. Próba $x = 1$: $\\log_{1/3} 1 = 0 \\ge -2$ (igaz); $x = 5$: $\\log_{1/3} 9 = -2 \\ge -2$ (igaz).',
      },
    ],
    answer: '$x \\in \\left]\\dfrac{1}{2};\\ 5\\right]$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Ismeretlen a logaritmus alapjában',
    difficulty: 3,
    basedOn: 'Ismeretlen a logaritmus alapjában',
    problem: 'Oldja meg a valós számok halmazán a $\\log_{x - 1}(x + 5) = 2$ egyenletet!',
    steps: [
      {
        text: '**1. Hármas kikötés:** Az alapra $x - 1 > 0 \\implies x > 1$ és $x - 1 \\ne 1 \\implies x \\ne 2$; az argumentumra $x + 5 > 0 \\implies x > -5$. Közös értelmezési tartomány: $x > 1$ és $x \\ne 2$.',
      },
      {
        text: '**2. Definíció alkalmazása:** $(x - 1)^2 = x + 5 \\implies x^2 - 2x + 1 = x + 5 \\implies x^2 - 3x - 4 = 0$.',
      },
      {
        text: '**3. Gyökök:** $(x - 4)(x + 1) = 0 \\implies x_1 = 4$ és $x_2 = -1$.',
      },
      {
        text: '**4. Szűrés és ellenőrzés:** $x_2 = -1$ kiesik ($-1 < 1$). $x_1 = 4$ megfelel ($4 > 1, 4 \\ne 2$). Eredetiben: $\\log_{4 - 1}(4 + 5) = \\log_3 9 = 2$ (igaz).',
      },
    ],
    answer: '$x = 4$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Logaritmus a kitevőben: mindkét oldal logaritmálása',
    difficulty: 3,
    basedOn: 'Vegyes és paraméteres logaritmusos feladatok',
    problem: 'Oldja meg a valós számok halmazán az $x^{\\lg x} = 100x$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötés:** $x > 0$ (így mindkét oldal szigorúan pozitív).',
      },
      {
        text: '**2. Mindkét oldal 10-es alapú logaritmusa:** $\\lg\\!\\left(x^{\\lg x}\\right) = \\lg(100x) \\implies (\\lg x) \\cdot (\\lg x) = \\lg 100 + \\lg x \\implies \\lg^2 x = 2 + \\lg x$.',
      },
      {
        text: '**3. Új ismeretlen ($u = \\lg x$):** $u^2 - u - 2 = 0 \\implies (u - 2)(u + 1) = 0 \\implies u_1 = 2$ és $u_2 = -1$.',
      },
      {
        text: '**4. Visszaírás és ellenőrzés:** $x_1 = 10^2 = 100$ és $x_2 = 10^{-1} = 0{,}1$. Ellenőrzés: $100^{\\lg 100} = 100^2 = 10\\,000 = 100 \\cdot 100$ (igaz); $0{,}1^{\\lg 0{,}1} = 0{,}1^{-1} = 10 = 100 \\cdot 0{,}1$ (igaz).',
      },
    ],
    answer: '$x_1 = 100$ és $x_2 = 0{,}1$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Értelmezési tartomány elfelejtése összevonás előtt',
    wrong: '$\\lg x + \\lg(x - 3) = 1 \\implies \\lg(x^2 - 3x) = 1 \\implies x^2 - 3x - 10 = 0 \\implies x_1 = 5,\\ x_2 = -2$ (mindkettőt elfogadja).',
    why: 'A két logaritmus összevonása szorzattá bővíti az értelmezési tartományt: az $x_2 = -2$ esetén $(-2)(-5) = 10 > 0$, de az **eredeti** egyenletben $\\lg(-2)$ és $\\lg(-5)$ nem létezik!',
    right: 'Írd fel a kikötést az **eredeti** egyenletből ($x > 0$ és $x > 3 \\Rightarrow x > 3$), és a végén vesd el a hamis gyököt: egyetlen megoldás $x = 5$.',
  },
  {
    type: 'mistake',
    title: 'Negatív jobb oldal miatti téves „nincs megoldás” válasz',
    wrong: '$\\lg x = -2 \\implies$ „nincs megoldás, mert a logaritmus nem lehet negatív”.',
    why: 'A logaritmus **argumentuma** ($x$) nem lehet negatív, magának a logaritmusnak az **értéke** viszont bármely valós szám ($\\mathbb{R}$) lehet — az $1$-nél kisebb pozitív számok logaritmusa (ha $a > 1$) éppen negatív!',
    right: 'Definíció szerint $\\lg x = -2 \\iff x = 10^{-2} = 0{,}01 > 0$. Ellenőrzés: $\\lg(0{,}01) = -2$ (teljesen érvényes megoldás!).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Irányfordítás elmaradása 0 < a < 1 alapú egyenlőtlenségnél',
    wrong: '$\\log_{1/2}(x - 1) < 3 \\implies x - 1 < \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\implies x < 1{,}125$.',
    why: 'Mivel az alap $a = \\dfrac{1}{2} \\in ]0;\\ 1[$, a $\\log_{1/2}$ függvény **szigorúan csökkenő**, ezért a logaritmus elhagyásakor a relációjelnek meg kell fordulnia!',
    right: 'Irányfordítással: $x - 1 > \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\implies x > \\dfrac{9}{8} = 1{,}125$ (ez már automatikusan $> 1$, tehát teljesíti az $x - 1 > 0$ kikötést is).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A pozitív (> 0) kikötés lehagyása egyenlőtlenségnél',
    wrong: '$\\log_2 x < 3 \\implies x < 2^3 \\implies x < 8$, vagyis $x \\in ]-\\infty;\\ 8[$.',
    why: 'A $]-\\infty;\\ 8[$ intervallumban benne van a $0$ és az összes negatív szám is (pl. $x = -4$), amelyekre $\\log_2 x$ **nem is értelmezett**!',
    right: 'Metszet az $x > 0$ kikötéssel: $0 < x < 8$, vagyis $x \\in ]0;\\ 8[$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Negatív gyök elvesztése páros kitevő kiemelésekor',
    wrong: '$\\log_2(x^2) = 4 \\implies 2\\log_2 x = 4 \\implies \\log_2 x = 2 \\implies x = 4$ (egyedüli megoldásként).',
    why: 'Az eredeti $\\log_2(x^2)$ kifejezés $x \\ne 0$ esetén értelmezett (negatív $x$-re is!), a $2\\log_2 x$ viszont leszűkítette az értelmezési tartományt $x > 0$-ra, így elveszett az $x = -4$ gyök!',
    right: 'Használj abszolút értéket ($2\\log_2|x| = 4$) vagy közvetlenül a definíciót: $x^2 = 2^4 = 16 \\implies x_1 = 4,\\ x_2 = -4$.',
  },

  // ── 4 érettségi mintafeladat (OH pontozással) ───────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Egyszerű logaritmusos egyenlet',
    points: 4,
    problem: 'Oldja meg a valós számok halmazán a $\\log_2(3x - 5) = 3$ egyenletet!',
    steps: [
      {
        text: '**1. Értelmezési tartomány:** $3x - 5 > 0 \\implies x > \\dfrac{5}{3}$.',
      },
      {
        text: '**2. Definíció alkalmazása:** $3x - 5 = 2^3 = 8$.',
      },
      {
        text: '**3. Rendezés:** $3x = 13 \\implies x = \\dfrac{13}{3}$.',
      },
      {
        text: '**4. Ellenőrzés:** $\\dfrac{13}{3} > \\dfrac{5}{3}$, és $\\log_2\\!\\left(3 \\cdot \\dfrac{13}{3} - 5\\right) = \\log_2(13 - 5) = \\log_2 8 = 3$ (igaz).',
      },
    ],
    answer: '$x = \\dfrac{13}{3}$ (vagy $4\\dfrac{1}{3}$).',
    scoring: [
      'A logaritmus definíciójának helyes alkalmazása ($3x - 5 = 2^3$): **2 pont**',
      'Az egyenlet helyes megoldása ($x = \\dfrac{13}{3}$): **1 pont**',
      'Kikötés ($3x - 5 > 0$) vagy visszahelyettesítéses ellenőrzés: **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Azonos alapú egyenlet és pH-számítás',
    points: 12,
    problem: `a) Oldja meg a valós számok halmazán a $\\log_3(x^2 - 3x) = \\log_3(2x - 4)$ egyenletet! *(6 pont)*

b) Egy vizes oldat kémhatását a $\\text{pH} = -\\lg c$ képlet adja meg, ahol $c$ a hidrogénion-koncentráció ($\\text{mol/dm}^3$-ben). Egy citromlé $\\text{pH}$-ja $3$. Határozza meg a citromlé $c$ hidrogénion-koncentrációját! Ezután a citromlevet vízzel úgy hígítják, hogy a hidrogénion-koncentráció az eredeti érték $\\dfrac{1}{100}$ részére csökken. Mennyi lesz a hígított oldat $\\text{pH}$-ja? *(6 pont)*`,
    steps: [
      {
        text: '**a) 1. Kikötések:** $x^2 - 3x > 0$ és $2x - 4 > 0 \\implies x > 2$ (ha $x > 2$, akkor $x^2 - 3x > 0$-hoz még $x > 3$ kell, mert $x(x - 3) > 0$).',
      },
      {
        text: '**a) 2. Azonos alap elhagyása:** $x^2 - 3x = 2x - 4 \\implies x^2 - 5x + 4 = 0 \\implies (x - 4)(x - 1) = 0$. Gyökök: $x_1 = 4$, $x_2 = 1$.',
      },
      {
        text: '**a) 3. Ellenőrzés:** $x_2 = 1$ hamis gyök, mert $2 \\cdot 1 - 4 = -2 < 0$ (és $1 - 3 = -2 < 0$). $x_1 = 4$ esetén $\\log_3(16 - 12) = \\log_3 4$ és $\\log_3(8 - 4) = \\log_3 4$ (igaz).',
      },
      {
        text: '**b) 1. Eredeti koncentráció:** $3 = -\\lg c \\implies \\lg c = -3 \\implies c = 10^{-3} = 0{,}001\\ \\text{mol/dm}^3$.',
      },
      {
        text: '**b) 2. Hígított oldat:** $c_{\\text{új}} = \\dfrac{10^{-3}}{100} = 10^{-3} \\cdot 10^{-2} = 10^{-5}\\ \\text{mol/dm}^3$.',
      },
      {
        text: '**b) 3. Új pH:** $\\text{pH}_{\\text{új}} = -\\lg(10^{-5}) = -(-5) = 5$.',
      },
    ],
    answer: 'a) $x = 4$. b) $c = 10^{-3}\\ \\text{mol/dm}^3$, a hígított oldat $\\text{pH}$-ja $5$.',
    scoring: [
      'a) Kikötések felírása vagy visszahelyettesítéses ellenőrzés és hamis gyök kizárása: **2 pont**',
      'a) Az $x^2 - 5x + 4 = 0$ másodfokú egyenlet felírása: **2 pont**',
      'a) A gyökök ($4$ és $1$) kiszámítása és a végső válasz ($x = 4$): **2 pont**',
      'b) $c = 10^{-3}\\ \\text{mol/dm}^3$ meghatározása: **3 pont**',
      'b) A hígított koncentráció ($10^{-5}$) és az új $\\text{pH} = 5$ kiszámítása: **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Összevonásos egyenlet és csökkenő egyenlőtlenség',
    points: 14,
    problem: `Oldja meg a valós számok halmazán az alábbi egyenletet és egyenlőtlenséget!

a) $\\log_2(x - 1) + \\log_2(x - 3) = 3$ *(7 pont)*

b) $\\log_{1/2}(2x - 4) > -3$ *(7 pont)*`,
    steps: [
      {
        text: '**a) 1. Értelmezési tartomány:** $x - 1 > 0$ és $x - 3 > 0 \\implies x > 3$.',
      },
      {
        text: '**a) 2. Összevonás és definíció:** $\\log_2((x - 1)(x - 3)) = 3 \\implies (x - 1)(x - 3) = 2^3 = 8$.',
      },
      {
        text: '**a) 3. Másodfokú egyenlet:** $x^2 - 4x + 3 = 8 \\implies x^2 - 4x - 5 = 0 \\implies (x - 5)(x + 1) = 0$. Gyökök: $x_1 = 5$, $x_2 = -1$.',
      },
      {
        text: '**a) 4. Szűrés és ellenőrzés:** $x_2 = -1$ kiesik ($-1 \\ngtr 3$). $x_1 = 5$-re: $\\log_2 4 + \\log_2 2 = 2 + 1 = 3$ (igaz).',
      },
      {
        text: '**b) 1. Értelmezési tartomány:** $2x - 4 > 0 \\implies x > 2$.',
      },
      {
        text: '**b) 2. Irányfordítás ($0 < \\dfrac{1}{2} < 1$):** $2x - 4 < \\left(\\dfrac{1}{2}\\right)^{-3} = 8 \\implies 2x < 12 \\implies x < 6$.',
      },
      {
        text: '**b) 3. Metszet és próba:** $x > 2$ és $x < 6$ közös része $x \\in ]2;\\ 6[$. Próba $x = 3$: $\\log_{1/2} 2 = -1 > -3$ (igaz).',
      },
    ],
    answer: 'a) $x = 5$. b) $x \\in ]2;\\ 6[$.',
    scoring: [
      'a) Értelmezési tartomány ($x > 3$): **1 pont**',
      'a) Azonosság alkalmazása és $(x - 1)(x - 3) = 8$ felírása: **2 pont**',
      'a) Másodfokú egyenlet megoldása ($x_1 = 5, x_2 = -1$): **2 pont**',
      'a) Hamis gyök elvetése és ellenőrzés ($x = 5$): **2 pont**',
      'b) Értelmezési tartomány ($x > 2$): **2 pont**',
      'b) Helyes irányfordítás ($2x - 4 < 8$) és $x < 6$: **3 pont**',
      'b) Metszetképzés és végső intervallum ($]2;\\ 6[$): **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Alapváltás és másodfokú logaritmusos egyenlőtlenség',
    points: 16,
    problem: `Oldja meg a valós számok halmazán az alábbi feladatokat!

a) $\\log_3 x + \\log_9 x = \\dfrac{3}{2}$ *(6 pont)*

b) $\\log_2^2 x - 5\\log_2 x + 6 \\le 0$ *(10 pont)*`,
    steps: [
      {
        text: '**a) 1. Kikötés és alapváltás:** $x > 0$. Mivel $9 = 3^2$, $\\log_9 x = \\dfrac{1}{2}\\log_3 x$.',
      },
      {
        text: '**a) 2. Megoldás és ellenőrzés:** $\\left(1 + \\dfrac{1}{2}\\right)\\log_3 x = \\dfrac{3}{2} \\implies \\dfrac{3}{2}\\log_3 x = \\dfrac{3}{2} \\implies \\log_3 x = 1 \\implies x = 3$. Ellenőrzés: $\\log_3 3 + \\log_9 3 = 1 + \\dfrac{1}{2} = \\dfrac{3}{2}$ (igaz).',
      },
      {
        text: '**b) 1. Kikötés és új ismeretlen:** $x > 0$. Legyen $u = \\log_2 x$ ($u \\in \\mathbb{R}$). Az egyenlőtlenség: $u^2 - 5u + 6 \\le 0$.',
      },
      {
        text: '**b) 2. Másodfokú egyenlőtlenség megoldása $u$-ra:** $(u - 2)(u - 3) \\le 0$. Felfelé nyíló parabola, így $2 \\le u \\le 3$.',
      },
      {
        text: '**b) 3. Visszaírás ($a = 2 > 1$, növekvő, jel marad):** $2 \\le \\log_2 x \\le 3 \\iff 2^2 \\le x \\le 2^3 \\iff 4 \\le x \\le 8$.',
      },
      {
        text: '**b) 4. Kikötés és próba:** A $[4;\\ 8]$ intervallum minden eleme pozitív. Próba $x = 4$: $2^2 - 10 + 6 = 0 \\le 0$; $x = 8$: $3^2 - 15 + 6 = 0 \\le 0$; $x = 2$: $1 - 5 + 6 = 2 \\nleq 0$.',
      },
    ],
    answer: 'a) $x = 3$. b) $x \\in [4;\\ 8]$.',
    scoring: [
      'a) Kikötés ($x > 0$) és $\\log_9 x = \\dfrac{1}{2}\\log_3 x$ átírás: **3 pont**',
      'a) $\\log_3 x = 1 \\implies x = 3$ és ellenőrzés: **3 pont**',
      'b) Kikötés ($x > 0$) és $u = \\log_2 x$ bevezetése: **2 pont**',
      'b) $u^2 - 5u + 6 \\le 0$ megoldása ($2 \\le u \\le 3$): **4 pont**',
      'b) Visszaírás $x$-re ($2 \\le \\log_2 x \\le 3 \\iff 4 \\le x \\le 8$) és végső válasz ($[4;\\ 8]$): **4 pont**',
    ],
  },
];
