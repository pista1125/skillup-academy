import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceMeanFigure,
  ModeFrequencyBars,
  RangeAndOutlierLine,
  SortedMedianStrip,
  WeightedMeanTable,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const kozepertekekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a statisztikai jellemzők közül szinte mindig az **átlag**, a **hiányzó adat kiszámítása az átlagból**, a **módusz** és a **terjedelem** kerül elő — gyakran oszlopdiagramhoz vagy táblázathoz kapcsolva. A biztos pontok kulcsa, hogy mindig az **összeg = átlag · darabszám** összefüggésből indulj ki, és gyakorisági táblázatnál a tanulók összlétszámával ossz.`,
    typicalTasks: [
      'Olvasd le az oszlopdiagramról a heti eladásokat, és számítsd ki a napi átlagot!',
      'Négy dolgozat átlaga 4,25. Az első három jegy 4, 3 és 5. Milyen jegy lett a negyedik?',
      'Határozd meg a megadott adatsor móduszát és terjedelmét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin egyetlen táblázathoz vagy adatsorhoz sokszor **több mutatót** is kérdeznek (átlag, medián, módusz, terjedelem), emellett kedvelt feladat a **súlyozott és egyesített átlag**, a **hiányzó adat vagy gyakoriság** visszafejtése, valamint a **kiugró érték** és a **transzformációk** hatása. A legtöbb pontot a rendezés elfelejtésével (medián!) és az átlagok átlagolásával veszítik a vizsgázók.`,
    typicalTasks: [
      'Add meg a gyakorisági táblázatból a jegyek átlagát, mediánját, móduszát és terjedelmét!',
      'A 24 fős 8.a átlaga 3,5, a 16 fős 8.b átlaga 4,5. Mennyi a két osztály egyesített átlaga?',
      'Hogyan változik az átlag, a medián és a terjedelem, ha minden adatot 3-mal megszorozunk és 4-et kivonunk belőle?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Átlag, módusz és terjedelem egy rövid adatsorban',
    difficulty: 1,
    basedOn: 'A számtani átlag: képlet és kiegyenlítés',
    problem: `Egy kosárlabdázó 5 egymást követő meccsen ennyi pontot dobott: $6; 8; 8; 10; 13$. Határozd meg a pontszámok **átlagát**, **móduszát** és **terjedelmét**!`,
    steps: [
      {
        text: `**Átlag:** adjuk össze az 5 adatot, majd osszuk el $5$-tel:
$$
\\frac{6 + 8 + 8 + 10 + 13}{5} = \\frac{45}{5} = \\mathbf{9}
$$`,
      },
      {
        text: `**Módusz:** a $8$-as kétszer szerepel, minden más szám csak egyszer, így a leggyakoribb érték a **$8$**.`,
      },
      {
        text: `**Terjedelem:** a legnagyobb adat $13$, a legkisebb $6$, ezért:
$$
T = 13 - 6 = \\mathbf{7}
$$`,
      },
    ],
    answer: `Átlag: 9 pont; módusz: 8 pont; terjedelem: 7 pont.`,
  },
  {
    type: 'example',
    title: 'Napi olvasott oldalak átlaga oszlopdiagramból',
    difficulty: 1,
    basedOn: 'Átlag leolvasása táblázatból és diagramból',
    problem: `Az oszlopdiagram azt mutatja, hány oldalt olvasott Anna hétfőtől péntekig egy regényből. Hány oldalt olvasott naponta átlagosan?`,
    figure: (
      <BalanceMeanFigure
        items={[
          { label: 'Hétfő', value: 14 },
          { label: 'Kedd', value: 22 },
          { label: 'Szerda', value: 18 },
          { label: 'Csüt.', value: 26 },
          { label: 'Péntek', value: 20 },
        ]}
        title="Anna napi olvasása (oldalszám)"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Olvassuk le az 5 oszlop értékét és adjuk össze őket:
$$
14 + 22 + 18 + 26 + 20 = 100 \\text{ oldal}
$$`,
      },
      {
        text: `Osszuk el a napok számával ($5$):
$$
100 : 5 = \\mathbf{20} \\text{ oldal}
$$
*Gyors ellenőrzés kiegyenlítéssel:* a $20$-tól való eltérések $-6; +2; -2; +6; 0$, összegük pontosan $0$. ✓`,
        figure: (
          <BalanceMeanFigure
            items={[
              { label: 'Hétfő', value: 14 },
              { label: 'Kedd', value: 22 },
              { label: 'Szerda', value: 18 },
              { label: 'Csüt.', value: 26 },
              { label: 'Péntek', value: 20 },
            ]}
            mean={20}
            showBalanceDiffs
            maxWidth={410}
          />
        ),
      },
    ],
    answer: `Anna naponta átlagosan 20 oldalt olvasott.`,
  },
  {
    type: 'example',
    title: 'Többmóduszú adatsor gyakorisági oszlopokról',
    difficulty: 1,
    basedOn: 'A módusz: a leggyakoribb érték',
    problem: `Egy röpdolgozat maximális pontszáma $10$ volt. A diagram a tanulók által elért pontszámok gyakoriságát mutatja. Mi az adatsor módusza, és hányan írták meg a dolgozatot?`,
    figure: (
      <ModeFrequencyBars
        items={[
          { label: '6', count: 2 },
          { label: '7', count: 5 },
          { label: '8', count: 3 },
          { label: '9', count: 5 },
          { label: '10', count: 1 },
        ]}
        highlightModes={false}
        title="Röpdolgozat pontszámainak eloszlása"
        xAxisLabel="Elért pontszám"
        yAxisLabel="fő"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Keressük meg a **legmagasabb oszlopo(ka)t**: a $7$ pontos és a $9$ pontos oszlop is egyaránt $5$ fő magas. Holtverseny van, ezért az adatsornak **két módusza** van: a **$7$** és a **$9$** (vigyázat: nem az $5$, mert az a darabszám!).`,
      },
      {
        text: `A dolgozatot író tanulók összlétszáma a gyakoriságok összege:
$$
2 + 5 + 3 + 5 + 1 = \\mathbf{16} \\text{ fő}
$$`,
      },
    ],
    answer: `Két módusz van: 7 pont és 9 pont; összesen 16 tanuló írta meg a dolgozatot.`,
  },
  {
    type: 'example',
    title: 'Medián páratlan és páros elemszámnál',
    difficulty: 1,
    basedOn: 'A medián: a középső adat (páratlan és páros elemszám)',
    levels: NYOLCADIK,
    problem: `Határozd meg az alábbi két adatsor mediánját!
a) $15; 7; 11; 4; 9$
b) $18; 6; 10; 14; 8; 12$`,
    steps: [
      {
        text: `**a)** Először **rendezzük növekvő sorba**: $4; 7; 9; 11; 15$.
Öt adat van (páratlan), ezért a $\\frac{5 + 1}{2} = 3.$ elem a medián: **$9$**.`,
        figure: <SortedMedianStrip values={[4, 7, 9, 11, 15]} medianLabel="medián = 9 (3. elem)" maxWidth={400} />,
      },
      {
        text: `**b)** Rendezzük növekvő sorba: $6; 8; 10; 12; 14; 18$.
Hat adat van (páros), ezért a $3.$ és a $4.$ elem ($10$ és $12$) számtani átlaga a medián:
$$
\\frac{10 + 12}{2} = \\mathbf{11}
$$`,
        figure: (
          <SortedMedianStrip
            values={[6, 8, 10, 12, 14, 18]}
            medianLabel="medián = (10 + 12) : 2 = 11"
            maxWidth={400}
          />
        ),
      },
    ],
    answer: `a) medián = 9; b) medián = 11.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hiányzó pontszám visszafejtése az átlagból',
    difficulty: 2,
    basedOn: 'Hiányzó adat kiszámítása az átlagból',
    problem: `Egy négyfordulós kvízversenyen Bence célja a $23$ pontos átlag. Az első három fordulóban $24$, $19$ és $27$ pontot szerzett. Hány pontot kell elérnie a $4.$ fordulóban?`,
    figure: (
      <BalanceMeanFigure
        items={[
          { label: '1. ford.', value: 24 },
          { label: '2. ford.', value: 19 },
          { label: '3. ford.', value: 27 },
          { label: '4. ford.', value: null, placeholderHeight: 22 },
        ]}
        mean={23}
        maxValue={30}
        title="4 forduló célátlaga 23 pont"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Számoljuk ki, mennyi kell legyen a **4 forduló összpontszáma**:
$$
4 \\cdot 23 = 92 \\text{ pont}
$$`,
      },
      {
        text: `Adjuk össze az első három forduló ismert pontszámait:
$$
24 + 19 + 27 = 70 \\text{ pont}
$$`,
      },
      {
        text: `A negyedik fordulóban hiányzó pontszám:
$$
92 - 70 = \\mathbf{22} \\text{ pont}
$$
*Ellenőrzés:* $(24 + 19 + 27 + 22) : 4 = 92 : 4 = 23$. ✓`,
      },
    ],
    answer: `Bencének 22 pontot kell elérnie a 4. fordulóban.`,
  },
  {
    type: 'example',
    title: 'Átlag gyakorisági táblázatból (6. osztály)',
    difficulty: 2,
    basedOn: 'Átlag leolvasása táblázatból és diagramból',
    levels: HATODIK,
    problem: `Egy $20$ fős hatodik osztályban megkérdezték, ki hány könyvet olvasott el a nyári szünetben. Számítsd ki az osztályátlagot a táblázat alapján!`,
    figure: (
      <WeightedMeanTable
        headers={['Könyvek száma', 'Tanulók (fő)']}
        rows={[
          { value: '1', frequency: '2' },
          { value: '2', frequency: '5' },
          { value: '3', frequency: '6' },
          { value: '4', frequency: '7' },
        ]}
        totalFrequency="20 fő"
        showProductCol={false}
        title="Nyáron elolvasott könyvek száma"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `Számoljuk ki, hány könyvet olvastak el az egyes csoportok összesen (érték $\\cdot$ darabszám):
- $1 \\cdot 2 = 2$ könyv
- $2 \\cdot 5 = 10$ könyv
- $3 \\cdot 6 = 18$ könyv
- $4 \\cdot 7 = 28$ könyv`,
      },
      {
        text: `Adjuk össze az összes elolvasott könyvet:
$$
2 + 10 + 18 + 28 = 58 \\text{ könyv}
$$`,
      },
      {
        text: `Osszuk el az összes tanuló számával ($20$-szal — vigyázat, nem $4$-gyel!):
$$
58 : 20 = \\mathbf{2{,}9} \\text{ könyv/fő}
$$`,
      },
    ],
    answer: `A tanulók átlagosan 2,9 könyvet olvastak el a nyáron.`,
  },
  {
    type: 'example',
    title: 'Terjedelem negatív számokkal és szélsőérték keresése',
    difficulty: 2,
    basedOn: 'A terjedelem: a szóródás legegyszerűbb mérőszáma',
    problem: `a) Egy téli héten a reggeli hőmérsékletek: $-6\\,^\\circ\\text{C}; -2\\,^\\circ\\text{C}; 1\\,^\\circ\\text{C}; 4\\,^\\circ\\text{C}; 7\\,^\\circ\\text{C}$. Mennyi a terjedelem?
b) Egy másik adatsor legkisebb eleme $-5$, a terjedelme pedig $14$. Mennyi a legnagyobb eleme?`,
    steps: [
      {
        text: `**a)** A legnagyobb érték $+7$, a legkisebb $-6$. A kettő különbsége:
$$
T = 7 - (-6) = 7 + 6 = \\mathbf{13\\,^\\circ\\text{C}}
$$`,
      },
      {
        text: `**b)** Mivel $T = \\max - \\min$, innen $\\max = \\min + T$:
$$
\\max = -5 + 14 = \\mathbf{9}
$$
*Ellenőrzés:* $9 - (-5) = 14$. ✓`,
      },
    ],
    answer: `a) 13 °C; b) 9.`,
  },
  {
    type: 'example',
    title: 'Átlag, medián és módusz gyakorisági táblázatból',
    difficulty: 2,
    basedOn: 'Súlyozott átlag és gyakorisági táblázat',
    levels: NYOLCADIK,
    problem: `Egy $25$ fős osztály matekdolgozatának jegyeit az alábbi táblázat foglalja össze. Határozd meg az **átlagot**, a **mediánt** és a **móduszt**!`,
    figure: (
      <WeightedMeanTable
        headers={['Osztályzat', 'Tanulók (fő)', 'Szorzat']}
        rows={[
          { value: '2', frequency: '3', product: '6' },
          { value: '3', frequency: '6', product: '18' },
          { value: '4', frequency: '10', product: '40', highlight: true },
          { value: '5', frequency: '6', product: '30' },
        ]}
        totalFrequency="25"
        totalProduct="94"
        title="25 fős osztály dolgozatjegyei"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**Súlyozott átlag:** a szorzatok összege $6 + 18 + 40 + 30 = 94$, a létszám $3 + 6 + 10 + 6 = 25$:
$$
\\bar{x} = \\frac{94}{25} = \\mathbf{3{,}76}
$$`,
      },
      {
        text: `**Medián:** $25$ adatnál (páratlan) a $\\frac{25 + 1}{2} = 13.$ rendezett adat a medián. Nézzük a sorszámokat:
- 2-es: $1$–$3.$ hely ($3$ fő)
- 3-as: $4$–$9.$ hely ($+6 = 9$ fő)
- 4-es: $10$–$19.$ hely ($+10 = 19$ fő)

A $13.$ adat a $10$–$19.$ sávba esik, tehát a medián **$4$**.`,
      },
      {
        text: `**Módusz:** a legtöbben ($10$ fő) $4$-est kaptak, így a módusz is **$4$**.`,
      },
    ],
    answer: `Átlag: 3,76; medián: 4; módusz: 4.`,
  },
  {
    type: 'example',
    title: 'Két osztály egyesített átlaga',
    difficulty: 2,
    basedOn: 'Két csoport egyesített átlaga',
    levels: NYOLCADIK,
    problem: `A $24$ fős 8.a osztály történelem dolgozatának átlaga $3{,}5$, a $16$ fős 8.b osztály átlaga pedig $4{,}5$ lett. Mennyi a két osztály **egyesített átlaga**?`,
    steps: [
      {
        text: `Számoljuk ki mindkét osztály jegyeinek **összegét** külön-külön:
- 8.a összege: $S_1 = 24 \\cdot 3{,}5 = 84$
- 8.b összege: $S_2 = 16 \\cdot 4{,}5 = 72$`,
      },
      {
        text: `Adjuk össze a két összeget és a két létszámot:
- Összes jegy összege: $84 + 72 = 156$
- Összlétszám: $24 + 16 = 40$ fő`,
      },
      {
        text: `Az egyesített átlag:
$$
\\bar{x}_{\\text{össz}} = \\frac{156}{40} = \\mathbf{3{,}9}
$$
*Józan ész ellenőrzés:* a $3{,}9$ valóban a nagyobb létszámú 8.a ($3{,}5$) felé húz a sima $4{,}0$ középértékhez képest! ✓`,
      },
    ],
    answer: `A két osztály egyesített átlaga 3,9.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Két új tag csatlakozása és az átlag változása',
    difficulty: 3,
    basedOn: 'Hiányzó adat kiszámítása az átlagból',
    levels: HATODIK,
    problem: `Egy $4$ fős baráti társaság átlagos életkora $11$ év. Csatlakozik hozzájuk két új gyerek, így a $6$ fős csapat átlagéletkora $12$ évre nő. Hány éves a két új gyerek, ha az egyik $2$ évvel idősebb a másiknál?`,
    steps: [
      {
        text: `A $4$ régi gyerek életkorának összege:
$$
4 \\cdot 11 = 44 \\text{ év}
$$`,
      },
      {
        text: `A $6$ gyerek életkorának összege az új átlag alapján:
$$
6 \\cdot 12 = 72 \\text{ év}
$$`,
      },
      {
        text: `A két új gyerek életkorának összege a különbség:
$$
72 - 44 = 28 \\text{ év}
$$
Mivel $2$ év a korkülönbségük: a kisebb $(28 - 2) : 2 = \\mathbf{13}$ éves, a nagyobb $13 + 2 = \\mathbf{15}$ éves.
*Ellenőrzés:* $(44 + 13 + 15) : 6 = 72 : 6 = 12$. ✓`,
      },
    ],
    answer: `A két új gyerek 13 és 15 éves.`,
  },
  {
    type: 'example',
    title: 'Öt adat megkeresése átlag, medián, módusz és terjedelem alapján',
    difficulty: 3,
    basedOn: 'A medián: a középső adat (páratlan és páros elemszám)',
    levels: NYOLCADIK,
    problem: `Öt pozitív egész számról a következőket tudjuk:
- az átlaguk $7$,
- a mediánjuk $6$,
- az egyetlen móduszuk $6$, és az adatsorban **pontosan két** egyforma szám van,
- a terjedelmük $5$.

Melyik ez az öt szám?`,
    steps: [
      {
        text: `Írjuk fel az $5$ számot növekvő sorban: $a \\le b \\le c \\le d \\le e$.
- Az átlag $7$, tehát az összegük: $a + b + c + d + e = 5 \\cdot 7 = 35$.
- A medián a középső elem, tehát $c = 6$.`,
      },
      {
        text: `A módusz a $6$, és pontosan két egyforma szám van, ezért a $6$ **pontosan kétszer** szerepel, minden más szám pedig egyszer. A két $6$-os egymás mellett áll a rendezett sorban: vagy $b = c = 6$, vagy $c = d = 6$.`,
      },
      {
        text: `Próbáljuk meg $b = c = 6$-tal ($a < 6 < d < e$), és használjuk fel, hogy $e - a = 5 \\implies e = a + 5$:
- Ha $a = 5$, akkor $e = 10$. Az összegből: $5 + 6 + 6 + d + 10 = 35 \\implies d = \\mathbf{8}$.
  A sor: $5; 6; 6; 8; 10$ — minden feltétel teljesül! ✓
- Ha $a \\le 4$, akkor $e \\le 9$, így $d \\le 8$, tehát az összeg legfeljebb $4 + 6 + 6 + 8 + 9 = 33 < 35$ (nem elég!).
- Ha $c = d = 6$ lenne, akkor $a < b < 6$, tehát $a \\le 4$ és $e = a + 5 \\le 9$, így az összeg legfeljebb $4 + 5 + 6 + 6 + 9 = 30 < 35$ (ez sem elég!).`,
      },
    ],
    answer: `Az öt szám egyértelműen: 5; 6; 6; 8; 10.`,
  },
  {
    type: 'example',
    title: 'Hiányzó gyakoriság meghatározása súlyozott átlagból',
    difficulty: 3,
    basedOn: 'Súlyozott átlag és gyakorisági táblázat',
    levels: NYOLCADIK,
    problem: `Egy dolgozat eredményei: $2$-est $2$ fő, $3$-ast $5$ fő, $4$-est $x$ fő, $5$-öst $3$ fő kapott. Az osztályátlag pontosan $3{,}7$ lett. Hányan kaptak $4$-est?`,
    steps: [
      {
        text: `Fejezzük ki a tanulók összlétszámát és a jegyek összegét $x$-szel:
- Összlétszám: $2 + 5 + x + 3 = 10 + x$
- Jegyek összege: $2 \\cdot 2 + 3 \\cdot 5 + 4 \\cdot x + 5 \\cdot 3 = 4 + 15 + 4x + 15 = 34 + 4x$`,
      },
      {
        text: `Írjuk fel a súlyozott átlag egyenletét:
$$
\\frac{34 + 4x}{10 + x} = 3{,}7
$$
Szorozzunk mindkét oldalt $(10 + x)$-szel:
$$
34 + 4x = 3{,}7 \\cdot (10 + x) = 37 + 3{,}7x
$$`,
      },
      {
        text: `Rendezzük az egyenletet:
$$
0{,}3x = 3 \\implies x = \\mathbf{10}
$$
*Ellenőrzés:* $(34 + 40) : (10 + 10) = 74 : 20 = 3{,}7$. ✓`,
      },
    ],
    answer: `10 tanuló kapott 4-est.`,
  },
  {
    type: 'example',
    title: 'Transzformációk és új adat hatása a középértékekre',
    difficulty: 3,
    basedOn: 'Új adat és minden adat változásának hatása',
    levels: NYOLCADIK,
    problem: `Egy $7$ elemű adatsor átlaga $12$, mediánja $10$, terjedelme $9$.
a) Minden adatot megszorzunk $3$-mal, majd mindegyikből kivonunk $4$-et. Mennyi lesz az új átlag, medián és terjedelem?
b) Az eredeti $7$ adat mellé felveszünk egy $8.$ adatot, a $20$-at. Mennyi lesz az új átlag?`,
    steps: [
      {
        text: `**a)** A szorzás ($\\cdot 3$) **minden** mutatót (a terjedelmet is!) $3$-szorosára változtat; a kivonás ($-4$) az átlagot és a mediánt csökkenti $4$-gyel, de a terjedelmet **nem** változtatja meg:
- Új átlag: $3 \\cdot 12 - 4 = \\mathbf{32}$
- Új medián: $3 \\cdot 10 - 4 = \\mathbf{26}$
- Új terjedelem: $3 \\cdot 9 = \\mathbf{27}$`,
      },
      {
        text: `**b)** Az eredeti $7$ adat összege $7 \\cdot 12 = 84$. A $20$ hozzáadásával a $8$ adat összege $84 + 20 = 104$, tehát az új átlag:
$$
\\frac{104}{8} = \\mathbf{13}
$$`,
      },
    ],
    answer: `a) új átlag: 32, új medián: 26, új terjedelem: 27; b) új átlag: 13.`,
  },
  {
    type: 'example',
    title: 'Kiugró érték elemzése: melyik középérték torzul?',
    difficulty: 3,
    basedOn: 'Kiugró érték: melyik középérték mit mutat?',
    levels: NYOLCADIK,
    problem: `Hat tanuló egy nap ennyi percet töltött telefonozással: $40; 45; 50; 50; 55; 180$.
a) Számítsd ki az átlagot, a mediánt, a móduszt és a terjedelmet!
b) Mennyivel változik az átlag és a medián, ha a $180$ perces kiugró értéket elhagyjuk?`,
    figure: (
      <RangeAndOutlierLine
        values={[40, 45, 50, 50, 55, 180]}
        minTick={30}
        maxTick={190}
        tickStep={20}
        showRange
        meanValue={70}
        medianValue={50}
        outlierValue={180}
        title="Napi képernyőidő (perc) — kiugró értékkel"
        maxWidth={420}
      />
    ),
    steps: [
      {
        text: `**a)** A $6$ rendezett adatból:
- Átlag: $(40 + 45 + 50 + 50 + 55 + 180) : 6 = 420 : 6 = \\mathbf{70}$ perc
- Medián (3. és 4. elem átlaga): $(50 + 50) : 2 = \\mathbf{50}$ perc
- Módusz: **$50$** perc
- Terjedelem: $180 - 40 = \\mathbf{140}$ perc`,
      },
      {
        text: `**b)** A $180$-as kiugró adat elhagyása után a maradék $5$ adat: $40; 45; 50; 50; 55$.
- Új átlag: $240 : 5 = \\mathbf{48}$ perc ($22$ perccel csökkent!).
- Új medián (3. elem): **$50$** perc (**egyáltalán nem változott!**).`,
      },
    ],
    answer: `a) átlag: 70 perc, medián: 50 perc, módusz: 50 perc, terjedelem: 140 perc; b) az átlag 22 perccel csökken (48 percre), a medián változatlan marad (50 perc).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A gyakorisági táblázatban a sorok számával oszt',
    wrong: `„A táblázatban 4-féle jegy van (2, 3, 4, 5), ezért az átlag $(2 + 3 + 4 + 5) : 4 = 3{,}5$.”`,
    why: `A különböző jegyeket nem ugyanannyian kapták! A sima átlaguk figyelmen kívül hagyja a létszámokat.`,
    right: `Mindig a **szorzatok összegét** oszd el az **összlétszámmal**: $\\frac{\\sum x_i \\cdot f_i}{\\sum f_i}$.`,
  },
  {
    type: 'mistake',
    title: 'A módusznál a darabszámot írja be az érték helyett',
    wrong: `„A 4-es jegyből van a legtöbb, 10 darab, tehát a módusz $10$.”`,
    why: `A $10$ a **gyakoriság**, nem maga a jegy! A módusz az adatsorban szereplő értékek egyike.`,
    right: `A módusz **$4$** (a leggyakoribb jegy), a gyakorisága $10$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Rendezés nélkül választ mediánt',
    wrong: `„A $9; 2; 15; 4; 7$ adatsor középső eleme a $15$, tehát a medián $15$.”`,
    why: `A $15$ a legnagyobb adat — nyilván nem állhat a sor közepén! Mediánhoz **mindig** kötelező a növekvő (vagy csökkenő) rendezés.`,
    right: `Rendezve: $2; 4; 7; 9; 15$, tehát a medián **$7$**.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Két eltérő létszámú csoport átlagát simán átlagolja',
    wrong: `„A 10 fős csoport átlaga $4$, a 30 fősé $6$, tehát együtt $(4 + 6) : 2 = 5$.”`,
    why: `A $30$ fős csoport háromszor akkora súllyal számít, mint a $10$ fős!`,
    right: `Közös átlag: $(10 \\cdot 4 + 30 \\cdot 6) : (10 + 30) = 220 : 40 = \\mathbf{5{,}5}$.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Pontverseny átlaga, módusza, terjedelme és hiányzó adata (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Egy hatodikos csapat az első négy fordulóban a következő pontszámokat szerezte egy logikai versenyen: $16; 20; 16; 24$.
a) Határozd meg a négy pontszám **átlagát**, **móduszát** és **terjedelmét**!
b) Hány pontot kell szerezniük az $5.$ fordulóban ahhoz, hogy az öt forduló átlaga pontosan $20$ pont legyen?
c) Egy másik csapat $5$ fordulóban $18$ pontos átlagot ért el, de a verseny végén törölték a legrosszabb, $10$ pontos fordulójukat. Mennyi lett a megmaradó $4$ forduló átlaga?`,
    steps: [
      {
        text: `**a)**
