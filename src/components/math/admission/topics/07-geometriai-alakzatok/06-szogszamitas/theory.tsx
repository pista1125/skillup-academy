import type { LessonBlock } from '../../../types';
import {
  AuxiliaryLineAngleFigure,
  BisectorAndAltitudeAngleFigure,
  ChainedIsoscelesFigure,
  ParallelZigzagFigure,
  TriangleExteriorChainFigure,
} from './figures';

/**
 * 7.6 Szögszámítás összetett ábrákon – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szogszamitasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin szinte minden évben szerepel egy **szögszámítási feladat** (gyakran a **7. feladat**, $4$–$5$ pontért). Itt már nem elég egyetlen képletet alkalmazni: az ábrán egyszerre jelenhetnek meg **egyenlő szárú háromszögek**, **párhuzamos egyenesek**, **külső szögek**, **szögfelező** és **merőleges szakasz**. A siker kulcsa, hogy lásd a lépések sorrendjét, és minden számolt szöget egyértelműen meg tudj indokolni.`,
  },

  // ── 1. Az összetett szögszámítás eszköztára és lépésrendje ──
  { type: 'section', title: 'Az összetett szögszámítás eszköztára és lépésrendje' },
  {
    type: 'text',
    body: `Összetett ábrákon öt alapvető eszközt kombinálunk egymás után. Az alábbi táblázat foglalja össze, mikor melyik összefüggéshez érdemes nyúlni:

| Eszköz / jelölés az ábrán | Mit olvashatunk le azonnal? | Tipikus indoklás |
|---|---|---|
| **Mellékszögek** (egy egyenesen) | $\\alpha + \\beta = 180^\\circ$ | Egyenesszögre egészítik ki egymást |
| **Csúcsszögek** (két metsző egyenes) | $\\alpha = \\gamma$ | Szemközti szögek egyenlők |
| **Párhuzamos egyenesek** ($e \\parallel f$) | Váltó- és egyállású szögek **egyenlők**; társszögek összege **$180^\\circ$** | Párhuzamos szárak / szelő |
| **Háromszög belső szögei** | $\\alpha + \\beta + \\gamma = 180^\\circ$ | Háromszög belső szögösszege |
| **Külső szög tétele** | $\\gamma' = \\alpha + \\beta$ | Külső szög = a két nem mellette fekvő belső szög összege |
| **Egyenlő szárú háromszög** | Az egyenlő szárakkal **szemközti szögek egyenlők** | Alapon fekvő szögek egyenlők |
| **Szögfelező** | Két **egyenlő** szögféllé osztja a szöget ($\\frac{\\gamma}{2}$) | A szögfelező felezi a szöget |
| **Merőleges szakasz** ($\\perp$) | $90^\\circ$-os derékszöget alkot; a derékszögű háromszög másik két szöge együtt **$90^\\circ$** | Derékszögű háromszög keletkezik |`,
  },
  {
    type: 'rule',
    title: 'A helyes lépésrend összetett ábrákon',
    body: `Ne ugorj rögtön a végső kérdésre! Kövesd mindig ezt a négy lépést:
1. **Jelöld be az ábrán az összes rejtett adatot:** az egyenlő oldalakat kis vonásokkal, a derékszögeket a magyar negyedkörív + pont jelöléssel, a szögfelező két egyenlő felét ívekkel!
2. **Keresd meg a „kaput”:** azt az egyetlen háromszöget vagy egyenest, ahol már **két adat** (vagy egyenlő szárú háromszögben egy szög) ismert!
3. **Indíts láncreakciót:** minden kiszámolt szöget írj rá a vázlatra, és nézd meg, milyen új háromszögben vagy mellékszögpárban ad ki újabb értéket!
4. **Ellenőrizz más úton:** ha több háromszög szögeit is kiszámoltad, ellenőrizd egy nagy háromszög $180^\\circ$-os összegével!`,
  },
  {
    type: 'tip',
    title: 'Az ábra csak vázlat – mindig a leírt adatok döntenek!',
    body: `A felvételi feladatoknál mindig ott áll a figyelmeztetés: *„Az ábra csak tájékoztató jellegű vázlat, nem pontos méretű.”* Soha ne szögmérővel vagy szemmértékkel becsülj — egy tompaszögnek látszó szög is lehet számolás után $88^\\circ$-os, és egy egyenlőnek tűnő szög csak akkor egyenlő, ha **egyenlő oldalakkal** vagy **szögfelezővel** meg van adva!`,
  },

  // ── 2. Láncolt egyenlő szárú háromszögek és külső szögek ───
  { type: 'section', title: 'Láncolt egyenlő szárú háromszögek és külső szögek' },
  {
    type: 'definition',
    term: 'Láncolt egyenlő szárú háromszögek',
    body: `Ha két vagy több **egyenlő szárú háromszög** úgy kapcsolódik egymáshoz, hogy közös oldaluk vagy egyenlő szakaszuk van (például $AB = AC$ és $BD = BC$, vagy $OA = AB = BC = CD$), akkor az egyik háromszögből kiszámolt szög **továbbadódik** a szomszédos háromszögbe mellékszögként vagy **külső szögként**.`,
  },
  {
    type: 'figure',
    figure: (
      <ChainedIsoscelesFigure
        variant="nested"
        apexDeg={40}
        angleA="40°"
        angleABC="70°"
        angleC="70°"
        angleABD="30°"
        angleADB="110°"
        title="Egymásba írt egyenlő szárúak (AB = AC, BD = BC)"
        footer="ABC: 70° → BCD: 40° → ABD∠ = 30°, ADB∠ = 110°"
      />
    ),
    caption: 'Klasszikus felvételi elrendezés: az ABC nagy háromszögben AB = AC miatt az alapon fekvő szögek 70°-osak, ami a BCD kis egyenlő szárú háromszögnek máris két szögét megadja.',
  },
  {
    type: 'rule',
    title: 'Külső szög tétel és a „cikkcakk-lánc”',
    body: `Láncolt egyenlő szárú háromszögeknél különösen gyors a **külső szög tétele**: egy háromszög bármely külső szöge egyenlő a két **nem mellette fekvő** belső szög összegével ($\\gamma' = \\alpha + \\beta$).
- Például ha $O$ csúcsból induló két félegyenesen $OA = AB = BC = CD$ szakaszok követik egymást, és $\\sphericalangle AOB = \\alpha$:
  1. $\\triangle OAB$-ben $OA = AB \\implies \\sphericalangle OBA = \\alpha$, ezért a külső szög $\\sphericalangle BAC = \\alpha + \\alpha = 2\\alpha$.
  2. $\\triangle ABC$-ben $AB = BC \\implies \\sphericalangle BCA = 2\\alpha$.
  3. Az $\\triangle OBC$ háromszög két belső szöge $\\sphericalangle BOC = \\alpha$ és $\\sphericalangle BCO = 2\\alpha$, így a $B$ csúcsnál (az $O\\text{–}B\\text{–}D$ egyenes mentén) lévő külső szög: $\\sphericalangle CBD = \\alpha + 2\\alpha = 3\\alpha$.
  4. Végül az $\\triangle BCD$ háromszögben $BC = CD \\implies \\sphericalangle BDC = \\sphericalangle CBD = 3\\alpha$, ezért $\\sphericalangle BCD = 180^\\circ - 6\\alpha$.`,
  },
  {
    type: 'figure',
    figure: (
      <TriangleExteriorChainFigure
        variant="isosceles-ext"
        angleA="35°"
        angleB="45°"
        angleExtC="80°"
        angleD="50°"
        title="Külső szög + egyenlő szárú toldás (AC = CD)"
        footer="ACD∠ = 35° + 45° = 80° → D∠ = (180° − 80°) : 2 = 50°"
      />
    ),
    caption: 'A külső szög tétel azonnal áthidalja a B–C–D egyenes két oldalán lévő háromszögeket anélkül, hogy külön ki kellene számolni a 100°-os belső szöget (bár ellenőrzésnek az is remek).',
  },
  {
    type: 'mistake',
    title: 'Elforgatott egyenlő szárú háromszögben rossz két szöget tesznek egyenlővé',
    wrong: `„A $\\triangle BCD$ háromszögben $BD = BC$, és $\\sphericalangle BCD = 70^\\circ$, ezért $\\sphericalangle DBC$ is $70^\\circ$.”`,
    why: `Egyenlő szárú háromszögben **nem akármelyik két szög** egyenlő, hanem a két egyenlő szárral **szemközti** szögek! A két egyenlő szár a $B$ csúcsban találkozik, tehát a $B$-nél lévő szög a **szárszög**, és a vele nem szomszédos $C$ és $D$ csúcsoknál vannak az egyenlő alapon fekvő szögek.`,
    right: `$BD = BC$ miatt a velük szemközti szögek egyenlők: $\\sphericalangle BDC = \\sphericalangle BCD = 70^\\circ$, és így $\\sphericalangle DBC = 180^\\circ - 2 \\cdot 70^\\circ = 40^\\circ$.`,
  },

  // ── 3. Párhuzamosok, szögfelező és segédvonalak ──────────
  { type: 'section', title: 'Párhuzamosok, szögfelező és segédvonalak' },
  {
    type: 'rule',
    title: 'Segédpárhuzamos megtört vonalnál („Z” és „C” szabály)',
    body: `Ha két párhuzamos egyenes ($e \\parallel f$) között egy vagy több töréspontú töröttvonal halad át, húzz egy **segédpárhuzamost** ($g \\parallel e \\parallel f$) a törésponton ($B$) át!
- Ez a középső szöget két részre bontja.
- Mindkét rész a felső ($e$) illetve az alsó ($f$) egyenesnél lévő szög **váltószöge** (egyenlők) vagy **társszöge** (összegük $180^\\circ$).
- Így az alábbi ábrán a csúcsszög nélküli belső szög: $\\sphericalangle ABC = \\alpha + \\beta$.`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelZigzagFigure
        variant="v-bend"
        showAuxiliary
        topAngle="38°"
        bottomAngle="47°"
        middleAngle="85°"
        title="Segédpárhuzamos a törésponton át (e ∥ g ∥ f)"
        footer="Váltószögek miatt ABC∠ = 38° + 47° = 85°"
      />
    ),
    caption: 'A szaggatott zöld g segédpárhuzamos azonnal két váltószög-párra bontja az ABC szöget.',
  },
  {
    type: 'rule',
    title: 'Szögfelező és merőleges ugyanabból a csúcsból (OH 7. feladat klasszikus)',
    body: `Nagyon gyakori felvételi felállás: az $\\triangle ABC$ háromszög $C$ csúcsából indul a $CD$ **szögfelező** és az $AB$ oldalra merőleges $CT$ szakasz ($CT \\perp AB$). Ekkor a lépésrend:
1. Számold ki a teljes $\\sphericalangle ACB$ szöget a háromszög szögösszegéből ($180^\\circ - \\alpha - \\beta$)!
2. A **szögfelező** megfelezi: $\\sphericalangle ACD = \\sphericalangle BCD = \\frac{\\sphericalangle ACB}{2}$.
3. A **derékszögű $\\triangle ATC$** (vagy $\\triangle BTC$) háromszögből számold ki $\\sphericalangle ACT = 90^\\circ - \\alpha$-t!
4. A két szakasz közti kis szög a különbségük: $\\sphericalangle DCT = \\lvert \\sphericalangle ACT - \\sphericalangle ACD \\rvert$.`,
  },
  {
    type: 'figure',
    figure: (
      <BisectorAndAltitudeAngleFigure
        alphaDeg={64}
        betaDeg={72}
        labelA="64°"
        labelB="72°"
        labelDCT="4°"
        title="CD szögfelező és CT merőleges az ABC háromszögben"
        footer="ACD∠ = 22°, ACT∠ = 26° → DCT∠ = 26° − 22° = 4°"
      />
    ),
    caption: 'A szögfelező egyforma ívjele és a T talppontnál lévő magyar derékszög-jelölés (negyedkörív + pont) együtt mutatja a két szöget.',
  },
  {
    type: 'figure',
    figure: (
      <AuxiliaryLineAngleFigure
        showAuxiliary
        angleA="46°"
        angleB="34°"
        angleD="28°"
        angleC="108°"
        title="Konkáv négyszög oldalmeghosszabbítással"
        footer="CED∠ = 46° + 34° = 80° → 80° + 28° = 108°"
      />
    ),
    caption: 'Ha nincs egyértelmű háromszög, egy oldal meghosszabbítása (BC → E) két egymásba kapcsolódó háromszögre és külső szögre bontja az ábrát.',
  },

  // ── 4. Szögszámítás egyenlettel (ismeretlen x bevezetése) ─
  { type: 'section', title: 'Szögszámítás egyenlettel (ismeretlen x bevezetése)' },
  {
    type: 'rule',
    title: 'Mikor vezessünk be x-et?',
    body: `Ha az ábrán **egyetlen fokérték sincs megadva** (csak az, hogy mely szakaszok egyenlők), vagy a szögek közötti **arányt / különbséget** adják meg (pl. *„az egyik szög kétszerese vagy $15^\\circ$-kal nagyobb”*), akkor:
1. Jelöld **$x$-szel** az ábra legkisebb vagy kiinduló szögét!
2. Írd fel a lánc többi szögét $x$ segítségével (egyenlő szárú háromszögek, külső szögek, szögfelező alapján)!
3. Állíts fel egyetlen egyenletet egy háromszög belső szögösszegéből ($180^\\circ$) vagy egy egyenesszögből ($180^\\circ$)!`,
  },
  {
    type: 'figure',
    figure: (
      <ChainedIsoscelesFigure
        variant="nested"
        apexDeg={36}
        nestedEqualMode="ad-bd-bc"
        angleA="x"
        angleABD="x"
        angleDBC="x"
        angleC="2x"
        angleADB="180°−2x"
        title="Egyenlet felállítása: AB = AC és AD = BD = BC"
        footer="x + 2x + 2x = 180° ⇒ x = 36° (alapszögek: 72°)"
      />
    ),
    caption: 'Ha ismeretlen x-et írunk az ábrára, az AD = BD = BC lánc minden szöge kifejezhető x-szel, így egy egyszerű 5x = 180° egyenletet kapunk.',
  },
  {
    type: 'mistake',
    title: 'A kiszámított x nem mindig a kérdés végeredménye',
    wrong: `„Megoldottam az $x + 2x + 2x = 180^\\circ$ egyenletet, kijött $x = 36^\\circ$, tehát a válasz $36^\\circ$.”`,
    why: `Mindig olvasd vissza, **melyik szöget** kérdezte a feladat! Ha a háromszög alapon fekvő szögét ($2x$) vagy egy mellékszöget ($180^\\circ - 2x$) kérdeztek, $x$ csak köztes lépés.`,
    right: `A példában $x = 36^\\circ$ az $A$-nál lévő szárszög, az alapon fekvő $\\sphericalangle ACB$ pedig $2x = 2 \\cdot 36^\\circ = 72^\\circ$.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Lépésrend:** jelöld be az egyenlő szakaszokat és a derékszögeket, indulj a legtöbb adatot tartalmazó háromszögből, és láncreakcióban haladj tovább!`,
      `**Külső szög tétele:** $\\gamma' = \\alpha + \\beta$ — egy csapásra összeköti a belső és a csatlakozó külső háromszöget.`,
      `**Egyenlő szárú háromszög:** mindig az egyenlő szárakkal **szemközti** szögek egyenlők (figyelj az elforgatott ábrákra!).`,
      `**Párhuzamosok és segédvonal:** törésponton át húzott **segédpárhuzamossal** vagy oldalmeghosszabbítással hozz létre váltószögeket és külső szögeket!`,
      `**Szögfelező és merőleges:** a szögfelező $\\frac{\\gamma}{2}$-re oszt, a merőleges $90^\\circ$-os derékszögű háromszöget ad.`,
      `**Egyenletes szögszámítás:** ha nincs elég konkrét fokérték, jelöld $x$-szel a kiinduló szöget, fejezd ki a többi szöget, és írj fel $180^\\circ$-os egyenletet!`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$ és $\\sphericalangle BAC = 50^\\circ$. A $D$ pont az $AC$ oldalon úgy van, hogy $BD = BC$. Hány fokos az $\\sphericalangle ABD$ szög?`,
        options: ['$15^\\circ$', '$25^\\circ$', '$50^\\circ$'],
        correct: 0,
        feedback: `$\\sphericalangle ABC = \\sphericalangle ACB = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ$. A $\\triangle BCD$ háromszögben $BD = BC$ miatt $\\sphericalangle BDC = 65^\\circ$, így $\\sphericalangle DBC = 180^\\circ - 130^\\circ = 50^\\circ$. Végül $\\sphericalangle ABD = 65^\\circ - 50^\\circ = \\mathbf{15^\\circ}$.`,
      },
      {
        question: `Két párhuzamos egyenes ($e \\parallel f$) között egy $A\\text{–}B\\text{–}C$ megtört szár van. A felső szög $e$-vel $34^\\circ$-ot, az alsó szög $f$-fel $52^\\circ$-ot zár be (mindkettő ugyanarra nyílik). Hány fokos a $B$-nél lévő $\\sphericalangle ABC$ szög?`,
        options: ['$18^\\circ$', '$86^\\circ$', '$94^\\circ$'],
        correct: 1,
        feedback: `A $B$ ponton át húzott segédpárhuzamos váltószögekkel $34^\\circ$-ra és $52^\\circ$-ra osztja $\\sphericalangle ABC$-t, így $\\sphericalangle ABC = 34^\\circ + 52^\\circ = \\mathbf{86^\\circ}$.`,
      },
      {
        question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 52^\\circ$ és $\\sphericalangle ABC = 76^\\circ$. A $CD$ szakasz az $\\sphericalangle ACB$ szög felezője, a $CT$ szakasz pedig merőleges az $AB$ oldalra. Hány fokos a $\\sphericalangle DCT$ szög?`,
        options: ['$12^\\circ$', '$24^\\circ$', '$26^\\circ$'],
        correct: 0,
        feedback: `$\\sphericalangle ACB = 180^\\circ - 52^\\circ - 76^\\circ = 52^\\circ$, így a szögfelező miatt $\\sphericalangle ACD = 26^\\circ$. Az $\\triangle ATC$ derékszögű háromszögben $\\sphericalangle ACT = 90^\\circ - 52^\\circ = 38^\\circ$, ezért $\\sphericalangle DCT = 38^\\circ - 26^\\circ = \\mathbf{12^\\circ}$.`,
      },
      {
        question: `Egy $O$ csúcsú szög szárai között $OA = AB = BC$ szakaszok haladnak (a két száron váltakozva: $A$ és $C$ az egyik, $B$ a másik száron van). Ha $\\sphericalangle BCA = 44^\\circ$, hány fokos az $O$-nál lévő szög?`,
        options: ['$11^\\circ$', '$22^\\circ$', '$44^\\circ$'],
        correct: 1,
        feedback: `Legyen $\\sphericalangle AOB = x$. $OA = AB$ miatt $\\sphericalangle OBA = x$, így a külső szög $\\sphericalangle BAC = 2x$. $AB = BC$ miatt $\\sphericalangle BCA = 2x = 44^\\circ \\implies x = \\mathbf{22^\\circ}$.`,
      },
      {
        question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 35^\\circ$ és $\\sphericalangle ABC = 45^\\circ$. A $BC$ oldalt $C$-n túl meghosszabbítjuk a $D$ pontig úgy, hogy $AC = CD$. Hány fokos az $\\sphericalangle ADC$ szög?`,
        options: ['$40^\\circ$', '$50^\\circ$', '$80^\\circ$'],
        correct: 1,
        feedback: `A $\\triangle ABC$ háromszög $C$-nél lévő külső szöge $\\sphericalangle ACD = 35^\\circ + 45^\\circ = 80^\\circ$. Az $\\triangle ACD$ egyenlő szárú ($AC = CD$), ezért $\\sphericalangle ADC = \\frac{180^\\circ - 80^\\circ}{2} = \\mathbf{50^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: láncolt egyenlő szárú háromszögek, párhuzamosok és szögfelező kombinálása, egyenletes szögszámítás és pontozott 8. osztályos 7. feladatok.`,
  },
];
