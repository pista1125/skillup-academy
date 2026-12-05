import type { ExamType, LessonBlock } from '../../../types';
import { LineGraphFigure, MappingDiagramFigure, TableCardFigure } from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const ROSE = '#e11d48';

const SUMMARY_HATODIK = [
  `**Hozzárendelés és szabály:** minden bemeneti értékhez ($x$) a megadott műveletsor szerint egy pontos kimeneti érték ($y$) tartozik.`,
  `**Szabály felismerése táblázatból:** nézd meg, mennyivel változik $y$, ha $x$ pontosan $1$-gyel nő, majd ellenőrizd a szabályt **legalább két-három oszlopon**!`,
  `**Visszafelé számolás:** ha $y$-ból keressük $x$-et, a műveleteket fordított sorrendben, ellentétes művelettel végezzük el.`,
  `**Pont- és vonalgrafikon:** a vízszintes tengelyen olvassuk le az első mennyiséget (gyakran az időt), a függőlegesen a hozzá tartozó értéket.`,
  `**Változás iránya a grafikonon:** az emelkedő szakasz növekedést, a süllyedő csökkenést, a **vízszintes szakasz** pedig állandóságot (pl. megállást vagy változatlan vízszintet) jelent.`,
];

const SUMMARY_NYOLCADIK = [
  `**Függvényjelölés ($f(x)$):** az $f(a)$ az $x = a$ helyhez tartozó függvényérték (behelyettesítés); az $f(x) = b$ kérdés viszont egy **egyenlet** a keresett $x$ bemenetre.`,
  `**Pont illeszkedése:** a $P(x_0;\\ y_0)$ pont pontosan akkor van rajta a grafikonon, ha a szabályba $x_0$-t behelyettesítve valóban $y_0$-t kapunk.`,
  `**Idő–út grafikon szakaszai:** a távolság–idő grafikonon a **vízszintes szakasz** pihenést (megállást), a **lefelé tartó szakasz** visszafordulást (hazafelé haladást) jelent.`,
  `**Sebesség és átlagsebesség:** egy-egy szakaszon $v = \\frac{\\Delta s}{\\Delta t}$; a teljes túra átlagsebessége pedig $\\frac{\\text{összes megtett út}}{\\text{teljes idő (a pihenőkkel együtt)}}$.`,
  `**Találkozás és utolérés:** két utazó közös grafikonján a két görbe **metszéspontja** adja meg a találkozás pontos időpontját és helyét.`,
];

/**
 * 6.4 Hozzárendelések, táblázatok, grafikonok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik!
 */
export const grafikonokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A mindennapokban rengeteg olyan helyzettel találkozunk, amikor két mennyiség összetartozik: például egy nap folyamán az órákhoz hőmérséklet tartozik, egy megtett úthoz idő, vagy egy szabálygép minden bedobott számhoz új számot ad ki. Ebben a leckében megtanuljuk leolvasni és elkészíteni az **értéktáblázatokat** és a **grafikonokat**, valamint felismerni a mögöttük rejlő szabályt.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az **idő–út grafikonok** elemzése és a **hozzárendelési szabályok** kezelése (behelyettesítés, táblázatkitöltés, szöveges következtetés) szinte minden évben önálló **4–5 pontos feladatként** jelenik meg. Különösen fontos, hogy magabiztosan számolj szakaszonkénti sebességet, felismerd a megállásokat és a visszafordulást, és ne hagyd ki a pihenőidőt a teljes átlagsebességből.`,
  },

  // ── 1. Hozzárendelés és a szabálygép ───────────────────────
  { type: 'section', title: 'Hozzárendelés és a szabálygép' },
  {
    type: 'definition',
    term: 'Hozzárendelés (bemenet és kimenet)',
    body: `**Hozzárendelésről** beszélünk, ha két halmaz elemei között olyan kapcsolatot adunk meg, hogy minden bemeneti értékhez ($x$) **egyetlen** kimeneti érték ($y$) tartozik.

