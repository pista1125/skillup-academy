import type { PracticeQuizSet } from '../../../../types';
import { FractionPies } from '../../figures';
import { CompareBars } from '../figures';

/**
 * 2.3 Törtek összehasonlítása és sorba rendezése – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Egyenlő nevezőjű és egyenlő számlálójú törtek, egységtörtek sorrendje, félhez és egészhez viszonyítás képpel és szövegesen.
 */
export const osszehasonlitasQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz4-e-1',
      question: `Melyik tört a **nagyobb**: $\\frac{3}{7}$ vagy $\\frac{5}{7}$?`,
      options: ['$\\frac{5}{7}$', '$\\frac{3}{7}$', 'Egyenlők', 'Nem lehet eldönteni'],
      correctAnswer: 0,
      explanation: `Egyenlő nevező esetén a nagyobb számlálójú tört a nagyobb: 5 heted több, mint 3 heted ($\\frac{5}{7} > \\frac{3}{7}$).`,
      questionTypeBadge: 'Egyenlő nevező',
      figure: (
        <CompareBars
          rows={[
            { parts: 7, filled: 3, label: { n: 3, d: 7 } },
            { parts: 7, filled: 5, label: { n: 5, d: 7 }, altColor: true },
          ]}
        />
      ),
    },
    {
      id: 'osz4-e-2',
      question: `Ugyanakkora pizzából melyik szelet a **nagyobb**: $\\frac{1}{4}$ vagy $\\frac{1}{6}$?`,
      options: ['$\\frac{1}{6}$', '$\\frac{1}{4}$', 'Egyformák', 'Nem lehet eldönteni'],
      correctAnswer: 1,
      explanation: `4 részre vágva nagyobbak a szeletek, mint 6 részre vágva: egyenlő számlálónál a **kisebb nevező** adja a nagyobb törtet ($\\frac{1}{4} > \\frac{1}{6}$).`,
      questionTypeBadge: 'Egységtörtek',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 4, filled: 1, label: { n: 1, d: 4 } },
            { parts: 6, filled: 1, label: { n: 1, d: 6 } },
          ]}
        />
      ),
    },
    {
      id: 'osz4-e-3',
      question: `Melyik tört a **legkisebb** az alábbiak közül?`,
      options: ['$\\frac{7}{9}$', '$\\frac{5}{9}$', '$\\frac{2}{9}$', '$\\frac{8}{9}$'],
      correctAnswer: 2,
      explanation: `Mindegyik nevezője 9, ezért a legkisebb számlálójú tört a legkisebb: $\\frac{2}{9}$.`,
      questionTypeBadge: 'Egyenlő nevező',
    },
    {
      id: 'osz4-e-4',
      question: `Melyik egységtört a **legnagyobb**?`,
      options: ['$\\frac{1}{10}$', '$\\frac{1}{8}$', '$\\frac{1}{5}$', '$\\frac{1}{3}$'],
      correctAnswer: 3,
      explanation: `Minél kevesebb egyenlő részre osztjuk az egészet, annál nagyobb egy rész: a $\\frac{1}{3}$ a legnagyobb.`,
      questionTypeBadge: 'Egységtörtek',
    },
    {
      id: 'osz4-e-5',
      question: `Melyik tört **nagyobb a félnél** ($\\frac{1}{2}$)?`,
      options: ['$\\frac{5}{8}$', '$\\frac{3}{8}$', '$\\frac{2}{6}$', '$\\frac{1}{4}$'],
      correctAnswer: 0,
      explanation: `8-nak a fele 4, az 5 pedig nagyobb 4-nél, tehát $\\frac{5}{8} > \\frac{1}{2}$. A többi mind kisebb a félnél.`,
      questionTypeBadge: 'Viszonyítás félhez',
      figure: (
        <CompareBars
          rows={[
            { parts: 8, filled: 5, label: { n: 5, d: 8 } },
            { parts: 8, filled: 3, label: { n: 3, d: 8 }, altColor: true },
          ]}
          guideAt={0.5}
          guideLabel="1/2"
        />
      ),
    },
    {
      id: 'osz4-e-6',
      question: `Melyik jel hiányzik: $\\frac{6}{10} \\;\\square\\; \\frac{4}{10}$?`,
      options: ['$<$', '$>$', '$=$', '$+$'],
      correctAnswer: 1,
      explanation: `Egyenlő nevezők esetén $6 > 4$, tehát $\\frac{6}{10} > \\frac{4}{10}$.`,
      questionTypeBadge: 'Egyenlő nevező',
    },
    {
      id: 'osz4-e-7',
      question: `Melyik tört **kisebb** 1 egésznél?`,
      options: ['$\\frac{5}{5}$', '$\\frac{8}{8}$', '$\\frac{7}{8}$', '$\\frac{4}{4}$'],
      correctAnswer: 2,
      explanation: `Az $\\frac{5}{5}$, $\\frac{8}{8}$ és $\\frac{4}{4}$ mind pontosan 1 egész. A $\\frac{7}{8}$-ból még $\\frac{1}{8}$ hiányzik az egészhez.`,
      questionTypeBadge: 'Viszonyítás egészhez',
    },
    {
      id: 'osz4-e-8',
      question: `Melyik tört **egyenlő** a féllel ($\\frac{1}{2}$)?`,
      options: ['$\\frac{2}{6}$', '$\\frac{3}{8}$', '$\\frac{4}{6}$', '$\\frac{5}{10}$'],
      correctAnswer: 3,
      explanation: `10-nek a fele 5, tehát $\\frac{5}{10} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Viszonyítás félhez',
    },
    {
      id: 'osz4-e-9',
      question: `Melyik a **kisebb** szelet: $\\frac{1}{5}$ vagy $\\frac{1}{9}$?`,
      options: ['$\\frac{1}{9}$', '$\\frac{1}{5}$', 'Egyformák', 'A 9 nagyobb, így 1/9 nagyobb'],
      correctAnswer: 0,
      explanation: `9 egyforma szeletre vágva apróbb darabokat kapunk, mint 5 szeletre vágva: $\\frac{1}{9} < \\frac{1}{5}$.`,
      questionTypeBadge: 'Egységtörtek',
    },
    {
      id: 'osz4-e-10',
      question: `Az ábrán melyik szalag színes része **hosszabb**?`,
      options: ['A felső ($\\frac{2}{5}$)', 'Az alsó ($\\frac{2}{3}$)', 'Egyforma hosszúak', 'Nem látszik'],
      correctAnswer: 1,
      explanation: `Mindkét szalagon 2 rész színes, de a harmadok nagyobbak az ötödöknél: $\\frac{2}{3} > \\frac{2}{5}$.`,
      questionTypeBadge: 'Egyenlő számláló',
      figure: (
        <CompareBars
          rows={[
            { parts: 5, filled: 2, label: { n: 2, d: 5 } },
            { parts: 3, filled: 2, label: { n: 2, d: 3 }, altColor: true },
          ]}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'osz4-m-1',
      question: `Melyik sorrend helyes a **legkisebbtől a legnagyobbig** (növekvő)?`,
      options: [
        '$\\frac{1}{3} < \\frac{1}{4} < \\frac{1}{6}$',
        '$\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{3}$',
        '$\\frac{1}{4} < \\frac{1}{6} < \\frac{1}{3}$',
        '$\\frac{1}{6} < \\frac{1}{3} < \\frac{1}{4}$',
      ],
      correctAnswer: 1,
      explanation: `Egységtörteknél a legnagyobb nevezőjű a legkisebb: $\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{3}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz4-m-2',
      question: `Melyik tört a **nagyobb**: $\\frac{3}{5}$ vagy $\\frac{3}{8}$?`,
      options: ['$\\frac{3}{5}$', '$\\frac{3}{8}$', 'Egyenlők', 'Nem hasonlítható össze'],
      correctAnswer: 0,
      explanation: `Egyenlő számláló esetén a kisebb nevezőjű tört a nagyobb, mert az ötöd nagyobb a nyolcadnál: $\\frac{3}{5} > \\frac{3}{8}$.`,
      questionTypeBadge: 'Egyenlő számláló',
      figure: (
        <CompareBars
          rows={[
            { parts: 5, filled: 3, label: { n: 3, d: 5 } },
            { parts: 8, filled: 3, label: { n: 3, d: 8 }, altColor: true },
          ]}
        />
      ),
    },
    {
      id: 'osz4-m-3',
      question: `Melyik tört **kisebb** a félnél ($\\frac{1}{2}$)?`,
      options: ['$\\frac{4}{6}$', '$\\frac{5}{8}$', '$\\frac{2}{5}$', '$\\frac{6}{10}$'],
      correctAnswer: 2,
      explanation: `5-nek a fele 2 és fél, a 2 pedig kisebb ennél, tehát $\\frac{2}{5} < \\frac{1}{2}$. A többi mind nagyobb a félnél.`,
      questionTypeBadge: 'Viszonyítás félhez',
    },
    {
      id: 'osz4-m-4',
      question: `Tedd ki a jelet: $\\frac{2}{4} \\;\\square\\; \\frac{3}{6}$`,
      options: ['$>$', '$<$', 'Nem eldönthető', '$=$'],
      correctAnswer: 3,
      explanation: `Mindkét tört pontosan a fele az egésznek: $\\frac{2}{4} = \\frac{1}{2}$ és $\\frac{3}{6} = \\frac{1}{2}$, tehát egyenlők!`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 4, filled: 2, label: { n: 2, d: 4 } },
            { parts: 6, filled: 3, label: { n: 3, d: 6 } },
          ]}
        />
      ),
    },
    {
      id: 'osz4-m-5',
      question: `Peti a csoki $\\frac{3}{8}$-át, Kata a $\\frac{1}{2}$-ét ette meg. Ki evett **többet**?`,
      options: ['Kata', 'Peti', 'Ugyanannyit', 'Nem lehet tudni'],
      correctAnswer: 0,
      explanation: `Egy fél csoki $\\frac{4}{8}$, ami több, mint a $\\frac{3}{8}$, tehát Kata evett többet.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'osz4-m-6',
      question: `Melyik tört van a **legközelebb** 1 egészhez?`,
      options: ['$\\frac{3}{4}$', '$\\frac{7}{8}$', '$\\frac{2}{3}$', '$\\frac{4}{6}$'],
      correctAnswer: 1,
      explanation: `A $\\frac{7}{8}$-ból csak $\\frac{1}{8}$ hiányzik az egészhez, míg a többiből $\\frac{1}{4}$ vagy $\\frac{1}{3}$ hiányzik.`,
      questionTypeBadge: 'Viszonyítás egészhez',
      figure: (
        <CompareBars
          rows={[
            { parts: 4, filled: 3, label: { n: 3, d: 4 }, highlightRest: true },
            { parts: 8, filled: 7, label: { n: 7, d: 8 }, highlightRest: true, altColor: true },
          ]}
        />
      ),
    },
    {
      id: 'osz4-m-7',
      question: `Melyik reláció **igaz**?`,
      options: ['$\\frac{4}{7} < \\frac{4}{9}$', '$\\frac{3}{8} > \\frac{5}{8}$', '$\\frac{3}{5} > \\frac{2}{5}$', '$\\frac{1}{6} > \\frac{1}{3}$'],
      correctAnswer: 2,
      explanation: `Egyenlő nevező esetén $\\frac{3}{5} > \\frac{2}{5}$. A többi mind fordított, hibás reláció.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'osz4-m-8',
      question: `Melyik tört a **legnagyobb** az alábbiak közül: $\\frac{3}{10}$, $\\frac{1}{2}$, $\\frac{7}{10}$, $\\frac{4}{10}$?`,
      options: ['$\\frac{1}{2}$', '$\\frac{4}{10}$', '$\\frac{3}{10}$', '$\\frac{7}{10}$'],
      correctAnswer: 3,
      explanation: `Tizedekben: $\\frac{1}{2} = \\frac{5}{10}$, így a legnagyobb a $\\frac{7}{10}$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz4-m-9',
      question: `Melyik szám kerülhet a kérdőjel helyére, hogy $\\frac{?}{6} > \\frac{1}{2}$ igaz legyen?`,
      options: ['4', '1', '2', '3'],
      correctAnswer: 0,
      explanation: `$\\frac{1}{2} = \\frac{3}{6}$, tehát 3-nál nagyobb számláló kell: a 4 jó ($\\frac{4}{6} > \\frac{3}{6}$).`,
      questionTypeBadge: 'Hiányzó számláló',
    },
    {
      id: 'osz4-m-10',
      question: `Két egyforma kancsó közül az első $\\frac{2}{3}$-áig, a második $\\frac{5}{6}$-áig van tele. Melyikben van **több** víz?`,
      options: ['Az elsőben', 'A másodikban', 'Egyforma', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `$\\frac{2}{3} = \\frac{4}{6}$, és $\\frac{5}{6} > \\frac{4}{6}$, tehát a második kancsóban van több víz.`,
      questionTypeBadge: 'Szöveges feladat',
      figure: (
        <CompareBars
          rows={[
            { parts: 3, filled: 2, label: { n: 2, d: 3 } },
            { parts: 6, filled: 5, label: { n: 5, d: 6 }, altColor: true },
          ]}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'osz4-h-1',
      question: `Melyik tört **nagyobb**: $\\frac{3}{7}$ vagy $\\frac{5}{9}$?`,
      options: ['$\\frac{3}{7}$', 'Egyenlők', '$\\frac{5}{9}$', 'Nem lehet tudni'],
      correctAnswer: 2,
      explanation: `Hasonlítsuk mindkettőt a félhez! $\\frac{3}{7} < \\frac{1}{2}$ (7 fele 3 és fél), míg $\\frac{5}{9} > \\frac{1}{2}$ (9 fele 4 és fél). Tehát $\\frac{5}{9} > \\frac{3}{7}$.`,
      questionTypeBadge: 'Viszonyítás félhez',
      figure: (
        <CompareBars
          rows={[
            { parts: 7, filled: 3, label: { n: 3, d: 7 } },
            { parts: 9, filled: 5, label: { n: 5, d: 9 }, altColor: true },
          ]}
          guideAt={0.5}
          guideLabel="1/2"
        />
      ),
    },
    {
      id: 'osz4-h-2',
      question: `Rendezd **csökkenő** (legnagyobbtól a legkisebbig) sorrendbe: $\\frac{1}{2}$, $\\frac{3}{4}$, $\\frac{1}{4}$, $\\frac{5}{8}$!`,
      options: [
        '$\\frac{1}{4} > \\frac{1}{2} > \\frac{5}{8} > \\frac{3}{4}$',
        '$\\frac{5}{8} > \\frac{3}{4} > \\frac{1}{2} > \\frac{1}{4}$',
        '$\\frac{3}{4} > \\frac{1}{2} > \\frac{5}{8} > \\frac{1}{4}$',
        '$\\frac{3}{4} > \\frac{5}{8} > \\frac{1}{2} > \\frac{1}{4}$',
      ],
      correctAnswer: 3,
      explanation: `Nyolcadokban: $\\frac{3}{4} = \\frac{6}{8} > \\frac{5}{8} > \\frac{4}{8} (= \\frac{1}{2}) > \\frac{2}{8} (= \\frac{1}{4})$.`,
      questionTypeBadge: 'Sorba rendezés',
    },
    {
      id: 'osz4-h-3',
      question: `Hány olyan $\\frac{?}{8}$ tört van, amely nagyobb $\\frac{1}{4}$-nél és kisebb $\\frac{3}{4}$-nél?`,
      options: ['3', '2', '4', '5'],
      correctAnswer: 0,
      explanation: `$\\frac{1}{4} = \\frac{2}{8}$ és $\\frac{3}{4} = \\frac{6}{8}$. A köztük lévő számlálók: $3, 4, 5$ ($\\frac{3}{8}, \\frac{4}{8}, \\frac{5}{8}$). Ez **3** darab tört.`,
      questionTypeBadge: 'Köztes törtek',
      figure: (
        <CompareBars
          rows={[
            { parts: 4, filled: 1, label: { n: 1, d: 4 } },
            { parts: 4, filled: 3, label: { n: 3, d: 4 }, altColor: true },
          ]}
        />
      ),
    },
    {
      id: 'osz4-h-4',
      question: `Melyik a **legnagyobb** az alábbiak közül: $\\frac{5}{6}$, $\\frac{3}{4}$, $\\frac{1}{2}$, $\\frac{2}{3}$?`,
      options: ['$\\frac{3}{4}$', '$\\frac{5}{6}$', '$\\frac{2}{3}$', '$\\frac{1}{2}$'],
      correctAnswer: 1,
      explanation: `A $\\frac{5}{6}$-ból csak $\\frac{1}{6}$ hiányzik az egészhez, míg a $\\frac{3}{4}$-ből $\\frac{1}{4}$, a $\\frac{2}{3}$-ból $\\frac{1}{3}$ hiányzik. A legkevesebb a $\\frac{5}{6}$-ból hiányzik.`,
      questionTypeBadge: 'Viszonyítás egészhez',
    },
    {
      id: 'osz4-h-5',
      question: `Az alábbi négy törtből három egyenlő, egy pedig **nagyobb** a többinél. Melyik a nagyobb: $\\frac{1}{2}$, $\\frac{2}{4}$, $\\frac{4}{6}$, $\\frac{3}{6}$?`,
      options: ['$\\frac{2}{4}$', '$\\frac{3}{6}$', '$\\frac{4}{6}$', '$\\frac{1}{2}$'],
      correctAnswer: 2,
      explanation: `$\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$, a $\\frac{4}{6}$ viszont nagyobb $\\frac{3}{6}$-nál.`,
      questionTypeBadge: 'Kakukktojás',
    },
    {
      id: 'osz4-h-6',
      question: `Három futó 10 perc alatt a pálya $\\frac{3}{5}$, $\\frac{3}{4}$ és $\\frac{3}{6}$ részét tette meg. Ki jutott a **legmesszebbre**?`,
      options: [
        'Aki a $\\frac{3}{6}$-át tette meg',
        'Aki a $\\frac{3}{5}$-ét tette meg',
        'Egyformán messzire jutottak',
        'Aki a $\\frac{3}{4}$-ét tette meg',
      ],
      correctAnswer: 3,
      explanation: `Egyenlő számlálónál (3) a legkisebb nevezőjű tört a legnagyobb: $\\frac{3}{4} > \\frac{3}{5} > \\frac{3}{6}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'osz4-h-7',
      question: `Melyik tört esik a $\\frac{1}{2}$ és az $1$ közé?`,
      options: ['$\\frac{5}{6}$', '$\\frac{3}{8}$', '$\\frac{4}{8}$', '$\\frac{6}{6}$'],
      correctAnswer: 0,
      explanation: `$\\frac{5}{6}$ nagyobb a félnél ($\\frac{3}{6}$) és kisebb az egésznél ($\\frac{6}{6}$). A $\\frac{4}{8}$ pontosan fél, a $\\frac{6}{6}$ pontosan 1 egész.`,
      questionTypeBadge: 'Köztes törtek',
    },
    {
      id: 'osz4-h-8',
      question: `Az első pizza $\\frac{5}{8}$-a, a második pizza $\\frac{3}{4}$-e színes. Melyik pizza színes része a **nagyobb**?`,
      options: ['Az első ($\\frac{5}{8}$)', 'A második ($\\frac{3}{4}$)', 'Egyformák', 'Nem eldönthető'],
      correctAnswer: 1,
      explanation: `$\\frac{3}{4} = \\frac{6}{8}$, ami nagyobb, mint $\\frac{5}{8}$.`,
      questionTypeBadge: 'Ábra és összehasonlítás',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 8, filled: 5, label: { n: 5, d: 8 } },
            { parts: 4, filled: 3, label: { n: 3, d: 4 } },
          ]}
        />
      ),
    },
    {
      id: 'osz4-h-9',
      question: `Melyik a legnagyobb egész szám a kérdőjel helyén, ha $\\frac{?}{10} < \\frac{1}{2}$?`,
      options: ['5', '6', '4', '3'],
      correctAnswer: 2,
      explanation: `$\\frac{1}{2} = \\frac{5}{10}$, tehát a számlálónak 5-nél kisebbnek kell lennie. A legnagyobb ilyen egész szám a **4** ($\\frac{4}{10} < \\frac{5}{10}$).`,
      questionTypeBadge: 'Hiányzó számláló',
    },
    {
      id: 'osz4-h-10',
      question: `A három szalag közül melyiknek a **fehér** része a legnagyobb: $\\frac{3}{4}$ színes, $\\frac{2}{3}$ színes vagy $\\frac{5}{6}$ színes?`,
      options: [
        'A $\\frac{5}{6}$ színes szalagé',
        'A $\\frac{3}{4}$ színes szalagé',
        'Mindháromé egyforma',
        'A $\\frac{2}{3}$ színes szalagé',
      ],
      correctAnswer: 3,
      explanation: `A fehér részek: $\\frac{1}{4}$, $\\frac{1}{3}$ és $\\frac{1}{6}$. Ezek közül az $\\frac{1}{3}$ a legnagyobb, tehát a $\\frac{2}{3}$ színes szalag fehér része a legnagyobb.`,
      questionTypeBadge: 'Kiegészítés egészre',
      figure: (
        <CompareBars
          rows={[
            { parts: 4, filled: 3, label: { n: 3, d: 4 }, highlightRest: true },
            { parts: 3, filled: 2, label: { n: 2, d: 3 }, highlightRest: true, altColor: true },
            { parts: 6, filled: 5, label: { n: 5, d: 6 }, highlightRest: true },
          ]}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenlő nevező',
      items: [
        'Ha a nevezők egyenlők, a NAGYOBB számlálójú tört a nagyobb.',
        'Példa: 5/8 > 3/8 (5 nyolcad több, mint 3 nyolcad).',
      ],
    },
    {
      title: 'Egyenlő számláló',
      items: [
        'Ha a számlálók egyenlők, a KISEBB nevezőjű tört a nagyobb!',
        'Minél kevesebb részre vágjuk a pizzát, annál nagyobb egy szelet.',
        'Egységtörtek: 1/2 > 1/3 > 1/4 > 1/5 > 1/6 > 1/8 > 1/10.',
      ],
    },
    {
      title: 'Segítség a féllel (1/2)',
      items: [
        'Nézd meg a nevező felét! Pl. 8 fele 4 → 3/8 < 1/2, de 5/8 > 1/2.',
        'Ha az egyik tört kisebb a félnél, a másik nagyobb, rögtön megvan a győztes!',
      ],
    },
    {
      title: 'Közel az egészhez',
      items: [
        'Amelyik törtből kevesebb hiányzik 1 egészhez, az a nagyobb.',
        'Példa: 7/8 > 3/4, mert 1/8 < 1/4.',
      ],
    },
  ],
};
