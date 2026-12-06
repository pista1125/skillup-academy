import type { PracticeQuizSet } from '../../../../types';
import {
  ProbabilityScale,
  ProbabilityTree,
  SpinnerWheel,
  TwoDiceGrid,
  UrnMarbleBox,
} from '../figures';

/**
 * 11.4 Valószínűség – gyakorló kvíz a 8. osztályosoknak (9. évfolyamra, '9-osztaly').
 * Relatív gyakoriság, klasszikus valószínűség, ellentett esemény („legalább egy…”),
 * két érme / három érme, két dobókocka (36 eset), fadiagram (visszatevéssel és visszatevés nélkül),
 * összeszámlálással kombinált valószínűség, igazságos játék.
 */
export const valoszinusegQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'val8-e-1',
      question: `Egy szabályos dobókockával egyszer dobunk. Mennyi a valószínűsége, hogy **prímszámot** dobunk?`,
      options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$'],
      correctAnswer: 1,
      explanation: `A kockán a prímszámok a $2, 3, 5$ (az $1$ nem prímszám!). Ez $3$ eset a $6$-ból: $P = \\frac{3}{6} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Klasszikus valószínűség',
    },
    {
      id: 'val8-e-2',
      question: `Egy kísérletet $80$-szor elvégeztünk, és az $A$ esemény $28$-szor következett be. Mennyi az $A$ esemény **relatív gyakorisága** százalékban?`,
      options: ['$28\\%$', '$32\\%$', '$35\\%$', '$40\\%$'],
      correctAnswer: 2,
      explanation: `$g(A) = \\frac{28}{80} = \\frac{7}{20} = \\frac{35}{100} = \\mathbf{35\\%}$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'val8-e-3',
      question: `Annak a valószínűsége, hogy egy adott napon esik az eső, $0{,}24$. Mennyi a valószínűsége, hogy **nem** esik az eső?`,
      options: ['$0{,}24$', '$0{,}66$', '$0{,}76$', '$0{,}86$'],
      correctAnswer: 2,
      explanation: `Az ellentett esemény valószínűsége: $P(\\bar{A}) = 1 - 0{,}24 = \\mathbf{0{,}76}$.`,
      questionTypeBadge: 'Ellentett esemény',
    },
    {
      id: 'val8-e-4',
      question: `Az ábrán látható dobozból egy golyót húzunk. Mennyi a valószínűsége, hogy **nem piros** golyót húzunk?`,
      options: ['$\\frac{5}{12}$', '$\\frac{7}{12}$', '$\\frac{5}{7}$', '$\\frac{1}{2}$'],
      correctAnswer: 1,
      explanation: `Összesen $5 + 4 + 3 = 12$ golyó van, ebből $4 + 3 = 7$ nem piros. Így $P(\\text{nem piros}) = \\mathbf{\\frac{7}{12}}$.`,
      questionTypeBadge: 'Golyóhúzás',
      figure: (
        <UrnMarbleBox
          title="Húzás a dobozból"
          marbles={[
            { color: 'piros', count: 5 },
            { color: 'kek', count: 4 },
            { color: 'zold', count: 3 },
          ]}
          maxWidth={270}
        />
      ),
    },
    {
      id: 'val8-e-5',
      question: `Két szabályos pénzérmét dobunk fel egyszerre. Mennyi a valószínűsége, hogy **egy fej és egy írás** lesz?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$'],
      correctAnswer: 2,
      explanation: `A $4$ egyenlő esélyű kimenetel: $(\\text{F;F}), (\\text{F;Í}), (\\text{Í;F}), (\\text{Í;Í})$. Kettőben van egy fej és egy írás, ezért $P = \\frac{2}{4} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Két érme',
    },
    {
      id: 'val8-e-6',
      question: `Egy szabályos dobókockát $420$-szor dobunk fel. Körülbelül hányszor várható **$6$-os** dobás?`,
      options: ['$60$-szor', '$70$-szer', '$84$-szer', '$105$-ször'],
      correctAnswer: 1,
      explanation: `Egy dobásnál $P(6) = \\frac{1}{6}$, így $420$ dobásból várhatóan $420 \\cdot \\frac{1}{6} = \\mathbf{70}$ alkalommal kapunk $6$-ost.`,
      questionTypeBadge: 'Nagy számok törvénye',
    },
    {
      id: 'val8-e-7',
      question: `Az ábrán látható szerencsekerék négy cikkelyéből a piros $120^\\circ$, a kék $90^\\circ$, a zöld $90^\\circ$, a sárga $60^\\circ$. Mennyi a **piros** valószínűsége?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{6}$', '$\\frac{2}{5}$'],
      correctAnswer: 1,
      explanation: `$P(\\text{piros}) = \\frac{120^\\circ}{360^\\circ} = \\mathbf{\\frac{1}{3}}$.`,
      questionTypeBadge: 'Szerencsekerék',
      figure: (
        <SpinnerWheel
          title="Szerencsekerék"
          sectors={[
            { label: '120°', color: '#ef4444', weight: 120 },
            { label: '90°', color: '#3b82f6', weight: 90 },
            { label: '90°', color: '#10b981', weight: 90 },
            { label: '60°', color: '#f59e0b', weight: 60 },
          ]}
          maxWidth={220}
        />
      ),
    },
    {
      id: 'val8-e-8',
      question: `Két szabályos dobókockával egyszerre dobunk. Hány **egyenlő esélyű** elemi kimenetele van ennek a kísérletnek?`,
      options: ['$11$', '$12$', '$21$', '$36$'],
      correctAnswer: 3,
      explanation: `A két kockát megkülönböztetve $6 \\cdot 6 = \\mathbf{36}$ egyenlő esélyű számpárt kapunk.`,
      questionTypeBadge: 'Két dobókocka',
    },
    {
      id: 'val8-e-9',
      question: `Az $1$-től $25$-ig megszámozott kártyák közül véletlenszerűen kihúzunk egyet. Mennyi a valószínűsége, hogy **négyzetszámot** húzunk?`,
      options: ['$\\frac{4}{25}$', '$\\frac{1}{5}$', '$\\frac{6}{25}$', '$\\frac{1}{4}$'],
      correctAnswer: 1,
      explanation: `Négyzetszámok $1$-től $25$-ig: $1, 4, 9, 16, 25$ ($5$ db). Így $P = \\frac{5}{25} = \\mathbf{\\frac{1}{5}}$.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'val8-e-10',
      question: `A valószínűségi skálán a **?** jelű pont egy $A$ eseményt mutat. Mennyi az **ellentett** $\\bar{A}$ esemény valószínűsége?`,
      options: ['$0{,}2$', '$0{,}4$', '$0{,}6$', '$0{,}8$'],
      correctAnswer: 1,
      explanation: `A skálán $P(A) = 0{,}6$ ($60\\%$), ezért $P(\\bar{A}) = 1 - 0{,}6 = \\mathbf{0{,}4}$.`,
      questionTypeBadge: 'Valószínűségi skála',
      figure: (
        <ProbabilityScale
          markers={[{ value: 0.6, label: 'A = 0,6', color: '#4f46e5', side: 'top' }]}
          maxWidth={430}
        />
      ),
    },
  ],

  medium: [
    {
      id: 'val8-m-1',
      question: `Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a dobott két szám összege pontosan **$8$**?`,
      options: ['$\\frac{1}{6}$', '$\\frac{5}{36}$', '$\\frac{1}{9}$', '$\\frac{1}{11}$'],
      correctAnswer: 1,
      explanation: `A $8$-as összeghez tartozó párok: $(2;6), (3;5), (4;4), (5;3), (6;2)$ — ez $5$ eset a $36$-ból, tehát $P = \\mathbf{\\frac{5}{36}}$.`,
      questionTypeBadge: 'Két dobókocka',
      figure: <TwoDiceGrid mode="sum" title="Két dobókocka összegei (36 eset)" maxWidth={300} />,
    },
    {
      id: 'val8-m-2',
      question: `Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy **mindkét kockán páros** számot dobunk?`,
      options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{1}{6}$'],
      correctAnswer: 2,
      explanation: `Az 1. kockán $3$ páros ($2, 4, 6$), a 2. kockán is $3$ páros: $k = 3 \\cdot 3 = 9$. Így $P = \\frac{9}{36} = \\mathbf{\\frac{1}{4}}$ (vagy $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$).`,
      questionTypeBadge: 'Két dobókocka',
    },
    {
      id: 'val8-m-3',
      question: `Három szabályos pénzérmét dobunk fel egyszerre. Mennyi a valószínűsége, hogy **legalább egy írás** lesz?`,
      options: ['$\\frac{1}{2}$', '$\\frac{3}{4}$', '$\\frac{7}{8}$', '$\\frac{5}{8}$'],
      correctAnswer: 2,
      explanation: `Használjuk az ellentett eseményt! Egyetlen kimenetelben nincs írás: $(\\text{F; F; F})$, ennek esélye $\\frac{1}{8}$. Így $P(\\text{legalább egy írás}) = 1 - \\frac{1}{8} = \\mathbf{\\frac{7}{8}}$.`,
      questionTypeBadge: 'Legalább egy trükk',
    },
    {
      id: 'val8-m-4',
      question: `Egy dobozban $3$ piros és $2$ kék golyó van. Két golyót húzunk **visszatevéssel**. Mennyi a valószínűsége, hogy **mindkettő kék** lesz?`,
      options: ['$\\frac{1}{10}$', '$\\frac{4}{25}$', '$\\frac{2}{5}$', '$\\frac{1}{5}$'],
      correctAnswer: 1,
      explanation: `Visszatevésnél mindkét húzásnál $P(\\text{kék}) = \\frac{2}{5}$. Az útvonal szorzata: $\\frac{2}{5} \\cdot \\frac{2}{5} = \\mathbf{\\frac{4}{25}}$.`,
      questionTypeBadge: 'Visszatevéses húzás',
    },
    {
      id: 'val8-m-5',
      question: `Egy dobozban $4$ piros és $3$ zöld golyó van. Két golyót húzunk **visszatevés nélkül**. Mennyi a valószínűsége, hogy **mindkettő piros** lesz?`,
      options: ['$\\frac{16}{49}$', '$\\frac{2}{7}$', '$\\frac{4}{7}$', '$\\frac{12}{49}$'],
      correctAnswer: 1,
      explanation: `Az 1. húzásnál $\\frac{4}{7}$, a 2. húzásnál már csak $6$ golyóból $3$ piros marad ($\\frac{3}{6}$). A szorzat: $\\frac{4}{7} \\cdot \\frac{3}{6} = \\frac{12}{42} = \\mathbf{\\frac{2}{7}}$.`,
      questionTypeBadge: 'Visszatevés nélküli húzás',
    },
    {
      id: 'val8-m-6',
      question: `Az ábrán egy **visszatevés nélküli** húzás fadiagramja látható ($2$ piros és $3$ kék golyóból). Mennyi kerül a **?** helyére?`,
      options: ['$\\frac{3}{5}$', '$\\frac{2}{4}$', '$\\frac{3}{4}$', '$\\frac{1}{4}$'],
      correctAnswer: 2,
      explanation: `Ha elsőre pirosat húztunk, a dobozban $4$ golyó maradt: $1$ piros és $3$ kék! Ezért a második lépésben a kék húzásának valószínűsége $\\mathbf{\\frac{3}{4}}$.`,
      questionTypeBadge: 'Fadiagram',
      figure: (
        <ProbabilityTree
          rootLabel="5 golyó"
          title="2 piros, 3 kék – visszatevés nélkül"
          branches={[
            {
              label: 'Piros',
              prob: '2/5',
              color: '#ef4444',
              children: [
                { label: 'Piros', prob: '1/4', color: '#ef4444' },
                { label: 'Kék', prob: '?', color: '#3b82f6' },
              ],
            },
            {
              label: 'Kék',
              prob: '3/5',
              color: '#3b82f6',
              children: [
                { label: 'Piros', prob: '2/4', color: '#ef4444' },
                { label: 'Kék', prob: '2/4', color: '#3b82f6' },
              ],
            },
          ]}
          maxWidth={370}
        />
      ),
    },
    {
      id: 'val8-m-7',
      question: `Az $1, 2, 3, 4$ számkártyákból ismétlés nélkül kirakunk egy kétjegyű számot. Mennyi a valószínűsége, hogy a szám **$30$-nál nagyobb**?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `Összes kétjegyű szám: $4 \\cdot 3 = 12$. A $30$-nál nagyobbak $3$-assal vagy $4$-essel kezdődnek ($2 \\cdot 3 = 6$ db). Így $P = \\frac{6}{12} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Összeszámlálás + esély',
    },
    {
      id: 'val8-m-8',
      question: `Két dobókockával dobunk. Mennyi a valószínűsége, hogy a két dobott szám **különböző**?`,
      options: ['$\\frac{1}{6}$', '$\\frac{5}{6}$', '$\\frac{2}{3}$', '$\\frac{11}{12}$'],
      correctAnswer: 1,
      explanation: `Az ellentett esemény, hogy **egyformák** ($6$ eset: $(1;1), \\dots, (6;6)$, tehát $P = \\frac{6}{36} = \\frac{1}{6}$). Így a különbözőek valószínűsége $1 - \\frac{1}{6} = \\mathbf{\\frac{5}{6}}$.`,
      questionTypeBadge: 'Ellentett esemény',
    },
    {
      id: 'val8-m-9',
      question: `Egy dobozban $15$ fehér golyó és néhány fekete golyó van. Ha a fekete golyó húzásának valószínűsége $\\frac{3}{8}$, hány **fekete** golyó van a dobozban?`,
      options: ['$6$', '$9$', '$10$', '$12$'],
      correctAnswer: 1,
      explanation: `A fehér golyók aránya $1 - \\frac{3}{8} = \\frac{5}{8}$. Ha $\\frac{5}{8}$ rész $= 15$ golyó, akkor $\\frac{1}{8}$ rész $= 3$ golyó, így a feketék száma $\\frac{3}{8}$ rész $= 3 \\cdot 3 = \\mathbf{9}$.`,
      questionTypeBadge: 'Fordított feladat',
    },
    {
      id: 'val8-m-10',
      question: `Két dobókockával dobunk. Anna nyer, ha az összeg **páros**, Béla nyer, ha az összeg **páratlan**. Igazságos-e a játék?`,
      options: [
        'Igen, mindkettőjük esélye $\\frac{1}{2}$',
        'Nem, Annának nagyobb az esélye ($\\frac{20}{36}$)',
        'Nem, Bélának nagyobb az esélye ($\\frac{20}{36}$)',
        'Nem, mert $6$ páros és $5$ páratlan összeg létezik',
      ],
      correctAnswer: 0,
      explanation: `A $36$ cellában pontosan $18$ páros (páros+páros: $9$, páratlan+páratlan: $9$) és $18$ páratlan összeg van. Mindkettő valószínűsége $\\frac{18}{36} = \\mathbf{\\frac{1}{2}}$, tehát a játék **igazságos**!`,
      questionTypeBadge: 'Igazságos játék',
    },
  ],

  hard: [
    {
      id: 'val8-h-1',
      question: `Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy **legalább az egyik** kockán $6$-ost dobunk?`,
      options: ['$\\frac{1}{3}$', '$\\frac{11}{36}$', '$\\frac{1}{6}$', '$\\frac{25}{36}$'],
      correctAnswer: 1,
      explanation: `Ellentett esemény: egyik kockán sincs $6$-os ($5 \\cdot 5 = 25$ eset a $36$-ból). Így $P(\\text{legalább egy 6-os}) = 1 - \\frac{25}{36} = \\mathbf{\\frac{11}{36}}$. (Vigyázat: nem $\\frac{12}{36}$, mert a $(6;6)$ egyszer számít!)`,
      questionTypeBadge: 'Legalább egy trükk',
    },
    {
      id: 'val8-h-2',
      question: `Egy dobozban $3$ piros és $3$ kék golyó van. Egyszerre kihúzunk **két** golyót. Mennyi a valószínűsége, hogy **különböző színűek** lesznek?`,
      options: ['$\\frac{1}{2}$', '$\\frac{3}{5}$', '$\\frac{2}{5}$', '$\\frac{1}{3}$'],
      correctAnswer: 1,
      explanation: `Egyszerre kettő = visszatevés nélkül! $P(\\text{P–K}) = \\frac{3}{6} \\cdot \\frac{3}{5} = \\frac{3}{10}$, és $P(\\text{K–P}) = \\frac{3}{6} \\cdot \\frac{3}{5} = \\frac{3}{10}$. Összeadva: $\\frac{3}{10} + \\frac{3}{10} = \\mathbf{\\frac{3}{5}}$.`,
      questionTypeBadge: 'Visszatevés nélküli húzás',
    },
    {
      id: 'val8-h-3',
      question: `Az $1, 2, 3, 4, 5$ számkártyákból ismétlés nélkül véletlenszerűen kirakunk egy háromjegyű számot. Mennyi a valószínűsége, hogy **osztható $5$-tel**?`,
      options: ['$\\frac{1}{5}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{2}{5}$'],
      correctAnswer: 0,
      explanation: `Összes háromjegyű szám: $5 \\cdot 4 \\cdot 3 = 60$. Az $5$-tel oszthatók $5$-re végződnek ($1$ választás), az első két helyre $4 \\cdot 3 = 12$-féleképpen választhatunk: $P = \\frac{12}{60} = \\mathbf{\\frac{1}{5}}$.`,
      questionTypeBadge: 'Összeszámlálás + esély',
    },
    {
      id: 'val8-h-4',
      question: `Egy $5$ fős csapatban ($3$ lány és $2$ fiú) véletlenszerűen kisorsolnak **két** diákot egy versenyre. Mennyi a valószínűsége, hogy **mindkét** kisorsolt diák **lány** lesz?`,
      options: ['$\\frac{9}{25}$', '$\\frac{3}{10}$', '$\\frac{2}{5}$', '$\\frac{3}{5}$'],
      correctAnswer: 1,
      explanation: `Visszatevés nélküli sorsolás: $P(\\text{L–L}) = \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\mathbf{\\frac{3}{10}}$.`,
      questionTypeBadge: 'Sorsolás',
    },
    {
      id: 'val8-h-5',
      question: `Két szabályos dobókockával dobunk, és megnézzük a két szám **szorzatát**. Mennyi a valószínűsége, hogy a szorzat **páros**?`,
      options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{5}{6}$'],
      correctAnswer: 2,
      explanation: `Ellentett esemény: a szorzat páratlan, ami csak akkor teljesül, ha mindkét kocka páratlan ($3 \\cdot 3 = 9$ eset). Így $P(\\text{páros szorzat}) = 1 - \\frac{9}{36} = \\frac{27}{36} = \\mathbf{\\frac{3}{4}}$.`,
      questionTypeBadge: 'Két dobókocka szorzata',
    },
    {
      id: 'val8-h-6',
      question: `Egy dobozban $4$ fehér és $2$ fekete golyó van. Egyszerre kihúzunk **két** golyót. Mennyi a valószínűsége, hogy **legalább egy fekete** lesz köztük?`,
      options: ['$\\frac{1}{3}$', '$\\frac{2}{5}$', '$\\frac{3}{5}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `Használjuk az ellentett eseményt! „Egyik sem fekete” = mindkettő fehér: $P(\\text{F–F}) = \\frac{4}{6} \\cdot \\frac{3}{5} = \\frac{12}{30} = \\frac{2}{5}$. Tehát $P(\\text{legalább egy fekete}) = 1 - \\frac{2}{5} = \\mathbf{\\frac{3}{5}}$.`,
      questionTypeBadge: 'Legalább egy + húzás',
    },
    {
      id: 'val8-h-7',
      question: `Két dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a két dobott szám összege **osztható $3$-mal**?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{5}{12}$', '$\\frac{11}{36}$'],
      correctAnswer: 1,
      explanation: `A $3$-mal osztható összegek: $3$ ($2$ eset), $6$ ($5$ eset), $9$ ($4$ eset), $12$ ($1$ eset). Összesen $2 + 5 + 4 + 1 = 12$ eset a $36$-ból: $P = \\frac{12}{36} = \\mathbf{\\frac{1}{3}}$.`,
      questionTypeBadge: 'Két dobókocka',
    },
    {
      id: 'val8-h-8',
      question: `Az $1, 2, 3, 4$ számkártyákból véletlenszerűen húzunk kettőt **visszatevéssel**, és összeadjuk őket. Mennyi a valószínűsége, hogy az összeg **$5$** lesz?`,
      options: ['$\\frac{1}{8}$', '$\\frac{3}{16}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$'],
      correctAnswer: 2,
      explanation: `Összes rendezett pár visszatevéssel: $4 \\cdot 4 = 16$. Az $5$-ös összeget adó párok: $(1;4), (2;3), (3;2), (4;1)$ — $4$ eset. Így $P = \\frac{4}{16} = \\mathbf{\\frac{1}{4}}$.`,
      questionTypeBadge: 'Összeszámlálás + esély',
    },
    {
      id: 'val8-h-9',
      question: `Egy dobozban $2$ piros és $6$ kék golyó van. Hány **piros** golyót kell még betenni, hogy a piros golyó húzásának valószínűsége $\\frac{2}{5}$ legyen?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation: `Ha $P(\\text{piros}) = \\frac{2}{5}$, akkor $P(\\text{kék}) = \\frac{3}{5}$. A $6$ kék golyó nem változik, tehát $\\frac{3}{5}$ rész $= 6 \\implies \\frac{1}{5}$ rész $= 2$, így összesen $\\frac{2}{5}$ rész $= 4$ piros kell. Mivel már van $2$, még $4 - 2 = \\mathbf{2}$ pirosat kell betenni.`,
      questionTypeBadge: 'Fordított feladat',
    },
    {
      id: 'val8-h-10',
      question: `Három szabályos pénzérmét dobunk fel egyszerre. Mennyi a valószínűsége, hogy **pontosan két fej** és egy írás lesz?`,
      options: ['$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{5}{8}$'],
      correctAnswer: 1,
      explanation: `A $8$ egyenlő esélyű kimenetelből pontosan $3$-ban van két fej és egy írás: $(\\text{F;F;Í}), (\\text{F;Í;F}), (\\text{Í;F;F})$. Így $P = \\mathbf{\\frac{3}{8}}$.`,
      questionTypeBadge: 'Három érme',
    },
  ],

  cheatSheets: [
    {
      title: 'Klasszikus valószínűség és ellentett esemény',
      items: [
        'P(A) = kedvező esetek / összes egyenlő esélyű eset = k / n, és mindig 0 ≤ P(A) ≤ 1.',
        'Ellentett esemény: P(nem A) = 1 − P(A).',
        '„Legalább egy…” trükk: P(legalább egy) = 1 − P(egy sem)!',
      ],
    },
    {
      title: 'Két érme, három érme, két dobókocka',
      items: [
        'Két érme: 4 eset (F;F, F;Í, Í;F, Í;Í) — az „1 fej, 1 írás” esélye 2/4 = 1/2!',
        'Három érme: 2 · 2 · 2 = 8 egyenlő esélyű eset.',
        'Két dobókocka: 6 · 6 = 36 egyenlő esélyű pár (NEM 11 összeg!). A 7-es összeg a leggyakoribb: 6/36 = 1/6.',
      ],
    },
    {
      title: 'Fadiagram: visszatevéses vs. visszatevés nélküli',
      items: [
        'Egy útvonal mentén (ÉS) szorzunk, több kedvező útvonalat (VAGY) összeadunk.',
        'Visszatevés nélkül a 2. lépésben a nevező 1-gyel csökken, és a kihúzott színből is 1-gyel kevesebb marad!',
        '„Egyszerre kettőt húzunk” = visszatevés nélküli húzás.',
      ],
    },
    {
      title: 'Összeszámlálás és igazságos játék',
      items: [
        'Számkártyás feladatoknál: szorzási szabállyal számold ki az összes (n) és a kedvező (k) esetet, majd P = k / n.',
        'Igazságos játék: P(A nyer) = P(B nyer).',
        'Két kockánál a „legalább egy 6-os” 11/36 (NEM 12/36, mert a (6;6) egyszer számít!).',
      ],
    },
  ],
};
