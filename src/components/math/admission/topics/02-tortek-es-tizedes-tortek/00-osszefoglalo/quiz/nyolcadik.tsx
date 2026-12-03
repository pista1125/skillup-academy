import type { PracticeQuizSet } from '../../../../types';
import { AreaModel, FractionBars, bar } from '../../figures';

/**
 * 2.4 Törtek és tizedes törtek – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Összetett kifejezések, műveleti sorrend, negatív törtek, véges / végtelen szakaszos tizedes törtek,
 * szakaszos tizedes tört → tört, törtrészes és maradékos szöveges feladatok.
 */

/** Tizedes tört jegyei dobozokban; a szakaszok váltakozó színnel, a végén „…”. */
function PeriodStrip({ whole = '0', digits, periods = 2, label }: { whole?: string; digits: string; periods?: number; label?: string }) {
  const C = 24;
  const n = digits.length * periods;
  const X0 = 44;
  const width = X0 + n * C + 40;
  const height = label ? 74 : 50;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Tizedesjegyek" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      <text x={X0 - 6} y={33} textAnchor="end" fontSize={17} fontWeight={800} fill="#334155">
        {whole},
      </text>
      {Array.from({ length: n }, (_, k) => {
        const p = Math.floor(k / digits.length);
        const x = X0 + k * C;
        return (
          <g key={k}>
            <rect x={x} y={12} width={C - 2} height={28} rx={3} fill={p % 2 ? '#e0e7ff' : '#ede9fe'} stroke={p % 2 ? '#4f46e5' : '#7c3aed'} strokeWidth={1.4} />
            <text x={x + (C - 2) / 2} y={32} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1e1b4b">
              {digits[k % digits.length]}
            </text>
            <text x={x + (C - 2) / 2} y={8} textAnchor="middle" fontSize={9.5} fill="#64748b">
              {k + 1}.
            </text>
          </g>
        );
      })}
      <text x={X0 + n * C + 4} y={33} fontSize={17} fontWeight={800} fill="#334155">
        …
      </text>
      {label && (
        <text x={X0} y={62} fontSize={12.5} fontWeight={700} fill="#9f1239">
          {label}
        </text>
      )}
    </svg>
  );
}

