import type { ExamType, LessonBlock } from '../../../types';
import {
  FrequencyTableCard,
  GroupedIntervalsCard,
  TallyChartCard,
  TimetableCard,
  TwoWayTableCard,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const adatokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok központi felvételijén a táblázatok, strigulázások és **menetrendek** szinte minden évben megjelennek (gyakran az 5. vagy 6. feladatban). A biztos pontszerzés titka: pontos leolvasás, $60$ perces óraszámítás és az összegek visszaellenőrzése.`,
    typicalTasks: [
      'Olvasd le a strigulázó táblázatból a darabszámokat, és számítsd ki az összes megkérdezett számát!',
      'Melyik vonattal indulj, hogy időben odaérj, és hány percig tart az utazás?',
      'Pótold a hiányzó számokat egy kétváltozós táblázatban a sor- és oszlopösszegek alapján!',
      'Ki végzett az első helyen a futóversenyen, és mennyivel volt gyorsabb a másodiknál?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok írásbelijén a táblázatos feladatokban gyakran **több hiányzó cellát** kell pótolni, **változásokat** kell összehasonlítani, és megjelenik a **relatív gyakoriság** (tört, tizedes tört, százalék) is.`,
    typicalTasks: [
      'Hányan kaptak legalább 4-est, illetve több mint 3-ast a gyakorisági táblázat szerint?',
      'Melyik két hónap között volt a legnagyobb a növekedés vagy a csökkenés?',
      'Töltsd ki a több hiányzó cellás kereszttáblát, és ellenőrizd a főösszeget!',
      'Fejezd ki törtként, tizedes törtként és százalékban egy kategória relatív gyakoriságát!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén az adatelemzés gyakran összekapcsolja a **relatív gyakoriságot**, a **kereszttáblákat** és az **osztályközös csoportosítást**. Tipikus buktató a $[a; b)$ intervallumhatárok kezelése és az összlétszám visszaszámítása.`,
    typicalTasks: [
      'Számítsd ki az összlétszámot ($N$), ha egy kategória abszolút és relatív gyakorisága ismert!',
      'Sorolj be határértékeket $[a; b)$ osztályközökbe, és döntsd el, mely állítás olvasható ki biztosan a táblázatból!',
      'Tölts ki hiányzó cellás kereszttáblát százalékos és összegfeltételek segítségével!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Kedvenc sportágak strigulázó táblázatból',
    difficulty: 1,
    basedOn: 'Adatgyűjtés és strigulázás',
    levels: NEGYEDIK,
    problem: `A 4.a osztályban megkérdezték a gyerekeket, melyik a kedvenc sportáguk. A válaszokat strigulákkal jegyezték fel.
a) Hányan választották az egyes sportágakat?
b) Hány tanuló válaszolt összesen?
c) Mennyivel többen választották a focit, mint a kosárlabdát?`,
    figure: (
      <TallyChartCard
        title="Kedvenc sportágak a 4.a-ban"
        categoryHeader="Sportág"
        tallyHeader="Strigulák"
        countHeader="Fő"
        rows={[
          { label: 'Foci', tallyCount: 11, countText: '?' },
          { label: 'Úszás', tallyCount: 8, countText: '?' },
          { label: 'Kosárlabda', tallyCount: 5, countText: '?' },
          { label: 'Torna', tallyCount: 4, countText: '?' },
        ]}
        totalLabel="Összesen"
        totalValue="?"
      />
    ),
    steps: [
      { text: `**a) Strigulák összeszámlálása 5-ös csomagokkal:**\n- Foci: $2$ csomag és $1$ vonal $\\to 2 \\cdot 5 + 1 = 11$ fő.\n- Úszás: $1$ csomag és $3$ vonal $\\to 5 + 3 = 8$ fő.\n- Kosárlabda: $1$ teljes csomag $\\to 5$ fő.\n- Torna: $4$ önálló vonal $\\to 4$ fő.` },
      { text: `**b) Összes válaszadó:** $11 + 8 + 5 + 4 = 28$ tanuló.` },
      { text: `**c) Különbség:** $11 - 5 = 6$ fővel többen választották a focit, mint a kosárlabdát.` },
    ],
    answer: `a) Foci: $11$, úszás: $8$, kosárlabda: $5$, torna: $4$; b) $28$ tanuló; c) $6$ fővel többen.`,
  },
  {
    type: 'example',
    title: 'Buszmenetrend olvasása és utazási idő',
    difficulty: 1,
    basedOn: 'Menetrend és órarend olvasása',
    levels: NEGYEDIK,
    problem: `Az alábbi táblázat a Szeged–Makó távolsági buszok délelőtti menetrendjét mutatja.
a) Hány percig tart az út a 2. busszal Szegedről Makóra?
b) Anna $08:10$-kor ér ki a szegedi buszállomásra. Mikor érkezik meg legkorábban Makóra?`,
    figure: (
      <TimetableCard
        title="Szeged – Makó buszmenetrend"
        badge="Munkanap"
        headers={['Megálló', '1. busz', '2. busz', '3. busz']}
        rows={[
          ['Szeged', '07:15', '08:05', '08:45'],
          ['Deszk', '07:35', '08:25', '09:05'],
          ['Kiszombor', '07:50', '08:40', '09:20'],
          ['Makó', '08:02', '08:52', '09:32'],
        ]}
      />
    ),
    steps: [
      { text: `**a) A 2. busz útja:** Szegedről $08:05$-kor indul, Makóra $08:52$-kor érkezik. Mivel ugyanabban az órában maradunk: $52 - 5 = 47$ perc.` },
      { text: `**b) Legkorábbi elérhető járat:** Anna $08:10$-kor ér ki, így a $08:05$-ös 2. buszt már lekéste ($5$ perccel). A következő járat a 3. busz, amely $08:45$-kor indul, és **$09:32$-kor** érkezik Makóra.` },
    ],
    answer: `a) $47$ perc; b) $09:32$-kor (a 3. busszal).`,
  },
  {
    type: 'example',
    title: 'Gyakorisági táblázat: „legalább” és „több mint”',
    difficulty: 1,
    basedOn: 'Adatok rendezése, szélsőértékek és rangsor',
    levels: HATODIK,
    problem: `Egy $30$ fős 6. osztályban megkérdezték, hány könyvet olvastak el a tanulók a nyári szünetben.
a) Pótold a táblázatból hiányzó gyakoriságot!
b) Hányan olvastak **legalább $3$** könyvet?
c) Hányan olvastak **kevesebb mint $2$** könyvet?`,
    figure: (
      <FrequencyTableCard
        title="Nyáron elolvasott könyvek száma (N = 30 fő)"
        headers={['Könyvek száma', '0', '1', '2', '3', '4', '5']}
        rows={[['Tanulók (fő)', 2, 5, 8, '?', 4, 2]]}
        alignFirstLeft
      />
    ),
    steps: [
      { text: `**a) Hiányzó gyakoriság:** Az ismert gyakoriságok összege $2 + 5 + 8 + 4 + 2 = 21$. Mivel összesen $30$ diák van, a $3$ könyvet olvasók száma $30 - 21 = 9$ fő.` },
      { text: `**b) Legalább $3$ könyv ($\\ge 3$):** a $3$, $4$ és $5$ könyvet olvasók együtt: $9 + 4 + 2 = 15$ fő.` },
      { text: `**c) Kevesebb mint $2$ könyv ($< 2$):** csak a $0$ és $1$ könyvet olvasók ($2$ már nincs benne!): $2 + 5 = 7$ fő.` },
    ],
    answer: `a) $9$ fő; b) $15$ fő; c) $7$ fő.`,
  },
  {
    type: 'example',
    title: 'Relatív gyakoriság tört, tizedes és százalék alakban',
    difficulty: 1,
    basedOn: 'Relatív gyakoriság: tört, tizedes tört, százalék',
    levels: FELSO,
    problem: `Egy iskola büféjében $40$ diák vásárolt tízórait: $16$-an szendvicset, $10$-en kakaós csigát, $8$-an almát, a többiek müzliszeletet.
a) Hányan vettek müzliszeletet?
b) Add meg mind a négy termék **relatív gyakoriságát** legegyszerűbb tört, tizedes tört és százalék alakban!`,
    steps: [
      { text: `**a) Müzliszelet gyakorisága:** $40 - (16 + 10 + 8) = 40 - 34 = 6$ fő.` },
      { text: `**b) Relatív gyakoriságok ($r = \\frac{f}{40}$):**\n- Szendvics: $\\frac{16}{40} = \\frac{2}{5} = 0{,}4 = 40\\%$\n- Kakaós csiga: $\\frac{10}{40} = \\frac{1}{4} = 0{,}25 = 25\\%$\n- Alma: $\\frac{8}{40} = \\frac{1}{5} = 0{,}2 = 20\\%$\n- Müzliszelet: $\\frac{6}{40} = \\frac{3}{20} = 0{,}15 = 15\\%$` },
      { text: `**Ellenőrzés:** $40\\% + 25\\% + 20\\% + 15\\% = 100\\%$ ($0{,}4 + 0{,}25 + 0{,}2 + 0{,}15 = 1$). ✓` },
    ],
    answer: `a) $6$ fő; b) szendvics: $\\frac{2}{5} = 0{,}4 = 40\\%$; kakaós csiga: $\\frac{1}{4} = 0{,}25 = 25\\%$; alma: $\\frac{1}{5} = 0{,}2 = 20\\%$; müzliszelet: $\\frac{3}{20} = 0{,}15 = 15\\%$.`,
  },
  {
    type: 'example',
    title: 'Nyers pontszámok besorolása osztályközökbe',
    difficulty: 1,
    basedOn: 'Osztályközös csoportosítás és intervallumhatárok',
    levels: NYOLCADIK,
    problem: `Tizenkét nyolcadikos diák próba-felvételi pontszáma (maximum $50$ pont):
$$28,\\ 35,\\ 40,\\ 19,\\ 30,\\ 44,\\ 20,\\ 38,\\ 30,\\ 49,\\ 25,\\ 40$$
Sorold be az adatokat a $[10; 20)$, $[20; 30)$, $[30; 40)$ és $[40; 50]$ osztályközökbe, és add meg az egyes osztályok gyakoriságát!`,
    steps: [
      { text: `**1. lépés (határértékek tisztázása):** A $20$ a $[20; 30)$ osztályba kerül; a két $30$-as a $[30; 40)$ osztályba; a két $40$-es pedig a $[40; 50]$ osztályba!` },
      { text: `**2. lépés (besorolás):**\n- $[10; 20)$: $19$ $\\to$ **$1$ fő**\n- $[20; 30)$: $20, 25, 28$ $\\to$ **$3$ fő**\n- $[30; 40)$: $30, 30, 35, 38$ $\\to$ **$4$ fő**\n- $[40; 50]$: $40, 40, 44, 49$ $\\to$ **$4$ fő**` },
      { text: `**3. lépés (összeg ellenőrzése):** $1 + 3 + 4 + 4 = 12$ fő — minden adat pontosan egyszer szerepel! ✓` },
    ],
    answer: `$[10; 20)$: $1$ fő; $[20; 30)$: $3$ fő; $[30; 40)$: $4$ fő; $[40; 50]$: $4$ fő.`,
  },

  // ── Közepes feladatok (difficulty: 2) ─────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Órarend és heti óraszámok összehasonlítása',
    difficulty: 2,
    basedOn: 'Menetrend és órarend olvasása',
    levels: NEGYEDIK,
    problem: `Az alábbi táblázat a 4.c osztály délelőtti órarendjét mutatja. Minden tanóra $45$ perces.
a) Hány matematika- és hány magyarórája van az osztálynak ezen az öt napon?
b) Melyik napon van a legtöbb tanórája az osztálynak, és hány percet töltenek aznap tanórákon?`,
    figure: (
      <TimetableCard
        title="4.c osztály heti órarendje"
        headers={['Óra', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek']}
        rows={[
          ['1.', 'Magyar', 'Matek', 'Magyar', 'Matek', 'Magyar'],
          ['2.', 'Matek', 'Magyar', 'Angol', 'Magyar', 'Matek'],
          ['3.', 'Tesi', 'Környezet', 'Matek', 'Tesi', 'Rajz'],
          ['4.', 'Ének', 'Angol', 'Tesi', 'Környezet', '–'],
          ['5.', '–', '–', 'Rajz', '–', '–'],
        ]}
        maxWidth={540}
      />
    ),
    steps: [
      { text: `**a) Tantárgyak megszámlálása oszloponként:**\n- Matek: H (2.), K (1.), Sz (3.), Cs (1.), P (2.) $\\to$ **$5$ óra**.\n- Magyar: H (1.), K (2.), Sz (1.), Cs (2.), P (1.) $\\to$ **$5$ óra**.` },
      { text: `**b) Legtöbb óra egy napon:** Hétfőn $4$, kedden $4$, **szerdán $5$**, csütörtökön $4$, pénteken $3$ óra van. Tehát szerdán van a legtöbb órájuk.` },
      { text: `**Tanórákon töltött idő szerdán:** $5 \\cdot 45 = 225$ perc (ami $3$ óra $45$ perc).` },
    ],
    answer: `a) $5$ matematika- és $5$ magyaróra; b) szerdán ($5$ óra), összesen $225$ perc ($3$ óra $45$ perc).`,
  },
  {
    type: 'example',
    title: 'Kétváltozós táblázat hiányzó celláinak pótlása',
    difficulty: 2,
    basedOn: 'Kétváltozós (kereszt)táblázatok és hiányzó cellák',
    levels: NEGYEDIK,
    problem: `Az osztálykiránduláson a 4.a és a 4.b tanulói kétféle fagyit választhattak: csokit vagy epret. Pótold a táblázat hiányzó számait!`,
    figure: (
      <TwoWayTableCard
        title="Fagyiválasztás a kiránduláson (fő)"
        cornerLabel="Osztály / Íz"
        colHeaders={['Csoki', 'Eper']}
        rowHeaders={['4.a', '4.b']}
        cells={[
          [13, '?'],
          ['?', 14],
        ]}
        rowTotals={[24, '?']}
        colTotals={['?', 25]}
        grandTotal={50}
      />
    ),
    steps: [
      { text: `**1. lépés (4.a sor):** A 4.a-ban $24$-en vannak, ebből $13$-an csokit kértek, így epret $24 - 13 = 11$ fő kért.` },
      { text: `**2. lépés (Összesen oszlop):** Összesen $50$ gyerek van, a 4.a $24$ fős, tehát a 4.b létszáma $50 - 24 = 26$ fő.` },
      { text: `**3. lépés (4.b sor):** A 4.b-ben $14$-en kértek epret, így csokit $26 - 14 = 12$ fő kért.` },
      { text: `**4. lépés (Csoki oszlop + ellenőrzés):** Csokit összesen $13 + 12 = 25$ fő kért. Ellenőrzés: $25 + 25 = 50$ és az eper oszlop $11 + 14 = 25$. ✓` },
    ],
    answer: `4.a eper: $11$; 4.b csoki: $12$; 4.b összesen: $26$; csoki összesen: $25$.`,
  },
  {
    type: 'example',
    title: 'Hőmérsékleti változások és legnagyobb ugrás',
    difficulty: 2,
    basedOn: 'Összehasonlítás és különbségek táblázatból',
    levels: HATODIK,
    problem: `Egy hét hétfőtől szombatig délben mért hőmérsékleteit tartalmazza a táblázat.
a) Melyik két egymást követő nap között volt a **legnagyobb a hőmérséklet-emelkedés**, és hány fokkal nőtt ekkor?
b) Mennyivel volt melegebb a legmelegebb napon, mint a leghidegebb napon?`,
    figure: (
      <FrequencyTableCard
        title="Déli hőmérséklet (°C)"
        headers={['Nap', 'H', 'K', 'Sz', 'Cs', 'P', 'Szo']}
        rows={[['Hőmérséklet (°C)', 8, 11, 7, 13, 15, 10]]}
        alignFirstLeft
      />
    ),
    steps: [
      { text: `**a) Egymást követő napok változásai:**\n- H $\\to$ K: $11 - 8 = +3\\,^\\circ\\text{C}$\n- K $\\to$ Sz: $7 - 11 = -4\\,^\\circ\\text{C}$ (csökkenés)\n- Sz $\\to$ Cs: $13 - 7 = +6\\,^\\circ\\text{C}$\n- Cs $\\to$ P: $15 - 13 = +2\\,^\\circ\\text{C}$\n- P $\\to$ Szo: $10 - 15 = -5\\,^\\circ\\text{C}$ (csökkenés)\nA legnagyobb emelkedés **szerdáról csütörtökre** történt ($+6\\,^\\circ\\text{C}$).` },
      { text: `**b) Maximum és minimum különbsége:** A legmelegebb pénteken volt ($15\\,^\\circ\\text{C}$), a leghidegebb szerdán ($7\\,^\\circ\\text{C}$). Különbségük: $15 - 7 = 8\\,^\\circ\\text{C}$.` },
    ],
    answer: `a) Szerdáról csütörtökre, $6\\,^\\circ\\text{C}$-kal; b) $8\\,^\\circ\\text{C}$-kal.`,
  },
  {
    type: 'example',
    title: 'Háromoszlopos kereszttábla több hiányzó cellával',
    difficulty: 2,
    basedOn: 'Kétváltozós (kereszt)táblázatok és hiányzó cellák',
    levels: FELSO,
    problem: `Egy iskolai szakköri felmérés eredményeit az alábbi hiányos kereszttábla mutatja. Határozd meg a 7. évfolyamos sakkosok számát (a középső sor utolsó belső celláját)!`,
    figure: (
      <TwoWayTableCard
        title="Szakköri jelentkezések (fő)"
        cornerLabel="Évfolyam / Kör"
        colHeaders={['Robotika', 'Rajz', 'Sakk']}
        rowHeaders={['6. évf.', '7. évf.', '8. évf.']}
        cells={[
          [12, '?', 8],
          ['?', 9, '?'],
          [10, 7, 11],
        ]}
        rowTotals={[30, 32, '?']}
        colTotals={[36, '?', '?']}
        grandTotal={90}
      />
    ),
    steps: [
      { text: `**1. lépés (8. évf. sorösszeg):** $10 + 7 + 11 = 28$ fő. Ellenőrzés a főösszeggel: $30 + 32 + 28 = 90$. ✓` },
      { text: `**2. lépés (Robotika oszlop):** Összesen $36$ fő, ebből $12$ hatodikos és $10$ nyolcadikos, így a 7. évfolyamos robotikások száma: $36 - (12 + 10) = 14$ fő.` },
      { text: `**3. lépés (7. évf. sor):** Összesen $32$ fő, ebből $14$ robotika és $9$ rajz, tehát a 7. évfolyamos sakkosok száma: $32 - (14 + 9) = 9$ fő.` },
      { text: `**Záróellenőrzés:** 6. évf. rajz $= 30 - 12 - 8 = 10$; Rajz összesen $= 10 + 9 + 7 = 26$; Sakk összesen $= 8 + 9 + 11 = 28$. Főösszeg: $36 + 26 + 28 = 90$. ✓` },
    ],
    answer: `A 7. évfolyamos sakkosok száma $9$ fő.`,
  },
  {
    type: 'example',
    title: 'Összlétszám visszaszámítása relatív gyakoriságból',
    difficulty: 2,
    basedOn: 'Relatív gyakoriság: tört, tizedes tört, százalék',
    levels: NYOLCADIK,
    problem: `Egy felmérésben a tanulók kedvenc zenei műfaját kérdezték. A táblázat néhány adata hiányzik. Pótold a hiányzó cellákat!`,
    figure: (
      <FrequencyTableCard
        title="Kedvenc zenei műfaj"
        headers={['Műfaj', 'Gyakoriság (fő)', 'Relatív gyakoriság']}
        rows={[
          ['Pop', 24, '40%'],
          ['Rock', '?', '25%'],
          ['Hip-hop', 15, '?'],
          ['Klasszikus', '?', '?'],
        ]}
        footer={['Összesen', '?', '100%']}
      />
    ),
    steps: [
      { text: `**1. lépés (összlétszám $N$ a Pop sorból):** A $24$ fő a sokaság $40\\%$-a ($0{,}4$ része). Innen $N = \\frac{24}{0{,}4} = 60$ fő. (Vagy arányossággal: $10\\% = 6$ fő $\\implies 100\\% = 60$ fő.)` },
      { text: `**2. lépés (Rock gyakoriság):** $60$ fő $25\\%$-a (negyede): $0{,}25 \\cdot 60 = 15$ fő.` },
      { text: `**3. lépés (Hip-hop relatív gyakoriság):** $\\frac{15}{60} = \\frac{1}{4} = 25\\%$.` },
      { text: `**4. lépés (Klasszikus):** Relatív gyakorisága $100\\% - (40\\% + 25\\% + 25\\%) = 10\\%$, gyakorisága $60 - (24 + 15 + 15) = 6$ fő. Ellenőrzés: $\\frac{6}{60} = 10\\%$. ✓` },
    ],
    answer: `Összesen $60$ fő; Rock: $15$ fő; Hip-hop: $25\\%$; Klasszikus: $6$ fő ($10\\%$).`,
  },

  // ── Nehéz feladatok (difficulty: 3) ───────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Vonatmenetrend átszállással és várakozási idővel',
    difficulty: 3,
    basedOn: 'Menetrend és órarend olvasása',
    levels: NEGYEDIK,
    problem: `Bence Budapestről utazik Balatonfüredre Székesfehérváron át. A két vonal menetrendjét a táblázatok mutatják. Az átszálláshoz Székesfehérváron **legalább $10$ perc** szükséges.
Bence a 2. vonattal indul Budapestről.
a) Mikor érkezik meg legkorábban Balatonfüredre?
b) Mennyi a teljes utazási ideje (a várakozással együtt) Budapestről Balatonfüredre?`,
    figure: (
      <TimetableCard
        title="1. szakasz: Budapest – Székesfehérvár"
        headers={['Állomás', '1. vonat', '2. vonat', '3. vonat']}
        rows={[
          ['Budapest', '07:30', '08:15', '09:00'],
          ['Székesfehérvár', '08:20', '09:05', '09:50'],
        ]}
      />
    ),
    steps: [
      {
        text: `**1. lépés (érkezés Székesfehérvárra):** A 2. vonat $08:15$-kor indul Budapestről, és **$09:05$-kor** érkezik Székesfehérvárra. Mivel legalább $10$ perc kell az átszálláshoz, leghamarabb **$09:15$-kor** tud továbbindulni.`,
        figure: (
          <TimetableCard
            title="2. szakasz: Székesfehérvár – Balatonfüred"
            headers={['Állomás', 'A vonat', 'B vonat', 'C vonat']}
            rows={[
              ['Székesfehérvár', '09:10', '09:25', '10:10'],
              ['Balatonfüred', '10:05', '10:20', '11:05'],
            ]}
            highlightCol={2}
          />
        ),
      },
      { text: `**2. lépés (csatlakozás kiválasztása):** Az A vonat $09:10$-kor indul (erre csak $5$ perce lenne, nem elég a $10$ perc!). A **B vonat** $09:25$-kor indul ($20$ perc várakozás), és **$10:20$-kor** érkezik Balatonfüredre.` },
      { text: `**3. lépés (teljes utazási idő):** $08:15$-től $10:20$-ig: $08:15 \\to 10:15$ pontosan $2$ óra ($120$ perc), plusz még $5$ perc $= 2$ óra $5$ perc ($125$ perc).` },
    ],
    answer: `a) $10:20$-kor (a B vonattal); b) $2$ óra $5$ perc ($125$ perc).`,
  },
  {
    type: 'example',
    title: 'Kereszttábla összeállítása szöveges adatokból',
    difficulty: 3,
    basedOn: 'Kétváltozós (kereszt)táblázatok és hiányzó cellák',
    levels: HATODIK,
    problem: `Egy $45$ fős nyári táborban minden gyerek pontosan egy délutáni programot választott: túrázást vagy kézművest.
- A táborban $24$ lány van.
- Összesen $27$ gyerek választotta a túrázást.
- A fiúk közül $8$-an mentek kézművesre.
Állítsd össze a kereszttáblát, és add meg, hány lány választotta a túrázást!`,
    steps: [
      { text: `**1. lépés (összegek):** Összesen $45$ gyerek van, ebből $24$ lány, tehát a fiúk száma $45 - 24 = 21$ fő. Túrázó $27$ fő, tehát kézműves $45 - 27 = 18$ fő.` },
      { text: `**2. lépés (fiúk sora):** A $21$ fiúból $8$-an mentek kézművesre, tehát $21 - 8 = 13$ fiú választotta a túrázást.` },
      {
        text: `**3. lépés (lányok sora + ellenőrzés):** Mivel összesen $27$ túrázó van és ebből $13$ fiú, a túrázó lányok száma $27 - 13 = 14$ fő. A kézműves lányok száma $24 - 14 = 10$ fő. Ellenőrzés a kézműves oszlopban: $8 + 10 = 18$. ✓`,
        figure: (
          <TwoWayTableCard
            title="A kész kereszttábla (fő)"
            cornerLabel="Nem / Program"
            colHeaders={['Túrázás', 'Kézműves']}
            rowHeaders={['Fiúk', 'Lányok']}
            cells={[
              [13, 8],
              [14, 10],
            ]}
            rowTotals={[21, 24]}
            colTotals={[27, 18]}
            grandTotal={45}
          />
        ),
      },
    ],
    answer: `$14$ lány választotta a túrázást.`,
  },
  {
    type: 'example',
    title: 'Osztályközös táblázat: biztos és nem eldönthető állítások',
    difficulty: 3,
    basedOn: 'Osztályközös csoportosítás és intervallumhatárok',
    levels: NYOLCADIK,
    problem: `Egy $50$ fős évfolyam kislabdahajítási eredményeit (méterben) az alábbi osztályközös táblázat mutatja. Döntsd el az alábbi állításokról, hogy **biztosan igaz**, **biztosan hamis**, vagy **a táblázatból nem dönthető el**!
a) Legalább $30$ métert $24$ diák dobott.
b) A legnagyobb dobás pontosan $48$ méter volt.
c) A diákok $36\\%$-a dobott $30$ méternél kevesebbet.`,
    figure: (
      <GroupedIntervalsCard
        title="Kislabdahajítás eredményei (N = 50 fő)"
        unit="m"
        ticks={[10, 20, 30, 40, 50]}
        rows={[
          { label: '[10; 20)', count: 6 },
          { label: '[20; 30)', count: 20 },
          { label: '[30; 40)', count: 16 },
          { label: '[40; 50)', count: 8 },
        ]}
      />
    ),
    steps: [
      { text: `**a)** A „legalább $30$ méter” pontosan a $[30; 40)$ és $[40; 50)$ osztályközök uniója ($30$ beleesik a $[30; 40)$-be!). Létszámuk: $16 + 8 = 24$ fő. Tehát az állítás **biztosan igaz**.` },
      { text: `**b)** Csak azt tudjuk, hogy $8$ diák dobott $40$ m és $50$ m között (a $40$-et beleértve), de az egyedi eredményeket az osztályközös táblázat nem tárolja. Lehet, hogy a legnagyobb $43$ m volt, lehet, hogy $48$ m. Tehát **nem dönthető el**.` },
      { text: `**c)** $30$ méternél kevesebbet a $[10; 20)$ és $[20; 30)$ osztályok tagjai dobtak: $6 + 20 = 26$ fő. Ez $\\frac{26}{50} = \\frac{52}{100} = 52\\%$, nem $36\\%$. Tehát az állítás **biztosan hamis**.` },
    ],
    answer: `a) Biztosan igaz; b) Nem dönthető el; c) Biztosan hamis (valójában $52\\%$).`,
  },
  {
    type: 'example',
    title: 'Kereszttábla százalékos feltétellel',
    difficulty: 3,
    basedOn: 'Táblázatos felvételi stratégiák és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Egy $80$ fős nyolcadik évfolyamon a diákok angolul vagy németül tanulnak.
- Az évfolyam $45\\%$-a fiú.
- A lányok $75\\%$-a tanul angolul.
- Összesen $54$-en tanulnak angolul.
Hány fiú tanul németül, és ez a fiúk hány százaléka?`,
    steps: [
      { text: `**1. lépés (fiúk és lányok száma):** Fiúk: $0{,}45 \\cdot 80 = 36$ fő. Lányok: $80 - 36 = 44$ fő.` },
      { text: `**2. lépés (lányok sora):** Angolos lányok: $0{,}75 \\cdot 44 = \\frac{3}{4} \\cdot 44 = 33$ fő. Németes lányok: $44 - 33 = 11$ fő.` },
      { text: `**3. lépés (fiúk sora):** Mivel összesen $54$ angolos van és ebből $33$ lány, az angolos fiúk száma $54 - 33 = 21$ fő. Így a németes fiúk száma $36 - 21 = 15$ fő.` },
      { text: `**4. lépés (százalék a fiúkon belül — vigyázz az alapra!):** Nem a $80$-hoz, hanem a **$36$ fiúhoz** viszonyítunk! $\\frac{15}{36} = \\frac{5}{12} \\approx 41{,}7\\%$. Ellenőrzés a német oszlopban: $15 + 11 = 26$, és $54 + 26 = 80$. ✓` },
    ],
    answer: `$15$ fiú tanul németül, ami a fiúk $\\frac{5}{12}$ része (kb. $41{,}7\\%$-a).`,
  },

  // ── Tipikus hibák ────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Menetrendnél 100 perces órával számol',
    levels: NEGYEDIK,
    wrong: `„A busz $07:45$-kor indul és $08:10$-kor érkezik, tehát $810 - 745 = 65$ percet megy.”`,
    why: `Egy óra csak $60$ perc, nem $100$! A sima kivonás $40$ perccel túl sokat ad minden óraátlépésnél.`,
    right: `Lépcsőzz az egész óráig: $07:45 \\to 08:00$ ($15$ perc), majd $08:00 \\to 08:10$ ($10$ perc), összesen $25$ perc.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a „több mint” és a „legalább” feltételt',
    wrong: `„Hányan szereztek több mint $4$ pontot? Összeadom a $4$-es és $5$-ös gyakoriságát.”`,
    why: `A „több mint $4$” szigorúan nagyobb $4$-nél, tehát a $4$ pontosok **nem** tartoznak bele!`,
    right: `„Több mint $4$” = csak $5$ (és nagyobb); „legalább $4$” = $4$ és nagyobbak együtt.`,
  },
  {
    type: 'mistake',
    title: 'Rossz alapra számolja a százalékot kereszttáblában',
    levels: FELSO,
    wrong: `„A fiúk hány százaléka focizik?” — és elosztja a focizó fiúkat az **egész évfolyam** létszámával.`,
    why: `A kérdés nem az egész évfolyamra, hanem kifejezetten **a fiúkra** kérdezett rá! Ilyenkor a nevező a fiúk sorösszege, nem a főösszeg.`,
    right: `Mindig figyeld, minek a hány százalékát kérik: „a fiúk hány százaléka” $\\implies \\frac{\\text{focizó fiúk}}{\\text{összes fiú}}$.`,
  },
  {
    type: 'mistake',
    title: 'A $[a; b)$ intervallum felső határát rossz sorba teszi',
    levels: NYOLCADIK,
    wrong: `„A $170$ cm-es tanuló a $[160; 170)$ osztályközbe tartozik.”`,
    why: `A gömbölyű zárójel **$)$** azt jelenti, hogy a $170$ már **nincs benne** ebben az osztályban.`,
    right: `A $170$ a $[170; 180)$ osztályközbe tartozik, mert ott áll mellette a szögletes zárójel **$[$**.`,
  },
  {
    type: 'tip',
    title: 'Három másodperces záróellenőrzés',
    body: `Minden táblázatos feladat végén ellenőrizd: (1) a gyakoriságok összege valóban egyenlő-e $N$-nel, (2) kereszttáblánál egyezik-e a sorösszegek és oszlopösszegek összege, (3) relatív gyakoriságoknál $100\\%$ ($1$) lett-e az összeg!`,
  },

  // ── Így jöhet a felvételin ───────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Strigulázás és kirándulási menetrend (4. osztályos mintafeladat)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) A 4.a osztály szavazott, hova menjenek kirándulni. A strigulázó táblázat alapján töltsd ki a hiányzó darabszámokat és az összesen sort!
b) Mennyivel többen szavaztak az Állatkertre, mint a Vadasparkra?
c) Az Állatkertbe induló kisvonat $09:35$-kor indul és $10:15$-kor érkezik meg. Hány percig tart az út?`,
    figure: (
      <TallyChartCard
        title="Osztálykirándulás szavazás"
        categoryHeader="Helyszín"
        tallyHeader="Strigulák"
        countHeader="Szavazat"
        rows={[
          { label: 'Állatkert', tallyCount: 12, countText: '?' },
          { label: 'Vadaspark', tallyCount: 7, countText: '?' },
          { label: 'Kalandpark', tallyCount: 6, countText: '?' },
        ]}
        totalLabel="Összesen"
        totalValue="?"
      />
    ),
    steps: [
      { text: `**a)** Állatkert: $2 \\cdot 5 + 2 = 12$; Vadaspark: $5 + 2 = 7$; Kalandpark: $5 + 1 = 6$. Összesen: $12 + 7 + 6 = 25$ szavazat.` },
      { text: `**b)** Különbség: $12 - 7 = 5$ fővel többen szavaztak az Állatkertre.` },
      { text: `**c)** $09:35 \\to 10:00$: $25$ perc; $10:00 \\to 10:15$: $15$ perc. Összesen: $25 + 15 = 40$ perc.` },
    ],
    answer: `a) $12$, $7$, $6$, összesen $25$; b) $5$ fővel többen; c) $40$ perc.`,
    scoring: [
      `a) 2 pont: 1 pont a három kategória helyes leolvasásáért (12, 7, 6), 1 pont a helyes összegért (25).`,
      `b) 1 pont a helyes különbségért (5).`,
      `c) 2 pont: 1 pont a helyes óraátlépéses gondolatmenetért, 1 pont a 40 perc végeredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Kereszttábla és relatív gyakoriság (6. osztályos mintafeladat)',
    points: 6,
    levels: HATODIK,
    problem: `Egy $50$ fős hatodik évfolyamon a tanulók angol, német vagy spanyol nyelvet tanulnak.
a) Pótold a kereszttábla minden hiányzó celláját!
b) Az évfolyam hány százaléka tanul németül?
c) Mennyivel több lány tanul angolul, mint fiú?`,
    figure: (
      <TwoWayTableCard
        title="Nyelvválasztás a 6. évfolyamon (fő)"
        cornerLabel="Nem / Nyelv"
        colHeaders={['Angol', 'Német', 'Spanyol']}
        rowHeaders={['Fiúk', 'Lányok']}
        cells={[
          [11, '?', 4],
          ['?', 8, 5],
        ]}
        rowTotals={[23, '?']}
        colTotals={[25, '?', '?']}
        grandTotal={50}
      />
    ),
    steps: [
      { text: `**a) Kitöltés sorban:**\n- Fiúk német: $23 - (11 + 4) = 8$ fő.\n- Lányok összesen: $50 - 23 = 27$ fő.\n- Lányok angol: $25 - 11 = 14$ fő (ellenőrzés a lányok sorában: $14 + 8 + 5 = 27$ ✓).\n- Német összesen: $8 + 8 = 16$ fő; Spanyol összesen: $4 + 5 = 9$ fő. Ellenőrzés: $25 + 16 + 9 = 50$. ✓` },
      { text: `**b) Németesek százaléka:** $\\frac{16}{50} = \\frac{32}{100} = 32\\%$.` },
      { text: `**c) Különbség az angolosoknál:** $14 - 11 = 3$ fővel több lány tanul angolul, mint fiú.` },
    ],
    answer: `a) Fiúk német: $8$, lányok angol: $14$, lányok összesen: $27$, német összesen: $16$, spanyol összesen: $9$; b) $32\\%$; c) $3$ fővel több.`,
    scoring: [
      `a) 3 pont: minden két helyesen kitöltött celláért 1 pont (összesen 5 hiányzó cella, hibátlan kitöltés = 3 pont).`,
      `b) 2 pont: 1 pont a 16/50 arányért, 1 pont a 32% átváltásért.`,
      `c) 1 pont a helyes különbségért (3).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Osztályközös táblázat és visszaszámítás (8. osztályos mintafeladat)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy iskolai futóversenyen a nyolcadikosok idejét (másodpercben) osztályközökbe sorolták.
a) Határozd meg az összes versenyző számát ($N$), majd pótold a táblázat hiányzó celláit!
b) Hány versenyző futott **kevesebb mint $15$ másodperc** alatt?
c) Melyik osztályközbe tartozik egy pontosan $16{,}0$ másodperces futás?`,
    figure: (
      <GroupedIntervalsCard
        title="100 m futás eredményei (mp)"
        unit="mp"
        showRelFreq
        rows={[
          { label: '[13; 14)', count: 6, relFreq: '15%' },
          { label: '[14; 15)', count: '?', relFreq: '35%' },
          { label: '[15; 16)', count: 12, relFreq: '?' },
          { label: '[16; 17)', count: '?', relFreq: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**a) Összlétszám ($N$):** A $[13; 14)$ sorból $6$ fő $= 15\\%$ ($0{,}15$). Innen $N = 6 : 0{,}15 = 40$ fő.` },
      { text: `**Hiányzó cellák:**\n- $[14; 15)$ gyakoriság: $0{,}35 \\cdot 40 = 14$ fő.\n- $[15; 16)$ relatív gyakoriság: $\\frac{12}{40} = \\frac{3}{10} = 30\\%$.\n- $[16; 17)$ gyakoriság: $40 - (6 + 14 + 12) = 8$ fő; relatív gyakoriság: $\\frac{8}{40} = 20\\%$ (ellenőrzés: $15\\% + 35\\% + 30\\% + 20\\% = 100\\%$ ✓).` },
      { text: `**b) Kevesebb mint $15$ mp:** a $[13; 14)$ és $[14; 15)$ osztályközök összege: $6 + 14 = 20$ fő.` },
      { text: `**c) Határérték:** a pontosan $16{,}0$ mp a **$[16; 17)$** osztályközbe tartozik (mert a $[15; 16)$-ban a $16$ gömbölyű zárójel mellett áll).` },
    ],
    answer: `a) $N = 40$ fő; $[14; 15)$: $14$ fő; $[15; 16)$: $30\\%$; $[16; 17)$: $8$ fő ($20\\%$); b) $20$ fő; c) $[16; 17)$.`,
    scoring: [
      `a) 4 pont: 1 pont a helyes összlétszámért (40), 1-1 pont a három hiányzó sor/adat helyes kiszámításáért.`,
      `b) 1 pont a 20 fő válaszért.`,
      `c) 1 pont a [16; 17) osztályköz megnevezéséért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha elakadnál valamelyik táblázatnál, menetrendnél vagy osztályköznél, nézd át újra a Tananyag fül összefoglalóját!`,
  },
];
