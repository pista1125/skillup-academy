import type { PracticeQuizSet } from '../../../../types';
import { FractionNumberLine } from '../../figures';
import { CompareBars, CrossCompare } from '../figures';

/**
 * 2.3 Törtek összehasonlítása és sorba rendezése – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Közös nevező, közös számláló, félhez/egészhez viszonyítás, vegyes számok és áltörtek, számegyenes, sorba rendezés.
 */
export const osszehasonlitasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz6-e-1',
      question: `Melyik tört a **nagyobb**: $\\frac{5}{6}$ vagy $\\frac{7}{9}$?`,
      options: ['$\\frac{5}{6}$', '$\\frac{7}{9}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 0,
      explanation: `Közös nevező a 18: $\\frac{5}{6} = \\frac{15}{18}$ és $\\frac{7}{9} = \\frac{14}{18}$, tehát $\\frac{5}{6} > \\frac{7}{9}$.`,
      questionTypeBadge: 'Közös nevező',
      figure: <CrossCompare left={{ n: 5, d: 6 }} right={{ n: 7, d: 9 }} relation="?" />,
    },
    {
      id: 'osz6-e-2',
      question: `Melyik jel hiányzik: $\\frac{4}{9} \\;\\square\\; \\frac{4}{7}$?`,
      options: ['$>$', '$<$', '$=$', '$\\ge$'],
      correctAnswer: 1,
      explanation: `Egyenlő számláló esetén a nagyobb nevezőjű tört a kisebb: $\\frac{4}{9} < \\frac{4}{7}$.`,
      questionTypeBadge: 'Egyenlő számláló',
    },
    {
      id: 'osz6-e-3',
      question: `Melyik tört **nagyobb** 1 egésznél?`,
      options: ['$\\frac{8}{9}$', '$\\frac{11}{12}$', '$\\frac{7}{6}$', '$\\frac{5}{5}$'],
      correctAnswer: 2,
      explanation: `Akkor nagyobb egy tört 1-nél, ha a számlálója nagyobb a nevezőjénél: $\\frac{7}{6} = 1\\frac{1}{6} > 1$.`,
      questionTypeBadge: 'Viszonyítás egészhez',
    },
    {
      id: 'osz6-e-4',
      question: `Melyik szám a **nagyobb**: $2\\frac{5}{7}$ vagy $3\\frac{1}{9}$?`,
      options: ['$2\\frac{5}{7}$', 'Egyenlők', 'Csak közös nevezővel dönthető el', '$3\\frac{1}{9}$'],
      correctAnswer: 3,
      explanation: `Előbb az egész részeket hasonlítjuk össze: $3 > 2$, tehát $3\\frac{1}{9} > 2\\frac{5}{7}$.`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'osz6-e-5',
      question: `Melyik tört **kisebb** a félnél ($\\frac{1}{2}$)?`,
      options: ['$\\frac{4}{9}$', '$\\frac{5}{8}$', '$\\frac{7}{12}$', '$\\frac{6}{10}$'],
      correctAnswer: 0,
      explanation: `9 fele $4{,}5$, a 4 kisebb ennél, tehát $\\frac{4}{9} < \\frac{1}{2}$. A többi mind nagyobb $\\frac{1}{2}$-nél.`,
      questionTypeBadge: 'Viszonyítás félhez',
      figure: (
        <CompareBars
          rows={[
            { parts: 9, filled: 4, label: { n: 4, d: 9 } },
            { parts: 8, filled: 5, label: { n: 5, d: 8 }, altColor: true },
          ]}
          guideAt={0.5}
          guideLabel="1/2"
        />
      ),
    },
    {
      id: 'osz6-e-6',
      question: `Melyik tört a **nagyobb**: $\\frac{7}{12}$ vagy $\\frac{2}{3}$?`,
      options: ['$\\frac{7}{12}$', '$\\frac{2}{3}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `Bővítsük a $\\frac{2}{3}$-ot 12-es nevezőre: $\\frac{2}{3} = \\frac{8}{12} > \\frac{7}{12}$.`,
      questionTypeBadge: 'Közös nevező',
    },
    {
      id: 'osz6-e-7',
      question: `Melyik pont jelöli a **legnagyobb** számot a számegyenesen?`,
      options: ['A', 'B', 'D', 'C'],
      correctAnswer: 2,
      explanation: `A számegyenesen a számok balról jobbra nőnek, így a legjobbra lévő **D** pont a legnagyobb.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={0}
          to={2}
          ticks={4}
          marks={[
            { value: 0.25, label: 'A' },
            { value: 0.75, label: 'B' },
            { value: 1.25, label: 'C' },
            { value: 1.75, label: 'D', highlight: true },
          ]}
        />
      ),
    },
    {
      id: 'osz6-e-8',
      question: `Tedd ki a jelet: $\\frac{9}{12} \\;\\square\\; \\frac{3}{4}$`,
      options: ['$>$', '$<$', '$\\neq$', '$=$'],
      correctAnswer: 3,
      explanation: `3-mal egyszerűsítve $\\frac{9}{12} = \\frac{3}{4}$, tehát a két tört egyenlő.`,
      questionTypeBadge: 'Egyenlő törtek',
    },
    {
      id: 'osz6-e-9',
      question: `Melyik a **kisebb**: $\\frac{11}{4}$ vagy $2\\frac{1}{2}$?`,
      options: ['$2\\frac{1}{2}$', '$\\frac{11}{4}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 0,
      explanation: `$\\frac{11}{4} = 2\\frac{3}{4}$, míg $2\\frac{1}{2} = 2\\frac{2}{4}$, tehát $2\\frac{1}{2}$ a kisebb.`,
      questionTypeBadge: 'Vegyes szám és áltört',
    },
    {
      id: 'osz6-e-10',
      question: `Melyik a **legnagyobb** az alábbiak közül: $\\frac{2}{5}$, $\\frac{3}{5}$, $\\frac{1}{2}$, $\\frac{4}{10}$?`,
      options: ['$\\frac{1}{2}$', '$\\frac{3}{5}$', '$\\frac{4}{10}$', '$\\frac{2}{5}$'],
      correctAnswer: 1,
      explanation: `Tizedekben: $\\frac{3}{5} = \\frac{6}{10} > \\frac{5}{10} (= \\frac{1}{2}) > \\frac{4}{10} (= \\frac{2}{5})$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
  ],
  medium: [
    {
      id: 'osz6-m-1',
      question: `Melyik tört a **nagyobb**: $\\frac{8}{9}$ vagy $\\frac{9}{10}$?`,
      options: ['$\\frac{8}{9}$', '$\\frac{9}{10}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `Kiegészítés 1-re: $\\frac{8}{9}$-ből $\\frac{1}{9}$ hiányzik, $\\frac{9}{10}$-ből csak $\\frac{1}{10}$. Kevesebb hiányzik, tehát $\\frac{9}{10} > \\frac{8}{9}$.`,
      questionTypeBadge: 'Kiegészítés egészre',
      figure: (
        <CompareBars
          rows={[
            { parts: 9, filled: 8, label: { n: 8, d: 9 }, highlightRest: true },
            { parts: 10, filled: 9, label: { n: 9, d: 10 }, highlightRest: true, altColor: true },
          ]}
        />
      ),
    },
    {
      id: 'osz6-m-2',
      question: `Melyik a **nagyobb**: $\\frac{3}{13}$ vagy $\\frac{6}{25}$?`,
      options: ['$\\frac{6}{25}$', '$\\frac{3}{13}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 0,
      explanation: `Közös számlálóval gyors: $\\frac{3}{13} = \\frac{6}{26}$. Egyenlő számlálónál a kisebb nevezőjű a nagyobb: $\\frac{6}{25} > \\frac{6}{26}$.`,
      questionTypeBadge: 'Közös számláló',
    },
    {
      id: 'osz6-m-3',
      question: `Rendezd **növekvő** sorrendbe: $\\frac{3}{4}$, $\\frac{2}{3}$, $\\frac{5}{6}$, $\\frac{1}{2}$!`,
      options: [
        '$\\frac{1}{2} < \\frac{3}{4} < \\frac{2}{3} < \\frac{5}{6}$',
        '$\\frac{2}{3} < \\frac{1}{2} < \\frac{3}{4} < \\frac{5}{6}$',
        '$\\frac{1}{2} < \\frac{2}{3} < \\frac{3}{4} < \\frac{5}{6}$',
        '$\\frac{5}{6} < \\frac{3}{4} < \\frac{2}{3} < \\frac{1}{2}$',
      ],
      correctAnswer: 2,
      explanation: `12-es nevezővel: $\\frac{6}{12} < \\frac{8}{12} < \\frac{9}{12} < \\frac{10}{12}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz6-m-4',
      question: `Melyik szám **nagyobb**: $\\frac{17}{5}$ vagy $3\\frac{1}{2}$?`,
      options: ['$\\frac{17}{5}$', 'Egyenlők', 'Csak tizedessel dönthető el', '$3\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `$\\frac{17}{5} = 3\\frac{2}{5}$. A törtrészeknél $\\frac{2}{5} < \\frac{1}{2}$, tehát $3\\frac{1}{2}$ a nagyobb.`,
      questionTypeBadge: 'Vegyes szám és áltört',
    },
    {
      id: 'osz6-m-5',
      question: `Melyik reláció **igaz**?`,
      options: ['$\\frac{5}{8} < \\frac{7}{11}$', '$\\frac{5}{8} > \\frac{7}{11}$', '$\\frac{5}{8} = \\frac{7}{11}$', '$\\frac{5}{8} > \\frac{3}{4}$'],
      correctAnswer: 0,
      explanation: `Keresztbe szorzással: $5 \\cdot 11 = 55$ és $7 \\cdot 8 = 56$. Mivel $55 < 56$, ezért $\\frac{5}{8} < \\frac{7}{11}$.`,
      questionTypeBadge: 'Keresztbe szorzás',
      figure: <CrossCompare left={{ n: 5, d: 8 }} right={{ n: 7, d: 11 }} relation="?" />,
    },
    {
      id: 'osz6-m-6',
      question: `Mely természetes $n$ számokra igaz: $\\frac{1}{4} < \\frac{n}{12} < \\frac{2}{3}$?`,
      options: ['$n = 3, 4, 5, 6, 7$', '$n = 4, 5, 6, 7$', '$n = 4, 5, 6, 7, 8$', '$n = 5, 6$'],
      correctAnswer: 1,
      explanation: `12-es nevezővel: $\\frac{3}{12} < \\frac{n}{12} < \\frac{8}{12}$, tehát $3 < n < 8 \\Rightarrow n \\in \\{4, 5, 6, 7\\}$.`,
      questionTypeBadge: 'Köztes törtek',
    },
    {
      id: 'osz6-m-7',
      question: `Melyik pont van legközelebb a $\\frac{3}{4}$-hez a számegyenesen: $\\frac{5}{8}$, $\\frac{7}{8}$, $\\frac{11}{16}$ vagy $\\frac{13}{16}$?`,
      options: ['$\\frac{5}{8}$', '$\\frac{7}{8}$', '$\\frac{13}{16}$', '$\\frac{11}{16}$ és $\\frac{13}{16}$ egyformán'],
      correctAnswer: 3,
      explanation: `$\\frac{3}{4} = \\frac{12}{16}$. A $\\frac{11}{16}$ és a $\\frac{13}{16}$ is pontosan $\\frac{1}{16}$ távolságra van tőle (míg $\\frac{5}{8} = \\frac{10}{16}$ és $\\frac{7}{8} = \\frac{14}{16}$ távolabb, $\\frac{2}{16}$-ra).`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={0}
          to={1}
          ticks={8}
          marks={[{ value: 0.75, label: { n: 3, d: 4 }, highlight: true }]}
        />
      ),
    },
    {
      id: 'osz6-m-8',
      question: `Melyik a **legkisebb** az alábbiak közül: $\\frac{3}{7}$, $\\frac{5}{9}$, $\\frac{4}{9}$, $\\frac{7}{12}$?`,
      options: ['$\\frac{4}{9}$', '$\\frac{5}{9}$', '$\\frac{3}{7}$', '$\\frac{7}{12}$'],
      correctAnswer: 2,
      explanation: `Csak $\\frac{3}{7}$ és $\\frac{4}{9}$ kisebb $\\frac{1}{2}$-nél. Keresztbe szorzással: $3 \\cdot 9 = 27 < 28 = 4 \\cdot 7$, tehát $\\frac{3}{7}$ a legkisebb.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz6-m-9',
      question: `Három futó 20 perc alatt $\\frac{7}{10}$, $\\frac{11}{15}$ és $\\frac{2}{3}$ kört futott. Ki futott a **legtöbbet**?`,
      options: ['Aki $\\frac{11}{15}$-öt', 'Aki $\\frac{7}{10}$-et', 'Aki $\\frac{2}{3}$-ot', 'Egyformán'],
      correctAnswer: 0,
      explanation: `30-as nevezővel: $\\frac{7}{10} = \\frac{21}{30}$, $\\frac{11}{15} = \\frac{22}{30}$, $\\frac{2}{3} = \\frac{20}{30}$. A legnagyobb a $\\frac{11}{15}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'osz6-m-10',
      question: `Melyik állítás **hamis**?`,
      options: [
        '$\\frac{4}{5} > \\frac{3}{4}$',
        '$\\frac{6}{7} > \\frac{7}{8}$',
        '$\\frac{9}{8} > \\frac{10}{9}$',
        '$2\\frac{2}{3} = \\frac{8}{3}$',
      ],
      correctAnswer: 1,
      explanation: `A $\\frac{6}{7} > \\frac{7}{8}$ hamis, mert a $\\frac{7}{8}$-ból csak $\\frac{1}{8}$ hiányzik az egészhez, míg a $\\frac{6}{7}$-ból $\\frac{1}{7}$, tehát $\\frac{7}{8} > \\frac{6}{7}$.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
  ],
  hard: [
    {
      id: 'osz6-h-1',
      question: `Melyik tört a **nagyobb**: $\\frac{15}{16}$ vagy $\\frac{16}{17}$?`,
      options: ['$\\frac{15}{16}$', 'Egyenlők', '$\\frac{16}{17}$', 'Nem eldönthető'],
      correctAnswer: 2,
      explanation: `Kiegészítés 1-re: $\\frac{15}{16}$-ból $\\frac{1}{16}$, $\\frac{16}{17}$-ból $\\frac{1}{17}$ hiányzik. Mivel $\\frac{1}{17} < \\frac{1}{16}$, ezért $\\frac{16}{17} > \\frac{15}{16}$.`,
      questionTypeBadge: 'Kiegészítés egészre',
    },
    {
      id: 'osz6-h-2',
      question: `Melyik tört a **nagyobb**: $\\frac{9}{8}$ vagy $\\frac{10}{9}$?`,
      options: ['$\\frac{10}{9}$', 'Egyenlők', 'Csak közös nevezővel dönthető el', '$\\frac{9}{8}$'],
      correctAnswer: 3,
      explanation: `Vegyes számként $\\frac{9}{8} = 1\\frac{1}{8}$ és $\\frac{10}{9} = 1\\frac{1}{9}$. Mivel $\\frac{1}{8} > \\frac{1}{9}$, az 1 fölött a $\\frac{9}{8}$ a nagyobb!`,
      questionTypeBadge: 'Áltörtek összehasonlítása',
    },
    {
      id: 'osz6-h-3',
      question: `Melyik tört esik a $\\frac{2}{5}$ és a $\\frac{1}{2}$ közé?`,
      options: ['$\\frac{9}{20}$', '$\\frac{7}{20}$', '$\\frac{11}{20}$', '$\\frac{3}{10}$'],
      correctAnswer: 0,
      explanation: `20-as nevezővel: $\\frac{2}{5} = \\frac{8}{20}$ és $\\frac{1}{2} = \\frac{10}{20}$. A kettő közé a **$\\frac{9}{20}$** esik.`,
      questionTypeBadge: 'Köztes törtek',
      figure: (
        <FractionNumberLine
          from={0}
          to={1}
          ticks={10}
          marks={[
            { value: 0.4, label: { n: 2, d: 5 } },
            { value: 0.5, label: { n: 1, d: 2 } },
          ]}
        />
      ),
    },
    {
      id: 'osz6-h-4',
      question: `Rendezd **csökkenő** sorrendbe: $\\frac{4}{5}$, $\\frac{7}{9}$, $\\frac{5}{6}$, $\\frac{3}{4}$!`,
      options: [
        '$\\frac{4}{5} > \\frac{5}{6} > \\frac{7}{9} > \\frac{3}{4}$',
        '$\\frac{5}{6} > \\frac{4}{5} > \\frac{7}{9} > \\frac{3}{4}$',
        '$\\frac{5}{6} > \\frac{7}{9} > \\frac{4}{5} > \\frac{3}{4}$',
        '$\\frac{3}{4} > \\frac{7}{9} > \\frac{4}{5} > \\frac{5}{6}$',
      ],
      correctAnswer: 1,
      explanation: `Hiányzó részek 1-hez: $\\frac{1}{6} < \\frac{1}{5} < \\frac{2}{9} (= \\frac{1}{4{,}5}) < \\frac{1}{4}$. Minél kevesebb hiányzik, annál nagyobb a tört: $\\frac{5}{6} > \\frac{4}{5} > \\frac{7}{9} > \\frac{3}{4}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz6-h-5',
      question: `Hány természetes $n$ számra igaz: $\\frac{1}{3} < \\frac{4}{n} < \\frac{1}{2}$?`,
      options: ['2', '4', '3', '5'],
      correctAnswer: 2,
      explanation: `Hozzuk közös számlálóra (4): $\\frac{4}{12} < \\frac{4}{n} < \\frac{4}{8}$. Egyenlő számlálónál fordított a sorrend: $8 < n < 12$, tehát $n \\in \\{9, 10, 11\\}$ (**3** darab).`,
      questionTypeBadge: 'Közös számláló',
    },
    {
      id: 'osz6-h-6',
      question: `Melyik a **legkisebb** egész szám, amely nagyobb a $\\frac{29}{6}$ törtnél?`,
      options: ['4', '6', '7', '5'],
      correctAnswer: 3,
      explanation: `$\\frac{29}{6} = 4\\frac{5}{6}$, amely 4 és 5 között van, tehát a legkisebb nála nagyobb egész az **5**.`,
      questionTypeBadge: 'Áltört és egész',
    },
    {
      id: 'osz6-h-7',
      question: `Melyik a **nagyobb**: $\\frac{19}{21}$ vagy $\\frac{23}{25}$?`,
      options: ['$\\frac{23}{25}$', '$\\frac{19}{21}$', 'Egyenlők', 'Nem eldönthető'],
      correctAnswer: 0,
      explanation: `Mindkettőből 2 egység hiányzik: $\\frac{2}{21}$ illetve $\\frac{2}{25}$. Mivel $\\frac{2}{25} < \\frac{2}{21}$, a $\\frac{23}{25}$-ből kevesebb hiányzik, így az a nagyobb.`,
      questionTypeBadge: 'Kiegészítés egészre',
      figure: <CrossCompare left={{ n: 19, d: 21 }} right={{ n: 23, d: 25 }} relation="?" />,
    },
    {
      id: 'osz6-h-8',
      question: `Egy kosárlabda-versenyen Anna 15-ből 11-szer, Béla 12-ből 9-szer, Csaba 20-ból 14-szer talált be. Kinek a **legjobb** a találati aránya?`,
      options: ['Annának', 'Bélának', 'Csabának', 'Annának és Bélának egyformán'],
      correctAnswer: 1,
      explanation: `60-as nevezővel: Anna $\\frac{11}{15} = \\frac{44}{60}$, Béla $\\frac{9}{12} = \\frac{3}{4} = \\frac{45}{60}$, Csaba $\\frac{14}{20} = \\frac{42}{60}$. Béla aránya a legjobb.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'osz6-h-9',
      question: `A számegyenesen $\\frac{1}{2}$ és $\\frac{2}{3}$ közé pontosan félútra milyen tört esik?`,
      options: ['$\\frac{3}{5}$', '$\\frac{5}{6}$', '$\\frac{7}{12}$', '$\\frac{5}{12}$'],
      correctAnswer: 2,
      explanation: `12-es nevezővel: $\\frac{1}{2} = \\frac{6}{12}$ és $\\frac{2}{3} = \\frac{8}{12}$. Pontosan félúton a **$\\frac{7}{12}$** áll.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <FractionNumberLine
          from={0}
          to={1}
          ticks={12}
          marks={[
            { value: 6 / 12, label: { n: 1, d: 2 } },
            { value: 7 / 12, label: '?', highlight: true },
            { value: 8 / 12, label: { n: 2, d: 3 } },
          ]}
        />
      ),
    },
    {
      id: 'osz6-h-10',
      question: `Melyik tört van **közelebb** a $\\frac{1}{2}$-hez: $\\frac{5}{9}$ vagy $\\frac{3}{7}$?`,
      options: ['$\\frac{3}{7}$', 'Egyforma távolságra vannak', 'Nem eldönthető', '$\\frac{5}{9}$'],
      correctAnswer: 3,
      explanation: `Távolságok $\\frac{1}{2}$-től: $\\frac{5}{9} - \\frac{1}{2} = \\frac{10 - 9}{18} = \\frac{1}{18}$, míg $\\frac{1}{2} - \\frac{3}{7} = \\frac{7 - 6}{14} = \\frac{1}{14}$. Mivel $\\frac{1}{18} < \\frac{1}{14}$, a $\\frac{5}{9}$ van közelebb.`,
      questionTypeBadge: 'Távolság a féltől',
    },
  ],
  cheatSheets: [
    {
      title: 'Alapszabályok',
      items: [
        'Egyenlő nevező: nagyobb számláló → nagyobb tört (5/8 > 3/8).',
        'Egyenlő számláló: kisebb nevező → nagyobb tört (4/7 > 4/9).',
      ],
    },
    {
      title: 'Gyors trükkök',
      items: [
        'Viszonyítás 1/2-hez: nézd a nevező felét! (4/9 < 1/2 < 5/8).',
        'Kiegészítés 1-re: amelyikből kevesebb hiányzik, az a nagyobb (8/9 > 7/8).',
        '1 fölött fordítva: 9/8 = 1 1/8 > 1 1/9 = 10/9.',
      ],
    },
    {
      title: 'Közös nevező és számláló',
      items: [
        'Általában közös nevezőre bővítünk (LKKT-val).',
        'Ha a számlálók kicsik, hozz közös számlálóra (3/13 = 6/26 < 6/25).',
        'Keresztbe szorzás: a/b < c/d ⇔ a·d < c·b (pozitív törteknél).',
      ],
    },
    {
      title: 'Vegyes szám és sorba rendezés',
      items: [
        'Vegyes számoknál előbb az egészrészeket nézd!',
        'Sorba rendezésnél előbb válogasd szét: < 1/2, 1/2 és 1 között, > 1.',
      ],
    },
  ],
};