- Összeg: $16 + 20 + 16 + 24 = 76$, átlag: $76 : 4 = \\mathbf{19}$ pont.
- Módusz: a $16$ kétszer szerepel, a többi egyszer $\\implies$ módusz $= \\mathbf{16}$ pont.
- Terjedelem: $24 - 16 = \\mathbf{8}$ pont.`,
      },
      {
        text: `**b)** Az $5$ forduló kívánt összpontszáma: $5 \\cdot 20 = 100$ pont.
Az első négy forduló összege $76$ pont, tehát az $5.$ fordulóban:
$$
100 - 76 = \\mathbf{24} \\text{ pont}
$$`,
      },
      {
        text: `**c)** A másik csapat $5$ fordulójának összpontszáma: $5 \\cdot 18 = 90$ pont.
A $10$ pontos forduló törlése után $90 - 10 = 80$ pont marad $4$ fordulóra, így az új átlag:
$$
80 : 4 = \\mathbf{20} \\text{ pont}
$$`,
      },
    ],
    answer: `a) átlag: 19 pont, módusz: 16 pont, terjedelem: 8 pont; b) 24 pont; c) 20 pont.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes átlagért (19), 1 pont a módusz (16) és terjedelem (8) együttes helyes megadásáért.`,
      `b) 1 pont: a 100 − 76 = 24 pont levezetéséért és megadásáért.`,
      `c) 2 pont: 1 pont az összpontszám kiszámításáért és a 10 levonásáért (80), 1 pont a 4-gyel való osztásért (20 pont).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Gyakorisági táblázat, egyesített átlag és javítás (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `A $20$ fős 8.a osztály matematika témazárójának osztályzatait a táblázat mutatja:
| Osztályzat | 1 | 2 | 3 | 4 | 5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Tanulók száma (fő) | 1 | 3 | 5 | 7 | 4 |

a) Határozd meg a 8.a osztály jegyeinek **átlagát**, **mediánját**, **móduszát** és **terjedelmét**!
b) A párhuzamos, $30$ fős 8.b osztályban ugyanennek a témazárónak az átlaga $4{,}0$ lett. Mennyi a két osztály ($50$ tanuló) **egyesített átlaga**?
c) Az 1-est kapó 8.a-s tanuló újraírhatja a dolgozatot. Legalább hányasra kell kijavítania ahhoz, hogy a 8.a átlaga elérje a $3{,}65$-öt?`,
    steps: [
      {
        text: `**a)**
- Összlétszám: $1 + 3 + 5 + 7 + 4 = 20$ fő.
- Jegyek összege: $1 \\cdot 1 + 2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 7 + 5 \\cdot 4 = 1 + 6 + 15 + 28 + 20 = 70$.
- **Átlag:** $70 : 20 = \\mathbf{3{,}5}$.
- **Medián:** $20$ adatnál a $10.$ és a $11.$ adat átlaga. Halmozva: 1-es ($1.$), 2-es ($2$–$4.$), 3-as ($5$–$9.$), 4-es ($10$–$16.$). Mind a $10.$, mind a $11.$ adat $4$-es $\\implies$ medián $= \\mathbf{4}$.
- **Módusz:** legtöbben ($7$ fő) $4$-est kaptak $\\implies$ módusz $= \\mathbf{4}$.
- **Terjedelem:** $5 - 1 = \\mathbf{4}$.`,
      },
      {
        text: `**b)** A 8.a jegyeinek összege $70$, a 8.b jegyeinek összege $30 \\cdot 4{,}0 = 120$.
Egyesített átlag:
$$
\\frac{70 + 120}{20 + 30} = \\frac{190}{50} = \\mathbf{3{,}8}
$$`,
      },
      {
        text: `**c)** A $3{,}65$-ös átlaghoz szükséges jegyösszeg $20$ főre:
$$
20 \\cdot 3{,}65 = 73
$$
A jelenlegi összeg $70$, tehát az $1$-es jegynek legalább $73 - 70 = 3$-mal kell nőnie: $1 + 3 = \\mathbf{4}$. Vagyis legalább **$4$-esre** kell kijavítania a dolgozatot.`,
      },
    ],
    answer: `a) átlag: 3,5; medián: 4; módusz: 4; terjedelem: 4; b) 3,8; c) legalább 4-esre.`,
    scoring: [
      `a) 3 pont: 1 pont a helyes átlagért (3,5), 1 pont a mediánért (4), 1 pont a módusz (4) és terjedelem (4) együttes megadásáért.`,
      `b) 2 pont: 1 pont a két osztály összegének felírásáért (70 + 120 = 190), 1 pont az egyesített átlagért (3,8).`,
      `c) 1 pont: a 20 · 3,65 = 73 kiszámításáért és a „legalább 4-es” válaszért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bizonytalan vagy valamelyik fogalomban vagy képletben, nézd át újra a Tananyag fül ábráit és összefoglalóját!`,
  },
];
