import type { ExamType, LessonBlock } from '../../../types';
import {
  CommutativeTranslationFigure,
  FriezePatternFigure,
  GridTranslationFigure,
  PolygonTranslationConstructionFigure,
  RightTriangleTranslationFigure,
  SuccessiveTranslationFigure,
  TranslationParallelogramAnglesFigure,
  VectorTranslationFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const ALSO_HATODIK: ExamType[] = ['8-osztaly', '6-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Eltolás négyzethálón:** az alakzat minden pontja pontosan ugyanannyit lép **vízszintesen** (jobbra vagy balra) és **függőlegesen** (fel vagy le).`,
  `**Lépésenkénti rajzolás:** válaszd ki az alakzat sarkait (csúcsait), told el mindegyiket ugyanazzal a lépéssel (például $3$-mal jobbra, $2$-vel fel), majd kösd össze őket!`,
  `**Leolvasás két alakzatból:** mindig **összetartozó csúcsokat** hasonlíts össze (például bal alsó sarkot a bal alsó sarokkal), ne a két alakzat közötti üres helyet mérd!`,
  `**Mi nem változik?** Az eltolt alakzat **alakja, mérete és állása** is pontosan ugyanaz marad — nem fordul el és nem tükröződik.`,
];

const SUMMARY_HATODIK = [
  `**Irány és nagyság:** az eltolást a négyzethálón a vízszintes és függőleges elmozdulás (pl. $4$ egység jobbra, $2$ egység fel), a síkon pedig egy **irányított szakasz** (eltolási nyíl) iránya és hossza határozza meg.`,
  `**Az eltolt alakzat tulajdonságai:** az eltolás **távolság- és szögtartó** — minden oldalhossz és minden szög ugyanakkora marad, a két alakzat egybevágó, azonos állású, és a megfelelő oldalak **párhuzamosak** ($AB \\parallel A'B'$).`,
  `**Több lépésben és visszafelé:** két egymás utáni eltolás vízszintes és függőleges lépései **összeadódnak** (az ellentétes irányú lépések kivonódnak); a visszafelé tolás minden irányt az ellentettjére fordít.`,
  `**Sávdíszek és leolvasás:** ismételt eltolással periodikus **sávdíszek** készülnek; két alakzatból az eltolás lépését mindig **összetartozó csúcsokból** ($A \\to A'$) olvassuk le.`,
];

const SUMMARY_NYOLCADIK = [
  `**Eltolás vektorral:** egy alakzat $\\vec{v}$ vektorral való eltolásakor minden $P$ pont képe az a $P'$ pont, amelyre $\\overrightarrow{PP'} = \\vec{v}$ (azonos állású, azonos irányú és egyenlő hosszúságú az eltolásvektorral).`,
  `**Az eltolás tulajdonságai:** **egybevágósági transzformáció** — megtartja a távolságot, a szöget, a területet és a **körüljárási irányt**; ha $\\vec{v} \\ne \\vec{0}$, **nincs fixpontja** (egyetlen pont sem marad helyben).`,
  `**Párhuzamos szakaszok és paralelogramma:** egy szakasz és képe egyenlő és párhuzamos ($AB = A'B'$, $AB \\parallel A'B'$); ha $\\vec{v}$ nem párhuzamos $AB$-vel, az $ABB'A'$ négyszög **paralelogramma** (szemközti szögei egyenlők, szomszédosai $180^\\circ$-ra egészítik ki egymást).`,
  `**Egymás utáni eltolások és sávdíszek:** $\\vec{v}_1$ és $\\vec{v}_2$ eredője $\\vec{v}_1 + \\vec{v}_2 = \\vec{v}_2 + \\vec{v}_1$ (felcserélhető!), a visszatolás $-\\vec{v}$; az ismételt eltolás periodikus **sávdíszeket** hoz létre.`,
];

/**
 * 8.2 Eltolás – ELMÉLET (Tananyag fül).
 */
export const eltolasTheory: LessonBlock[] = [
  // ── Nyitó bevezetők szintenként ───────────────────────────────────────────
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Képzeld el, hogy egy papírból kivágott háromszöget vagy betűt **elfordítás és átfordítás nélkül** arrébb csúsztatsz a négyzethálós füzeteden! Ezt a csúsztatást nevezzük **eltolásnak**. A 4. osztályos felvételin el kell tudnod tolni egy alakzatot adott lépésekkel (például *„$3$-mal jobbra, $2$-vel fel”*), és két rajzból le kell tudnod olvasni, mennyit csúszott el az alakzat.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az eltolást már nemcsak rácslépésekkel adjuk meg, hanem megvizsgáljuk az eltolás **irányát és nagyságát**, a **párhuzamos és egyenlő elmozdulásokat**, a sokszögek eltolását, a több lépés összevonását, a **sávdíszeket**, valamint az eltolás leolvasásának tipikus csapdáit.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az eltolást **vektorral ($\\vec{v}$)** írjuk le. Fontos, hogy biztosan tudd az eltolás összes geometriai tulajdonságát (távolság-, szög-, terület- és körüljárástartás, fixpontok hiánya), a sokszögek eltolását, az **egymás utáni eltolások** összegzését és **felcserélhetőségét**, az **ellentett eltolást ($-\\vec{v}$)**, a keletkező **$ABB'A'$ paralelogramma** szögszámítását és a **sávdíszek** periodicitását.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 4. OSZTÁLY (NEGYEDIK) — 3 szakasz
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Mi az eltolás a négyzethálón?',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Eltolás a négyzethálón',
    body: `**Eltolásnak** nevezzük azt a mozgatást, amikor egy alakzat **minden egyes pontját ugyanannyit csúsztatjuk** jobbra vagy balra, majd fel vagy le — úgy, hogy közben az alakzat **nem fordul el** és **nem fordul át** a másik oldalára.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <GridTranslationFigure
        cols={9}
        rows={5}
        origPolygon={{
          points: [
            [1, 1],
            [3, 1],
            [2, 3],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [0, -10],
          ],
        }}
        imagePolygon={{
          points: [
            [5, 3],
            [7, 3],
            [6, 5],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'"],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [0, -10],
          ],
        }}
        stepArrows={[
          {
            from: [3, 1],
            dx: 4,
            dy: 2,
            showComponents: true,
            showRightAngle: true,
            direct: true,
            rightLabel: '4 jobbra',
            upLabel: '2 fel',
            tone: 'rose',
            componentTone: 'amber',
          },
        ]}
        title="Eltolás: 4-gyel jobbra, 2-vel fel"
        footer="A B csúcs 4-et lép jobbra és derékszögben 2-t felfelé, így jut a B' helyre. Az A és C csúcs is pontosan ugyanezt lépi!"
        maxWidth={440}
      />
    ),
    caption: 'A kék háromszög minden csúcsa 4 rácsegységet lépett jobbra és 2 rácsegységet felfelé.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Így tolj el egy alakzatot 3 egyszerű lépésben!',
    body: `1. **Jelöld meg a sarkokat (csúcsokat)!** (Például $A$, $B$, $C$.)
2. **Számold ki minden sarok új helyét külön-külön:** indulj az eredeti saroktól, számold le a vízszintes lépést (jobbra/balra), majd onnan a függőleges lépést (fel/le)!
3. **Kösd össze az új sarkokat!** Ellenőrizd, hogy pontosan ugyanolyan alakzatot kaptál-e, ugyanabban az állásban.`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Az eltolás lépéseinek leolvasása',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Sok felvételi feladatban már kész az eredeti alakzat és az eltolt képe is, és neked kell megmondani, **hogyan történt az eltolás** (hányat lépett jobbra/balra és hányat fel/le).
Ilyenkor a legfontosabb szabály: **mindig az összetartozó csúcsokat hasonlítsd össze!** Ha az eredeti alakzat *bal alsó* sarkából indulsz, akkor az új alakzat *bal alsó* sarkáig számold a kockákat!`,
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'A két alakzat közötti üres hézagot számolja meg',
    wrong: `„A két négyzet között $2$ üres rácskocka van, tehát az eltolás $2$-vel jobbra!”`,
    why: `Az eltolás megmutatja, **egyetlen pont** mennyit mozdult el — ebben az alakzat saját szélessége is benne van, ha az egyik csúcstól az azonos helyzetű másik csúcsig számolunk.`,
    right: `Mindig **egy konkrét saroktól a párjáig** számolj (pl. a bal felsőtől a bal felsőig)! Ha a négyzet $2$ egység széles és $2$ egység hézag van köztük, akkor a csúcs $2 + 2 = \\mathbf{4}$ egységet lépett jobbra.`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Mit őriz meg az eltolás?',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Az eltolás 3 biztos jele a rajzon',
    body: `Honnan tudod azonnal, hogy két ábra közül a második tényleg **eltolással** keletkezett?
- **Ugyanolyan méretű:** nem lett sem nagyobb, sem kisebb.
- **Ugyanolyan alakú:** az oldalak hossza és a sarkok (szögek) ugyanazok maradtak.
- **Ugyanabban az állásban van:** ha a zászló hegye jobbra és felfelé nézett, eltolás után is **jobbra és felfelé** néz! (Ha fejjel lefelé áll vagy a másik oldalra fordult, akkor az **nem** eltolás!)`,
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Gyors ellenőrzés a füzetben: két lépés iránya felcserélhető!',
    body: `Mindegy, hogy előbb lépsz **$3$-at jobbra és utána $2$-t fel**, vagy előbb lépsz **$2$-t fel és utána $3$-at jobbra** — ugyanabba a rácspontba érkezel!`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 6. OSZTÁLY (HATODIK) — első 3 szakasz (további 4 közös FELSO szakasz lent)
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'Eltolás négyzethálón: irány és nagyság',
  },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Eltolás iránya és nagysága',
    body: `Egy alakzat **eltolását** pontosan meghatározza, hogy **milyen irányba** és **mekkora távolságra (hány egységgel)** csúsztatjuk el az alakzat minden pontját.
- **Négyzethálón** ezt leggyakrabban vízszintes és függőleges lépésszámmal adjuk meg (például: *$4$ egység jobbra, $2$ egység fel*).
- **Nyíllal ábrázolva:** egy kiindulási ponttól ($A$) a képéig ($A'$) húzott egyenes nyíl egyszerre mutatja az eltolás **irányát** és **nagyságát** (a nyíl hosszát).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <GridTranslationFigure
        cols={10}
        rows={6}
        origPolygon={{
          points: [
            [1, 1],
            [4, 1],
            [4, 3],
            [1, 3],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C', 'D'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [10, -8],
            [-10, -8],
          ],
        }}
        imagePolygon={{
          points: [
            [5, 3],
            [8, 3],
            [8, 5],
            [5, 5],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'", "D'"],
          labelOffsets: [
            [-10, 14],
            [12, 14],
            [12, -8],
            [-10, -8],
          ],
        }}
        stepArrows={[
          {
            from: [4, 1],
            dx: 4,
            dy: 2,
            showComponents: true,
            showRightAngle: true,
            direct: true,
            rightLabel: '4 jobbra',
            upLabel: '2 fel',
            tone: 'rose',
            componentTone: 'amber',
          },
          {
            from: [1, 3],
            dx: 4,
            dy: 2,
            direct: true,
            dashed: true,
            tone: 'rose',
          },
        ]}
        title="Téglalap eltolása négyzethálón: irány és nagyság"
        footer="Minden pont ugyanabban az irányban és ugyanakkora távolságra mozdul el (DD' és BB' párhuzamosak és egyenlő hosszúak)."
        maxWidth={450}
      />
    ),
    caption: 'A téglalap minden csúcsa azonos irányban és azonos nagyságú elmozdulással kerül az új helyére.',
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Az eltolt alakzat tulajdonságai',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Mit tart meg az eltolás?',
    body: `| Tulajdonság | Változik eltoláskor? | Pontos megfogalmazás |
|---|---|---|
| **Szakaszok hossza** | **nem** (távolságtartó) | $AB = A'B'$, $BC = B'C'$ |
| **Szögek nagysága** | **nem** (szögtartó) | $\\alpha = \\alpha'$, a derékszög derékszög marad |
| **Alak, méret, terület** | **nem** (egybevágó) | az eredeti és az eltolt alakzat egybevágó |
| **Oldalak állása** | **nem** | az eredeti és eltolt megfelelő oldalak **párhuzamosak** ($AB \\parallel A'B'$) |
| **Pontok helye** | **igen** (ha nem $0$ az eltolás) | egyetlen pont sem marad helyben |`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <RightTriangleTranslationFigure
        dx={5}
        dy={1}
        sideLabels={['2 cm', '3 cm']}
        title="Derékszögű háromszög eltolása: a szögek és oldalak változatlanok"
        footer="Az A csúcsnál lévő derékszög (negyedkörív + pont) az A' csúcsnál is pontosan derékszög marad!"
        maxWidth={450}
      />
    ),
    caption: 'Az eltolás megtartja a derékszöget és az oldalhosszakat is; a megfelelő csúcsokat párhuzamos, egyenlő hosszú nyilak kötik össze.',
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Eltolás több lépésben és visszafelé',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Két egymás utáni eltolás összevonása és megfordítása',
    body: `- **Összevonás:** ha előbb $3$-at jobbra és $4$-et fel, majd $2$-t balra és $1$-et fel tolunk, az egyetlen eltolással helyettesíthető:
  - vízszintesen: $3$ jobbra $+\\, 2$ balra $= \\mathbf{1\\text{ jobbra}}$ ($3 - 2 = 1$),
  - függőlegesen: $4$ fel $+\\, 1$ fel $= \\mathbf{5\\text{ fel}}$ ($4 + 1 = 5$).
- **Sorrend felcserélhetősége:** teljesen mindegy, melyik eltolást végezzük el előbb — ugyanabba a végső helyzetbe érkezünk!
- **Visszafelé eltolás:** ha egy alakzatot $4$-gyel jobbra és $2$-vel le toltunk el, akkor pontosan **$4$-gyel balra és $2$-vel fel** tolva jutunk vissza az eredeti helyre.`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Ellenőrzés egyenes mentén való eltoláskor',
    body: `Ha az eltolás egy szakasz irányával egyezik meg (például egy egyenes mentén toljuk el $3\\text{ cm}$-rel a $4\\text{ cm}$-es $AB$ szakaszt), akkor $A'$ és $B'$ ugyanazon az egyenesen marad, és az $AB$ illetve $A'B'$ szakasz egy része **átfedheti egymást**!`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 8. OSZTÁLY (NYOLCADIK) — 1. és 2. szakasz
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Eltolás vektorral',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Vektor és eltolás adott vektorral',
    body: `A **vektor** ($\\vec{v}$) olyan **irányított szakasz**, amelynek három jellemzője van:
1. **Nagysága (hossza):** a szakasz hossza ($|\\vec{v}|$).
2. **Állása:** annak az egyenesnek az iránya, amelyre a szakasz illeszkedik (párhuzamos vektorok azonos állásúak).
3. **Iránya:** az egyenes két lehetséges iránya közül az, amerre a nyílhegy mutat.

Egy alakzat $\\vec{v}$ vektorral való **eltolásakor** a sík minden $P$ pontjához azt a $P'$ pontot rendeljük hozzá, amelyre a $\\overrightarrow{PP'}$ irányított szakasz megegyezik a $\\vec{v}$ vektorral:
$$\\overrightarrow{PP'} = \\vec{v}.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <VectorTranslationFigure mode="triangle" maxWidth={450} />,
    caption: "A háromszög minden csúcsát ugyanaz a v vektor tolja el: az AA', BB' és CC' vektorok egyenlők (azonos hosszúságúak, párhuzamosak és azonos irányúak).",
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az eltolás tulajdonságai és a párhuzamos szakaszok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az eltolás alaptulajdonságai',
    body: `1. **Egybevágósági transzformáció:** távolságtartó ($A'B' = AB$), szögtartó ($\\angle A'B'C' = \\angle ABC$) és területtartó ($T' = T$).
2. **Körüljárási irány:** az eltolás **megtartja a körüljárási irányt** (ha az $ABC$ sorrend az óramutató járásával ellentétes, akkor $A'B'C'$ is az!).
3. **Fixpontok:** ha $\\vec{v} \\ne \\vec{0}$ (nem nullvektor), akkor az eltolásnak **nincs fixpontja** (egyetlen pont sem marad helyben). Ha $\\vec{v} = \\vec{0}$, akkor a sík minden pontja fixpont.
4. **Egyenesek és szakaszok képe:** minden $e$ egyenes képe egy vele **párhuzamos** $e'$ egyenes ($e' \\parallel e$; ha $e$ iránya egybeesik $\\vec{v}$ állásával, akkor $e' = e$, vagyis fixegyenes).
5. **Párhuzamos és egyenlő elmozdulás-szakaszok:** bármely két pont és képe esetén $AA' \\parallel BB'$ és $AA' = BB'$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RightTriangleTranslationFigure
        dx={5}
        dy={1}
        showVectorLabels
        sideLabels={['3 cm', '4 cm']}
        title="Az eltolás megtartja a derékszöget, a távolságot és a körüljárást"
        footer="AA' = BB' = CC' = v; a derékszög (negyedkörív + pont) eltolás után is derékszög marad."
        maxWidth={450}
      />
    ),
    caption: 'A derékszögű háromszög eltolása: a befogók hossza, a derékszög és a körüljárási irány is változatlan marad.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 6. és 8. OSZTÁLY (FELSO) — 3. és 4. szakasz (8. o.) / 4. és 5. szakasz (6. o.)
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: FELSO,
    title: 'Az eltolás leolvasása két alakzatból',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Így olvasd le pontosan az eltolást két kész ábráról',
    body: `Ha két egybevágó alakzatot látsz a négyzethálón (vagy a síkon), és meg kell állapítanod az eltolás lépését:
1. **Ellenőrizd az állást!** Csak akkor eltolás, ha az alakzat nem fordult el és nem tükröződött (minden oldal párhuzamos a párjával).
2. **Válassz ki egy egyértelmű csúcspárt** (pl. $A \\to A'$, vagy a legmagasabb csúcs párját)!
3. **Számold ki a vízszintes és függőleges elmozdulást** $A$-tól $A'$-ig (ne a két alakzat közötti üres hézagot mérd!).
4. **Próbáld ki egy másik csúcson is ($B \\to B'$):** ha pontosan ugyanazt a lépést kapod, biztosan eltolásról van szó!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <GridTranslationFigure
        cols={10}
        rows={5}
        origPolygon={{
          points: [
            [1, 1],
            [4, 1],
            [2, 4],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [-10, -8],
          ],
        }}
        imagePolygon={{
          points: [
            [6, 2],
            [9, 2],
            [7, 5],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'"],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [10, -6],
          ],
        }}
        stepArrows={[
          {
            from: [1, 1],
            dx: 5,
            dy: 1,
            showComponents: true,
            showRightAngle: true,
            direct: true,
            rightLabel: '5 jobbra',
            upLabel: '1 fel',
            tone: 'rose',
            componentTone: 'amber',
          },
        ]}
        title="Eltolás leolvasása összetartozó csúcsokból (A → A')"
        footer="Az A csúcstól A'-ig 5 egység jobbra és 1 egység fel az út (bár a két háromszög között csak 2 egység üres hely van!)."
        maxWidth={450}
      />
    ),
    caption: "Mindig összetartozó csúcsok között (A → A') mérjük az eltolást, nem a két alakzat szélei közötti hézagon.",
  },

  {
    type: 'section',
    levels: FELSO,
    title: 'Alakzatok eltolása: szakasz, háromszög és négyszög',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Sokszögek és szakaszok eltolásának szabályai',
    body: `- **Szakasz eltolása:** elég a két végpontot ($A \\to A'$, $B \\to B'$) eltolni, majd összekötni őket. A képszakasz mindig **párhuzamos és egyenlő hosszúságú** az eredetivel ($A'B' \\parallel AB$ és $A'B' = AB$).
- **Háromszög és négyszög eltolása:** minden csúcsot ugyanazzal az elmozdulással tolunk el, majd az új csúcsokat az eredeti sorrendben kötjük össze.
- **Párhuzamos oldalú képek:** a kapott képalakzat minden oldala párhuzamos és egyenlő hosszú a neki megfelelő eredeti oldallal ($AB \\parallel A'B'$, $BC \\parallel B'C'$, $CD \\parallel C'D'$, $DA \\parallel D'A'$).
- **Átfedő helyzet:** ha az eltolás távolsága kisebb az alakzat szélességénél, az eredeti és az eltolt alakzat részben **átfedi egymást** — ez teljesen természetes eltoláskor is!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PolygonTranslationConstructionFigure maxWidth={450} />,
    caption: 'Négyszög eltolása: az összes csúcsot összekötő nyíl párhuzamos és egyenlő hosszú, a megfelelő oldalak pedig párhuzamosak.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 8. OSZTÁLY (NYOLCADIK) — 5., 6., 7. szakasz
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Egymás utáni eltolások és az ellentett vektor',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Vektorösszeadás, ellentett vektor és párhuzamos tükrözések',
    body: `- **Egymás utáni eltolások:** ha egy alakzatot először a $\\vec{v}_1$ vektorral, majd a kapott képet a $\\vec{v}_2$ vektorral toljuk el, az eredmény egyetlen eltolással is elérhető, amelynek vektora a **$\\vec{v}_1 + \\vec{v}_2$** összegvektor (a második vektort az első végpontjából indítjuk, és az első kezdőpontjából a második végpontjába húzzuk az eredőt).
- **Ellentett vektor (visszafelé eltolás):** ha $\\vec{v}$ viszi $P$-t $P'$-be, akkor a **$-\\vec{v}$** ellentett vektor (ugyanakkora hosszúságú, párhuzamos, de ellentétes irányú) viszi $P'$-t vissza $P$-be:
$$\\vec{v} + (-\\vec{v}) = \\vec{0}.$$
- **Kapcsolat a tengelyes tükrözéssel:** két, egymástól $d$ távolságra lévő **párhuzamos tükörtengelyre** ($t_1 \\parallel t_2$) végzett egymás utáni tengelyes tükrözés egy olyan **eltolással** egyenértékű, amely merőleges a tengelyekre, az első tengelytől a második felé mutat, és nagysága **$2d$**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SuccessiveTranslationFigure mode="sum" v1Label="v1" v2Label="v2" sumLabel="v1 + v2" maxWidth={440} />,
    caption: 'A v1, majd v2 vektorral történő eltolás egyetlen v1 + v2 eltolással helyettesíthető.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <SuccessiveTranslationFigure
        mode="reverse"
        v1Label="v"
        v2Label="-v"
        title="Ellentett eltolás (visszatolás): v és -v"
        footer="A -v vektor hossza és állása megegyezik v-vel, csak az iránya ellentétes: P'-t pontosan visszaviszi P-be."
        maxWidth={440}
      />
    ),
    caption: 'A v eltolás hatását a -v ellentett vektorral való eltolás pontosan visszafordítja.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Sorrend felcserélhetősége és ellentett eltolás',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért felcserélhető az eltolások sorrendje?',
    body: `- **Kommutativitás (felcserélhetőség):** bármely két eltolásvektorra igaz, hogy
$$\\vec{v}_1 + \\vec{v}_2 = \\vec{v}_2 + \\vec{v}_1.$$
  Geometriai oka: ha az $A$ pontból két sorrendben mérjük fel a két vektort ($A \\xrightarrow{\\vec{v}_1} B_1 \\xrightarrow{\\vec{v}_2} A''$ illetve $A \\xrightarrow{\\vec{v}_2} B_2 \\xrightarrow{\\vec{v}_1} A''$), a négy pont egy **paralelogrammát** alkot, amelynek közös átlója az eredő $\\vec{v}_1 + \\vec{v}_2$ vektor!
- **Zárt eltoláslánc:** ha három (vagy több) egymás utáni eltolás végén az alakzat **visszatér a kiindulási helyére**, akkor a vektorok összege a nullvektor ($\\vec{v}_1 + \\vec{v}_2 + \\vec{v}_3 = \\vec{0}$), vagyis az utolsó vektor pontosan az addigi eredő ellentettje ($\\vec{v}_3 = -(\\vec{v}_1 + \\vec{v}_2)$)!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CommutativeTranslationFigure maxWidth={440} />,
    caption: 'A paralelogramma-szabály szemlélteti, hogy v1 + v2 és v2 + v1 ugyanabba a végpontba vezet.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Eltolás és szögszámítás: a keletkező paralelogramma',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az ABB\'A\' paralelogramma szögei és oldalai',
    body: `Ha egy $AB$ szakaszt olyan $\\vec{v}$ vektorral tolunk el, amely **nem párhuzamos** az $AB$ egyenessel, akkor az $A$, $B$, $B'$, $A'$ pontok egy **paralelogramma** csúcsai, mert:
- $AB \\parallel A'B'$ és $AB = A'B'$ (az eltolás párhuzamos és egyenlő képszakaszt ad),
- $AA' \\parallel BB'$ és $AA' = BB' = |\\vec{v}|$ (minden pont ugyanazzal a vektorral mozdul el).

Ebből azonnal adódnak a **szögszámítási összefüggések**:
1. **Szemközti szögek egyenlők:** $\\angle BAA' = \\angle A'B'B = \\alpha$ és $\\angle ABB' = \\angle AA'B' = \\beta$.
2. **Szomszédos (egy oldalon fekvő) szögek összege $180^\\circ$:** $\\alpha + \\beta = 180^\\circ$.
3. **Kerület:** $K_{ABB'A'} = 2 \\cdot (AB + |\\vec{v}|)$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TranslationParallelogramAnglesFigure maxWidth={450} />,
    caption: "Az eltolásból keletkező ABB'A' paralelogrammában a szemközti szögek egyenlők (65°), a szomszédosak összege 180° (65° + 115°).",
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <VectorTranslationFigure
        mode="parallelogram"
        title="Szakasz eltolása és a keletkező paralelogramma oldalai"
        footer="Ha v nem párhuzamos AB-vel, az ABB'A' négyszög paralelogramma: szemközti oldalai párhuzamosak és egyenlők."
        maxWidth={450}
      />
    ),
    caption: "Az eltolt A'B' szakasz párhuzamos és egyenlő AB-vel; a két összekötő AA' és BB' szakasz szintén párhuzamos és egyenlő.",
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 6. és 8. OSZTÁLY (FELSO) — 8. és 9. szakasz (8. o.) / 6. és 7. szakasz (6. o.)
  // ══════════════════════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: FELSO,
    title: 'Sávdíszek és periodikus minták eltolással',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Sávdísz és eltolási periódus',
    body: `A **sávdísz** (szegélyminta) olyan díszítőminta, amely két párhuzamos egyenes között egy **alapmotívum** azonos irányú, egyenlő lépésközű (periodikus) **eltolásával** ismétlődik. Azt a legkisebb $d$ távolságot, amellyel eltolva a minta önmagába megy át, a sávdísz **periódusának** (lépésközének) nevezzük.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <FriezePatternFigure periodLabel="4 egység" maxWidth={450} />,
    caption: 'A sávdísz minden egyes eleme az előző elem pontosan 4 egységnyi jobbra tolásával keletkezik.',
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Hány motívum fér el egy adott hosszúságú sávon?',
    body: `Ha egy sávdísz periódusa $d$ (azaz az alapmotívumot $d$ távolsággal toljuk tovább), akkor $k$ darab egymás utáni eltolással a kezdőponttól **$k \\cdot d$** távolságra jutunk, és összesen **$k + 1$** azonos motívumot kapunk (az első alapmotívum + $k$ eltolt másolat)!`,
  },

  {
    type: 'section',
    levels: FELSO,
    title: 'Tipikus csapdák és gyors ellenőrzés',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Eltolás-ellenőrző lista felvételi feladatokhoz',
    body: `| Ellenőrzési szempont | Mire figyelj? | Gyors próba |
