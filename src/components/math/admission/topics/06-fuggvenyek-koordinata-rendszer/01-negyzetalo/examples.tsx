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

export const negyzetaloExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a négyzethálós feladatok **helymeghatározást** (sakktábla-jelöléssel, pl. $B3$), **útvonalak követését**, **visszafejtést** és **irányváltásokat** kérnek. A biztos megoldáshoz mindig figyelj két dologra: először az **oszlopot**, aztán a **sort** olvasd le, és lépésszámláláskor a kiinduló mező még $0$ lépés!`,
    typicalTasks: [
      'A B2 mezőről indulva lépj 3-at jobbra és 2-t fel. Melyik mezőre érkezel?',
      'A D4 mezőre érkeztél 2 jobbra és 1 fel lépéssel. Honnan indultál?',
      'Dél felé nézel, majd balra fordulsz. Melyik égtáj felé haladsz tovább?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a sakktáblás és számozott első síknegyedbeli helymeghatározás mellett megjelenik a **legrövidebb út** meghatározása, az **akadályok kikerülése**, valamint **alakzatok hiányzó csúcsának és tengelyes tükörképének** megkeresése a rácson.`,
    typicalTasks: [
      'Hány lépés a legrövidebb út az (1; 2) mezőről a (6; 5) mezőre csak vízszintes és függőleges lépésekkel?',
      'Kerüld ki a lezárt mezőket úgy, hogy a lehető legkevesebbet lépj!',
      'Tükrözd a téglalap csúcsait a 4-es függőleges rácsvonalra!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a négyzethálós feladatok gyakran a **kombinatorikus összeszámoláshoz** vagy az **elmozdulások összevonásához** kapcsolódnak: meg kell különböztetned az összes megtett lépést az eredő elmozdulástól, Pascal-összeadással kell kiszámolnod a **legrövidebb utak számát** akadályok mellett, és sakkfigurák lépésszabályait is alkalmaznod kell.`,
    typicalTasks: [
      'Egy robot 6-ot lép jobbra, 4-et fel, 2-t balra, majd 7-et le. Hány lépésre van a kezdőponttól?',
      'Hány különböző legrövidebb útvonal vezet S-ből C-be egy 4×3-as rácson egy lezárt csomópont kikerülésével?',
      'Egy sakkfigura (bástya vagy huszár) hány lépésből tud eljutni két adott mező között?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Kincskeresés sakktábla-jelöléssel és lépésekkel',
    difficulty: 1,
    basedOn: 'Helymeghatározás sakktáblán és négyzethálón',
    levels: NEGYEDIK,
    problem: `Az $5 \\times 5$-ös négyzethálón egy kisegér a **$B2$** mezőről indul. Először lép **$2$-t jobbra**, majd **$3$-at fel**, végül **$1$-et balra**.
a) Melyik mezőn áll a kisegér a lépések végén?
b) Hány lépést tett meg összesen?`,
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4', '5']}
        cells={[
          { col: 1, row: 1, label: 'S', tone: 'emerald' },
          { col: 2, row: 4, isQuestion: true },
        ]}
        title="Kisegér útja a B2 mezőről"
        footer="S = kiinduló mező (B2), ? = célmező"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**a)** Kövessük külön az **oszlopot** és külön a **sort**:
- A $B$ oszlopból $2$-t lép jobbra ($B \\to C \\to D$), majd $1$-et balra ($D \\to C$). Tehát a **$C$ oszlopba** érkezik!
- A $2$. sorból $3$-at lép felfelé ($2 + 3 = 5$). Tehát az **$5$. sorba** érkezik!`,
      },
      {
        text: `A keresett mező neve (először oszlop, majd sor): **$C5$**.`,
      },
      {
        text: `**b)** A megtett lépések száma: $2 + 3 + 1 = \\mathbf{6\\text{ lépés}}$.`,
      },
    ],
    answer: `a) A kisegér a **$C5$** mezőn áll; b) összesen **$6$ lépést** tett meg.`,
  },
  {
    type: 'example',
    title: 'Oszlop és sor felcserélése: B4 vagy D2?',
    difficulty: 1,
    basedOn: 'Oszlop és sor: a sorrend csapdája (B3 ≠ C2)',
    levels: NEGYEDIK,
    problem: `Egy $5 \\times 5$-ös játéktáblán ($A$–$E$ oszlop, $1$–$5$ sor) Lili a **$B4$** mezőre tette a piros korongját, Tomi pedig véletlenül felcserélte az oszlopot és a sort, és a **$D2$** mezőre tette a kék korongját.
