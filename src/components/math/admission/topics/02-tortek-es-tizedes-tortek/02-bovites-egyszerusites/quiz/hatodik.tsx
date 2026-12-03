import type { PracticeQuizSet } from '../../../../types';
import { FractionBars, bar } from '../../figures';
import { DualFractionLine, FractionTransform, GroupedGrid } from '../figures';

/**
 * 2.2 Törtek bővítése és egyszerűsítése – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Bővítés, egyszerűsítés, legegyszerűbb alak, kétlépéses hiányzó tag, vegyes számok, 100-as nevező, szorzatalak.
 */
export const bovitesQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'bov6-e-1',
      question: `Bővítsd a $\\frac{3}{8}$ törtet 5-tel!`,
      options: ['$\\frac{15}{40}$', '$\\frac{8}{13}$', '$\\frac{15}{8}$', '$\\frac{3}{40}$'],
      correctAnswer: 0,
      explanation: `5-tel bővítve mindkét tagot 5-tel szorozzuk: $\\frac{3 \\cdot 5}{8 \\cdot 5} = \\frac{15}{40}$. A $\\frac{8}{13}$ hibás: hozzáadással ($+5$) nem bővítünk.`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionTransform
          steps={[
            { n: 3, d: 8 },
            { n: '?', d: '?' },
          ]}
          arrows={[{ op: '· 5' }]}
        />
      ),
    },
    {
      id: 'bov6-e-2',
      question: `Írd fel legegyszerűbb alakban: $\\frac{18}{27}$`,
      options: ['$\\frac{6}{9}$', '$\\frac{2}{3}$', '$\\frac{3}{2}$', '$\\frac{9}{18}$'],
      correctAnswer: 1,
      explanation: `Mindkét szám osztható 9-cel: $\\frac{18 : 9}{27 : 9} = \\frac{2}{3}$. A $\\frac{6}{9}$ is egyenlő vele, de még tovább egyszerűsíthető 3-mal.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov6-e-3',
      question: `Pótold a hiányzó számlálót: $\\frac{4}{9} = \\frac{?}{36}$`,
      options: ['4', '31', '16', '9'],
      correctAnswer: 2,
      explanation: `$36 : 9 = 4$, tehát 4-gyel bővítettünk: $4 \\cdot 4 = 16$. A 31 hibás: $4 + 27$ hozzáadással jött ki.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'bov6-e-4',
      question: `Melyik tört **nem** egyszerűsíthető tovább?`,
      options: ['$\\frac{14}{21}$', '$\\frac{15}{25}$', '$\\frac{12}{15}$', '$\\frac{9}{16}$'],
      correctAnswer: 3,
      explanation: `A 9 osztói $1, 3, 9$, a 16 osztói $1, 2, 4, 8, 16$: nincs 1-nél nagyobb közös osztójuk. A többi egyszerűsíthető ($:7$, $:5$, $:3$).`,
      questionTypeBadge: 'Legegyszerűbb alak',
    },
    {
      id: 'bov6-e-5',
      question: `Melyik tört egyenlő a $\\frac{3}{4}$-del?`,
      options: ['$\\frac{9}{12}$', '$\\frac{6}{12}$', '$\\frac{11}{12}$', '$\\frac{9}{16}$'],
      correctAnswer: 0,
      explanation: `3-mal bővítve: $\\frac{3 \\cdot 3}{4 \\cdot 3} = \\frac{9}{12}$. A $\\frac{11}{12}$ hibás ($+8$), a $\\frac{9}{16}$-nál pedig a számlálót 3-mal, a nevezőt 4-gyel szorozták.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionBars
          rows={[
            bar(4, 3, { label: { n: 3, d: 4 }, sub: 3 }),
            bar(12, 0, { label: { n: '?', d: 12 } }),
          ]}
        />
      ),
    },
    {
      id: 'bov6-e-6',
      question: `Egyszerűsítsd 7-tel a $\\frac{28}{35}$ törtet!`,
      options: ['$\\frac{21}{28}$', '$\\frac{4}{5}$', '$\\frac{4}{35}$', '$\\frac{5}{4}$'],
      correctAnswer: 1,
      explanation: `$28 : 7 = 4$ és $35 : 7 = 5$, tehát $\\frac{4}{5}$. A $\\frac{21}{28}$ kivonással ($-7$) hibás.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov6-e-7',
      question: `Milyen számmal bővítettük a $\\frac{5}{6}$ törtet, ha $\\frac{35}{42}$-t kaptunk?`,
      options: ['6', '30', '7', '36'],
      correctAnswer: 2,
      explanation: `$35 : 5 = 7$ és $42 : 6 = 7$, tehát 7-tel bővítettünk. A 30 és a 36 a különbségek, nem a bővítőszám.`,
      questionTypeBadge: 'Bővítés',
    },
    {
      id: 'bov6-e-8',
      question: `Írd fel legegyszerűbb alakú vegyes számként: $4\\frac{6}{10}$`,
      options: ['$2\\frac{3}{5}$', '$4\\frac{3}{10}$', '$4\\frac{2}{5}$', '$4\\frac{3}{5}$'],
      correctAnswer: 3,
      explanation: `Vegyes számnál az egész rész (4) változatlan marad, csak a $\\frac{6}{10}$-et egyszerűsítjük 2-vel: $4\\frac{3}{5}$. A $2\\frac{3}{5}$ hibásan az egészrészt is felezte!`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'bov6-e-9',
      question: `Bővítsd a $\\frac{7}{20}$ törtet 100-as nevezőre!`,
      options: ['$\\frac{35}{100}$', '$\\frac{87}{100}$', '$\\frac{14}{100}$', '$\\frac{7}{100}$'],
      correctAnswer: 0,
      explanation: `$100 : 20 = 5$, ezért 5-tel bővítünk: $\\frac{7 \\cdot 5}{20 \\cdot 5} = \\frac{35}{100}$. A $\\frac{87}{100}$ hibás ($+80$).`,
      questionTypeBadge: 'Bővítés 100-ra',
    },
    {
      id: 'bov6-e-10',
      question: `A felső skálán $\\frac{3}{5}$ van jelölve. Melyik tized-nevezőjű tört esik pontosan alá?`,
      options: ['$\\frac{3}{10}$', '$\\frac{6}{10}$', '$\\frac{8}{10}$', '$\\frac{5}{10}$'],
      correctAnswer: 1,
      explanation: `2-vel bővítve $\\frac{3 \\cdot 2}{5 \\cdot 2} = \\frac{6}{10}$. A $\\frac{8}{10}$ hozzáadással ($+5$) jött ki.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <DualFractionLine
          topTicks={5}
          bottomTicks={10}
          topMarks={[{ value: 3 / 5, label: { n: 3, d: 5 } }]}
          bottomMarks={[{ value: 6 / 10, label: { n: '?', d: 10 }, highlight: true }]}
          guides={[3 / 5]}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'bov6-m-1',
      question: `Pótold a hiányzó számlálót: $\\frac{18}{24} = \\frac{?}{20}$`,
      options: ['14', '15', '12', '16'],
      correctAnswer: 1,
      explanation: `Előbb egyszerűsítsük a $\\frac{18}{24}$-et 6-tal: $\\frac{3}{4}$. Ezután 5-tel bővítve ($20 : 4 = 5$): $\\frac{3 \\cdot 5}{4 \\cdot 5} = \\frac{15}{20}$. A 14 hibás ($18 - 4$).`,
      questionTypeBadge: 'Kétlépéses feladat',
      figure: (
        <FractionTransform
          steps={[
            { n: 18, d: 24 },
            { n: '?', d: 20 },
          ]}
        />
      ),
    },
    {
      id: 'bov6-m-2',
      question: `Írd fel legegyszerűbb alakban: $\\frac{54}{72}$`,
      options: ['$\\frac{3}{4}$', '$\\frac{6}{8}$', '$\\frac{9}{12}$', '$\\frac{2}{3}$'],
      correctAnswer: 0,
      explanation: `Mindkettő osztható 18-cal (vagy $:9 \\to \\frac{6}{8}$, majd $:2 \\to \\frac{3}{4}$). A $\\frac{6}{8}$ és a $\\frac{9}{12}$ még nem a legegyszerűbb alak.`,
      questionTypeBadge: 'Legegyszerűbb alak',
    },
    {
      id: 'bov6-m-3',
      question: `Pótold a hiányzó nevezőt: $\\frac{24}{42} = \\frac{20}{?}$`,
      options: ['38', '28', '35', '40'],
      correctAnswer: 2,
      explanation: `Előbb egyszerűsítjük a $\\frac{24}{42}$-t 6-tal: $\\frac{4}{7}$. Ezután 5-tel bővítünk ($20 : 4 = 5$): $\\frac{4 \\cdot 5}{7 \\cdot 5} = \\frac{20}{35}$. A 38 kivonással ($42 - 4$) hibás.`,
      questionTypeBadge: 'Hiányzó nevező',
    },
    {
      id: 'bov6-m-4',
      question: `Egy 45 fős táborban 27-en tudnak úszni. A táborozók hányad része tud úszni (legegyszerűbb alakban)?`,
      options: ['$\\frac{9}{15}$', '$\\frac{2}{5}$', '$\\frac{3}{4}$', '$\\frac{3}{5}$'],
      correctAnswer: 3,
      explanation: `$\\frac{27}{45}$-öt 9-cel egyszerűsítve $\\frac{3}{5}$. A $\\frac{9}{15}$ még osztható 3-mal, a $\\frac{2}{5}$ pedig a nem úszók aránya.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'bov6-m-5',
      question: `Írd fel legegyszerűbb alakú vegyes számként: $\\frac{50}{12}$`,
      options: ['$4\\frac{1}{6}$', '$4\\frac{2}{12}$', '$2\\frac{1}{6}$', '$4\\frac{1}{3}$'],
      correctAnswer: 0,
      explanation: `Előbb egyszerűsítve 2-vel: $\\frac{25}{6}$. Maradékos osztással $25 : 6 = 4$, maradék 1, tehát $4\\frac{1}{6}$. A $2\\frac{1}{6}$ hibásan az egészrészt is felezte.`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'bov6-m-6',
      question: `A felső hatodos skálán a $\\frac{4}{6}$ van jelölve. Melyik kilencedes tört esik ugyanoda?`,
      options: ['$\\frac{7}{9}$', '$\\frac{6}{9}$', '$\\frac{4}{9}$', '$\\frac{5}{9}$'],
      correctAnswer: 1,
      explanation: `Előbb egyszerűsítünk 2-vel: $\\frac{4}{6} = \\frac{2}{3}$. Majd 3-mal bővítünk: $\\frac{2 \\cdot 3}{3 \\cdot 3} = \\frac{6}{9}$. A $\\frac{7}{9}$ hibás ($+3$).`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <DualFractionLine
          topTicks={6}
          bottomTicks={9}
          topMarks={[{ value: 4 / 6, label: { n: 4, d: 6 } }]}
          bottomMarks={[{ value: 6 / 9, label: { n: '?', d: 9 }, highlight: true }]}
          guides={[4 / 6]}
        />
      ),
    },
    {
      id: 'bov6-m-7',
      question: `Hány kilenced egyenlő **5** egésszel?`,
      options: ['14', '5', '45', '9'],
      correctAnswer: 2,
      explanation: `$5 = \\frac{5}{1} = \\frac{5 \\cdot 9}{1 \\cdot 9} = \\frac{45}{9}$, tehát 45 kilenced. A 14 összeadással ($5 + 9$) hibás.`,
      questionTypeBadge: 'Egész szám bővítése',
    },
    {
      id: 'bov6-m-8',
      question: `Hány tört egyenlő a $\\frac{3}{4}$-del az alábbiak közül: $\\frac{12}{16}$, $\\frac{15}{20}$, $\\frac{18}{25}$, $\\frac{27}{36}$, $\\frac{9}{10}$?`,
      options: ['2', '4', '1', '3'],
      correctAnswer: 3,
      explanation: `A $\\frac{12}{16}$ (·4), a $\\frac{15}{20}$ (·5) és a $\\frac{27}{36}$ (·9) egyenlő a $\\frac{3}{4}$-del. A $\\frac{18}{25}$ és a $\\frac{9}{10}$ nem. Összesen **3** tört.`,
      questionTypeBadge: 'Megszámlálás',
    },
    {
      id: 'bov6-m-9',
      question: `100 g lisztből 65 g fehér, a többi teljes kiőrlésű. A teljes kiőrlésű az összes liszt hányad része (legegyszerűbb alakban)?`,
      options: ['$\\frac{7}{20}$', '$\\frac{13}{20}$', '$\\frac{35}{100}$', '$\\frac{7}{13}$'],
      correctAnswer: 0,
      explanation: `$100 - 65 = 35\\text{ g}$ teljes kiőrlésű, az összeshez viszonyítva $\\frac{35}{100}$. 5-tel egyszerűsítve $\\frac{7}{20}$. A $\\frac{13}{20}$ a fehér liszt aránya.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'bov6-m-10',
      question: `A 24 négyzetből 16 színes. Melyik a színes rész **legegyszerűbb alakja**?`,
      options: ['$\\frac{4}{6}$', '$\\frac{2}{3}$', '$\\frac{8}{12}$', '$\\frac{1}{3}$'],
      correctAnswer: 1,
      explanation: `$\\frac{16}{24}$-et 8-cal egyszerűsítve $\\frac{2}{3}$. A $\\frac{4}{6}$ és a $\\frac{8}{12}$ még tovább egyszerűsíthető, az $\\frac{1}{3}$ pedig a fehér rész.`,
      questionTypeBadge: 'Téglalap-rács',
      figure: <GroupedGrid rows={4} cols={6} filled={16} byColumn />,
    },
  ],
  hard: [
    {
      id: 'bov6-h-1',
      question: `Írd fel legegyszerűbb alakban: $\\frac{14 \\cdot 15}{25 \\cdot 21}$`,
      options: ['$\\frac{6}{15}$', '$\\frac{3}{5}$', '$\\frac{2}{5}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `Tényezőnként egyszerűsítünk: 14 és 21 osztható 7-tel (2 és 3); 15 és 25 osztható 5-tel (3 és 5). Marad $\\frac{2 \\cdot 3}{5 \\cdot 3} = \\frac{2}{5}$.`,
      questionTypeBadge: 'Szorzatalak',
    },
    {
      id: 'bov6-h-2',
      question: `Ha a $\\frac{4}{7}$ számlálójához **8-at adunk**, mennyit kell a nevezőhöz adni, hogy a tört értéke ne változzon?`,
      options: ['8', '21', '11', '14'],
      correctAnswer: 3,
      explanation: `Az új számláló $4 + 8 = 12$, ami 4-nek a **3-szorosa**. A nevezőt is 3-szorozzuk: $7 \\cdot 3 = 21$. Tehát $21 - 7 = 14$-et kell hozzáadni (a 21 az új nevező, nem a hozzáadott szám!).`,
      questionTypeBadge: 'Eltolás',
      figure: (
        <FractionTransform
          steps={[
            { n: 4, d: 7 },
            { n: 12, d: '7 + ?' },
          ]}
        />
      ),
    },
    {
      id: 'bov6-h-3',
      question: `Írd fel a $\\frac{36}{48}$ törtet 100-as nevezővel!`,
      options: ['$\\frac{75}{100}$', '$\\frac{88}{100}$', '$\\frac{25}{100}$', '$\\frac{60}{100}$'],
      correctAnswer: 0,
      explanation: `Előbb egyszerűsítünk 12-vel: $\\frac{36}{48} = \\frac{3}{4}$. Ezután 25-tel bővítünk: $\\frac{3 \\cdot 25}{4 \\cdot 25} = \\frac{75}{100}$.`,
      questionTypeBadge: 'Bővítés 100-ra',
    },
    {
      id: 'bov6-h-4',
      question: `Egy $\\frac{2}{5}$-del egyenlő tört számlálója és nevezője összege 42. Melyik ez a tört?`,
      options: ['$\\frac{14}{28}$', '$\\frac{12}{30}$', '$\\frac{10}{32}$', '$\\frac{8}{20}$'],
      correctAnswer: 1,
      explanation: `A $\\frac{2}{5}$-ben a két tag összege $2 + 5 = 7$. Mivel $42 : 7 = 6$, 6-tal bővítünk: $\\frac{2 \\cdot 6}{5 \\cdot 6} = \\frac{12}{30}$ ($12 + 30 = 42$).`,
      questionTypeBadge: 'Feltételes tört',
    },
    {
      id: 'bov6-h-5',
      question: `Hány olyan 25-nél **kisebb** nevezőjű pozitív tört van, amely egyenlő a $\\frac{3}{4}$-del?`,
      options: ['5', '7', '6', '24'],
      correctAnswer: 2,
      explanation: `Soroljuk fel a $\\frac{3}{4}$-del egyenlő törteket: $\\frac{3}{4}, \\frac{6}{8}, \\frac{9}{12}, \\frac{12}{16}, \\frac{15}{20}, \\frac{18}{24}$ (a következő nevező 28, az már túl nagy). Ez **6** tört.`,
      questionTypeBadge: 'Feltételes tört',
    },
    {
      id: 'bov6-h-6',
      question: `Írd fel legegyszerűbb alakban: $\\frac{105}{140}$`,
      options: ['$\\frac{21}{28}$', '$\\frac{15}{20}$', '$\\frac{7}{10}$', '$\\frac{3}{4}$'],
      correctAnswer: 3,
      explanation: `Osszunk 5-tel: $\\frac{21}{28}$, majd 7-tel: $\\frac{3}{4}$ (egy lépésben 35-tel). A $\\frac{21}{28}$ és a $\\frac{15}{20}$ még nem a legegyszerűbb.`,
      questionTypeBadge: 'Legegyszerűbb alak',
    },
    {
      id: 'bov6-h-7',
      question: `Az 1. szalagon 10-ből 4 rész színes. A 2. szalagon 15 egyenlő rész van. Hányat színezzünk ki rajta, hogy ugyanakkora legyen?`,
      options: ['6', '9', '4', '8'],
      correctAnswer: 0,
      explanation: `Előbb egyszerűsítünk 2-vel: $\\frac{4}{10} = \\frac{2}{5}$. Majd 3-mal bővítünk 15-ös nevezőre: $\\frac{2 \\cdot 3}{5 \\cdot 3} = \\frac{6}{15}$, tehát **6** részt.`,
      questionTypeBadge: 'Szalagmodell',
      figure: (
        <FractionBars
          rows={[
            bar(10, 4, { label: { n: 4, d: 10 } }),
            bar(15, 0, { label: { n: '?', d: 15 } }),
          ]}
        />
      ),
    },
    {
      id: 'bov6-h-8',
      question: `Hány gyerek ért el pontosan $\\frac{3}{4}$-es találati arányt? Petra: 18/24, Ádám: 24/32, Nóra: 14/20, Bence: 21/28`,
      options: ['2', '3', '4', '1'],
      correctAnswer: 1,
      explanation: `Petra: $\\frac{18}{24} = \\frac{3}{4}$, Ádám: $\\frac{24}{32} = \\frac{3}{4}$, Bence: $\\frac{21}{28} = \\frac{3}{4}$. Nóra: $\\frac{14}{20} = \\frac{7}{10} \\neq \\frac{3}{4}$. Összesen **3** gyerek.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'bov6-h-9',
      question: `A felső skálán $\\frac{10}{15}$ van jelölve. Melyik hatodos tört esik pontosan alá?`,
      options: ['$\\frac{5}{6}$', '$\\frac{1}{6}$', '$\\frac{4}{6}$', '$\\frac{3}{6}$'],
      correctAnswer: 2,
      explanation: `5-tel egyszerűsítve $\\frac{10}{15} = \\frac{2}{3}$, majd 2-vel bővítve $\\frac{4}{6}$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <DualFractionLine
          topTicks={15}
          bottomTicks={6}
          topMarks={[{ value: 10 / 15, label: { n: 10, d: 15 } }]}
          bottomMarks={[{ value: 4 / 6, label: { n: '?', d: 6 }, highlight: true }]}
          guides={[10 / 15]}
        />
      ),
    },
    {
      id: 'bov6-h-10',
      question: `Melyik egyenlőség **hamis**?
A) $2\\frac{8}{12} = 2\\frac{2}{3}$
B) $\\frac{38}{14} = 2\\frac{5}{7}$
C) $3\\frac{9}{15} = 1\\frac{3}{5}$
D) $\\frac{63}{27} = 2\\frac{1}{3}$`,
      options: ['A', 'B', 'D', 'C'],
      correctAnswer: 3,
      explanation: `A **C** hamis, mert $3\\frac{9}{15} = 3\\frac{3}{5}$ (az egészrészt, a 3-at nem szabad 3-mal elosztani!). A többi mind igaz.`,
      questionTypeBadge: 'Vegyes és tört',
    },
  ],
  cheatSheets: [
    {
      title: 'Bővítés és egyszerűsítés',
      items: [
        'Bővítés: számlálót és nevezőt ugyanazzal a 0-tól különböző számmal szorozzuk.',
        'Egyszerűsítés: számlálót és nevezőt ugyanazzal a közös osztóval osztjuk.',
        'Összeadással/kivonással SOHA ne bővíts vagy egyszerűsíts: 3/4 ≠ (3+2)/(4+2).',
      ],
    },
    {
      title: 'Legegyszerűbb alak',
      items: [
        'Akkor van kész, ha a számlálónak és a nevezőnek nincs 1-nél nagyobb közös osztója.',
        'Oszthatósági gyorspróba: 2 (páros), 3 (számjegyek összege), 5 (0 vagy 5 a vége).',
        'Egyszerűsíthetsz lépésenként vagy egy lépésben az LNKO-val.',
      ],
    },
    {
      title: 'Kétlépéses hiányzó szám',
      items: [
        'Ha az ismert nevező nem osztója a célnak (pl. 18/24 = ?/20), előbb egyszerűsíts: 18/24 = 3/4.',
        'Utána bővíts a célra: 3/4 = 15/20.',
      ],
    },
    {
      title: 'Vegyes szám és szorzat',
      items: [
        'Vegyes számban csak a törtrészt egyszerűsítsd, az egész marad: 4 6/10 = 4 3/5.',
        'Szorzatalaknál a tényezőket külön-külön is egyszerűsítheted szorzás előtt.',
      ],
    },
  ],
};
