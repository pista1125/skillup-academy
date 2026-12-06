import type { ExamType, LessonBlock } from '../../../types';
import {
  BarChartFigure,
  LineChartFigure,
  MisleadingChartPair,
  PictogramFigure,
  PieChartFigure,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 11.2 Diagramok olvasása és készítése – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const diagramokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a statisztikai feladatok egyik kedvenc formája a **képdiagram** és az **oszlopdiagram**. Nem kell bonyolult képleteket tudni, viszont nagyon figyelni kell a **jelmagyarázatra** (mennyit ér egy rajz?) és a **tengely skálájára** (kettesével, ötösével vagy tízesével ugranak-e a számok?).`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a kép- és oszlopdiagramok mellett megjelenik a **vonaldiagram** (ahol a legnagyobb növekedést vagy csökkenést is keresni kell), a **csoportosított és halmozott oszlopdiagram**, valamint a **kördiagram egyszerű törtrészekkel** (fél, negyed, nyolcad, ötöd).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályosok központi írásbelijén a diagramok a 4. feladat visszatérő szereplői: az oszlop- és vonaldiagramok mellett a **kördiagram középponti szögeivel és százalékaival** ($360^\\circ = 100\\%$), két diagram **összevetésével**, valamint a **félrevezető, csonkított tengelyű** ábrák felismerésével is találkozhatsz.`,
  },

  // ── 1. Miért használunk diagramot? Jelmagyarázat és tengelyskála ──
  { type: 'section', title: 'Miért használunk diagramot? Jelmagyarázat és tengelyskála' },
  {
    type: 'definition',
    term: 'Diagram (grafikus ábrázolás)',
    body: `A **diagram** adatok rajzos megjelenítése. Míg egy táblázatban pontosan látjuk a számokat, a diagramon **egy pillantással** felismerjük:
- melyik a **legnagyobb** és a **legkisebb** érték,
- hogyan **arányulnak** egymáshoz a kategóriák,
- merre **változnak** az adatok az idő múlásával.`,
  },
  {
    type: 'text',
    body: `Mielőtt bármilyen kérdésre válaszolnál egy diagram alapján, **mindig három dolgot nézz meg először**:
1. **A diagram címe:** miről szólnak az adatok?
2. **A tengelyek felirata és mértékegysége:** mit mér a vízszintes tengely (kategóriák, napok, hónapok), és mit a függőleges (fő, db, Ft, $^\\circ\\text{C}$, ezer Ft)?
3. **A tengelyskála (beosztás) és a jelmagyarázat:** mennyivel nő egy rácsköz? Mit jelent egy ikon vagy egy szín?`,
  },
  {
    type: 'figure',
    figure: (
      <BarChartFigure
        title="Osztálypénz gyűjtése (ezer Ft)"
        yLabel="Összeg (ezer Ft)"
        categories={['Szept.', 'Okt.', 'Nov.', 'Dec.']}
        series={[{ name: 'Gyűjtés', color: '#059669', values: [15, 25, 20, 30] }]}
        yMax={30}
        yStep={10}
        showValues
      />
    ),
    caption: 'A függőleges tengelyen a rácsvonalak 10-esével haladnak, a mértékegység „ezer Ft”. Így a 15-ös oszlop (a 10 és 20 felénél) valójában 15 000 Ft-ot jelent!',
  },
  {
    type: 'rule',
    title: 'A 3 másodperces diagram-ellenőrzés',
    body: `Soha ne számolj addig, amíg le nem ellenőrizted:
- **Mennyi 1 beosztás (rácsköz)?** Ha két feliratozott vonal között $10$ a különbség és van köztük egy közbülső osztás, akkor egy kis osztás $5$-öt ér.
- **Honnan indul a függőleges tengely?** Általában $0$-ról – de ha nem $0$-ról indul, óvatosnak kell lenni!
- **Mi a mértékegység?** Ha a tengelyen „ezer Ft” áll, akkor a $12$-es magasság valójában $12\\,000\\text{ Ft}$.`,
  },

  // ── 2. Képdiagram (piktogram): amikor egy jel több darabot ér ──
  { type: 'section', title: 'Képdiagram (piktogram): amikor egy jel több darabot ér' },
  {
    type: 'definition',
    term: 'Képdiagram (piktogram)',
    body: `A **képdiagram** kis rajzokkal (ikonokkal) mutatja az adatokat. A legfontosabb része a **jelmagyarázat**, amely megmondja, hogy **egy teljes ikon hány darabot (főt, kg-ot stb.) ér**. Ha egy ikonból csak **fél** látszik, az pontosan az egység **felét** jelenti!`,
  },
  {
    type: 'figure',
    figure: (
      <PictogramFigure
        title="Könyvkölcsönzés az iskolai könyvtárban"
        icon="book"
        rows={[
          { label: '4.a', count: 4 },
          { label: '4.b', count: 3.5, highlight: true },
          { label: '4.c', count: 5 },
          { label: '4.d', count: 2.5 },
        ]}
        legendText="4 kölcsönzött könyv"
        showCounts
      />
    ),
    caption: 'A jelmagyarázat szerint 1 egész könyv = 4 db, tehát fél könyv = 2 db. Így a 4.b osztály 3 · 4 + 2 = 14 könyvet kölcsönzött.',
  },
  {
    type: 'text',
    body: `Nézzük meg a fenti ábra összes sorát:
- **4.a:** $4$ egész jel $\\implies 4 \\cdot 4 = 16$ könyv.
- **4.b:** $3$ egész és $1$ fél jel $\\implies 3 \\cdot 4 + 2 = 14$ könyv.
- **4.c:** $5$ egész jel $\\implies 5 \\cdot 4 = 20$ könyv.
- **4.d:** $2$ egész és $1$ fél jel $\\implies 2 \\cdot 4 + 2 = 10$ könyv.

Ha a kérdés az, hogy **mennyivel több** könyvet kölcsönzött a 4.c, mint a 4.b, kétféleképpen is számolhatsz:
1. Kiszámolod mindkettőt ($20 - 14 = 6$ könyv), **vagy**
2. Megnézed az **ikonok különbségét**: $5 - 3{,}5 = 1{,}5$ jel, és $1{,}5 \\cdot 4 = 6$ könyv!`,
  },
  {
    type: 'mistake',
    title: 'Elfelejtjük a jelmagyarázatot, és 1-nek számoljuk az ikont',
    wrong: `„A 4.c sorában $5$ könyv látszik, a 4.a sorában $4$, tehát a 4.c osztály $1$-gyel több könyvet kölcsönzött.”`,
    why: `A rajzon $1$ ikon nem $1$ könyvet, hanem **$4$ könyvet** jelent! Ha nem szorozzuk meg a jelmagyarázat értékével, a különbség és az összeg is rossz lesz.`,
    right: `Az $1$ ikonnyi különbség $1 \\cdot 4 = 4$ könyvet jelent (valójában $20 - 16 = 4$ könyv).`,
  },

  // ── 3. Oszlop- és sávdiagram olvasása és készítése ──
  { type: 'section', title: 'Oszlop- és sávdiagram olvasása és készítése' },
  {
    type: 'definition',
    term: 'Oszlopdiagram és sávdiagram',
    body: `Az **oszlopdiagramon** minden kategóriához egy **függőleges téglalap (oszlop)** tartozik, amelynek a magassága arányos az adat értékével. Ha a téglalapok **vízszintesen** fekszenek, **sávdiagramnak** nevezzük – az olvasása pontosan ugyanúgy működik, csak a tengelyek cserélődnek fel.`,
  },
  {
    type: 'figure',
    figure: (
      <BarChartFigure
        title="Kedvenc sportágak az évfolyamon"
        yLabel="Tanulók száma (fő)"
        categories={['Foci', 'Úszás', 'Kosár', 'Atlétika', 'Tenisz']}
        series={[{ name: 'Tanulók', values: [24, 18, 15, 12, 6] }]}
        yMax={30}
        yStep={6}
        showValues
      />
    ),
    caption: 'Az oszlopok szélessége egyforma, köztük azonos a hézag. A 15-ös érték pontosan a 12-es és a 18-as rácsvonal felénél áll.',
  },
  {
    type: 'text',
    body: `**Hogyan készítsünk szabályos oszlopdiagramot táblázatból?**
1. Válassz **egyenletes skálát** a függőleges tengelyre (pl. $0, 2, 4, 6, \\dots$ vagy $0, 5, 10, 15, \\dots$ vagy $0, 10, 20, \\dots$), amely legalább a **legnagyobb adatig** elér!
2. A tengely **mindig $0$-ról induljon**, és minden beosztásköz azonos távolságú legyen.
3. Az oszlopok legyenek **egyforma szélesek**, és az egyes kategóriák neve pontosan az oszlop alá kerüljön.
4. Ha egy adat két rácsvonal közé esik (mint a $15$ a $12$ és $18$ között), becsüld meg pontosan, milyen arányban van a két vonal között (itt pontosan félúton)!`,
  },
  {
    type: 'tip',
    title: 'Felezéses leolvasás két rácsvonal között',
    body: `Ha a rácsvonalak $10$-esével mennek ($0, 10, 20, 30$), és egy oszlop teteje pontosan a $20$ és $30$ közötti **félúton** van, akkor az értéke $25$. Ha a $4$-esével haladó tengelyen a $12$ és $16$ felénél áll, akkor $14$. Mindig számold ki először, mennyit ér **egy teljes rácsköz**, és annak a fele!`,
  },

  // ── 4. Csoportosított és halmozott oszlopdiagram ──
  { type: 'section', title: 'Csoportosított és halmozott oszlopdiagram' },
  {
    type: 'text',
    body: `Sokszor **két csoportot** szeretnénk egyszerre összehasonlítani ugyanazokban a kategóriákban (például fiúk és lányok, vagy tavalyi és idei eladások). Erre kétféle oszlopdiagramot használunk:`,
  },
  {
    type: 'figure',
    figure: (
      <BarChartFigure
        title="Szakkörre járó tanulók (csoportosított oszlopdiagram)"
        yLabel="Létszám (fő)"
        categories={['Matek', 'Rajz', 'Sakk', 'Kórus']}
        series={[
          { name: 'Fiúk', color: '#4f46e5', values: [12, 6, 10, 4] },
          { name: 'Lányok', color: '#e11d48', values: [8, 14, 4, 12] },
        ]}
        mode="grouped"
        yMax={16}
        yStep={4}
        showValues
      />
    ),
    caption: 'Csoportosított oszlopdiagram: minden kategóriánál egymás mellett áll a két oszlop, így könnyű közvetlenül összehasonlítani a fiúk és lányok számát.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <BarChartFigure
        title="Ugyanazok az adatok halmozott oszlopdiagramon"
        yLabel="Összlétszám (fő)"
        categories={['Matek', 'Rajz', 'Sakk', 'Kórus']}
        series={[
          { name: 'Fiúk', color: '#4f46e5', values: [12, 6, 10, 4] },
          { name: 'Lányok', color: '#e11d48', values: [8, 14, 4, 12] },
        ]}
        mode="stacked"
        yMax={24}
        yStep={4}
        showValues
      />
    ),
    caption: 'Halmozott oszlopdiagram: a teljes oszlop magassága azonnal megmutatja az összlétszámot (pl. Matek: 12 + 8 = 20 fő), a felső rész értékét pedig kivonással kapjuk!',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Halmozott oszlopdiagramon a felső rész tetejét olvassuk le',
    wrong: `„A Matek oszlop teteje $20$-nál van, tehát $20$ lány jár matekszakkörre.”`,
    why: `Halmozott diagramon a felső (piros) sáv **nem $0$-ról indul**, hanem az alsó (kék) sáv tetejétől ($12$-től)! A $20$ a fiúk és lányok **összlétszáma**.`,
    right: `A lányok száma a felső és az alsó határ **különbsége**: $20 - 12 = 8$ fő.`,
  },

  // ── 5. Vonaldiagram: változások és trendek ──
  { type: 'section', title: 'Vonaldiagram: változások és trendek', levels: FELSO },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Vonaldiagram',
    body: `A **vonaldiagram** egy mennyiség **időbeli változását** mutatja (pl. hőmérséklet naponta, vízszint óránként, bevétel havonta). A mért pontokat egyenes szakaszok kötik össze:
- **Felfelé emelkedő szakasz:** növekedés.
- **Lefelé tartó szakasz:** csökkenés.
- **Vízszintes szakasz:** nincs változás (állandó maradt).
- **Minél meredekebb a szakasz**, annál nagyobb volt a változás két szomszédos mérés között!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <LineChartFigure
        title="Déli hőmérséklet egy áprilisi héten"
        yLabel="Hőmérséklet (°C)"
        xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek', 'Szomb.', 'Vas.']}
        series={[{ name: 'Hőmérséklet', color: '#4f46e5', values: [12, 14, 11, 18, 20, 20, 15] }]}
        yMin={0}
        yMax={24}
        yStep={4}
        showValues
        highlightSegment={{ from: 2, to: 3, label: '+7 °C (legnagyobb)' }}
      />
    ),
    caption: 'A legmagasabb hőmérséklet pénteken és szombaton volt (20 °C), de a legnagyobb napi emelkedés szerdáról csütörtökre történt (+7 °C)!',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <LineChartFigure
        title="Két iskola könyvtári kölcsönzései (két sorozatos vonaldiagram)"
        yLabel="Könyv (db)"
        xLabels={['Szept.', 'Okt.', 'Nov.', 'Dec.']}
        series={[
          { name: 'Petőfi isk.', color: '#4f46e5', values: [60, 75, 70, 90] },
          { name: 'Arany isk.', color: '#059669', values: [50, 65, 85, 80], dashed: true },
        ]}
        yMin={40}
        yMax={100}
        yStep={10}
        showValues
      />
    ),
    caption: 'Két sorozatos vonaldiagramon két adatsor trendje vethető össze egyszerre: novemberben az Arany iskola megelőzte a Petőfit (85 > 70), decemberben viszont újra a Petőfi vezetett.',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Összekeverjük a legnagyobb értéket a legnagyobb növekedéssel',
    wrong: `„Pénteken a legmagasabb a pont ($20\\,^\\circ\\text{C}$), tehát csütörtökről péntekre volt a legnagyobb emelkedés.”`,
    why: `Csütörtökről péntekre csak $20 - 18 = 2\\,^\\circ\\text{C}$-ot emelkedett a hőmérséklet, míg szerdáról csütörtökre $18 - 11 = 7\\,^\\circ\\text{C}$-ot! A **legnagyobb érték** a legmagasabb pont, a **legnagyobb növekedés** viszont a **legmeredekebben emelkedő szakasz**.`,
    right: `Mindig számold ki a szomszédos pontok különbségét: $14-12=+2$, $11-14=-3$, $18-11=+7$, $20-18=+2$, $20-20=0$, $15-20=-5$. A legnagyobb növekedés szerdáról csütörtökre ($+7\\,^\\circ\\text{C}$), a legnagyobb csökkenés szombatról vasárnapra ($-5\\,^\\circ\\text{C}$) volt.`,
  },

  // ── 6. Kördiagram törtrészekkel: fél, negyed, nyolcad, ötöd ──
  { type: 'section', title: 'Kördiagram törtrészekkel: fél, negyed, nyolcad, ötöd', levels: FELSO },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Kördiagram (tortadiagram)',
    body: `A **kördiagram** azt mutatja meg, hogyan oszlik fel egy **egész** (100%, az összes adat) egyes **részekre** (körcikkekre). Az egész kör mindig az **összes megfigyelt adatot** jelenti, és az egyes körcikkek nagysága pontosan olyan törtrésze a körnek, amilyen törtrésze a kategória az összlétszámnak.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <PieChartFigure
        title="Hogyan járnak iskolába a 6. osztályosok?"
        slices={[
          { label: 'Gyalog', value: 12, color: '#4f46e5', displayText: '1/2' },
          { label: 'Busz', value: 6, color: '#059669', displayText: '1/4' },
          { label: 'Kerékpár', value: 3, color: '#d97706', displayText: '1/8' },
          { label: 'Autó', value: 3, color: '#e11d48', displayText: '1/8' },
        ]}
        totalNote="Összesen: 24 fő"
      />
    ),
    caption: 'A 24 fős osztály fele (12 fő) gyalog, negyede (6 fő) busszal, nyolcada-nyolcada (3-3 fő) kerékpárral és autóval jár.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `6. osztályban leggyakrabban ezekkel a szép, szemmel is könnyen felismerhető törtrészekkel találkozol:
- **Fél kör ($\\frac{1}{2}$):** egyenes átmérő vágja ketté a kört $\\implies$ az összlétszám fele.
- **Negyed kör ($\\frac{1}{4}$):** derékszögű szelet (mint az órán a 12-től 3-ig tartó rész) $\\implies$ az összlétszám negyede.
- **Nyolcad kör ($\\frac{1}{8}$):** a negyed kör fele $\\implies$ az összlétszám nyolcada.
- **Harmad kör ($\\frac{1}{3}$), ötöd kör ($\\frac{1}{5}$), hatod kör ($\\frac{1}{6}$):** ha az összes szelet törtrésze adott és egy hiányzik, a hiányzót az $1$ egészből kivonva kapod meg! Például: $1 - \\frac{1}{2} - \\frac{1}{4} - \\frac{1}{8} = \\frac{1}{8}$.`,
  },

  // ── 7. Kördiagram középponti szögekkel és százalékokkal ──
  { type: 'section', title: 'Kördiagram középponti szögekkel és százalékokkal', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A kördiagram aranyszabálya: 360° = 100%',
    body: `A teljes kör középponti szöge **$360^\\circ$**, ami az adatok **$100\\%$-ának** (az összes elemnek) felel meg. Ebből minden átszámítás azonnal következik:
- **$1\\%$ középponti szöge:** $360^\\circ : 100 = 3{,}6^\\circ$
- **$p\\%$ középponti szöge:** $\\alpha = p \\cdot 3{,}6^\\circ$
- **$\\alpha$ fokos körcikk százaléka:** $p = \\dfrac{\\alpha}{3{,}6}$ (vagy $\\dfrac{\\alpha}{360^\\circ} \\cdot 100\\%$)
- **Darabszámból szög:** $\\alpha = \\dfrac{\\text{rész}}{\\text{összes}} \\cdot 360^\\circ$
- **Szögből darabszám:** $\\text{rész} = \\dfrac{\\alpha}{360^\\circ} \\cdot \\text{összes}$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PieChartFigure
        title="Osztálykirándulás célpontjai (90 fő)"
        slices={[
          { label: 'Balaton', value: 36, color: '#4f46e5', displayText: '144° (40%)' },
          { label: 'Eger', value: 27, color: '#059669', displayText: '108° (30%)' },
          { label: 'Pécs', value: 18, color: '#d97706', displayText: '72° (20%)' },
          { label: 'Győr', value: 9, color: '#e11d48', displayText: '36°' },
        ]}
        totalNote="Összesen: 90 fő (1 fő = 4°)"
      />
    ),
    caption: 'Mivel 90 fő = 360°, itt 1 fő pontosan 4°-ot ér! Ellenőrzés: 144° + 108° + 72° + 36° = 360°, és 40% + 30% + 20% + 10% = 100%.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyorsan felismerhető „barátságos” szögek és százalékok** (érdemes fejből tudni a felvételin!):

