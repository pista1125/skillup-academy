import type { ExamType, LessonBlock } from '../../../types';
import {
  ChessGridFigure,
  CompassDisplacementFigure,
  GridPathFigure,
  GridShapeSymmetryFigure,
  ShortestPathsGridFigure,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Sakktábla-jelölés (oszlop, majd sor):** először az **oszlopot** olvassuk le (betű: $A, B, C\\dots$), utána a **sort** (szám: $1, 2, 3\\dots$), például $B3$. A sorrend szigorú: $B3 \\neq C2$!`,
  `**Négy fő irány:** a négyzethálón a **fel** (Észak, É), **jobbra** (Kelet, K), **le** (Dél, D) és **balra** (Nyugat, Ny) irányokba lépünk. A kiinduló mező még $0$ lépés!`,
  `**Irányváltás és visszafejtés:** a visszafelé vezető útvonalhoz minden lépést **ellentétes irányúra** cserélünk (jobbra $\\leftrightarrow$ balra, fel $\\leftrightarrow$ le), és **fordított sorrendben** tesszük meg őket.`,
  `**Ellentétes lépések:** ha ugyanazon a vonalon előbb jobbra, majd balra lépsz, a két lépés **csökkenti egymást** (például $4$ jobbra, majd $1$ balra ugyanoda visz, mint $3$ jobbra).`,
];

const SUMMARY_HATODIK = [
  `**Helymeghatározás oszlop–sor párokkal:** sakktáblán ($B4$) és számozott első síknegyedbeli négyzethálón $(3; 2)$ is mindig az **első adat az oszlop (vízszintesen)**, a **második a sor (függőlegesen)**.`,
  `**Legrövidebb út négyzethálón (Manhattan-távolság):** ha csak rácsvonalakon haladhatsz (jobbra, balra, fel, le), a legrövidebb út hossza a vízszintes és a függőleges távolság összege — bármilyen sorrendben lépkedve, amíg nem lépsz vissza!`,
  `**Akadály kikerülése:** ha egy mező vagy csomópont le van zárva, keress olyan utat, amely **nem lép vissza** (így megmarad a legrövidebb hossz); ha kötelező visszalépni, az $+2$ többletlépést jelent.`,
  `**Alakzatok és szimmetria rácson:** téglalap vagy négyzet hiányzó csúcsát a szemközti oldalak egyenlőségével, tengelyes tükörképét pedig a tükörtengelytől mért **egyenlő rácstávolsággal** találod meg.`,
];

const SUMMARY_NYOLCADIK = [
  `**Elmozdulások összevonása:** a vízszintes lépéseket ($+$ jobbra, $-$ balra) és a függőleges lépéseket ($+$ fel, $-$ le) külön-külön összegezve azonnal megkapjuk a **nettó (eredő) elmozdulást** — míg az **összes megtett út** a lépésszámok összege.`,
  `**Legrövidebb utak száma rácson (Pascal-módszer):** ha csak jobbra és fel léphetsz, írj $1$-est a startpontba, majd minden további csomópontba írd a **bal oldali** és az **alsó** szomszédjában lévő szám összegét (akadályhoz $0$-t írj)!`,
  `**Alakzatok, szimmetria és sakkfigurák:** a bástya csak sorban/oszlopban, a futó átlósan, a huszár $(2; 1)$ L-alakban lép (minden lépéssel színt vált a táblán!).`,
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
    body: `Biztosan láttál már sakktáblát, torpedójátékot vagy térképet, ahol kis négyzetek segítenek megtalálni a kincset! A 4. osztályos felvételin gyakran kérnek ilyen feladatokat: meg kell adnod egy bábu pontos helyét (**sakktábla-jelöléssel**, például $B3$), követned kell egy lépéssorozatot (*„2 jobbra, 3 fel”*), visszafelé kell fejtened a kiinduló mezőt, vagy meg kell mondanod, merre fordulj. Ebben a leckében biztos alapokat szerzel a négyzethálós tájékozódáshoz!`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a négyzethálós tájékozódás már nem csak az egyes mezők leolvasását jelenti. Össze kell hasonlítanod több útvonal hosszát, meg kell találnod a **legrövidebb utat** a rácson akadályok mellett is, számozott első síknegyedbeli rácspontokon alakzatokat és tükörképeket kell meghatároznod — mindez közvetlenül felkészít a következő lecke fő témájára, a koordináta-rendszerre!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a négyzethálós feladatok gyakran kombinatorikus vagy logikai köntösben jelennek meg: **összetett lépéssorozatokat** kell összevonnod, meg kell különböztetned a **megtett út hosszát** az **eredő elmozdulástól**, meg kell számolnod, **hányféleképpen** juthatsz el a starttól a célig a legrövidebb úton (akár akadályok kikerülésével), és rácsalakzatok szimmetriáját is vizsgálnod kell.`,
  },

  // ── 1. Helymeghatározás sakktáblán és négyzethálón ──────────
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

  // ── 2. Oszlop és sor: a sorrend csapdája (B3 ≠ C2) ──────────
  { type: 'section', title: 'Oszlop és sor: a sorrend csapdája (B3 ≠ C2)' },
  {
    type: 'text',
    body: `A négyzethálós feladatok leggyakoribb hibája az oszlop és a sor felcserélése. Ha két számmal vagy betű–szám párral adunk meg egy helyet, a **sorrend szigorúan rögzített**: az első adat mindig **vízszintesen** (balról jobbra), a második mindig **függőlegesen** (alulról felfelé) mutatja a pozíciót.`,
  },
  {
    type: 'figure',
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4', '5']}
        colHeader="Oszlop (1. adat)"
        rowHeader="Sor (2. adat)"
        cells={[
          { col: 1, row: 2, label: 'B3', tone: 'indigo' },
          { col: 2, row: 1, label: 'C2', tone: 'rose' },
          { col: 3, row: 3, label: 'D4', tone: 'emerald' },
        ]}
        title="A sorrend csapdája: B3 és C2 két különböző mező!"
        footer="B3 (2. oszlop, 3. sor) ≠ C2 (3. oszlop, 2. sor) — csak az átlón (pl. D4) egyezik a sorszám"
      />
    ),
    caption: 'Csak a főátló mezőin (A1, B2, C3, D4, E5) egyezik meg az oszlop és a sor sorszáma; minden más esetben a felcserélés másik mezőre visz.',
  },
  {
    type: 'mistake',
    title: 'Felcseréli az oszlopot és a sort',
    wrong: `„A $B3$ mező a $2$. oszlopban és a $3$. sorban van, vagyis ugyanaz, mint a $C2$.”`,
    why: `A sorrend szigorú! A $B3$ a **$B$ oszlop $3$. sora**, míg a $C2$ a **$C$ oszlop $2$. sora** — ez két teljesen különböző mező.`,
    right: `Először mindig az **oszlopot** keresd meg ($B$, azaz a 2. oszlop), és csak utána menj fel a **3. sorba**!`,
  },

  // ── 3. Lépések, irányok és útvonalak a négyzethálón ─────────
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

  // ── 4. Visszafejtés: honnan indultunk? (ellentétes lépések) ─
  { type: 'section', title: 'Visszafejtés: honnan indultunk? (ellentétes lépések)' },
  {
    type: 'rule',
    title: 'Visszaút tervezése és a kiindulópont visszafejtése',
    body: `Két rokon feladattípus is gyakran előfordul a felvételin:
1. **Visszaút ($C \\to S$):** ha $S$-ből $C$-be az út *„$2$ jobbra, majd $3$ fel”*, akkor $C$-ből pontosan ugyanazon a nyomon vissza $S$-be:
   - megfordítjuk a lépések **sorrendjét**, és
   - minden irányt az **ellentétesére** cserélünk: *„$3$ le, majd $2$ balra”*!
2. **Honnan indultunk?** Ha csak a **célmezőt** ismered (pl. $D4$) és az odavezető lépéseket (*„$2$ jobbra, $1$ fel”*), akkor a célból indulva csináld meg az **ellentétes lépéseket** (*„$1$ le, $2$ balra”*): $D4 \\to D3 \\to B3$, tehát a **$B3$** mezőről indultunk!`,
  },
  {
    type: 'rule',
    title: 'Fordulások (90°-os negyedfordulat és hátra arc)',
    levels: NEGYEDIK,
    body: `Képzeld magad a bábu helyébe, és kövesd a nézési irányt:
- Ha **Észak (fel)** felé nézel és **jobbra** fordulsz ($90^\\circ$) $\\to$ **Kelet (jobbra)** felé nézel.
- Ha **Kelet (jobbra)** felé nézel és **jobbra** fordulsz ($90^\\circ$) $\\to$ **Dél (le)** felé nézel.
- Ha kétszer ugyanarra fordulsz ($180^\\circ$, „hátra arc”) $\\to$ az **ellentétes** irányba nézel!
- Ha négyszer ugyanarra fordulsz ($360^\\circ$) $\\to$ újra az eredeti irányba nézel.`,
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
  {
    type: 'figure',
    figure: (
      <GridPathFigure
        cols={5}
        rows={4}
        colLabels={['A', 'B', 'C', 'D', 'E', 'F']}
        rowLabels={['1', '2', '3', '4', '5']}
        start={{ c: 1, r: 1, label: 'S' }}
        end={{ c: 4, r: 3, label: 'C' }}
        paths={[
          {
            nodes: [
              [1, 1],
              [4, 1],
              [4, 3],
            ],
            tone: 'indigo',
            showArrows: true,
          },
          {
            nodes: [
              [4, 3],
              [1, 3],
              [1, 1],
            ],
            tone: 'emerald',
            dashed: true,
            showArrows: true,
          },
        ]}
        title="Odaút (kék: 3 jobbra, 2 fel) és visszaút (zöld: 3 balra, 2 le)"
        footer="Az ellentétes lépések pontosan visszahoznak a kiindulópontba!"
      />
    ),
    caption: 'Akár a célból indulsz vissza, akár a kiinduló pontot keresed, minden lépést az ellentétes irányúra cserélj!',
  },

  // ── 5. Rácstávolság (Manhattan-távolság) és legrövidebb utak ─
  {
    type: 'section',
    title: 'Rácstávolság (Manhattan-távolság) és legrövidebb utak',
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
- **Akadály visszalépés nélkül:** ha az akadályt úgy tudod kikerülni, hogy közben továbbra is **csak jobbra és fel** lépsz, az út **továbbra is $7$ lépés** marad!
- **Kötelező visszalépés ($+2$ büntetés):** ha az akadály elzárja mindkét előrevivő irányt, és kénytelen vagy $1$ lépést **visszafelé** (balra vagy le) tenni, akkor azt később **vissza is kell hoznod**, így minden ilyen kitérő pontosan **$+2$ többletlépést** ad hozzá a legrövidebb úthoz.`,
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
    type: 'figure',
    levels: FELSO,
    figure: (
      <GridPathFigure
        cols={4}
        rows={3}
        colLabels={['0', '1', '2', '3', '4']}
        rowLabels={['0', '1', '2', '3']}
        start={{ c: 1, r: 1, label: 'S' }}
        end={{ c: 4, r: 2, label: 'C' }}
        blockedNodes={[
          [2, 1],
          [1, 2],
        ]}
        paths={[
          {
            nodes: [
              [1, 1],
              [1, 0],
              [4, 0],
              [4, 2],
            ],
            tone: 'rose',
            showArrows: true,
          },
        ]}
        title="Kötelező kitérő: 1 lépés lefelé → +2 többletlépés"
        footer="Akadály nélkül 3 + 1 = 4 lépés lenne; a lefelé kerülés miatt 4 + 2 = 6 lépés"
      />
    ),
    caption: 'Mivel S-ből sem jobbra, sem felfelé nem lehet lépni, a lefelé tett 1 lépést később vissza kell hozni felfelé (+2 lépés).',
  },

  // ── 6. Rácspontok az első síknegyedben ──────────────────────
  {
    type: 'section',
    title: 'Rácspontok az első síknegyedben',
    levels: FELSO,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha a sakktábla betűi ($A, B, C, D\\dots$) helyett az oszlopokat is **nemnegatív számokkal** ($0, 1, 2, 3\\dots$) jelöljük, akkor a négyzetháló minden rácspontja vagy mezője egy rendezett **számpárral** adható meg az úgynevezett **első síknegyedben**:
- az **első szám** megmutatja, hány egységet léptünk **jobbra** a bal alsó sarokból (oszlopszám),
- a **második szám** megmutatja, hány egységet léptünk **felfelé** (sorszám), például $(3; 2)$.

Két ilyen pont — $(a; b)$ és $(c; d)$ — között a rácstávolságot egyszerű kivonással megkapjuk:
$$
L_{\\text{min}} = \\lvert c - a \\rvert + \\lvert d - b \\rvert.
$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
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
    caption: 'Az első síknegyedben minden koordináta pozitív (vagy nulla) — ez a közvetlen híd a 6.2-es lecke koordináta-rendszeréhez!',
  },

  // ── 7. Alakzatok és szimmetria négyzethálón ─────────────────
  {
    type: 'section',
    title: 'Alakzatok és szimmetria négyzethálón',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Hiányzó csúcs keresése és tükrözés rácsvonalra',
    levels: FELSO,
    body: `A négyzethálón gyakran kell geometriai alakzatokat (téglalapot, négyzetet, háromszöget) kiegészíteni vagy tükrözni:
- **Téglalap hiányzó 4. csúcsa (tengelypárhuzamos oldalakkal):** a téglalap csúcsai csak két oszlopban és két sorban állnak! Ha adott három csúcs, pl. $(1; 1)$, $(4; 1)$ és $(1; 3)$, akkor a negyedik csúcs a hiányzó oszlop–sor párosítás: **$(4; 3)$**.
- **Tengelyes tükrözés függőleges vagy vízszintes rácsvonalra:**
  1. Mérd meg, hány rácsegységre van a pont a tükörtengelytől!
  2. Lépj pontosan **ugyanannyit a tükörtengely másik oldalára** (merőlegesen a tengelyre)!
  - Függőleges tükörtengelynél a **sor** (magasság) nem változik; vízszintes tükörtengelynél az **oszlop** nem változik.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <GridShapeSymmetryFigure
        cols={6}
        rows={4}
        polygon={[
          [1, 1],
          [2, 1],
          [2, 3],
          [1, 2],
        ]}
        mirrorPolygon={[
          [5, 1],
          [4, 1],
          [4, 3],
          [5, 2],
        ]}
        mirrorAxis={{ orientation: 'v', pos: 3, label: 'tükörtengely' }}
        points={[
          { c: 1, r: 2, label: 'A(1; 2)', tone: 'indigo', dx: -44, dy: -6 },
          { c: 5, r: 2, label: "A'(5; 2)", tone: 'emerald', dx: 6, dy: -6 },
        ]}
        title="Tengelyes tükrözés a 3-as függőleges rácsvonalra"
        footer="A(1; 2) 2 egységre van balra a tengelytől → tükörképe A'(5; 2) 2 egységre jobbra"
      />
    ),
    caption: 'A tükörtengely minden eredeti és tükörkép csúcsot pontosan felez: az 1 és az 5 közepe éppen a 3-as rácsvonal.',
  },

  // ── 8. Összetett iránykódok, elmozdulás és felvételi rácspályák ─
  {
    type: 'section',
    title: 'Összetett iránykódok, elmozdulás és felvételi rácspályák',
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
        title="Legrövidebb utak száma akadállyal az (1; 1) csomópontban"
        footer="Minden pontba a bal oldali és az alsó szomszéd összegét írjuk: a célba 4 út vezet."
      />
    ),
    caption: 'A piros × akadály miatt az alatta és tőle balra haladó ág nem találkozik középen, így C-be 4 legrövidebb út jut el.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Sakkfigurák és az átmenet a negatív koordináták felé',
    body: `- **Sakktáblás logika:** a **bástya** sorban/oszlopban, a **futó** csak azonos színű mezőkön átlósan, a **huszár** pedig $(2; 1)$ L-alakban lép — és minden huszárlépéssel **színt vált** a sakktáblán!
- **Híd a 6.2-es leckéhez:** ha a $(0; 0)$ kezdőponttól **balra** és **lefelé** is engedünk lépéseket, negatív számokra ($-1, -2, -3\\dots$) van szükségünk: így a *„$2$ balra, $3$ le”* elmozdulás egyetlen számpárral írható le: $(-2; -3)$.`,
  },

  // ── 9. Tipikus négyzethálós csapdák és ellenőrzés ───────────
  { type: 'section', title: 'Tipikus négyzethálós csapdák és ellenőrzés' },
  {
    type: 'rule',
    title: '4 pontos villámellenőrző lista felvételihez',
    body: `Mielőtt leírod a végeredményt egy négyzethálós feladatnál, ellenőrizd ezt a négy pontot:
1. **Sorrend:** biztosan az **oszlopot** (vízszintes) írtad előre és a **sort** (függőleges) másodikként?
2. **Lépés vs. mező:** a kiinduló mezőt **nem** számoltad bele a lépésekbe ($0$. lépés)?
3. **Megengedett irányok:** csak vízszintesen és függőlegesen szabad lépni (átlósan tilos!), és minden akadályt kikerültél?
4. **Visszaút-próba:** ha a célmezőből visszafelé lépsz az ellentétes irányokkal, pontosan visszajutsz a kiinduló mezőre?`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti nullázni a lezárt csomópontot a Pascal-rácson',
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