a) Melyik oszlopban és melyik sorban áll Lili korongja, és hol áll Tomié?
b) Hány lépéssel (jobbra/balra és fel/le) juthat át Tomi korongja Liliéhez?`,
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4', '5']}
        cells={[
          { col: 1, row: 3, label: 'B4', tone: 'rose' },
          { col: 3, row: 1, label: 'D2', tone: 'indigo' },
        ]}
        title="Lili (B4) és Tomi (D2) korongja a táblán"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**a)** Olvassuk le mindkettőt a *„először oszlop, utána sor”* szabály szerint:
- **Lili ($B4$):** a **$B$ (2.) oszlopban** és a **$4$. sorban** áll.
- **Tomi ($D2$):** a **$D$ (4.) oszlopban** és a **$2$. sorban** áll.`,
      },
      {
        text: `**b)** $D2$-ből $B4$-be:
- Vízszintesen: a $D$ oszlopból a $B$ oszlopba **$2$ lépés balra** ($D \\to C \\to B$).
- Függőlegesen: a $2$. sorból a $4$. sorba **$2$ lépés fel** ($4 - 2 = 2$).
Összesen $2 + 2 = \\mathbf{4\\text{ lépés}}$.`,
      },
    ],
    answer: `a) Lili: B oszlop, 4. sor; Tomi: D oszlop, 2. sor; b) 2 lépés balra és 2 lépés fel (összesen 4 lépés).`,
  },
  {
    type: 'example',
    title: 'Két útvonal hosszának összehasonlítása négyzethálón',
    difficulty: 1,
    basedOn: 'Rácstávolság (Manhattan-távolság) és legrövidebb utak',
    levels: FELSO,
    problem: `Peti és Anna az **$S$** pontból indulnak a **$C$** pontba a négyzetháló rácsvonalain.
- **Peti útvonala:** $3$ jobbra, $2$ fel, $2$ jobbra, $1$ fel.
- **Anna útvonala:** $1$ balra, $3$ fel, $6$ jobbra.
a) Mindketten a **$C$** pontba érkeztek?
b) Melyikük útja volt **rövidebb**, és hány lépéssel?`,
    figure: (
      <GridPathFigure
        cols={7}
        rows={4}
        start={{ c: 1, r: 0, label: 'S' }}
        end={{ c: 6, r: 3, label: 'C' }}
        paths={[
          {
            nodes: [
              [1, 0],
              [4, 0],
              [4, 2],
              [6, 2],
              [6, 3],
            ],
            tone: 'emerald',
            showArrows: true,
          },
          {
            nodes: [
              [1, 0],
              [0, 0],
              [0, 3],
              [6, 3],
            ],
            tone: 'rose',
            dashed: true,
            showArrows: true,
          },
        ]}
        title="Peti (zöld) és Anna (piros szaggatott) útvonala"
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `**a)** Számoljuk össze az elmozdulásokat:
- **Peti:** vízszintesen $3 + 2 = 5$ jobbra; függőlegesen $2 + 1 = 3$ fel.
- **Anna:** vízszintesen $-1\\text{ (balra)} + 6\\text{ (jobbra)} = 5$ jobbra; függőlegesen $3$ fel.
Mindketten pontosan $5$-tel jobbra és $3$-mal feljebb vannak az $S$-nél, tehát **mindketten a $C$ pontba érkeztek**.`,
      },
      {
        text: `**b)** Számoljuk ki mindkét útvonal teljes hosszát:
- **Peti útja:** $3 + 2 + 2 + 1 = \\mathbf{8\\text{ lépés}}$ (ez a legrövidebb út, mert csak jobbra és fel lépett!).
- **Anna útja:** $1 + 3 + 6 = \\mathbf{10\\text{ lépés}}$ (az $1$ balra lépés miatt $2$ többletlépést tett).`,
      },
    ],
    answer: `a) Igen, mindketten a $C$ pontba érkeztek; b) Peti útja **$2$ lépéssel rövidebb** ($8$ lépés a $10$ lépéssel szemben).`,
  },
  {
    type: 'example',
    title: 'Rácspontok leolvasása és távolsága az első síknegyedben',
    difficulty: 1,
    basedOn: 'Rácspontok az első síknegyedben',
    levels: HATODIK,
    problem: `Egy számozott $6 \\times 5$-ös négyzethálón (oszlopok $1$-től $6$-ig, sorok $1$-től $5$-ig) megjelöltük az iskola $I(2; 1)$ és a könyvtár $K(6; 4)$ mezőjét.
a) Melyik oszlopban és sorban található a két épület?
b) Hány lépés a legrövidebb út az iskolából a könyvtárba, ha csak a rácsvonalak irányában (oldalszomszédos mezőkön) haladhatunk?`,
    figure: (
      <ChessGridFigure
        colLabels={['1', '2', '3', '4', '5', '6']}
        rowLabels={['1', '2', '3', '4', '5']}
        checkerboard={false}
        cells={[
          { col: 1, row: 0, label: 'I', tone: 'indigo' },
          { col: 5, row: 3, label: 'K', tone: 'emerald' },
        ]}
        title="Iskola I(2; 1) és könyvtár K(6; 4) számozott rácson"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** Az első szám az oszlop, a második a sor:
- **Iskola $I(2; 1)$:** $2$. oszlop, $1$. sor.
- **Könyvtár $K(6; 4)$:** $6$. oszlop, $4$. sor.`,
      },
      {
        text: `**b)** Számoljuk ki külön a vízszintes és függőleges különbséget:
- Vízszintesen: $6 - 2 = 4$ lépés jobbra.
- Függőlegesen: $4 - 1 = 3$ lépés fel.
A legrövidebb rácstávolság: $4 + 3 = \\mathbf{7\\text{ lépés}}$.`,
      },
    ],
    answer: `a) I: 2. oszlop, 1. sor; K: 6. oszlop, 4. sor; b) 7 lépés.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Irányváltásos séta és a visszaút megtervezése',
    difficulty: 2,
    basedOn: 'Visszafejtés: honnan indultunk? (ellentétes lépések)',
    levels: NEGYEDIK,
    problem: `Egy kiskutya a kertben az **Észak (fel)** irányba nézve indul el a kaputól:
1. Tesz **$3$ lépést előre** (Észak felé).
2. **Jobbra fordul** ($90^\\circ$-ot), és tesz **$4$ lépést előre**.
3. Ismét **jobbra fordul**, és tesz **$1$ lépést előre**.

a) Melyik égtáj felé néz a kiskutya a séta végén?
b) Merre van most a kapuhoz képest, és hogyan jut vissza a legrövidebb úton?`,
    steps: [
      {
        text: `**a)** Kövessük az irányváltásokat az iránytű segítségével:
- Kezdetben **Észak (fel)** felé néz.
- Az első jobbra fordulás után **Kelet (jobbra)** felé néz.
- A második jobbra fordulás után **Dél (le)** felé néz.`,
        figure: (
          <CompassDisplacementFigure
            mode="compass"
            fromDir="K"
            turnText="2. fordulás: 90° jobbra"
            toDir="D"
            title="A második jobbra fordulás Keletből Délbe visz"
            maxWidth={390}
          />
        ),
      },
      {
        text: `**b)** Nézzük meg az egyes szakaszok lépéseit égtájakkal:
- $3$ lépés **fel (É)**
- $4$ lépés **jobbra (K)**
- $1$ lépés **le (D)**
A fel és a le ellentétesek: $3 - 1 = 2$ lépés **fel (É)** maradt, emellett $4$ lépés **jobbra (K)** van a kaputól.`,
      },
      {
        text: `Visszafelé minden iránynak az ellentétét kell megtennie: **$2$ lépés le (D)** és **$4$ lépés balra (Ny)** (összesen $6$ lépés).`,
      },
    ],
    answer: `a) Dél (le) felé néz; b) $4$ lépéssel jobbra és $2$ lépéssel feljebb van a kapunál, visszaút: $2$ le, $4$ balra (összesen $6$ lépés).`,
  },
  {
    type: 'example',
    title: 'Honnan indult a kisvonat? (Visszafejtés célmezőből)',
    difficulty: 2,
    basedOn: 'Visszafejtés: honnan indultunk? (ellentétes lépések)',
    levels: NEGYEDIK,
    problem: `Egy játék kisvonat a $6 \\times 5$-ös négyzethálón ($A$–$F$ oszlop, $1$–$5$ sor) megtette a következő utat:
**$2$ jobbra, $3$ fel, $1$ jobbra, $1$ le**, és így az **$E4$** állomásra érkezett meg.
Melyik mezőről indult el a kisvonat?`,
    figure: (
      <GridPathFigure
        cols={5}
        rows={4}
        colLabels={['A', 'B', 'C', 'D', 'E', 'F']}
        rowLabels={['1', '2', '3', '4', '5']}
        end={{ c: 4, r: 3, label: 'E4' }}
        start={{ c: 1, r: 1, label: '?' }}
        title="Visszafejtés az E4 célállomásból"
        footer="Cseréld minden lépést ellentétesre, fordított sorrendben!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Fordítsuk meg a lépések sorrendjét, és cseréljük minden irányt az **ellentétesére**:
- *$1$ le* helyett **$1$ fel**
- *$1$ jobbra* helyett **$1$ balra**
- *$3$ fel* helyett **$3$ le**
- *$2$ jobbra* helyett **$2$ balra**`,
      },
      {
        text: `Induljunk az **$E4$** mezőről a visszafelé lépésekkel:
- **Oszlop:** $E$-ből $1$ balra ($D$), majd $2$ balra $\\implies$ **$B$ oszlop**.
- **Sor:** $4$-ből $1$ fel ($5$), majd $3$ le ($5 - 3 = 2$) $\\implies$ **$2$. sor**.`,
      },
      {
        text: `**Ellenőrzés előrefelé $B2$-ből:** $2$ jobbra ($D2$), $3$ fel ($D5$), $1$ jobbra ($E5$), $1$ le ($E4$) ✓. Pontosan stimmel!`,
      },
    ],
    answer: `A kisvonat a **$B2$** mezőről indult.`,
  },
  {
    type: 'example',
    title: 'Akadályok kikerülése a lehető legrövidebb úton',
    difficulty: 2,
    basedOn: 'Rácstávolság (Manhattan-távolság) és legrövidebb utak',
    levels: HATODIK,
    problem: `Egy $5 \\times 4$-es négyzethálón az $A1$ mezőből kell eljutnunk az $E4$ mezőre (csak vízszintesen és függőlegesen léphetünk szomszédos mezőre). A **$B1$**, a **$C2$** és a **$D3$** mezők le vannak zárva (piros $\\times$-szel jelölve).
a) Hány lépés lenne a legrövidebb út akadályok **nélkül**?
b) Sikerül-e megtartani ezt a legkisebb lépésszámot az akadályok kikerülésével? Írj egy jó útvonalat!`,
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4']}
        cells={[
          { col: 0, row: 0, label: 'S', tone: 'emerald' },
          { col: 4, row: 3, label: 'C', tone: 'purple' },
        ]}
        blocked={[
          { col: 1, row: 0 },
          { col: 2, row: 1 },
          { col: 3, row: 2 },
        ]}
        title="Lezárt mezők (B1, C2, D3) kikerülése"
        maxWidth={390}
      />
    ),
    steps: [
      {
        text: `**a)** Az $A$ oszlopból az $E$ oszlopba **$4$ lépés jobbra**, az $1$. sorból a $4$. sorba **$3$ lépés fel** szükséges.
