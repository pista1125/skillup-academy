import type { ExamType, LessonBlock } from '../../../types';
import {
  GridTranslationFigure,
  RightTriangleTranslationFigure,
  SuccessiveTranslationFigure,
  VectorTranslationFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const ALSO_HATODIK: ExamType[] = ['8-osztaly', '6-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Eltolás négyzethálón:** az alakzat minden pontja pontosan ugyanannyit lép **vízszintesen** (jobbra vagy balra) és **függőlegesen** (fel vagy le).`,
  `**Lépésenkénti rajzolás:** válaszd ki az alakzat sarkait (csúcsait), told el mindegyiket ugyanazzal a lépéssel (például $3$-mal jobbra, $2$-vel fel), majd kösd össze őket!`,
  `**Leolvasás két alakzatból:** mindig **összetartozó csúcsokat** hasonlíts össze (például bal alsó sarkot a bal alsó sarokkal), ne a két alakzat közötti üres helyet mérd!`,
  `**Mi nem változik?** Az eltolt alakzat **alakja, mérete és állása** is pontosan ugyanaz marad — nem fordul el és nem tükröződik.`,
];

const SUMMARY_HATODIK = [
  `**Irány és nagyság:** az eltolást a négyzethálón a vízszintes és függőleges elmozdulás (pl. $4$ egység jobbra, $2$ egység fel), a síkon pedig egy **irányított szakasz** (eltolási nyíl) iránya és hossza határozza meg.`,
  `**Az eltolt alakzat tulajdonságai:** az eltolás **távolságtartó** és **szögtartó** — minden oldalhossz és minden szög ugyanakkora marad, a két alakzat egybevágó és azonos állású.`,
  `**Párhuzamos és egyenlő elmozdulások:** a megfelelő csúcsokat összekötő nyilak ($AA'$, $BB'$, $CC'$) mind **egyforma hosszúak és párhuzamosak**, és a megfelelő oldalak is párhuzamosak ($AB \\parallel A'B'$).`,
  `**Több lépésben és visszafelé:** két egymás utáni eltolás vízszintes és függőleges lépései **összeadódnak** (az ellentétes irányú lépések kivonódnak); a visszafelé tolás minden irányt az ellentettjére fordít.`,
];

const SUMMARY_NYOLCADIK = [
  `**Eltolás vektorral:** egy alakzat $\\vec{v}$ vektorral való eltolásakor minden $P$ pont képe az a $P'$ pont, amelyre $\\overrightarrow{PP'} = \\vec{v}$ (azonos állású, azonos irányú és egyenlő hosszúságú az eltolásvektorral).`,
  `**Az eltolás tulajdonságai:** **egybevágósági transzformáció** — megtartja a távolságot, a szöget és a **körüljárási irányt**; ha $\\vec{v} \\ne \\vec{0}$, **nincs fixpontja** (egyetlen pont sem marad helyben).`,
  `**Párhuzamos szakaszok és paralelogramma:** egy szakasz és képe egyenlő hosszúságú és párhuzamos ($AB = A'B'$ és $AB \\parallel A'B'$); ha $A, B, A'$ nem esnek egy egyenesre, akkor az $ABB'A'$ négyszög **paralelogramma**.`,
  `**Egymás utáni eltolások:** $\\vec{v}_1$ és $\\vec{v}_2$ egymás utáni eltolása helyettesíthető a $\\vec{v}_1 + \\vec{v}_2$ eredő vektorral való eltolással; a $\\vec{v}$ eltolás megfordítása a $-\\vec{v}$ ellentett vektorral történik.`,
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
    body: `A 6. osztályos felvételin az eltolást már nemcsak rácslépésekkel adjuk meg, hanem megvizsgáljuk az eltolás **irányát és nagyságát**, valamint az eltolt alakzat legfontosabb **tulajdonságait**: mi marad egyenlő, mely szakaszok lesznek párhuzamosak, és hogyan vonhatunk össze két egymás utáni eltolást.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az eltolást **vektorral ($\\vec{v}$)** írjuk le. Fontos, hogy biztosan tudd az eltolás összes geometriai tulajdonságát (távolság-, szög- és körüljárástartás, fixpontok hiánya), a párhuzamos szakaszokból kialakuló **paralelogramma-kapcsolatot**, valamint az **egymás utáni eltolások** összegzését és megfordítását.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 4. OSZTÁLY (NEGYEDIK)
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
  // 6. OSZTÁLY (HATODIK)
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
| **Alak és méret** | **nem** (egybevágó) | az eredeti és az eltolt alakzat egybevágó |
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
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri az eltolás távolságát a szomszédos oldalak távolságával',
    wrong: `„Ha a téglalap $3$ egység széles és $5$-öt toltam jobbra, akkor a két téglalap $5$ egységre van egymástól.”`,
    why: `A $5$ egység az egyes csúcsok elmozdulása ($AA' = 5$), amiből $3$ egységet maga a téglalap szélessége tesz ki!`,
    right: `Az eltolás nagysága mindig két **megfelelő pont** ($A$ és $A'$) távolsága. A két alakzat közötti rés ennél kisebb ($5 - 3 = 2$ egység), sőt akár át is fedhetik egymást!`,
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
- **Visszafelé eltolás:** ha egy alakzatot $4$-gyel jobbra és $2$-vel le toltunk el, akkor pontosan **$4$-gyel balra és $2$-vel fel** tolva jutunk vissza az eredeti helyre.`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Ellenőrzés egyenes mentén való eltoláskor',
    body: `Ha az eltolás egy szakasz irányával egyezik meg (például egy egyenes mentén toljuk el $3\\text{ cm}$-rel a $4\\text{ cm}$-es $AB$ szakaszt), akkor $A'$ és $B'$ ugyanazon az egyenesen marad, és az $AB$ illetve $A'B'$ szakasz egy része **átfedheti egymást**!`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 8. OSZTÁLY (NYOLCADIK)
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
    body: `A **vektor** ($\\vec{v}$) olyan **irányított szakasz**, amelynek van **nagysága** (hossza), **állása** (egyenesének iránya) és **iránya** (melyik vége felé mutat a nyíl).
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
    body: `1. **Egybevágósági transzformáció:** távolságtartó ($A'B' = AB$) és szögtartó ($\\angle A'B'C' = \\angle ABC$).
2. **Körüljárási irány:** az eltolás **megtartja a körüljárási irányt** (ha az $ABC$ sorrend az óramutató járásával ellentétes, akkor $A'B'C'$ is az!).
3. **Fixpontok:** ha $\\vec{v} \\ne \\vec{0}$ (nem nullvektor), akkor az eltolásnak **nincs fixpontja** (egyetlen pont sem marad helyben). Ha $\\vec{v} = \\vec{0}$, akkor a sík minden pontja fixpont.
4. **Egyenesek és szakaszok képe:** minden $e$ egyenes képe egy vele **párhuzamos** $e'$ egyenes ($e' \\parallel e$; ha $e$ iránya egybeesik $\\vec{v}$ állásával, akkor $e' = e$, vagyis az egyenes önmagába megy át, mint fixegyenes).
5. **Paralelogramma-kapcsolat:** ha egy $AB$ szakaszt nem az $AB$ egyenes irányával párhuzamos $\\vec{v}$ vektorral tolunk el, akkor az $A$, $B$, $B'$, $A'$ pontok egy **paralelogramma** csúcsai (mivel $AB \\parallel A'B'$ és $AB = A'B'$, továbbá $AA' \\parallel BB'$ és $AA' = BB'$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <VectorTranslationFigure
        mode="parallelogram"
        title="Szakasz eltolása és a keletkező paralelogramma"
        footer="Ha v nem párhuzamos AB-vel, az ABB'A' négyszög paralelogramma: szemközti oldalai párhuzamosak és egyenlők."
        maxWidth={450}
      />
    ),
    caption: "Az eltolt A'B' szakasz párhuzamos és egyenlő AB-vel; a két összekötő AA' és BB' vektor szintén párhuzamos és egyenlő.",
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
        title="Az eltolás megtartja a derékszöget és az oldalak hosszát"
        footer="AA' = BB' = CC' = v; a derékszög (negyedkörív + pont) eltolás után is derékszög marad."
        maxWidth={450}
      />
    ),
    caption: 'A derékszögű háromszög eltolása: a befogók hossza és a derékszög is változatlan marad.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Egymás utáni eltolások és az ellentett vektor',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Vektorösszeadás, ellentett vektor és párhuzamos tükrözések',
    body: `- **Egymás utáni eltolások:** ha egy alakzatot először a $\\vec{v}_1$ vektorral, majd a kapott képet a $\\vec{v}_2$ vektorral toljuk el, az eredmény egyetlen eltolással is elérhető, amelynek vektora a **$\\vec{v}_1 + \\vec{v}_2$** összegvektor (az első vektor végpontjából indítjuk a másodikat, és az első kezdőpontjából a második végpontjába húzzuk az eredőt).
- **Sorrend felcserélhetősége:** $\\vec{v}_1 + \\vec{v}_2 = \\vec{v}_2 + \\vec{v}_1$, tehát az eltolások sorrendje **felcserélhető**!
- **Ellentett vektor (visszafelé eltolás):** ha $\\vec{v}$ viszi $P$-t $P'$-be, akkor a **$-\\vec{v}$** ellentett vektor (ugyanakkora hosszúságú, párhuzamos, de ellentétes irányú) viszi $P'$-t vissza $P$-be.
- **Kapcsolat a tengelyes tükrözéssel:** két, egymástól $d$ távolságra lévő **párhuzamos tükörtengelyre** ($t_1 \\parallel t_2$) végzett egymás utáni tengelyes tükrözés egy olyan **eltolással** egyenértékű, amely merőleges a tengelyekre, az első tengelytől a második felé mutat, és nagysága **$2d$**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SuccessiveTranslationFigure mode="sum" v1Label="v1" v2Label="v2" sumLabel="v1 + v2" maxWidth={440} />,
    caption: "A v1, majd v2 vektorral történő eltolás egyetlen v1 + v2 eltolással helyettesíthető.",
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Az irányt is figyelmen kívül hagyja, csak a vektor hosszát nézi',
    wrong: `„Ha $\\vec{v}_1$ hossza $3\\text{ cm}$, $\\vec{v}_2$ hossza $4\\text{ cm}$, akkor az egymás utáni eltolás hossza biztosan $3 + 4 = 7\\text{ cm}$.”`,
    why: `A vektorok hossza csak akkor adódik össze egyszerűen, ha **pontosan azonos irányba** mutatnak! Ellentétes irány esetén kivonódnak ($1\\text{ cm}$), merőleges vagy ferde iránynál pedig háromszög keletkezik.`,
    right: `Mindig **ábrázold egymás után** (láncba fűzve) a két vektort, vagy bontsd őket merőleges (vízszintes és függőleges) komponensekre! Ha például $3$-mal jobbra és $4$-gyel fel tolsz, a két merőleges lépés eredője $5$ egység hosszú vektor.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors eltolás-ellenőrzés felvételi feladatban',
    body: `Ha azt kell eldöntened, hogy két sokszög egymás eltoltja-e:
1. Ellenőrizd, hogy **egybevágók-e** és **azonos-e a körüljárásuk**.
2. Kösd össze a megfelelő csúcsokat ($AA'$, $BB'$): az összekötő szakaszoknak **párhuzamosaknak, azonos irányúaknak és egyenlő hosszúaknak** kell lenniük!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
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
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott felvételi mintapéldákat!`,
  },
];
