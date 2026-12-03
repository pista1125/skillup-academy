import type { PracticeQuizSet } from '../../../../types';
import { FractionNumberLine } from '../../figures';
import { CommonDenomAdd } from '../figures';

/**
 * 2.4 Törtek összeadása és kivonása – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Negatív törtek, negatív vegyes számok, zárójelek, törtek és tizedes törtek vegyesen, egyenletek, felvételi számolások.
 */
export const osszeadasKivonasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ok8-e-1',
      question: `Számítsd ki: $-\\frac{5}{6} + \\frac{1}{4}$`,
      options: ['$-\\frac{7}{12}$', '$-\\frac{4}{2}$', '$-\\frac{13}{12}$', '$\\frac{7}{12}$'],
      correctAnswer: 0,
      explanation: `12-es nevezővel: $\\frac{-10 + 3}{12} = -\\frac{7}{12}$.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'ok8-e-2',
      question: `Számítsd ki: $\\frac{2}{3} - \\left(-\\frac{1}{6}\\right)$`,
      options: ['$\\frac{1}{2}$', '$\\frac{5}{6}$', '$-\\frac{5}{6}$', '$\\frac{3}{9}$'],
      correctAnswer: 1,
      explanation: `Két mínusz plusz: $\\frac{2}{3} + \\frac{1}{6} = \\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.`,
      questionTypeBadge: 'Előjelek',
    },
    {
      id: 'ok8-e-3',
      question: `Számítsd ki: $-\\frac{3}{4} - \\frac{1}{2}$`,
      options: ['$-\\frac{1}{4}$', '$-\\frac{4}{6}$', '$-1\\frac{1}{4}$', '$\\frac{5}{4}$'],
      correctAnswer: 2,
      explanation: `4-es nevezővel: $\\frac{-3 - 2}{4} = -\\frac{5}{4} = -1\\frac{1}{4}$.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'ok8-e-4',
      question: `Számítsd ki tört alakban: $\\frac{1}{3} + 0{,}5$`,
      options: ['$\\frac{3}{5}$', '$\\frac{2}{3}$', '$\\frac{7}{6}$', '$\\frac{5}{6}$'],
      correctAnswer: 3,
      explanation: `$0{,}5 = \\frac{1}{2}$, tehát $\\frac{1}{3} + \\frac{1}{2} = \\frac{2 + 3}{6} = \\frac{5}{6}$.`,
      questionTypeBadge: 'Tört és tizedes',
      figure: <CommonDenomAdd a={1} b={3} c={1} d={2} common={6} showResult={false} />,
    },
    {
      id: 'ok8-e-5',
      question: `Számítsd ki: $1\\frac{1}{4} - 2\\frac{3}{4}$`,
      options: ['$-1\\frac{1}{2}$', '$-1\\frac{1}{4}$', '$1\\frac{1}{2}$', '$-2\\frac{1}{2}$'],
      correctAnswer: 0,
      explanation: `$\\frac{5}{4} - \\frac{11}{4} = -\\frac{6}{4} = -\\frac{3}{2} = -1\\frac{1}{2}$.`,
      questionTypeBadge: 'Vegyes számok',
    },
    {
      id: 'ok8-e-6',
      question: `Számítsd ki: $-\\frac{2}{5} - \\left(-\\frac{7}{10}\\right)$`,
      options: ['$-\\frac{11}{10}$', '$\\frac{3}{10}$', '$-\\frac{3}{10}$', '$\\frac{9}{10}$'],
      correctAnswer: 1,
      explanation: `$-\\frac{4}{10} + \\frac{7}{10} = \\frac{3}{10}$.`,
      questionTypeBadge: 'Előjelek',
    },
    {
      id: 'ok8-e-7',
      question: `Melyik $x$-re igaz: $x + \\frac{3}{4} = \\frac{1}{2}$?`,
      options: ['$1\\frac{1}{4}$', '$\\frac{1}{4}$', '$-\\frac{1}{4}$', '$-\\frac{1}{2}$'],
      correctAnswer: 2,
      explanation: `$x = \\frac{1}{2} - \\frac{3}{4} = \\frac{2 - 3}{4} = -\\frac{1}{4}$.`,
      questionTypeBadge: 'Egyenlet',
    },
    {
      id: 'ok8-e-8',
      question: `Számítsd ki: $\\frac{3}{4} - 0{,}25 + \\frac{1}{2}$`,
      options: ['$\\frac{1}{2}$', '$1\\frac{1}{2}$', '$\\frac{3}{4}$', '1'],
      correctAnswer: 3,
      explanation: `$0{,}75 - 0{,}25 + 0{,}5 = 1$.`,
      questionTypeBadge: 'Tört és tizedes',
    },
    {
      id: 'ok8-e-9',
      question: `Mennyi $-2\\frac{1}{3} + \\frac{2}{3}$?`,
      options: ['$-1\\frac{2}{3}$', '$-2\\frac{1}{3}$', '$-3$', '$-1\\frac{1}{3}$'],
      correctAnswer: 0,
      explanation: `Áltörtben: $-\\frac{7}{3} + \\frac{2}{3} = -\\frac{5}{3} = -1\\frac{2}{3}$.`,
      questionTypeBadge: 'Negatív vegyes szám',
    },
    {
      id: 'ok8-e-10',
      question: `A számegyenesen a $-\\frac{3}{4}$ ponttól jobbra lépünk $\\frac{5}{4}$-et. Hová érkezünk?`,
      options: ['$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$', '$-2$'],
      correctAnswer: 1,
      explanation: `$-\\frac{3}{4} + \\frac{5}{4} = \\frac{2}{4} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={-1}
          to={1}
          ticks={4}
          marks={[{ value: -0.75, label: { n: 3, d: 4, neg: true }, highlight: true }]}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'ok8-m-1',
      question: `Számítsd ki: $\\frac{5}{6} - \\left(\\frac{3}{4} - \\frac{1}{3}\\right)$`,
      options: ['$-\\frac{1}{4}$', '$\\frac{5}{12}$', '$\\frac{7}{12}$', '$\\frac{1}{4}$'],
      correctAnswer: 1,
      explanation: `Zárójelben: $\\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$. Utána $\\frac{10}{12} - \\frac{5}{12} = \\frac{5}{12}$.`,
      questionTypeBadge: 'Zárójeles művelet',
    },
    {
      id: 'ok8-m-2',
      question: `Számítsd ki: $-1\\frac{2}{3} - 2\\frac{1}{6}$`,
      options: ['$-3\\frac{5}{6}$', '$-3\\frac{1}{2}$', '$-1\\frac{1}{2}$', '$-3\\frac{3}{9}$'],
      correctAnswer: 0,
      explanation: `Mindkettő negatív, az abszolút értékek összeadódnak: $-\\left(1\\frac{4}{6} + 2\\frac{1}{6}\\right) = -3\\frac{5}{6}$.`,
      questionTypeBadge: 'Negatív vegyes szám',
    },
    {
      id: 'ok8-m-3',
      question: `Számítsd ki tört alakban: $\\frac{5}{6} - 0{,}25 + \\frac{1}{3}$`,
      options: ['$\\frac{7}{12}$', '$1\\frac{1}{12}$', '$\\frac{11}{12}$', '$\\frac{5}{12}$'],
      correctAnswer: 2,
      explanation: `$0{,}25 = \\frac{1}{4}$. 12-es nevezővel: $\\frac{10 - 3 + 4}{12} = \\frac{11}{12}$.`,
      questionTypeBadge: 'Tört és tizedes',
    },
    {
      id: 'ok8-m-4',
      question: `Melyik $x$-re teljesül: $\\frac{5}{8} - x = \\frac{7}{12}$?`,
      options: ['$1\\frac{5}{24}$', '$-\\frac{1}{24}$', '$\\frac{1}{12}$', '$\\frac{1}{24}$'],
      correctAnswer: 3,
      explanation: `$x = \\frac{5}{8} - \\frac{7}{12} = \\frac{15 - 14}{24} = \\frac{1}{24}$.`,
      questionTypeBadge: 'Egyenlet',
    },
    {
      id: 'ok8-m-5',
      question: `Számítsd ki: $-\\frac{3}{5} + 0{,}4 - \\left(-\\frac{7}{10}\\right)$`,
      options: ['$\\frac{1}{2}$', '$-\\frac{9}{10}$', '$\\frac{9}{10}$', '$-\\frac{1}{2}$'],
      correctAnswer: 0,
      explanation: `Tizedesben: $-0{,}6 + 0{,}4 + 0{,}7 = 0{,}5 = \\frac{1}{2}$.`,
      questionTypeBadge: 'Tört és tizedes',
    },
    {
      id: 'ok8-m-6',
      question: `Számítsd ki ügyesen: $\\frac{4}{11} - \\frac{5}{8} + \\frac{7}{11} - \\frac{3}{8}$`,
      options: ['2', '0', '$-1$', '$\\frac{1}{2}$'],
      correctAnswer: 1,
      explanation: `$\\left(\\frac{4}{11} + \\frac{7}{11}\\right) - \\left(\\frac{5}{8} + \\frac{3}{8}\\right) = 1 - 1 = 0$!`,
      questionTypeBadge: 'Ügyes csoportosítás',
    },
    {
      id: 'ok8-m-7',
      question: `Számítsd ki: $2\\frac{1}{4} - 3\\frac{5}{6}$`,
      options: ['$-1\\frac{1}{12}$', '$-1\\frac{5}{12}$', '$-1\\frac{7}{12}$', '$1\\frac{7}{12}$'],
      correctAnswer: 2,
      explanation: `12-es nevezővel: $\\frac{27}{12} - \\frac{46}{12} = -\\frac{19}{12} = -1\\frac{7}{12}$.`,
      questionTypeBadge: 'Vegyes számok',
    },
    {
      id: 'ok8-m-8',
      question: `Mennyit kell adni a $-\\frac{5}{6}$-hoz, hogy $\\frac{1}{4}$-et kapjunk?`,
      options: ['$-\\frac{7}{12}$', '$\\frac{7}{12}$', '$-1\\frac{1}{12}$', '$1\\frac{1}{12}$'],
      correctAnswer: 3,
      explanation: `$\\frac{1}{4} - \\left(-\\frac{5}{6}\\right) = \\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12} = 1\\frac{1}{12}$.`,
      questionTypeBadge: 'Hiányzó tag',
      figure: (
        <FractionNumberLine
          from={-1}
          to={1}
          ticks={12}
          marks={[
            { value: -10 / 12, label: { n: 5, d: 6, neg: true } },
            { value: 3 / 12, label: { n: 1, d: 4 }, highlight: true },
          ]}
        />
      ),
    },
    {
      id: 'ok8-m-9',
      question: `Számítsd ki: $3 - \\left(1\\frac{2}{3} - \\frac{3}{4}\\right)$`,
      options: ['$2\\frac{1}{12}$', '$\\frac{7}{12}$', '$1\\frac{11}{12}$', '$2\\frac{5}{12}$'],
      correctAnswer: 0,
      explanation: `Zárójelben: $\\frac{20}{12} - \\frac{9}{12} = \\frac{11}{12}$. Utána $3 - \\frac{11}{12} = 2\\frac{1}{12}$.`,
      questionTypeBadge: 'Zárójeles művelet',
    },
    {
      id: 'ok8-m-10',
      question: `Melyik $x$-re igaz: $x - 1\\frac{1}{2} = -\\frac{5}{6}$?`,
      options: ['$-2\\frac{1}{3}$', '$\\frac{2}{3}$', '$-\\frac{2}{3}$', '$2\\frac{1}{3}$'],
      correctAnswer: 1,
      explanation: `$x = -\\frac{5}{6} + \\frac{9}{6} = \\frac{4}{6} = \\frac{2}{3}$.`,
      questionTypeBadge: 'Egyenlet',
    },
  ],
  hard: [
    {
      id: 'ok8-h-1',
      question: `Számítsd ki: $-2\\frac{1}{3} - \\left(-1\\frac{3}{4} + 0{,}5\\right)$`,
      options: ['$-3\\frac{7}{12}$', '$-\\frac{1}{12}$', '$-1\\frac{1}{12}$', '$1\\frac{1}{12}$'],
      correctAnswer: 2,
      explanation: `Zárójelben: $-1{,}75 + 0{,}5 = -1{,}25 = -\\frac{5}{4}$. Utána $-\\frac{7}{3} - \\left(-\\frac{5}{4}\\right) = \\frac{-28 + 15}{12} = -\\frac{13}{12} = -1\\frac{1}{12}$.`,
      questionTypeBadge: 'Felvételi számolás',
    },
    {
      id: 'ok8-h-2',
      question: `Számítsd ki: $\\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\frac{1}{4 \\cdot 5}$`,
      options: ['$\\frac{3}{5}$', '$\\frac{5}{6}$', '$\\frac{7}{10}$', '$\\frac{4}{5}$'],
      correctAnswer: 3,
      explanation: `Teleszkópos trükk: $\\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right) + \\left(\\frac{1}{4} - \\frac{1}{5}\\right) = 1 - \\frac{1}{5} = \\frac{4}{5}$!`,
      questionTypeBadge: 'Teleszkópos összeg',
    },
    {
      id: 'ok8-h-3',
      question: `Melyik $x$-re igaz: $\\frac{3}{4} - \\left(x - \\frac{1}{6}\\right) = \\frac{5}{12}$?`,
      options: ['$\\frac{1}{2}$', '$\\frac{1}{6}$', '$-\\frac{1}{2}$', '$\\frac{1}{3}$'],
      correctAnswer: 0,
      explanation: `$\\frac{9}{12} - x + \\frac{2}{12} = \\frac{5}{12} \\Rightarrow \\frac{11}{12} - x = \\frac{5}{12} \\Rightarrow x = \\frac{6}{12} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
    {
      id: 'ok8-h-4',
      question: `Ha $a = -\\frac{2}{3}$ és $b = \\frac{3}{4}$, mennyi $|a + b| - |a - b|$?`,
      options: ['$1\\frac{1}{2}$', '$-1\\frac{1}{3}$', '$1\\frac{1}{3}$', '$-\\frac{1}{2}$'],
      correctAnswer: 1,
      explanation: `$a + b = \\frac{-8 + 9}{12} = \\frac{1}{12}$, így $|a + b| = \\frac{1}{12}$. $a - b = -\\frac{17}{12}$, így $|a - b| = \\frac{17}{12}$. Különbségük: $\\frac{1 - 17}{12} = -\\frac{16}{12} = -1\\frac{1}{3}$.`,
      questionTypeBadge: 'Abszolút érték',
    },
    {
      id: 'ok8-h-5',
      question: `Egy medencét az egyik csap 1 óra alatt a $\\frac{1}{4}$-éig, a másik a $\\frac{1}{6}$-áig tölti meg, a lefolyó pedig 1 óra alatt a $\\frac{1}{12}$-ét engedi le. Ha mindhárom nyitva van, 1 óra alatt a medence hányad része telik meg?`,
      options: ['$\\frac{5}{12}$', '$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{4}$'],
      correctAnswer: 2,
      explanation: `12-es nevezővel: $\\frac{3}{12} + \\frac{2}{12} - \\frac{1}{12} = \\frac{4}{12} = \\frac{1}{3}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'ok8-h-6',
      question: `Számítsd ki: $\\frac{7}{15} - 0{,}6 + \\frac{4}{5} - \\frac{2}{3}$`,
      options: ['$\\frac{1}{3}$', '$-\\frac{1}{15}$', '$\\frac{1}{15}$', '0'],
      correctAnswer: 3,
      explanation: `$0{,}6 = \\frac{3}{5}$. 15-ös nevezővel: $\\frac{7 - 9 + 12 - 10}{15} = \\frac{0}{15} = 0$!`,
      questionTypeBadge: 'Felvételi számolás',
    },
    {
      id: 'ok8-h-7',
      question: `Két szám összege $\\frac{5}{6}$, különbségük $\\frac{1}{6}$. Melyik a **nagyobbik** szám?`,
      options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{2}{3}$', '$\\frac{5}{12}$'],
      correctAnswer: 0,
      explanation: `A két egyenletet összeadva $2a = \\frac{5}{6} + \\frac{1}{6} = 1 \\Rightarrow a = \\frac{1}{2}$ (a kisebbik $\\frac{1}{3}$).`,
      questionTypeBadge: 'Összeg és különbség',
    },
    {
      id: 'ok8-h-8',
      question: `Melyik $n$ egész számra igaz: $\\frac{1}{3} + \\frac{1}{6} + \\frac{1}{n} = \\frac{7}{10}$?`,
      options: ['4', '5', '6', '10'],
      correctAnswer: 1,
      explanation: `$\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$. Így $\\frac{1}{n} = \\frac{7}{10} - \\frac{5}{10} = \\frac{2}{10} = \\frac{1}{5} \\Rightarrow n = 5$.`,
      questionTypeBadge: 'Egyenlet',
    },
    {
      id: 'ok8-h-9',
      question: `A számegyenesen a P pont $-1\\frac{1}{3}$-nál, a Q pont $\\frac{5}{6}$-nál áll. Mekkora a két pont távolsága?`,
      options: ['$1\\frac{1}{2}$', '$\\frac{1}{2}$', '$2\\frac{1}{6}$', '$1\\frac{5}{6}$'],
      correctAnswer: 2,
      explanation: `$\\frac{5}{6} - \\left(-1\\frac{1}{3}\\right) = \\frac{5}{6} + \\frac{8}{6} = \\frac{13}{6} = 2\\frac{1}{6}$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={-2}
          to={1}
          ticks={6}
          marks={[
            { value: -4 / 3, label: 'P' },
            { value: 5 / 6, label: 'Q', highlight: true },
          ]}
        />
      ),
    },
    {
      id: 'ok8-h-10',
      question: `Számítsd ki: $\\left(1 - \\frac{1}{2}\\right) + \\left(1 - \\frac{1}{3}\\right) + \\left(1 - \\frac{1}{6}\\right)$`,
      options: ['$1\\frac{1}{2}$', '3', '$2\\frac{1}{2}$', '2'],
      correctAnswer: 3,
      explanation: `Csoportosítva: $3 - \\left(\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6}\\right) = 3 - 1 = 2$!`,
      questionTypeBadge: 'Ügyes csoportosítás',
    },
  ],
  cheatSheets: [
    {
      title: 'Negatív törtek és előjelek',
      items: [
        'A közös nevező mindig maradjon pozitív, az előjeleket a számlálóban kezeld!',
        'Két mínusz plusz: a − (−b) = a + b.',
        'Zárójel előtt mínusz: a − (b − c) = a − b + c.',
      ],
    },
    {
      title: 'Negatív vegyes számok',
      items: [
        '−2 1/3 = −(2 + 1/3) = −7/3 (SOHA nem −2 + 1/3!).',
        'Negatív vegyes számnál mindig írd át áltörtbe a biztonság kedvéért.',
      ],
    },
    {
      title: 'Törtek és tizedes törtek',
      items: [
        'Ha van benne 3-as, 6-os, 7-es vagy 9-es nevező, váltsd a tizedes törtet közönséges törtbe!',
        '0,25 = 1/4; 0,5 = 1/2; 0,75 = 3/4; 0,2 = 1/5; 0,4 = 2/5; 0,6 = 3/5.',
      ],
    },
    {
      title: 'Felvételi trükkök',
      items: [
        'Azonos nevezőjű tagokat vonj össze először!',
        'Teleszkópos összeg: 1/(n·(n+1)) = 1/n − 1/(n+1).',
      ],
    },
  ],
};