Akadályok nélkül a legrövidebb út: $4 + 3 = \\mathbf{7\\text{ lépés}}$.`,
      },
      {
        text: `**b)** Nézzük meg, át tudunk-e jutni úgy, hogy **csak jobbra és felfelé** lépünk!
- $A1$-ből nem léphetünk jobbra ($B1$ lezárva), ezért először menjünk **fel**: $A1 \\to A2 \\to A3 \\to A4$ ($3$ lépés fel).
- A $4$. sorban az összes mező szabad! Innen lépjünk **jobbra**: $A4 \\to B4 \\to C4 \\to D4 \\to E4$ ($4$ lépés jobbra).`,
      },
      {
        text: `Ez az útvonal kikerüli mindhárom akadályt, és pontosan $3 + 4 = \\mathbf{7\\text{ lépés}}$ hosszú, tehát **igen**, megmarad a legkisebb lépésszám! *(Más jó út is van, pl. $A1 \\to A2 \\to B2 \\to B3 \\to C3 \\to C4 \\to D4 \\to E4$.)*`,
      },
    ],
    answer: `a) $7$ lépés; b) igen, például $3$ fel és $4$ jobbra ($A1 \\to A4 \\to E4$), ami szintén $7$ lépés.`,
  },
  {
    type: 'example',
    title: 'Hiányzó téglalapcsúcs és tengelyes tükörkép a négyzethálón',
    difficulty: 2,
    basedOn: 'Alakzatok és szimmetria négyzethálón',
    levels: FELSO,
    problem: `Az első síknegyed négyzethálóján egy tengelypárhuzamos oldalú téglalap három csúcsa: $A(1; 1)$, $B(3; 1)$ és $D(1; 4)$.