Képzelj el egy „szabálygépet”: balról bedobsz egy számot ($x$), a gép elvégzi rajta a megadott műveleteket (a **szabályt**), és jobboldalt kiadja az eredményt ($y$).`,
  },
  {
    type: 'figure',
    figure: (
      <MappingDiagramFigure
        title="Szabálygép: „Szorozd meg 2-vel, majd adj hozzá 1-et!”"
        ruleLabel={'2 · x + 1'}
        pairs={[
          { input: '1', output: '3' },
          { input: '3', output: '7' },
          { input: '5', output: '11' },
          { input: '10', output: '21' },
        ]}
        caption="Minden bemenethez (x) pontosan egy kimenet (y) tartozik a 2x + 1 szabály alapján."
      />
    ),
    caption: 'A hozzárendelést megadhatjuk szöveges szabállyal, képlettel ($y = 2x + 1$), táblázattal vagy nyíldiagrammal is.',
  },
  {
    type: 'rule',
    title: 'Szöveges szabályból képlet és visszafelé számolás',
    body: `A szabályt többféleképpen is felírhatjuk:
- **Szöveggel:** *„Gondolj egy számra, szorozd meg $3$-mal, majd vonj ki belőle $2$-t!”*
- **Képlettel:** $x \\mapsto 3x - 2$ (vagy röviden $y = 3x - 2$).

**Hogyan számolunk visszafelé (kimenetből bemenetre)?**
Ha az $y = 13$ kimenetet kapjuk, fordítsuk meg a műveletek sorrendjét és irányát:
1. Az utolsó lépés a „$-2$” volt $\\implies$ fordítottja: $+2$, tehát $13 + 2 = 15$.
2. Az első lépés a „$\\cdot 3$” volt $\\implies$ fordítottja: $: 3$, tehát $15 : 3 = \\mathbf{5}$.
*(Ellenőrzés előrefelé: $3 \\cdot 5 - 2 = 15 - 2 = 13$.)*`,
  },
  {
    type: 'tip',
    title: 'Mindig végezz próbabehelyettesítést visszaszámolás után!',
    body: `Amikor kiszámoltad a hiányzó bemenetet ($x$), dobd vissza fejben a „gépbe”! Ha ugyanazt a kimenetet ($y$) kapod vissza, mint amit a feladat adott, a válaszod biztosan jó.`,
  },

  // ── 2. Értéktáblázat kitöltése és a szabály felismerése ────
  { type: 'section', title: 'Értéktáblázat kitöltése és a szabály felismerése' },
  {
    type: 'text',
    body: `Az összetartozó értékpárokat leggyakrabban **értéktáblázatba** rendezzük. A felső sorban szerepel a bemenet ($x$), az alsó sorban a hozzá tartozó kimenet ($y$).

| Bemenet ($x$) | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| **Kimenet ($y$)** | $3$ | $5$ | $7$ | $9$ | $11$ | $13$ |

Figyeld meg a táblázatot: minden alkalommal, amikor $x$ pontosan **$1$-gyel nő**, $y$ értéke pontosan **$2$-vel nő**! A $0$-hoz pedig a $3$ tartozik. Így a szabály: **$y = 2x + 3$**.`,
  },
  {
    type: 'figure',
    figure: (
      <TableCardFigure
        title="Értéktáblázat: hogyan változik y, ha x eggyel nő?"
        topLabel="x"
        bottomLabel="y"
        columns={[
          { top: '0', bottom: '3' },
          { top: '1', bottom: '5' },
          { top: '2', bottom: '7' },
          { top: '3', bottom: '9' },
          { top: '4', bottom: '11' },
        ]}
        ruleHint="x minden +1 lépésére y +2-vel nő → y = 2 · x + 3"
      />
    ),
    caption: 'A szomszédos oszlopok közötti különbség azonnal elárulja a szorzót, az $x = 0$-hoz tartozó érték pedig az állandó tagot.',
  },
  {
    type: 'rule',
    title: 'Három lépés a szabály felismeréséhez táblázatból',
    body: `1. **Vizsgáld meg a növekményt:** ha $x$ $1$-gyel nő, mennyivel változik $y$? Ha mindig ugyanannyival (legyen ez $a$), akkor a szabályban szerepel az $a \\cdot x$ szorzat. *(Figyelem: ha $x$ nem egyesével lép a táblázatban, oszd el a különbséget az $x$-ek különbségével!)*
