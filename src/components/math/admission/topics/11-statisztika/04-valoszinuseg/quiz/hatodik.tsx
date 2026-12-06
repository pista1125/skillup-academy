import type { PracticeQuizSet } from '../../../../types';
import { ProbabilityScale, SpinnerWheel, UrnMarbleBox } from '../figures';

/**
 * 11.4 Valószínűség – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Valószínűségi skála, esélyek összehasonlítása, relatív gyakoriság, klasszikus valószínűség,
 * ellentett esemény, dobókocka, pénzérme, golyóhúzás, szerencsekerék, igazságos játék.
 */
export const valoszinusegQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'val6-e-1',
      question: `Egy szabályos dobókockával egyszer dobunk. Mennyi a valószínűsége, hogy **$7$-est** dobunk?`,
      options: ['$0$', '$\\frac{1}{6}$', '$\\frac{1}{7}$', '$1$'],
      correctAnswer: 0,
      explanation: `A hatoldalú kockán nincs $7$-es, tehát ez **lehetetlen esemény**, valószínűsége $\\mathbf{0}$.`,
      questionTypeBadge: 'Lehetetlen / biztos',
    },
    {
      id: 'val6-e-2',
      question: `Melyik szám **nem lehet** egy esemény valószínűsége?`,
      options: ['$0$', '$0{,}45$', '$1$', '$1{,}2$'],
      correctAnswer: 3,
      explanation: `Minden valószínűség $0$ és $1$ közé esik ($0 \\le P(A) \\le 1$). Az $1{,}2 > 1$, ezért nem lehet valószínűség.`,
      questionTypeBadge: 'Valószínűségi skála',
    },
    {
      id: 'val6-e-3',
      question: `Egy szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy **páros** számot dobunk?`,
      options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `A $6$ kimenetelből $3$ páros ($2, 4, 6$), tehát $P = \\frac{3}{6} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Dobókocka',
    },
    {
      id: 'val6-e-4',
      question: `Az ábrán látható dobozból csukott szemmel egy golyót húzunk. Mennyi a valószínűsége, hogy **piros** golyót húzunk?`,
      options: ['$\\frac{3}{5}$', '$\\frac{3}{8}$', '$\\frac{5}{8}$', '$\\frac{1}{3}$'],
      correctAnswer: 1,
      explanation: `A dobozban összesen $3 + 5 = 8$ golyó van, ebből $3$ piros. Ezért $P(\\text{piros}) = \\mathbf{\\frac{3}{8}}$. (Vigyázat: a nevező az összes golyó száma!)`,
      questionTypeBadge: 'Golyóhúzás',
      figure: (
        <UrnMarbleBox
          title="Húzás a dobozból"
          marbles={[
            { color: 'piros', count: 3 },
            { color: 'kek', count: 5 },
          ]}
          maxWidth={270}
        />
      ),
    },
    {
      id: 'val6-e-5',
      question: `Egy szabályos pénzérmét feldobunk. Mennyi a valószínűsége százalékban, hogy **fej** lesz?`,
      options: ['$25\\%$', '$50\\%$', '$75\\%$', '$100\\%$'],
      correctAnswer: 1,
      explanation: `A két egyenlő esélyű kimenetel (fej, írás) közül $1$ kedvező: $\\frac{1}{2} = 0{,}5 = \\mathbf{50\\%}$.`,
      questionTypeBadge: 'Pénzérme',
    },
    {
      id: 'val6-e-6',
      question: `Az ábrán látható $8$ egyenlő cikkelyű szerencsekereket megpörgetjük. Mennyi a valószínűsége, hogy **kék** mezőre mutat a nyíl?`,
      options: ['$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{5}{8}$'],
      correctAnswer: 1,
      explanation: `A $8$ egyenlő cikkelyből $3$ kék, tehát $P(\\text{kék}) = \\mathbf{\\frac{3}{8}}$.`,
      questionTypeBadge: 'Szerencsekerék',
      figure: (
        <SpinnerWheel
          title="8 egyenlő cikkely"
          sectors={[
            { label: 'K', color: '#3b82f6' },
            { label: 'P', color: '#ef4444' },
            { label: 'Z', color: '#10b981' },
            { label: 'K', color: '#3b82f6' },
            { label: 'P', color: '#ef4444' },
            { label: 'S', color: '#f59e0b' },
            { label: 'K', color: '#3b82f6' },
            { label: 'Z', color: '#10b981' },
          ]}
          maxWidth={220}
        />
      ),
    },
    {
      id: 'val6-e-7',
      question: `Ha egy esemény valószínűsége $0{,}3$, mennyi az **ellentett** eseményének a valószínűsége?`,
      options: ['$0{,}3$', '$0{,}6$', '$0{,}7$', '$1{,}3$'],
      correctAnswer: 2,
      explanation: `Az esemény és ellentettje együtt mindig $1$-et ad: $P(\\bar{A}) = 1 - 0{,}3 = \\mathbf{0{,}7}$.`,
      questionTypeBadge: 'Ellentett esemény',
    },
    {
      id: 'val6-e-8',
      question: `Egy dobókockával $20$-szor dobtunk, és $5$-ször lett $6$-os. Mennyi a $6$-os dobás **relatív gyakorisága**?`,
      options: ['$5$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{1}{5}$'],
      correctAnswer: 2,
      explanation: `A relatív gyakoriság a kísérleti arány: $\\frac{5}{20} = \\mathbf{\\frac{1}{4}}$ ($0{,}25 = 25\\%$).`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'val6-e-9',
      question: `Egy dobozban $10$ piros és $10$ fehér golyó van. Melyik színű golyót valószínűbb kihúzni?`,
      options: ['A pirosat', 'A fehéret', 'Egyenlő az esély ($50\\%\\text{–}50\\%$)', 'Nem lehet eldönteni'],
      correctAnswer: 2,
      explanation: `Mindkét színből $10$ van a $20$-ból, tehát mindkettő valószínűsége $\\frac{10}{20} = \\frac{1}{2} = 50\\%$.`,
      questionTypeBadge: 'Esélyek összehasonlítása',
    },
    {
      id: 'val6-e-10',
      question: `Egy szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy **$4$-nél nagyobb** számot dobunk?`,
      options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'],
      correctAnswer: 1,
      explanation: `A $4$-nél nagyobb számok az $5$ és a $6$ ($2$ kedvező eset, a $4$ nem tartozik bele!): $P = \\frac{2}{6} = \\mathbf{\\frac{1}{3}}$.`,
      questionTypeBadge: 'Dobókocka',
    },
  ],

  medium: [
    {
      id: 'val6-m-1',
      question: `Melyik dobozból valószínűbb **piros** golyót húzni egy véletlen húzással?`,
      options: [
        'Az A dobozból',
        'A B dobozból',
        'Mindkettőből pontosan ugyanannyi az esély',
        'Nem dönthető el, mert eltérő a golyók száma',
      ],
      correctAnswer: 0,
      explanation: `A doboz: $\\frac{2}{5} = 40\\%$. B doboz: $\\frac{3}{8} = 37{,}5\\%$. Mivel $40\\% > 37{,}5\\%$, az **A dobozból** valószínűbb.`,
      questionTypeBadge: 'Esélyek összehasonlítása',
      figure: (
        <UrnMarbleBox
          boxes={[
            {
              title: 'A doboz',
              marbles: [
                { color: 'piros', count: 2 },
                { color: 'kek', count: 3 },
              ],
            },
            {
              title: 'B doboz',
              marbles: [
                { color: 'piros', count: 3 },
                { color: 'kek', count: 5 },
              ],
            },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'val6-m-2',
      question: `Egy szabályos dobókockával egyszer dobunk. Mennyi a valószínűsége, hogy **prímszámot** dobunk?`,
      options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$'],
      correctAnswer: 1,
      explanation: `A kockán a prímszámok a $2, 3, 5$ (az $1$ nem prímszám!). Ez $3$ eset a $6$-ból: $\\frac{3}{6} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Dobókocka',
    },
    {
      id: 'val6-m-3',
      question: `Egy dobozban $5$ piros, $7$ kék és $8$ zöld golyó van. Mennyi a valószínűsége százalékban, hogy egy húzással **nem zöld** golyót húzunk?`,
      options: ['$40\\%$', '$50\\%$', '$60\\%$', '$75\\%$'],
      correctAnswer: 2,
      explanation: `Összesen $5 + 7 + 8 = 20$ golyó van. A nem zöld golyók száma $5 + 7 = 12$ (vagy $20 - 8 = 12$). $P = \\frac{12}{20} = \\frac{60}{100} = \\mathbf{60\\%}$.`,
      questionTypeBadge: 'Ellentett esemény',
    },
    {
      id: 'val6-m-4',
      question: `Egy szabályos dobókockát $180$-szor dobunk fel. Körülbelül hányszor várható, hogy **$1$-est vagy $2$-est** dobunk?`,
      options: ['$30$-szor', '$45$-ször', '$60$-szor', '$90$-szer'],
      correctAnswer: 2,
      explanation: `Egy dobásnál $P(1\\text{ vagy }2) = \\frac{2}{6} = \\frac{1}{3}$. Így $180$ dobásból kb. $180 \\cdot \\frac{1}{3} = \\mathbf{60}$ alkalommal várható.`,
      questionTypeBadge: 'Várható darabszám',
    },
    {
      id: 'val6-m-5',
      question: `A szerencsekerék cikkelyeinek középponti szögei az ábrán láthatók. Mennyi a valószínűsége, hogy **zöld** mezőre mutat a nyíl?`,
      options: ['$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{1}{6}$', '$\\frac{1}{8}$'],
      correctAnswer: 2,
      explanation: `A zöld cikkely $60^\\circ$-os, a teljes kör $360^\\circ$, ezért $P(\\text{zöld}) = \\frac{60^\\circ}{360^\\circ} = \\mathbf{\\frac{1}{6}}$.`,
      questionTypeBadge: 'Szerencsekerék szöggel',
      figure: (
        <SpinnerWheel
          title="Középponti szögek"
          sectors={[
            { label: '180°', color: '#3b82f6', weight: 180 },
            { label: '90°', color: '#ef4444', weight: 90 },
            { label: '60°', color: '#10b981', weight: 60 },
            { label: '30°', color: '#f59e0b', weight: 30 },
          ]}
          maxWidth={220}
        />
      ),
    },
    {
      id: 'val6-m-6',
      question: `Egy kalapban az $1$-től $15$-ig megszámozott számkártyák vannak. Véletlenszerűen kihúzunk egyet. Mennyi a valószínűsége, hogy a szám **osztható $3$-mal**?`,
      options: ['$\\frac{1}{5}$', '$\\frac{1}{3}$', '$\\frac{2}{5}$', '$\\frac{4}{15}$'],
      correctAnswer: 1,
      explanation: `A $3$-mal osztható számok $1$-től $15$-ig: $3, 6, 9, 12, 15$ ($5$ darab). Így $P = \\frac{5}{15} = \\mathbf{\\frac{1}{3}}$.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'val6-m-7',
      question: `Egy $40$ fős táborban $16$ lány és $24$ fiú van. Véletlenszerűen kisorsolnak egy főt. Mennyi a valószínűsége, hogy **lányt** sorsolnak?`,
      options: ['$30\\%$', '$40\\%$', '$45\\%$', '$60\\%$'],
      correctAnswer: 1,
      explanation: `A $40$ főből $16$ lány, így $P(\\text{lány}) = \\frac{16}{40} = \\frac{2}{5} = \\mathbf{40\\%}$.`,
      questionTypeBadge: 'Klasszikus valószínűség',
    },
    {
      id: 'val6-m-8',
      question: `Egy pénzérmét $4$-szer dobtunk fel, és mind a $4$-szer írás lett. Mennyi a valószínűsége, hogy az **5. dobás** fej lesz?`,
      options: ['$\\frac{1}{2}$', '$\\frac{4}{5}$', '$\\frac{5}{6}$', '$1$'],
      correctAnswer: 0,
      explanation: `A pénzérme nem emlékszik az előző dobásokra! Az 5. dobás független, ezért a fej valószínűsége továbbra is pontosan $\\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Függetlenség',
    },
    {
      id: 'val6-m-9',
      question: `A valószínűségi skálán a **?** jelű pont egy szabályos dobókocka dobásának eseményét mutatja. Melyik esemény tartozhat hozzá?`,
      options: [
        'Hatos dobása',
        'Páros szám dobása',
        '$2$-nél nagyobb szám dobása',
        'Nem $6$-os dobása',
      ],
      correctAnswer: 2,
      explanation: `A kérdőjel a $\\frac{2}{3} \\approx 0{,}67$ helyen áll. A $2$-nél nagyobb számok ($3, 4, 5, 6$) $4$ esetet adnak a $6$-ból: $\\frac{4}{6} = \\mathbf{\\frac{2}{3}}$.`,
      questionTypeBadge: 'Valószínűségi skála',
      figure: (
        <ProbabilityScale
          markers={[{ value: 2 / 3, label: '?', color: '#7c3aed', side: 'top' }]}
          maxWidth={430}
        />
      ),
    },
    {
      id: 'val6-m-10',
      question: `Egy kosárlabdázó $25$ büntetődobásból $19$-et bedobott. Mennyi a sikeres dobások **relatív gyakorisága** százalékban?`,
      options: ['$19\\%$', '$64\\%$', '$76\\%$', '$81\\%$'],
      correctAnswer: 2,
      explanation: `$g = \\frac{19}{25} = \\frac{76}{100} = \\mathbf{76\\%}$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
  ],

  hard: [
    {
      id: 'val6-h-1',
      question: `Egy dobozban $3$ piros és $9$ kék golyó van. Hány **piros** golyót kell még a dobozba tenni, hogy a piros golyó húzásának valószínűsége pontosan $\\frac{1}{2}$ legyen?`,
      options: ['$3$', '$6$', '$9$', '$12$'],
      correctAnswer: 1,
      explanation: `A $\\frac{1}{2}$ esélyhez ugyanannyi piros golyó kell, mint kék ($9$ db). Mivel már van $3$ piros, még $9 - 3 = \\mathbf{6}$ piros golyót kell hozzátenni.`,
      questionTypeBadge: 'Fordított feladat',
    },
    {
      id: 'val6-h-2',
      question: `Egy dobozban $12$ kék golyó és néhány zöld golyó van. Ha a zöld golyó kihúzásának valószínűsége $\\frac{1}{4}$, hány **zöld** golyó van a dobozban?`,
      options: ['$3$', '$4$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `Ha $P(\\text{zöld}) = \\frac{1}{4}$, akkor $P(\\text{kék}) = 1 - \\frac{1}{4} = \\frac{3}{4}$. A $\\frac{3}{4}$ rész $12$ golyó, így $\\frac{1}{4}$ rész $= 12 : 3 = \\mathbf{4}$ zöld golyó. (Ellenőrzés: $\\frac{4}{16} = \\frac{1}{4}$.)`,
      questionTypeBadge: 'Fordított feladat',
    },
    {
      id: 'val6-h-3',
      question: `Az ábrán két doboz látható. Hány **zöld** golyót kell áttenni a B dobozból az A dobozba, hogy mindkét dobozból **egyenlő eséllyel** húzzunk zöldet?`,
      options: ['$1$ golyót', '$2$ golyót', '$3$ golyót', 'Nem lehetséges'],
      correctAnswer: 0,
      explanation: `Kezdetben A: $1$ zöld, $4$ fehér ($5$ db); B: $3$ zöld, $4$ fehér ($7$ db). Ha $1$ zöldet átteszünk B-ből A-ba: A-ban $2$ zöld, $4$ fehér ($\\frac{2}{6} = \\frac{1}{3}$), B-ben $2$ zöld, $4$ fehér ($\\frac{2}{6} = \\frac{1}{3}$). Pontosan egyenlő!`,
      questionTypeBadge: 'Esélyek kiegyenlítése',
      figure: (
        <UrnMarbleBox
          boxes={[
            {
              title: 'A doboz',
              marbles: [
                { color: 'zold', count: 1 },
                { color: 'feher', count: 4 },
              ],
            },
            {
              title: 'B doboz',
              marbles: [
                { color: 'zold', count: 3 },
                { color: 'feher', count: 4 },
              ],
            },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'val6-h-4',
      question: `Anna és Bence egy szabályos dobókockával játszik. Anna nyer, ha $2$-vel osztható számot dobnak; Bence nyer, ha $3$-mal osztható számot. (Ha $6$-os jön ki, döntetlen.) Igazságos-e a játék?`,
      options: [
        'Igen, mindkettőjük esélye $\\frac{1}{3}$',
        'Nem, Annának nagyobb az esélye ($\\frac{1}{3}$ a $\\frac{1}{6}$ ellenében)',
        'Nem, Bencének nagyobb az esélye ($\\frac{1}{2}$ a $\\frac{1}{3}$ ellenében)',
        'Igen, mindkettőjük esélye $\\frac{1}{2}$',
      ],
      correctAnswer: 1,
      explanation: `A $6$-os döntetlen! Anna csak a $2$ és $4$ dobásokkal nyer ($\\frac{2}{6} = \\frac{1}{3}$), Bence pedig csak a $3$-assal nyer ($\\frac{1}{6}$). Tehát **nem igazságos**, Annának kétszer akkora az esélye.`,
      questionTypeBadge: 'Igazságos játék',
    },
    {
      id: 'val6-h-5',
      question: `A $1$-től $30$-ig megszámozott kártyák közül egyet húzunk. Mennyi a valószínűsége, hogy a szám **osztható $2$-vel és $3$-mal is**?`,
      options: ['$\\frac{1}{6}$', '$\\frac{1}{5}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$'],
      correctAnswer: 0,
      explanation: `Amelyik szám $2$-vel és $3$-mal is osztható, az **$6$-tal** osztható: $6, 12, 18, 24, 30$ ($5$ db). Így $P = \\frac{5}{30} = \\mathbf{\\frac{1}{6}}$.`,
      questionTypeBadge: 'Oszthatóság + esély',
    },
    {
      id: 'val6-h-6',
      question: `Egy szerencsekerék négy cikkelyéből a piros $108^\\circ$-os, a kék $144^\\circ$-os, a zöld $72^\\circ$-os, a maradék sárga. Mennyi a **sárga** mező valószínűsége százalékban?`,
      options: ['$10\\%$', '$12\\%$', '$15\\%$', '$20\\%$'],
      correctAnswer: 0,
      explanation: `A sárga cikkely szöge: $360^\\circ - (108^\\circ + 144^\\circ + 72^\\circ) = 360^\\circ - 324^\\circ = 36^\\circ$. A valószínűsége: $\\frac{36^\\circ}{360^\\circ} = \\frac{1}{10} = \\mathbf{10\\%}$.`,
      questionTypeBadge: 'Szerencsekerék szöggel',
    },
    {
      id: 'val6-h-7',
      question: `Egy dobozban $40$ darab színes ceruza van: $\\frac{1}{4}$ részük kék, $35\\%$-uk piros, a többi sárga. Mennyi a valószínűsége, hogy véletlenül **sárga** ceruzát húzunk?`,
      options: ['$0{,}3$', '$0{,}4$', '$0{,}45$', '$0{,}6$'],
      correctAnswer: 1,
      explanation: `Kék: $\\frac{1}{4} = 25\\%$. Piros: $35\\%$. Együtt $60\\%$, így a sárga aránya $100\\% - 60\\% = 40\\% = \\mathbf{0{,}4}$.`,
      questionTypeBadge: 'Százalék + esély',
    },
    {
      id: 'val6-h-8',
      question: `Két pénzérmét dobunk fel egyszerre. Mennyi a valószínűsége, hogy **mindkettő ugyanolyan** oldalára esik (két fej vagy két írás)?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `A $4$ egyenlő esélyű eset: $(\\text{F;F}), (\\text{F;Í}), (\\text{Í;F}), (\\text{Í;Í})$. Ezek közül $2$ egyforma ($\\text{F;F}$ és $\\text{Í;Í}$), tehát $P = \\frac{2}{4} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Két érme',
    },
    {
      id: 'val6-h-9',
      question: `Egy szóban a **„MATEMATIKA”** betűit külön kártyákra írjuk, és összekeverjük. Mennyi a valószínűsége, hogy **magánhangzót** húzunk?`,
      options: ['$\\frac{2}{5}$', '$\\frac{1}{2}$', '$\\frac{3}{5}$', '$\\frac{3}{10}$'],
      correctAnswer: 1,
      explanation: `A MATEMATIKA $10$ betűs. Magánhangzók: A, E, A, I, A — összesen $5$ db! Ezért $P = \\frac{5}{10} = \\mathbf{\\frac{1}{2}}$.`,
      questionTypeBadge: 'Betűkártyák',
    },
    {
      id: 'val6-h-10',
      question: `Egy $12$ oldalú szabályos dobókockán az $1$-től $12$-ig lévő számok szerepelnek. Mennyi a valószínűsége, hogy **nem** prímszámot dobunk?`,
      options: ['$\\frac{5}{12}$', '$\\frac{1}{2}$', '$\\frac{7}{12}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `Prímszámok $1$-től $12$-ig: $2, 3, 5, 7, 11$ ($5$ db, az $1$ nem prím!). A nem prímszámok száma $12 - 5 = 7$, tehát $P = \\mathbf{\\frac{7}{12}}$.`,
      questionTypeBadge: 'Ellentett esemény',
    },
  ],

  cheatSheets: [
    {
      title: 'A valószínűség alapjai',
      items: [
        'Lehetetlen esemény: P = 0 (0%); biztos esemény: P = 1 (100%).',
        'Minden eseményre igaz: 0 ≤ P(A) ≤ 1.',
        'Klasszikus képlet (egyenlő esélyű eseteknél): P(A) = kedvező esetek / összes eset = k / n.',
      ],
    },
    {
      title: 'Esélyek összehasonlítása és relatív gyakoriság',
      items: [
        'Két doboz összehasonlításánál mindig a k/n arányt (törtet vagy %-ot) hasonlítsd össze, ne a puszta darabszámot!',
        'Relatív gyakoriság = bekövetkezések száma / összes kísérlet.',
        'Várható darabszám N kísérletből ≈ N · P(A).',
      ],
    },
    {
      title: 'Ellentett esemény és szerencsekerék',
      items: [
        'Ellentett esemény: P(nem A) = 1 − P(A).',
        'Eltérő szögű szerencsekeréknél: P = cikkely szöge / 360°.',
        'Igazságos játék: mindkét játékos nyerési valószínűsége pontosan egyenlő.',
      ],
    },
    {
      title: 'Felvételi csapdák 6. osztályban',
      items: [
        'Az 1 NEM prímszám! A kockán a prímszámok: 2, 3, 5 (3/6 = 1/2).',
        '„4-nél nagyobb” = {5, 6}; „legalább 4” = {4, 5, 6}!',
        'A pénzérme és a kocka nem emlékszik a korábbi dobásokra!',
      ],
    },
  ],
};
