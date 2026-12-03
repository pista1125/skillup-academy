import type { PracticeQuizSet } from '../../../../types';
import { FractionBars, FractionNumberLine, bar } from '../../figures';
import { DualFractionLine, FractionTransform, GroupedGrid } from '../figures';

/**
 * 2.2 Törtek bővítése és egyszerűsítése – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * LNKO, szorzatalak, negatív törtek és előjelek, vegyes számok, feltételes törtek (k·a / k·b), paraméteres egyenletek.
 */
export const bovitesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'bov8-e-1',
      question: `Írd fel legegyszerűbb alakban: $\\frac{48}{64}$`,
      options: ['$\\frac{3}{4}$', '$\\frac{6}{8}$', '$\\frac{12}{16}$', '$\\frac{4}{3}$'],
      correctAnswer: 0,
      explanation: `$\\text{LNKO}(48, 64) = 16$, ezért $\\frac{48 : 16}{64 : 16} = \\frac{3}{4}$. A $\\frac{6}{8}$ és a $\\frac{12}{16}$ még egyszerűsíthetők.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov8-e-2',
      question: `Pótold a hiányzó számlálót: $\\frac{5}{12} = \\frac{?}{84}$`,
      options: ['77', '35', '25', '42'],
      correctAnswer: 1,
      explanation: `$84 : 12 = 7$, tehát 7-tel bővítünk: $5 \\cdot 7 = 35$. A 77 hibás ($5 + 72$).`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionTransform
          steps={[
            { n: 5, d: 12 },
            { n: '?', d: 84 },
          ]}
          arrows={[{ op: '· ?' }]}
        />
      ),
    },
    {
      id: 'bov8-e-3',
      question: `Melyik tört egyenlő a $-\\frac{12}{18}$-dal?`,
      options: ['$\\frac{-2}{-3}$', '$-\\frac{3}{2}$', '$\\frac{-2}{3}$', '$\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `6-tal egyszerűsítve $-\\frac{12}{18} = -\\frac{2}{3} = \\frac{-2}{3}$. A $\\frac{-2}{-3}$ pozitív ($+\\frac{2}{3}$)!`,
      questionTypeBadge: 'Negatív tört',
    },
    {
      id: 'bov8-e-4',
      question: `Melyik tört van **legegyszerűbb** alakban?`,
      options: ['$\\frac{39}{52}$', '$\\frac{34}{51}$', '$\\frac{57}{95}$', '$\\frac{28}{45}$'],
      correctAnswer: 3,
      explanation: `$28 = 2^2 \\cdot 7$ és $45 = 3^2 \\cdot 5$, nincs közös prímtényezőjük. A többi egyszerűsíthető: $\\frac{39}{52}$ ($:13$), $\\frac{34}{51}$ ($:17$), $\\frac{57}{95}$ ($:19$).`,
      questionTypeBadge: 'Legegyszerűbb alak',
    },
    {
      id: 'bov8-e-5',
      question: `Pótold a hiányzó számot: $\\frac{21}{28} = \\frac{?}{36}$`,
      options: ['27', '29', '24', '18'],
      correctAnswer: 0,
      explanation: `Előbb egyszerűsítünk 7-tel: $\\frac{21}{28} = \\frac{3}{4}$. Ezután 9-cel bővítünk ($36 : 4 = 9$): $\\frac{3 \\cdot 9}{4 \\cdot 9} = \\frac{27}{36}$.`,
      questionTypeBadge: 'Kétlépéses feladat',
    },
    {
      id: 'bov8-e-6',
      question: `Írd fel legegyszerűbb alakban: $\\frac{-28}{-35}$`,
      options: ['$-\\frac{4}{5}$', '$\\frac{4}{5}$', '$\\frac{5}{4}$', '$-\\frac{7}{8}$'],
      correctAnswer: 1,
      explanation: `Két negatív szám hányadosa pozitív: $\\frac{-28}{-35} = \\frac{28}{35}$, és 7-tel egyszerűsítve $\\frac{4}{5}$.`,
      questionTypeBadge: 'Negatív tört',
    },
    {
      id: 'bov8-e-7',
      question: `Írd fel legegyszerűbb alakú vegyes számként: $-3\\frac{18}{24}$`,
      options: ['$-1\\frac{3}{4}$', '$-3\\frac{9}{12}$', '$-3\\frac{3}{4}$', '$3\\frac{3}{4}$'],
      correctAnswer: 2,
      explanation: `Az előjel és a 3 egész változatlan marad, csak a $\\frac{18}{24}$-et egyszerűsítjük 6-tal: $-3\\frac{3}{4}$.`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'bov8-e-8',
      question: `A felső skálán a $\\frac{15}{18}$ van jelölve. Melyik hatodos tört áll ugyanott?`,
      options: ['$\\frac{3}{6}$', '$\\frac{4}{6}$', '$\\frac{5}{9}$', '$\\frac{5}{6}$'],
      correctAnswer: 3,
      explanation: `3-mal egyszerűsítve $\\frac{15 : 3}{18 : 3} = \\frac{5}{6}$. A $\\frac{3}{6}$ kivonással ($15 - 12$) hibás.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <DualFractionLine
          topTicks={18}
          bottomTicks={6}
          topMarks={[{ value: 15 / 18, label: { n: 15, d: 18 } }]}
          bottomMarks={[{ value: 5 / 6, label: { n: '?', d: 6 }, highlight: true }]}
          guides={[15 / 18]}
        />
      ),
    },
    {
      id: 'bov8-e-9',
      question: `Mi a legnagyobb közös osztója (LNKO) a $\\frac{36}{54}$ számlálójának és nevezőjének?`,
      options: ['18', '9', '6', '2'],
      correctAnswer: 0,
      explanation: `$36 = 2 \\cdot 18$ és $54 = 3 \\cdot 18$, a 2 és a 3 relatív prímek, tehát $\\text{LNKO}(36, 54) = 18$. A 9, 6 és 2 is közös osztó, de nem a legnagyobb.`,
      questionTypeBadge: 'LNKO',
    },
    {
      id: 'bov8-e-10',
      question: `A 32 négyzetből 20 színes. Írd fel a színes részt **legegyszerűbb alakban**!`,
      options: ['$\\frac{10}{16}$', '$\\frac{5}{8}$', '$\\frac{3}{8}$', '$\\frac{5}{16}$'],
      correctAnswer: 1,
      explanation: `$\\frac{20}{32}$-t 4-gyel egyszerűsítve $\\frac{5}{8}$. A $\\frac{10}{16}$ még osztható 2-vel, a $\\frac{3}{8}$ pedig a fehér rész.`,
      questionTypeBadge: 'Téglalap-rács',
      figure: <GroupedGrid rows={4} cols={8} filled={20} byColumn />,
    },
  ],
  medium: [
    {
      id: 'bov8-m-1',
      question: `Írd fel legegyszerűbb alakban: $\\frac{126}{168}$`,
      options: ['$\\frac{6}{8}$', '$\\frac{3}{4}$', '$\\frac{21}{28}$', '$\\frac{9}{12}$'],
      correctAnswer: 1,
      explanation: `Lépésenként: $:2 \\to \\frac{63}{84}$, $:21 \\to \\frac{3}{4}$ (vagy egy lépésben $:42$). A többi opció még tovább egyszerűsíthető.`,
      questionTypeBadge: 'Nagy számok',
    },
    {
      id: 'bov8-m-2',
      question: `Melyik egész áll a kérdőjel helyén: $\\frac{-15}{25} = \\frac{12}{?}$`,
      options: ['$-20$', '20', '$-15$', '52'],
      correctAnswer: 0,
      explanation: `Egyszerűsítjük a bal oldalt 5-tel: $-\\frac{3}{5} = \\frac{3}{-5}$. 4-gyel bővítve $\\frac{12}{-20}$, tehát a kérdőjel **$-20$** (a $+20$ pozitív törtet adna!).`,
      questionTypeBadge: 'Negatív hiányzó szám',
      figure: (
        <FractionTransform
          steps={[
            { n: -15, d: 25 },
            { n: 12, d: '?' },
          ]}
        />
      ),
    },
    {
      id: 'bov8-m-3',
      question: `Keress olyan $\\frac{3}{7}$-del egyenlő törtet, amelynek a számlálója és nevezője összege 90!`,
      options: ['$\\frac{30}{60}$', '$\\frac{24}{66}$', '$\\frac{27}{63}$', '$\\frac{18}{42}$'],
      correctAnswer: 2,
      explanation: `A tört $\\frac{3k}{7k}$ alakú. $(3 + 7)k = 10k = 90 \\Rightarrow k = 9$, tehát $\\frac{3 \\cdot 9}{7 \\cdot 9} = \\frac{27}{63}$.`,
      questionTypeBadge: 'Feltételes tört',
    },
    {
      id: 'bov8-m-4',
      question: `Írd fel legegyszerűbb alakban: $\\frac{18 \\cdot 35}{28 \\cdot 45}$`,
      options: ['$\\frac{3}{4}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$', '$\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `Tényezőnként: 18 és 45 osztható 9-cel (2 és 5); 35 és 28 osztható 7-tel (5 és 4). Marad $\\frac{2 \\cdot 5}{4 \\cdot 5} = \\frac{2}{4} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Szorzatalak',
    },
    {
      id: 'bov8-m-5',
      question: `Hány olyan $\\frac{5}{6}$-dal egyenlő pozitív tört van, amelynek nevezője 10-nél nagyobb és 50-nél kisebb?`,
      options: ['7', '8', '6', '9'],
      correctAnswer: 0,
      explanation: `A nevező $6k$, a feltétel $10 < 6k < 50$. Megfelelő értékek: $k \\in \\{2, 3, 4, 5, 6, 7, 8\\}$ (nevezők: $12, 18, 24, 30, 36, 42, 48$). Ez **7** darab ($k = 1$ nem jó, mert $6 < 10$).`,
      questionTypeBadge: 'Feltételes tört',
    },
    {
      id: 'bov8-m-6',
      question: `A $\\frac{2}{5}$ számlálójához 6-ot adunk. Mennyit adjunk a nevezőjéhez, hogy a tört értéke ne változzon?`,
      options: ['6', '15', '20', '12'],
      correctAnswer: 1,
      explanation: `Az új számláló $2 + 6 = 8$, ami a 2-nek a **4-szerese**. Az új nevező $5 \\cdot 4 = 20$, tehát $20 - 5 = 15$-öt kell hozzáadni (a 20 az új nevező!).`,
      questionTypeBadge: 'Eltolás',
      figure: (
        <FractionBars
          rows={[bar(5, 2, { label: { n: 2, d: 5 }, sub: 4 })]}
          braces={[{ row: 0, from: 0, to: 2, text: '8 / (5 + ?)', side: 'bottom' }]}
        />
      ),
    },
    {
      id: 'bov8-m-7',
      question: `Melyik a **legnagyobb** számlálójú olyan $\\frac{4}{9}$-del egyenlő pozitív tört, amelynek nevezője kétjegyű?`,
      options: ['$\\frac{40}{90}$', '$\\frac{36}{81}$', '$\\frac{44}{99}$', '$\\frac{48}{108}$'],
      correctAnswer: 2,
      explanation: `A legnagyobb kétjegyű többszöröse a 9-nek a 99 ($k = 11$). Ekkor a tört $\\frac{4 \\cdot 11}{9 \\cdot 11} = \\frac{44}{99}$. A $\\frac{48}{108}$ nevezője már háromjegyű.`,
      questionTypeBadge: 'Kétjegyű nevező',
    },
    {
      id: 'bov8-m-8',
      question: `Írd fel legegyszerűbb alakú vegyes számként: $\\frac{-75}{30}$`,
      options: ['$-2\\frac{15}{30}$', '$-1\\frac{1}{2}$', '$2\\frac{1}{2}$', '$-2\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `15-tel egyszerűsítve $-\\frac{5}{2} = -2\\frac{1}{2}$. A $-2\\frac{15}{30}$ nincs egyszerűsítve.`,
      questionTypeBadge: 'Negatív áltört',
    },
    {
      id: 'bov8-m-9',
      question: `Egy $\\frac{4}{9}$-del egyenlő tört nevezője 35-tel nagyobb a számlálójánál. Mi ez a tört?`,
      options: ['$\\frac{28}{63}$', '$\\frac{24}{54}$', '$\\frac{32}{72}$', '$\\frac{20}{55}$'],
      correctAnswer: 0,
      explanation: `A tört $\\frac{4k}{9k}$ alakú. $9k - 4k = 5k = 35 \\Rightarrow k = 7$, tehát $\\frac{4 \\cdot 7}{9 \\cdot 7} = \\frac{28}{63}$ ($63 - 28 = 35$).`,
      questionTypeBadge: 'Feltételes tört',
    },
    {
      id: 'bov8-m-10',
      question: `Melyik **legegyszerűbb alakú** törtet jelöli a számegyenesen a P pont?`,
      options: ['$-\\frac{9}{12}$', '$-\\frac{3}{4}$', '$-\\frac{2}{3}$', '$\\frac{3}{4}$'],
      correctAnswer: 1,
      explanation: `Az egységet 12 részre osztottuk, P a 0-tól balra a 9. osztáson áll: $-\\frac{9}{12}$. 3-mal egyszerűsítve $-\\frac{3}{4}$.`,
      questionTypeBadge: 'Számegyenes',
      figure: <FractionNumberLine from={-1} to={1} ticks={12} marks={[{ value: -0.75, label: 'P', highlight: true }]} />,
    },
  ],
  hard: [
    {
      id: 'bov8-h-1',
      question: `Melyik egész $x$-re igaz, hogy $\\frac{x - 3}{12} = \\frac{5}{4}$?`,
      options: ['15', '12', '18', '20'],
      correctAnswer: 2,
      explanation: `3-mal bővítve $\\frac{5}{4} = \\frac{15}{12}$, tehát $x - 3 = 15 \\Rightarrow x = 18$. A 15 csak a számláló értéke.`,
      questionTypeBadge: 'Paraméteres tört',
    },
    {
      id: 'bov8-h-2',
      question: `Hány olyan $\\frac{5}{7}$-del egyenlő pozitív tört van, amelynek számlálója és nevezője is **kétjegyű**?`,
      options: ['12', '14', '15', '13'],
      correctAnswer: 3,
      explanation: `Kétjegyű számláló: $5k \\ge 10 \\Rightarrow k \\ge 2$. Kétjegyű nevező: $7k \\le 99 \\Rightarrow k \\le 14$. Tehát $2 \\le k \\le 14$, ez $14 - 2 + 1 = 13$ darab tört.`,
      questionTypeBadge: 'Kétjegyű tört',
    },
    {
      id: 'bov8-h-3',
      question: `Melyik egész $x$-re teljesül: $\\frac{-24}{x + 4} = \\frac{18}{-15}$?`,
      options: ['16', '20', '$-24$', '12'],
      correctAnswer: 0,
      explanation: `Egyszerűsítjük a jobb oldalt 3-mal: $\\frac{18}{-15} = \\frac{6}{-5} = \\frac{-6}{5}$. 4-gyel bővítve $\\frac{-24}{20}$, tehát $x + 4 = 20 \\Rightarrow x = 16$.`,
      questionTypeBadge: 'Előjeles egyenlet',
    },
    {
      id: 'bov8-h-4',
      question: `Egy $\\frac{2}{3}$-dal egyenlő pozitív tört számlálója és nevezője szorzata 150. Mi a **számlálója**?`,
      options: ['15', '10', '5', '25'],
      correctAnswer: 1,
      explanation: `A tört $\\frac{2k}{3k}$ alakú ($k > 0$). $2k \\cdot 3k = 6k^2 = 150 \\Rightarrow k^2 = 25 \\Rightarrow k = 5$. A számláló $2k = 10$ (a 15 a nevező).`,
      questionTypeBadge: 'Szorzatfeltétel',
    },
    {
      id: 'bov8-h-5',
      question: `Írd fel legegyszerűbb alakban: $\\frac{144 \\cdot 49}{105 \\cdot 48}$`,
      options: ['$\\frac{7}{15}$', '$\\frac{3}{5}$', '$\\frac{7}{5}$', '$\\frac{21}{5}$'],
      correctAnswer: 2,
      explanation: `$144 : 48 = 3$; a 49 és a 105 osztható 7-tel (7 és 15). Marad $\\frac{3 \\cdot 7}{15} = \\frac{7}{5}$.`,
      questionTypeBadge: 'Szorzatalak',
    },
    {
      id: 'bov8-h-6',
      question: `Ha egy pozitív tört számlálóját **kétszeresére**, nevezőjét pedig a **felére** változtatjuk, hogyan változik a tört értéke?`,
      options: ['Nem változik', 'Kétszeresére nő', 'Negyedére csökken', 'Négyszeresére nő'],
      correctAnswer: 3,
      explanation: `A számláló duplázása 2-szeresére növeli az értéket, a nevező felezése szintén 2-szeresére ($\\frac{2a}{b/2} = 4 \\cdot \\frac{a}{b}$): összesen **négyszeresére nő**.`,
      questionTypeBadge: 'Arányváltozás',
    },
    {
      id: 'bov8-h-7',
      question: `A 30 négyzetből 18 színes. Hány négyzetet kell **fehérre átszínezni**, hogy a színes rész pontosan $\\frac{2}{5}$ legyen?`,
      options: ['6', '12', '3', '8'],
      correctAnswer: 0,
      explanation: `$\\frac{2}{5} = \\frac{12}{30}$, tehát végül 12 színes négyzetnek kell maradnia. Most 18 színes van, így $18 - 12 = 6$ négyzetet kell fehérre átszínezni.`,
      questionTypeBadge: 'Téglalap-arány',
      figure: <GroupedGrid rows={5} cols={6} filled={18} byColumn />,
    },
    {
      id: 'bov8-h-8',
      question: `A $\\frac{15}{21}$ számlálójából 10-et kivonunk. Mennyit vonjunk ki a nevezőjéből, hogy az érték ne változzon?`,
      options: ['10', '14', '7', '16'],
      correctAnswer: 1,
      explanation: `Az új számláló $15 - 10 = 5$, ami 15-nek a **harmada** ($:3$). A nevezőt is 3-mal osztjuk: $21 : 3 = 7$. Tehát $21 - 7 = 14$-et kell kivonni.`,
      questionTypeBadge: 'Eltolás',
      figure: (
        <FractionTransform
          steps={[
            { n: 15, d: 21 },
            { n: 5, d: '21 − ?' },
          ]}
        />
      ),
    },
    {
      id: 'bov8-h-9',
      question: `Hány olyan $\\frac{n}{20}$ tört van $\\frac{1}{4}$ és $\\frac{3}{4}$ között (szigorúan nagyobb $\\frac{1}{4}$-nél és kisebb $\\frac{3}{4}$-nél), amely **tovább nem egyszerűsíthető**?`,
      options: ['9', '5', '4', '2'],
      correctAnswer: 2,
      explanation: `$\\frac{1}{4} = \\frac{5}{20}$ és $\\frac{3}{4} = \\frac{15}{20}$, tehát $n \\in \\{6, 7, 8, 9, 10, 11, 12, 13, 14\\}$. Nem egyszerűsíthető, ha $n$ nem osztható 2-vel és 5-tel sem: $n \\in \\{7, 9, 11, 13\\}$. Ez **4** darab.`,
      questionTypeBadge: 'Tovább nem egyszerűsíthető',
      figure: (
        <DualFractionLine
          topTicks={4}
          bottomTicks={20}
          topMarks={[
            { value: 1 / 4, label: { n: 1, d: 4 } },
            { value: 3 / 4, label: { n: 3, d: 4 } },
          ]}
          bottomMarks={[
            { value: 5 / 20, label: { n: 5, d: 20 } },
            { value: 15 / 20, label: { n: 15, d: 20 } },
          ]}
          guides={[1 / 4, 3 / 4]}
        />
      ),
    },
    {
      id: 'bov8-h-10',
      question: `Egy pozitív valódi tört számlálója és nevezője szorzata 24, és a tört tovább nem egyszerűsíthető. Hány ilyen tört van?`,
      options: ['4', '1', '3', '2'],
      correctAnswer: 3,
      explanation: `A 24 osztópárjai (számláló < nevező): $(1, 24)$, $(2, 12)$, $(3, 8)$, $(4, 6)$. Ezek közül a $(2, 12)$ és $(4, 6)$ osztható 2-vel; csak az $\\frac{1}{24}$ és a $\\frac{3}{8}$ tovább nem egyszerűsíthető. Ez **2** tört.`,
      questionTypeBadge: 'Relatív prím',
    },
  ],
  cheatSheets: [
    {
      title: 'Bővítés, egyszerűsítés, LNKO',
      items: [
        'Bővítés/egyszerűsítés: mindkét tagot ugyanazzal a 0-tól különböző számmal szorozzuk/osztjuk.',
        'Legegyszerűbb alak: egy lépésben az LNKO-val osztunk.',
        'Szorzatalaknál a számláló és nevező tényezőit külön-külön egyszerűsítsük (összeg tagjait tilos!).',
      ],
    },
    {
      title: 'Előjelek és vegyes szám',
      items: [
        '−(a/b) = (−a)/b = a/(−b), míg (−a)/(−b) = a/b.',
        'Vegyes számnál az egészrész marad, csak a törtrészt egyszerűsítjük: −3 18/24 = −3 3/4.',
      ],
    },
    {
      title: 'Egyenlő törtek feltételekkel',
      items: [
        'Ha a legegyszerűbb alak a/b, akkor minden egyenlő tört (k·a)/(k·b) alakú (k ≠ 0 egész).',
        'Összegnél: (a + b)·k = S; különbségnél: (b − a)·k = D; szorzatnál: a·b·k² = P.',
      ],
    },
    {
      title: 'Eltolásos és korlátos trükkök',
      items: [
        'Ha a számlálóhoz X-et adunk, nézd meg, hányszorosára nőtt → a nevező is annyiszorosára nő.',
        'Kétjegyű / korlátos nevezőnél állíts fel egyenlőtlenséget k-ra (pl. 10 ≤ 4k ≤ 99).',
      ],
    },
  ],
};
