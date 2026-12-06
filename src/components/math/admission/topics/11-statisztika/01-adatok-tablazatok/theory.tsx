import type { ExamType, LessonBlock } from '../../../types';
import {
  FrequencyTableCard,
  GroupedIntervalsCard,
  TallyChartCard,
  TimetableCard,
  TwoWayTableCard,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 11.1 Adatok gyűjtése és rendezése, táblázatok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const adatokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén szinte minden évben van **táblázatos**, **strigulázós** vagy **menetrendes** feladat! Itt nem bonyolult képletekre van szükség, hanem **pontos olvasásra**, **áttekinthető rendszerezésre** és alapos ellenőrzésre. Aki biztosan eligazodik a sorok és oszlopok között, nagyon könnyen szerezhet biztos pontokat.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályosok központi írásbelijén a táblázatos feladatok gyakran a 2. vagy 3. feladatban jelennek meg: **gyakorisági táblázatok**, **hiányzó cellás kereszttáblák**, **változások és különbségek** kiolvasása, valamint a **relatív gyakoriság** (tört, tizedes tört, százalék) szerepelnek bennük.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén az adatelemző feladatok összetettebbek: **kétváltozós kereszttáblák**, **relatív gyakoriságból visszaszámolt létszámok** és **osztályközös csoportosítások** (` + '`[a; b)`' + ` intervallumhatárokkal) fordulnak elő. Ezek a középértékek és a diagramok biztos alapját adják.`,
  },

  // ── 1. Adatgyűjtés és strigulázás ────────────────────────────
  { type: 'section', title: 'Adatgyűjtés és strigulázás' },
  {
    type: 'definition',
    term: 'Adat, sokaság, strigulázás',
    body: `Amikor egy kérdésre válaszokat gyűjtünk (például megkérdezzük az osztályt, ki melyik gyümölcsöt szereti a legjobban, vagy leírjuk a dolgozatjegyeket), **adatokat** kapunk.
- A vizsgált személyek vagy tárgyak összessége a **sokaság** (például az egész 4.a osztály).
- A **nyers adatok** ömlesztett listája nehezen áttekinthető: *alma, körte, alma, banán, alma, banán, körte, alma, alma, szilva…*
- A **strigulázás** (rovásírásos számlálás) során minden előfordulásnál egy kis függőleges vonalat húzunk a megfelelő sorba, **5-ös csoportokba** rendezve.`,
  },
  {
    type: 'figure',
    figure: (
      <TallyChartCard
        title="Kedvenc gyümölcs a 4.a osztályban"
        categoryHeader="Gyümölcs"
        tallyHeader="Strigulák (5-ös csoportok)"
        countHeader="Tanulók"
        rows={[
          { label: 'Alma', tallyCount: 9 },
          { label: 'Banán', tallyCount: 7 },
          { label: 'Körte', tallyCount: 5 },
          { label: 'Szilva', tallyCount: 3 },
        ]}
        totalLabel="Összesen"
        totalValue="24"
      />
    ),
    caption: 'Négy függőleges vonalat az 5. ferdén áthúz: egy teljes csomag mindig pontosan 5 adatot jelent. Így egy pillantással látszik: alma = 5 + 4 = 9.',
  },
  {
    type: 'rule',
    title: 'Az 5-ös csoportosítás szabálya',
    body: `1. Minden kategóriához húzz egy függőleges vonalat ($|$), ahányszor az adat előfordul.
2. Minden **ötödik** vonallal ferdén húzd át az előző négyet — így **5-ös csomagokat** kapsz.
3. Összeszámláláskor csak az 5-ös csomagokat szorozd meg $5$-tel, és add hozzá a maradék vonalakat (pl. $3$ csomag és $2$ vonal $= 3 \\cdot 5 + 2 = 17$).`,
  },
  {
    type: 'tip',
    title: 'Húzd át a nyers listából, amit már beírtál!',
    body: `Ha egy hosszú számsorból vagy névsorból készítesz strigulázó táblázatot, **minden egyes adatot húzz át ceruzával**, amint behúztad érte a strigulát! A végén számold meg a nyers lista elemeit és a strigulák összegét: a két számnak **pontosan meg kell egyeznie**.`,
  },

  // ── 2. Gyakorisági táblázat és az összeg ellenőrzése ─────────
  { type: 'section', title: 'Gyakorisági táblázat és az összeg ellenőrzése' },
  {
    type: 'definition',
    term: 'Abszolút gyakoriság és gyakorisági táblázat',
    body: `Egy adat vagy kategória **gyakorisága** (más néven **abszolút gyakorisága**, jele gyakran $f$) megmutatja, hogy **hányszor fordul elő** az adott érték a megfigyelés során.
- A **gyakorisági táblázat** két fő részből áll: az értékekből (kategóriákból) és a hozzájuk tartozó gyakoriságokból.
- A gyakoriságok összege mindig megegyezik az **összes adat számával** (ezt gyakran $N$-nel jelöljük).`,
  },
  {
    type: 'figure',
    figure: (
      <FrequencyTableCard
        title="Matematika dolgozatjegyek a 6.b osztályban"
        headers={['Érdemjegy', 'Gyakoriság (fő)']}
        rows={[
          ['1 (elégtelen)', 1],
          ['2 (elégséges)', 3],
          ['3 (közepes)', 6],
          ['4 (jó)', 9],
          ['5 (jeles)', 6],
        ]}
        footer={['Összesen (N)', 25]}
        note="Ellenőrzés: 1 + 3 + 6 + 9 + 6 = 25 tanuló írt dolgozatot."
      />
    ),
    caption: 'A gyakorisági táblázat alján az „Összesen” sor megadja a sokaság létszámát (N = 25). Ha egyetlen gyakoriság hiányzik, az összegből kivonással pótolható.',
  },
  {
    type: 'rule',
    title: 'Hiányzó gyakoriság pótlása az összegből',
    body: `Ha ismered az összes adat számát ($N$) és az egyik kategória kivételével minden gyakoriságot, akkor a hiányzó gyakoriság:
$$f_{\\text{hiányzó}} = N - (\\text{többi gyakoriság összege})$$
Például ha $25$ diákból $1 + 3 + 6 + 6 = 16$ fő nem négyest kapott, akkor a négyesek száma $25 - 16 = 9$.`,
  },
  {
    type: 'mistake',
    title: 'A kategóriák számát keveri az adatok számával',
    wrong: `„A fenti dolgozatos táblázatban $5$ sor van, tehát $5$ adatunk van.”`,
    why: `Az $5$ csak a **különböző érdemjegyek** (kategóriák) száma. A tényleges megfigyelések (tanulók) számát mindig a **gyakoriságok összege** adja meg!`,
    right: `Az adatok száma $1 + 3 + 6 + 9 + 6 = 25$ fő. Ugyanígy figyelj arra is, hogy ha egy jegyet senki nem kapott (gyakorisága $0$), attól a kategória még szerepelhet a táblázatban!`,
  },

  // ── 3. Adatok rendezése, szélsőértékek és rangsor ────────────
  { type: 'section', title: 'Adatok rendezése, szélsőértékek és rangsor' },
  {
    type: 'definition',
    term: 'Rendezett adatsor, minimum, maximum, rangsor',
    body: `A számadatokat gyakran **növekvő** (legkisebbtől a legnagyobbig) vagy **csökkenő** (legnagyobbtól a legkisebbig) sorrendbe rendezzük.
- A **minimum** a legkisebb, a **maximum** a legnagyobb adat.
- A **rangsor** megmutatja, ki hányadik helyen végzett. Vigyázat: pontszámnál vagy távolugrásnál a **nagyobb** érték a jobb, de futóversenyen vagy úszásban a **kisebb idő** jelenti az első helyet!`,
  },
  {
    type: 'figure',
    figure: (
      <FrequencyTableCard
        title="60 méteres futóverseny – időeredmények"
        headers={['Versenyző', 'Idő (másodperc)', 'Helyezés']}
        rows={[
          ['Bence', '9,4 mp', '2. hely'],
          ['Dóra', '9,1 mp', '1. hely'],
          ['Gergő', '9,8 mp', '4. hely'],
          ['Lili', '9,5 mp', '3. hely'],
        ]}
        highlightCells={[{ row: 1, col: 1, tone: 'emerald' }, { row: 1, col: 2, tone: 'emerald' }]}
        note="Futásnál a legkisebb idő (9,1 mp) a győztes!"
        maxWidth={480}
      />
    ),
    caption: 'Rendezésnél mindig gondold végig a feladat jelentését: időnél a kisebb a jobb, pontszámnál a nagyobb a jobb.',
  },
  {
    type: 'text',
    body: `Táblázatoknál nagyon gyakoriak a **feltételes megszámlálások**. Figyelj a magyar szavak pontos matematikai jelentésére!

| Kifejezés | Jelentése | Példa (érdemjegyek: $1, 2, 3, 4, 5$) |
|---|---|---|
| **legalább $3$** | $3$ vagy annál több ($\\ge 3$) | $3, 4, 5$ (a $3$-as **benne van**!) |
| **több mint $3$** | szigorúan nagyobb $3$-nál ($> 3$) | $4, 5$ (a $3$-as **nincs benne**!) |
| **legfeljebb $3$** | $3$ vagy annál kevesebb ($\\le 3$) | $1, 2, 3$ (a $3$-as **benne van**!) |
| **kevesebb mint $3$** | szigorúan kisebb $3$-nál ($< 3$) | $1, 2$ (a $3$-as **nincs benne**!) |`,
  },
  {
    type: 'mistake',
    title: '„Több mint” és „legalább” összekeverése',
    wrong: `„Hányan kaptak **több mint 3-as** jegyet? Összeadom a 3-asok, 4-esek és 5-ösök számát.”`,
    why: `A „több mint $3$” azt jelenti, hogy **szigorúan nagyobb** $3$-nál — a $3$-as jegy nem több $3$-nál! A $3$-as csak a **„legalább 3”** kérdésnél számít bele.`,
    right: `„Több mint $3$-as” = csak a $4$-esek és $5$-ösök összege ($9 + 6 = 15$ fő). „Legalább $3$-as” = $3$-asok, $4$-esek és $5$-ösök összege ($6 + 9 + 6 = 21$ fő).`,
  },

  // ── 4. Menetrend és órarend olvasása ─────────────────────────
  { type: 'section', title: 'Menetrend és órarend olvasása' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételi egyik legkedveltebb táblázatos feladattípusa a **vonat- vagy buszmenetrend**, illetve az **iskolai órarend**. A táblázat minden sorában egy állomás (vagy tanóra), minden oszlopában pedig egy járat (vagy a hét egy napja) szerepel.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A menetrendek és időbeosztások valójában speciális táblázatok, ahol a sorok és oszlopok metszéspontjában **időpontok** állnak. A legtöbb hiba nem a leolvasásból, hanem az **időtartam kiszámításából** adódik.`,
  },
  {
    type: 'figure',
    figure: (
      <TimetableCard
        title="Budapest – Győr vonatmenetrend"
        badge="Délelőtt"
        headers={['Állomás', '1. vonat', '2. vonat', '3. vonat']}
        rows={[
          ['Budapest', '07:10', '08:15', '09:20'],
          ['Tatabánya', '07:55', '08:55', '10:05'],
          ['Komárom', '08:20', '09:18', '10:30'],
          ['Győr', '08:45', '09:40', '10:55'],
        ]}
        highlightCol={2}
      />
    ),
    caption: 'A kiemelt oszlop a 2. vonat útja: 08:15-kor indul Budapestről, 08:55-kor van Tatabányán, és 09:40-kor érkezik Győrbe.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <TimetableCard
        title="4.b osztály heti órarendje (1–4. óra)"
        badge="Hétfő–Csütörtök"
        headers={['Óra (idő)', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök']}
        rows={[
          ['1. (8:00–8:45)', 'Magyar', 'Matek', 'Magyar', 'Matek'],
          ['2. (8:55–9:40)', 'Matek', 'Tesi', 'Angol', 'Magyar'],
          ['3. (9:55–10:40)', 'Környezet', 'Magyar', 'Matek', 'Rajz'],
          ['4. (10:50–11:35)', 'Ének', 'Angol', 'Tesi', 'Tesi'],
        ]}
        highlightRow={1}
      />
    ),
    caption: 'Órarendnél a sor adja meg, hányadik óráról van szó, az oszlop pedig a napot. A 2. sorban látjuk minden nap 2. óráját.',
  },
  {
    type: 'rule',
    title: 'Időtartam számítása menetrendből (60 perces szabály)',
    body: `1 óra mindig **$60$ perc**, nem $100$! Ha az utazás átlép egy egész órát, **lépcsőzz az egész óráig**:
- Például a 2. vonat $08:15$-től $09:40$-ig utazik:
  - $08:15 \\to 09:00$: $45$ perc,
  - $09:00 \\to 09:40$: $40$ perc,
  - Összesen: $45 + 40 = 85$ perc $= 1$ óra $25$ perc.
- Azt is könnyen leolvashatod, **melyik a legutolsó járat**, amellyel még odaérsz egy adott időpontra: keresd meg a célállomás sorában a megadott időpontnál **kisebb vagy egyenlő legnagyobb** időt!`,
  },
  {
    type: 'mistake',
    title: 'A 100 perces óra csapdája',
    wrong: `„A vonat $07:55$-kor indul és $08:20$-kor érkezik, tehát az út $820 - 755 = 65$ perc.”`,
    why: `Aki egyszerűen kivonja egymásból a számokat, úgy számol, mintha egy óra $100$ perc lenne! Valójában $07:55$ után már csak $5$ perc van $08:00$-ig.`,
    right: `$07:55 \\to 08:00$ az $5$ perc, $08:00 \\to 08:20$ pedig $20$ perc, tehát az út összesen $5 + 20 = 25$ perc.`,
  },

  // ── 5. Összehasonlítás és különbségek táblázatból ────────────
  { type: 'section', title: 'Összehasonlítás és különbségek táblázatból' },
  {
    type: 'text',
    body: `A felvételi táblázatoknál ritkán elég egyetlen számot leolvasni — szinte mindig **össze kell hasonlítani** két sort, két oszlopot vagy két egymást követő időszakot:
- **Mennyivel több / kevesebb?** $\\longrightarrow$ **kivonás** (a nagyobból a kisebbet).
- **Hányszor annyi?** $\\longrightarrow$ **osztás** (a nagyobbat a kisebbel).
- **Melyik időszakban volt a legnagyobb változás (növekedés vagy csökkenés)?** $\\longrightarrow$ számold ki az **egymást követő** értékek különbségét, és hasonlítsd össze őket!`,
  },
  {
    type: 'figure',
    figure: (
      <FrequencyTableCard
        title="Könyvtári kölcsönzések száma (db)"
        headers={['Hónap', 'Mesekönyv', 'Ismeretterjesztő', 'Összesen']}
        rows={[
          ['Január', 42, 18, 60],
          ['Február', 56, 24, 80],
          ['Március', 51, 39, 90],
          ['Április', 68, 32, 100],
        ]}
        highlightCells={[
          { row: 2, col: 2, tone: 'emerald' },
          { row: 3, col: 1, tone: 'indigo' },
        ]}
        note="Ismeretterjesztő könyvből februárról márciusra volt a legnagyobb ugrás: 39 − 24 = +15 db."
      />
    ),
    caption: 'Mindig figyeld meg, hogy a feladat egyetlen kategória (pl. mesekönyv) vagy az összesített oszlop változását kérdezi-e!',
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a táblázat mértékegységét és a szorzószámot!',
    body: `Sok felvételi táblázat fejlécében apró betűvel ez áll: *„ezer Ft”*, *„száz fő”* vagy *„tíz darab”*. Ha a cellában $14$ szerepel, a fejléc pedig **ezer Ft**, akkor az érték valójában $14\\,000$ Ft! Mindig olvasd el a táblázat címét és a fejléceket, mielőtt számolni kezdesz.`,
  },

  // ── 6. Kétváltozós (kereszt)táblázatok és hiányzó cellák ─────
  { type: 'section', title: 'Kétváltozós (kereszt)táblázatok és hiányzó cellák' },
  {
    type: 'definition',
    term: 'Kereszttábla (kétváltozós táblázat)',
    body: `A **kereszttábla** egyszerre **két szempont** szerint csoportosítja a sokaságot: az egyik szempont a **sorokban** (pl. fiúk / lányok), a másik az **oszlopokban** (pl. sportágak) szerepel. Minden belső cella azt mutatja meg, hányan felelnek meg **mindkét** feltételnek egyszerre.`,
  },
  {
    type: 'figure',
    figure: (
      <TwoWayTableCard
        title="Sportágválasztás az évfolyamon (fő)"
        cornerLabel="Nem / Sport"
        colHeaders={['Foci', 'Úszás', 'Röplabda']}
        rowHeaders={['Fiúk', 'Lányok']}
        cells={[
          [18, 9, 5],
          [6, 11, 15],
        ]}
        rowTotals={[32, 32]}
        colTotals={[24, 20, 20]}
        grandTotal={64}
      />
    ),
    caption: 'A jobb szélső oszlop a sorösszegeket (32 fiú, 32 lány), az alsó sor az oszlopösszegeket (24 foci, 20 úszás, 20 röplabda), a jobb alsó sarok pedig a főösszeget (64 fő) mutatja.',
  },
  {
    type: 'rule',
    title: 'A kereszttábla zárószabálya és a hiányzó cellák pótlása',
    body: `- A **sorösszegek összege** mindig megegyezik az **oszlopösszegek összegével**, és mindkettő a jobb alsó sarokban álló **főösszeget** adja: $32 + 32 = 24 + 20 + 20 = 64$.
- Ha több cella is hiányzik a táblázatból, **ne találgass!** Keress olyan sort vagy oszlopot, amelyből **csak egyetlen** szám hiányzik: azt kivonással (vagy összeadással) azonnal megkapod.
- Amint beírtál egy új számot, nézd meg, melyik másik sorban vagy oszlopban maradt már csak egyetlen kérdőjel — így láncreakció-szerűen az egész táblázat kitölthető!`,
  },
  {
    type: 'figure',
    figure: (
      <TwoWayTableCard
        title="Hiányzó cellás kereszttábla – honnan induljunk?"
        cornerLabel="Osztály / Nyelv"
        colHeaders={['Angol', 'Német']}
        rowHeaders={['6.a', '6.b']}
        cells={[
          [14, '?'],
          ['?', 12],
        ]}
        rowTotals={[26, '?']}
        colTotals={[30, '?']}
        grandTotal={54}
      />
    ),
    caption: '1. lépés: a 6.a sorban csak 1 adat hiányzik → Német: 26 − 14 = 12. 2. lépés: az Angol oszlopban 30 − 14 = 16 (6.b). 3. lépés: 6.b összesen = 16 + 12 = 28; Német összesen = 12 + 12 = 24. Ellenőrzés: 26 + 28 = 54 és 30 + 24 = 54 ✓',
  },

  // ── 7. Relatív gyakoriság: tört, tizedes tört, százalék ──────
  { type: 'section', title: 'Relatív gyakoriság: tört, tizedes tört, százalék', levels: FELSO },
  {
    type: 'definition',
    term: 'Relatív gyakoriság',
    levels: FELSO,
    body: `A **relatív gyakoriság** (jele gyakran $r$ vagy $g$) megmutatja, hogy egy adott kategória az **összes adat mekkora része**. Képlete:
$$\\text{relatív gyakoriság} = \\frac{\\text{abszolút gyakoriság}}{\\text{összes adat száma}} = \\frac{f}{N}$$
Háromféle alakban szokás megadni: **közönséges törtként**, **tizedes törtként** és **százalékban**.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FrequencyTableCard
        title="Hogyan járnak iskolába a 8.a diákjai? (N = 25 fő)"
        headers={['Közlekedés', 'Gyakoriság (f)', 'Tört', 'Tizedes', 'Százalék']}
        rows={[
          ['Gyalog', 10, '10/25 = 2/5', '0,40', '40%'],
          ['Busz', 8, '8/25', '0,32', '32%'],
          ['Kerékpár', 5, '5/25 = 1/5', '0,20', '20%'],
          ['Autó', 2, '2/25', '0,08', '8%'],
        ]}
        footer={['Összesen', 25, '1', '1,00', '100%']}
        maxWidth={540}
      />
    ),
    caption: 'Ugyanaz a relatív gyakoriság három alakban: pl. 8/25 = 32/100 = 0,32 = 32%. Az oszlopösszeg mindig 1 (azaz 100%).',
  },
  {
    type: 'rule',
    title: 'A relatív gyakoriság alaptulajdonságai és visszaszámítás',
    levels: FELSO,
    body: `1. Minden relatív gyakoriság $0$ és $1$ között van ($0\\%$ és $100\\%$ között).
2. Az összes kategória relatív gyakoriságának összege mindig pontosan **$1$** (illetve **$100\\%$**).
3. **Gyakoriság kiszámítása relatív gyakoriságból:** $f = r \\cdot N$. Például ha $N = 40$ fő és a buszosok relatív gyakorisága $0{,}35$ ($35\\%$), akkor $f = 0{,}35 \\cdot 40 = 14$ fő.
4. **Összlétszám visszaszámítása (8. o. kedvenc!):** ha $f$ és $r$ ismert, akkor $N = \\frac{f}{r}$. Például ha $6$ fő jelenti a $15\\%$-ot ($0{,}15$), akkor $N = 6 : 0{,}15 = 40$ fő.`,
  },
  {
    type: 'tip',
    title: 'Gyors százalékra váltás szép nevezőknél',
    levels: FELSO,
    body: `Ha az összlétszám $N = 20, 25, 40, 50$, ne ossz feleslegesen írásban! Bővítsd a törtet $100$-ra:
- $N = 20$: szorozd meg $5$-tel (pl. $\\frac{7}{20} = \\frac{35}{100} = 35\\%$).
- $N = 25$: szorozd meg $4$-gyel (pl. $\\frac{8}{25} = \\frac{32}{100} = 32\\%$).
- $N = 50$: szorozd meg $2$-vel (pl. $\\frac{13}{50} = \\frac{26}{100} = 26\\%$).
- $N = 40$: oszd $2$-vel, majd szorozd $5$-tel (pl. $\\frac{14}{40} = \\frac{7}{20} = 35\\%$).`,
  },

  // ── 8. Osztályközös csoportosítás és intervallumhatárok ──────
  { type: 'section', title: 'Osztályközös csoportosítás és intervallumhatárok', levels: NYOLCADIK },
  {
    type: 'definition',
    term: 'Osztályköz (intervallum) és osztályszélesség',
    levels: NYOLCADIK,
    body: `Ha sok különböző mérési adatunk van (például $30$ diák testmagassága cm-ben, vagy egy versenyen elért pontszámok $0$-tól $50$-ig), nem érdemes minden egyes számhoz külön sort nyitni. Ilyenkor az adatokat **osztályközökbe** (intervallumokba) soroljuk.
- Az osztályköz két végpontja az **alsó határ** és a **felső határ**, különbségük az **osztályszélesség** (pl. $[150; 160)$ szélessége $160 - 150 = 10$ cm).
- A szögletes zárójel **$[$** azt jelenti, hogy a határ **beletartozik** az osztályba; a gömbölyű zárójel **$)$** azt jelenti, hogy **nem tartozik bele**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GroupedIntervalsCard
        title="8. évfolyamos diákok testmagassága (N = 40 fő)"
        unit="cm"
        ticks={[150, 160, 170, 180, 190]}
        highlightBoundary={160}
        showRelFreq
        rows={[
          { label: '[150; 160)', count: 6, relFreq: '15%' },
          { label: '[160; 170)', count: 16, relFreq: '40%', highlight: true },
          { label: '[170; 180)', count: 14, relFreq: '35%' },
          { label: '[180; 190)', count: 4, relFreq: '10%' },
        ]}
      />
    ),
    caption: 'A pontosan 160 cm magas diák a [160; 170) osztályba kerül (teli pötty), nem a [150; 160) osztályba (üres karika)!',
  },
  {
    type: 'rule',
    title: 'Mit tudunk és mit NEM tudunk kiolvasni osztályközös táblázatból?',
    levels: NYOLCADIK,
    body: `- **Pontos darabszám határnál:** hányan legalább $170$ cm magasak? A $[170; 180)$ és $[180; 190)$ osztályok összege: $14 + 4 = 18$ fő (pontos!).
- **Ami NEM olvasható le pontosan:** nem tudjuk megmondani, ki pontosan hány cm magas (például hányan pontosan $165$ cm-esek, vagy pontosan mennyi a legmagasabb diák magassága — csak annyit tudunk, hogy $180$ cm és $190$ cm közé esik).`,
  },
  {
    type: 'mistake',
    title: 'A határérték rossz osztályba sorolása',
    levels: NYOLCADIK,
    wrong: `„A $160$ cm-es diákot a $[150; 160)$ osztályba teszem, mert ott is szerepel a $160$.”`,
    why: `A gömbölyű zárójel **$)$** kizárja a felső határt! Ha mindkét helyre beszámolnánk, a diákot kétszer számolnánk meg.`,
    right: `A $[a; b)$ jelölésnél minden pontosan $b$-vel egyenlő adat a **következő**, $[b; c)$ osztályba tartozik ($160 \\in [160; 170)$).`,
  },

  // ── 9. Táblázatos felvételi stratégiák és ellenőrzés ─────────
  { type: 'section', title: 'Táblázatos felvételi stratégiák és ellenőrzés' },
  {
    type: 'rule',
    title: 'Az 5 lépéses táblázat-olvasási rutin',
    body: `1. **Cím és mértékegység:** mit ábrázol a táblázat, és milyen egységben (fő, db, ezer Ft, perc)?
2. **Fejlécek:** melyik szempont van a sorokban, és melyik az oszlopokban?
3. **Összegek ellenőrzése:** add össze a gyakoriságokat! Kereszttáblánál ellenőrizd, hogy a sorösszegek és oszlopösszegek összege egyezik-e.
4. **Kérdés kulcsszavai:** húzd alá a *legalább / több mint / legfeljebb / kevesebb mint / mennyivel / hányszor* szavakat!
5. **Visszaellenőrzés:** ha hiányzó cellát pótoltál, számold újra az adott sor és oszlop összegét is!`,
  },
  {
    type: 'figure',
    figure: (
      <TwoWayTableCard
        title="Ellenőrzési példa: kész táblázat visszaszámolása"
        cornerLabel="Jegy / Csoport"
        colHeaders={['A csoport', 'B csoport']}
        rowHeaders={['Jeles (5)', 'Jó (4)', 'Egyéb']}
        cells={[
          [7, 5],
          [6, 8],
          [3, 3],
        ]}
        rowTotals={[12, 14, 6]}
        colTotals={[16, 16]}
        grandTotal={32}
      />
    ),
    caption: 'Gyors záróellenőrzés: 12 + 14 + 6 = 32 és 16 + 16 = 32. Ha mindkét irányból ugyanaz a főösszeg jön ki, a kitöltés hibátlan!',
  },

  // ── Szintenkénti összefoglaló ────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Strigulázás:** négy függőleges vonalat az 5. ferdén áthúz — egy csomag mindig $5$ adatot jelent.`,
      `**Gyakorisági táblázat:** a darabszámok összege megadja az összes megkérdezett vagy megmért adat számát.`,
      `**Rangsor és kulcsszavak:** futásnál a kisebb idő a jobb; a „legalább 3” tartalmazza a 3-at, a „több mint 3” nem!`,
      `**Menetrend és órarend:** 1 óra $= 60$ perc! Óraátlépéskor lépcsőzz az egész óráig.`,
      `**Kereszttábla:** mindig olyan sorból vagy oszlopból indulj, ahol csak egyetlen szám hiányzik.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      `**Gyakorisági táblázat:** a gyakoriságok összege $N$; hiányzó gyakoriság $= N - (\\text{többi összege})$.`,
      `**Összehasonlítás:** „mennyivel több” $\\to$ kivonás; „hányszor annyi” $\\to$ osztás; figyeld a mértékegységet és a *legalább / több mint* különbségét!`,
      `**Kereszttábla:** a sorösszegek összege $=$ az oszlopösszegek összege $=$ főösszeg; mindig az egyetlen hiányzót tartalmazó sor/oszlop az első lépés.`,
      `**Relatív gyakoriság:** $r = \\frac{f}{N}$, felírható törtként, tizedes törtként és százalékban; a relatív gyakoriságok összege mindig $1$ ($100\\%$).`,
    ],
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      `**Gyakoriság és relatív gyakoriság:** $r = \\frac{f}{N}$, innen $f = r \\cdot N$ és $N = \\frac{f}{r}$. A relatív gyakoriságok összege mindig $1$ ($100\\%$).`,
      `**Kereszttáblák:** sorösszegek összege $=$ oszlopösszegek összege $=$ főösszeg; többlépéses kitöltésnél mindig az egyismeretlenes sor/oszlop nyitja a láncolatot.`,
      `**Osztályközös csoportosítás:** $[a; b)$ esetén az $a$ beletartozik, a $b$ már a következő osztályba esik; pontos egyedi értékek nem, de határok feletti/alatti darabszámok pontosan leolvashatók.`,
      `**Ellenőrzés:** mindig nézd meg a mértékegységet, a *legalább / több mint* megfogalmazást, és ellenőrizd a sor- és oszlopösszegeket!`,
    ],
  },

  // ── Gyors önellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy strigulázó táblázatban a „Kutya” sorban $3$ teljes 5-ös csomag és még $4$ függőleges vonal látható. Hányan választották a kutyát?`,
        levels: NEGYEDIK,
        options: ['$14$', '$19$', '$20$'],
        correct: 1,
        feedback: `Három 5-ös csomag az $3 \\cdot 5 = 15$, plusz $4$ vonal: $15 + 4 = 19$.`,
      },
      {
        question: `Egy vonat $08:40$-kor indul és $09:15$-kor érkezik meg. Hány percig tart az út?`,
        levels: NEGYEDIK,
        options: ['$35$ perc', '$75$ perc', '$25$ perc'],
        correct: 0,
        feedback: `$08:40$-től $09:00$-ig $20$ perc, $09:00$-tól $09:15$-ig $15$ perc: összesen $20 + 15 = 35$ perc.`,
      },
      {
        question: `Egy $28$ fős osztályban a dolgozatjegyek gyakorisága: $1$-es: $0$ fő, $2$-es: $4$ fő, $3$-as: $7$ fő, $4$-es: $?$ fő, $5$-ös: $8$ fő. Hányan kaptak $4$-est?`,
        options: ['$8$ fő', '$9$ fő', '$10$ fő'],
        correct: 1,
        feedback: `Az ismert gyakoriságok összege $0 + 4 + 7 + 8 = 19$, így a $4$-esek száma $28 - 19 = 9$ fő.`,
      },
      {
        question: `Ugyanebben az osztályban ($2$-es: $4$, $3$-as: $7$, $4$-es: $9$, $5$-ös: $8$) hányan kaptak **több mint 3-as** jegyet?`,
        options: ['$24$ fő', '$17$ fő', '$9$ fő'],
        correct: 1,
        feedback: `A „több mint $3$-as” csak a $4$-eseket és az $5$-ösöket jelenti: $9 + 8 = 17$ fő. (A $3$-as nincs benne!)`,
      },
      {
        question: `Egy kereszttáblában $15$ fiú és $17$ lány szerepel. Közülük $14$-en járnak angolra, a többiek németre. Hányan járnak németre?`,
        options: ['$18$ fő', '$16$ fő', '$19$ fő'],
        correct: 0,
        feedback: `A főösszeg $15 + 17 = 32$ fő. Mivel $14$-en angolra járnak, németre $32 - 14 = 18$ fő jár.`,
      },
      {
        question: `Egy $25$ fős osztályban $7$ diák szemüveges. Mekkora a szemüvegesek relatív gyakorisága százalékban?`,
        levels: FELSO,
        options: ['$25\\%$', '$28\\%$', '$35\\%$'],
        correct: 1,
        feedback: `$\\frac{7}{25} = \\frac{28}{100} = 0{,}28 = 28\\%$.`,
      },
      {
        question: `Egy felmérésben $12$ fő választotta a teniszt, ami $15\\%$-os relatív gyakoriságot jelent. Hányan vettek részt összesen a felmérésben?`,
        levels: NYOLCADIK,
        options: ['$60$ fő', '$80$ fő', '$90$ fő'],
        correct: 1,
        feedback: `$N = \\frac{f}{r} = \\frac{12}{0{,}15} = 80$ fő. (Ellenőrzés: $80 \\cdot 0{,}15 = 12$.)`,
      },
      {
        question: `Egy pontszámtáblázat osztályközei $[0; 10)$, $[10; 20)$, $[20; 30)$, $[30; 40]$. Melyik osztályba kerül a pontosan $20$ pontos dolgozat?`,
        levels: NYOLCADIK,
        options: ['$[10; 20)$', '$[20; 30)$', 'Mindkettőbe'],
        correct: 1,
        feedback: `A $[10; 20)$ osztályban a $20$ mellett gömbölyű zárójel van, így nem tartozik bele; a $[20; 30)$ osztályban szögletes zárójel jelzi, hogy a $20$ ide tartozik.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott mintapéldákat, a tipikus felvételi buktatókat és a pontozott vizsgafeladatokat!`,
  },
];
