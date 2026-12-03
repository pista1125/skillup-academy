import type { PracticeQuizSet } from '../../../../types';
import { FractionNumberLine } from '../../figures';
import { CompareBars, CrossCompare } from '../figures';

/**
 * 2.3 Törtek összehasonlítása és sorba rendezése – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Negatív törtek, tizedes és közönséges törtek vegyes sorba rendezése, két tört közé eső törtek, 0-hoz és 1-hez való távolság.
 */
export const osszehasonlitasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz8-e-1',
      question: `Melyik reláció **igaz**?`,
      options: ['$-\\frac{3}{4} < -\\frac{2}{3}$', '$-\\frac{3}{4} > -\\frac{2}{3}$', '$-\\frac{3}{4} = -\\frac{2}{3}$', '$-\\frac{3}{4} > 0$'],
      correctAnswer: 0,
      explanation: `Pozitívként $\\frac{3}{4} = \\frac{9}{12} > \\frac{8}{12} = \\frac{2}{3}$. A negatív oldalon megfordul a sorrend: $-\\frac{3}{4} < -\\frac{2}{3}$.`,
      questionTypeBadge: 'Negatív törtek',
      figure: <CrossCompare left={{ n: 3, d: 4, neg: true }} right={{ n: 2, d: 3, neg: true }} relation="?" />,
    },
    {
      id: 'osz8-e-2',
      question: `Melyik szám a **nagyobb**: $\\frac{3}{5}$ vagy $0{,}65$?`,
      options: ['$\\frac{3}{5}$', '$0{,}65$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `$\\frac{3}{5} = \\frac{6}{10} = 0{,}6 < 0{,}65$, tehát $0{,}65$ a nagyobb.`,
      questionTypeBadge: 'Tört és tizedes tört',
    },
    {
      id: 'osz8-e-3',
      question: `Melyik szám a **legkisebb** az alábbiak közül: $-\\frac{1}{2}$, $-\\frac{5}{6}$, $-\\frac{2}{3}$, $-\\frac{1}{3}$?`,
      options: ['$-\\frac{1}{3}$', '$-\\frac{1}{2}$', '$-\\frac{5}{6}$', '$-\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `Negatív számok közül az a legkisebb, amelyik a legmesszebb van a 0-tól (legnagyobb az abszolút értéke): $-\\frac{5}{6}$.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'osz8-e-4',
      question: `Tedd ki a jelet: $-0{,}75 \\;\\square\\; -\\frac{3}{4}$`,
      options: ['$>$', '$<$', '$\\neq$', '$=$'],
      correctAnswer: 3,
      explanation: `$\\frac{3}{4} = 0{,}75$, így negatív előjellel is pontosan egyenlők: $-0{,}75 = -\\frac{3}{4}$.`,
      questionTypeBadge: 'Tört és tizedes tört',
    },
    {
      id: 'osz8-e-5',
      question: `Melyik szám van **jobbra** a többinél a számegyenesen?`,
      options: ['$-\\frac{1}{4}$', '$-\\frac{1}{2}$', '$-\\frac{3}{4}$', '$-1$'],
      correctAnswer: 0,
      explanation: `A 0-hoz legközelebbi negatív szám van legjobbra, tehát $-\\frac{1}{4}$ a legnagyobb.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={-1}
          to={0}
          ticks={4}
          marks={[
            { value: -0.75, label: 'A' },
            { value: -0.5, label: 'B' },
            { value: -0.25, label: 'C', highlight: true },
          ]}
        />
      ),
    },
    {
      id: 'osz8-e-6',
      question: `Melyik a **nagyobb**: $\\frac{5}{8}$ vagy $0{,}6$?`,
      options: ['$0{,}6$', '$\\frac{5}{8}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `$\\frac{5}{8} = 0{,}625 > 0{,}600$, tehát $\\frac{5}{8}$ a nagyobb.`,
      questionTypeBadge: 'Tört és tizedes tört',
    },
    {
      id: 'osz8-e-7',
      question: `Melyik tört a **nagyobb**: $\\frac{7}{12}$ vagy $\\frac{5}{9}$?`,
      options: ['$\\frac{5}{9}$', 'Egyenlők', '$\\frac{7}{12}$', 'Nem eldönthető'],
      correctAnswer: 2,
      explanation: `36-os nevezővel: $\\frac{7}{12} = \\frac{21}{36} > \\frac{20}{36} = \\frac{5}{9}$.`,
      questionTypeBadge: 'Közös nevező',
    },
    {
      id: 'osz8-e-8',
      question: `Melyik szám a **legnagyobb**: $-2\\frac{1}{3}$, $-2\\frac{1}{2}$, $-2\\frac{3}{4}$, $-2\\frac{1}{5}$?`,
      options: ['$-2\\frac{3}{4}$', '$-2\\frac{1}{2}$', '$-2\\frac{1}{3}$', '$-2\\frac{1}{5}$'],
      correctAnswer: 3,
      explanation: `A negatív oldalon a legkisebb törtrészű vegyes szám van legközelebb a 0-hoz: $-2\\frac{1}{5}$.`,
      questionTypeBadge: 'Negatív vegyes szám',
    },
    {
      id: 'osz8-e-9',
      question: `Melyik tört esik a $\\frac{3}{7}$ és a $\\frac{4}{7}$ közé?`,
      options: ['$\\frac{1}{2}$', '$\\frac{2}{7}$', '$\\frac{5}{7}$', '$\\frac{5}{14}$'],
      correctAnswer: 0,
      explanation: `2-vel bővítve $\\frac{6}{14}$ és $\\frac{8}{14}$, köztük van a $\\frac{7}{14} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Köztes törtek',
    },
    {
      id: 'osz8-e-10',
      question: `Melyik szám a **kisebb**: $-\\frac{7}{5}$ vagy $-1{,}3$?`,
      options: ['$-1{,}3$', '$-\\frac{7}{5}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `$-\\frac{7}{5} = -1{,}4 < -1{,}3$, tehát $-\\frac{7}{5}$ a kisebb.`,
      questionTypeBadge: 'Negatív tört és tizedes',
    },
  ],
  medium: [
    {
      id: 'osz8-m-1',
      question: `Rendezd **növekvő** sorrendbe: $-\\frac{5}{6}$, $-\\frac{3}{4}$, $-0{,}8$!`,
      options: [
        '$-\\frac{3}{4} < -0{,}8 < -\\frac{5}{6}$',
        '$-\\frac{5}{6} < -0{,}8 < -\\frac{3}{4}$',
        '$-0{,}8 < -\\frac{5}{6} < -\\frac{3}{4}$',
        '$-\\frac{5}{6} < -\\frac{3}{4} < -0{,}8$',
      ],
      correctAnswer: 1,
      explanation: `Tizedes alakban: $-\\frac{5}{6} = -0{,}833\\dots < -0{,}8 < -0{,}75 = -\\frac{3}{4}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz8-m-2',
      question: `Melyik szám van **közelebb a 0-hoz**: $-\\frac{7}{10}$ vagy $\\frac{2}{3}$?`,
      options: ['$\\frac{2}{3}$', '$-\\frac{7}{10}$', 'Egyforma távolságra vannak', 'Nem eldönthető'],
      correctAnswer: 0,
      explanation: `Abszolút értékek 30-as nevezővel: $\\frac{2}{3} = \\frac{20}{30} < \\frac{21}{30} = \\frac{7}{10}$. A $\\frac{2}{3}$ van közelebb a 0-hoz.`,
      questionTypeBadge: 'Távolság a 0-tól',
      figure: (
        <FractionNumberLine
          from={-1}
          to={1}
          ticks={10}
          marks={[
            { value: -0.7, label: { n: 7, d: 10, neg: true } },
            { value: 2 / 3, label: { n: 2, d: 3 }, highlight: true },
          ]}
        />
      ),
    },
    {
      id: 'osz8-m-3',
      question: `Hány egész szám esik $-\\frac{11}{4}$ és $\\frac{13}{5}$ közé?`,
      options: ['4', '6', '5', '3'],
      correctAnswer: 2,
      explanation: `$-\\frac{11}{4} = -2{,}75$ és $\\frac{13}{5} = 2{,}6$. A köztes egészek: $-2, -1, 0, 1, 2$ (**5** darab).`,
      questionTypeBadge: 'Egész számok közte',
    },
    {
      id: 'osz8-m-4',
      question: `Melyik a **nagyobb**: $-\\frac{11}{12}$ vagy $-\\frac{12}{13}$?`,
      options: ['$-\\frac{12}{13}$', 'Egyenlők', 'Csak közös nevezővel dönthető el', '$-\\frac{11}{12}$'],
      correctAnswer: 3,
      explanation: `Pozitívként $\\frac{11}{12} < \\frac{12}{13}$, ezért negatívként megfordul: $-\\frac{11}{12} > -\\frac{12}{13}$.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'osz8-m-5',
      question: `Melyik tört esik a $\\frac{3}{5}$ és a $\\frac{2}{3}$ közé?`,
      options: ['$\\frac{19}{30}$', '$\\frac{17}{30}$', '$\\frac{21}{30}$', '$\\frac{7}{10}$'],
      correctAnswer: 0,
      explanation: `30-as nevezővel: $\\frac{3}{5} = \\frac{18}{30}$ és $\\frac{2}{3} = \\frac{20}{30}$, a kettő közé a **$\\frac{19}{30}$** esik.`,
      questionTypeBadge: 'Köztes törtek',
    },
    {
      id: 'osz8-m-6',
      question: `Melyik a **legnagyobb** az alábbiak közül: $\\frac{2}{3}$, $0{,}66$, $\\frac{7}{11}$, $\\frac{5}{8}$?`,
      options: ['$0{,}66$', '$\\frac{2}{3}$', '$\\frac{7}{11}$', '$\\frac{5}{8}$'],
      correctAnswer: 1,
      explanation: `Tizedes alakban: $\\frac{2}{3} = 0{,}666\\dots > 0{,}66 > \\frac{7}{11} (0{,}636\\dots) > \\frac{5}{8} (0{,}625)$.`,
      questionTypeBadge: 'Tört és tizedes tört',
    },
    {
      id: 'osz8-m-7',
      question: `Mely egész $x$ értékekre teljesül: $-\\frac{3}{4} < \\frac{x}{8} < -\\frac{1}{4}$?`,
      options: ['$x = -6, -5, -4, -3$', '$x = -5, -4, -3, -2$', '$x = -5, -4, -3$', '$x = -4, -3$'],
      correctAnswer: 2,
      explanation: `8-as nevezővel: $\\frac{-6}{8} < \\frac{x}{8} < \\frac{-2}{8} \\Rightarrow -6 < x < -2$, vagyis $x \\in \\{-5, -4, -3\\}$.`,
      questionTypeBadge: 'Egyenlőtlenség',
      figure: (
        <FractionNumberLine
          from={-1}
          to={0}
          ticks={8}
          marks={[
            { value: -0.75, label: { n: 3, d: 4, neg: true } },
            { value: -0.25, label: { n: 1, d: 4, neg: true } },
          ]}
        />
      ),
    },
    {
      id: 'osz8-m-8',
      question: `Melyik állítás **hamis**?`,
      options: [
        '$-\\frac{4}{5} < -\\frac{3}{4}$',
        '$0{,}375 = \\frac{3}{8}$',
        '$\\frac{5}{12} < \\frac{3}{7}$',
        '$-1\\frac{2}{3} > -1\\frac{3}{5}$',
      ],
      correctAnswer: 3,
      explanation: `Mivel $\\frac{2}{3} = \\frac{10}{15} > \\frac{9}{15} = \\frac{3}{5}$, a negatív oldalon $-1\\frac{2}{3} < -1\\frac{3}{5}$, tehát a 4. állítás hamis.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'osz8-m-9',
      question: `Melyik a **kisebb**: $\\frac{13}{27}$ vagy $\\frac{17}{33}$?`,
      options: ['$\\frac{13}{27}$', '$\\frac{17}{33}$', 'Egyenlők', 'Csak számológéppel dönthető el'],
      correctAnswer: 0,
      explanation: `Viszonyítsunk $\\frac{1}{2}$-hez! $\\frac{13}{27} < \\frac{1}{2}$ (mert $13 \\cdot 2 = 26 < 27$), míg $\\frac{17}{33} > \\frac{1}{2}$ (mert $17 \\cdot 2 = 34 > 33$).`,
      questionTypeBadge: 'Viszonyítás félhez',
      figure: (
        <CompareBars
          rows={[
            { parts: 27, filled: 13, label: { n: 13, d: 27 } },
            { parts: 33, filled: 17, label: { n: 17, d: 33 }, altColor: true },
          ]}
          guideAt={0.5}
          guideLabel="1/2"
        />
      ),
    },
    {
      id: 'osz8-m-10',
      question: `Rendezd **csökkenő** sorrendbe: $0{,}45$, $\\frac{4}{9}$, $\\frac{5}{11}$!`,
      options: [
        '$0{,}45 > \\frac{5}{11} > \\frac{4}{9}$',
        '$\\frac{5}{11} > 0{,}45 > \\frac{4}{9}$',
        '$\\frac{4}{9} > 0{,}45 > \\frac{5}{11}$',
        '$\\frac{5}{11} > \\frac{4}{9} > 0{,}45$',
      ],
      correctAnswer: 1,
      explanation: `Tizedes alakban: $\\frac{5}{11} = 0{,}4545\\dots > 0{,}4500 > 0{,}4444\\dots = \\frac{4}{9}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
  ],
  hard: [
    {
      id: 'osz8-h-1',
      question: `Melyik szám van **közelebb az 1-hez**: $\\frac{11}{12}$ vagy $1{,}08$?`,
      options: ['$\\frac{11}{12}$', 'Egyforma távolságra vannak', '$1{,}08$', 'Nem eldönthető'],
      correctAnswer: 2,
      explanation: `Távolságok 1-től: $1 - \\frac{11}{12} = \\frac{1}{12} = 0{,}0833\\dots$, míg $1{,}08 - 1 = 0{,}08$. Mivel $0{,}08 < 0{,}0833\\dots$, az **$1{,}08$** van közelebb.`,
      questionTypeBadge: 'Távolság 1-től',
    },
    {
      id: 'osz8-h-2',
      question: `Hány olyan $\\frac{n}{15}$ alakú pozitív tört van, amely $\\frac{2}{5}$ és $\\frac{3}{4}$ közé esik?`,
      options: ['4', '6', '7', '5'],
      correctAnswer: 3,
      explanation: `60-as nevezővel: $\\frac{2}{5} = \\frac{24}{60}$, $\\frac{3}{4} = \\frac{45}{60}$, és $\\frac{n}{15} = \\frac{4n}{60}$. Tehát $24 < 4n < 45 \\Rightarrow 6 < n < 11{,}25$, így $n \\in \\{7, 8, 9, 10, 11\\}$ (**5** darab).`,
      questionTypeBadge: 'Köztes törtek',
    },
    {
      id: 'osz8-h-3',
      question: `Melyik a **legkisebb** egész $n$, amelyre $\\frac{n}{n + 1} > 0{,}92$?`,
      options: ['12', '11', '13', '92'],
      correctAnswer: 0,
      explanation: `$1 - \\frac{1}{n + 1} > 0{,}92 \\iff \\frac{1}{n + 1} < 0{,}08 = \\frac{2}{25} \\iff n + 1 > 12{,}5 \\iff n \\ge 12$. Ellenőrzés: $\\frac{11}{12} \\approx 0{,}9167 < 0{,}92$, $\\frac{12}{13} \\approx 0{,}9231 > 0{,}92$.`,
      questionTypeBadge: 'Paraméteres egyenlőtlenség',
    },
    {
      id: 'osz8-h-4',
      question: `Melyik a **nagyobb**: $-\\frac{15}{19}$ vagy $-\\frac{19}{23}$?`,
      options: ['$-\\frac{19}{23}$', '$-\\frac{15}{19}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `Pozitívként mindkettőből 4 egység hiányzik 1-hez: $\\frac{4}{19} > \\frac{4}{23}$, így $\\frac{15}{19} < \\frac{19}{23}$. Negatív előjellel megfordul: $-\\frac{15}{19} > -\\frac{19}{23}$.`,
      questionTypeBadge: 'Negatív kiegészítés',
      figure: <CrossCompare left={{ n: 15, d: 19, neg: true }} right={{ n: 19, d: 23, neg: true }} relation="?" />,
    },
    {
      id: 'osz8-h-5',
      question: `Ha $a > b > 0$, akkor az alábbiak közül melyik a **legnagyobb**?`,
      options: ['$\\frac{b}{a}$', '$\\frac{a}{a + b}$', '$\\frac{a}{b}$', '$\\frac{b}{a + b}$'],
      correctAnswer: 2,
      explanation: `Mivel $a > b > 0$, a $\\frac{a}{b} > 1$, míg a másik három tört mind kisebb 1-nél!`,
      questionTypeBadge: 'Betűs összehasonlítás',
    },
    {
      id: 'osz8-h-6',
      question: `Melyik tört van pontosan **félúton** $-\\frac{3}{4}$ és $\\frac{1}{6}$ között a számegyenesen?`,
      options: ['$-\\frac{5}{12}$', '$-\\frac{1}{4}$', '$-\\frac{1}{3}$', '$-\\frac{7}{24}$'],
      correctAnswer: 3,
      explanation: `A két szám átlaga: $\\frac{-\\frac{3}{4} + \\frac{1}{6}}{2} = \\frac{\\frac{-9 + 2}{12}}{2} = \\frac{-7}{24} = -\\frac{7}{24}$.`,
      questionTypeBadge: 'Számegyenes felezőpont',
      figure: (
        <FractionNumberLine
          from={-1}
          to={1}
          ticks={12}
          marks={[
            { value: -0.75, label: { n: 3, d: 4, neg: true } },
            { value: -7 / 24, label: '?', highlight: true },
            { value: 1 / 6, label: { n: 1, d: 6 } },
          ]}
        />
      ),
    },
    {
      id: 'osz8-h-7',
      question: `Hány pozitív egész $n$-re teljesül: $\\frac{2}{7} < \\frac{5}{n} < \\frac{1}{2}$?`,
      options: ['7', '6', '8', '5'],
      correctAnswer: 0,
      explanation: `Közös számlálóval (10): $\\frac{10}{35} < \\frac{10}{2n} < \\frac{10}{20} \\Rightarrow 20 < 2n < 35 \\Rightarrow 10 < n < 17{,}5$. Tehát $n \\in \\{11, 12, 13, 14, 15, 16, 17\\}$ (**7** darab).`,
      questionTypeBadge: 'Közös számláló',
    },
    {
      id: 'osz8-h-8',
      question: `Rendezd **növekvő** sorrendbe: $-\\frac{11}{9}$, $-1{,}2$, $-\\frac{7}{6}$, $-1{,}25$!`,
      options: [
        '$-1{,}25 < -1{,}2 < -\\frac{11}{9} < -\\frac{7}{6}$',
        '$-1{,}25 < -\\frac{11}{9} < -1{,}2 < -\\frac{7}{6}$',
        '$-\\frac{11}{9} < -1{,}25 < -1{,}2 < -\\frac{7}{6}$',
        '$-\\frac{7}{6} < -1{,}2 < -\\frac{11}{9} < -1{,}25$',
      ],
      correctAnswer: 1,
      explanation: `Tizedes alakban: $-1{,}25 < -1{,}222\\dots (-\\frac{11}{9}) < -1{,}20 < -1{,}166\\dots (-\\frac{7}{6})$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz8-h-9',
      question: `A számegyenesen a P pont $-\\frac{5}{8}$-nál, a Q pont $-\\frac{2}{3}$-nál áll. Melyik állítás **igaz**?`,
      options: [
        'Q jobbra van P-től',
        'P és Q egybeesik',
        'P jobbra van Q-tól, a távolságuk $\\frac{1}{24}$',
        'P balra van Q-tól, a távolságuk $\\frac{1}{24}$',
      ],
      correctAnswer: 2,
      explanation: `24-es nevezővel: $P = -\\frac{15}{24}$ és $Q = -\\frac{16}{24}$. Mivel $-15 > -16$, **P jobbra van Q-tól**, távolságuk $\\frac{1}{24}$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={-1}
          to={0}
          ticks={8}
          marks={[{ value: -5 / 8, label: 'P', highlight: true }]}
        />
      ),
    },
    {
      id: 'osz8-h-10',
      question: `Ha $x = \\frac{2024}{2025}$ és $y = \\frac{2025}{2026}$, akkor melyik igaz?`,
      options: ['$x > y$', '$x = y$', '$x + y = 2$', '$x < y$'],
      correctAnswer: 3,
      explanation: `Kiegészítés 1-re: $x$-ből $\\frac{1}{2025}$, $y$-ból $\\frac{1}{2026}$ hiányzik. Mivel $\\frac{1}{2026} < \\frac{1}{2025}$, ezért $x < y$.`,
      questionTypeBadge: 'Olimpiai / felvételi trükk',
    },
  ],
  cheatSheets: [
    {
      title: 'Negatív törtek sorrendje',
      items: [
        'Negatív oldalon megfordul a reláció: ha a > b, akkor −a < −b.',
        'Amelyik közelebb van a 0-hoz, az a nagyobb: −2/3 > −3/4.',
        'Közös nevezőnél / keresztbe szorzásnál a mínuszjelet mindig a számlálóba tedd!',
      ],
    },
    {
      title: 'Tört és tizedes tört',
      items: [
        'Hasznos alakok: 1/4 = 0,25; 3/4 = 0,75; 1/8 = 0,125; 5/8 = 0,625.',
        'Végtelen tizedesek: 1/3 = 0,333…; 2/3 = 0,666…; 1/6 = 0,166…; 5/6 = 0,833…',
      ],
    },
    {
      title: 'Köztes törtek és egyenlőtlenségek',
      items: [
        'Két tört közé bővítéssel mindig találsz új törtet (pl. 3/7 = 6/14 és 4/7 = 8/14 → 7/14).',
        'Felezőpont a számegyenesen: a két szám átlaga, (a + b) / 2.',
      ],
    },
    {
      title: 'Kiegészítés 1-re és közös számláló',
      items: [
        'Valódi törteknél: amelyikből kevesebb hiányzik 1-hez, az a nagyobb (2025/2026 > 2024/2025).',
        'Ismeretlen a nevezőben (pl. 2/7 < 5/n < 1/2)? Hozz közös számlálóra, és fordítsd meg a relációt!',
      ],
    },
  ],
};
