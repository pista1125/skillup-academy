import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CommonDenominatorLcm,
  CompoundFractionMethods,
  DivisionReciprocalDomain,
  DomainNumberLine,
  OppositeFactorsTrick,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 5.3 Algebrai törtek – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const algebraiTortekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Értelmezési tartomány másodfokú nevezővel',
    difficulty: 1,
    basedOn: 'Mi az algebrai tört, és mi az értelmezési tartománya?',
    problem: 'Határozza meg a $\\dfrac{2x + 5}{x^2 - x - 6}$ algebrai tört értelmezési tartományát a valós számok halmazán!',
    figure: (
      <DomainNumberLine
        from={-4}
        to={5}
        excluded={[
          { value: -2, label: '−2' },
          { value: 3, label: '3' },
        ]}
        title="A kizárt értékek a számegyenesen"
      />
    ),
    steps: [
      {
        text: 'A tört akkor értelmezett, ha a nevező nem egyenlő $0$-val: $x^2 - x - 6 \\ne 0$. (A számlálóra nincs kikötés.)',
      },
      {
        text: 'Alakítsuk szorzattá a nevezőt (olyan két számot keresünk, amelyek szorzata $-6$, összege $-1$): $(x - 3)(x + 2) \\ne 0$.',
      },
      {
        text: 'Egy szorzat akkor $0$, ha valamelyik tényezője $0$: $x - 3 = 0 \\Rightarrow x = 3$, illetve $x + 2 = 0 \\Rightarrow x = -2$. Ezt a két számot zárjuk ki.',
      },
    ],
    answer: 'Az értelmezési tartomány: $D = \\mathbb{R} \\setminus \\{-2;\\ 3\\}$ (vagyis $x \\ne -2$ és $x \\ne 3$).',
  },
  {
    type: 'example',
    title: 'Egyszerűsítés kiemeléssel (ne egyszerűsíts tagonként!)',
    difficulty: 1,
    basedOn: 'Egyszerűsítés: csak szorzattal, összeggel SOHA!',
    problem: 'Egyszerűsítse a $\\dfrac{6x^2 + 9x}{3x}$ algebrai törtet, és adja meg a kikötést!',
    steps: [
      {
        text: '**1. Kikötés:** A nevező $3x \\ne 0$, vagyis $x \\ne 0$.',
      },
      {
        text: '**2. Szorzattá alakítás:** A számlálóban még összeg van, ezért nem húzhatjuk ki a $3x$-et csak az egyik tagból! Emeljünk ki $3x$-et: $6x^2 + 9x = 3x(2x + 3)$.',
      },
      {
        text: '**3. Egyszerűsítés:** Most már mindkét helyen szorzótényező a $3x$: $\\dfrac{3x(2x + 3)}{3x} = 2x + 3$.',
      },
      {
        text: '**Ellenőrzés ($x = 2$):** Kiinduló: $\\dfrac{6 \\cdot 4 + 9 \\cdot 2}{3 \\cdot 2} = \\dfrac{42}{6} = 7$. Végeredmény: $2 \\cdot 2 + 3 = 7$. Egyezik!',
      },
    ],
    answer: '$2x + 3$, ahol $x \\ne 0$.',
  },
  {
    type: 'example',
    title: 'Egyszerűsítés három lépésben (nevezetes azonosság + kiemelés)',
    difficulty: 1,
    basedOn: 'Az egyszerűsítés három lépése',
    problem: 'Egyszerűsítse a $\\dfrac{x^2 - 16}{x^2 + 4x}$ algebrai törtet az értelmezési tartomány megadásával!',
    steps: [
      {
        text: '**1. Kikötés:** Bontsuk szorzattá a nevezőt: $x^2 + 4x = x(x + 4) \\ne 0 \\Rightarrow x \\ne 0$ és $x \\ne -4$.',
      },
      {
        text: '**2. Szorzattá alakítás:** A számláló két négyzet különbsége: $x^2 - 16 = (x - 4)(x + 4)$.',
      },
      {
        text: '**3. Egyszerűsítés:** $\\dfrac{(x - 4)(x + 4)}{x(x + 4)} = \\dfrac{x - 4}{x}$ (az $(x + 4) \\ne 0$ közös tényezővel osztottunk).',
      },
      {
        text: '**Ellenőrzés ($x = 2$):** Kiinduló: $\\dfrac{4 - 16}{4 + 8} = \\dfrac{-12}{12} = -1$. Végeredmény: $\\dfrac{2 - 4}{2} = -1$.',
      },
    ],
    answer: '$\\dfrac{x - 4}{x}$, ahol $x \\ne 0$ és $x \\ne -4$.',
  },
  {
    type: 'example',
    title: 'Másodfokú polinomok szorzattá alakítása',
    difficulty: 2,
    basedOn: 'Szorzattá alakítás az egyszerűsítésben',
    problem: 'Egyszerűsítse a $\\dfrac{x^2 - 5x + 6}{x^2 - 4x + 4}$ algebrai törtet! Adja meg az értelmezési tartományt!',
    steps: [
      {
        text: '**1. Nevező és kikötés:** A nevező teljes négyzet: $x^2 - 4x + 4 = (x - 2)^2$. Ez akkor $0$, ha $x = 2$, tehát a kikötés $x \\ne 2$.',
      },
      {
        text: '**2. Számláló szorzattá alakítása:** Mivel a nevezőben $(x - 2)$ van, nézzük meg, $x = 2$ gyöke-e a számlálónak: $2^2 - 5 \\cdot 2 + 6 = 0$ — igen! Viète-formulákkal: $x^2 - 5x + 6 = (x - 2)(x - 3)$.',
      },
      {
        text: '**3. Egyszerűsítés:** $\\dfrac{(x - 2)(x - 3)}{(x - 2)^2} = \\dfrac{x - 3}{x - 2}$.',
      },
      {
        text: '**Ellenőrzés ($x = 5$):** Kiinduló: $\\dfrac{25 - 25 + 6}{25 - 20 + 4} = \\dfrac{6}{9} = \\dfrac{2}{3}$. Végeredmény: $\\dfrac{5 - 3}{5 - 2} = \\dfrac{2}{3}$.',
      },
    ],
    answer: '$\\dfrac{x - 3}{x - 2}$, ahol $x \\ne 2$.',
  },
  {
    type: 'example',
    title: 'Egyszerűsítés ellentett tényezőkkel',
    difficulty: 2,
    basedOn: 'Ellentett tényezők trükkje',
    problem: 'Egyszerűsítse a $\\dfrac{2x - 8}{16 - x^2}$ kifejezést, és adja meg a kikötéseket!',
    figure: <OppositeFactorsTrick />,
    steps: [
      {
        text: '**1. Kikötés:** $16 - x^2 = (4 - x)(4 + x) \\ne 0 \\Rightarrow x \\ne 4$ és $x \\ne -4$.',
      },
      {
        text: '**2. Szorzattá alakítás:** Felül $2(x - 4)$, alul $(4 - x)(4 + x)$.',
      },
      {
        text: '**3. Ellentett tényezők:** Mivel $x - 4 = -(4 - x)$, írjuk át: $\\dfrac{-2(4 - x)}{(4 - x)(4 + x)} = -\\dfrac{2}{x + 4}$.',
      },
      {
        text: '**Ellenőrzés ($x = 2$):** Kiinduló: $\\dfrac{4 - 8}{16 - 4} = \\dfrac{-4}{12} = -\\dfrac{1}{3}$. Végeredmény: $-\\dfrac{2}{2 + 4} = -\\dfrac{1}{3}$.',
      },
    ],
    answer: '$-\\dfrac{2}{x + 4}$, ahol $x \\ne 4$ és $x \\ne -4$.',
  },
  {
    type: 'example',
    title: 'Helyettesítési érték nagy számmal',
    difficulty: 2,
    basedOn: 'Helyettesítési érték és gyors ellenőrzés',
    problem: 'Számítsa ki a $\\dfrac{x^2 - 6x + 9}{x^2 - 9}$ kifejezés pontos értékét, ha $x = 2027$!',
    steps: [
      {
        text: '**Kikötés:** $x^2 - 9 \\ne 0 \\Rightarrow x \\ne 3$ és $x \\ne -3$. Mivel $2027$ nem egyezik ezekkel, a kifejezés értelmezett.',
      },
      {
        text: '**Egyszerűsítés:** A számláló $(x - 3)^2$, a nevező $(x - 3)(x + 3)$, így $\\dfrac{(x - 3)^2}{(x - 3)(x + 3)} = \\dfrac{x - 3}{x + 3}$.',
      },
      {
        text: '**Behelyettesítés:** $x = 2027$ esetén $\\dfrac{2027 - 3}{2027 + 3} = \\dfrac{2024}{2030} = \\dfrac{1012}{1015}$. (A 2027 négyzetre emelése nélkül, fejben kijött!)',
      },
    ],
    answer: '$\\dfrac{1012}{1015}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Algebrai törtek osztása három kikötéssel',
    difficulty: 2,
    basedOn: 'Algebrai törtek szorzása és osztása',
    problem: 'Végezze el az osztást, egyszerűsítse az eredményt, és adja meg az értelmezési tartományt: $\\dfrac{x^2 - 9}{x^2 - 4x + 4} : \\dfrac{x + 3}{x - 2}$!',
    figure: <DivisionReciprocalDomain />,
    steps: [
      {
        text: '**1. Három kikötés:** Az első nevező $(x - 2)^2 \\ne 0 \\Rightarrow x \\ne 2$; a második nevező $x - 2 \\ne 0 \\Rightarrow x \\ne 2$; ÉS a második tört számlálója $x + 3 \\ne 0 \\Rightarrow x \\ne -3$. Tehát $x \\ne 2$ és $x \\ne -3$.',
      },
      {
        text: '**2. Szorzás a reciprokkal és tényezőkre bontás:** $\\dfrac{(x - 3)(x + 3)}{(x - 2)^2} \\cdot \\dfrac{x - 2}{x + 3}$.',
      },
      {
        text: '**3. Egyszerűsítés:** Kihúzzuk az $(x + 3)$ tényezőt és egy darab $(x - 2)$ tényezőt: $\\dfrac{x - 3}{x - 2}$.',
      },
      {
        text: '**Ellenőrzés ($x = 5$):** Kiinduló: $\\dfrac{16}{9} : \\dfrac{8}{3} = \\dfrac{16}{9} \\cdot \\dfrac{3}{8} = \\dfrac{2}{3}$. Végeredmény: $\\dfrac{5 - 3}{5 - 2} = \\dfrac{2}{3}$.',
      },
    ],
    answer: '$\\dfrac{x - 3}{x - 2}$, ahol $x \\ne 2$ és $x \\ne -3$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Összeadás közös nevező (LKKT) keresésével',
    difficulty: 2,
    basedOn: 'Közös nevező (LKKT) megtalálása',
    problem: 'Adja össze a két törtet: $\\dfrac{3}{x^2 - 1} + \\dfrac{2}{x^2 + x}$! Adja meg a kikötéseket!',
    figure: <CommonDenominatorLcm />,
    steps: [
      {
        text: '**1. Nevezők bontása és kikötés:** $x^2 - 1 = (x - 1)(x + 1)$ és $x^2 + x = x(x + 1)$. Kikötés: $x \\ne 0,\\ x \\ne 1,\\ x \\ne -1$.',
      },
      {
        text: '**2. Közös nevező (LKKT):** A közös $(x + 1)$ tényezőt egyszer vesszük: $L = x(x - 1)(x + 1)$. Az első tört bővítője $x$, a másodiké $(x - 1)$.',
      },
      {
        text: '**3. Összeadás:** $\\dfrac{3x + 2(x - 1)}{x(x - 1)(x + 1)} = \\dfrac{3x + 2x - 2}{x(x - 1)(x + 1)} = \\dfrac{5x - 2}{x(x - 1)(x + 1)}$. Tovább nem egyszerűsíthető.',
      },
      {
        text: '**Ellenőrzés ($x = 2$):** $\\dfrac{3}{3} + \\dfrac{2}{6} = 1 + \\dfrac{1}{3} = \\dfrac{4}{3}$; végeredmény: $\\dfrac{10 - 2}{2 \\cdot 1 \\cdot 3} = \\dfrac{8}{6} = \\dfrac{4}{3}$.',
      },
    ],
    answer: '$\\dfrac{5x - 2}{x(x - 1)(x + 1)}$, ahol $x \\ne 0,\\ x \\ne 1,\\ x \\ne -1$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Kivonás eltérő nevezővel és zárójeles előjelváltással',
    difficulty: 2,
    basedOn: 'Algebrai törtek összeadása és kivonása',
    problem: 'Végezze el a kivonást: $\\dfrac{x + 2}{x - 3} - \\dfrac{x^2 + 3}{x^2 - 9}$! Adja meg a kikötést!',
    steps: [
      {
        text: '**1. Kikötés és LKKT:** $x^2 - 9 = (x - 3)(x + 3)$, tehát $x \\ne 3$ és $x \\ne -3$. A közös nevező $(x - 3)(x + 3)$, így csak az első törtet kell $(x + 3)$-mal bővíteni.',
      },
      {
        text: '**2. Egy törtvonalra írás (ZÁRÓJELLEL!):** $\\dfrac{(x + 2)(x + 3) - (x^2 + 3)}{(x - 3)(x + 3)}$.',
      },
      {
        text: '**3. Zárójelfelbontás:** $\\dfrac{(x^2 + 5x + 6) - x^2 - 3}{(x - 3)(x + 3)} = \\dfrac{5x + 3}{(x - 3)(x + 3)}$.',
      },
      {
        text: '**Ellenőrzés ($x = 4$):** $\\dfrac{6}{1} - \\dfrac{19}{7} = \\dfrac{23}{7}$; végeredmény: $\\dfrac{20 + 3}{1 \\cdot 7} = \\dfrac{23}{7}$.',
      },
    ],
    answer: '$\\dfrac{5x + 3}{(x - 3)(x + 3)}$, ahol $x \\ne 3$ és $x \\ne -3$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Emeletes tört egyszerűsítése bővítéssel',
    difficulty: 3,
    basedOn: 'Összetett (emeletes) törtek egyszerűsítése',
    problem: 'Egyszerűsítse a $\\dfrac{\\frac{1}{a} - \\frac{1}{b}}{\\frac{1}{a^2} - \\frac{1}{b^2}}$ emeletes törtet! Adja meg a kikötéseket!',
    figure: <CompoundFractionMethods />,
    steps: [
      {
        text: '**1. Kikötések:** A belső nevezők miatt $a \\ne 0$ és $b \\ne 0$. A főnevező $\\frac{1}{a^2} - \\frac{1}{b^2} \\ne 0 \\Rightarrow a^2 \\ne b^2 \\Rightarrow a \\ne b$ és $a \\ne -b$.',
      },
      {
        text: '**2. Bővítés a belső nevezők LKKT-jával ($a^2 b^2$):** Szorozzunk meg minden tagot $a^2 b^2$-nel: $\\dfrac{a^2 b^2 \\cdot \\frac{1}{a} - a^2 b^2 \\cdot \\frac{1}{b}}{a^2 b^2 \\cdot \\frac{1}{a^2} - a^2 b^2 \\cdot \\frac{1}{b^2}} = \\dfrac{ab^2 - a^2 b}{b^2 - a^2}$.',
      },
      {
        text: '**3. Szorzattá alakítás és egyszerűsítés:** $\\dfrac{ab(b - a)}{(b - a)(b + a)} = \\dfrac{ab}{a + b}$.',
      },
      {
        text: '**Ellenőrzés ($a = 2, b = 3$):** $\\dfrac{\\frac{1}{2} - \\frac{1}{3}}{\\frac{1}{4} - \\frac{1}{9}} = \\dfrac{\\frac{1}{6}}{\\frac{5}{36}} = \\dfrac{6}{5}$; végeredmény: $\\dfrac{2 \\cdot 3}{2 + 3} = \\dfrac{6}{5}$.',
      },
    ],
    answer: '$\\dfrac{ab}{a + b}$, ahol $a \\ne 0,\\ b \\ne 0,\\ a \\ne b,\\ a \\ne -b$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Mikor vesz fel egész értéket az algebrai tört?',
    difficulty: 3,
    basedOn: 'Paraméteres és feltételes törtes feladatok',
    problem: 'Határozza meg az összes olyan $n$ egész számot, amelyre a $\\dfrac{3n + 11}{n + 2}$ tört értéke egész szám!',
    steps: [
      {
        text: '**1. Kikötés:** $n \\ne -2$.',
      },
      {
        text: '**2. Egész rész leválasztása:** Alakítsuk át a számlálót úgy, hogy kiemelhető legyen belőle $(n + 2)$: $3n + 11 = 3(n + 2) + 5$. Így $\\dfrac{3n + 11}{n + 2} = 3 + \\dfrac{5}{n + 2}$.',
      },
      {
        text: '**3. Oszthatósági feltétel:** A $3$ egész, tehát a kifejezés pontosan akkor egész, ha $n + 2$ osztója az $5$-nek (a negatív osztókat is beleértve!): $n + 2 \\in \\{-5;\\ -1;\\ 1;\\ 5\\}$.',
      },
      {
        text: '**4. Megoldások:** Vonjunk ki $2$-t minden értékből: $n \\in \\{-7;\\ -3;\\ -1;\\ 3\\}$. Ellenőrzés: a tört értékei rendre $2;\\ -2;\\ 8;\\ 4$ — mind egész!',
      },
    ],
    answer: '$n \\in \\{-7;\\ -3;\\ -1;\\ 3\\}$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Tagonkénti egyszerűsítés összegből',
    wrong: '$\\dfrac{x + 2}{x} = 2$ (a két $x$-et egyszerűen „kihúztuk”).',
    why: 'A számlálóban **összeadás** van, nem szorzás! Az $x$ nem közös szorzótényezője a teljes számlálónak. Próba $x = 1$-re: $\\dfrac{1 + 2}{1} = 3 \\ne 2$.',
    right: 'Összegből csak akkor egyszerűsíthetsz, ha előbb **kiemeléssel** szorzattá alakítod. Itt a tört tovább nem egyszerűsíthető, legfeljebb szétszedhető: $\\dfrac{x + 2}{x} = 1 + \\dfrac{2}{x}$ ($x \\ne 0$).',
  },
  {
    type: 'mistake',
    title: 'Kikötés csak az egyszerűsítés után',
    wrong: '$\\dfrac{x^2 - 9}{x - 3} = \\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$, tehát minden valós $x$-re értelmezett.',
    why: 'A két kifejezés csak ott egyenlő, ahol az **eredeti** tört is értelmezett! $x = 3$ esetén az eredeti tört $\\frac{0}{0}$, ami nem létezik.',
    right: 'A kikötést **mindig a kiinduló nevezőből** írjuk fel: $x \\ne 3$. Így a helyes válasz: $x + 3$, ahol $x \\ne 3$.',
  },
  {
    type: 'mistake',
    title: 'Ellentett tényezők hányadosa +1-nek véve −1 helyett',
    wrong: '$\\dfrac{x - 5}{5 - x} = 1$.',
    why: 'A kivonás **nem felcserélhető**: $x - 5$ és $5 - x$ egymás ellentettjei, nem egyenlők! Próba $x = 6$-ra: $\\dfrac{6 - 5}{5 - 6} = \\dfrac{1}{-1} = -1$.',
    right: 'Emelj ki $(-1)$-et az egyikből: $\\dfrac{x - 5}{5 - x} = \\dfrac{-(5 - x)}{5 - x} = -1$ ($x \\ne 5$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Törtvonal előtti mínusz elrontása kivonásnál',
    wrong: '$\\dfrac{3x + 1}{x + 2} - \\dfrac{x - 4}{x + 2} = \\dfrac{3x + 1 - x - 4}{x + 2} = \\dfrac{2x - 3}{x + 2}$.',
    why: 'A törtvonal előtti mínuszjel a második tört **teljes számlálójára** vonatkozik, nem csak az első tagjára! A $-4$ előjele kimaradt a váltásból.',
    right: 'Tegyél **zárójelet** a második számláló köré: $\\dfrac{(3x + 1) - (x - 4)}{x + 2} = \\dfrac{3x + 1 - x + 4}{x + 2} = \\dfrac{2x + 5}{x + 2}$ ($x \\ne -2$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Osztásnál az osztó számlálójának kizárása elmarad',
    wrong: 'A $\\dfrac{x + 1}{x - 2} : \\dfrac{x - 5}{x + 3}$ osztásnál csak a két nevezőre írunk kikötést: $x \\ne 2$ és $x \\ne -3$.',
    why: 'Ha $x = 5$, akkor a második tört $\\dfrac{5 - 5}{5 + 3} = 0$, tehát **nullával osztanánk**, ami tilos! A reciprokba átfordítva az $(x - 5)$ a nevezőbe kerül.',
    right: 'Osztásnál **mindhárom** kifejezésre kell kikötés: $x - 2 \\ne 0$, $x + 3 \\ne 0$ ÉS $x - 5 \\ne 0$, vagyis $x \\ne 2,\\ x \\ne -3,\\ x \\ne 5$.',
  },

  // ── 4 pontozott érettségi feladat ───────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Értelmezési tartomány és egyszerűsítés',
    points: 4,
    problem: 'Adott a $T(x) = \\dfrac{2x^2 - 18}{x^2 - 6x + 9}$ algebrai tört.\n\na) Adja meg a tört értelmezési tartományát a valós számok halmazán!\nb) Egyszerűsítse a törtet!',
    steps: [
      {
        text: '**a) Értelmezési tartomány:** A nevező teljes négyzet: $x^2 - 6x + 9 = (x - 3)^2$. Ez akkor $0$, ha $x = 3$, tehát $D = \\mathbb{R} \\setminus \\{3\\}$ (vagyis $x \\ne 3$).',
      },
      {
        text: '**b) Számláló szorzattá alakítása:** Előbb kiemelés, majd nevezetes azonosság: $2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)$.',
      },
      {
        text: '**Egyszerűsítés:** $T(x) = \\dfrac{2(x - 3)(x + 3)}{(x - 3)^2} = \\dfrac{2(x + 3)}{x - 3}$ ($x \\ne 3$). Ellenőrzés ($x = 5$): $\\dfrac{50 - 18}{25 - 30 + 9} = \\dfrac{32}{4} = 8$, illetve $\\dfrac{2 \\cdot 8}{2} = 8$.',
      },
    ],
    answer: 'a) $x \\in \\mathbb{R} \\setminus \\{3\\}$;  b) $\\dfrac{2(x + 3)}{x - 3}$ (vagy $\\dfrac{2x + 6}{x - 3}$).',
    scoring: [
      'A nevező szorzattá alakítása $(x - 3)^2$ alakra és a kikötés ($x \\ne 3$) megadása: **2 pont**.',
      'A számláló helyes szorzattá alakítása $2(x - 3)(x + 3)$ alakra: **1 pont**.',
      'Helyes egyszerűsítés a végeredményre: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Geometriai arányok algebrai törtekkel',
    points: 12,
    problem: 'Egy téglalap területe $T_1(x) = x^2 - 25\\text{ cm}^2$, egyik oldalának hossza $a(x) = x - 5\\text{ cm}$ (ahol $x > 5$).\n\na) Fejezze ki a téglalap másik oldalának $b(x)$ hosszát egyszerűsített alakban!\nb) Fejezze ki a téglalap $K(x)$ kerületének és $T_1(x)$ területének hányadosát, és adja meg a tört értékét $x = 15$ esetén!\nc) Egy második téglalap oldalai $(x + 5)\\text{ cm}$ és $(2x - 10)\\text{ cm}$. Határozza meg a két téglalap területének $\\dfrac{T_1(x)}{T_2(x)}$ arányát egyszerűsített alakban!\nd) Melyik $x > 5$ számra lesz az első téglalap területe pontosan $75\\text{ cm}^2$? Adja meg ekkor az oldalhosszakat is!',
    steps: [
      {
        text: '**a) Másik oldal:** $b(x) = \\dfrac{T_1(x)}{a(x)} = \\dfrac{x^2 - 25}{x - 5} = \\dfrac{(x - 5)(x + 5)}{x - 5} = x + 5\\text{ cm}$ (mivel $x > 5$, $x - 5 \\ne 0$).',
      },
      {
        text: '**b) Kerület és arány:** $K(x) = 2(a(x) + b(x)) = 2((x - 5) + (x + 5)) = 4x\\text{ cm}$. A hányados: $\\dfrac{K(x)}{T_1(x)} = \\dfrac{4x}{x^2 - 25}$. Behelyettesítve $x = 15$-öt: $\\dfrac{60}{225 - 25} = \\dfrac{60}{200} = \\dfrac{3}{10} = 0{,}3\\text{ cm}^{-1}$.',
      },
      {
        text: '**c) Területek aránya:** $T_2(x) = (x + 5)(2x - 10) = 2(x + 5)(x - 5) = 2(x^2 - 25)$. Ezért $\\dfrac{T_1(x)}{T_2(x)} = \\dfrac{(x - 5)(x + 5)}{2(x - 5)(x + 5)} = \\dfrac{1}{2}$ (minden $x > 5$ esetén állandó!).',
      },
      {
        text: '**d) Egyenlet:** $x^2 - 25 = 75 \\Rightarrow x^2 = 100 \\Rightarrow x = 10$ (a $-10$ nem felel meg az $x > 5$ feltételnek). Ekkor az oldalak $a = 10 - 5 = 5\\text{ cm}$ és $b = 10 + 5 = 15\\text{ cm}$ (ellenőrzés: $5 \\cdot 15 = 75\\text{ cm}^2$).',
      },
    ],
    answer: 'a) $b(x) = x + 5\\text{ cm}$;  b) $\\dfrac{4x}{x^2 - 25}$, $x = 15$-re $0{,}3$;  c) $\\dfrac{1}{2}$;  d) $x = 10$, oldalak $5\\text{ cm}$ és $15\\text{ cm}$.',
    scoring: [
      'a) Szorzattá alakítás és egyszerűsítés ($b(x) = x + 5$): **3 pont**.',
      'b) Kerület ($4x$), arány felírása és behelyettesítés ($0{,}3$): **3 pont**.',
      'c) $T_2(x)$ szorzattá alakítása és az $\\frac{1}{2}$ arány kihozása: **3 pont**.',
      'd) Egyenlet megoldása, negatív gyök kizárása, oldalak megadása: **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Összetett törtes kifejezés (állandó érték bizonyítása)',
    points: 14,
    problem: 'Adott a $K(x) = \\left(\\dfrac{x + 2}{x^2 - 2x} - \\dfrac{x - 2}{x^2 + 2x}\\right) : \\dfrac{4}{x^2 - 4}$ algebrai kifejezés.\n\na) Határozza meg $K(x)$ értelmezési tartományát a valós számok halmazán!\nb) Alakítsa $K(x)$-et a lehető legegyszerűbb alakra, és igazolja, hogy a kifejezés értéke az értelmezési tartomány minden pontjában állandó!',
    steps: [
      {
        text: '**a) Kikötések:** $x^2 - 2x = x(x - 2) \\ne 0 \\Rightarrow x \\ne 0,\\ x \\ne 2$; $x^2 + 2x = x(x + 2) \\ne 0 \\Rightarrow x \\ne 0,\\ x \\ne -2$; az osztó nevezője $x^2 - 4 \\ne 0 \\Rightarrow x \\ne \\pm 2$; az osztó számlálója $4 \\ne 0$ (mindig igaz). Tehát $D = \\mathbb{R} \\setminus \\{-2;\\ 0;\\ 2\\}$.',
      },
      {
        text: '**b) Közös nevező a zárójelben:** $L = x(x - 2)(x + 2)$. A zárójel értéke: $\\dfrac{(x + 2)^2 - (x - 2)^2}{x(x - 2)(x + 2)}$.',
      },
      {
        text: '**Számláló rendezése:** $(x^2 + 4x + 4) - (x^2 - 4x + 4) = x^2 + 4x + 4 - x^2 + 4x - 4 = 8x$. Így a zárójel: $\\dfrac{8x}{x(x^2 - 4)} = \\dfrac{8}{x^2 - 4}$ (egyszerűsítettünk $x \\ne 0$-val).',
      },
      {
        text: '**Osztás elvégzése:** $K(x) = \\dfrac{8}{x^2 - 4} \\cdot \\dfrac{x^2 - 4}{4} = \\dfrac{8}{4} = 2$. Mivel az eredmény nem függ $x$-től, $K(x) = 2$ minden $x \\in \\mathbb{R} \\setminus \\{-2;\\ 0;\\ 2\\}$ esetén. Ellenőrzés ($x = 3$): $\\left(\\frac{5}{3} - \\frac{1}{15}\\right) : \\frac{4}{5} = \\frac{24}{15} \\cdot \\frac{5}{4} = 2$.',
      },
    ],
    answer: 'a) $D = \\mathbb{R} \\setminus \\{-2;\\ 0;\\ 2\\}$;  b) $K(x) = 2$ minden $x \\in D$ esetén.',
    scoring: [
      'a) Az összes nevező szorzattá alakítása és mindhárom tiltott érték ($-2, 0, 2$) kizárása: **4 pont**.',
      'b) Közös nevező $x(x - 2)(x + 2)$ és helyes bővítés: **3 pont**.',
      'Zárójel számlálójának helyes rendezése ($8x$) és egyszerűsítés $x$-szel: **4 pont**.',
      'Reciprokkal szorzás, egyszerűsítés $2$-re és a következtetés kimondása: **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Köbök különbsége, egész érték és kikötéscsapda',
    points: 16,
    problem: 'Adott a $P(x) = \\dfrac{x^3 - 27}{x^2 - 9} - \\dfrac{x^2 + 3x}{x + 3}$ algebrai kifejezés.\n\na) Adja meg $P(x)$ értelmezési tartományát, majd alakítsa a lehető legegyszerűbb alakra!\nb) Határozza meg az összes olyan $x$ egész számot, amelyre $P(x)$ értéke egész szám!\nc) Oldja meg a $P(x) = \\dfrac{3}{2}$ egyenletet a valós számok halmazán!',
    steps: [
      {
        text: '**a) Kikötés:** $x^2 - 9 \\ne 0$ és $x + 3 \\ne 0$, tehát $x \\ne 3$ és $x \\ne -3$, azaz $D = \\mathbb{R} \\setminus \\{-3;\\ 3\\}$.',
      },
      {
        text: '**Egyszerűsítés:** Az első törtben $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$ és $x^2 - 9 = (x - 3)(x + 3)$, így egyszerűsítve $\\dfrac{x^2 + 3x + 9}{x + 3}$. A második tört: $\\dfrac{x(x + 3)}{x + 3} = x$.',
      },
      {
        text: '**Kivonás:** $P(x) = \\dfrac{x^2 + 3x + 9}{x + 3} - \\dfrac{x(x + 3)}{x + 3} = \\dfrac{x^2 + 3x + 9 - x^2 - 3x}{x + 3} = \\dfrac{9}{x + 3}$. Ellenőrzés ($x = 2$): $\\dfrac{-19}{-5} - \\dfrac{10}{5} = \\dfrac{9}{5}$, és $\\dfrac{9}{2 + 3} = \\dfrac{9}{5}$.',
      },
      {
        text: '**b) Egész értékek:** $\\dfrac{9}{x + 3} \\in \\mathbb{Z} \\iff (x + 3) \\mid 9$, tehát $x + 3 \\in \\{-9;\\ -3;\\ -1;\\ 1;\\ 3;\\ 9\\}$, innen $x \\in \\{-12;\\ -6;\\ -4;\\ -2;\\ 0;\\ 6\\}$. Mind a 6 érték benne van $D$-ben (egyik sem $3$ vagy $-3$).',
      },
      {
        text: '**c) Egyenlet:** $\\dfrac{9}{x + 3} = \\dfrac{3}{2} \\Rightarrow 3(x + 3) = 18 \\Rightarrow x + 3 = 6 \\Rightarrow x = 3$. **DE** $x = 3 \\notin D$ (ki van zárva az eredeti értelmezési tartományból!), ezért az egyenletnek **nincs valós megoldása**!',
      },
    ],
    answer: 'a) $D = \\mathbb{R} \\setminus \\{-3;\\ 3\\}$, $P(x) = \\dfrac{9}{x + 3}$;  b) $x \\in \\{-12;\\ -6;\\ -4;\\ -2;\\ 0;\\ 6\\}$;  c) nincs valós megoldás ($\\emptyset$).',
    scoring: [
      'a) Kikötés ($x \\ne \\pm 3$): **2 pont**; köbök különbsége és egyszerűsítések: **4 pont**; kivonás $9/(x + 3)$-ra: **2 pont**.',
      'b) A 9 összes (pozitív és negatív) osztójának felírása, a 6 egész $x$ megadása és kikötés ellenőrzése: **4 pont**.',
      'c) Egyenlet megoldása $x = 3$-ra: **2 pont**; a gyök kizárása a kikötés alapján és a „nincs megoldás” kimondása: **2 pont**.',
    ],
  },
];
