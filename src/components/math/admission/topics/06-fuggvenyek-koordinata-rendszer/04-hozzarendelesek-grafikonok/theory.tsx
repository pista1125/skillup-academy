import type { ExamType, LessonBlock } from '../../../types';
import {
  LineGraphFigure,
  MappingDiagramFigure,
  StoryMatchGraphsFigure,
  TableCardFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const ROSE = '#e11d48';

const SUMMARY_HATODIK = [
  `**Hozzárendelés és szabály:** minden bemeneti értékhez ($x$) a megadott műveletsor szerint egy pontos kimeneti érték ($y$) tartozik.`,
  `**Szabály felismerése táblázatból:** nézd meg, mennyivel változik $y$, ha $x$ pontosan $1$-gyel nő, majd ellenőrizd a szabályt **legalább két-három oszlopon**!`,
  `**Visszafelé számolás és visszakeresés:** ha $y$-ból keressük $x$-et, a műveleteket fordított sorrendben, ellentétes művelettel végezzük el; grafikonon az adott $y$-tól vízszintesen haladunk a görbéig.`,
  `**Pont- és vonalgrafikon:** a vízszintes tengelyen olvassuk le az első mennyiséget (gyakran az időt vagy darabszámot), a függőlegesen a hozzá tartozó értéket. Darabszámnál pontgrafikont, folyamatos változásnál vonalgrafikont használunk.`,
  `**Változás iránya a grafikonon:** az emelkedő szakasz növekedést, a süllyedő csökkenést, a **vízszintes szakasz** pedig állandóságot (pl. megállást vagy változatlan vízszintet) jelent.`,
];

const SUMMARY_NYOLCADIK = [
  `**Függvényjelölés ($f(x)$) és értelmezési tartomány:** az értelmezési tartomány a megengedett $x$ bemenetek halmaza (pl. nem oszthatunk $0$-val). Az $f(a)$ behelyettesítés; az $f(x) = b$ visszakeresés (egyenlet).`,
  `**Pont illeszkedése:** a $P(x_0;\\ y_0)$ pont pontosan akkor van rajta a grafikonon, ha a szabályba $x_0$-t behelyettesítve valóban $y_0$-t kapunk.`,
  `**Idő–út grafikon szakaszai:** a távolság–idő grafikonon a **vízszintes szakasz** pihenést (megállást), a **lefelé tartó szakasz** visszafordulást (hazafelé haladást), a **meredekség** pedig a sebességet jelenti.`,
  `**Sebesség és átlagsebesség:** egy-egy szakaszon $v = \\frac{\\Delta s}{\\Delta t}$; a teljes túra átlagsebessége pedig $\\frac{\\text{összes megtett út}}{\\text{teljes idő (a pihenőkkel együtt)}}$.`,
  `**Találkozás és előzés:** két utazó közös grafikonján a két görbe **metszéspontja** adja meg a találkozás vagy előzés pontos időpontját és helyét.`,
];

/**
 * 6.4 Hozzárendelések, táblázatok, grafikonok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik!
 */
export const grafikonokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A mindennapokban rengeteg olyan helyzettel találkozunk, amikor két mennyiség összetartozik: például egy nap folyamán az órákhoz hőmérséklet tartozik, a megvett füzetek darabszámához fizetendő ár, vagy egy szabálygép minden bedobott számhoz új számot ad ki. Ebben a leckében megtanuljuk leolvasni és elkészíteni az **értéktáblázatokat**, a **pont- és vonalgrafikonokat**, valamint felismerni a mögöttük rejlő szabályt és történetet.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az **idő–út grafikonok** elemzése és a **hozzárendelési szabályok** kezelése (értelmezési tartomány, behelyettesítés, visszakeresés, két utazó találkozása és előzése) szinte minden évben önálló **4–5 pontos feladatként** jelenik meg. Különösen fontos, hogy magabiztosan számolj szakaszonkénti sebességet, felismerd a megállásokat és a visszafordulást, és ne hagyd ki a pihenőidőt a teljes átlagsebességből.`,
  },

  // ── 1. Hozzárendelés, nyíldiagram és a szabálygép ──────────
  { type: 'section', title: 'Hozzárendelés, nyíldiagram és a szabálygép' },
  {
    type: 'definition',
    term: 'Hozzárendelés (bemenet és kimenet)',
    body: `**Hozzárendelésről** (függvényről) beszélünk, ha két halmaz elemei között olyan kapcsolatot adunk meg, hogy minden bemeneti értékhez ($x$) **egyetlen** kimeneti érték ($y$) tartozik.

Képzelj el egy „szabálygépet”: balról bedobsz egy számot ($x$), a gép elvégzi rajta a megadott műveleteket (a **szabályt**), és jobboldalt kiadja az eredményt ($y$). Ezt **nyíldiagrammal** is szemléltethetjük: minden bemenetből pontosan egy nyíl indul ki.`,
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
    title: 'Szöveges szabályból képlet',
    body: `Ugyanazt a szabályt többféleképpen is leírhatjuk:
- **Egylépéses szabály:** *„Adj hozzá $5$-öt!”* $\\implies y = x + 5$, vagy *„Szorozd meg $4$-gyel!”* $\\implies y = 4x$.
- **Kétlépéses szabály:** *„Gondolj egy számra, szorozd meg $3$-mal, majd vonj ki belőle $2$-t!”* $\\implies x \\mapsto 3x - 2$ (röviden $y = 3x - 2$).
- **Műveleti sorrend:** nem mindegy, hogy előbb szorzol és utána adsz hozzá ($3x + 2$), vagy előbb adsz hozzá és az összeget szorzod ($3(x + 2)$)!`,
  },

  // ── 2. Értéktáblázat kitöltése és a szabály felismerése (egylépéses és kétlépéses) ──
  { type: 'section', title: 'Értéktáblázat kitöltése és a szabály felismerése (egylépéses és kétlépéses)' },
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
    body: `1. **Vizsgáld meg a növekményt:** ha $x$ $1$-gyel nő, mennyivel változik $y$? Ha mindig ugyanannyival (legyen ez $a$), akkor a szabályban szerepel az $a \\cdot x$ szorzat. *(Ha $x$ nem egyesével lép, hanem pl. kettesével, oszd el az $y$-különbséget az $x$-különbséggel!)*
2. **Keresd meg az eltolást (állandó tagot):** ha már tudod a szorzót ($a$), nézd meg $x = 0$-nál (vagy bármelyik oszlopban), mennyit kell még hozzáadni vagy kivonni, hogy kijöjjön az $y$ érték! Ha ez $0$, akkor egylépéses ($y = ax$), különben kétlépéses ($y = ax + b$).
3. **Ellenőrizz legalább három oszlopot:** néha a szabály nem állandó növekedésű (például négyzetszámok: $y = x^2$, ahol $1 \\to 1$, $2 \\to 4$, $3 \\to 9$, $4 \\to 16$).`,
  },
  {
    type: 'mistake',
    title: 'Csak az első értékpárból állapítja meg a szabályt',
    wrong: `„A táblázatban $x = 2$-höz $y = 6$ tartozik, tehát a szabály biztosan $y = 3x$.”`,
    why: `Egyetlen párhoz végtelen sok szabály illik! A $(2;\\ 6)$ párt ugyanúgy megadja a $3x$, az $x + 4$, a $2x + 2$, sőt az $x^2 + 2$ szabály is.`,
    right: `Mindig ellenőrizd a többi oszlopot is! Ha a következő oszlopban $x = 3$-hoz $y = 8$ tartozik, akkor nem $3x$ ($= 9$), hanem **$y = 2x + 2$** a szabály.`,
  },

  // ── 3. Pontgrafikon és vonalgrafikon olvasása (melyik tengelyen mi van?) ──
  { type: 'section', title: 'Pontgrafikon és vonalgrafikon olvasása (melyik tengelyen mi van?)' },
  {
    type: 'definition',
    term: 'Pontgrafikon és vonalgrafikon',
    body: `A két mennyiség kapcsolatát **grafikonon** is ábrázolhatjuk a koordináta-rendszerben: a **vízszintes tengelyre** kerül az első, független adat (például az idő vagy a darabszám), a **függőleges tengelyre** a hozzá tartozó érték (hőmérséklet, ár, távolság).
- **Pontgrafikon:** ha a köztes értékeknek nincs értelme (például egész darabszámú füzetek ára: $1;\\ 2;\\ 3$ darab — hiszen $2{,}5$ füzetet nem vehetsz!), a pontokat **nem kötjük össze**.
- **Vonalgrafikon:** ha a mennyiség folyamatosan változik az időben (például hőmérséklet, víztartály szintje, megtett út), a pontokat egyenes szakaszokkal **összekötjük**, hogy a köztes időpontok is leolvashatók legyenek.`,
  },
  {
    type: 'figure',
    figure: (
      <LineGraphFigure
        title="Pontgrafikon: füzetek darabszáma és ára"
        xMin={0}
        xMax={6}
        xStep={1}
        yMin={0}
        yMax={2100}
        yStep={350}
        xLabel="Darabszám (db)"
        yLabel="Fizetendő ár (Ft)"
        connectPoints={false}
        series={[
          {
            label: 'Füzetek ára',
            color: EMERALD,
            points: [
              { x: 1, y: 350 },
              { x: 2, y: 700 },
              { x: 3, y: 1050 },
              { x: 4, y: 1400 },
              { x: 5, y: 1750 },
            ],
          },
        ]}
        annotations={[
          { x: 3, y: 1050, text: '3 db → 1050 Ft', dx: 48, dy: 4, color: INDIGO },
        ]}
      />
    ),
    caption: 'Diszkrét pontgrafikon: csak egész darabszámokhoz (1, 2, 3, 4, 5) tartozik pont, a pontokat nem szabad összekötni!',
  },
  {
    type: 'figure',
    figure: (
      <LineGraphFigure
        title="Vonalgrafikon: téli napi hőmérséklet alakulása"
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
    caption: 'Folyamatos vonalgrafikon: az időpontok között is van hőmérséklet, ezért a pontokat összekötjük. Mindig előbb a tengelyek nevét és beosztását olvasd el!',
  },

  // ── 4. Növekvő, csökkenő és állandó szakaszok értelmezése (hőmérséklet, víztartály) ──
  { type: 'section', title: 'Növekvő, csökkenő és állandó szakaszok értelmezése (hőmérséklet, víztartály)' },
  {
    type: 'rule',
    title: 'Mit árul el a vonal iránya és emelkedése a grafikonon?',
    body: `Amikor egy folyamatot (hőmérsékletet, tartály töltését–ürülését vagy egyszerű utazást) olvasol le a grafikonról, három irányt érdemes megkülönböztetni:
- **Felfelé tartó (növekvő) szakasz:** a mennyiség **nő** (melegszik a levegő, telik a tartály, távolodunk az otthonunktól). Minél **meredekebben** emelkedik, annál **gyorsabban** nő!
- **Vízszintes (állandó) szakasz:** a mennyiség **nem változik** (állandó a hőmérséklet, elzárták a csapot, az utazó **megállt pihenni**).
- **Lefelé tartó (csökkenő) szakasz:** a mennyiség **csökken** (hűl a levegő, ürül a tartály, vagy az utazó közeledik hazafelé).`,
  },
  {
    type: 'figure',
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
          { x: 1, y: 30, text: 'Töltés (+20 l/óra)', dx: -36, dy: -10, color: INDIGO },
          { x: 3, y: 50, text: 'Csap elzárva (0 l/óra)', dy: -10, color: EMERALD },
          { x: 5, y: 35, text: 'Ürülés (−15 l/óra)', dx: 34, dy: -10, color: ROSE },
        ]}
      />
    ),
    caption: 'A tartályban induláskor is volt $10\\text{ liter}$ víz; $2$ óra alatt $50\\text{ literre}$ nőtt ($20\\text{ l/óra}$), majd $2$ óráig változatlan maradt, végül $20\\text{ literre}$ csökkent ($15\\text{ l/óra}$).',
  },

  // ── 5. Függvényjelölés ($f(x)$), értelmezési tartomány és helyettesítési érték ──
  {
    type: 'section',
    title: 'Függvényjelölés (f(x)), értelmezési tartomány és helyettesítési érték',
    levels: NYOLCADIK,
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Az f(x) jelölés, értelmezési tartomány és értékkészlet',
    body: `Ha egy hozzárendelést egy $f$ betűvel jelölünk, akkor az $x$ bemenethez rendelt kimenetet **$f(x)$-szel** (ejtsd: *„ef iksz”*) jelöljük. Például:
$$
f(x) = 2x + 3
$$
- **Értelmezési tartomány ($D_f$):** azon $x$ bemeneti számok halmaza, amelyekre a szabály értelmezhető (vagy amelyeket a feladat megenged, pl. egész számok, vagy $x \\neq 0$ tört nevezőjében).
- **Helyettesítési érték (függvényérték):** mit ad a szabály az $x = 4$ helyen? Helyettesítsünk $4$-et az $x$ helyére: $f(4) = 2 \\cdot 4 + 3 = 11$.
- **Pont illeszkedése:** a $P(x_0;\\ y_0)$ pont pontosan akkor van rajta a grafikonon, ha $f(x_0) = y_0$. Például $P(-2;\\ -1)$ rajta van, mert $f(-2) = 2 \\cdot (-2) + 3 = -1$.`,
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TableCardFigure
        title="Nemlineáris példa: g(x) = x² − 4 (zárójelezd a negatív számot!)"
        topLabel="x"
        bottomLabel="g(x)"
        columns={[
          { top: '−3', bottom: '5' },
          { top: '−2', bottom: '0' },
          { top: '0', bottom: '−4' },
          { top: '2', bottom: '0' },
          { top: '3', bottom: '5' },
        ]}
        ruleHint="g(−3) = (−3)² − 4 = 9 − 4 = 5 (és g(3) is 5!)"
      />
    ),
    caption: 'Különböző bemenetekhez tartozhat ugyanaz a kimenet (pl. g(-3) = g(3) = 5), ez továbbra is szabályos függvény!',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Zárójel negatív szám behelyettesítésénél!',
    body: `Ha a szabályban hatvány vagy kivonás szerepel (például $g(x) = x^2 - 4$), negatív szám behelyettesítésekor **mindig tegyél zárójelet**:
- $g(-3) = (-3)^2 - 4 = 9 - 4 = 5$ (**helyes**, mert a $-3$-at emeljük négyzetre!)
- $-3^2 - 4 = -9 - 4 = -13$ (**hibás**, ha lemarad a zárójel!).`,
  },

  // ── 6. Visszakeresés: melyik $x$-hez tartozik adott $y$? ────
  { type: 'section', title: 'Visszakeresés: melyik x-hez tartozik adott y?' },
  {
    type: 'rule',
    title: 'Kimenetből bemenetre: visszaszámolás, egyenlet és vízszintes segédvonal',
    body: `Gyakran fordított kérdést kapsz: nem az $x$-et adják meg, hanem az **$y$ eredményt**, és meg kell keresned, **melyik $x$-hez** tartozik!
1. **Szabálygépnél visszafelé számolás (6. o.):** fordítsd meg a műveletek sorrendjét és irányát! Ha $y = 3x - 2$ és $y = 13$, akkor előbb $+2$ ($13 + 2 = 15$), majd $: 3$ ($15 : 3 = 5$).
2. **Egyenlettel (8. o.):** ha $f(x) = 3x - 2$, és $f(x) = 13$, írd fel és oldd meg a $3x - 2 = 13 \\implies 3x = 15 \\implies x = 5$ egyenletet!
3. **Grafikonról visszakeresés:** keresd meg a megadott $y$-értéket a **függőleges tengelyen**, húzz onnan egy **vízszintes segédvonalat**, és nézd meg, hol metszi a grafikont! **Figyelem:** egy vízszintes vonal **többször is** metszheti a grafikont (több jó $x$-érték is lehet!).`,
  },
  {
    type: 'figure',
    figure: (
      <LineGraphFigure
        title="Visszakeresés grafikonról: mikor volt pontosan 4 °C?"
        xMin={6}
        xMax={18}
        xStep={2}
        xGridStep={1}
        yMin={0}
        yMax={8}
        yStep={2}
        xTickLabels={{ 6: '6:00', 8: '8:00', 10: '10:00', 12: '12:00', 14: '14:00', 16: '16:00', 18: '18:00' }}
        xLabel="Időpont"
        yLabel="Hőmérséklet (°C)"
        guideLines={[
          { x1: 6, y1: 4, x2: 16, y2: 4, color: ROSE },
          { x1: 10, y1: 0, x2: 10, y2: 4, color: ROSE },
          { x1: 16, y1: 0, x2: 16, y2: 4, color: ROSE },
        ]}
        series={[
          {
            label: 'Hőmérséklet',
            color: PURPLE,
            points: [
              { x: 6, y: 1 },
              { x: 8, y: 2 },
              { x: 10, y: 4 },
              { x: 12, y: 7 },
              { x: 14, y: 6 },
              { x: 16, y: 4 },
              { x: 18, y: 2 },
            ],
          },
        ]}
        annotations={[
          { x: 10, y: 4, text: '10:00', dx: -16, dy: -10, color: ROSE },
          { x: 16, y: 4, text: '16:00', dx: 18, dy: -10, color: ROSE },
        ]}
      />
    ),
    caption: 'A függőleges tengelyen a 4 °C-tól húzott vízszintes segédvonal kétszer metszi a görbét: délelőtt 10:00-kor és délután 16:00-kor is 4 °C volt!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri az f(5) kérdést az f(x) = 5 egyenlettel',
    wrong: `„Legyen $f(x) = 3x - 1$. Melyik $x$-re teljesül, hogy $f(x) = 5$?” — Diák megoldása: $3 \\cdot 5 - 1 = 14$.`,
    why: `A diák az $f(5)$-öt számolta ki ($x = 5$-öt helyettesített be), holott a feladat az **eredményről** árulta el, hogy $5$, és a bemenetet ($x$-et) kérdezte!`,
    right: `Ha $f(x) = 5$, akkor a szabály egyenlő $5$-tel: $3x - 1 = 5 \\implies 3x = 6 \\implies x = 2$. *(Ellenőrzés: $f(2) = 3 \\cdot 2 - 1 = 5$.)*`,
  },

  // ── 7. Szakaszos idő–út grafikon: sebesség, megállás, visszafordulás ──
  {
    type: 'section',
    title: 'Szakaszos idő–út grafikon: sebesség, megállás, visszafordulás',
    levels: NYOLCADIK,
  },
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
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Kihagyja a pihenőidőt vagy a visszaút hosszát az átlagsebességből',
    wrong: `„A túrázó $42\\text{ km}$-re ment, $1$ órát pihent, majd hazaért. A menetidő $5\\text{ óra}$, így a teljes átlagsebessége $42 : 5 = 8{,}4\\text{ km/h}$.”`,
    why: `Két hiba is van egyszerre! Egyrészt a hazaút is $42\\text{ km}$, tehát a **teljes megtett út** $42 + 42 = 84\\text{ km}$. Másrészt a teljes túra idejébe a **pihenőidőt is bele kell számítani** ($6\\text{ óra}$).`,
    right: `$v_{\\text{átlag}} = \\frac{84\\text{ km}}{6\\text{ óra}} = 14\\text{ km/h}$.`,
  },

  // ── 8. Két grafikon egy rendszerben: találkozás és előzés ──
  {
    type: 'section',
    title: 'Két grafikon egy rendszerben: találkozás és előzés',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Metszéspont = találkozás vagy előzés; függőleges rés = köztük lévő távolság',
    body: `Ha ugyanazon a koordináta-rendszeren **két különböző mozgó test** (például egy gyalogos és egy kerékpáros, vagy két autó) grafikonja szerepel (lásd a **4.8** mozgásos leckét is):
- **Metszéspont:** ugyanabban az időpontban ugyanannyi a távolságuk az indulóponttól — tehát itt **találkoznak** (ha egymással szemben haladnak: az egyik emelkedik, a másik süllyed), vagy itt **előzi meg / éri utol** a gyorsabb a lassabbat (ha mindkettő emelkedik)!
- **Függőleges távolság két vonal között:** egy adott időpontban pontosan megmutatja, hány kilométerre vannak egymástól abban a pillanatban.
- **Melyik a gyorsabb?** Amelyik vonal **meredekebb** ugyanabban a tengelyrendszerben!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <LineGraphFigure
        title="Utolérés és előzés: gyalogos és kerékpáros"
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
          { x: 3, y: 15, text: 'Utolérés (3 óra; 15 km)', dx: -46, dy: -12, color: ROSE },
        ]}
      />
    ),
    caption: 'A gyalogos $0$-kor indul $5\\text{ km/h}$-val, a kerékpáros $2$ órával később $15\\text{ km/h}$-val. A két egyenes $(3;\\ 15)$-ben metszi egymást: $3$ óra múlva, $15\\text{ km}$-re éri utol és előzi meg.',
  },

  // ── 9. Grafikon-történet összepárosítás és tipikus olvasási csapdák ──
  { type: 'section', title: 'Grafikon-történet összepárosítás és tipikus olvasási csapdák' },
  {
    type: 'rule',
    title: 'Hogyan párosíts össze egy történetet a hozzá tartozó grafikonnal?',
    body: `Gyakori felvételi feladat, hogy egy rövid történethez 3–4 grafikon közül kell kiválasztani az igazit (számok nélkül, pusztán a **forma** alapján). Négy dolgot ellenőrizz sorban:
1. **Honnan indul?** $0$-ból indul-e (pl. üres tartály, otthonról indulás), vagy pozitív értékről (pl. már félig teli tartály)?
2. **Vannak-e megállások?** Minden pihenő / elzárt csap egy **vízszintes szakasz**.
3. **Változik-e a sebesség (a vonal dőlése)?** Gyorsabb haladás = **meredekebb** egyenes; lassabb haladás = **laposabb** egyenes.
4. **Hová érkezik a végén?** Ha visszatér a kiindulópontra, a grafikon visszajön $0$-ra!`,
  },
  {
    type: 'figure',
    figure: (
      <StoryMatchGraphsFigure
        title="Három különböző mozgás története"
        xLabel="Idő"
        yLabel="Távolság"
        panels={[
          {
            label: 'A) Gyors, majd pihen',
            subtitle: 'meredek → vízszintes',
            color: PURPLE,
            points: [
              [0, 0],
              [4, 8],
              [10, 8],
            ],
          },
          {
            label: 'B) Egyenletes',
            subtitle: 'állandó sebesség',
            color: EMERALD,
            points: [
              [0, 0],
              [10, 8],
            ],
          },
          {
            label: 'C) Lassú, majd gyorsít',
            subtitle: 'lapos → meredek',
            color: INDIGO,
            points: [
              [0, 0],
              [6, 3],
              [10, 9],
            ],
          },
        ]}
        caption="Ugyanakkora idő alatt a grafikon alakja azonnal elárulja a mozgás ritmusát."
      />
    ),
    caption: 'A történet-grafikon feladatoknál előbb a kiindulópontot, majd a vízszintes szakaszokat és a vonal emelkedésének változását vizsgáld!',
  },
  {
    type: 'tip',
    title: 'A 3 leggyakoribb grafikonolvasási csapda',
    body: `- **Tengelyek felcserélése:** mindig olvasd el a tengelyek nevét és mértékegységét (pl. *óra* vs. *perc*, *km* vs. *m*).
- **Nem egyesével növekvő beosztás:** ha a tengelyen $0, 20, 40$ szerepel és köztük $2$ rácsköz van, akkor $1$ kis rácsköz $10$-et ér, nem $1$-et!
- **A lefelé menő szakasz NEM lejtő!** Egy idő–távolság grafikonon a lefelé tartó szakasz **visszafordulást (hazafelé haladást)** jelent, nem pedig azt, hogy a kerékpáros hegyről gurul le!`,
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
    body: `Nézd meg a Kidolgozott feladatok fülön a táblázatos szabálykeresést, a pont- és vonalgrafikonokat, a történet-párosítást és a 6. osztályos mintafeladatot!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a függvényérték-számításokat, a visszakeresést, a találkozási/előzési grafikont és az OH-szintű idő–út felvételi mintafeladatot!`,
  },
];
