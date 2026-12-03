import type { PracticeQuizSet } from '../../../../types';
import { FractionBars, FractionNumberLine, FractionPies, bar } from '../../figures';
import { SharingPies } from '../figures';

/**
 * 2.1 A tört értelmezése – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Vegyes szám ↔ áltört, a tört mint osztás / hányados / arány, nevező ≠ 0, emeletes tört jelentése,
 * számegyenes (negatív törtek is), törtek két szám között, mikor egész a tört, az egész visszaépítése.
 */
export const ertelmezesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ert8-e-1',
      question: `Melyik áltört egyenlő a $3\\frac{4}{7}$ vegyes számmal?`,
      options: ['$\\frac{12}{7}$', '$\\frac{19}{7}$', '$\\frac{25}{7}$', '$\\frac{34}{7}$'],
      correctAnswer: 2,
      explanation: `3 egészben $3 \\cdot 7 = 21$ heted van, ehhez jön még 4 heted: $\\frac{25}{7}$. A $\\frac{12}{7}$ a szorzásnak vett vegyes szám ($3 \\cdot \\frac{4}{7}$), a $\\frac{19}{7}$ a $3 \\cdot 4 + 7$ hibás képlet.`,
      questionTypeBadge: 'Vegyes szám → áltört',
    },
    {
      id: 'ert8-e-2',
      question: `Írd fel vegyes számként: $\\frac{29}{6}$`,
      options: ['$5\\frac{1}{6}$', '$4\\frac{5}{6}$', '$4\\frac{1}{6}$', '$4\\frac{5}{29}$'],
      correctAnswer: 1,
      explanation: `Maradékos osztás: $29 : 6 = 4$, maradék $5$ (mert $4 \\cdot 6 = 24$). Tehát $\\frac{29}{6} = 4\\frac{5}{6}$. Az $5\\frac{1}{6}$ már több, mint $\\frac{29}{6}$ (az $\\frac{31}{6}$).`,
      questionTypeBadge: 'Áltört → vegyes szám',
    },
    {
      id: 'ert8-e-3',
      question: `Melyik kifejezésnek **nincs értelme**?`,
      options: ['$\\frac{0}{7}$', '$\\frac{7}{1}$', '$\\frac{7}{7}$', '$\\frac{7}{0}$'],
      correctAnswer: 3,
      explanation: `A nevező nem lehet 0: a $\\frac{7}{0} = x$ azt jelentené, hogy $0 \\cdot x = 7$, de ilyen szám nincs. A $\\frac{0}{7} = 0$ rendben van, a számláló lehet 0.`,
      questionTypeBadge: 'Nevező ≠ 0',
    },
    {
      id: 'ert8-e-4',
      question: `4 egyforma tortát 5 gyerek között igazságosan osztunk el. Mennyi torta jut egy gyereknek?`,
      options: ['$\\frac{4}{5}$ torta', '$\\frac{5}{4}$ torta', '$\\frac{1}{5}$ torta', '$\\frac{1}{4}$ torta'],
      correctAnswer: 0,
      explanation: `A törtvonal osztásjel: $4 : 5 = \\frac{4}{5}$. Minden tortát ötödökre vágunk, és mindenki mindegyik tortából kap egy ötödöt, összesen 4 ötödöt. Az $\\frac{5}{4}$ fordított osztás (több mint egy torta jutna mindenkinek, ami lehetetlen).`,
      questionTypeBadge: 'A tört mint osztás',
      figure: <SharingPies pizzas={4} kids={5} />,
    },
    {
      id: 'ert8-e-5',
      question: `Milyen számot jelöl az **A** pont a számegyenesen?`,
      options: ['$\\frac{7}{10}$', '$\\frac{7}{4}$', '$\\frac{2}{5}$', '$\\frac{7}{5}$'],
      correctAnswer: 3,
      explanation: `0 és 1 között 5 köz van, egy lépés $\\frac{1}{5}$. Az A a 0-tól 7 lépésre van: $\\frac{7}{5} = 1\\frac{2}{5}$. A $\\frac{7}{4}$ a vonalak (4 belső vonal) számolásából jön, a $\\frac{7}{10}$ abból, ha a 0–2 szakaszt vesszük egységnek.`,
      questionTypeBadge: 'Számegyenes',
      figure: <FractionNumberLine from={0} to={2} ticks={5} marks={[{ value: 1.4, label: 'A' }]} />,
    },
    {
      id: 'ert8-e-6',
      question: `Melyik szám esik **2 és 3 közé**?`,
      options: ['$\\frac{7}{4}$', '$\\frac{11}{4}$', '$\\frac{13}{4}$', '$\\frac{7}{2}$'],
      correctAnswer: 1,
      explanation: `Írd át vegyes számmá: $\\frac{11}{4} = 2\\frac{3}{4}$, ez 2 és 3 között van. A többi: $\\frac{7}{4} = 1\\frac{3}{4}$, $\\frac{13}{4} = 3\\frac{1}{4}$, $\\frac{7}{2} = 3\\frac{1}{2}$.`,
      questionTypeBadge: 'Tört helye',
    },
    {
      id: 'ert8-e-7',
      question: `Melyik tört **nem** egyenlő 6-tal?`,
      options: ['$\\frac{32}{4}$', '$\\frac{6}{1}$', '$\\frac{18}{3}$', '$\\frac{36}{6}$'],
      correctAnswer: 0,
      explanation: `A törtvonal osztás: $32 : 4 = 8$, nem 6. A többi: $6 : 1 = 6$, $18 : 3 = 6$, $36 : 6 = 6$.`,
      questionTypeBadge: 'Az egész mint tört',
    },
    {
      id: 'ert8-e-8',
      question: `Melyik két szomszédos egész szám között van a $-\\frac{7}{3}$?`,
      options: ['$-2$ és $-1$', '$2$ és $3$', '$-3$ és $-2$', '$-4$ és $-3$'],
      correctAnswer: 2,
      explanation: `$\\frac{7}{3} = 2\\frac{1}{3}$, ezért $-\\frac{7}{3} = -2\\frac{1}{3}$: a $-2$-től még $\\frac{1}{3}$-dal balra, vagyis $-3$ és $-2$ között. A $-2$ és $-1$ akkor jön ki, ha a $-2$-höz hozzáadjuk az $\\frac{1}{3}$-ot.`,
      questionTypeBadge: 'Negatív törtek helye',
    },
    {
      id: 'ert8-e-9',
      question: `Mit jelent az alábbi emeletes tört?

$$
\\dfrac{\\frac{2}{3}}{4}
$$`,
      options: ['$2 : \\frac{3}{4}$', '$\\frac{2}{3} \\cdot 4$', '$4 : \\frac{2}{3}$', '$\\frac{2}{3} : 4$'],
      correctAnswer: 3,
      explanation: `A fő (hosszabb) törtvonal osztásjel: a fölötte állót osztjuk az alatta állóval, vagyis $\\frac{2}{3} : 4$. A $2 : \\frac{3}{4}$ akkor jön ki, ha rossz törtvonalat nézünk főnek.`,
      questionTypeBadge: 'Emeletes tört',
    },
    {
      id: 'ert8-e-10',
      question: `Mindegyik pizzát 4 egyenlő szeletre vágták. Melyik áltört mutatja, mennyi pizza van összesen a színes szeletekben?`,
      options: ['$\\frac{11}{4}$', '$\\frac{11}{12}$', '$\\frac{12}{4}$', '$\\frac{3}{4}$'],
      correctAnswer: 0,
      explanation: `Egy szelet egy pizza negyede, és 11 színes szelet van: $\\frac{11}{4} = 2\\frac{3}{4}$ pizza. A $\\frac{11}{12}$ hibás, mert az egész itt **egy** pizza, nem mind a három.`,
      questionTypeBadge: 'Áltört ábráról',
      figure: (
        <FractionPies
          r={40}
          pies={[
            { parts: 4, filled: 4 },
            { parts: 4, filled: 4 },
            { parts: 4, filled: 3 },
          ]}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'ert8-m-1',
      question: `Milyen számot jelöl a **P** pont a számegyenesen?`,
      options: ['$-\\frac{3}{4}$', '$-1\\frac{3}{4}$', '$-1\\frac{1}{4}$', '$-\\frac{5}{3}$'],
      correctAnswer: 2,
      explanation: `Egy egységben 4 köz van, egy lépés $\\frac{1}{4}$. P a $-1$-től 1 lépéssel balra van: $-1\\frac{1}{4} = -\\frac{5}{4}$. A $-1\\frac{3}{4}$ abból a hibából jön, hogy a $-2$-től jobbra tett 3 lépést írjuk a $-1$ mellé.`,
      questionTypeBadge: 'Negatív törtek helye',
      figure: <FractionNumberLine from={-2} to={1} ticks={4} marks={[{ value: -1.25, label: 'P' }]} />,
    },
    {
      id: 'ert8-m-2',
      question: `Hány olyan $\\frac{n}{4}$ alakú tört van ($n$ egész), amely **nagyobb** $\\frac{1}{2}$-nél és **kisebb** 3-nál?`,
      options: ['8', '9', '10', '11'],
      correctAnswer: 1,
      explanation: `Negyedekben: $\\frac{1}{2} = \\frac{2}{4}$ és $3 = \\frac{12}{4}$. A köztük lévő számlálók: $3, 4, \\dots, 11$, ez $11 - 3 + 1 = 9$ tört. A 10 és a 11 akkor jön ki, ha a határokat is beszámoljuk.`,
      questionTypeBadge: 'Törtek két szám között',
    },
    {
      id: 'ert8-m-3',
      question: `Az $n$ pozitív egész szám. Hány $n$-re lesz a $\\frac{18}{n}$ értéke egész szám?`,
      options: ['4', '9', '18', '6'],
      correctAnswer: 3,
      explanation: `$\\frac{18}{n} = 18 : n$ akkor egész, ha $n$ osztója a 18-nak: $1, 2, 3, 6, 9, 18$, vagyis **6** érték. A 4 akkor jön ki, ha kifelejtjük az 1-et és a 18-at.`,
      questionTypeBadge: 'Mikor egész a tört?',
    },
    {
      id: 'ert8-m-4',
      question: `Egy 7 méteres szalagot 3 egyenlő részre vágunk. Hány méter hosszú egy darab?`,
      options: ['$2\\frac{1}{3}$ m', '$\\frac{3}{7}$ m', '$2\\frac{1}{7}$ m', '$3\\frac{1}{3}$ m'],
      correctAnswer: 0,
      explanation: `Egy darab $7 : 3 = \\frac{7}{3}$ méter. Maradékos osztással $7 : 3 = 2$, maradék 1, tehát $2\\frac{1}{3}$ m. A $2\\frac{1}{7}$ hibás: a maradékot a **nevezőnyi** részre osztjuk, harmadokra.`,
      questionTypeBadge: 'A tört mint osztás',
    },
    {
      id: 'ert8-m-5',
      question: `Az ábrán látható 4 négyzetből álló sáv egy szalag $\\frac{2}{5}$ része. Hány ugyanilyen négyzetből áll az egész szalag?`,
      options: ['6', '20', '8', '10'],
      correctAnswer: 3,
      explanation: `A 4 négyzet 2 ötöd, tehát egy ötöd 2 négyzet. Az egész 5 ötöd: $5 \\cdot 2 = 10$ négyzet. A 20 abból jön, ha a 4 négyzetet vesszük egy ötödnek.`,
      questionTypeBadge: 'Az egész visszaépítése',
      figure: (
        <FractionBars
          labelWidth={62}
          rows={[{ parts: 4, span: 0.4, tones: ['on', 'on', 'on', 'on'], label: 'a rész' }]}
          braces={[{ row: 0, from: 0, to: 4, text: { n: 2, d: 5 }, side: 'top' }]}
        />
      ),
    },
    {
      id: 'ert8-m-6',
      question: `Mennyi az értéke? Gondold végig: hányszor van meg az $\\frac{1}{4}$ a 3-ban?

$$
\\dfrac{3}{\\frac{1}{4}}
$$`,
      options: ['$\\frac{3}{4}$', '12', '$\\frac{4}{3}$', '7'],
      correctAnswer: 1,
      explanation: `A fő törtvonal osztás: $3 : \\frac{1}{4}$. Egy egészben 4 negyed van, 3 egészben $3 \\cdot 4 = 12$. A $\\frac{3}{4}$ a $3 : 4$ lenne, vagyis a rossz törtvonal szerinti olvasat.`,
      questionTypeBadge: 'Emeletes tört',
    },
    {
      id: 'ert8-m-7',
      question: `Egy osztályba 14 lány és 21 fiú jár. A lányok száma a fiúk számának hányad része?`,
      options: ['$\\frac{21}{14}$', '$\\frac{14}{35}$', '$\\frac{14}{21}$', '$\\frac{21}{35}$'],
      correctAnswer: 2,
      explanation: `A tört arányt is kifejez: a lányok száma a fiúkénak $\\frac{14}{21}$ része (a hasonlítás alapja, a fiúk száma kerül a nevezőbe). A $\\frac{21}{14}$ fordított, a $\\frac{14}{35}$ pedig a lányok aránya az **egész osztályhoz**, nem a fiúkhoz.`,
      questionTypeBadge: 'Arány törtként',
    },
    {
      id: 'ert8-m-8',
      question: `Kata $2\\frac{3}{8}$ kg lisztet $\\frac{1}{8}$ kg-os adagokra oszt. Hány adag lesz?`,
      options: ['14', '16', '19', '24'],
      correctAnswer: 2,
      explanation: `$2\\frac{3}{8} = \\frac{2 \\cdot 8 + 3}{8} = \\frac{19}{8}$, vagyis 19 nyolcad kg: **19** adag. A 14 a $2 \\cdot 3 + 8$ hibás képletből, a 16 a 3 nyolcad kifelejtéséből jön.`,
      questionTypeBadge: 'Vegyes szám → áltört',
    },
    {
      id: 'ert8-m-9',
      question: `Az **A** pont a $-\\frac{5}{6}$, a **B** pont a $\\frac{5}{6}$ helyén van. Milyen messze van egymástól a két pont?`,
      options: ['$\\frac{10}{6}$', '0', '$\\frac{5}{6}$', '$\\frac{5}{12}$'],
      correctAnswer: 0,
      explanation: `A két pont a 0 két oldalán, tőle egyforma messze van: A-tól a 0-ig 5 hatodos lépés, onnan B-ig még 5, összesen 10 hatodos lépés, vagyis $\\frac{10}{6}$ (ez $1\\frac{4}{6}$). A 0 a két szám összege, nem a távolságuk; az $\\frac{5}{6}$ csak az egyik pont távolsága a 0-tól.`,
      questionTypeBadge: 'Negatív törtek helye',
      figure: (
        <FractionNumberLine
          from={-1}
          to={1}
          ticks={6}
          marks={[
            { value: -5 / 6, label: 'A' },
            { value: 5 / 6, label: 'B' },
          ]}
        />
      ),
    },
    {
      id: 'ert8-m-10',
      question: `Melyik szám van a számegyenesen pontosan **félúton** az $\\frac{1}{3}$ és az 1 között?`,
      options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{4}{3}$', '$\\frac{1}{6}$'],
      correctAnswer: 1,
      explanation: `Hatodokban: $\\frac{1}{3} = \\frac{2}{6}$ és $1 = \\frac{6}{6}$, a kettő között 4 lépés van, a felénél (2 lépés után) $\\frac{4}{6} = \\frac{2}{3}$. Az $\\frac{1}{2}$ a 0 és az 1 közötti félút.`,
      questionTypeBadge: 'Számegyenes, félút',
      figure: <FractionNumberLine from={0} to={1} ticks={6} marks={[{ value: 1 / 3, label: { n: 1, d: 3 } }]} />,
    },
  ],
  hard: [
    {
      id: 'ert8-h-1',
      question: `Hány olyan $\\frac{n}{8}$ alakú tört van ($n$ egész), amely **nagyobb** $-1\\frac{1}{2}$-nél és **kisebb** $\\frac{3}{4}$-nél?`,
      options: ['16', '17', '18', '19'],
      correctAnswer: 1,
      explanation: `Nyolcadokban: $-1\\frac{1}{2} = -\\frac{12}{8}$ és $\\frac{3}{4} = \\frac{6}{8}$. A számláló $-11$-től $5$-ig lehet: $11 + 1 + 5 = 17$ tört (a 0 is köztük van). A 19 a két határ beszámolásával, a 18 a $6 - (-12)$ különbségből jön.`,
      questionTypeBadge: 'Törtek két szám között',
      figure: (
        <FractionNumberLine
          from={-2}
          to={1}
          ticks={8}
          marks={[
            { value: -1.5, label: { n: 1, d: 2, whole: 1, neg: true } },
            { value: 0.75, label: { n: 3, d: 4 } },
          ]}
        />
      ),
    },
    {
      id: 'ert8-h-2',
      question: `Az $n$ pozitív egész szám. Hány $n$-re lesz az alábbi tört értéke egész szám?

$$
\\frac{n + 6}{n}
$$`,
      options: ['végtelen sok', '2', '6', '4'],
      correctAnswer: 3,
      explanation: `$\\frac{n + 6}{n} = \\frac{n}{n} + \\frac{6}{n} = 1 + \\frac{6}{n}$. Ez akkor egész, ha $n$ osztója a 6-nak: $n = 1, 2, 3, 6$, vagyis **4** érték. Az $n + 6$ nem mindig osztható $n$-nel (pl. $n = 4$ esetén $\\frac{10}{4}$ nem egész).`,
      questionTypeBadge: 'Mikor egész a tört?',
    },
    {
      id: 'ert8-h-3',
      question: `Melyik $x$ értéknél **nincs értelme** az alábbi kifejezésnek?

$$
\\frac{5}{2x - 6}
$$`,
      options: ['$-3$', '6', '3', '0'],
      correctAnswer: 2,
      explanation: `A nevező nem lehet 0: $2x - 6 = 0$, ha $x = 3$. Az $x = 0$ esetén a nevező $-6$, ez megengedett; a $-3$ az előjelhiba eredménye.`,
      questionTypeBadge: 'Nevező ≠ 0',
    },
    {
      id: 'ert8-h-4',
      question: `Az ábrán látható 10 négyzetből álló sáv egy szalag $\\frac{5}{4}$ része. Hány ugyanilyen négyzetből áll a szalag?`,
      options: ['8', '12', '$12{,}5$', '40'],
      correctAnswer: 0,
      explanation: `A 10 négyzet 5 negyed, tehát egy negyed $10 : 5 = 2$ négyzet, az egész 4 negyed: $4 \\cdot 2 = 8$ négyzet. Áltört résznél az egész **kisebb** a rajznál; a 12 és a $12{,}5$ ezért nem lehet jó.`,
      questionTypeBadge: 'Az egész visszaépítése',
      figure: (
        <FractionBars
          labelWidth={62}
          rows={[{ parts: 10, filled: 10, label: 'a rész' }]}
          braces={[{ row: 0, from: 0, to: 10, text: { n: 5, d: 4 }, side: 'top' }]}
        />
      ),
    },
    {
      id: 'ert8-h-5',
      question: `Mennyi az alábbi emeletes tört értéke? (Hányszor van meg a $\\frac{2}{5}$ az 1-ben?)

$$
\\dfrac{1}{\\frac{2}{5}}
$$`,
      options: ['$\\frac{2}{5}$', '$\\frac{1}{10}$', '$2\\frac{1}{2}$', '$2\\frac{2}{5}$'],
      correctAnswer: 2,
      explanation: `$1 : \\frac{2}{5}$: az 1 egészben 5 ötöd van, ebben a 2 ötöd kétszer van meg teljesen (4 ötöd), és marad 1 ötöd, ami a 2 ötödnek a fele. Összesen $2\\frac{1}{2}$-szer. A $\\frac{1}{10}$ a $\\frac{1}{2} : 5$, vagyis a rossz fő törtvonal szerinti olvasat.`,
      questionTypeBadge: 'Emeletes tört',
      figure: (
        <FractionBars
          labelWidth={56}
          rows={[bar(5, 5, { label: '1' }), bar(5, 2, { label: { n: 2, d: 5 } })]}
          rowHeight={28}
        />
      ),
    },
    {
      id: 'ert8-h-6',
      question: `Melyik egész szám van a legközelebb a $-\\frac{17}{5}$-höz?`,
      options: ['$-4$', '$-3$', '3', '$-2$'],
      correctAnswer: 1,
      explanation: `$-\\frac{17}{5} = -3\\frac{2}{5}$: a $-3$-tól $\\frac{2}{5}$-dal, a $-4$-től $\\frac{3}{5}$-dal van, tehát a $-3$ van közelebb. A $-4$ akkor jön ki, ha azt hisszük, hogy a negatív vegyes szám „lefelé kerekedik”.`,
      questionTypeBadge: 'Negatív törtek helye',
    },
    {
      id: 'ert8-h-7',
      question: `Hány **egész** szám van a $-\\frac{11}{4}$ és a $\\frac{13}{3}$ között?`,
      options: ['6', '8', '9', '7'],
      correctAnswer: 3,
      explanation: `$-\\frac{11}{4} = -2\\frac{3}{4}$ és $\\frac{13}{3} = 4\\frac{1}{3}$. A köztük lévő egészek: $-2, -1, 0, 1, 2, 3, 4$, ez **7** darab. A 9 abból jön, ha a $-3$-at és az 5-öt is beszámoljuk (felfelé „kerekítve” a vegyes számokat).`,
      questionTypeBadge: 'Egészek két tört között',
    },
    {
      id: 'ert8-h-8',
      question: `Melyik egész $a$-ra igaz, hogy $-2\\frac{3}{5} = \\frac{a}{5}$?`,
      options: ['$-7$', '13', '$-11$', '$-13$'],
      correctAnswer: 3,
      explanation: `A negatív vegyes szám jelentése $-2\\frac{3}{5} = -\\left(2 + \\frac{3}{5}\\right) = -\\frac{2 \\cdot 5 + 3}{5} = -\\frac{13}{5}$, tehát $a = -13$. A $-7$ abból a hibából jön, hogy $-2 + \\frac{3}{5}$-nek olvassuk ($-\\frac{10}{5} + \\frac{3}{5}$), a 13-nál elveszett az előjel, a $-11$ a $-(2 \\cdot 3 + 5)$ hibás képlet.`,
      questionTypeBadge: 'Negatív vegyes szám',
    },
    {
      id: 'ert8-h-9',
      question: `Az $n$ pozitív egész szám. Hány $n$-re lesz a $\\frac{36}{n}$ egész szám, és ráadásul **nagyobb 3-nál**?`,
      options: ['5', '6', '7', '9'],
      correctAnswer: 1,
      explanation: `$n$ osztója a 36-nak: $1, 2, 3, 4, 6, 9, 12, 18, 36$. A tört nagyobb 3-nál, ha $n < 12$: $n = 1, 2, 3, 4, 6, 9$ (a tört értéke 36, 18, 12, 9, 6, 4), ez **6**. Az $n = 12$ nem jó, mert $\\frac{36}{12} = 3$, ez nem nagyobb 3-nál.`,
      questionTypeBadge: 'Mikor egész a tört?',
    },
    {
      id: 'ert8-h-10',
      question: `Egy számegyenesen a 0 és a $\\frac{3}{5}$ helye 6 cm-re van egymástól. Milyen messze van a 0-tól a **2** helye?`,
      options: ['20 cm', '12 cm', '10 cm', '30 cm'],
      correctAnswer: 0,
      explanation: `3 ötöd 6 cm, tehát 1 ötöd 2 cm, az egység (5 ötöd) 10 cm, a 2 pedig $2 \\cdot 10 = 20$ cm-re van a 0-tól. A 10 cm csak az 1 helye, a 12 cm a 6 cm kétszerese; a 30 cm abból jön, ha a 6 cm-t egy ötödnek vesszük (akkor az egység lenne 30 cm).`,
      questionTypeBadge: 'Az egység visszaépítése',
    },
  ],
  cheatSheets: [
    {
      title: 'A tört jelentése',
      items: [
        'a/b: az egészet b egyenlő részre osztjuk, és a részt vesszük (nevező = részek fajtája, számláló = darabszám).',
        'A törtvonal osztásjel: a/b = a : b (3 pizza 4 gyerek között: 3/4 pizza fejenként).',
        'A tört arány is: 14 lány és 21 fiú → a lányok száma a fiúkénak 14/21 része (a fiúk száma a nevező).',
        'A nevező soha nem lehet 0 (nincs olyan x, amelyre 0 · x = 5). A számláló lehet 0: 0/7 = 0.',
        'Emeletes tört: a fő (hosszabb) törtvonal az osztás: (2/3)/4 = 2/3 : 4.',
      ],
    },
    {
      title: 'Áltört és vegyes szám',
      items: [
        'Áltört → vegyes szám: maradékos osztás. 29/6: 29 : 6 = 4, maradék 5 → 4 5/6.',
        'Vegyes szám → áltört: egész · nevező + számláló. 3 4/7 = (3 · 7 + 4)/7 = 25/7.',
        'A vegyes számban összeadás rejlik: 2 3/4 = 2 + 3/4, nem 2 · 3/4.',
        'Az egész számok is törtek: 6 = 6/1 = 18/3 = 36/6.',
      ],
    },
    {
      title: 'Számegyenes',
      items: [
        'Az egységet nevezőnyi egyenlő közre osztjuk, és számlálónyit lépünk a 0-tól.',
        'Leolvasásnál a közöket számold, ne a vonalakat!',
        'Negatív tört: a pozitív tükörképe a 0-ra. −1 1/2 = −(1 + 1/2), a −2 és a −1 között félúton.',
        'Törtek két szám között: írd fel a határokat is ugyanazzal a nevezővel (pl. 1 = 6/6, 2 = 12/6), és számold a köztes számlálókat.',
      ],
    },
    {
      title: 'Egész-e? Hol az egész?',
      items: [
        'Az a/b egész, ha a osztható b-vel: 24/n egész ⇔ n osztója a 24-nek.',
        'A részből az egész: ha a rajz az egész a/b része, oszd a egyenlő részre (ez 1/b), és rakj össze b ilyet.',
        'Áltört rész (pl. 5/4) esetén az egész kisebb a rajznál.',
      ],
    },
  ],
};