a) Add meg a hiányzó $C$ csúcs helyét!
b) Tükrözzük a $C$ csúcsot a $4$-es függőleges rácsvonalra! Mi lesz a $C'$ tükörkép helye?`,
    figure: (
      <GridShapeSymmetryFigure
        cols={7}
        rows={5}
        polygon={[
          [1, 1],
          [3, 1],
          [3, 4],
          [1, 4],
        ]}
        mirrorAxis={{ orientation: 'v', pos: 4, label: 'tükörtengely (4)' }}
        points={[
          { c: 1, r: 1, label: 'A(1; 1)', tone: 'indigo', dx: -4, dy: 16 },
          { c: 3, r: 1, label: 'B(3; 1)', tone: 'indigo', dx: 6, dy: 15 },
          { c: 1, r: 4, label: 'D(1; 4)', tone: 'indigo', dx: -4, dy: -8 },
          { c: 3, r: 4, label: 'C?', isQuestion: true, dx: -16, dy: -9 },
          { c: 5, r: 4, label: "C'?", isQuestion: true, dx: 6, dy: -9 },
        ]}
        title="Téglalap negyedik csúcsa és tükörképe"
        maxWidth={420}
      />
    ),
    steps: [
      {
        text: `**a)** A téglalap oldalai párhuzamosak a rácsvonalakkal:
- $C$ pontosan $B(3; 1)$ fölött áll, tehát az oszlopa **$3$**.
- $C$ pontosan $D(1; 4)$ mellett áll ugyanabban a sorban, tehát a sora **$4$**.
Így $\\mathbf{C(3; 4)}$.`,
      },
      {
        text: `**b)** A tükörtengely a $4$-es függőleges rácsvonal:
- $C(3; 4)$ pontosan $4 - 3 = 1$ egységre van **balra** a tükörtengelytől.
- Ezért $C'$ pontosan $1$ egységre lesz **jobbra** tőle: $4 + 1 = 5$. oszlop, a sor változatlanul $4$.
Tehát $\\mathbf{C'(5; 4)}$.`,
      },
    ],
    answer: `a) C(3; 4); b) C'(5; 4).`,
  },
  {
    type: 'example',
    title: 'Robot mozgása: megtett út kontra eredő elmozdulás',
    difficulty: 2,
    basedOn: 'Összetett iránykódok, elmozdulás és felvételi rácspályák',
    levels: NYOLCADIK,
    problem: `Egy programozott robot a négyzethálón az alábbi parancssort hajtja végre:
1. $5$ jobbra, $2$ fel,
2. $3$ balra, $6$ le,
3. $4$ jobbra, $4$ fel,
4. $2$ balra.

a) Hány lépést tett meg a robot **összesen**?
b) Merre és milyen messze van a kiindulóponttól a program végén?`,
    steps: [
      {
        text: `**a)** Az összes megtett út a szakaszok hosszának összege:
$$
(5 + 2) + (3 + 6) + (4 + 4) + 2 = 7 + 9 + 8 + 2 = \\mathbf{26\\text{ lépés}}.
$$`,
      },
      {
        text: `**b)** Összegezzük külön a vízszintes ($+$ jobbra, $-$ balra) és a függőleges ($+$ fel, $-$ le) elmozdulásokat:
- **Vízszintes:** $+5 - 3 + 4 - 2 = \\mathbf{+4}$ (vagyis **$4$ jobbra**).
- **Függőleges:** $+2 - 6 + 4 = \\mathbf{0}$ (vagyis pontosan ugyanabban a sorban van!).`,
      },
      {
        text: `Tehát a robot pontosan **$4$ lépéssel jobbra** áll a kiindulópontjától (a két pont közötti legrövidebb rácsút hossza csak $4$ lépés).`,
      },
    ],
    answer: `a) Összesen $26$ lépést tett meg; b) pontosan $4$ lépéssel jobbra van a kiindulóponttól.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Rejtett kincses láda két útvonal metszésében',
    difficulty: 3,
    basedOn: 'Lépések, irányok és útvonalak a négyzethálón',
    levels: NEGYEDIK,
    problem: `Egy $6 \\times 6$-os kincstérképen ($A$–$F$ oszlop, $1$–$6$ sor) két nyomunk van a kincs helyéről:
- **1. nyom:** Ha az **$A1$** mezőről indulsz, majd **$3$-at jobbra** és **$4$-et fel** lépsz, akkor éppen a kincs **fölötti** ($1$-gyel magasabb sorban lévő) mezőre érkezel.
- **2. nyom:** Ha az **$F6$** mezőről **$2$-t le** és **$1$-et balra** lépsz, akkor éppen a kincs **jobb oldali szomszédjára** érkezel.

Melyik mezőn van a kincs?`,
    steps: [
      {
        text: `**1. nyom alapján:**
- Az $A$ oszlopból $3$-at jobbra lépve a **$D$ oszlopba** érünk ($A \\to B \\to C \\to D$).
- Az $1$. sorból $4$-et felfelé lépve az $1 + 4 = 5$. sorba, vagyis a **$D5$** mezőre jutunk.
- Mivel ez $1$-gyel van a kincs **fölött**, a kincs helye a $4$. sorban: **$D4$**!`,
      },
      {
        text: `**Ellenőrzés a 2. nyommal:**
Induljunk az $F6$ mezőből:
- $2$-t lefelé a $6$. sorból: $6 - 2 = 4$. sor.
- $1$-et balra az $F$ oszlopból: **$E$ oszlop**, tehát az **$E4$** mezőre érünk.
- Mivel az $E4$ a kincs **jobb oldali szomszédja**, $1$-gyel balra tőle pontosan a **$D4$** mező van! Mindkét nyom egybevág.`,
      },
    ],
    answer: `A kincs a **$D4$** mezőn található.`,
  },
  {
    type: 'example',
    title: 'Kötelező visszalépést okozó útakadály',
    difficulty: 3,
    basedOn: 'Rácstávolság (Manhattan-távolság) és legrövidebb utak',
    levels: HATODIK,
    problem: `Egy $4 \\times 3$-as rácson (csomópontok $0$-tól $4$-ig vízszintesen és $0$-tól $3$-ig függőlegesen) az $S(1; 1)$ pontból a $C(4; 2)$ pontba szeretnénk eljutni. Sajnos a **$(2; 1)$** és az **$(1; 2)$** csomópontok is le vannak zárva!
a) Hány lépés lenne a legrövidebb út akadályok **nélkül**?
b) Hány lépés a **legrövidebb** lehetséges út a két akadály kikerülésével, és merre kell indulni hozzá?`,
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
        title="Az S(1; 1) pontból jobbra és felfelé is akadály van!"
        footer="Kerüld ki az akadályokat a lehető legkevesebb lépéssel!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Akadályok nélkül $(1; 1)$-ből $(4; 2)$-be $4 - 1 = 3$ lépés jobbra és $2 - 1 = 1$ lépés fel visz:
$$
3 + 1 = \\mathbf{4\\text{ lépés}}.
$$`,
      },
      {
        text: `**b)** Az $S(1; 1)$ pontból közvetlenül sem jobbra $(2; 1)$, sem felfelé $(1; 2)$ **nem léphetünk**, mert mindkettő le van zárva! Tehát kénytelenek vagyunk először **visszalépni** vagy **lefelé** $(1; 0)$-ra, vagy **balra** $(0; 1)$-re:
- **Lefelé indulva:** $(1; 1) \\to (1; 0) \\to (2; 0) \\to (3; 0) \\to (4; 0) \\to (4; 1) \\to (4; 2)$. Ez $1$ le $+ 3$ jobbra $+ 2$ fel $= \\mathbf{6\\text{ lépés}}$!
- *(Megjegyzés: ha balra $(0; 1)$-re indulnánk, $(0; 1) \\to (0; 2)$ után $(1; 2)$ szintén zárva van, így egészen a $3$. sorig fel kellene menni $(0; 3)$-ra, ami már $8$ lépés lenne.)*`,
      },
      {
        text: `Mivel $1$ lépést lefelé tettünk a cél irányával ellentétben, később $1$ plusz lépést felfelé kell visszahoznunk — ezért pontosan $+2$ többletlépés adódik: $4 + 2 = \\mathbf{6\\text{ lépés}}$.`,
      },
    ],
    answer: `a) Akadályok nélkül $4$ lépés; b) a két akadállyal a legrövidebb út **$6$ lépés** (lefelé, $(1; 0)$-n keresztül kerülve).`,
  },
  {
    type: 'example',
    title: 'Tengelyesen szimmetrikus alakzat kiegészítése rácspontokkal',
    difficulty: 3,
    basedOn: 'Alakzatok és szimmetria négyzethálón',
    levels: HATODIK,
    problem: `Egy $6 \\times 6$-os négyzethálón a $P(1; 1)$, $Q(4; 1)$ és $R(2; 2)$ csúcsok egy háromszöget alkotnak. Tükrözzük ezt a háromszöget a **$3$-as vízszintes rácsvonalra**!
a) Add meg a $P'$, $Q'$ és $R'$ tükörképek helyét!
b) Hány rácsegység a $P$ és $P'$ pontok közötti függőleges távolság?`,
    figure: (
      <GridShapeSymmetryFigure
        cols={6}
        rows={6}
        polygon={[
          [1, 1],
          [4, 1],
          [2, 2],
        ]}
        mirrorPolygon={[
          [1, 5],
          [4, 5],
          [2, 4],
        ]}
        mirrorAxis={{ orientation: 'h', pos: 3, label: 'tükörtengely (3)' }}
        points={[
          { c: 1, r: 1, label: 'P(1; 1)', tone: 'indigo', dx: -6, dy: 15 },
          { c: 4, r: 1, label: 'Q(4; 1)', tone: 'indigo', dx: 6, dy: 15 },
          { c: 2, r: 2, label: 'R(2; 2)', tone: 'indigo', dx: 7, dy: -5 },
          { c: 1, r: 5, label: "P'", tone: 'emerald', dx: -16, dy: -6 },
          { c: 4, r: 5, label: "Q'", tone: 'emerald', dx: 7, dy: -6 },
          { c: 2, r: 4, label: "R'", tone: 'emerald', dx: 7, dy: 13 },
        ]}
        title="Háromszög tükrözése a 3-as vízszintes rácsvonalra"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Vízszintes tükörtengelynél minden pont **oszlopa változatlan marad**, csak a sor távolságát mérjük át a $3$-as vonal túloldalára:
- $P(1; 1)$: $3 - 1 = 2$ egységre van alatta $\\implies 3 + 2 = 5$, tehát $\\mathbf{P'(1; 5)}$.
- $Q(4; 1)$: $3 - 1 = 2$ egységre alatta $\\implies 3 + 2 = 5$, tehát $\\mathbf{Q'(4; 5)}$.
- $R(2; 2)$: $3 - 2 = 1$ egységre alatta $\\implies 3 + 1 = 4$, tehát $\\mathbf{R'(2; 4)}$.`,
      },
      {
        text: `**b)** $P(1; 1)$ és $P'(1; 5)$ azonos oszlopban állnak, távolságuk $5 - 1 = \\mathbf{4\\text{ rácsegység}}$ (ez pontosan kétszerese a tengelytől mért $2$ egységnek!).`,
      },
    ],
    answer: `a) P'(1; 5), Q'(4; 5), R'(2; 4); b) 4 rácsegység.`,
  },
  {
    type: 'example',
    title: 'Legrövidebb utak száma akadályokkal a 4×3-as rácson',
    difficulty: 3,
    basedOn: 'Összetett iránykódok, elmozdulás és felvételi rácspályák',
    levels: NYOLCADIK,
    problem: `Az ábrán látható $4 \\times 3$-as rácson az $S(0; 0)$ pontból a $C(4; 3)$ pontba szeretnénk eljutni úgy, hogy **mindig csak jobbra vagy felfelé** lépünk. Két csomópont — a $(1; 1)$ és a $(3; 2)$ — **építkezés miatt le van zárva** (tilos rálépni). Hány különböző **legrövidebb útvonal** vezet $S$-ből $C$-be?`,
    figure: (
      <ShortestPathsGridFigure
        cols={4}
        rows={3}
        blockedNodes={[
          [1, 1],
          [3, 2],
        ]}
        counts={{ '0,0': 1, '4,3': '?' }}
        title="Hány legrövidebb út vezet S-ből C-be a két akadály kikerülésével?"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Használjuk a **Pascal-összeadást** alulról felfelé, balról jobbra!
- **Alsó sor ($r = 0$):** $(0;0) = 1$, $(1;0) = 1$, $(2;0) = 1$, $(3;0) = 1$, $(4;0) = 1$.
- **Bal szélső oszlop ($c = 0$):** $(0;1) = 1$, $(0;2) = 1$, $(0;3) = 1$.`,
      },
      {
        text: `Töltsük ki soronként a belső pontokat (a lezárt csomópontokhoz **$0$**-t írunk):
- **$r = 1$ sor:** $(1;1) = \\mathbf{0}$ (lezárva); $(2;1) = 0 + 1 = 1$; $(3;1) = 1 + 1 = 2$; $(4;1) = 2 + 1 = 3$.
- **$r = 2$ sor:** $(1;2) = 1 + 0 = 1$; $(2;2) = 1 + 1 = 2$; $(3;2) = \\mathbf{0}$ (lezárva); $(4;2) = 0 + 3 = 3$.`,
      },
      {
        text: `Végül a legfelső **$r = 3$ sor**:
- $(1;3) = 1 + 1 = 2$
- $(2;3) = 2 + 2 = 4$
- $(3;3) = 4 + 0 = 4$
- **$C(4;3) = 4 + 3 = \\mathbf{7}$**.`,
      },
    ],
    answer: `Összesen **$7$ különböző** legrövidebb útvonal vezet $S$-ből $C$-be.`,
  },
  {
    type: 'example',
    title: 'Huszárlépések és paritás-ellenőrzés sakktáblán',
    difficulty: 3,
    basedOn: 'Tipikus négyzethálós csapdák és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Egy $5 \\times 5$-ös sakktáblán ($A$–$E$ oszlop, $1$–$5$ sor) egy huszár az **$A1$** (sötét) mezőről indul.
a) Eljuthat-e a huszár pontosan **$2$ lépésben** a **$D4$** mezőre?
b) Eljuthat-e a huszár pontosan **$3$ lépésben** az **$E5$** mezőre? Indokold a sakktábla színei alapján!`,
    figure: (
      <ChessGridFigure
        colLabels={['A', 'B', 'C', 'D', 'E']}
        rowLabels={['1', '2', '3', '4', '5']}
        cells={[
          { col: 0, row: 0, label: 'H', tone: 'indigo' },
          { col: 3, row: 3, label: 'D4', tone: 'emerald' },
          { col: 4, row: 4, label: 'E5', tone: 'rose' },
        ]}
        title="Huszár az A1 mezőről: D4 (2 lépés?) és E5 (3 lépés?)"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**a)** Keressünk $2$ huszárlépést ($2$ egyik irányba, $1$ merőlegesen) $A1$-ből $D4$-be:
- 1. lépés: $A1 \\to B3$ ($+1$ oszlop, $+2$ sor).
- 2. lépés: $B3 \\to D4$ ($+2$ oszlop, $+1$ sor).
Tehát **igen**, $A1 \\to B3 \\to D4$ pontosan $2$ huszárlépés! *(Másik jó út: $A1 \\to C2 \\to D4$.)*`,
      },
      {
        text: `**b)** Vizsgáljuk a mezők **színét**! Minden huszárlépés $(2; 1)$ elmozdulást jelent, így a koordináták összege páratlan számmal ($3$-mal vagy $1$-gyel) változik — vagyis **minden huszárlépés színt vált**:
- $0$. lépés ($A1$): sötét mező ($1 + 1 = 2$, páros).
- $1$. lépés után: világos.
- $2$. lépés után: sötét.
- $3$. lépés után: **világos** mezőn kell állnia!`,
      },
      {
        text: `Viszont az **$E5$** mező ($5 + 5 = 10$, páros) ugyanolyan színű (**sötét**), mint az $A1$! Ezért páratlan számú ($3$) huszárlépéssel **lehetetlen** eljutni $A1$-ből $E5$-re.`,
      },
    ],
    answer: `a) Igen (pl. A1 → B3 → D4); b) Nem, mert 3 huszárlépéssel csak az A1-gyel ellentétes színű mezőre lehet jutni, E5 viszont azonos színű.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Összetéveszti a lépések számát a meglátogatott mezők számával',
    levels: NEGYEDIK,
    wrong: `„Az $A1$-től $A5$-ig $5$ mezőt érintek ($A1, A2, A3, A4, A5$), tehát $5$ lépést kell felfelé tennem.”`,
    why: `Az $A1$ mezőn állsz a legelején, oda még **nem** léptél! Csak az újabb mezőkre való átlépés számít.`,
    right: `$5 - 1 = \\mathbf{4}$ lépés kell felfelé ($A1 \\to A2 \\to A3 \\to A4 \\to A5$).`,
  },
  {
    type: 'mistake',
    title: 'Visszafejtésnél nem fordítja meg az irányokat',
    levels: NEGYEDIK,
    wrong: `„A $D4$ mezőre $2$ jobbra lépéssel érkeztem, tehát a $D4$-ből $2$-t jobbra lépve kapom a startot ($F4$).”`,
    why: `Ha a célból keresed a kiindulópontot, az út **visszafelé** vezet: amit odaúton jobbra léptél, azt visszafelé **balra** kell megtenned!`,
    right: `$D4$-ből **$2$-t balra** lépve kapjuk a kiinduló **$B4$** mezőt (ellenőrzés: $B4 + 2\\text{ jobbra} = D4$ ✓).`,
  },
  {
    type: 'mistake',
    title: 'Átlós lépést is megengedettnek vesz a rácsvonalas feladatban',
    levels: FELSO,
    wrong: `„A $(0; 0)$-ból $(3; 3)$-ba átlósan csak $3$ lépés az út!”`,
    why: `Négyzethálón, ha a feladat rácsvonalon vagy oldaléllel szomszédos mezőkön való haladást ír elő, **nem szabad átlósan lépni**!`,
    right: `Csak jobbra/balra és fel/le lépve a legrövidebb út $3 + 3 = \\mathbf{6}$ lépés.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri az összes megtett utat az eredő elmozdulással',
    levels: NYOLCADIK,
    wrong: `„A robot $5$-öt ment jobbra, majd $5$-öt balra, tehát $0$ lépést tett meg összesen.”`,
    why: `A robot valóban visszajutott a startpontra (**eredő elmozdulás $= 0$**), de közben $5 + 5 = 10$ lépést **megtett**!`,
    right: `Mindig figyeld a kérdést: az **összes megtett út** $5 + 5 = 10$ lépés, míg a **starttól mért távolság** $0$ lépés.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a végpontot a kiindulás fordítottjával!',
    body: `Ha kiszámoltad, hol kötött ki egy bábu a lépések után, menj vissza fejben (ellentétes irányokkal) a célból! Ha pontosan visszajutsz a startmezőre, biztosan nem számoltad el magad.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kincskeresés és visszaút négyzethálón (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Egy $6 \\times 5$-ös négyzethálón ($A$–$F$ oszlop, $1$–$5$ sor) Marci robotja a **$B1$** mezőről indul.
a) A robot elvégzi a következő parancsokat: **$3$ jobbra, $4$ fel, $1$ balra, $2$ le**. Melyik mezőn áll meg a robot, és hány lépést tett meg összesen?
b) Írj le egy olyan **legrövidebb** útvonalat, amellyel a robot visszajut a célmezőről a **$B1$** mezőre!`,
    steps: [
      {
        text: `**a)** Kövessük külön az oszlopokat és a sorokat:
- **Oszlop:** a $B$ oszlopból $3$-at jobbra ($B \\to C \\to D \\to E$), majd $1$-et balra ($E \\to D$). Tehát a **$D$ oszlopba** jut.
- **Sor:** az $1$. sorból $4$-et fel ($1 + 4 = 5$), majd $2$-t le ($5 - 2 = 3$). Tehát a **$3$. sorba** jut.
A megállási mező: **$D3$**.
Az összes megtett lépés: $3 + 4 + 1 + 2 = \\mathbf{10\\text{ lépés}}$.`,
      },
      {
        text: `**b)** A **$D3$** mezőről vissza kell jutni a **$B1$** mezőre:
- A $D$ oszlopból a $B$ oszlopba: **$2$ lépés balra**.
- A $3$. sorból az $1$. sorba: **$2$ lépés le**.
A legrövidebb visszaút tehát **$2$ balra, $2$ le** (összesen $4$ lépés).`,
      },
    ],
    answer: `a) A **$D3$** mezőn áll meg, összesen **$10$ lépést** tett meg; b) visszaút: **$2$ balra, $2$ le** (összesen $4$ lépés).`,
    scoring: [
      `a) 3 pont: 1 pont a helyes oszlopért (D), 1 pont a helyes sorért (3, azaz D3), 1 pont az összes lépésszámért (10 lépés).`,
      `b) 2 pont: 1 pont a helyes vízszintes visszaútért (2 balra), 1 pont a helyes függőleges visszaútért (2 le).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Útvonalak összehasonlítása akadályokkal (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `Egy $6 \\times 5$-ös négyzethálón (oszlopok $A$–$F$, sorok $1$–$5$) a **$B2$** mezőről az **$E5$** mezőre kell eljutni (lépés csak szomszédos mezőre jobbra, balra, fel vagy le lehetséges).
a) Hány lépés a legrövidebb út akadályok **nélkül**?
b) A **$C2$**, **$D2$**, **$C3$** és **$D4$** mezők le vannak zárva. Írj le egy legrövidebb megengedett útvonalat $B2$-ből $E5$-be, és add meg a hosszát!`,
    steps: [
      {
        text: `**a)** A $B$ oszlopból az $E$ oszlopba $3$ lépés jobbra kell ($B \\to C \\to D \\to E$).