2. **Nézd meg az $x = 0$ helyet (vagy vonj ki):** ha már tudod a szorzót, nézd meg, mennyit kell még hozzáadni vagy kivonni, hogy kijöjjön az $y$ érték!
3. **Ellenőrizz minden oszlopot:** néha a szabály nem állandó növekedésű (például $x \\mapsto x^2$, azaz négyzetszámok: $1 \\to 1$, $2 \\to 4$, $3 \\to 9$, $4 \\to 16$). Ezért mindig legalább **három oszlopon** tesztelj!`,
  },
  {
    type: 'mistake',
    title: 'Csak az első értékpárból állapítja meg a szabályt',
    wrong: `„A táblázatban $x = 2$-höz $y = 6$ tartozik, tehát a szabály biztosan $y = 3x$.”`,
    why: `Egyetlen párhoz végtelen sok szabály illik! A $(2;\\ 6)$ párt ugyanúgy megadja a $3x$, az $x + 4$, a $2x + 2$, sőt az $x^2 + 2$ szabály is.`,
    right: `Mindig ellenőrizd a többi oszlopot is! Ha a következő oszlopban $x = 3$-hoz $y = 8$ tartozik, akkor nem $3x$ ($= 9$), hanem **$y = 2x + 2$** a szabály.`,
  },

  // ── 3. Pontgrafikon és vonalgrafikon olvasása (6. osztály) ─
  { type: 'section', title: 'Pontgrafikon és vonalgrafikon olvasása', levels: HATODIK },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Pontgrafikon és vonalgrafikon',
    body: `A két mennyiség kapcsolatát **grafikonon** is ábrázolhatjuk a koordináta-rendszerben: a vízszintes tengelyre kerül az első adat (például az idő vagy a darabszám), a függőlegesre a hozzá tartozó érték.
- **Pontgrafikon:** ha a köztes értékeknek nincs értelme (például egész darabszámú füzetek ára: $1;\\ 2;\\ 3$ darab), a pontokat **nem kötjük össze**.
- **Vonalgrafikon:** ha a mennyiség folyamatosan változik az időben (például hőmérséklet, víztartály szintje, megtett út), a pontokat egyenes szakaszokkal **összekötjük**, hogy a köztes időpontok is leolvashatók legyenek.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <LineGraphFigure
        title="Téli napi hőmérséklet alakulása"
        xMin={6}
        xMax={18}
        xStep={2}
        xGridStep={1}
        yMin={-4}
        yMax={6}
        yStep={2}
        yGridStep={1}
        xTickLabels={{ 6: '6:00', 8: '8:00', 10: '10:00', 12: '12:00', 14: '14:00', 16: '16:00', 18: '18:00' }}
        xLabel="Időpont"
        yLabel="Hőmérséklet (°C)"
        series={[
          {
            label: 'Hőmérséklet',
            color: PURPLE,
            points: [
              { x: 6, y: -3 },
              { x: 8, y: -2 },
              { x: 10, y: 1 },
              { x: 12, y: 4 },
              { x: 14, y: 5 },
              { x: 16, y: 5 },
              { x: 18, y: 1 },
            ],
          },
        ]}
        annotations={[
          { x: 15, y: 5, text: 'Állandó (5 °C)', dy: -10, color: EMERALD },
        ]}
      />
    ),
    caption: 'A grafikonról leolvasható, mikor volt fagy ($0\\,^\\circ\\text{C}$ alatt), mikor érte el a csúcsot, és mikor maradt változatlan a hőmérséklet.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Mit árul el a vonal iránya a grafikonon?',
    body: `Amikor egy folyamatot (hőmérsékletet, tartály töltését–ürülését vagy egyszerű utazást) olvasol le a grafikonról, három irányt érdemes megkülönböztetni:
- **Felfelé tartó szakasz:** a mennyiség **nő** (melegszik a levegő, telik a tartály, távolodunk az otthonunktól). Minél meredekebben emelkedik, annál **gyorsabban** nő.
- **Vízszintes szakasz:** a mennyiség **nem változik** (állandó a hőmérséklet, elzárták a csapot, az utazó **megállt pihenni**).
- **Lefelé tartó szakasz:** a mennyiség **csökken** (hűl a levegő, ürül a tartály, vagy az utazó közeledik hazafelé).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <LineGraphFigure
        title="Víztartály töltése és ürítése"
        xMin={0}
        xMax={6}
        xStep={1}
        yMin={0}
        yMax={60}
        yStep={10}
        xLabel="Idő (óra)"
        yLabel="Vízmennyiség (liter)"
        series={[
          {
            label: 'Tartály',
            color: INDIGO,
            points: [
              { x: 0, y: 10 },
              { x: 2, y: 50 },
              { x: 4, y: 50 },
              { x: 6, y: 20 },
            ],
          },
        ]}
        annotations={[
          { x: 1, y: 30, text: 'Töltés', dx: -26, dy: -8, color: INDIGO },
          { x: 3, y: 50, text: 'Csap elzárva', dy: -10, color: EMERALD },
          { x: 5, y: 35, text: 'Ürülés', dx: 26, dy: -8, color: ROSE },
        ]}
      />
    ),
    caption: 'A tartályban induláskor is volt $10\\text{ liter}$ víz; $2$ óra alatt $50\\text{ literre}$ nőtt, majd $2$ óráig változatlan maradt, végül $20\\text{ literre}$ csökkent.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Grafikon leolvasása két irányban (időből érték, értékből idő)',
    body: `1. **Ha az időpontot tudod** (pl. *„Mekkora volt a hőmérséklet $10:00$-kor?”*): keresd meg a $10:00$-t a vízszintes tengelyen, menj függőlegesen felfelé a vonalig, majd vízszintesen balra a függőleges tengelyre ($1\\,^\\circ\\text{C}$).