export const tortekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'tor8-e-1',
      question: `Mennyi $\\frac{3}{4} - \\frac{5}{6}$?`,
      options: ['$-\\frac{1}{12}$', '$\\frac{1}{12}$', '$1$', '$-\\frac{1}{2}$'],
      correctAnswer: 0,
      explanation: `Közös nevező 12: $\\frac{9}{12} - \\frac{10}{12} = -\\frac{1}{12}$. Az 1 akkor jön ki, ha a számlálókat és a nevezőket külön vonjuk ki: $\\frac{3-5}{4-6} = \\frac{-2}{-2}$, ez hibás.`,
      questionTypeBadge: 'Kivonás, negatív eredmény',
      figure: <FractionBars rows={[bar(4, 3, { label: { n: 3, d: 4 }, sub: 3 }), bar(6, 5, { label: { n: 5, d: 6 }, sub: 2 })]} />,
    },
    {
      id: 'tor8-e-2',
      question: `Mennyi $\\left(-\\frac{4}{9}\\right) \\cdot \\frac{3}{8}$?`,
      options: ['$\\frac{1}{6}$', '$-\\frac{1}{6}$', '$-\\frac{32}{27}$', '$-\\frac{7}{17}$'],
      correctAnswer: 1,
      explanation: `Keresztben egyszerűsítve: $-\\frac{4}{9} \\cdot \\frac{3}{8} = -\\frac{1}{3} \\cdot \\frac{1}{2} = -\\frac{1}{6}$. Negatív és pozitív szorzata negatív. A $-\\frac{32}{27}$ az osztás eredménye lenne.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'tor8-e-3',
      question: `Melyik tört írható fel **véges** tizedes törtként?`,
      options: ['$\\frac{5}{6}$', '$\\frac{2}{15}$', '$\\frac{3}{20}$', '$\\frac{7}{12}$'],
      correctAnswer: 2,
      explanation: `Mind legegyszerűbb alakú. $20 = 2^2 \\cdot 5$, csak 2 és 5 prímtényezője van, ezért $\\frac{3}{20} = \\frac{15}{100} = 0{,}15$ véges. A 6, a 15 és a 12 nevezőben ott a 3-as prímtényező.`,
      questionTypeBadge: 'Véges tizedes tört',
    },
    {
      id: 'tor8-e-4',
      question: `Írd fel a $0{,}\\dot{7}$ számot törtként!`,
      options: ['$\\frac{7}{10}$', '$\\frac{7}{99}$', '$\\frac{7}{100}$', '$\\frac{7}{9}$'],
      correctAnswer: 3,
      explanation: `Ha az egyjegyű szakasz rögtön a vessző után kezdődik: $0{,}\\dot{a} = \\frac{a}{9}$, tehát $0{,}\\dot{7} = \\frac{7}{9}$. A $\\frac{7}{10} = 0{,}7$ véges, nem ismétlődik.`,
      questionTypeBadge: 'Szakaszos → tört',
    },
    {
      id: 'tor8-e-5',
      question: `Mennyi $\\frac{2}{3} + \\frac{1}{3} \\cdot \\frac{3}{4}$?`,
      options: ['$\\frac{3}{4}$', '$\\frac{3}{7}$', '$\\frac{11}{12}$', '$1\\frac{1}{4}$'],
      correctAnswer: 2,
      explanation: `Előbb a szorzás: $\\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{1}{4}$, aztán $\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$. A $\\frac{3}{4}$ a műveleti sorrend megsértéséből jön: $\\left(\\frac{2}{3} + \\frac{1}{3}\\right) \\cdot \\frac{3}{4}$.`,
      questionTypeBadge: 'Műveleti sorrend',
      figure: <AreaModel rows={3} cols={4} shadeCols={3} shadeRows={1} colLabel={{ n: 3, d: 4 }} rowLabel={{ n: 1, d: 3 }} />,
    },
    {
      id: 'tor8-e-6',
      question: `Melyik a **legkisebb** szám?`,
      options: ['$-\\frac{1}{2}$', '$-\\frac{3}{4}$', '$-\\frac{2}{3}$', '$-\\frac{5}{8}$'],
      correctAnswer: 1,
      explanation: `A negatív számok közül az a legkisebb, amelyik a legtávolabb van a 0-tól. Az abszolút értékek: $0{,}5$; $0{,}75$; $0{,}\\dot{6}$; $0{,}625$. A legnagyobb a $\\frac{3}{4}$, tehát $-\\frac{3}{4}$ a legkisebb.`,
      questionTypeBadge: 'Negatív törtek sorrendje',
    },
    {
      id: 'tor8-e-7',
      question: `Mennyi $\\frac{5}{6} : \\left(-\\frac{10}{9}\\right)$?`,
      options: ['$\\frac{3}{4}$', '$-\\frac{25}{27}$', '$-\\frac{4}{3}$', '$-\\frac{3}{4}$'],
      correctAnswer: 3,
      explanation: `Szorzás a reciprokkal: $\\frac{5}{6} \\cdot \\left(-\\frac{9}{10}\\right) = -\\frac{1}{2} \\cdot \\frac{3}{2} = -\\frac{3}{4}$. A $-\\frac{25}{27}$ akkor jön ki, ha reciprok nélkül szorzunk, a $-\\frac{4}{3}$ pedig fordított osztás.`,
      questionTypeBadge: 'Osztás törttel',
    },
    {
      id: 'tor8-e-8',
      question: `Mennyi a 96 $\\frac{5}{8}$ része?`,
      options: ['60', '12', '36', '$153{,}6$'],
      correctAnswer: 0,
      explanation: `Osztunk a nevezővel, szorzunk a számlálóval: $96 : 8 = 12$, $12 \\cdot 5 = 60$. A 36 a maradék $\\frac{3}{8}$ rész, a $153{,}6$ a felcserélt művelet ($96 : 5 \\cdot 8$).`,
      questionTypeBadge: 'Törtrész',
      figure: (
        <FractionBars
          rows={[bar(8, 5)]}
          braces={[
            { row: 0, from: 0, to: 8, text: '96', side: 'top' },
            { row: 0, from: 0, to: 5, text: '?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor8-e-9',
      question: `Mennyi $0{,}6 + \\frac{1}{4}$? Add meg közönséges törtként!`,
      options: ['$\\frac{17}{20}$', '$\\frac{7}{10}$', '$\\frac{7}{14}$', '$\\frac{16}{25}$'],
      correctAnswer: 0,
      explanation: `$0{,}6 = \\frac{3}{5}$, így $\\frac{3}{5} + \\frac{1}{4} = \\frac{12}{20} + \\frac{5}{20} = \\frac{17}{20}$ (tizedes alakban $0{,}6 + 0{,}25 = 0{,}85$). A $\\frac{7}{14}$ a számlálók és a nevezők összeadásából jön ($\\frac{6+1}{10+4}$).`,
      questionTypeBadge: 'Tört és tizedes tört',
    },
    {
      id: 'tor8-e-10',
      question: `Melyik a $\\frac{7}{12}$ tizedes tört alakja?`,
      options: ['$0{,}583$', '$0{,}\\dot{5}8\\dot{3}$', '$0{,}\\dot{5}\\dot{8}$', '$0{,}58\\dot{3}$'],
      correctAnswer: 3,
      explanation: `$7 : 12 = 0{,}58333\\ldots$: a 3-as jegy ismétlődik a végtelenségig, a szakasz csak a harmadik tizedesjegynél kezdődik. Ezért $0{,}58\\dot{3}$. A $0{,}583$ véges, ez csak kerekített érték.`,
      questionTypeBadge: 'Szakaszos jelölés',
    },
  ],
  medium: [
    {
      id: 'tor8-m-1',
      question: `Számítsd ki: $\\left(\\frac{1}{2} - \\frac{5}{6}\\right) \\cdot \\frac{9}{4} + 1{,}25$`,
      options: ['$-\\frac{7}{6}$', '$\\frac{1}{2}$', '$2$', '$-2$'],
      correctAnswer: 1,
      explanation: `Zárójel: $\\frac{3}{6} - \\frac{5}{6} = -\\frac{1}{3}$. Szorzás: $-\\frac{1}{3} \\cdot \\frac{9}{4} = -\\frac{3}{4}$. Végül $-\\frac{3}{4} + \\frac{5}{4} = \\frac{2}{4} = \\frac{1}{2}$. A 2 előjelhibából jön ($+\\frac{3}{4} + \\frac{5}{4}$).`,
      questionTypeBadge: 'Összetett kifejezés',
    },
    {
      id: 'tor8-m-2',
      question: `Mennyi az emeletes tört értéke?

$$
\\frac{\\frac{3}{4} - \\frac{1}{3}}{\\frac{1}{2} + \\frac{1}{3}}
$$`,
      options: ['$2$', '$\\frac{25}{72}$', '$\\frac{5}{6}$', '$\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `Számláló: $\\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$. Nevező: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$. Osztás: $\\frac{5}{12} \\cdot \\frac{6}{5} = \\frac{1}{2}$. A 2 a fordított osztás, a $\\frac{25}{72}$ a reciprok nélküli szorzás.`,
      questionTypeBadge: 'Emeletes tört',
    },
    {
      id: 'tor8-m-3',
      question: `Írd fel a $0{,}\\dot{1}\\dot{8}$ számot legegyszerűbb alakú törtként!`,
      options: ['$\\frac{9}{50}$', '$\\frac{2}{9}$', '$\\frac{2}{11}$', '$\\frac{1}{5}$'],
      correctAnswer: 2,
      explanation: `A kétjegyű szakasz rögtön a vessző után kezdődik: $0{,}\\dot{1}\\dot{8} = \\frac{18}{99} = \\frac{2}{11}$ (9-cel egyszerűsítettünk). A $\\frac{9}{50} = 0{,}18$ véges, a szakaszt nem veszi figyelembe.`,
      questionTypeBadge: 'Szakaszos → tört',
    },
    {
      id: 'tor8-m-4',
      question: `Melyik tört írható fel **véges** tizedes törtként?`,
      options: ['$\\frac{14}{45}$', '$\\frac{10}{24}$', '$\\frac{9}{66}$', '$\\frac{21}{60}$'],
      correctAnswer: 3,
      explanation: `Előbb egyszerűsíts! $\\frac{21}{60} = \\frac{7}{20}$, és $20 = 2^2 \\cdot 5$, ezért véges: $0{,}35$. A többi: $\\frac{14}{45}$ ($45 = 3^2 \\cdot 5$), $\\frac{10}{24} = \\frac{5}{12}$, $\\frac{9}{66} = \\frac{3}{22}$ (11-es tényező) végtelen szakaszos.`,
      questionTypeBadge: 'Véges tizedes tört',
    },
    {
      id: 'tor8-m-5',
      question: `$\\frac{3}{7} = 0{,}\\dot{4}2857\\dot{1}$. Melyik számjegy áll a tizedesvessző utáni **30.** helyen?`,
      options: ['1', '4', '7', '8'],
      correctAnswer: 0,
      explanation: `A szakasz 6 jegyű (428571). $30 = 5 \\cdot 6$, tehát az 5. szakasz éppen a 30. helyen ér véget, ott a szakasz utolsó jegye áll: **1**. A 4 akkor jön ki, ha tévesen a következő szakasz első jegyét vesszük.`,
      questionTypeBadge: 'Szakasz ismétlődése',
      figure: <PeriodStrip digits="428571" label="30. hely: ?" />,
    },
    {
      id: 'tor8-m-6',
      question: `Egy túraútvonal $\\frac{1}{3}$ részét az első napon teszik meg, a második napon a **maradék** $\\frac{3}{8}$ részét. A harmadik napra 15 km marad. Milyen hosszú az útvonal?`,
      options: ['36 km', '24 km', '45 km', '60 km'],
      correctAnswer: 0,
      explanation: `Első nap után marad $\\frac{2}{3}$; a második nap ennek $\\frac{3}{8}$ része: $\\frac{2}{3} \\cdot \\frac{3}{8} = \\frac{1}{4}$. Marad $\\frac{2}{3} - \\frac{1}{4} = \\frac{5}{12}$, ez 15 km, így $\\frac{1}{12}$ rész 3 km, az egész $36$ km.`,
      questionTypeBadge: 'Maradék törtrésze',
      figure: (
        <FractionBars
          labelWidth={70}
          rows={[
            { label: 'útvonal', parts: 3, tones: ['used', 'off', 'off'], texts: ['1. nap', '', ''] },
            { label: 'maradék', parts: 8, start: 1 / 3, span: 2 / 3, tones: ['on', 'on', 'on', 'off', 'off', 'off', 'off', 'off'] },
          ]}
          braces={[
            { row: 0, from: 0, to: 3, text: 'az útvonal: ?', side: 'top' },
            { row: 1, from: 0, to: 3, text: '2. nap', side: 'bottom' },
            { row: 1, from: 3, to: 8, text: '15 km', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor8-m-7',
      question: `Egy hordó $\\frac{3}{4}$ részéig van vízzel. Miután 18 litert kiengedtek belőle, már csak $\\frac{5}{8}$ részéig van tele. Hány liter fér a hordóba?`,
      options: ['72', '$28{,}8$', '144', '24'],
      correctAnswer: 2,
      explanation: `A kiengedett víz: $\\frac{3}{4} - \\frac{5}{8} = \\frac{6}{8} - \\frac{5}{8} = \\frac{1}{8}$ rész, ez 18 liter. Az egész: $8 \\cdot 18 = 144$ liter. A 24 ($18 : \\frac{3}{4}$) és a $28{,}8$ ($18 : \\frac{5}{8}$) úgy jön ki, mintha a 18 liter egy teljes törtrész lenne.`,
      questionTypeBadge: 'Részből az egész',
      figure: (
        <FractionBars
          labelWidth={64}
          rows={[bar(8, 6, { label: 'előtte' }), { label: 'utána', parts: 8, tones: ['on', 'on', 'on', 'on', 'on', 'rest', 'off', 'off'] }]}
          braces={[{ row: 1, from: 5, to: 6, text: '18 l', side: 'bottom' }]}
        />
      ),
    },
    {
      id: 'tor8-m-8',
      question: `Számítsd ki: $-\\frac{2}{5} - \\left(-\\frac{3}{4}\\right) \\cdot \\frac{2}{3}$`,
      options: ['$-\\frac{9}{10}$', '$\\frac{1}{10}$', '$\\frac{7}{30}$', '$-\\frac{1}{10}$'],
      correctAnswer: 1,
      explanation: `Előbb a szorzás: $\\left(-\\frac{3}{4}\\right) \\cdot \\frac{2}{3} = -\\frac{1}{2}$. Negatív szám kivonása = hozzáadás: $-\\frac{2}{5} + \\frac{1}{2} = -\\frac{4}{10} + \\frac{5}{10} = \\frac{1}{10}$. A $\\frac{7}{30}$ a balról jobbra (sorrend nélküli) számolás eredménye.`,
      questionTypeBadge: 'Negatív törtek',
    },
    {
      id: 'tor8-m-9',
      question: `Számítsd ki: $1{,}2 : \\frac{3}{5} - 0{,}\\dot{3}$`,
      options: ['$1{,}7$', '$4{,}5$', '$\\frac{5}{3}$', '$0{,}42$'],
      correctAnswer: 2,
      explanation: `$1{,}2 : \\frac{3}{5} = \\frac{6}{5} \\cdot \\frac{5}{3} = 2$, és $0{,}\\dot{3} = \\frac{1}{3}$, így $2 - \\frac{1}{3} = \\frac{5}{3}$. Az $1{,}7$ hibás, mert a $0{,}\\dot{3}$ nem $0{,}3$; a $4{,}5$ az osztás előtti kivonás ($1{,}2 : \\frac{4}{15}$).`,
      questionTypeBadge: 'Vegyes alakok',
    },
    {
      id: 'tor8-m-10',
      question: `Számítsd ki: $\\frac{5}{6} - \\left(-\\frac{1}{2}\\right)^2 \\cdot \\frac{4}{3}$`,
      options: ['$\\frac{1}{2}$', '$\\frac{7}{6}$', '$\\frac{7}{9}$', '$\\frac{1}{6}$'],
      correctAnswer: 0,
      explanation: `Hatvány: $\\left(-\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ (pozitív!). Szorzás: $\\frac{1}{4} \\cdot \\frac{4}{3} = \\frac{1}{3}$. Kivonás: $\\frac{5}{6} - \\frac{2}{6} = \\frac{1}{2}$. A $\\frac{7}{6}$ abból jön, ha a négyzetet negatívnak vesszük.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
  ],
  hard: [
    {
      id: 'tor8-h-1',
      question: `Mennyi az emeletes tört értéke?

$$
\\frac{\\frac{2}{3} - 0{,}5}{1 - \\frac{5}{6} \\cdot 0{,}4}
$$`,
      options: ['$\\frac{5}{2}$', '$\\frac{1}{4}$', '$4$', '$\\frac{1}{9}$'],
      correctAnswer: 1,
      explanation: `Számláló: $\\frac{2}{3} - \\frac{1}{2} = \\frac{1}{6}$. Nevező (előbb a szorzás!): $\\frac{5}{6} \\cdot \\frac{2}{5} = \\frac{1}{3}$, $1 - \\frac{1}{3} = \\frac{2}{3}$. Hányados: $\\frac{1}{6} \\cdot \\frac{3}{2} = \\frac{1}{4}$. Az $\\frac{5}{2}$ a nevezőben elrontott sorrendből jön: $\\left(1 - \\frac{5}{6}\\right) \\cdot 0{,}4 = \\frac{1}{15}$.`,
      questionTypeBadge: 'Emeletes tört',
    },
    {
      id: 'tor8-h-2',
      question: `Mennyi $0{,}\\dot{3} + 0{,}\\dot{4}\\dot{5}$? Add meg legegyszerűbb alakú törtként!`,
      options: ['$\\frac{39}{50}$', '$\\frac{7}{9}$', '$\\frac{26}{33}$', '$\\frac{16}{33}$'],
      correctAnswer: 2,
      explanation: `$0{,}\\dot{3} = \\frac{3}{9} = \\frac{33}{99}$ és $0{,}\\dot{4}\\dot{5} = \\frac{45}{99}$. Összegük $\\frac{78}{99} = \\frac{26}{33}$. (Ellenőrzés: $0{,}3333\\ldots + 0{,}4545\\ldots = 0{,}7878\\ldots$) A $\\frac{39}{50} = 0{,}78$ véges, elhagyja a szakaszt.`,
      questionTypeBadge: 'Szakaszos törtek összege',
    },
    {
      id: 'tor8-h-3',
      question: `Mennyi $0{,}\\dot{1}\\dot{2} \\cdot 33$ **pontosan**?`,
      options: ['$3{,}96$', '$44$', '$4{,}4$', '$4$'],
      correctAnswer: 3,
      explanation: `A kétjegyű szakasz rögtön a vessző után kezdődik: $0{,}\\dot{1}\\dot{2} = \\frac{12}{99} = \\frac{4}{33}$, így $\\frac{4}{33} \\cdot 33 = 4$. A $3{,}96 = 0{,}12 \\cdot 33$ elhagyja a szakaszt, a $44$ a hibás $\\frac{12}{9}$-ből, a $4{,}4$ a hibás $\\frac{12}{90}$-ből jön.`,
      questionTypeBadge: 'Szakaszos → tört',
    },
    {
      id: 'tor8-h-4',
      question: `Hány olyan egész $n$ van $1 \\le n \\le 30$ között, amelyre az $\\frac{n}{24}$ tört véges tizedes tört?`,
      options: ['20', '10', '8', '30'],
      correctAnswer: 1,
      explanation: `$24 = 2^3 \\cdot 3$. Egyszerűsítés után csak akkor tűnik el a nevezőből a 3-as tényező, ha $n$ osztható 3-mal: $n = 3, 6, \\ldots, 30$, ez **10** szám. A 20 éppen a rossz esetek száma.`,
      questionTypeBadge: 'Véges tizedes tört',
    },
    {
      id: 'tor8-h-5',
      question: `$\\frac{5}{13} = 0{,}\\dot{3}8461\\dot{5}$. Melyik számjegy áll a tizedesvessző utáni **100.** helyen?`,
      options: ['4', '8', '6', '5'],
      correctAnswer: 2,
      explanation: `A szakasz 6 jegyű (384615). $100 = 16 \\cdot 6 + 4$, tehát 16 teljes szakasz után a következő szakasz **4.** jegye jön: **6**. Az 5 akkor jönne ki, ha a 100 osztható lenne 6-tal.`,
      questionTypeBadge: 'Szakasz ismétlődése',
      figure: <PeriodStrip digits="384615" label="100. hely: ?" />,
    },
    {
      id: 'tor8-h-6',
      question: `Egy tartály vizének $\\frac{2}{7}$ részét kiengedték, majd a **maradék** $\\frac{3}{5}$ részét, végül a **megmaradt** víz $\\frac{1}{4}$ részét. Ekkor 9 liter víz maradt a tartályban. Hány liter víz volt benne eredetileg?`,
      options: ['63', '36', '28', '42'],
      correctAnswer: 3,
      explanation: `Az ábrán szürke a kiengedett víz. Marad: $\\frac{5}{7}$, ennek $\\frac{2}{5}$ része $\\frac{2}{7}$, ennek $\\frac{3}{4}$ része $\\frac{3}{14}$. A $\\frac{3}{14}$ rész 9 liter, így $\\frac{1}{14}$ rész 3 liter, az egész 42 liter. Ellenőrzés: $42 - 12 = 30$, $30 - 18 = 12$, $12 - 3 = 9$.`,
      questionTypeBadge: 'Maradék törtrésze',
      figure: (
        <FractionBars
          labelWidth={86}
          rows={[
            { label: 'kezdetben', parts: 7, tones: ['used', 'used', 'off', 'off', 'off', 'off', 'off'] },
            { label: '1. maradék', parts: 5, start: 2 / 7, span: 5 / 7, tones: ['used', 'used', 'used', 'off', 'off'] },
            { label: '2. maradék', parts: 4, start: 5 / 7, span: 2 / 7, tones: ['used', 'off', 'off', 'off'] },
          ]}
          braces={[
            { row: 0, from: 0, to: 7, text: '?', side: 'top' },
            { row: 2, from: 1, to: 4, text: '9 l', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor8-h-7',
      question: `Számítsd ki: $\\left(-\\frac{3}{5}\\right) : \\left(\\frac{1}{2} - 0{,}8\\right) - \\frac{4}{3} \\cdot 1{,}5$`,
      options: ['$0$', '$-4$', '$1$', '$4$'],
      correctAnswer: 0,
      explanation: `Zárójel: $0{,}5 - 0{,}8 = -0{,}3 = -\\frac{3}{10}$. Osztás: $\\left(-\\frac{3}{5}\\right) : \\left(-\\frac{3}{10}\\right) = \\frac{3}{5} \\cdot \\frac{10}{3} = 2$ (két negatív hányadosa pozitív). Szorzás: $\\frac{4}{3} \\cdot \\frac{3}{2} = 2$. Végül $2 - 2 = 0$. A $-4$ előjelhibából ($-2 - 2$) jön.`,
      questionTypeBadge: 'Összetett kifejezés',
    },
    {
      id: 'tor8-h-8',
      question: `Dóri az első napon egy regény $\\frac{1}{4}$ részét olvasta el, a második napon 30 oldalt, a harmadik napon a még hátralévő oldalak $\\frac{3}{5}$ részét. Ezután 24 oldal maradt. Hány oldalas a regény?`,
      options: ['96', '120', '160', '144'],
      correctAnswer: 1,
      explanation: `Visszafelé: a harmadik nap után a hátralévő $\\frac{2}{5}$ része maradt, ez 24 oldal, tehát a harmadik nap előtt 60 oldal volt hátra. A második nap előtt $60 + 30 = 90$ oldal, ez a regény $\\frac{3}{4}$ része, így a regény $90 : 3 \\cdot 4 = 120$ oldalas.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'tor8-h-9',
      question: `Egy kiránduláson a résztvevők $\\frac{5}{12}$ része hetedikes. A nyolcadikosok száma a hetedikesek számának $\\frac{6}{5}$-szöröse, a többi 9 résztvevő hatodikos. Hányan voltak a kiránduláson?`,
      options: ['72', '54', '108', '96'],
      correctAnswer: 2,
      explanation: `Nyolcadikosok: $\\frac{6}{5} \\cdot \\frac{5}{12} = \\frac{1}{2}$ rész. Hatodikosok: $1 - \\frac{5}{12} - \\frac{6}{12} = \\frac{1}{12}$ rész, ez 9 fő, tehát összesen $12 \\cdot 9 = 108$ fő (45 hetedikes, 54 nyolcadikos, 9 hatodikos).`,
      questionTypeBadge: 'Törtrész szövegben',
      figure: (
        <FractionBars
          labelWidth={70}
          rows={[{ label: 'mindenki', parts: 12, tones: ['on', 'on', 'on', 'on', 'on', 'off', 'off', 'off', 'off', 'off', 'off', 'off'] }]}
          braces={[
            { row: 0, from: 0, to: 5, text: 'hetedikesek', side: 'top' },
            { row: 0, from: 0, to: 12, text: 'összesen: ?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor8-h-10',
      question: `Melyik az a **legkisebb** pozitív egész $k$, amelyre a $\\frac{k}{126}$ tört véges tizedes tört?`,
      options: ['63', '9', '7', '21'],
      correctAnswer: 0,
      explanation: `$126 = 2 \\cdot 3^2 \\cdot 7$. Egyszerűsítés után a nevezőben csak 2 maradhat, ezért $k$-nak oszthatónak kell lennie $3^2 \\cdot 7 = 63$-mal. A legkisebb ilyen: 63, és valóban $\\frac{63}{126} = \\frac{1}{2} = 0{,}5$. A 7 vagy a 21 nem elég, mert a 3-as tényezők (vagy egyikük) a nevezőben maradnak.`,
      questionTypeBadge: 'Prímtényezők a nevezőben',
    },
  ],
  cheatSheets: [
    {
      title: 'Műveletek törtekkel',
      items: [
        'Összeadás, kivonás: közös nevező, a számlálókkal számolunk.',
        'Szorzás: számláló · számláló, nevező · nevező; előtte egyszerűsíts keresztben.',
        'Osztás: szorzás az osztó reciprokával (a : b/c = a · c/b).',
        'Törtrész: az egész a/b része = egész : b · a; visszafelé: rész : a · b.',
      ],
    },
    {
      title: 'Sorrend és előjelek',
      items: [
        'Zárójel → hatvány → szorzás, osztás → összeadás, kivonás (balról jobbra).',
        'Emeletes tört: a fő törtvonal zárójel; előbb a számláló és a nevező külön.',
        '− · − = +, − : − = +; negatív szám kivonása = hozzáadás.',
        '(−1/2)² = 1/4 pozitív; negatív törtek közül az a kisebb, amelyik távolabb van a 0-tól.',
        'Vegyes alakban (tört és tizedes tört) írd át mindet közönséges törtté.',
      ],
    },
    {
      title: 'Tizedes törtek fajtái',
      items: [
        'Véges: a legegyszerűbb alakú tört nevezőjének csak 2 és 5 prímtényezője van.',
        'Előbb egyszerűsíts! 9/12 = 3/4 → véges (0,75).',
        'Különben végtelen szakaszos: 1/3 = 0,333…, 7/12 = 0,58333…',
        'A szakasz ismétlődik: az n. jegyhez oszd el n-et a szakasz hosszával, a maradék adja a helyet.',
      ],
    },
    {
      title: 'Szakaszos → tört',
      items: [
        'Egyjegyű szakasz a vessző után: 0,aaa… = a/9 (0,777… = 7/9).',
        'Kétjegyű szakasz: 0,ababab… = ab/99 (0,1818… = 18/99 = 2/11).',
        'Ellenőrizd osztással: 2 : 11 = 0,1818… ✓',
        'Maradékos szövegesnél mindig kérdezd: MINEK a része? (a maradéknak vagy az egésznek)',
      ],
    },
  ],
};