A $2$. sorból az $5$. sorba $3$ lépés fel kell ($5 - 2 = 3$).
Akadályok nélkül a legrövidebb út: $3 + 3 = \\mathbf{6\\text{ lépés}}$.`,
      },
      {
        text: `**b)** Nézzük a $B2$ körüli lehetőségeket: $C2$ le van zárva, ezért $B2$-ből kötelező **felfelé** lépni $B3$-ra!
- $B3$-ból $C3$ is le van zárva, ezért továbbra is csak **felfelé** léphetünk: $B3 \\to B4 \\to B5$!
- Az $5$. sor szabad: $B5 \\to C5 \\to D5 \\to E5$.
*(Ellenőrzés: $B2 \\to B3 \\to B4 \\to B5 \\to C5 \\to D5 \\to E5$ nem érint lezárt mezőt, és csak fel meg jobbra lép!)*
A lépések száma: $3 + 3 = \\mathbf{6\\text{ lépés}}$.`,
      },
    ],
    answer: `a) $6$ lépés; b) például $B2 \\to B3 \\to B4 \\to B5 \\to C5 \\to D5 \\to E5$ ($3$ fel, majd $3$ jobbra), hossza **$6$ lépés**.`,
    scoring: [
      `a) 2 pont: 1 pont a vízszintes és függőleges távolságok megállapításáért (3 és 3), 1 pont a helyes összegért (6 lépés).`,
      `b) 3 pont: 2 pont az akadályokat elkerülő szabályos útvonal megadásáért, 1 pont a helyes lépésszámért (6 lépés).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Utak számlálása és elmozdulás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Egy $3 \\times 3$-as rácson (csomópontok $(0; 0)$-tól $(3; 3)$-ig) csak **jobbra** és **felfelé** léphetünk. A $(2; 1)$ csomópont le van zárva. Hány különböző legrövidebb út vezet az $(0; 0)$ pontból a $(3; 3)$ pontba?