2. **Ha az értéket tudod** (pl. *„Mikor volt $0\\,^\\circ\\text{C}$ a hőmérséklet?”*): keresd meg a $0$-t a függőleges tengelyen, és haladj vízszintesen jobbra a görbe metszéspontjáig!`,
  },

  // ── 4. Függvényjelölés és helyettesítési érték (8. osztály) ─
  { type: 'section', title: 'Függvényjelölés és helyettesítési érték', levels: NYOLCADIK },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Az f(x) jelölés és a függvényérték',
    body: `Ha egy hozzárendelést egy $f$ betűvel jelölünk, akkor az $x$ bemenethez rendelt kimenetet **$f(x)$-szel** (ejtsd: *„ef iksz”*) jelöljük. Például az *„$x$-et szorozd meg $2$-vel, és adj hozzá $3$-at”* szabály írásmódja:

$$
f(x) = 2x + 3
$$

- **Függvényérték számítása:** mit ad a szabály az $x = 4$ helyen? Helyettesítsünk $4$-et az $x$ helyére:
  $$f(4) = 2 \\cdot 4 + 3 = 11$$
- **Bemenet keresése (egyenlettel):** melyik $x$-re lesz $f(x) = 15$? Írjuk fel az egyenletet:
  $$2x + 3 = 15 \\implies 2x = 12 \\implies x = 6$$
