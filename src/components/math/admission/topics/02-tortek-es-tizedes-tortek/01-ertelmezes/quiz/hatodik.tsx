import type { PracticeQuizSet } from '../../../../types';
import { FractionBars, FractionNumberLine, FractionPies } from '../../figures';
import { DotGroups, ShapeChoices } from '../figures';

/**
 * 2.1 A tört értelmezése – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Egyenlő részek, számláló és nevező, kiegészítés az egészre, egységtörtek nagysága, az egész számok tört alakja,
 * valódi tört, áltört, vegyes szám (átírás mindkét irányba), egy csoport törtrésze képpel, a tört mint osztás,
 * a tört a számegyenesen, az egész visszaépítése a részből.
 * Negatív tört, emeletes tört, hányados/arány nélkül (azok csak a 8. osztályosoknak szólnak);
 * bővítés, összehasonlítás, műveletek és törtrész-számolás a többi altéma dolga.
 */
export const ertelmezesQuizHatodik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'ert6-e-1',
      question: `A pizza hányad része színes?`,
      options: ['$\\frac{5}{8}$', '$\\frac{3}{8}$', '$\\frac{5}{3}$', '$\\frac{3}{5}$'],
      correctAnswer: 0,
      explanation: `A pizza 8 egyenlő szeletre van vágva (nevező), ebből 5 színes (számláló): $\\frac{5}{8}$. A $\\frac{5}{3}$ a színeseket a nem színesekhez hasonlítja, pedig a nevező az **összes** rész száma.`,
      questionTypeBadge: 'A tört jelentése',
      figure: <FractionPies pies={[{ parts: 8, filled: 5 }]} />,
    },
    {
      id: 'ert6-e-2',
      question: `Melyik ábrán színes pontosan az alakzat **negyede**?`,
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 1,
      explanation: `A B négyzetet az átlói 4 **egyenlő** háromszögre osztják, ebből 1 színes: $\\frac{1}{4}$. Az A és a D is 4 részre van osztva, de a részek nem egyformák, a C pedig 3 egyenlő részből áll (harmad).`,
      questionTypeBadge: 'Egyenlő részek',
      figure: (
        <ShapeChoices
          items={[
            { kind: 'circle', sizes: [2, 1, 1, 1], filled: [1], label: 'A' },
            { kind: 'diagonals', filled: [0], label: 'B' },
            { kind: 'strips', widths: [1, 1, 1], filled: [0], label: 'C' },
            { kind: 'cross', fx: 0.3, fy: 0.4, filled: [0], label: 'D' },
          ]}
        />
      ),
    },
    {
      id: 'ert6-e-3',
      question: `Mit mutat az $\\frac{5}{9}$ törtben a **9**?`,
      options: ['hány részt vettünk', 'hány rész maradt', 'hány egyenlő részre osztottuk az egészet', 'hány egészünk van'],
      correctAnswer: 2,
      explanation: `A 9 a **nevező**: megmondja, hány egyenlő részre (kilencedekre) osztottuk az egészet. Azt, hogy hány részt vettünk (5), a számláló mutatja.`,
      questionTypeBadge: 'Számláló, nevező',
    },
    {
      id: 'ert6-e-4',
      question: `Egy tortát 12 egyenlő szeletre vágtak, és 7 szeletet megettek belőle. A torta hányad része **maradt meg**?`,
      options: ['$\\frac{7}{12}$', '$\\frac{5}{7}$', '$\\frac{7}{5}$', '$\\frac{5}{12}$'],
      correctAnswer: 3,
      explanation: `Az egész torta $\\frac{12}{12}$. Megmaradt $12 - 7 = 5$ szelet, ez $\\frac{5}{12}$ rész. A $\\frac{7}{12}$ a megevett rész, a $\\frac{5}{7}$-ben pedig a nevező nem az összes szelet.`,
      questionTypeBadge: 'Kiegészítés az egészre',
    },
    {
      id: 'ert6-e-5',
      question: `Melyik tört egyenlő **3**-mal?`,
      options: ['$\\frac{12}{4}$', '$\\frac{3}{3}$', '$\\frac{4}{12}$', '$\\frac{6}{3}$'],
      correctAnswer: 0,
      explanation: `A törtvonal osztás: $\\frac{12}{4} = 12 : 4 = 3$ (12 negyed = 3 egész). A $\\frac{3}{3} = 1$, a $\\frac{6}{3} = 2$, a $\\frac{4}{12}$ pedig 1-nél is kisebb.`,
      questionTypeBadge: 'Az egész mint tört',
    },
    {
      id: 'ert6-e-6',
      question: `Írd fel vegyes számként: $\\frac{23}{5}$`,
      options: ['$3\\frac{4}{5}$', '$4\\frac{3}{5}$', '$4\\frac{2}{5}$', '$5\\frac{3}{4}$'],
      correctAnswer: 1,
      explanation: `$23 : 5 = 4$, maradék 3, tehát $\\frac{23}{5} = 4\\frac{3}{5}$. Ellenőrzés: $4 \\cdot 5 + 3 = 23$. A $4\\frac{2}{5}$ csak $\\frac{22}{5}$ lenne.`,
      questionTypeBadge: 'Áltört → vegyes szám',
    },
    {
      id: 'ert6-e-7',
      question: `Írd fel áltörtként: $3\\frac{2}{7}$`,
      options: ['$\\frac{5}{7}$', '$\\frac{6}{7}$', '$\\frac{23}{7}$', '$\\frac{17}{7}$'],
      correctAnswer: 2,
      explanation: `3 egészben $3 \\cdot 7 = 21$ heted van, ehhez jön még 2 heted: $\\frac{23}{7}$. Az $\\frac{5}{7}$ ($3 + 2$) és a $\\frac{6}{7}$ ($3 \\cdot 2$) tipikus hibák.`,
      questionTypeBadge: 'Vegyes szám → áltört',
    },
    {
      id: 'ert6-e-8',
      question: `4 egyforma csokit igazságosan elosztunk 5 gyerek között. Mennyi csoki jut egy gyereknek?`,
      options: ['$\\frac{5}{4}$', '$\\frac{1}{5}$', '$\\frac{1}{4}$', '$\\frac{4}{5}$'],
      correctAnswer: 3,
      explanation: `Az elosztás osztás: $4 : 5 = \\frac{4}{5}$. Minden csokit 5 részre vágunk, és mindenki mind a 4 csokiból kap egy ötödöt. A $\\frac{5}{4}$ több lenne egy egész csokinál, pedig kevesebb csoki van, mint gyerek.`,
      questionTypeBadge: 'Tört mint osztás',
    },
    {
      id: 'ert6-e-9',
      question: `Melyik számot jelöli az **A** pont?`,
      options: ['$\\frac{4}{6}$', '$\\frac{4}{5}$', '$\\frac{5}{6}$', '$\\frac{3}{6}$'],
      correctAnswer: 0,
      explanation: `0 és 1 között 6 egyenlő köz van (5 kis vonal osztja fel), egy lépés $\\frac{1}{6}$. Az A a 0-tól 4 lépésre van: $\\frac{4}{6}$. A $\\frac{4}{5}$ akkor jön ki, ha a vonalakat számolod a közök helyett.`,
      questionTypeBadge: 'Számegyenes',
      figure: <FractionNumberLine from={0} to={1} ticks={6} marks={[{ value: 4 / 6, label: 'A' }]} />,
    },
    {
      id: 'ert6-e-10',
      question: `Négy egyforma pizzát különböző számú egyenlő szeletre vágtak. Melyik szelet a **legnagyobb**?`,
      options: ['$\\frac{1}{8}$ pizza', '$\\frac{1}{3}$ pizza', '$\\frac{1}{5}$ pizza', '$\\frac{1}{6}$ pizza'],
      correctAnswer: 1,
      explanation: `Ugyanakkora egésznél minél kevesebb részre vágunk, annál nagyobb egy rész. A harmadolt pizza szelete a legnagyobb. A $\\frac{1}{8}$ nem nagyobb attól, hogy a 8 nagy szám: épp a legkisebb szelet.`,
      questionTypeBadge: 'Egységtörtek',
    },
  ],

  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'ert6-m-1',
      question: `A dobozban 20 golyó van, ezeket 5 egyenlő csoportba raktuk. Hány golyó a 20 golyó $\\frac{3}{5}$ része?`,
      options: ['3', '15', '12', '8'],
      correctAnswer: 2,
      explanation: `Egy csoport a golyók ötöde: $20 : 5 = 4$ golyó. A $\\frac{3}{5}$ rész 3 ilyen csoport: $3 \\cdot 4 = 12$ golyó. A 8 a maradék $\\frac{2}{5}$ rész lenne.`,
      questionTypeBadge: 'Csoport törtrésze',
      figure: <DotGroups groups={5} per={4} perCols={2} />,
    },
    {
      id: 'ert6-m-2',
      question: `7 egyforma pizzát igazságosan elosztunk 3 gyerek között. Mennyi pizza jut egy gyereknek?`,
      options: ['$\\frac{3}{7}$', '$2\\frac{1}{7}$', '$1\\frac{2}{3}$', '$2\\frac{1}{3}$'],
      correctAnswer: 3,
      explanation: `$7 : 3 = \\frac{7}{3}$. Maradékos osztással $7 : 3 = 2$, maradék 1, tehát $2\\frac{1}{3}$ pizza: mindenki kap 2 egész pizzát, az utolsót pedig harmadoljuk. A $\\frac{3}{7}$ fordított osztás.`,
      questionTypeBadge: 'Tört mint osztás',
    },
    {
      id: 'ert6-m-3',
      question: `Melyik számot jelöli az **A** pont? Add meg áltörtként!`,
      options: ['$\\frac{9}{4}$', '$2\\frac{1}{3}$', '$\\frac{9}{12}$', '$\\frac{11}{4}$'],
      correctAnswer: 0,
      explanation: `Minden egységet 3 kis vonal oszt **4** egyenlő közre, egy lépés $\\frac{1}{4}$. Az A a 2 után 1 lépésre van: $2\\frac{1}{4} = \\frac{9}{4}$. A $2\\frac{1}{3}$ a vonalak számolásából jön, a $\\frac{9}{12}$ pedig az egész 0–3 szakaszt veszi egységnek.`,
      questionTypeBadge: 'Számegyenes',
      figure: <FractionNumberLine from={0} to={3} ticks={4} marks={[{ value: 2.25, label: 'A' }]} />,
    },
    {
      id: 'ert6-m-4',
      question: `Melyik tört van a számegyenesen a **2 és a 3 között**?`,
      options: ['$\\frac{8}{5}$', '$\\frac{13}{5}$', '$\\frac{16}{5}$', '$\\frac{5}{13}$'],
      correctAnswer: 1,
      explanation: `Vegyes számmá írva: $\\frac{13}{5} = 2\\frac{3}{5}$, ez 2 és 3 közé esik. $\\frac{8}{5} = 1\\frac{3}{5}$ és $\\frac{16}{5} = 3\\frac{1}{5}$ nem, az $\\frac{5}{13}$ pedig valódi tört, 0 és 1 között van.`,
      questionTypeBadge: 'Áltört nagysága',
    },
    {
      id: 'ert6-m-5',
      question: `Az ábrán látható 4 négyzetből álló sáv egy szalag $\\frac{2}{3}$ része. Hány négyzetből áll az **egész** szalag?`,
      options: ['8', '12', '6', '2'],
      correctAnswer: 2,
      explanation: `A $\\frac{2}{3}$ két harmad: a 4 négyzetet 2 egyenlő részre osztva egy harmad 2 négyzet. Az egész 3 harmad: $3 \\cdot 2 = 6$ négyzet. A 8 a duplázás, a 12 a $4 \\cdot 3$ tipikus hibája.`,
      questionTypeBadge: 'Az egész visszaépítése',
      figure: <FractionBars width={200} rows={[{ parts: 4, tones: ['on', 'on', 'on', 'on'], label: 'a rész' }]} labelWidth={70} />,
    },
    {
      id: 'ert6-m-6',
      question: `Hány **áltört** van az alábbiak között? $\\frac{5}{6}$, $\\frac{8}{8}$, $\\frac{9}{4}$, $\\frac{3}{10}$, $\\frac{12}{7}$`,
      options: ['2', '4', '1', '3'],
      correctAnswer: 3,
      explanation: `Áltört az, amelynek a számlálója **legalább akkora**, mint a nevezője: $\\frac{8}{8}$, $\\frac{9}{4}$ és $\\frac{12}{7}$, vagyis 3 darab. A $\\frac{8}{8} = 1$ is áltört; aki kihagyja, 2-t kap.`,
      questionTypeBadge: 'Áltört',
    },
    {
      id: 'ert6-m-7',
      question: `Melyik tört **nem** egyenlő 4-gyel?`,
      options: ['$\\frac{16}{8}$', '$\\frac{8}{2}$', '$\\frac{4}{1}$', '$\\frac{20}{5}$'],
      correctAnswer: 0,
      explanation: `A törtvonal osztás: $16 : 8 = 2$, ez nem 4. A többi: $8 : 2 = 4$, $4 : 1 = 4$, $20 : 5 = 4$.`,
      questionTypeBadge: 'Az egész mint tört',
    },
    {
      id: 'ert6-m-8',
      question: `Egy pizzériában minden pizzát 6 egyenlő szeletre vágnak. Egy társaság 17 szeletet evett meg. Hány pizzát ettek meg? (Vegyes számmal.)`,
      options: ['$2\\frac{1}{6}$', '$2\\frac{5}{6}$', '$5\\frac{2}{6}$', '$2\\frac{5}{17}$'],
      correctAnswer: 1,
      explanation: `17 szelet $\\frac{17}{6}$ pizza. $17 : 6 = 2$, maradék 5, tehát $2\\frac{5}{6}$ pizza. A maradék az új számláló, a nevező (6) marad.`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'ert6-m-9',
      question: `Az egyforma pizzákat negyedekre vágták. Melyik szám adja meg a színes részt (egy pizza az egész)?`,
      options: ['$\\frac{11}{12}$', '$\\frac{3}{4}$', '$\\frac{11}{4}$', '$3\\frac{3}{4}$'],
      correctAnswer: 2,
      explanation: `Egy pizza 4 negyed; színes $4 + 4 + 3 = 11$ negyed: $\\frac{11}{4}$ (vagyis $2\\frac{3}{4}$). A $\\frac{11}{12}$ a 3 pizzát venné egésznek, pedig az egész egy pizza.`,
      questionTypeBadge: 'Áltört képről',
      figure: <FractionPies r={40} pies={[{ parts: 4, filled: 4 }, { parts: 4, filled: 4 }, { parts: 4, filled: 3 }]} />,
    },
    {
      id: 'ert6-m-10',
      question: `A számegyenesen ötödös beosztással lépkedünk a 0-tól. Hány lépés után érünk a $2\\frac{2}{5}$-höz?`,
      options: ['7', '10', '4', '12'],
      correctAnswer: 3,
      explanation: `$2\\frac{2}{5} = \\frac{2 \\cdot 5 + 2}{5} = \\frac{12}{5}$: 2 egész az 10 ötöd, plusz még 2 ötöd, összesen 12 lépés. A 7 a $2 + 5$, a 10 csak a 2 egészig ér.`,
      questionTypeBadge: 'Vegyes szám → áltört',
    },
  ],

  // ── Nehéz: felvételi szint ─────────────────────────────────
  hard: [
    {
      id: 'ert6-h-1',
      question: `Egy születésnapra 5 pizzát rendeltek, mindegyiket 8 egyenlő szeletre vágták. Az este végére 13 szelet maradt. Hány pizzát ettek meg? (Vegyes számmal.)`,
      options: ['$1\\frac{5}{8}$', '$3\\frac{5}{8}$', '$2\\frac{3}{8}$', '$3\\frac{3}{8}$'],
      correctAnswer: 3,
      explanation: `Összesen $5 \\cdot 8 = 40$ szelet volt, megettek $40 - 13 = 27$ szeletet: $\\frac{27}{8}$ pizza. $27 : 8 = 3$, maradék 3, tehát $3\\frac{3}{8}$ pizza. Az $1\\frac{5}{8}$ a megmaradt rész.`,
      questionTypeBadge: 'Vegyes szám szövegben',
    },
    {
      id: 'ert6-h-2',
      question: `Az ábrán a számegyenes 1 és 3 közötti része látszik. Melyik számot jelöli a **B** pont? Add meg áltörtként!`,
      options: ['$\\frac{7}{3}$', '$\\frac{4}{3}$', '$\\frac{5}{3}$', '$\\frac{8}{3}$'],
      correctAnswer: 0,
      explanation: `Egy egységben 3 köz van, egy lépés $\\frac{1}{3}$. B a 2 után 1 lépésre van: $2\\frac{1}{3} = \\frac{2 \\cdot 3 + 1}{3} = \\frac{7}{3}$. A $\\frac{4}{3}$ úgy jön ki, ha az ábra bal szélétől (az 1-től) számolod a lépéseket a 0 helyett.`,
      questionTypeBadge: 'Számegyenes',
      figure: <FractionNumberLine from={1} to={3} ticks={3} marks={[{ value: 7 / 3, label: 'B' }]} />,
    },
    {
      id: 'ert6-h-3',
      question: `Az ábrán látható 10 négyzetből álló sáv egy szalag $\\frac{5}{4}$ része. Hány négyzetből áll az **egész** szalag?`,
      options: ['12', '8', '2', '4'],
      correctAnswer: 1,
      explanation: `A $\\frac{5}{4}$ öt negyed: a 10 négyzetet 5 egyenlő részre osztva egy negyed 2 négyzet. Az egész 4 negyed: $4 \\cdot 2 = 8$ négyzet. Mivel a $\\frac{5}{4}$ áltört, az egész **kisebb** a rajznál; a 12 ezt fordítva gondolja.`,
      questionTypeBadge: 'Az egész visszaépítése',
      figure: <FractionBars width={340} rows={[{ parts: 10, tones: Array(10).fill('on'), label: 'a rész' }]} labelWidth={70} />,
    },
    {
      id: 'ert6-h-4',
      question: `3 egyforma tortát igazságosan szétosztottak néhány gyerek között, így mindenki $\\frac{3}{8}$ tortát kapott. Hány gyerek volt?`,
      options: ['3', '24', '8', '11'],
      correctAnswer: 2,
      explanation: `A tört osztás: 3 torta $n$ gyerek között $3 : n = \\frac{3}{n}$ torta fejenként. Ez akkor $\\frac{3}{8}$, ha $n = 8$. Ellenőrzés: minden tortát nyolcadokra vágunk, és mind a 8 gyerek mindhárom tortából kap egy szeletet.`,
      questionTypeBadge: 'Tört mint osztás',
    },
    {
      id: 'ert6-h-5',
      question: `Melyik egész szám van a számegyenesen a **legközelebb** a $\\frac{47}{6}$-hoz?`,
      options: ['7', '6', '9', '8'],
      correctAnswer: 3,
      explanation: `$47 : 6 = 7$, maradék 5, tehát $\\frac{47}{6} = 7\\frac{5}{6}$. Ez 7 és 8 között van, de a 8-hoz csak $\\frac{1}{6}$ hiányzik, a 7-től pedig $\\frac{5}{6}$-ra van. A 7 a vegyes szám egészrésze, de nem az a legközelebbi.`,
      questionTypeBadge: 'Áltört nagysága',
    },
    {
      id: 'ert6-h-6',
      question: `A 24 golyó $\\frac{1}{6}$ része piros, $\\frac{1}{3}$ része kék, a többi sárga. Hány **sárga** golyó van?`,
      options: ['12', '8', '16', '14'],
      correctAnswer: 0,
      explanation: `6 egyenlő csoportban 4–4 golyó van. Piros 1 csoport (4 golyó), a harmad 2 csoport, vagyis kék 8 golyó. Sárga a maradék 3 csoport: $24 - 4 - 8 = 12$ golyó. A 16 a kékek levonása után a pirosakat felejti el.`,
      questionTypeBadge: 'Csoport törtrésze',
      figure: <DotGroups groups={6} per={4} perCols={2} />,
    },
    {
      id: 'ert6-h-7',
      question: `Egy 100 cm hosszú szalagot 7 egyenlő darabra vágunk. Hány cm hosszú egy darab? (Vegyes számmal.)`,
      options: ['$\\frac{7}{100}$ cm', '$14\\frac{2}{7}$ cm', '$14\\frac{2}{100}$ cm', '$15\\frac{2}{7}$ cm'],
      correctAnswer: 1,
      explanation: `$100 : 7 = \\frac{100}{7}$. Maradékos osztással $100 : 7 = 14$, maradék 2 (mert $14 \\cdot 7 = 98$), tehát $14\\frac{2}{7}$ cm. A maradék a **nevezőnyi** (hetedekre vágott) részeket számolja, ezért nem lehet $\\frac{2}{100}$.`,
      questionTypeBadge: 'Tört mint osztás',
    },
    {
      id: 'ert6-h-8',
      question: `Egy 3 literes kancsóban $1\\frac{5}{8}$ liter víz van. Hány darab $\\frac{1}{8}$ literes pohárnyi víz kell még, hogy a kancsó tele legyen?`,
      options: ['13', '3', '11', '19'],
      correctAnswer: 2,
      explanation: `Nyolcadokban: a teli kancsó $3 = \\frac{24}{8}$, benne van $1\\frac{5}{8} = \\frac{13}{8}$. Hiányzik $24 - 13 = 11$ nyolcad, vagyis 11 pohárnyi. A 13 a meglévő víz, a 19 a $24 - 5$ hibája (az 1 egészet elfelejti).`,
      questionTypeBadge: 'Kiegészítés az egészre',
    },
    {
      id: 'ert6-h-9',
      question: `Az ábrán látható 6 golyó egy doboz golyóinak $\\frac{2}{5}$ része. Hány golyó van a dobozban?`,
      options: ['12', '30', '9', '15'],
      correctAnswer: 3,
      explanation: `A 6 golyó két ötöd, ezért egy ötöd $6 : 2 = 3$ golyó. Az egész öt ötöd: $5 \\cdot 3 = 15$ golyó. A 30 a $6 \\cdot 5$, a 12 a $6 \\cdot 2$ hibája.`,
      questionTypeBadge: 'Az egész visszaépítése',
      figure: <DotGroups groups={1} per={6} perCols={3} tones={['on']} />,
    },
    {
      id: 'ert6-h-10',
      question: `Melyik átírás **hibás**?`,
      options: ['$5\\frac{3}{4} = \\frac{15}{4}$', '$4\\frac{2}{3} = \\frac{14}{3}$', '$3\\frac{1}{6} = \\frac{19}{6}$', '$2\\frac{4}{5} = \\frac{14}{5}$'],
      correctAnswer: 0,
      explanation: `$5\\frac{3}{4} = \\frac{5 \\cdot 4 + 3}{4} = \\frac{23}{4}$, nem $\\frac{15}{4}$ (az a $5 \\cdot 3$ hibája). A többi jó: $4 \\cdot 3 + 2 = 14$, $3 \\cdot 6 + 1 = 19$, $2 \\cdot 5 + 4 = 14$.`,
      questionTypeBadge: 'Vegyes alakok',
    },
  ],

  cheatSheets: [
    {
      title: 'Mit jelent a tört?',
      items: [
        'A tört az egész EGYENLŐ részeiről szól; nem egyforma részekből nem olvasható le tört.',
        'Nevező (lent): hány egyenlő részre osztottuk az egészet. Számláló (fent): hány részt veszünk.',
        'Az egész annyi rész, amennyi a nevező: 8/8 = 1. A hiányzó rész: 3/8 mellé még 5/8 kell.',
        'Ugyanakkora egésznél nagyobb nevező → kisebb rész: 1/2 > 1/3 > 1/4.',
      ],
    },
    {
      title: 'Áltört és vegyes szám',
      items: [
        'Valódi tört: számláló < nevező (1-nél kisebb). Áltört: számláló ≥ nevező (legalább 1).',
        'Egész szám törtként: 5 = 5/1 = 10/2 = 15/3.',
        'Áltört → vegyes szám: maradékos osztás. 17/5: 17 : 5 = 3, maradék 2 → 3 2/5.',
        'Vegyes szám → áltört: egész · nevező + számláló. 2 3/4 = (2 · 4 + 3)/4 = 11/4.',
        'A vegyes szám összeg, nem szorzat: 2 3/4 = 2 + 3/4.',
      ],
    },
    {
      title: 'A tört mint osztás',
      items: [
        'A törtvonal osztásjel: a/b = a : b.',
        '3 pizza 4 gyerek között: 3 : 4 = 3/4 pizza fejenként.',
        'Ha a számláló osztható a nevezővel, a tört egész szám: 12/3 = 4.',
      ],
    },
    {
      title: 'Számegyenes, csoport, egész',
      items: [
        'Számegyenesen: az egységet nevezőnyi egyenlő KÖZRE osztjuk, és számlálónyit lépünk a 0-tól.',
        'Leolvasáskor a közöket számold, ne a vonalakat (4 vonal → 5 köz → ötödök).',
        'Csoport törtrésze: oszd nevezőnyi egyenlő csoportra, és vegyél számlálónyi csoportot.',
        'Részből az egész: oszd a részt számlálónyi darabra, és rakj össze nevezőnyi ilyen darabot.',
      ],
    },
  ],
};