|---|---|---|
| **Összetartozó csúcsok** | Ne a két alakzat közötti üres hézagot mérd! | Számolj $A$-tól $A'$-ig és ellenőrizd $B$-től $B'$-ig is! |
| **Állás és irány** | Elfordított vagy tükrözött kép **nem** eltolás! | Minden oldal párhuzamos a párjával ($AB \\parallel A'B'$)? |
| **Több eltolás összevonása** | Ellentétes irányú lépések **kivonódnak**, nem összeadódnak! | Vízszintes (jobbra $+$, balra $-$) és függőleges (fel $+$, le $-$) külön! |
| **Visszafelé eltolás** | Minden irány megfordul, a lépésszám marad! | Jobbra $\\leftrightarrow$ balra, fel $\\leftrightarrow$ le. |`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri az eltolás távolságát a szomszédos oldalak távolságával',
    wrong: `„Ha a téglalap $3$ egység széles és $5$-öt toltam jobbra, akkor a két téglalap $5$ egységre van egymástól.”`,
    why: `Az $5$ egység az egyes csúcsok elmozdulása ($AA' = 5$), amiből $3$ egységet maga a téglalap szélessége tesz ki!`,
    right: `Az eltolás nagysága mindig két **megfelelő pont** ($A$ és $A'$) távolsága. A két alakzat közötti rés ennél kisebb ($5 - 3 = 2$ egység), sőt akár át is fedhetik egymást!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Az irányt figyelmen kívül hagyja, csak a vektor hosszát nézi',
    wrong: `„Ha $\\vec{v}_1$ hossza $3\\text{ cm}$, $\\vec{v}_2$ hossza $4\\text{ cm}$, akkor az egymás utáni eltolás hossza biztosan $3 + 4 = 7\\text{ cm}$.”`,
    why: `A vektorok hossza csak akkor adódik össze egyszerűen, ha **pontosan azonos irányba** mutatnak! Ellentétes irány esetén kivonódnak ($1\\text{ cm}$), merőleges vagy ferde iránynál pedig háromszög keletkezik.`,
    right: `Mindig **ábrázold egymás után** (láncba fűzve) a két vektort, vagy bontsd őket merőleges (vízszintes és függőleges) komponensekre! Ha például $3$-mal jobbra és $4$-gyel fel tolsz, a két merőleges lépés eredője $5$ egység hosszú vektor.`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés) ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Ha egy háromszöget a négyzethálón $5$-tel jobbra és $3$-mal le tolunk, mi történik a háromszög méretével?`,
        levels: ALSO_HATODIK,
        options: [
          'Nagyobb lesz',
          'Pontosan ugyanakkora marad',
          'Fejjel lefelé fordul',
        ],
        correct: 1,
        feedback: `Az eltolás csak arrébb csúsztatja az alakzatot: a mérete, az alakja és az állása is változatlan marad.`,
      },
      {
        question: `Az $A$ pontból úgy jutottunk az $A'$ pontba, hogy $4$-et léptünk jobbra és $2$-t fel. Merre kell lépni $A'$-ből vissza az $A$ pontba?`,
        levels: NEGYEDIK,
        options: [
          '$4$-et balra és $2$-t le',
          '$4$-et jobbra és $2$-t le',
          '$2$-t balra és $4$-et le',
        ],
        correct: 0,
        feedback: `A visszafelé vezető úton mindkét irány megfordul: a jobbra ellentettje a **balra**, a fel ellentettje a **le**, a lépésszámok pedig maradnak ($4$ és $2$).`,
      },
      {
        question: `Egy $6\\text{ cm}$ hosszú $AB$ szakaszt eltolunk a négyzethálón $4$ egységgel jobbra és $3$ egységgel fel. Milyen hosszú lesz az $A'B'$ képszakasz?`,
        levels: HATODIK,
        options: ['$6\\text{ cm}$', '$7\\text{ cm}$', '$10\\text{ cm}$'],
        correct: 0,
        feedback: `Az eltolás **távolságtartó**, ezért a képszakasz hossza pontosan megegyezik az eredetivel: $A'B' = AB = 6\\text{ cm}$.`,
      },
      {
        question: `Egy sávdísz alapmotívumát minden lépésben $5\\text{ cm}$-rel toljuk jobbra. Milyen messze lesz egymástól az $1.$ és a $4.$ motívum megfelelő kezdőpontja?`,
        levels: FELSO,
        options: ['$15\\text{ cm}$-re', '$20\\text{ cm}$-re', '$10\\text{ cm}$-re'],
        correct: 0,
        feedback: `Az $1.$ motívumtól a $4.$ motívumig $4 - 1 = 3$ eltolási lépés van, tehát a távolság $3 \\cdot 5 = \\mathbf{15\\text{ cm}}$.`,
      },
      {
        question: `Egy alakzatot eltolunk a $\\vec{v} \\ne \\vec{0}$ vektorral. Hány fixpontja van ennek az eltolásnak?`,
        levels: NYOLCADIK,
        options: ['Egyetlen egy (a kezdőpont)', 'Végtelen sok', 'Egyetlen pont sem (nincs fixpontja)'],
        correct: 2,
        feedback: `Mivel $\\vec{v} \\ne \\vec{0}$, a sík **minden** pontja pontosan a $\\vec{v}$ vektorral elmozdul, így egyetlen pont sem marad helyben.`,
      },
      {
        question: `Ha egy $AB$ szakaszt olyan $\\vec{v}$ vektorral tolunk el, amely nem párhuzamos $AB$-vel, milyen négyszög az $ABB'A'$?`,
        levels: NYOLCADIK,
        options: ['Deltoid', 'Paralelogramma', 'Csak általános trapéz'],
        correct: 1,
        feedback: `Az eltolás miatt $AB \\parallel A'B'$ és $AB = A'B'$, valamint $\\overrightarrow{AA'} = \\overrightarrow{BB'} = \\vec{v}$, ezért a szemközti oldalak párhuzamosak és egyenlők — tehát $ABB'A'$ **paralelogramma**.`,
      },
      {
        question: `Az $AB$ szakaszt eltoljuk a $\\vec{v}$ vektorral, és $\\angle BAA' = 70^\\circ$. Mekkora az $ABB'A'$ paralelogramma $\\angle AA'B'$ szöge?`,
        levels: NYOLCADIK,
        options: ['$70^\\circ$', '$110^\\circ$', '$20^\\circ$'],
        correct: 1,
        feedback: `A paralelogramma szomszédos (egy oldalon fekvő) szögeinek összege $180^\\circ$, tehát $\\angle AA'B' = 180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      },
      {
        question: `Előbb a $\\vec{v}_1$, majd a $\\vec{v}_2$ vektorral tolunk el egy háromszöget. Mi történik, ha megcseréljük a sorrendet ($\\vec{v}_2$, majd $\\vec{v}_1$)?`,
        levels: NYOLCADIK,
        options: [
          'Pontos ugyanabba a végső helyzetbe kerül a háromszög.',
          'A háromszög a másik oldalra tükröződik.',
          'Az eltolás hossza megduplázódik.',
        ],
        correct: 0,
        feedback: `Az eltolások sorrendje felcserélhető: $\\vec{v}_1 + \\vec{v}_2 = \\vec{v}_2 + \\vec{v}_1$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott felvételi mintapéldákat!`,
  },
];