| Törtrész | Százalék | Középponti szög |
|---|---|---|
| $\\frac{1}{2}$ | $50\\%$ | $180^\\circ$ |
| $\\frac{1}{4}$ | $25\\%$ | $90^\\circ$ |
| $\\frac{1}{5}$ | $20\\%$ | $72^\\circ$ |
| $\\frac{1}{8}$ | $12{,}5\\%$ | $45^\\circ$ |
| $\\frac{1}{10}$ | $10\\%$ | $36^\\circ$ |
| $\\frac{1}{3}$ | $33{,}\\dot{3}\\%$ | $120^\\circ$ |
| $\\frac{1}{6}$ | $16{,}\\dot{6}\\%$ | $60^\\circ$ |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Számold ki, hány fok jut 1 főre (vagy 1%-ra)!',
    body: `Ha az összlétszám szép osztója a $360$-nak (pl. $30, 36, 40, 45, 60, 72, 90, 120, 180$), akkor számold ki először, **hány fok 1 fő**! Például $120$ fő esetén $360^\\circ : 120 = 3^\\circ/\\text{fő}$, így $25$ fő azonnal $25 \\cdot 3^\\circ = 75^\\circ$, egy $54^\\circ$-os körcikk pedig $54 : 3 = 18$ fő!`,
  },

  // ── 8. Diagram és táblázat oda-vissza átírása ──
  { type: 'section', title: 'Diagram és táblázat oda-vissza átírása' },
  {
    type: 'text',
    body: `A felvételin nagyon gyakori, hogy egy **hiányos táblázatból** és egy **hiányos diagramból** együtt kell kitalálni a hiányzó adatokat! A két ábrázolás ugyanazokat a számokat tartalmazza – csak más ruhában.`,
  },
  {
    type: 'figure',
    figure: (
      <BarChartFigure
        title="Eladott sütemények (összesen 50 db)"
        yLabel="Darabszám (db)"
        categories={['Kakaós', 'Túrós', 'Almás', 'Mákos']}
        series={[{ name: 'Eladott db', values: [16, 12, null, 8] }]}
        yMax={20}
        yStep={4}
        showValues
      />
    ),
    caption: 'Ha tudjuk, hogy összesen 50 süteményt adtak el, az Almás hiányzó oszlopa kiszámolható: 50 − (16 + 12 + 8) = 14 db!',
  },
  {
    type: 'rule',
    title: 'Hiányzó oszlop vagy táblázatcella pótlása',
    body: `1. Olvasd le az összes **ismert** értéket a diagramról (vagy a táblázatból).
2. Add össze az ismert értékeket!
3. A hiányzó adatot úgy kapod meg, hogy a megadott **összesen** számból kivonod az ismert értékek összegét (vagy a megadott összefüggést használod, pl. „kétszer annyi”, „4-gyel kevesebb”).
4. **Ellenőrzés:** a pótolt adattal együtt add össze újra az összes kategóriát – kijön-e a teljes összeg?`,
  },

  // ── 9. Félrevezető és csonkított tengelyű diagramok ──
  { type: 'section', title: 'Félrevezető és csonkított tengelyű diagramok', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A hírekben, reklámokban – és a 8. osztályos felvételin is – előfordulnak **félrevezető diagramok**. A leggyakoribb trükk a **csonkított függőleges tengely**: a tengely nem $0$-ról indul, hanem például $80$-ról vagy $90$-ről. Ettől egy pici különbség is **hatalmasnak tűnik** ránézésre!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MisleadingChartPair
        title="Átlagos pontszám két osztályban – ugyanaz az adat kétféleképp!"
        categories={['8.a', '8.b']}
        values={[82, 86]}
        truncatedMin={80}
        yMax={88}
        yStepLeft={2}
        yStepRight={22}
        yLabel="Pont"
      />
    ),
    caption: 'A bal oldali (csonkított) ábrán a 8.b oszlopa háromszor olyan magasnak tűnik, mint a 8.a-é, pedig a valóságban 86 csak alig 5%-kal több, mint 82!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Csak az oszlopok magasságának arányára hagyatkozunk',
    wrong: `„A bal oldali diagramon a 8.b oszlopa $3$-szor olyan magas, mint a 8.a-é, tehát a 8.b átlaga $3$-szor akkora.”`,
    why: `A tengely $80$-ról indul! A rajzolt magasságok csak a $80$ fölötti részt ($82-80=2$ és $86-80=6$) mutatják, nem magukat a számokat.`,
    right: `Mindig **a tengelyről leolvasott valódi számokat** hasonlítsd össze: a különbség $86 - 82 = 4$ pont, az arány pedig $\\frac{86}{82} \\approx 1{,}05$ (csak kb. $5\\%$-kal több).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Mire figyelj még félrevezető ábráknál?**
- **Egyenetlen skála:** ha a tengelyen az egyik ugrás $10$, a következő meg $50$, az eltorzítja a képet.
- **Eltérő szélességű oszlopok vagy 3D-s kördiagram:** a perspektíva miatt az elöl lévő körcikk nagyobbnak látszik, mint amekkora a szöge valójában.
- **Összehasonlítás két eltérő létszámú kördiagram között:** ha az egyik iskolában $50\\%$ (200 főből = 100 fő), a másikban $40\\%$ (400 főből = 160 fő) sportol, attól még a másodikban **többen** sportolnak, hiába kisebb a százalékos körcikk!`,
  },

  // ── Szintenkénti összefoglalók ───────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Először mindig ellenőrizd:** a címet, a tengelyek feliratát, a beosztást (mennyit ér egy rácsköz?) és a jelmagyarázatot!`,
      `**Képdiagram (piktogram):** $1$ egész ikon = a jelmagyarázatban megadott szám; $1$ **fél ikon** = annak pontosan a fele.`,
      `**Oszlopdiagram:** egyforma széles oszlopok, $0$-ról induló egyenletes skála. Két rácsvonal felénél az érték is a két szám felénél van.`,
      `**Csoportosított oszlopdiagram:** a színek jelentését a jelmagyarázatból olvasd le!`,
      `**Hiányzó oszlop:** az „összesen” értékből vond ki a többi leolvasott oszlop összegét, majd ellenőrizd összeadással!`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      `**Képdiagram:** figyeld a jelmagyarázatot és a fél ikonokat! A különbséget ikonokból is számolhatod, de a végén szorozz az egységgel.`,
      `**Csoportosított vs. halmozott oszlopdiagram:** csoportosítottnál közvetlenül leolvasható mindkét sorozat; halmozottnál a teljes magasság az összeg, a felső rész = felső határ $-$ alsó határ.`,
      `**Vonaldiagram:** a **legnagyobb érték** a legmagasabb pont, a **legnagyobb növekedés/csökkenés** a legmeredekebb szakasz (szomszédos pontok különbsége!).`,
      `**Kördiagram törtrészekkel:** az egész kör $= 1$ (összlétszám); fél $= \\frac{1}{2}$, negyed $= \\frac{1}{4}$, nyolcad $= \\frac{1}{8}$. A hiányzó szelet $= 1 - (\\text{többi szelet})$.`,
      `**Táblázat $\\leftrightarrow$ diagram:** mindig ellenőrizd, hogy a részek összege kiadja-e az „összesen” értéket!`,
    ],
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      `**Diagramolvasás alapja:** mindig ellenőrizd a tengelyek mértékegységét, a rácsközt, a jelmagyarázatot és azt, hogy $0$-ról indul-e az $y$-tengely.`,
      `**Halmozott oszlop- és vonaldiagram:** halmozottnál kivonással kapod a felső réteget; vonaldiagramon a legnagyobb növekedés a szomszédos pontok legnagyobb pozitív különbsége.`,
      `**Kördiagram aranyszabálya:** $360^\\circ = 100\\%$, $1\\% = 3{,}6^\\circ$. Szög $= \\frac{\\text{rész}}{\\text{összes}} \\cdot 360^\\circ = p \\cdot 3{,}6^\\circ$.`,
      `**Két kördiagram összevetése:** nagyobb százalék csak akkor jelent nagyobb darabszámot, ha az összlétszám ugyanakkora – mindig számolj konkrét fővel!`,
      `**Félrevezető diagramok:** a csonkított $y$-tengely optikailag felnagyítja a különbségeket; mindig a leolvasott számokból számolj, ne a ránézésre látható oszlopmagasságból.`,
    ],
  },

  // ── Gyors önellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy képdiagramon $1$ egész alma $= 6\\text{ kg}$. Hány kg almát jelent $3$ egész és $1$ fél alma?`,
        options: ['$18\\text{ kg}$', '$21\\text{ kg}$', '$24\\text{ kg}$'],
        correct: 1,
        feedback: `Egy egész alma $6\\text{ kg}$, fél alma $3\\text{ kg}$, tehát $3 \\cdot 6 + 3 = 21\\text{ kg}$.`,
      },
      {
        question: `Egy oszlopdiagram függőleges tengelyén a rácsvonalak $8$-asával haladnak ($0, 8, 16, 24$). Mennyi annak az oszlopnak az értéke, amelyik pontosan a $16$ és a $24$ félútjáig ér?`,
        levels: NEGYEDIK,
        options: ['$18$', '$20$', '$22$'],
        correct: 1,
        feedback: `A $16$ és $24$ közötti rácsköz $8$, ennek a fele $4$, tehát $16 + 4 = 20$.`,
      },
      {
        question: `Egy halmozott oszlopdiagramon a fiúk kék sávja $0$-tól $14$-ig tart, a lányok piros sávja $14$-től $26$-ig. Hány lány van ebben a csoportban?`,
        levels: FELSO,
        options: ['$26$', '$14$', '$12$'],
        correct: 2,
        feedback: `Halmozott diagramon a felső réteg értéke a különbség: $26 - 14 = 12$ lány.`,
      },
      {
        question: `Egy vonaldiagramon a napi eladások sorban: $15, 22, 20, 31, 34$. Melyik két nap között volt a **legnagyobb növekedés**?`,
        levels: FELSO,
        options: [`3. és 4. nap között`, `4. és 5. nap között`, `1. és 2. nap között`],
        correct: 0,
        feedback: `A növekedések: $+7$, $-2$, $+11$, $+3$. A legnagyobb a 3. és 4. nap közötti $+11$-es ugrás (hiába az 5. napon a legmagasabb az érték!).`,
      },
      {
        question: `Egy $32$ fős osztály kördiagramján a „foci” körcikk pontosan a kör **negyede** ($\\frac{1}{4}$), az „úszás” a kör **nyolcada** ($\\frac{1}{8}$). Hányan járnak úszni?`,
        levels: HATODIK,
        options: ['$8$ fő', '$4$ fő', '$6$ fő'],
        correct: 1,
        feedback: `A $32$ fő nyolcada: $32 : 8 = 4$ fő. (A foci negyede $32 : 4 = 8$ fő.)`,
      },
      {
        question: `Egy kördiagramon hány fokos középponti szög tartozik a **$15\\%$**-os körcikkhez?`,
        levels: NYOLCADIK,
        options: ['$15^\\circ$', '$45^\\circ$', '$54^\\circ$'],
        correct: 2,
        feedback: `Mivel $1\\% = 3{,}6^\\circ$, ezért $15\\% = 15 \\cdot 3{,}6^\\circ = 54^\\circ$. (Vagy: $10\\% = 36^\\circ$, $5\\% = 18^\\circ$, együtt $54^\\circ$.)`,
      },
      {
        question: `Egy csonkított $y$-tengelyes oszlopdiagram $50$-ről indul. Az A oszlop $55$-ig, a B oszlop $60$-ig ér. Igaz-e, hogy a B értéke kétszerese az A értékének?`,
        levels: NYOLCADIK,
        options: [`Igaz, mert a B oszlop kétszer olyan magas`, `Hamis, mert 60 nem kétszerese az 55-nek`, `Nem dönthető el`],
        correct: 1,
        feedback: `Hamis! A rajzolt magasságok valóban $5$ és $10$ (kétszeres), de ez a $50$-től mért csonkítás optikai csalódása. Valójában $60$ csak $5$-tel több $55$-nél.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott mintapéldákat, a tipikus felvételi buktatókat és a pontozott vizsgafeladatokat!`,
  },
];
