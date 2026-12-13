import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ChartSelectionMapFigure,
  CumulativeOgiveFigure,
  FrequencyBarChartFigure,
  GroupedDataIntervalsFigure,
  GroupedStackedBarFigure,
  HistogramDensityFigure,
  LineChartTimeSeriesFigure,
  PieChartAnglesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.1 Adatok rendezése és ábrázolása – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const adatokDiagramokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Az **adatok rendezése és ábrázolása** a középszintű matematika érettségi egyik legbiztosabb pontforrása: szinte minden évben megjelenik az I. részben egy **gyakorisági táblázat kitöltése**, egy **kördiagram középponti szögének kiszámítása**, vagy egy **oszlop- illetve vonaldiagram leolvasása**. A II. részben gyakran kapcsolódik statisztikai mutatókhoz (átlag, medián, módusz) és valószínűségszámításhoz is, ahol az adatok elsőként **osztályba sorolt táblázatban** vagy **diagramon** jelennek meg.`,
    typicalTasks: [
      'Egy $25$ fős osztály dolgozatjegyeiből készíts gyakorisági és relatív gyakorisági táblázatot, majd rajzolj oszlopdiagramot!',
      'Egy kördiagramon a kerékpárral iskolába járók körcikkének középponti szöge $72^\\circ$. Hány százaléka jár kerékpárral az iskolába, és hány fő ez $300$ diák esetén?',
      'Olvasd le egy idősoros vonaldiagramról a legnagyobb növekedés időszakát, a szélsőértékeket és a százalékos változást!',
      'Sorolj osztályközökbe $20$ megadott mérési adatot a $[150; 160), [160; 170), \\dots$ beosztás szerint, és határozd meg az osztályközepeket!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű diagramok készítése és olvasása mellett két kiemelt elvárás jelenik meg: a **hisztogram** (különösen **egyenlőtlen osztályszélességek** esetén, ahol a téglalapok **területe** arányos a gyakorisággal, a magasság pedig a **gyakorisági sűrűség**), valamint a **megfelelő diagramtípus kiválasztása és szakmai indoklása** az adattípus és a vizsgált kérdés alapján. Emellett az **ogiva** (kumulált gyakorisági poligon) és a **kontingenciatáblázatok** olvasása is rendszeresen visszaköszön a komplex statisztikai feladatokban.`,
    typicalTasks: [
      'Készíts hisztogramot egyenlőtlen szélességű osztályközökhöz a gyakorisági sűrűségek ($s_i = f_i / h_i$) kiszámításával, vagy olvass le hiányzó gyakoriságokat a téglalapok területéből!',
      'Ábrázold az osztályba sorolt adatok kumulált relatív gyakoriságát ogiván, és becsüld meg róla a mediánt és a kvartiliseket!',
      'Indokold meg, hogy adott statisztikai adatállományhoz és kérdéshez miért a hisztogram, a kördiagram, a vonaldiagram vagy a pontdiagram a legmegfelelőbb!',
      'Elemezz egy félrevezető (pl. nem $0$-tól induló tengelyű vagy területarányt torzító) diagramot, és mutasd meg, milyen hibás következtetéshez vezet!',
    ],
  },
  {
    type: 'text',
    body: `A statisztika kiindulópontja mindig valamilyen **nyers adathalmaz**: mérések, kérdőívek válaszai, dolgozatjegyek, hőmérsékleti adatok. Egy rendezetlen számsorból nehéz átlátni a lényeget — ezért először **táblázatba rendezzük**, majd **diagramon ábrázoljuk** az adatokat. A jól megválasztott táblázat és grafikon azonnal láthatóvá teszi az eloszlás alakját, a jellemző értékeket és a kiugró adatokat.`,
  },

  // ── 1. Alapsokaság, minta és statisztikai változók típusai ───
  { type: 'section', title: 'Alapsokaság, minta és statisztikai változók típusai' },
  {
    type: 'definition',
    term: 'Alapsokaság, minta és statisztikai ismérv',
    body: `- **Alapsokaság (populáció):** mindazon egyedek (emberek, tárgyak, események) összessége, amelyekre a statisztikai vizsgálatunk vonatkozik (pl. egy ország összes érettségizője).
- **Minta:** az alapsokaságból kiválasztott részhalmaz, amelyen ténylegesen elvégezzük a méréseket. A minta elemszámát **$n$**-nel jelöljük (**mintanagyság**). Ha a minta jól tükrözi az alapsokaság összetételét, **reprezentatív mintáról** beszélünk.
- **Statisztikai ismérv (változó):** az a tulajdonság, amelyet az egyes elemeken megfigyelünk vagy megmérünk (pl. hajszín, osztályzat, testmagasság).`,
  },
  {
    type: 'rule',
    title: 'A statisztikai változók osztályozása',
    body: `A változó típusa alapvetően meghatározza, hogy milyen táblázatot és diagramot érdemes készíteni:

| Változó típusa | Altípus | Jellemzője | Példák |
| :--- | :--- | :--- | :--- |
| **Minőségi (kategóriás)** | Nominális (névleges) | Nincs természetes sorrend a kategóriák között | vércsoport, közlekedési eszköz, kedvenc sport |
| **Minőségi (kategóriás)** | Ordinális (sorrendi) | Van természetes sorrend, de a különbségek nem számszerűek | elégedettségi fokozat (1–5), helyezés, ruhaméret (S–XL) |
| **Mennyiségi (számszerű)** | **Diszkrét** | Számlálással kapható, elkülönülő (többnyire egész) értékek | testvérek száma, eladott jegyek száma, hibák száma |
| **Mennyiségi (számszerű)** | **Folytonos** | Méréssel kapható, egy intervallum bármely értékét felveheti | testmagasság, időtartam, tömeg, hőmérséklet |`,
  },
  {
    type: 'tip',
    title: 'Hogyan különböztesd meg a diszkrét és a folytonos változót?',
    body: `Tedd fel a kérdést: **megszámoljuk** vagy **megmérjük**? Amihez számolás kell (darabszám, fő, gólok száma), az **diszkrét**. Amihez mérőeszköz kell (vonalzó, stopper, mérleg, hőmérő), az **folytonos** — még akkor is, ha a gyakorlatban egész centiméterre vagy tizedmásodpercre kerekítve jegyezzük fel!`,
  },

  // ── 2. Gyakorisági és relatív gyakorisági táblázat ───────────
  { type: 'section', title: 'Gyakorisági és relatív gyakorisági táblázat' },
  {
    type: 'definition',
    term: 'Gyakoriság, relatív gyakoriság és kumulált gyakoriság',
    body: `Legyen egy $n$ elemű mintában a különböző adatok (vagy kategóriák) sorrendben $x_1, x_2, \\dots, x_k$.
- **Gyakoriság ($f_i$):** megmutatja, hányszor fordul elő az $x_i$ érték a mintában (darabszám).
- **Relatív gyakoriság ($g_i$):** az $x_i$ érték aránya az összes adathoz viszonyítva:
$$
g_i = \\frac{f_i}{n} \\qquad (0 \\le g_i \\le 1).
$$
- **Százalékos gyakoriság ($p_i$):** a relatív gyakoriság százalékban kifejezve: $p_i = g_i \\cdot 100\\%$.
- **Kumulált (összegzett) gyakoriság ($F_i$):** az $x_i$ értéknél kisebb vagy azzal egyenlő adatok együttes száma ($F_i = f_1 + f_2 + \\dots + f_i$). Hasonlóan a **kumulált relatív gyakoriság** $G_i = \\frac{F_i}{n}$.`,
  },
  {
    type: 'rule',
    title: 'Alapvető összefüggések és ellenőrzési szabályok',
    body: `Minden helyesen kitöltött gyakorisági táblázatban teljesülnek az alábbi azonosságok:
1. A gyakoriságok összege a mintanagyság:
$$
\\sum_{i=1}^{k} f_i = f_1 + f_2 + \\dots + f_k = n.
$$
2. A relatív gyakoriságok összege pontosan $1$ (százalékban $100\\%$):
$$
\\sum_{i=1}^{k} g_i = 1, \\qquad \\sum_{i=1}^{k} p_i = 100\\%.
$$
3. Az utolsó kumulált gyakoriság $F_k = n$, az utolsó kumulált relatív gyakoriság $G_k = 1 = 100\\%$.
4. **Visszaszámítás:** ha ismert a relatív gyakoriság ($g_i$) és a mintanagyság ($n$), akkor $f_i = n \\cdot g_i$; ha ismert $f_i$ és $g_i$, akkor $n = \\dfrac{f_i}{g_i}$.`,
  },
  {
    type: 'tip',
    title: 'Kerekítési eltérés a százalékos oszlopban',
    body: `Ha a százalékos gyakoriságokat tizedszázalékra kerekíted, előfordulhat, hogy az összegük $99{,}9\\%$ vagy $100{,}1\\%$ lesz. Ettől ne ijedj meg — ez a kerekítés természetes velejárója! Érettségin azonban **egész** vagy pontos törtek esetén mindig ellenőrizd, hogy az összeg pontosan $n$ és $100\\%$ legyen.`,
  },

  // ── 3. Oszlopdiagram és sávdiagram készítése, leolvasása ─────
  { type: 'section', title: 'Oszlopdiagram és sávdiagram készítése, leolvasása' },
  {
    type: 'rule',
    title: 'Az oszlop- és sávdiagram szabályai',
    body: `Az **oszlopdiagram** (függőleges téglalapok) és a **sávdiagram** (vízszintes téglalapok) minőségi vagy diszkrét mennyiségi adatok gyakoriságának, illetve relatív gyakoriságának ábrázolására szolgál.
- Minden kategória vagy diszkrét érték egy **azonos szélességű** téglalapot kap.
- A téglalapok között **hézag** van (ez jelzi, hogy elkülönülő kategóriákról vagy diszkrét értékekről van szó, nem folytonos intervallumokról).
- A téglalapok **magassága** (sávdiagramnál a **hossza**) arányos a gyakorisággal ($f_i$) vagy a relatív gyakorisággal ($g_i$).
- A gyakorisági tengelynek **$0$-tól kell indulnia**, különben a téglalapok arányai vizuálisan torzulnak!`,
  },
  {
    type: 'figure',
    figure: <FrequencyBarChartFigure />,
    caption: 'Gyakorisági oszlopdiagram 25 tanuló matematika dolgozatjegyeiről: az azonos szélességű, hézaggal elválasztott oszlopok magassága a gyakorisággal arányos.',
  },
  {
    type: 'tip',
    title: 'Mikor válassz sávdiagramot oszlopdiagram helyett?',
    body: `Ha a kategóriák neve **hosszú** (pl. országnevek, tantárgyak, sportágak), vagy **sok kategória** van ($6$-nál több), a vízszintes **sávdiagram** sokkal könnyebben olvasható, mert a feliratok vízszintesen, elforgatás nélkül elférnek mellette.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az alábbiak közül melyik **folytonos** mennyiségi változó?`,
        options: [
          'Egy osztály tanulóinak testvérszáma',
          'Egy futóversenyen mért $100\\text{ m}$-es futásidő',
          'A tanulók kedvenc színe',
          'Egy dobókockával dobott szám',
        ],
        correct: 1,
        feedback: `A futásidő méréssel meghatározott, bármely pozitív valós értéket felvehető mennyiség, tehát **folytonos** változó. A testvérszám és a dobott szám diszkrét, a kedvenc szín minőségi.`,
      },
      {
        question: `Egy $40$ fős évfolyamon $10$ diák kapott ötöst. Mennyi az ötösök relatív gyakorisága?`,
        options: ['$0{,}10$', '$0{,}25$', '$0{,}40$', '$4$'],
        correct: 1,
        feedback: `$g = \\frac{f}{n} = \\frac{10}{40} = 0{,}25$ (azaz $25\\%$).`,
      },
      {
        question: `Egy felmérésben $18$ fő választotta a kézilabdát, és ez a válaszadók $15\\%$-a. Hányan töltötték ki összesen a felmérést?`,
        options: ['$90$', '$100$', '$120$', '$270$'],
        correct: 2,
        feedback: `$n = \\frac{f}{g} = \\frac{18}{0{,}15} = 120$ fő.`,
      },
    ],
  },

  // ── 4. Kördiagram és középponti szögek számítása ─────────────
  { type: 'section', title: 'Kördiagram és középponti szögek számítása' },
  {
    type: 'rule',
    title: 'A kördiagram középponti szögének képlete',
    body: `A **kördiagram** egy egész ($100\\%$) részekre bontását mutatja meg úgy, hogy az egyes kategóriákhoz tartozó **körcikkek területe és középponti szöge** arányos a relatív gyakorisággal. Mivel a teljes kör $360^\\circ$:
$$
\\varphi_i = g_i \\cdot 360^\\circ = \\frac{f_i}{n} \\cdot 360^\\circ = p_i \\cdot 3{,}6^\\circ,
$$
ahol $p_i$ a százalékos gyakoriság számértéke (tehát **$1\\%$-hoz $3{,}6^\\circ$ tartozik**).

Visszafelé (a középponti szögből):
$$
g_i = \\frac{\\varphi_i}{360^\\circ}, \\qquad p_i = \\frac{\\varphi_i}{3{,}6^\\circ}\\%, \\qquad f_i = n \\cdot \\frac{\\varphi_i}{360^\\circ}.
$$`,
  },
  {
    type: 'figure',
    figure: <PieChartAnglesFigure />,
    caption: 'Kördiagram középponti szögekkel: a 25%-os szelet pontosan 90°-os (derékszög), a 40%-os 144°, a 20%-os 72°, a 15%-os 54°. Összegük 360°.',
  },
  {
    type: 'tip',
    title: 'Gyors fejszámolási horgonyszögek kördiagramnál',
    body: `Érdemes kívülről tudni néhány gyakori párost, mert rengeteg időt spórolnak az érettségin:
- $50\\% = 180^\\circ$ (félkör), $25\\% = 90^\\circ$ (negyedkör), $12{,}5\\% = 45^\\circ$ (nyolcadkör),
- $20\\% = 72^\\circ$ (ötödkör), $10\\% = 36^\\circ$ (tizedkör), $5\\% = 18^\\circ$,
- $1\\% = 3{,}6^\\circ$.

Ellenőrzés: a középponti szögek összegének mindig pontosan $360^\\circ$-nak kell lennie!`,
  },

  // ── 5. Vonaldiagram (idősor) és pontdiagram ──────────────────
  { type: 'section', title: 'Vonaldiagram (idősor) és pontdiagram' },
  {
    type: 'rule',
    title: 'Vonaldiagram (idősorok ábrázolása)',
    body: `A **vonaldiagram** egy mennyiség **időbeli alakulását (idősor)** mutatja meg.
- A vízszintes tengelyen az **időpontok** vagy **időszakok** szerepelnek időrendben (órák, napok, hónapok, évek).
- A függőleges tengelyen a mért értékek állnak.
- Az egymást követő adatpontokat **egyenes szakaszokkal** kötjük össze: a szakasz meredeksége mutatja a **változás ütemét** (meredek emelkedés = gyors növekedés, vízszintes = stagnálás, csökkenés = visszaesés).
- **Fontos korlát:** vonaldiagramot **nem** szabad független, sorrend nélküli kategóriákra (pl. országok, sportágak) használni, mert a pontokat összekötő vonal hamisan folytonos átmenetet sugall!`,
  },
  {
    type: 'figure',
    figure: <LineChartTimeSeriesFigure />,
    caption: 'Idősoros vonaldiagram: a januártól júniusig mért átlaghőmérsékletek összekötése azonnal megmutatja a tavaszi melegedés ütemét.',
  },
  {
    type: 'rule',
    title: 'Pontdiagram (szórásdiagram)',
    body: `A **pontdiagram** (más néven **szórásdiagram** vagy *scatter plot*) **két mennyiségi változó** ($x$ és $y$) közötti összefüggés vizsgálatára való. Minden megfigyelt egyedet egy $(x_i; y_i)$ pont jelöl a koordináta-rendszerben (pl. tanulási idő és dolgozatpontszám, vagy testmagasság és cipőméret). A pontfelhő alakjából leolvasható, hogy van-e **növekvő (pozitív)** vagy **csökkenő (negatív)** kapcsolat, esetleg nincs összefüggés a két mennyiség között.`,
  },

  // ── 6. Osztályba sorolt adatok és osztályközép ───────────────
  { type: 'section', title: 'Osztályba sorolt adatok és osztályközép' },
  {
    type: 'definition',
    term: 'Osztályköz, osztályszélesség és osztályközép',
    body: `Ha egy folytonos (vagy sok különböző értéket felvevő diszkrét) adathalmazban túl sok egyedi érték van, az adatokat egymáshoz csatlakozó, átfedésmentes intervallumokba — **osztályközökbe** — soroljuk.
- Egy $[a_i; b_i)$ osztályköz **alsó határa** $a_i$, **felső határa** $b_i$.
- **Osztályszélesség (intervallumhossz):** $h_i = b_i - a_i$.
- **Osztályközép ($c_i$):** az intervallum alsó és felső határának számtani közepe:
$$
c_i = \\frac{a_i + b_i}{2}.
$$`,
  },
  {
    type: 'rule',
    title: 'A határok konvenciója és az adatok besorolása',
    body: `Annak érdekében, hogy egyetlen határérték se kerüljön két osztályba (és egyetlen adat se maradjon ki), a matematikában a **balról zárt, jobbról nyitott** konvenciót használjuk:
$$
[a_1; a_2), \\quad [a_2; a_3), \\quad \\dots, \\quad [a_{k-1}; a_k).
$$
Ez azt jelenti, hogy a pontosan $a_2$ értékű adat már a **második** ($[a_2; a_3)$) osztályba tartozik! (Az utolsó osztályt szükség esetén jobbról is lezárhatjuk: $[a_{k-1}; a_k]$, ha a legnagyobb adat éppen $a_k$.)

**Mire használjuk az osztályközepet?** Osztályba sorolt adatok esetén az egyedi mérési értékeket elveszítjük, ezért az átlag (és később a szórás) becslésekor minden osztály adatait az osztály $c_i$ **osztályközepével** helyettesítjük:
$$
\\bar{x} \\approx \\frac{\\sum_{i=1}^{k} f_i \\cdot c_i}{n}.
$$`,
  },
  {
    type: 'figure',
    figure: <GroupedDataIntervalsFigure />,
    caption: 'Osztályba sorolt testmagasság adatok: a balról zárt [a; b) intervallumok átfedésmentesen fedik le az értékkészletet, az egyes osztályokat a c osztályközép képviseli.',
  },
  {
    type: 'tip',
    title: 'Hány osztályközt érdemes választani?',
    body: `Ha túl kevés osztályt választunk (pl. $2$–$3$-at), elvesznek az eloszlás részletei; ha túl sokat (pl. $20$-at), széttöredezett, átláthatatlan lesz a kép. Kis és közepes mintáknál ($n = 20$–$100$) általában **$5$–$8$ azonos szélességű** osztályköz az ideális. Az érettségi feladatok szinte mindig megadják az osztályközöket.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy kördiagramon a zöld szelet középponti szöge $108^\\circ$. Hány százalékot képvisel ez a kategória?`,
        options: ['$25\\%$', '$30\\%$', '$36\\%$', '$10{,}8\\%$'],
        correct: 1,
        feedback: `$p = \\frac{108^\\circ}{3{,}6^\\circ}\\% = 30\\%$ (vagy $\\frac{108}{360} = \\frac{3}{10} = 30\\%$).`,
      },
      {
        question: `A $[150; 160), [160; 170), [170; 180)$ osztályközök közül melyikbe tartozik a pontosan $170\\text{ cm}$-es testmagasság?`,
        options: [
          'A $[160; 170)$ osztályba',
          'A $[170; 180)$ osztályba',
          'Mindkettőbe',
          'Egyikbe sem',
        ],
        correct: 1,
        feedback: `A balról zárt, jobbról nyitott konvenció szerint $170 \\notin [160; 170)$, viszont $170 \\in [170; 180)$.`,
      },
      {
        question: `Melyik az $[165; 175)$ osztályköz osztályközepe és osztályszélessége?`,
        options: [
          'Osztályközép $170$, szélesség $10$',
          'Osztályközép $165$, szélesség $10$',
          'Osztályközép $170$, szélesség $5$',
          'Osztályközép $175$, szélesség $10$',
        ],
        correct: 0,
        feedback: `Osztályközép: $c = \\frac{165 + 175}{2} = 170$; osztályszélesség: $h = 175 - 165 = 10$.`,
      },
    ],
  },

  // ── 7. Csoportosított és halmozott oszlopdiagramok, kontingenciatáblázat
  { type: 'section', title: 'Csoportosított és halmozott oszlopdiagramok, kontingenciatáblázat' },
  {
    type: 'rule',
    title: 'Kétváltozós adatok: kontingenciatáblázat és összetett oszlopdiagramok',
    body: `Gyakran két minőségi változót vizsgálunk egyszerre (pl. osztály és nem, vagy korcsoport és preferált közlekedési mód). Ezeket **kontingenciatáblázatba** (kereszttáblába) rendezzük, ahol a sorösszegek és oszlopösszegek a **peremgyakoriságok**, a jobb alsó sarokban pedig a teljes $n$ mintanagyság áll.

Az ábrázolás két fő módja:
- **Csoportosított oszlopdiagram:** az egyes fő kategóriákon belül **egymás mellé** rajzoljuk az alcsoportok oszlopait. Akkor a legjobb, ha az alcsoportok értékeit pontosan össze akarjuk hasonlítani.
- **Halmozott (rétegzett) oszlopdiagram:** az alcsoportok téglalapjait **egymásra** helyezzük. Így egyszerre látszik a teljes összeg (az oszlop összmagassága) és a belső összetétel. A **100%-os halmozott oszlopdiagram** minden oszlopot $100\\%$-ra normál, így különböző létszámú csoportok belső arányai is közvetlenül összehasonlíthatók.`,
  },
  {
    type: 'figure',
    figure: <GroupedStackedBarFigure />,
    caption: 'Ugyanaz a kétváltozós adat (10.A és 10.B fiú/lány létszáma) csoportosított és halmozott oszlopdiagramon.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a halmozott oszlopdiagram leolvasásánál!',
    body: `Halmozott oszlopdiagramon a **felső réteg** értéke **nem** a felső élének y-koordinátája, hanem a felső és az alsó élének **különbsége**! Ha például a kék sáv $0$-tól $12$-ig tart, a piros pedig $12$-től $30$-ig, akkor a piros kategória értéke $30 - 12 = 18$, nem pedig $30$!`,
  },

  // ── 8. (EMELT) Hisztogram egyenlő és egyenlőtlen osztályszélességekkel
  { type: 'section', levels: EMELT, title: 'Hisztogram egyenlő és egyenlőtlen osztályszélességekkel' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Hisztogram és gyakorisági sűrűség',
    body: `A **hisztogram** osztályba sorolt (folytonos vagy sűrűn osztott) mennyiségi adatok eloszlásának ábrázolása **egymáshoz hézagmentesen csatlakozó téglalapokkal**.
A hisztogram alapelve a **területarányosság**: minden téglalap **területe** arányos az adott osztály gyakoriságával ($f_i$) vagy relatív gyakoriságával ($g_i$).
- A téglalap alapja az osztályszélesség: $h_i = b_i - a_i$.
- A téglalap magassága a **gyakorisági sűrűség** (vagy relatív gyakorisági sűrűség):
$$
s_i = \\frac{f_i}{h_i} \\qquad \\text{illetve} \\qquad s_i^{\\text{rel}} = \\frac{g_i}{h_i}.
$$
Így a téglalap területe pontosan $T_i = h_i \\cdot s_i = f_i$ (illetve $g_i$).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Egyenlő vs. egyenlőtlen osztályszélesség a hisztogramban',
    body: `- **Egyenlő osztályszélességek ($h_1 = h_2 = \\dots = h_k = h$):** mivel minden alap azonos, a téglalapok területe arányos a magasságukkal is, ezért a függőleges tengelyre közvetlenül felírható a gyakoriság ($f_i$) vagy a relatív gyakoriság ($g_i$).
- **Egyenlőtlen osztályszélességek:** tilos a gyakoriságot közvetlenül magasságként felmérni, mert egy kétszer szélesebb osztály téglalapja optikailag kétszer nagyobb területű (súlyú) lenne! Kötelező a **$s_i = \\dfrac{f_i}{h_i}$ gyakorisági sűrűséget** használni magasságnak!
- **Gyakoriság leolvasása hisztogramról:** $f_i = \\text{szélesség} \\cdot \\text{magasság} = h_i \\cdot s_i$. Ha a hisztogramon a teljes terület $1$ ($100\\%$), akkor bármely intervallumba eső adatok aránya az adott intervallum feletti téglalapok területeinek összege.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <HistogramDensityFigure />,
    caption: 'Balra egyenlő, jobbra egyenlőtlen osztályszélességű hisztogram: a [20; 40) osztályban f = 10 nagyobb, mint a [10; 20) osztály f = 8 gyakorisága, mégis alacsonyabb a téglalapja, mert kétszer szélesebb (s = 10/20 = 0,5 < 0,8).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Három lényegi különbség az oszlopdiagram és a hisztogram között',
    body: `1. **Adattípus:** oszlopdiagram → kategorikus vagy diszkrét; hisztogram → folytonos, osztályba sorolt mennyiségi.
2. **Hézagok:** oszlopdiagramban van hézag az oszlopok között; hisztogramban a téglalapok **hézagmentesen összeérnek**.
3. **Arányosság:** oszlopdiagramban a **magasság** adja a gyakoriságot; hisztogramban a téglalap **területe**!`,
  },

  // ── 9. (EMELT) Kumulált gyakorisági poligon (ogiva) ──────────
  { type: 'section', levels: EMELT, title: 'Kumulált gyakorisági poligon (ogiva)' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az ogiva szerkesztése és leolvasása',
    body: `Az **ogiva** (kumulált gyakorisági poligon) az osztályba sorolt adatok **kumulált gyakoriságát ($F_i$)** vagy **kumulált relatív gyakoriságát ($G_i$)** ábrázolja töröttvonal formájában:
1. A vízszintes tengelyen az **osztályhatárokat** ($a_0, a_1, \\dots, a_k$) jelöljük ki.
2. Az első alsó határhoz ($a_0$) a $0$ (vagy $0\\%$) értéket rendeljük: $(a_0; 0)$.
3. Minden további $a_i$ **felső határhoz** az adott osztályig összegzett kumulált gyakoriságot rendeljük: $(a_i; F_i)$ vagy $(a_i; G_i)$.
4. A szomszédos pontokat egyenes szakaszokkal kötjük össze (ez az osztályokon belüli **egyenletes eloszlást** feltételezi).

**Leolvasás:** az ogiva monoton növekvő görbe $0\\%$-tól $100\\%$-ig. A függőleges tengelyről az $50\\%$-ot (vagy $n/2$-t) levetítve a görbére, majd onnan a vízszintes tengelyre, megkapjuk az osztályba sorolt adatok **becsült mediánját**; hasonlóan a $25\\%$-nál az alsó kvartilist ($Q_1$), a $75\\%$-nál a felső kvartilist ($Q_3$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CumulativeOgiveFigure />,
    caption: 'Kumulált relatív gyakorisági poligon (ogiva): a felső osztályhatárokhoz rendelt százalékos kumulált gyakoriságokból 50%-nál leolvasható a becsült medián.',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy hisztogramban a $[20; 35)$ osztály gyakorisága $f = 30$. Mekkora a téglalap magassága (gyakorisági sűrűsége)?`,
        options: ['$30$', '$2$', '$15$', '$0{,}5$'],
        correct: 1,
        feedback: `Az osztályszélesség $h = 35 - 20 = 15$, így a gyakorisági sűrűség $s = \\frac{f}{h} = \\frac{30}{15} = 2$.`,
      },
      {
        question: `Egy egyenlőtlen osztályszélességű hisztogramban a $[40; 60)$ osztály téglalapjának magassága $s = 1{,}5$. Hány adat tartozik ebbe az osztályba?`,
        options: ['$15$', '$20$', '$30$', '$60$'],
        correct: 2,
        feedback: `A gyakoriság a téglalap területe: $f = h \\cdot s = (60 - 40) \\cdot 1{,}5 = 20 \\cdot 1{,}5 = 30$.`,
      },
      {
        question: `Az ogiva szerkesztésekor melyik vízszintes értékhez rendeljük az adott osztály kumulált gyakoriságát?`,
        options: [
          'Az osztály alsó határához',
          'Az osztály közepéhez',
          'Az osztály felső határához',
          'Az osztály szélességéhez',
        ],
        correct: 2,
        feedback: `Az osztály **felső határánál** teljesül, hogy az adott osztály minden eleme kisebb a határértéknél, ezért a kumulált gyakoriságot a felső határhoz rendeljük (az első alsó határhoz pedig $0$-t).`,
      },
    ],
  },

  // ── 10. (EMELT) A megfelelő diagramtípus kiválasztása és indoklása
  { type: 'section', levels: EMELT, title: 'A megfelelő diagramtípus kiválasztása és indoklása' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Diagramválasztási szempontok adattípus és cél szerint',
    body: `Emelt szintű érettségin gyakran nemcsak ábrázolni kell, hanem **indokolni** is, hogy miért az adott diagramtípus a legalkalmasabb:

| Adattípus és vizsgált kérdés | Ajánlott diagram | Szakmai indoklás |
| :--- | :--- | :--- |
| Minőségi vagy diszkrét adatok gyakoriságainak összehasonlítása | **Oszlop- / sávdiagram** | A téglalapok magassága/hossza pontosan, könnyen összevethető, a hézagok jelzik a diszkrét kategóriákat. |
| Egy egész ($100\\%$) részekre bontása ($\\le 6$ kategória) | **Kördiagram** | A rész–egész arányok szemléletesen jelennek meg (de sok hasonló méretű szeletnél már nehezebb összehasonlítani!). |
| Egy mennyiség változása az idő függvényében | **Vonaldiagram** | Az időrendet és a változás ütemét (trendet, szezonalitást) emeli ki a legjobban. |
| Folytonos, osztályba sorolt adatok eloszlásának alakja | **Hisztogram** | A folytonos skálát és a területarányosságot (gyakorisági sűrűséget) helyesen tükrözi. |
| Két mennyiségi változó közötti összefüggés | **Pontdiagram** | Láthatóvá teszi a korreláció irányát, erősségét és a kiugró (outlier) adatpárokat. |
| Két minőségi változó együttes megoszlása | **Csoportosított / halmozott oszlopdiagram** | Alcsoportok összevetése vagy belső arányok összevetése különböző csoportok között. |`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ChartSelectionMapFigure />,
    caption: 'Diagramválasztási döntési térkép: mindig először az adattípust és a megválaszolandó kérdést azonosítsd!',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor NE válassz kördiagramot?',
    body: `Három tipikus eset, amikor a kördiagram **rossz választás** (érettségi indoklásban is aranyat ér!):
1. A százalékok **nem egy egész részei** (pl. egy kérdőíven több válasz is megjelölhető volt, így az összeg $> 100\\%$).
2. **Túl sok** ($7$–$8$-nál több) kategória van, vagy sok szelet szinte azonos méretű (szemmel nehéz szögeket összehasonlítani — itt az oszlop- vagy sávdiagram jobb).
3. Időbeli változást (idősort) akarunk bemutatni.`,
  },

  // ── 11. Félrevezető diagramok és kritikus diagramolvasás ─────
  { type: 'section', title: 'Félrevezető diagramok és kritikus diagramolvasás' },
  {
    type: 'rule',
    title: 'A négy leggyakoribb diagramtorzítási trükk',
    body: `A hírekben, reklámokban — és az érettségi szövegértési-statisztikai feladataiban — gyakran találkozhatunk olyan diagramokkal, amelyek **matematikailag nem hazudnak, mégis félrevezetnek**:
1. **Levágott (nem $0$-tól induló) függőleges tengely:** ha az oszlopdiagram tengelye $90$-től indul, akkor a $98$ és a $92$ közötti valós $6{,}5\\%$-os különbség úgy néz ki, mintha az egyik oszlop négyszerese lenne a másiknak! *(Vonaldiagramnál a nem $0$-tól induló tengely elfogadható lehet kis ingadozásoknál, de egyértelműen jelölni kell a tengelytörést!)*
2. **Kétdimenziós/3D piktogramok és térhatású kördiagramok:** ha egy kétszeres értéket kétszer akkora **oldalhosszú** (hasonló) figurával rajzolnak, a **területe négyszeresére** (3D-ben a térfogata nyolcszorosára!) nő. A 3D-s megdöntött kördiagram az elöl lévő szeleteket nagyobbnak mutatja a hátul lévőknél.
3. **Egyenlőtlen tengelybeosztás:** ha a vízszintes tengelyen az évek nem egyenletes lépésközzel követik egymást (pl. $2010, 2015, 2020, 2021, 2022$ egyenlő távolságokra rajzolva), torzul a trend meredeksége.
4. **Cseresznyeszemezés (rövidített időszak):** egy hosszú távon csökkenő adatsorból csak egy rövid emelkedő szakasz kiemelése hamis képet ad.`,
  },
  {
    type: 'tip',
    title: '3 másodperces ellenőrzőlista minden diagram olvasásakor',
    body: `Mielőtt bármilyen számításba kezdesz egy érettségi diagramnál, nézd meg ezt a három dolgot:
1. **Tengelyfeliratok és mértékegységek:** fő, ezer fő, százalék, vagy sűrűség van a tengelyen?
2. **Kezdőérték és lépték:** $0$-tól indul-e a tengely, egyenletes-e a beosztás?
3. **Alapsokaság ($n$):** hány elemre vonatkoznak a százalékok? (Két kördiagram $40\\%$-a nem ugyanannyi fő, ha eltérő az $n$!)`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy kétosztályos felmérésben a 10.A-ban ($30$ fő) a diákok $40\\%$-a, a 10.B-ben ($20$ fő) pedig $50\\%$-a szemüveges. Melyik osztályban van **több** szemüveges tanuló?`,
        options: [
          'A 10.A-ban ($12$ fő vs. $10$ fő)',
          'A 10.B-ben ($50\\% > 40\\%$)',
          'Ugyanannyi ($10$–$10$ fő)',
          'Nem dönthető el az adatokból',
        ],
        correct: 0,
        feedback: `10.A: $30 \\cdot 0{,}4 = 12$ fő; 10.B: $20 \\cdot 0{,}5 = 10$ fő. Nagyobb százalék kisebb alapból kevesebb főt is jelenthet!`,
      },
      {
        question: `Egy halmozott oszlopdiagramon egy évfolyam fiúi alul ($0$-tól $45$-ig), a lányai felül ($45$-től $105$-ig) láthatók. Hány lány jár az évfolyamra?`,
        options: ['$45$', '$60$', '$105$', '$150$'],
        correct: 1,
        feedback: `A felső réteg magassága a felső és az alsó határ különbsége: $105 - 45 = 60$ lány.`,
      },
      {
        question: `Miért félrevezető egy $80$-tól induló függőleges tengelyű oszlopdiagram, amelyen $85$ és $100$ értékeket hasonlítanak össze?`,
        options: [
          'Mert az oszlopok nem érnek össze',
          'Mert a $100$-as oszlop négyszer magasabbnak látszik a $85$-ösnél, pedig valójában csak $17{,}6\\%$-kal nagyobb',
          'Mert oszlopdiagramon nem lehet $100$-at ábrázolni',
          'Mert a tengelynek mindig $100$-tól kell indulnia',
        ],
        correct: 1,
        feedback: `A látható magasságok $85 - 80 = 5$ és $100 - 80 = 20$ (arányuk $4 : 1$), míg a valós értékek aránya $\\frac{100}{85} \\approx 1{,}176$.`,
      },
      {
        question: `Egy kérdőíven a válaszadók **több** kedvenc sportágat is megjelölhettek, így a százalékok összege $165\\%$ lett. Melyik diagram **alkalmatlan** az adatok ábrázolására?`,
        options: ['Oszlopdiagram', 'Sávdiagram', 'Kördiagram', 'Gyakorisági táblázat'],
        correct: 2,
        feedback: `Kördiagram csak egymást kizáró, együtt pontosan $100\\%$-ot kitevő kategóriák (rész–egész viszony) ábrázolására alkalmas.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Változók típusai:** minőségi (nominális, ordinális) és mennyiségi (**diszkrét** – számlálással, **folytonos** – méréssel).',
      '**Gyakorisági táblázat:** gyakoriság $f_i$ ($\\sum f_i = n$), relatív gyakoriság $g_i = \\frac{f_i}{n}$ ($\\sum g_i = 1$), százalékos megoszlás $p_i = g_i \\cdot 100\\%$, kumulált gyakoriság $F_i = f_1 + \\dots + f_i$.',
      '**Alapdiagramok:** **oszlop-/sávdiagram** (kategóriák/diszkrét adatok, hézaggal, $0$-tól induló tengely), **kördiagram** ($\\varphi_i = g_i \\cdot 360^\\circ = p_i \\cdot 3{,}6^\\circ$), **vonaldiagram** (idősorok, trendek).',
      '**Osztályba sorolt adatok:** $[a_i; b_i)$ balról zárt, jobbról nyitott intervallumok, osztályszélesség $h_i = b_i - a_i$, osztályközép $c_i = \\frac{a_i + b_i}{2}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** változótípusok, gyakorisági és relatív gyakorisági táblázat, oszlop-, sáv-, kör- és vonaldiagram, osztályba sorolt adatok, kontingenciatáblázat, kritikus diagramolvasás.',
      '**Hisztogram:** folytonos, osztályba sorolt adatok hézagmentes ábrázolása; a téglalap **területe** adja a gyakoriságot ($T_i = h_i \\cdot s_i = f_i$), a magasság a **gyakorisági sűrűség** ($s_i = \\frac{f_i}{h_i}$). Egyenlőtlen osztályszélességeknél kötelező a sűrűség használata!',
      '**Ogiva (kumulált gyakorisági poligon):** a felső osztályhatárokhoz rendelt $F_i$ vagy $G_i$ értékek töröttvonala; $50\\%$-nál leolvasható a becsült medián, $25\\%$-nál és $75\\%$-nál a kvartilisek.',
      '**Diagramválasztás indoklása:** kategória összehasonlítás → oszlop/sáv; rész–egész ($100\\%$) → kördiagram; idősor → vonaldiagram; folytonos eloszlás → hisztogram; két mennyiségi változó kapcsolata → pontdiagram.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
