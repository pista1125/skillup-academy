import type { PracticeQuizSet } from '../../../../types';
import {
  QuizCubicSignCurve,
  QuizParametricParabolaPrompt,
  QuizRationalNumberLine,
  QuizSignChartPrompt,
  QuizSystemLinesPrompt,
} from './emelt-figures';

/**
 * 6.4 Másodfokú egyenlőtlenségek – emelt szintű gyakorló kvíz (érettségi).
 * easy: alap törtes egyenlőtlenségek, nevező kizárása, egyszerű szorzatalak és metszet, alap paraméteres;
 * medium: 0-ra rendezés törtesnél, páros multiplicitású gyök, kettős egyenlőtlenség, paraméteres D < 0 / D ≤ 0;
 * hard: másodfokú/másodfokú tört, közös tényező kikötéscsapda, a = 0 elfajuló eset, Viète-alapú paraméteres rendszer.
 */
export const masodfokuEgyenlotlensegQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'mfe-e-e-1',
      question: 'Mi a $\\dfrac{x - 2}{x + 1} > 0$ törtes egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ -1[\\ \\cup\\ ]2;\\ +\\infty[$',
        '$]-1;\\ 2[$',
        '$[-1;\\ 2]$',
        '$]2;\\ +\\infty[$',
      ],
      correctAnswer: 0,
      explanation: 'A kritikus pontok $-1$ (nevező, kizárt) és $2$ (számláló). Előjelek: $x < -1$-re $(-)/(-) = +$; $-1 < x < 2$-re $(-)/(+) = -$; $x > 2$-re $(+)/(+) = +$. Így $]-\\infty;\\ -1[\\ \\cup\\ ]2;\\ +\\infty[$.',
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'mfe-e-e-2',
      question: 'Mi a $\\dfrac{x + 3}{x - 4} \\le 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$[-3;\\ 4]$',
        '$[-3;\\ 4[$',
        '$]-3;\\ 4]$',
        '$]-3;\\ 4[$',
      ],
      correctAnswer: 1,
      explanation: 'A $-3$ és $4$ között negatív a tört (próba $x = 0$: $-\\frac{3}{4} \\le 0$ igaz). A $-3$ a számláló gyöke (beletartozik, zárt), a $4$ viszont a **nevező gyöke**, ezért $\\le 0$ esetén is kizárt (nyílt): $[-3;\\ 4[$.',
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'mfe-e-e-3',
      question: 'Melyik törtes egyenlőtlenség megoldáshalmazát ábrázolja a számegyenes?',
      options: [
        '$\\dfrac{x + 2}{x - 3} \\le 0$',
        '$\\dfrac{x - 3}{x + 2} < 0$',
        '$\\dfrac{x - 3}{x + 2} \\le 0$',
        '$\\dfrac{x - 3}{x + 2} \\ge 0$',
      ],
      correctAnswer: 2,
      explanation: 'A megoldáshalmaz $]-2;\\ 3]$: a $-2$ üres karika (tehát a **nevező** gyöke: $x + 2$), a $3$ teli karika (tehát a **számláló** gyöke: $x - 3$, és $\\le$ vagy $\\ge$). Mivel $x = 0$ benne van, és $\\frac{-3}{2} < 0$, a reláció $\\le 0$.',
      questionTypeBadge: 'Számegyenes',
      figure: <QuizRationalNumberLine x1={-2} x2={3} x1Closed={false} x2Closed={true} inside={true} from={-4} to={5} />,
    },
    {
      id: 'mfe-e-e-4',
      question: 'Mi a $\\dfrac{5}{x - 2} \\ge 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$[2;\\ +\\infty[$',
        '$]-\\infty;\\ 2[$',
        '$x \\in \\mathbb{R} \\setminus \\{2\\}$',
        '$]2;\\ +\\infty[$',
      ],
      correctAnswer: 3,
      explanation: 'A számláló ($5$) mindig pozitív, ezért a tört pontosan akkor nemnegatív, ha a nevező **szigorúan pozitív**: $x - 2 > 0 \\implies x > 2$. A $2$ nem lehet megoldás, mert nullával nem oszthatunk!',
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'mfe-e-e-5',
      question: 'Az ábrán a $P(x) = (x + 1)(x - 2)(x - 5)$ harmadfokú függvény grafikonja látható. Mi a $P(x) < 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ -1[\\ \\cup\\ ]2;\\ 5[$',
        '$]-1;\\ 2[\\ \\cup\\ ]5;\\ +\\infty[$',
        '$]-\\infty;\\ -1]\\ \\cup\\ [2;\\ 5]$',
        '$]-1;\\ 5[$',
      ],
      correctAnswer: 0,
      explanation: 'A görbe az $x$-tengely alatt ($P(x) < 0$) a $-1$-től balra, valamint a $2$ és $5$ között halad. Próba $x = 3$: $(4)(1)(-2) = -8 < 0$ igaz.',
      questionTypeBadge: 'Szorzatalak',
      figure: <QuizCubicSignCurve r1={-1} r2={2} r3={5} />,
    },
    {
      id: 'mfe-e-e-6',
      question: 'Az ábra egy két egyenlőtlenségből álló rendszer $M_1$ és $M_2$ megoldáshalmazát mutatja. Mi a rendszer megoldása ($M_1 \\cap M_2$)?',
      options: [
        '$[-2;\\ 5[$',
        '$]1;\\ 4]$',
        '$[1;\\ 4]$',
        '$]1;\\ 4[$',
      ],
      correctAnswer: 1,
      explanation: '$M_1 = [-2;\\ 4]$ és $M_2 = ]1;\\ 5[$. A közös rész $1$ és $4$ közé esik: az $1$ nincs benne $M_2$-ben (nyílt), a $4$ viszont mindkettőben benne van (zárt), így $]1;\\ 4]$.',
      questionTypeBadge: 'Egyenlőtlenségrendszer',
      figure: (
        <QuizSystemLinesPrompt
          a1={-2}
          b1={4}
          a1Closed={true}
          b1Closed={true}
          a2={1}
          b2={5}
          a2Closed={false}
          b2Closed={false}
        />
      ),
    },
    {
      id: 'mfe-e-e-7',
      question: 'Mi a $\\dfrac{x^2 + 1}{x - 3} < 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-1;\\ 3[$',
        '$]3;\\ +\\infty[$',
        '$]-\\infty;\\ 3[$',
        '$M = \\emptyset$',
      ],
      correctAnswer: 2,
      explanation: 'Mivel $x^2 + 1 \\ge 1 > 0$ minden valós $x$-re, a hányados előjelét kizárólag a nevező határozza meg: $x - 3 < 0 \\iff x < 3$.',
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'mfe-e-e-8',
      question: 'Mely $c$ valós számokra teljesül **minden valós $x$-re**, hogy $x^2 - 4x + c > 0$?',
      options: ['$c > 4$', '$c \\ge 4$', '$c < 4$', '$c > 2$'],
      correctAnswer: 0,
      explanation: 'Mivel $a = 1 > 0$, a parabola pontosan akkor lebeg végig az $x$-tengely fölött, ha $D < 0$: $16 - 4c < 0 \\implies c > 4$.',
      questionTypeBadge: 'Paraméteres feladat',
    },
    {
      id: 'mfe-e-e-9',
      question: 'Az előjeltáblázat vázlata a $\\dfrac{x - 1}{x + 2}$ kifejezéshez tartozik. Mi a $\\dfrac{x - 1}{x + 2} \\ge 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ -2]\\ \\cup\\ [1;\\ +\\infty[$',
        '$]-2;\\ 1]$',
        '$]-\\infty;\\ -2[\\ \\cup\\ ]1;\\ +\\infty[$',
        '$]-\\infty;\\ -2[\\ \\cup\\ [1;\\ +\\infty[$',
      ],
      correctAnswer: 3,
      explanation: 'Balról jobbra az előjelek: $+$, n.é. ($-2$), $-$, $0$ ($1$), $+$. Mivel $\\ge 0$-t keresünk, a $-2$ kizárt (n.é.), az $1$ beletartozik: $]-\\infty;\\ -2[\\ \\cup\\ [1;\\ +\\infty[$.',
      questionTypeBadge: 'Előjeltáblázat',
      figure: (
        <QuizSignChartPrompt
          exprLabel="(x − 1)/(x + 2)"
          points={[
            { value: '−2', kind: 'n.é.' },
            { value: '1', kind: '0' },
          ]}
        />
      ),
    },
    {
      id: 'mfe-e-e-10',
      question: 'Mi az $x^2 - 9 \\le 0$ és $x > 1$ egyenlőtlenségrendszer megoldáshalmaza?',
      options: ['$[1;\\ 3]$', '$]1;\\ 3]$', '$[-3;\\ 3]$', '$]1;\\ 3[$'],
      correctAnswer: 1,
      explanation: 'Az első megoldása $[-3;\\ 3]$, a másodiké $]1;\\ +\\infty[$. A két halmaz metszete $]1;\\ 3]$.',
      questionTypeBadge: 'Egyenlőtlenségrendszer',
    },
  ],
  medium: [
    {
      id: 'mfe-e-m-1',
      question: 'Mi a $\\dfrac{x + 5}{x - 2} > 2$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ 9[$',
        '$]2;\\ 9[$',
        '$]-\\infty;\\ 2[\\ \\cup\\ ]9;\\ +\\infty[$',
        '$[2;\\ 9]$',
      ],
      correctAnswer: 1,
      explanation: 'Tilos beszorozni $(x - 2)$-vel! Nullára rendezve: $\\dfrac{x + 5 - 2(x - 2)}{x - 2} > 0 \\iff \\dfrac{9 - x}{x - 2} > 0 \\iff \\dfrac{x - 9}{x - 2} < 0 \\implies ]2;\\ 9[$. Próba $x = 3$: $\\frac{8}{1} = 8 > 2$ igaz; $x = 0$: $-2{,}5 > 2$ hamis.',
      questionTypeBadge: 'Törtes 0-ra rendezés',
    },
    {
      id: 'mfe-e-m-2',
      question: 'Mi a $\\dfrac{2x - 1}{x + 3} \\le 1$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-3;\\ 4]$',
        '$[-3;\\ 4]$',
        '$]-\\infty;\\ -3[\\ \\cup\\ [4;\\ +\\infty[$',
        '$]-3;\\ 4[$',
      ],
      correctAnswer: 0,
      explanation: 'Nullára rendezve: $\\dfrac{2x - 1 - (x + 3)}{x + 3} \\le 0 \\iff \\dfrac{x - 4}{x + 3} \\le 0$. Kritikus pontok $-3$ (nevező, nyílt) és $4$ (számláló, zárt). Próba $x = 0$: $-\\frac{1}{3} \\le 1$ igaz → $]-3;\\ 4]$.',
      questionTypeBadge: 'Törtes 0-ra rendezés',
    },
    {
      id: 'mfe-e-m-3',
      question: 'Mi a $\\dfrac{x^2 - 9}{x - 1} \\ge 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$[-3;\\ 1]\\ \\cup\\ [3;\\ +\\infty[$',
        '$]-\\infty;\\ -3]\\ \\cup\\ ]1;\\ 3]$',
        '$[-3;\\ 1[\\ \\cup\\ [3;\\ +\\infty[$',
        '$]-3;\\ 1[\\ \\cup\\ ]3;\\ +\\infty[$',
      ],
      correctAnswer: 2,
      explanation: '$\\dfrac{(x - 3)(x + 3)}{x - 1} \\ge 0$, kikötés $x \\ne 1$. Előjelek: $x < -3$ ($-$), $-3 < x < 1$ ($+$), $1 < x < 3$ ($-$), $x > 3$ ($+$). A $-3$ és $3$ zárt, az $1$ nyílt: $[-3;\\ 1[\\ \\cup\\ [3;\\ +\\infty[$.',
      questionTypeBadge: 'Előjeltáblázat',
    },
    {
      id: 'mfe-e-m-4',
      question: 'Mi az $(x - 2)^2(x + 3) \\le 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ -3]$',
        '$[-3;\\ 2]$',
        '$]-\\infty;\\ -3[\\ \\cup\\ \\{2\\}$',
        '$]-\\infty;\\ -3]\\ \\cup\\ \\{2\\}$',
      ],
      correctAnswer: 3,
      explanation: 'Mivel $(x - 2)^2 \\ge 0$ mindig, a szorzat akkor negatív, ha $x < -3$, és akkor $0$, ha $x = -3$ **vagy** $x = 2$. Az $x = 2$ izolált megoldást is bele kell venni: $]-\\infty;\\ -3]\\ \\cup\\ \\{2\\}$.',
      questionTypeBadge: 'Páros multiplicitás',
    },
    {
      id: 'mfe-e-m-5',
      question: 'Mi az $(x + 1)^2(x - 3) > 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]3;\\ +\\infty[$',
        '$]3;\\ +\\infty[\\ \\cup\\ \\{-1\\}$',
        '$]-1;\\ 3[$',
        '$[3;\\ +\\infty[$',
      ],
      correctAnswer: 0,
      explanation: 'Szigorú $> 0$ miatt $x = -1$-nél a szorzat $0$ (nem megoldás!), minden más $x$-re $(x + 1)^2 > 0$, tehát pontosan akkor pozitív, ha $x - 3 > 0 \\iff x > 3$.',
      questionTypeBadge: 'Páros multiplicitás',
    },
    {
      id: 'mfe-e-m-6',
      question: 'Mi a $\\dfrac{3}{x} \\ge 1$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-\\infty;\\ 3]$',
        '$]0;\\ 3]$',
        '$[0;\\ 3]$',
        '$]-\\infty;\\ 0[\\ \\cup\\ [3;\\ +\\infty[$',
      ],
      correctAnswer: 1,
      explanation: 'Nullára rendezve: $\\dfrac{3 - x}{x} \\ge 0$, kikötés $x \\ne 0$. Előjelvizsgálattal (próba $x = 1$: $3 \\ge 1$ igaz; $x = -1$: $-3 \\ge 1$ hamis) a megoldás $]0;\\ 3]$.',
      questionTypeBadge: 'Törtes 0-ra rendezés',
    },
    {
      id: 'mfe-e-m-7',
      question: 'Oldja meg a $0 < x^2 - 4x + 3 \\le 3$ kettős egyenlőtlenséget!',
      options: [
        '$[0;\\ 4]$',
        '$]0;\\ 1[\\ \\cup\\ ]3;\\ 4[$',
        '$[0;\\ 1[\\ \\cup\\ ]3;\\ 4]$',
        '$]1;\\ 3[$',
      ],
      correctAnswer: 2,
      explanation: 'Két feltétel metszete: (1) $x^2 - 4x + 3 > 0 \\Rightarrow ]-\\infty;\\ 1[\\ \\cup\\ ]3;\\ +\\infty[$; (2) $x^2 - 4x \\le 0 \\Rightarrow [0;\\ 4]$. A metszet $[0;\\ 1[\\ \\cup\\ ]3;\\ 4]$. Próba $x = 0$: $0 < 3 \\le 3$ igaz.',
      questionTypeBadge: 'Kettős egyenlőtlenség',
    },
    {
      id: 'mfe-e-m-8',
      question: 'Mely $m$ valós számokra teljesül **minden valós $x$-re**, hogy $x^2 + mx + 4 > 0$?',
      options: [
        '$m \\in ]-4;\\ 4[$',
        '$m \\in [-4;\\ 4]$',
        '$m \\in ]-\\infty;\\ -4[\\ \\cup\\ ]4;\\ +\\infty[$',
        '$m > 4$',
      ],
      correctAnswer: 0,
      explanation: 'Mivel $a = 1 > 0$, a feltétel $D < 0$: $m^2 - 16 < 0 \\iff (m - 4)(m + 4) < 0 \\implies m \\in ]-4;\\ 4[$.',
      questionTypeBadge: 'Paraméteres feladat',
      figure: <QuizParametricParabolaPrompt conditionLabel="x² + mx + 4 > 0  minden x ∈ ℝ" />,
    },
    {
      id: 'mfe-e-m-9',
      question: 'Mely $m$ valós számokra teljesül **minden valós $x$-re**, hogy $-x^2 + mx - 1 \\le 0$?',
      options: [
        '$m \\in ]-2;\\ 2[$',
        '$m \\in [-2;\\ 2]$',
        '$m \\in ]-\\infty;\\ -2]\\ \\cup\\ [2;\\ +\\infty[$',
        'Nincs ilyen $m$',
      ],
      correctAnswer: 1,
      explanation: 'Mivel $a = -1 < 0$ (lefelé nyíló parabola), pontosan akkor $\\le 0$ minden $x$-re, ha $D \\le 0$: $m^2 - 4(-1)(-1) = m^2 - 4 \\le 0 \\implies m \\in [-2;\\ 2]$.',
      questionTypeBadge: 'Paraméteres feladat',
    },
    {
      id: 'mfe-e-m-10',
      question: 'Mi a $\\dfrac{x + 3}{(x - 1)^2} > 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-3;\\ +\\infty[$',
        '$[-3;\\ +\\infty[\\ \\setminus\\ \\{1\\}$',
        '$]1;\\ +\\infty[$',
        '$]-3;\\ 1[\\ \\cup\\ ]1;\\ +\\infty[$',
      ],
      correctAnswer: 3,
      explanation: 'Kikötés: $x \\ne 1$. Minden $x \\ne 1$ esetén $(x - 1)^2 > 0$, így a tört pontosan akkor pozitív, ha $x + 3 > 0$, azaz $x > -3$ **és** $x \\ne 1$: $]-3;\\ 1[\\ \\cup\\ ]1;\\ +\\infty[$.',
      questionTypeBadge: 'Páros multiplicitás',
    },
  ],
  hard: [
    {
      id: 'mfe-e-h-1',
      question: 'Mi a $\\dfrac{x^2 - 4x + 3}{x^2 - 4} \\le 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-2;\\ 1]\\ \\cup\\ ]2;\\ 3]$',
        '$[-2;\\ 1]\\ \\cup\\ [2;\\ 3]$',
        '$]-\\infty;\\ -2[\\ \\cup\\ [1;\\ 2[\\ \\cup\\ [3;\\ +\\infty[$',
        '$]-2;\\ 3]$',
      ],
      correctAnswer: 0,
      explanation: 'Szorzattá bontva $\\dfrac{(x - 1)(x - 3)}{(x - 2)(x + 2)} \\le 0$, kikötés $x \\ne \\pm 2$. Kritikus pontok: $-2$ (n.é.), $1$ ($0$), $2$ (n.é.), $3$ ($0$). Próba $x = 0$: $-\\frac{3}{4} \\le 0$ igaz; $x = 2{,}5$: negatív. Megoldás: $]-2;\\ 1]\\ \\cup\\ ]2;\\ 3]$.',
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'mfe-e-h-2',
      question: 'Mi az $\\dfrac{1}{x - 1} \\ge \\dfrac{1}{x + 2}$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-2;\\ 1[$',
        '$]-\\infty;\\ -2[\\ \\cup\\ ]1;\\ +\\infty[$',
        '$]-\\infty;\\ -2]\\ \\cup\\ [1;\\ +\\infty[$',
        '$]1;\\ +\\infty[$',
      ],
      correctAnswer: 1,
      explanation: 'Nullára rendezve és közös nevezőre hozva: $\\dfrac{(x + 2) - (x - 1)}{(x - 1)(x + 2)} \\ge 0 \\iff \\dfrac{3}{(x - 1)(x + 2)} \\ge 0$. A nevező szigorúan pozitív: $(x - 1)(x + 2) > 0 \\implies ]-\\infty;\\ -2[\\ \\cup\\ ]1;\\ +\\infty[$.',
      questionTypeBadge: 'Közös nevező',
    },
    {
      id: 'mfe-e-h-3',
      question: 'Mi a $\\dfrac{x^2 - 4}{x - 2} \\ge 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$[-2;\\ +\\infty[$',
        '$]-2;\\ 2[\\ \\cup\\ ]2;\\ +\\infty[$',
        '$[-2;\\ 2[\\ \\cup\\ ]2;\\ +\\infty[$',
        '$]2;\\ +\\infty[$',
      ],
      correctAnswer: 2,
      explanation: '**Kikötés először:** $x \\ne 2$! Ezután egyszerűsítve: $x + 2 \\ge 0 \\implies x \\ge -2$. A kikötés miatt az $x = 2$-t ki kell venni: $[-2;\\ 2[\\ \\cup\\ ]2;\\ +\\infty[$.',
      questionTypeBadge: 'Kikötéscsapda',
    },
    {
      id: 'mfe-e-h-4',
      question: 'Mely $p$ valós paraméterek esetén teljesül **minden valós $x$-re**, hogy $px^2 + 2px + 3 > 0$?',
      options: [
        '$p \\in ]0;\\ 3[$',
        '$p \\in [0;\\ 3]$',
        '$p \\in ]0;\\ 3]$',
        '$p \\in [0;\\ 3[$',
      ],
      correctAnswer: 3,
      explanation: '**$p = 0$ eset:** $3 > 0$ minden $x$-re igaz ($p = 0$ megoldás!). **$p \\ne 0$ eset:** $p > 0$ és $D = 4p^2 - 12p = 4p(p - 3) < 0 \\implies 0 < p < 3$. Együtt: $p \\in [0;\\ 3[$.',
      questionTypeBadge: 'Paraméteres (a = 0)',
    },
    {
      id: 'mfe-e-h-5',
      question: 'Mely $p$ valós számokra teljesül **minden valós $x$-re**, hogy $(p - 2)x^2 + 4x + 2 > 0$?',
      options: [
        '$p \\in ]4;\\ +\\infty[$',
        '$p \\in [2;\\ 4[$',
        '$p \\in [4;\\ +\\infty[$',
        '$p \\in ]2;\\ 4[$',
      ],
      correctAnswer: 0,
      explanation: '$p = 2$-re $4x + 2 > 0$, ami nem igaz minden $x$-re. $p \\ne 2$-re kell $p - 2 > 0$ ($p > 2$) ÉS $D = 16 - 8(p - 2) = 32 - 8p < 0 \\implies p > 4$.',
      questionTypeBadge: 'Paraméteres (a = 0)',
    },
    {
      id: 'mfe-e-h-6',
      question: 'Mi az $f(x) = \\sqrt{\\dfrac{x - 1}{4 - x}}$ függvény értelmezési tartománya?',
      options: [
        '$[1;\\ 4]$',
        '$[1;\\ 4[$',
        '$]-\\infty;\\ 1]\\ \\cup\\ ]4;\\ +\\infty[$',
        '$]1;\\ 4[$',
      ],
      correctAnswer: 1,
      explanation: 'Feltétel: $\\dfrac{x - 1}{4 - x} \\ge 0$ és $x \\ne 4$. Kritikus pontok $1$ (zárt) és $4$ (nyílt). Próba $x = 2$: $\\frac{1}{2} \\ge 0$ igaz; $x = 0$: $-\\frac{1}{4}$ hamis → $[1;\\ 4[$.',
      questionTypeBadge: 'Értelmezési tartomány',
    },
    {
      id: 'mfe-e-h-7',
      question: 'Mi az $(x^2 - 1)(x^2 - 4) < 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-2;\\ 2[$',
        '$]-1;\\ 1[$',
        '$]-2;\\ -1[\\ \\cup\\ ]1;\\ 2[$',
        '$]-\\infty;\\ -2[\\ \\cup\\ ]2;\\ +\\infty[$',
      ],
      correctAnswer: 2,
      explanation: '$(x + 2)(x + 1)(x - 1)(x - 2) < 0$. Négy egyszeres gyök: $-2, -1, 1, 2$. $x > 2$-re $+$, innen váltakozva: $]1;\\ 2[$ negatív, $]-1;\\ 1[$ pozitív, $]-2;\\ -1[$ negatív. Megoldás: $]-2;\\ -1[\\ \\cup\\ ]1;\\ 2[$.',
      questionTypeBadge: 'Magasabb fokú',
    },
    {
      id: 'mfe-e-h-8',
      question: 'Mi a $\\dfrac{(x - 1)^2(x - 5)}{x + 2} \\le 0$ egyenlőtlenség megoldáshalmaza?',
      options: [
        '$]-2;\\ 5]$',
        '$[-2;\\ 5]$',
        '$]-2;\\ 1[\\ \\cup\\ ]1;\\ 5]$',
        '$[1;\\ 5]$',
      ],
      correctAnswer: 0,
      explanation: 'Kikötés $x \\ne -2$. Mivel $(x - 1)^2 \\ge 0$, az előjelet $\\frac{x - 5}{x + 2}$ adja: negatív a $]-2;\\ 5[$ szakaszon. $x = 1$ és $x = 5$ esetén $0 \\le 0$ teljesül, tehát egybefüggő $]-2;\\ 5]$.',
      questionTypeBadge: 'Páros multiplicitás',
    },
    {
      id: 'mfe-e-h-9',
      question: 'Mi a $\\dfrac{x - 4}{x + 1} \\le 0$ és $x^2 - 4 > 0$ egyenlőtlenségrendszer megoldáshalmaza?',
      options: [
        '$]-1;\\ 4]$',
        '$]2;\\ 4]$',
        '$[2;\\ 4]$',
        '$]-1;\\ 2[$',
      ],
      correctAnswer: 1,
      explanation: 'Az első megoldása $M_1 = ]-1;\\ 4]$, a másodiké $M_2 = ]-\\infty;\\ -2[\\ \\cup\\ ]2;\\ +\\infty[$. A kettő metszete $M_1 \\cap M_2 = ]2;\\ 4]$.',
      questionTypeBadge: 'Egyenlőtlenségrendszer',
    },
    {
      id: 'mfe-e-h-10',
      question: 'Mely $m$ valós számokra van az $x^2 - 2mx + m + 2 = 0$ egyenletnek két különböző, **negatív** valós gyöke?',
      options: [
        '$m \\in ]-\\infty;\\ -1[$',
        '$m \\in ]-2;\\ 0[$',
        '$m \\in ]-2;\\ -1[$',
        '$m \\in ]2;\\ +\\infty[$',
      ],
      correctAnswer: 2,
      explanation: 'Három feltétel kell: (1) $D = 4(m^2 - m - 2) > 0 \\Rightarrow m < -1$ vagy $m > 2$; (2) $x_1 + x_2 = 2m < 0 \\Rightarrow m < 0$; (3) $x_1 x_2 = m + 2 > 0 \\Rightarrow m > -2$. Metszetük: $m \\in ]-2;\\ -1[$.',
      questionTypeBadge: 'Viète + egyenlőtlenség',
    },
  ],
  cheatSheets: [
    {
      title: 'Törtes egyenlőtlenségek alapszabályai',
      items: [
        '**TILOS** beszorozni az ismeretlent tartalmazó nevezővel (mert nem tudod az előjelét)!',
        'Rendezz **0-ra**, hozz közös nevezőre, bontsd szorzattá a számlálót és a nevezőt is.',
        'A **nevező gyöke MINDIG kizárt** (üres karika, nyílt zárójel), még $\\ge 0$ vagy $\\le 0$ esetén is!',
        'Közös tényező egyszerűsítése előtt írd fel a kikötést, és a végén is zárd ki!',
      ],
    },
    {
      title: 'Előjeltáblázat és páros kitevő',
      items: [
        'Páratlan kitevőjű gyöknél ($k = 1, 3, \\dots$) a kifejezés **előjelet vált**.',
        'Páros kitevőjű gyöknél ($k = 2, 4, \\dots$) **NEM vált előjelet**!',
        '$\\le 0$ vagy $\\ge 0$ esetén a számláló páros gyöke **izolált megoldás** lehet — ne hagyd ki!',
      ],
    },
    {
      title: 'Rendszerek és paraméteres feltételek',
      items: [
        'Egyenlőtlenségrendszer (és kettős egyenlőtlenség) megoldása a részhalmazok **metszete** ($M_1 \\cap M_2$).',
        '$ax^2 + bx + c > 0$ minden $x \\in \\mathbb{R}$-re $\\iff a > 0$ és $D < 0$ ($\\ge 0$-nál $D \\le 0$).',
        '$ax^2 + bx + c < 0$ minden $x \\in \\mathbb{R}$-re $\\iff a < 0$ és $D < 0$ ($\\le 0$-nál $D \\le 0$).',
        'Ha $a$ tartalmazza a paramétert, **KÜLÖN vizsgáld az $a = 0$ esetet**!',
      ],
    },
  ],
};