b) Egy másik robot $(0; 0)$-ból indulva megteszi a következő lépéseket: $6$ jobbra, $5$ fel, $9$ balra, $2$ le. Mekkora az **összes megtett útja**, és milyen koordinátájú pontba érkezne, ha a balra és le lépéseket negatív előjellel jelöljük?`,
    steps: [
      {
        text: `**a)** Használjuk a Pascal-összeadást a $3 \\times 3$-as rácson ($(2; 1) = 0$):
- **$r = 0$ sor:** $(0;0)=1, (1;0)=1, (2;0)=1, (3;0)=1$.
- **$r = 1$ sor:** $(0;1)=1, (1;1)=2, (2;1)=0\\text{ (lezárva)}, (3;1)=0+1=1$.
- **$r = 2$ sor:** $(0;2)=1, (1;2)=1+2=3, (2;2)=3+0=3, (3;2)=3+1=4$.
- **$r = 3$ sor:** $(0;3)=1, (1;3)=1+3=4, (2;3)=4+3=7, (3;3)=7+4=\\mathbf{11}$.`,
      },
      {
        text: `**b)**
- **Összes megtett út:** $6 + 5 + 9 + 2 = \\mathbf{22\\text{ lépés}}$.
- **Vízszintes elmozdulás:** $+6 - 9 = \\mathbf{-3}$ ($3$ lépés balra).
- **Függőleges elmozdulás:** $+5 - 2 = \\mathbf{+3}$ ($3$ lépés fel).
A végpont koordinátája: **$(-3; 3)$**.`,
      },
    ],
    answer: `a) **$11$** különböző legrövidebb út; b) összesen **$22$ lépés**, végpont **$(-3; 3)$**.`,
    scoring: [
      `a) 3 pont: 1 pont az alsó/bal szélek és a (2; 1) = 0 rögzítéséért, 1 pont a belső csomópontok helyes összeadásáért, 1 pont a végeredményért (11 út).`,
      `b) 3 pont: 1 pont az összes megtett útért (22 lépés), 1 pont a vízszintes (-3) és 1 pont a függőleges (+3) elmozdulásért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha szeretnéd átismételni a szabályokat, az iránytáblázatot vagy a Pascal-rácsos módszert, térj vissza a Tananyag fülre.`,
  },
];
