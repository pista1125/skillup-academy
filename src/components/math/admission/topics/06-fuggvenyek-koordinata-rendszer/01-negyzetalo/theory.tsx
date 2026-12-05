import type { ExamType, LessonBlock } from '../../../types';
import {
  ChessGridFigure,
  CompassDisplacementFigure,
  GridPathFigure,
  ShortestPathsGridFigure,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Sakktábla-jelölés (oszlop, majd sor):** először az **oszlopot** olvassuk le (betű: $A, B, C\\dots$), utána a **sort** (szám: $1, 2, 3\\dots$), például $B3$.`,
  `**Négy fő irány:** a négyzethálón a **fel** (Észak, É), **jobbra** (Kelet, K), **le** (Dél, D) és **balra** (Nyugat, Ny) irányokba lépünk. A kiinduló mező még $0$ lépés!`,
  `**Irányváltás és visszafelé vezető út:** a visszafelé vezető útvonalhoz minden lépést **ellentétes irányúra** cserélünk (jobbra $\\leftrightarrow$ balra, fel $\\leftrightarrow$ le), és **fordított sorrendben** tesszük meg őket.`,
  `**Ellentétes lépések:** ha ugyanazon a vonalon előbb jobbra, majd balra lépsz, a két lépés **csökkenti egymást** (például $4$ jobbra, majd $1$ balra ugyanoda visz, mint $3$ jobbra).`,
];

const SUMMARY_HATODIK = [
  `**Helymeghatározás oszlop–sor párokkal:** sakktáblán ($B4$) és számokkal jelölt négyzethálón is mindig az **első szám/betű az oszlop (vízszintesen)**, a **második a sor (függőlegesen)**.`,
  `**Legrövidebb út négyzethálón (Manhattan-távolság):** ha csak rácsvonalakon haladhatsz (jobbra, balra, fel, le), a legrövidebb út hossza a vízszintes és a függőleges távolság összege — bármilyen sorrendben lépkedve, amíg nem lépsz rossz irányba!`,
  `**Akadály kikerülése:** ha egy mező vagy csomópont le van zárva, keress olyan utat, amely **nem lép vissza** (így is megmarad a legrövidebb hossz); ha kötelező visszalépni, az $+2$ többletlépést jelent.`,
  `**Híd a koordináta-rendszerhez:** az *„először jobbra az oszlopba, aztán fel a sorba”* gondolat pontosan a következő lecke, a derékszögű koordináta-rendszer alapja.`,
];

const SUMMARY_NYOLCADIK = [
  `**Elmozdulások összevonása:** a vízszintes lépéseket ($+$ jobbra, $-$ balra) és a függőleges lépéseket ($+$ fel, $-$ le) külön-külön összegezve azonnal megkapjuk a **nettó (eredő) elmozdulást** — míg az **összes megtett út** a lépésszámok összege.`,
  `**Legrövidebb utak száma rácson (Pascal-módszer):** ha csak jobbra és fel léphetsz, írj $1$-est a startpontba, majd minden további csomópontba írd a **bal oldali** és az **alsó** szomszédjában lévő szám összegét (akadályhoz $0$-t írj)!`,
  `**Sakktábla- és lépésrejtvények:** a bástya csak sorban/oszlopban, a futó átlósan, a huszár $(2; 1)$ L-alakban lép (minden lépéssel színt vált a táblán!).`,
  `**Átmenet a derékszögű koordináta-rendszerbe:** ha a kezdőponttól **balra** vagy **lefelé** is engedünk lépéseket, negatív számokra van szükségünk — ez vezet el a következő leckében a teljes sík leírásához.`,
];

/**
 * 6.1 Tájékozódás négyzethálón, helymeghatározás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const negyzetaloTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Biztosan láttál már sakktáblát, torpedójátékot vagy térképet, ahol kis négyzetek segítenek megtalálni a kincset! A 4. osztályos felvételin gyakran kérnek ilyen feladatokat: meg kell adnod egy bábu pontos helyét (**sakktábla-jelöléssel**, például $B3$), követned kell egy lépéssorozatot (*„2 jobbra, 3 fel”*), vagy meg kell mondanod, merre fordulj. Ebben a leckében biztos alapokat szerzel a négyzethálós tájékozódáshoz!`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a négyzethálós tájékozódás már nem csak az egyes mezők leolvasását jelenti. Össze kell hasonlítanod több útvonal hosszát, meg kell találnod a **legrövidebb utat** a rácson akadályok mellett is, és az *„először oszlop, aztán sor”* szabály segítségével felkészülsz a következő lecke fő témájára, a koordináta-rendszerre!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a négyzethálós feladatok gyakran kombinatorikus vagy logikai köntösben jelennek meg: **összetett lépéssorozatokat** kell összevonnod, meg kell különböztetned a **megtett út hosszát** az **eredő elmozdulástól**, és meg kell számolnod, **hányféleképpen** juthatsz el a starttól a célig a legrövidebb úton (akár akadályok kikerülésével). Ez a lecke egyúttal közvetlen belépő a derékszögű koordináta-rendszerbe.`,
  },

  // ── 1. Helymeghatározás sakktáblán és négyzethálón (Minden szint) ──
  { type: 'section', title: 'Helymeghatározás sakktáblán és négyzethálón' },
  {
    type: 'definition',
    term: 'Oszlop–sor jelölés (sakktábla-jelölés)',
    body: `A négyzetháló vagy sakktábla minden egyes mezőjét egyértelműen azonosíthatjuk két adattal:
- az **oszlop** jelével (függőleges sáv, alulról leolvasva: $A, B, C, D\\dots$ vagy $1, 2, 3\\dots$),
- a **sor** jelével (vízszintes sáv, bal oldalon leolvasva: $1, 2, 3, 4\\dots$).

A két jelet egymás után írjuk: például **$B3$** azt a mezőt jelenti, amely a **$B$ oszlop** és a **$3$. sor** metszésében van.`,
  },
  {
    type: 'rule',
    title: 'Az arany sorrend: először az oszlop, utána a sor!',
    body: `Hogyan találod meg biztosan a **$D4$** mezőt?
1. Keresd meg alul a **$D$ oszlopot** (számold meg balról a 4. oszlopot).
2. Indulj el felfelé ebben az oszlopban egészen a **$4$. sorig**!
3. Ahol a $D$ oszlop és a $4$. sor találkozik, ott van a **$D4$** mező.

*Könnyű megjegyezni:* az ábécében és a beszédben is előbb van a **betű ($D$)**, utána a **szám ($4$)** — a lépésnél is előbb **oldalra** keresünk, utána **felfelé**!`,
  },
  {
    type: 'figure',
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4', '5']}
        colHeader="Oszlopok (először ezt keresd!)"
        rowHeader="Sorok (utána ezt!)"
        cells={[
          { col: 1, row: 2, label: 'B3', tone: 'indigo' },
          { col: 3, row: 3, label: 'D4', tone: 'emerald' },
          { col: 4, row: 1, label: 'E2', tone: 'purple' },
        ]}
        title="Helymeghatározás 5×5-ös négyzethálón"
        footer="B3 = B oszlop, 3. sor | D4 = D oszlop, 4. sor | E2 = E oszlop, 2. sor"
      />
    ),
    caption: 'Mindig alul nézd meg az oszlopot (betű), majd haladj felfelé a megfelelő sorig (szám).',
  },
  {
    type: 'mistake',
    title: 'Felcseréli az oszlopot és a sort',
    wrong: `„A $B3$ mező a $2$. oszlopban és a $3$. sorban van, vagyis ugyanaz, mint a $C2$.”`,
    why: `A sorrend szigorú! A $B3$ a **$B$ oszlop $3$. sora**, míg a $C2$ a **$C$ oszlop $2$. sora** — ez két teljesen különböző mező.`,
    right: `Először mindig az **oszlopot** keresd meg ($B$, azaz a 2. oszlop), és csak utána menj fel a **3. sorba**!`,
  },

  // ── 2. Lépések, irányok és útvonalak a négyzethálón (Minden szint) ─
  { type: 'section', title: 'Lépések, irányok és útvonalak a négyzethálón' },
  {
    type: 'rule',
    title: 'A négy alapirány és a lépésszámlálás szabálya',
    body: `Amikor négyzethálón (mezőről mezőre vagy csomópontról csomópontra) haladunk, négy irányt használunk. Gyakran az égtájak kezdőbetűivel is találkozol:

| Hétköznapi irány | Égtáj rövidítése | Ellentétes irány |
|---|---|---|
| **fel** | **É** (Észak) | **le** (**D**, Dél) |
| **jobbra** | **K** (Kelet) | **balra** (**Ny**, Nyugat) |
| **le** | **D** (Dél) | **fel** (**É**, Észak) |
| **balra** | **Ny** (Nyugat) | **jobbra** (**K**, Kelet) |

*Fontos:* egy lépés mindig **egy szomszédos mezőre** (vagy rácspontra) való átlépést jelent! A kiinduló helyed **még $0$ lépés**, az első szomszéd az **$1$. lépés**.`,
  },
  {
    type: 'figure',
    figure: (
      <GridPathFigure
        cols={5}
        rows={4}
        colLabels={['0', '1', '2', '3', '4', '5']}
        rowLabels={['0', '1', '2', '3', '4']}
        start={{ c: 1, r: 1, label: 'S' }}
        end={{ c: 4, r: 3, label: 'C' }}
        paths={[
          {
            nodes: [
              [1, 1],
              [2, 1],
              [3, 1],
              [3, 2],
              [3, 3],
              [4, 3],
            ],
            tone: 'indigo',
            showArrows: true,
          },
        ]}
        compass
        title="Útvonal követése: 2 jobbra, 2 fel, 1 jobbra"
        footer="Összesen 2 + 2 + 1 = 5 lépés az S pontból a C pontba"
      />
    ),
    caption: 'A kék nyilak az S pontból előbb 2-t jobbra, majd 2-t fel, végül 1-et jobbra vezetnek a C célpontig.',
  },
  {
    type: 'tip',
    title: 'Az ellentétes irányú lépések csökkentik egymást!',
    body: `Ha egy útvonalban szerepel **jobbra** és **balra** is (vagy **fel** és **le** is), könnyen megnézheted, mennyit jutottál előre összesen:
- Például: **$3$ jobbra, majd $1$ balra** $\\implies 3 - 1 = \\mathbf{2\\text{ jobbra}}$ (a megtett lépések száma viszont $3 + 1 = 4$ lépés!).
- Ha ugyanannyit lépsz jobbra, mint balra ($2$ jobbra, $2$ balra), és ugyanannyit fel, mint le ($1$ fel, $1$ le), akkor pontosan **visszajutsz a kiindulópontba**!`,
  },
  {
    type: 'mistake',
    title: 'Beleszámolja a kiinduló pontot vagy mezőt is a lépésekbe',
    levels: NEGYEDIK,
    wrong: `„A $B2$ mezőből elindultam a $D2$ mezőre: $B2$, $C2$, $D2$ — az három lépés!”`,
    why: `A $B2$ mezőn még **egy helyben állsz**, nem léptél semmit! Csak az átlépések (a nyilak) számítanak lépésnek.`,
    right: `$B2 \\to C2$ (1. lépés), majd $C2 \\to D2$ (2. lépés) — ez összesen **$2$ lépés jobbra**.`,
  },

  // ── 3. Irányváltások, fordulások és visszafelé vezető út (4. oszt.) ─
  {
    type: 'section',
    title: 'Irányváltások, fordulások és visszafelé vezető út',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'Merre nézel egy fordulás után, és hogyan jutsz haza?',
    levels: NEGYEDIK,
    body: `Képzeld magad a bábu helyébe! Két fontos szabály segít a 4. osztályos feladatokban:

1. **Fordulások ($90^\\circ$-os negyedfordulat):**
   - Ha **Észak (fel)** felé nézel és **jobbra** fordulsz $\\to$ **Kelet (jobbra)** felé nézel.
   - Ha **Kelet (jobbra)** felé nézel és **jobbra** fordulsz $\\to$ **Dél (le)** felé nézel.
   - Ha kétszer ugyanarra fordulsz ($180^\\circ$, „hátra arc”) $\\to$ az **ellentétes** irányba nézel!

2. **Visszafelé vezető út (visszaút):**
   Ha $A$-ból $B$-be az út: *„$2$ jobbra, majd $3$ fel”*, akkor $B$-ből vissza $A$-ba:
   - megfordítjuk a lépések **sorrendjét**, és
   - minden irányt az **ellentétesére** cserélünk: *„$3$ le, majd $2$ balra”*!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <CompassDisplacementFigure
        mode="compass"
        fromDir="É"
        turnText="90° jobbra fordulás"
        toDir="K"
        title="Fordulás az égtájak között"
      />
    ),
    caption: 'Ha észak (fel) felé haladsz és jobbra fordulsz, kelet (jobbra) felé haladsz tovább.',
  },

  // ── 4. A legrövidebb út és akadályok kikerülése (6. és 8. oszt.) ──
  {
    type: 'section',
    title: 'A legrövidebb út és akadályok kikerülése',
    levels: FELSO,
  },
  {
    type: 'definition',
    term: 'Legrövidebb út négyzethálón (Manhattan-távolság)',
    levels: FELSO,
    body: `Ha a négyzethálón csak **vízszintesen és függőlegesen** (az utcák hálózatán) haladhatunk, akkor két pont közötti **legrövidebb út hossza** pontosan a vízszintes és a függőleges elmozdulások összege:
$$
L_{\\text{min}} = \\text{vízszintes lépések száma} + \\text{függőleges lépések száma}.
$$
Ezt azért hívják **Manhattan-távolságnak**, mert a derékszögű utcahálózatban nem vághatsz át a háztömbökön átlósan — mindig pontosan ugyanannyit kell menned kelet–nyugati és észak–déli irányban is.`,
  },
  {
    type: 'rule',
    title: 'Mikor hosszabb az út, és mit okoz egy akadály?',
    levels: FELSO,
    body: `- **Kerülő nélkül:** ha az egyik pontból a másikba $4$ lépés jobbra és $3$ lépés fel visz el, akkor **minden olyan útvonal pontosan $4 + 3 = 7$ lépés**, amelyben csak **jobbra** és **fel** lépsz (bármilyen sorrendben!).
- **Kerülő az akadály miatt:**
  - Ha az akadályt úgy tudod kikerülni, hogy közben továbbra is **csak jobbra és fel** lépsz, az út **továbbra is $7$ lépés** marad!
  - Ha viszont az akadály miatt kénytelen vagy egy lépést **visszafelé** (balra vagy le) tenni, akkor azt később **vissza is kell hoznod**, így minden ilyen kitérő pontosan **+2 többletlépést** ad hozzá a legrövidebb úthoz.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <GridPathFigure
        cols={4}
        rows={3}
        start={{ c: 0, r: 0, label: 'S' }}
        end={{ c: 4, r: 3, label: 'C' }}
        blockedNodes={[[2, 1]]}
        paths={[
          {
            nodes: [
              [0, 0],
              [1, 0],
              [1, 1],
              [1, 2],
              [2, 2],
              [3, 2],
              [4, 2],
              [4, 3],
            ],
            tone: 'emerald',
            showArrows: true,
          },
          {
            nodes: [
              [0, 0],
              [2, 0],
              [3, 0],
              [3, 1],
              [4, 1],
              [4, 3],
            ],
            tone: 'indigo',
            dashed: true,
            showArrows: true,
          },
        ]}
        title="Két különböző, mégis egyforma hosszú legrövidebb út (4 + 3 = 7 lépés)"
        footer="A (2; 1) akadály kikerülhető balra vagy le lépés nélkül is!"
      />
    ),
    caption: 'A zöld és a szaggatott kék útvonal is kikerüli a piros akadályt, és mindkettő pontosan 7 lépés hosszú.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Híd a koordináta-rendszerhez (mi jön a 6.2-es leckében?):**
Ha a sakktábla betűi ($A, B, C, D\\dots$) helyett az oszlopokat is **számokkal** jelöljük, akkor minden mező vagy rácspont helye egy rendezett **számpárral** adható meg:
- először az **oszlopszám** (mennyit léptünk jobbra),
- utána a **sorszám** (mennyit léptünk felfelé), például $(3; 2)$.
A következő leckében pontosan ezzel a számpáros helymeghatározással — a **koordináta-rendszerrel** — fogsz megismerkedni!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <ChessGridFigure
        colLabels={['1', '2', '3', '4', '5']}
        rowLabels={['1', '2', '3', '4', '5']}
        checkerboard={false}
        colHeader="1. szám: oszlop (jobbra)"
        rowHeader="2. szám: sor (fel)"
        cells={[
          { col: 2, row: 1, label: '(3; 2)', tone: 'indigo' },
          { col: 4, row: 3, label: '(5; 4)', tone: 'emerald' },
        ]}
        path={[
          { col: 2, row: 1 },
          { col: 4, row: 1 },
          { col: 4, row: 3 },
        ]}
        title="Számozott oszlopok és sorok: lépés (3; 2)-ből (5; 4)-be"
        footer="Vízszintesen 5 − 3 = 2 lépés, függőlegesen 4 − 2 = 2 lépés → összesen 4 lépés"
      />
    ),
    caption: 'Számozott négyzethálón két mező távolságát egyszerű kivonással is megkaphatjuk.',
  },

  // ── 5. Elmozdulások összevonása és legrövidebb utak számlálása (8. oszt.) ─
  {
    type: 'section',
    title: 'Elmozdulások összevonása és legrövidebb utak számlálása',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Összes megtett út vs. eredő (nettó) elmozdulás',
    levels: NYOLCADIK,
    body: `Ha egy bábu több egymás utáni lépést tesz (például: $4$ jobbra, $3$ fel, $2$ balra, $5$ le), két nagyon különböző dolgot kérdezhetnek:
1. **Megtett út hossza:** egyszerűen összeadjuk minden szakasz hosszát:
   $$
   4 + 3 + 2 + 5 = 14\\text{ lépés.}
   $$
2. **Eredő elmozdulás (hol van a végpont a kezdőponthoz képest?):**
   - **Vízszintesen:** $+4\\text{ (jobbra)} - 2\\text{ (balra)} = +2 \\implies \\mathbf{2\\text{ jobbra}}$.
   - **Függőlegesen:** $+3\\text{ (fel)} - 5\\text{ (le)} = -2 \\implies \\mathbf{2\\text{ le}}$.

A két végpont közötti **legrövidebb rácsút** ezért csak $2 + 2 = 4$ lépés lenne (míg az eredeti bolyongás $14$ lépés volt).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CompassDisplacementFigure
        mode="displacement"
        steps={[
          { label: '+4 jobbra', tone: 'indigo' },
          { label: '+3 fel', tone: 'purple' },
          { label: '−2 balra', tone: 'rose' },
          { label: '−5 le', tone: 'amber' },
        ]}
        netSummary="Eredő elmozdulás: 2 jobbra, 2 le (legrövidebb út: 4 lépés)"
        title="Lépéssorozat összevonása irányonként"
      />
    ),
    caption: 'A vízszintes (+jobbra / −balra) és függőleges (+fel / −le) lépéseket külön összegezzük.',
  },
  {
    type: 'rule',
    title: 'Legrövidebb utak számolása rácson (Pascal-összeadás)',
    levels: NYOLCADIK,
    body: `Hány különböző **legrövidebb** útvonal vezet $S$-ből $C$-be, ha minden lépésben **csak jobbra vagy felfelé** léphetünk? (Vö. 1.3 Összeszámolás!)

- **1. lépés:** Írj **$1$-est** a kezdőpontba ($S$).
- **2. lépés:** Minden szomszédos pontba az **alatta** és a **tőle balra** lévő pontok számát adjuk össze:
  $$
  \\text{utak száma}(P) = \\text{utak száma}(\\text{balról}) + \\text{utak száma}(\\text{alulról}).
  $$
- **3. lépés (akadály):** Ha egy csomópont le van zárva (tilos rálépni), oda **$0$**-t írunk — innen nem mehet tovább út!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ShortestPathsGridFigure
        cols={3}
        rows={2}
        blockedNodes={[[1, 1]]}
        counts={{
          '0,0': 1,
          '1,0': 1,
          '2,0': 1,
          '3,0': 1,
          '0,1': 1,
          '2,1': 1,
          '3,1': 2,
          '0,2': 1,
          '1,2': 1,
          '2,2': 2,
          '3,2': 4,
        }}
        title="Legrövidebb utak száma akadállyal a (1; 1) csomópontban"
        footer="Minden pontba a bal oldali és az alsó szomszéd összegét írjuk: a célba 4 út vezet."
      />
    ),
    caption: 'A piros × akadály miatt az alatta és tőle balra haladó ág nem találkozik középen, így C-be 4 legrövidebb út jut el.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Átmenet a derékszögű koordináta-rendszerbe:**
Ha egy kiindulópontból (**$(0; 0)$**) nemcsak jobbra és felfelé, hanem **balra** és **lefelé** is elléphetünk, akkor a $0$-tól balra eső oszlopokat és a $0$ alatti sorokat **negatív számokkal** ($-1, -2, -3\\dots$) jelöljük. Így az *„$2$ balra, $3$ le”* elmozdulás egyetlen számpárral írható le: $(-2; -3)$. Ezzel pontosan meg is érkeztünk a 6.2-es lecke témájához!`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti nullázni a lezárt csomópontot vagy összekeveri az irányokat',
    levels: FELSO,
    wrong: `„A lezárt mezőt egyszerűen átugrom, és tovább számolom az alatta és balra lévő számokat, mintha átmehetnék rajta.”`,
    why: `Ha egy kereszteződés le van zárva, oda **$0$ útvonal** vezethet be és onnan **$0$ útvonal** indulhat tovább!`,
    right: `Mindig írj **$0$-t** a lezárt csomópont helyére, és a felette illetve jobbra lévő szomszédjához már ezzel a $0$-val adj össze!`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `A sakktáblán a **$C2$** mezőről lépünk **$2$-t jobbra** és **$3$-at fel**. Melyik mezőre érkezünk?`,
        levels: NEGYEDIK,
        options: ['$E5$', '$E4$', '$D5$'],
        correct: 0,
        feedback: `A $C$ oszlopból $2$-t jobbra lépve az $E$ oszlopba érünk ($C \\to D \\to E$). A $2$. sorból $3$-at felfelé lépve az $5$. sorba érünk ($2 + 3 = 5$). Tehát az **$E5$** mezőre érkezünk.`,
      },
      {
        question: `Dávid **Észak (fel)** felé néz. Először **jobbra** fordul ($90^\\circ$), majd ismét **jobbra** fordul ($90^\\circ$). Melyik égtáj felé néz most?`,
        levels: NEGYEDIK,
        options: ['Kelet (jobbra)', 'Dél (le)', 'Nyugat (balra)'],
        correct: 1,
        feedback: `Északról az első jobbra fordulás **Keletre** viszi, a második jobbra fordulás pedig **Délre (le)**!`,
      },
      {
        question: `Egy bábu elindul egy mezőről, majd lép **$4$-et jobbra, $2$-t fel, $1$-et balra**. Merre van a kezdőhelyéhez képest?`,
        options: [
          '$3$ jobbra és $2$ fel',
          '$5$ jobbra és $2$ fel',
          '$3$ balra és $2$ le',
        ],
        correct: 0,
        feedback: `A $4$ jobbra és $1$ balra ellentétes irányú, így a vízszintes elmozdulás $4 - 1 = \\mathbf{3\\text{ jobbra}}$. Függőlegesen $2$-t ment felfelé.`,
      },
      {
        question: `A négyzetháló rácsvonalain szeretnénk eljutni az $(1; 1)$ pontból az $(5; 4)$ pontba. Hány lépés a **legrövidebb** út?`,
        levels: FELSO,
        options: ['$6$ lépés', '$7$ lépés', '$9$ lépés'],
        correct: 1,
        feedback: `Vízszintesen $5 - 1 = 4$ lépés jobbra, függőlegesen $4 - 1 = 3$ lépés fel. A legrövidebb út hossza $4 + 3 = \\mathbf{7}$ lépés.`,
      },
      {
        question: `Mi a visszaút az $A$-ból $B$-be vezető *„$3$ jobbra, $2$ fel”* útvonal után?`,
        levels: HATODIK,
        options: [
          '$3$ balra, $2$ le',
          '$3$ jobbra, $2$ le',
          '$2$ jobbra, $3$ balra',
        ],
        correct: 0,
        feedback: `Visszafelé minden irány az ellentétesére fordul: $3$ jobbra helyett **$3$ balra**, $2$ fel helyett **$2$ le** (sorrendet is cserélve: $2$ le, $3$ balra — a végeredmény ugyanaz).`,
      },
      {
        question: `Egy $2 \\times 2$-es rács bal alsó sarkából a jobb felső sarkába csak **jobbra** és **felfelé** léphetünk (akadály nincs). Hány különböző legrövidebb út létezik?`,
        levels: NYOLCADIK,
        options: ['$4$', '$6$', '$8$'],
        correct: 1,
        feedback: `Pascal-számolással az első sor $1, 1, 1$, az első oszlop $1, 1, 1$; középen $(1;1)$-ben $1+1=2$, a széleken $1+2=3$, a célban $3 + 3 = \\mathbf{6}$ út!`,
      },
      {
        question: `Egy robot lépései: **$5$ jobbra, $2$ fel, $5$ balra, $6$ le**. Mekkora a robot **összes megtett útja**, és milyen messze került a startponttól rácslépésben?`,
        levels: NYOLCADIK,
        options: [
          'Megtett út: $18$ lépés; távolság a starttól: $4$ lépés',
          'Megtett út: $14$ lépés; távolság a starttól: $4$ lépés',
          'Megtett út: $18$ lépés; távolság a starttól: $8$ lépés',
        ],
        correct: 0,
        feedback: `Az összes megtett út $5 + 2 + 5 + 6 = \\mathbf{18}$ lépés. A nettó elmozdulás: $5 - 5 = 0$ vízszintesen, és $2 - 6 = -4$ ($4$ le) függőlegesen, vagyis **$4$ lépésre** van a starttól.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott négyzethálós és felvételi feladatokat!`,
  },
];