- **Pont illeszkedése:** a $P(x_0;\\ y_0)$ pont akkor van rajta a grafikonon, ha $f(x_0) = y_0$. Például $P(-2;\\ -1)$ rajta van, mert $f(-2) = 2 \\cdot (-2) + 3 = -1$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MappingDiagramFigure
        title="Függvényértékek: f(x) = 2x + 3"
        inputHeader="x"
        outputHeader="f(x)"
        ruleLabel={'f(x) = 2x + 3'}
        pairs={[
          { input: '−3', output: '−3' },
          { input: '0', output: '3' },
          { input: '4', output: '11' },
          { input: '6', output: '15' },
        ]}
        caption="Negatív bemenetnél figyelj az előjelekre: f(-3) = 2 · (-3) + 3 = -6 + 3 = -3."
      />
    ),
    caption: 'Az $f(x)$ írásmód tömören kifejezi, hogy a kimenet az $x$ értékétől függ.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri az f(5) kérdést az f(x) = 5 egyenlettel',
    wrong: `„Legyen $f(x) = 3x - 1$. Melyik $x$-re teljesül, hogy $f(x) = 5$?” — Diák megoldása: $3 \\cdot 5 - 1 = 14$.`,
    why: `A diák az $f(5)$-öt számolta ki ($x = 5$-öt helyettesített be), holott a feladat az **eredményről** árulta el, hogy $5$, és a bemenetet ($x$-et) kérdezte!`,
    right: `Ha $f(x) = 5$, akkor a szabály egyenlő $5$-tel: $3x - 1 = 5 \\implies 3x = 6 \\implies x = 2$. *(Ellenőrzés: $f(2) = 3 \\cdot 2 - 1 = 5$.)*`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Zárójel negatív szám behelyettesítésénél!',
    body: `Ha a szabályban hatvány vagy kivonás szerepel (például $f(x) = x^2 - 4$), negatív szám behelyettesítésekor **mindig tegyél zárójelet**:
- $f(-3) = (-3)^2 - 4 = 9 - 4 = 5$ (**helyes**, mert a $-3$-at emeljük négyzetre!)
- $-3^2 - 4 = -9 - 4 = -13$ (**hibás**, ha lemarad a zárójel!).`,
  },

  // ── 5. Szakaszos idő–út grafikon, sebesség és találkozás (8. osztály) ─
  { type: 'section', title: 'Szakaszos idő–út grafikon, sebesség és találkozás', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Szakaszos idő–út grafikon olvasása és átlagsebesség',
    body: `A 8. osztályos felvételin az idő–út grafikon általában az **otthontól (vagy indulóponttól) mért távolságot** mutatja az idő függvényében:
1. **Távolodás (emelkedő szakasz):** a szakaszon megtett út $\\Delta s = s_{\\text{vég}} - s_{\\text{kezdet}}$, a sebesség:
   $$v = \\frac{\\Delta s}{\\Delta t}$$
2. **Megállás / pihenés (vízszintes szakasz):** az idő múlik, de a távolság nem változik ($\\Delta s = 0$, vagyis $v = 0$).
3. **Visszafordulás / hazaút (lefelé tartó szakasz):** a távolság csökken, az utazó közeledik a kiindulási ponthoz! **Vigyázat:** a **teljes megtett út** ilyenkor összeadódik (odaút $+$ visszaút), nem nullázódik ki!
4. **Teljes átlagsebesség:** ha a feladat a *„teljes túrára, a pihenőket is beleszámítva”* kérdez rá:
   $$v_{\\text{átlag}} = \\frac{\\text{összes megtett út}}{\\text{teljes eltelt idő (pihenőkkel együtt)}}$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <LineGraphFigure
        title="Kerékpártúra idő–út grafikonja (oda- és visszaút)"
        xMin={8}
        xMax={14}
        xStep={1}
        xGridStep={0.5}
        yMin={0}
        yMax={48}
        yStep={6}
        xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00' }}
        xLabel="Idő (óra)"
        yLabel="Távolság otthontól (km)"
        series={[
          {
            label: 'Kerékpáros',
            color: PURPLE,
            points: [
              { x: 8, y: 0 },
              { x: 9, y: 18 },
              { x: 9.5, y: 18 },
              { x: 11.5, y: 42 },
              { x: 12, y: 42 },
              { x: 14, y: 0 },
            ],
          },
        ]}
        annotations={[
          { x: 9.25, y: 18, text: '30 perc pihenő', dy: -12, color: EMERALD },
          { x: 11.75, y: 42, text: '42 km (fordulópont)', dy: -10, color: ROSE },
        ]}
      />
    ),
    caption: 'A grafikonon $9:00$–$9:30$ és $11:30$–$12:00$ között pihenő van (összesen $60\\text{ perc}$). A teljes megtett út $42 + 42 = 84\\text{ km}$, a teljes idő $6\\text{ óra}$, így a teljes átlagsebesség $84 : 6 = 14\\text{ km/h}$.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két utazó találkozása és utolérése grafikonon',
    body: `Ha ugyanazon a koordináta-rendszeren **két különböző mozgó test** (például egy kerékpáros és egy gyalogos, vagy két autó) grafikonja szerepel (lásd a **4.8** mozgásos leckét is):
- A két görbe **metszéspontjában** ugyanabban az időpontban ugyanannyi a távolságuk az origótól — tehát itt **találkoznak** (ha szembe jönnek) vagy itt **éri utol** a gyorsabb a lassabbat (ha azonos irányba mennek)!
- A két vonal közötti **függőleges távolság** egy adott időpontban pontosan megmutatja, hány kilométerre vannak egymástól abban a pillanatban.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <LineGraphFigure
        title="Utolérés a grafikonon: gyalogos és kerékpáros"
        xMin={0}
        xMax={4}
        xStep={1}
        xGridStep={0.5}
        yMin={0}
        yMax={30}
        yStep={5}
        xLabel="Eltelt idő (óra)"
        yLabel="Távolság az A várostól (km)"
        series={[
          {
            label: 'Gyalogos (5 km/h)',
            color: EMERALD,
            points: [
              { x: 0, y: 0 },
              { x: 4, y: 20 },
            ],
          },
          {
            label: 'Kerékpáros (15 km/h)',
            color: PURPLE,
            points: [
              { x: 2, y: 0 },
              { x: 3, y: 15 },
              { x: 4, y: 30 },
            ],
          },
        ]}
        annotations={[
          { x: 3, y: 15, text: 'Utolérés (3 óra; 15 km)', dx: -44, dy: -12, color: ROSE },
        ]}
      />
    ),
    caption: 'A gyalogos $0$-kor indul $5\\text{ km/h}$-val, a kerékpáros $2$ órával később $15\\text{ km/h}$-val. A két egyenes $(3;\\ 15)$-ben metszi egymást: $3$ óra múlva, $15\\text{ km}$-re éri utol.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Kihagyja a pihenőidőt vagy a visszaút hosszát az átlagsebességből',
    wrong: `„A túrázó $42\\text{ km}$-re ment, $1$ órát pihent, majd hazaért. A menetidő $5\\text{ óra}$, így a teljes átlagsebessége $42 : 5 = 8{,}4\\text{ km/h}$.”`,
    why: `Két hiba is van egyszerre! Egyrészt a hazaút is $42\\text{ km}$, tehát a **teljes megtett út** $42 + 42 = 84\\text{ km}$. Másrészt a teljes túra idejébe a **pihenőidőt is bele kell számítani** ($6\\text{ óra}$).`,
    right: `$v_{\\text{átlag}} = \\frac{84\\text{ km}}{6\\text{ óra}} = 14\\text{ km/h}$.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy szabálygép a bemenő számot megszorozza $3$-mal, majd kivon belőle $4$-et ($y = 3x - 4$). Mennyi a kimenet, ha a bemenet $x = 5$?`,
        options: ['$11$', '$15$', '$19$'],
        correct: 0,
        feedback: `Behelyettesítve: $y = 3 \\cdot 5 - 4 = 15 - 4 = 11$.`,
      },
      {
        question: `Ugyanez a gép ($y = 3x - 4$) a $17$-es kimenetet adta ki. Melyik számot dobtuk be ($x$)?`,
        options: ['$5$', '$7$', '$47$'],
        correct: 1,
        feedback: `Visszafelé számolva: $17 + 4 = 21$, majd $21 : 3 = 7$. (Ellenőrzés: $3 \\cdot 7 - 4 = 17$.)`,
      },
      {
        question: `Mit jelent egy idő–távolság grafikonon a teljesen **vízszintes** szakasz?`,
        levels: HATODIK,
        options: [
          'Az utazó állandó sebességgel távolodik',
          'Az utazó megállt pihenni (nem változik a távolsága)',
          'Az utazó elindult visszafelé',
        ],
        correct: 1,
        feedback: `Mivel a vízszintes szakaszon az idő telik, de a távolság ugyanannyi marad, az utazó áll (pihen).`,
      },
      {
        question: `Az $f(x) = x^2 - 5$ szabály esetén mennyi $f(-3)$ értéke?`,
        levels: NYOLCADIK,
        options: ['$-14$', '$4$', '$1$'],
        correct: 1,
        feedback: `$f(-3) = (-3)^2 - 5 = 9 - 5 = 4$. (A negatív számot zárójelbe téve négyzetre emeljük!)`,
      },
      {
        question: `Egy kerékpáros $2$ óra alatt $24\\text{ km}$-t tesz meg, $1$ órát pihen, majd $2$ óra alatt visszaér a kiindulópontra. Mennyi a teljes túrára számított átlagsebessége?`,
        levels: NYOLCADIK,
        options: ['$9{,}6\\text{ km/h}$', '$12\\text{ km/h}$', '$4{,}8\\text{ km/h}$'],
        correct: 0,
        feedback: `Összes út: $24 + 24 = 48\\text{ km}$. Összes idő (pihenővel): $2 + 1 + 2 = 5\\text{ óra}$. Átlagsebesség: $48 : 5 = 9{,}6\\text{ km/h}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a táblázatos szabálykeresést, a hőmérsékleti grafikont és a 6. osztályos mintafeladatot!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a függvényérték-számításokat, a találkozási grafikont és az OH-szintű idő–út felvételi mintafeladatot!`,
  },
];
