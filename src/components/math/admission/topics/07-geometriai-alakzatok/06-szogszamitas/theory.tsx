import type { LessonBlock } from '../../../types';
import {
  AuxiliaryLineAngleFigure,
  BisectorAndAltitudeAngleFigure,
  ChainedIsoscelesFigure,
  CircleThalesAngleFigure,
  ComplexAngleQuizFigure,
  DoubleZigzagMFigure,
  ParallelAnglesZFUFigure,
  ParallelZigzagFigure,
  SquareEquilateralAngleFigure,
  TriangleExteriorChainFigure,
} from './figures';

/**
 * 7.6 Szögszámítás összetett ábrákon – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szogszamitasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin szinte minden évben szerepel egy összetett **szögszámítási feladat** (rendszerint a **7. feladat**, $4$–$5$ pontért). Itt már nem elég egyetlen képletet alkalmazni: az ábrán egyszerre jelenhetnek meg **egyenlő szárú háromszögek**, **párhuzamos egyenesek**, **külső szögek**, **szögfelező**, **merőleges szakasz**, sőt **körbe vagy négyzetbe rajzolt háromszögek** is. A biztos megoldás titka, hogy felismered a lépésrendet, és minden egyes kiszámolt szöget egyértelmű geometriai tulajdonsággal indokolsz.`,
  },

  // ── 1. Az összetett szögszámítás eszköztára és lépésrendje ──
  { type: 'section', title: 'Az összetett szögszámítás eszköztára és lépésrendje' },
  {
    type: 'text',
    body: `Összetett ábrákon nyolc alapvető eszközt kombinálunk láncreakciószerűen. Az alábbi összefoglaló táblázat megmutatja, melyik ábrajelölésből milyen egyenlőséget olvashatsz le azonnal:

| Eszköz / jelölés az ábrán | Mit olvashatunk le azonnal? | Tipikus indoklás |
|---|---|---|
| **Mellékszögek** (egy egyenesen) | $\\alpha + \\beta = 180^\\circ$ | Egyenesszögre egészítik ki egymást |
| **Csúcsszögek** (két metsző egyenes) | $\\alpha = \\gamma$ | Szemközti szögek egyenlők |
| **Párhuzamos egyenesek** ($e \\parallel f$) | Váltó- és egyállású szögek **egyenlők**; társszögek összege **$180^\\circ$** | Párhuzamos egyenesek és szelő |
| **Háromszög belső szögei** | $\\alpha + \\beta + \\gamma = 180^\\circ$ | Háromszög belső szögösszege |
| **Külső szög tétele** | $\\gamma' = \\alpha + \\beta$ | Külső szög = a két nem mellette fekvő belső szög összege |
| **Egyenlő szárú háromszög** | Az egyenlő szárakkal **szemközti szögek egyenlők** | Alapon fekvő szögek egyenlők |
| **Szögfelező** | Két **egyenlő** részre osztja a szöget ($\\frac{\\gamma}{2}$) | A szögfelező felezi a szöget |
| **Merőleges szakasz** ($\\perp$) | $90^\\circ$-os derékszög; a keletkező derékszögű háromszög két hegyesszöge együtt **$90^\\circ$** | Derékszögű háromszög keletkezik |`,
  },
  {
    type: 'rule',
    title: 'A helyes lépésrend összetett ábrákon',
    body: `Ne próbálj egyetlen lépésben eljutni a végső kérdéshez! Kövesd mindig ezt a négy lépést:
1. **Jelöld be az összes rejtett adatot:** az egyenlő oldalakat kis vonásokkal, a derékszögeket a magyar **negyedkörív + pont** jelöléssel, a szögfelező két egyenlő felét azonos ívekkel!
2. **Keresd meg a „kaput”:** azt az egyetlen háromszöget vagy egyenest, ahol már **két szög** (vagy egyenlő szárú háromszögben egyetlen szög) ismert!
3. **Indíts láncreakciót:** minden kiszámolt szöget írj rá a vázlatra, és nézd meg, milyen új háromszögben, mellékszögpárban vagy váltószögnél ad ki újabb értéket!
4. **Ellenőrizz más úton:** ha több háromszög szögeit is kiszámoltad, ellenőrizd egy nagy háromszög $180^\\circ$-os összegével vagy egy egyenesszöggel!`,
  },
  {
    type: 'figure',
    figure: (
      <ComplexAngleQuizFigure
        mode="perp-rays"
        label1="38°"
        labelTarget="52°"
        title="Alaphelyzet: egyenesszög (180°) és derékszög (90°) kombinálása"
        footer="38° + 90° + 52° = 180° (minden rejtett adatot jelölj az ábrán!)"
      />
    ),
    caption: 'Már egy egyszerű merőleges félegyenes-párnál is azonnal két új összefüggést kapunk: a derékszög 90°-ot ad, az A–O–B egyenes pedig 180°-ot.',
  },
  {
    type: 'tip',
    title: 'Az ábra csak vázlat – mindig a leírt adatok döntenek!',
    body: `A felvételi feladatoknál mindig ott áll a figyelmeztetés: *„Az ábra csak tájékoztató jellegű vázlat, nem pontos méretű.”* Soha ne szögmérővel vagy szemmértékkel becsülj — egy tompaszögnek látszó szög is lehet számolás után $88^\\circ$-os, és két szög csak akkor egyenlő, ha **egyenlő oldalak**, **párhuzamosság** vagy **szögfelező** garantálja!`,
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
    caption: 'A külső szög tétel azonnal áthidalja a B–C–D egyenes két oldalán lévő háromszögeket anélkül, hogy külön ki kellene számolni a 100°-os belső szöget.',
  },
  {
    type: 'mistake',
    title: 'Elforgatott egyenlő szárú háromszögben rossz két szöget tesznek egyenlővé',
    wrong: `„A $\\triangle BCD$ háromszögben $BD = BC$, és $\\sphericalangle BCD = 70^\\circ$, ezért $\\sphericalangle DBC$ is $70^\\circ$.”`,
    why: `Egyenlő szárú háromszögben **nem akármelyik két szög** egyenlő, hanem a két egyenlő szárral **szemközti** szögek! A két egyenlő szár a $B$ csúcsban találkozik, tehát a $B$-nél lévő szög a **szárszög**, és a vele nem szomszédos $C$ és $D$ csúcsoknál vannak az egyenlő alapon fekvő szögek.`,
    right: `$BD = BC$ miatt a velük szemközti szögek egyenlők: $\\sphericalangle BDC = \\sphericalangle BCD = 70^\\circ$, és így $\\sphericalangle DBC = 180^\\circ - 2 \\cdot 70^\\circ = 40^\\circ$.`,
  },

  // ── 3. Párhuzamos egyenesek és szelők (Z-alak, F-alak, U-alak) ──
  { type: 'section', title: 'Párhuzamos egyenesek és szelők (Z-alak, F-alak, U-alak)' },
  {
    type: 'rule',
    title: 'Három betűforma, amivel minden párhuzamosos szög megtalálható',
    body: `Ha két párhuzamos egyenest ($e \\parallel f$) egy harmadik egyenes (a **szelő**) metsz, három könnyen felismerhető betűforma segít a szögpárok azonosításában:
- **Z-alak (váltószögek):** a szelő két különböző oldalán, a párhuzamosok között fekszenek — **egyenlők** ($\\alpha = \\beta$).
- **F-alak (egyállású szögek):** a szelő azonos oldalán, mindkettő a párhuzamosok fölött (vagy mindkettő alatt) fekszik — **egyenlők** ($\\alpha = \\beta$).
- **U-alak (társszögek):** a szelő azonos oldalán, a két párhuzamos *között* fekszenek — **kiegészítő szögek** ($\\alpha + \\beta = 180^\\circ$).`,
  },
  {
    type: 'figure',
    figure: <ParallelAnglesZFUFigure />,
    caption: 'A Z-alak és az F-alak egyenlő szögeket ad, az U-alakban viszont a két belső szög összege 180° — ne keverd össze őket!',
  },
  {
    type: 'text',
    body: `**Miért fontos ez háromszögekben és négyszögekben?**
Ha egy háromszög egyik oldala párhuzamos egy másik egyenessel (vagy trapéz, paralelogramma, téglalap szerepel az ábrán), akkor a Z-alak segítségével **át tudsz vinni** egy ismert szöget az ábra egyik csúcsából a másikba. Gyakori felvételi fogás, hogy egy háromszög csúcsán át húznak párhuzamost a szemközti oldallal: a szelő szerepét ekkor maguk a háromszög oldalai játsszák!`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelZigzagFigure
        variant="triangle-bisector"
        topAngle="56°"
        bottomAngle="74°"
        middleAngle="78°"
        title="Párhuzamos egyenes (e ∥ f) + háromszög + szögfelező"
        footer="Z-alak: BAC∠ = 56° → szögfelező: BAD∠ = 28° → ADB∠ = 180° − 28° − 74° = 78°"
      />
    ),
    caption: 'Az e ∥ f párhuzamosság a felső 56°-os szöget Z-alakkal azonnal lehozza az A csúcshoz, így elindulhat a szögfelezős számolás.',
  },
  {
    type: 'mistake',
    title: 'U-alakú társszögek egyenlővé tétele váltószög helyett',
    wrong: `„Az $e \\parallel f$ párhuzamosok között a szelő jobb oldalán lévő két belső szög $65^\\circ$ és $\\beta$, tehát $\\beta = 65^\\circ$.”`,
    why: `A szelő **azonos oldalán**, a két párhuzamos **között** fekvő szögek **társszögek (U-alak)** — csak akkor egyenlők, ha a szelő merőleges! Általános esetben a kiegészítő szögpár összege **$180^\\circ$**.`,
    right: `U-alaknál mindig $180^\\circ$-ból vonj ki: $\\beta = 180^\\circ - 65^\\circ = \\mathbf{115^\\circ}$. (Gyors ellenőrzés: az egyik hegyesszög, a másik tompaszög!)`,
  },

  // ── 4. Szögfelezők és magasságok szögszámításban ──────────
  { type: 'section', title: 'Szögfelezők és magasságok szögszámításban' },
  {
    type: 'rule',
    title: 'Szögfelező és merőleges ugyanabból a csúcsból (OH 7. feladat klasszikus)',
    body: `Nagyon gyakori 8. osztályos felvételi felállás: az $\\triangle ABC$ háromszög $C$ csúcsából indul a $CD$ **szögfelező** és az $AB$ oldalra merőleges $CT$ **magasságszakasz** ($CT \\perp AB$). A biztos lépésrend:
1. Számold ki a teljes $\\sphericalangle ACB$ szöget a háromszög szögösszegéből ($180^\\circ - \\alpha - \\beta$)!
2. A **szögfelező** pontosan megfelezi: $\\sphericalangle ACD = \\sphericalangle BCD = \\frac{\\sphericalangle ACB}{2}$.
3. A **derékszögű $\\triangle ATC$** (vagy $\\triangle BTC$) háromszögből számold ki $\\sphericalangle ACT = 90^\\circ - \\alpha$-t!
4. A szögfelező és a magasságszakasz közötti kis szög a különbségük:
$$\\sphericalangle DCT = \\lvert \\sphericalangle ACT - \\sphericalangle ACD \\rvert$$

*(Érdekesség ellenőrzéshez: ez a kis szög mindig egyenlő a másik két szög különbségének felével: $\\sphericalangle DCT = \\frac{\\lvert \\alpha - \\beta \\rvert}{2}$!)*`,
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
        footer="ACD∠ = 22°, ACT∠ = 26° → DCT∠ = 26° − 22° = 4° (ellenőrzés: (72°−64°):2 = 4°)"
      />
    ),
    caption: 'A szögfelező egyforma ívjele és a T talppontnál lévő magyar derékszög-jelölés (negyedkörív + pont) együtt mutatja a két szöget.',
  },
  {
    type: 'rule',
    title: 'Külső szög felezője és egyenlő szárú háromszög',
    body: `Ha egy háromszög egyik **külső szögét** felezzük meg:
- Először számold ki a teljes külső szöget ($\\gamma' = \\alpha + \\beta$ vagy $180^\\circ - \\gamma$), majd oszd ketté!
- **Fontos különleges eset:** ha az $\\triangle ABC$ egyenlő szárú ($AB = AC$), akkor a $C$-nél vagy $A$-nál lévő külső szög felezője **párhuzamos** lesz a szemközti oldallal, ha az $A$ szárszög külső szögét felezzük — mert az egyenlő szárú háromszögben az $A$-nál lévő külső szög $\\beta + \\beta = 2\\beta$, ennek fele pedig pontosan $\\beta$ (Z-alakú váltószög)!`,
  },
  {
    type: 'figure',
    figure: (
      <TriangleExteriorChainFigure
        variant="bisector-ext"
        angleA="48°"
        angleB="62°"
        angleACD="55°"
        angleD="55°"
        title="Külső szög felezője: ACE∠ = 48° + 62° = 110°"
        footer="CD felezi az ACE külső szöget → ACD∠ = DCE∠ = 110° : 2 = 55°"
      />
    ),
    caption: 'A külső szög felezője két egyenlő részre osztja az α + β összeget — mindig a külső szöget számold ki először, ne a belsőt!',
  },
  {
    type: 'tip',
    title: 'Merőleges szakasz tompaszögű háromszögben',
    body: `Ha a háromszögnek van **tompaszöge** (pl. $\\sphericalangle ABC = 112^\\circ$), akkor a $C$ csúcsból az $AB$ oldal egyenesére bocsátott $CT$ merőleges talppontja ($T$) **a háromszögön kívül**, az $AB$ oldal meghosszabbításán fekszik! Ekkor a $\\triangle BTC$ derékszögű háromszög $B$-nél lévő belső szöge a tompaszög **mellékszöge**: $180^\\circ - 112^\\circ = 68^\\circ$.`,
  },

  // ── 5. Segédvonalak behúzása (törtvonalak, „M-alakú” párhuzamos trükk) ──
  { type: 'section', title: 'Segédvonalak behúzása (törtvonalak, „M-alakú” párhuzamos trükk)' },
  {
    type: 'rule',
    title: 'Segédpárhuzamos megtört vonalnál („V-alak” és „M-alak”)',
    body: `Ha két párhuzamos egyenes ($e \\parallel f$) között egy vagy több töréspontú törtvonal halad át, húzz **minden törésponton át egy-egy segédpárhuzamost** ($g \\parallel e \\parallel f$)!
- **Egy töréspont („V-alak”):** a középső szög két részre bomlik; mindkét rész váltószöge (vagy társszöge) a felső, illetve alsó szögnek, így $\\sphericalangle ABC = \\alpha + \\beta$.
- **Két töréspont („M-alak” / cikkcakk):** két segédpárhuzamossal ($g_1, g_2$) minden törésszög két-két váltószögre oszlik!
- **Gyors „balra = jobbra” szabály:** párhuzamosok között futó cikkcakk-vonalnál a **balra nyíló** hegyesszögek összege mindig egyenlő a **jobbra nyíló** hegyesszögek összegével!`,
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
        title="Segédpárhuzamos egy törésponton át (e ∥ g ∥ f)"
        footer="Váltószögek miatt ABC∠ = 38° + 47° = 85°"
      />
    ),
    caption: 'A szaggatott zöld g segédpárhuzamos azonnal két váltószög-párra bontja az ABC szöget.',
  },
  {
    type: 'figure',
    figure: (
      <DoubleZigzagMFigure
        showAuxiliary
        topAngle="32°"
        midAngle1="70°"
        midAngle2="64°"
        bottomAngle="26°"
        title="Kettős töréspont: két segédpárhuzamos (g₁ ∥ g₂ ∥ e ∥ f)"
        footer="Jobbra nyílók: 32° + 64° = 96°  |  Balra nyílók: 70° + 26° = 96°"
      />
    ),
    caption: 'Két töréspontnál (B és C) két segédpárhuzamost húzunk: a belső váltószögek láncban adódnak tovább fentről lefelé.',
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
        title="Konkáv négyszög („nyílhegy”) oldalmeghosszabbítással"
        footer="CED∠ = 46° + 34° = 80° → 80° + 28° = 108° (bumeráng-szabály: 46° + 34° + 28°)"
      />
    ),
    caption: 'Ha nincs egyértelmű háromszög, egy oldal meghosszabbítása (BC → E) két egymásba kapcsolódó háromszögre és külső szögre bontja az ábrát.',
  },

  // ── 6. Szögszámítás körben és Thalész-körben (sugarak = egyenlő szárak!) ──
  { type: 'section', title: 'Szögszámítás körben és Thalész-körben (sugarak = egyenlő szárak!)' },
  {
    type: 'rule',
    title: 'A kör legfontosabb „rejtett” szögszámítási fegyvere: minden sugár egyenlő!',
    body: `Ha egy szögszámítási feladatban **kör** és annak **$O$ középpontja** szerepel, azonnal két dologra figyelj:
1. **Sugarak = egyenlő szárú háromszögek:** az $O$ középpontot bármely két körvonalon lévő ponttal ($A, B, C$) összekötve **$OA = OB = OC = r$**, ezért az $\\triangle OAB$, $\\triangle OBC$, $\\triangle OAC$ háromszögek **automatikusan egyenlő szárúak** — még akkor is, ha a feladat szövege ezt külön nem írja le!
2. **Thalész-tétel:** ha az $AB$ szakasz a kör **átmérője**, a $C$ pont pedig a körvonalon van ($C \\neq A, B$), akkor az $\\sphericalangle ACB$ szög **mindig derékszög ($90^\\circ$)**!
   - Ha ráadásul behúzod az $OC$ sugarat is, a derékszögű $\\triangle ABC$ két egyenlő szárú háromszögre ($\\triangle OAC$ és $\\triangle OBC$) bomlik!`,
  },
  {
    type: 'figure',
    figure: (
      <CircleThalesAngleFigure
        variant="thales"
        showRadiusOC
        labelA="56°"
        labelB="34°"
        labelO="112°"
        title="Thalész-kör + OC sugár: derékszög és két egyenlő szárú háromszög"
        footer="ACB∠ = 90° → B∠ = 90° − 56° = 34°; OA = OC miatt BOC∠ = 56° + 56° = 112°"
      />
    ),
    caption: 'A Thalész-körben az AB átmérővel szemközti C szög 90°-os, az OC sugár pedig két egyenlő szárú háromszögre (OAC és OBC) vágja az ábrát.',
  },
  {
    type: 'figure',
    figure: (
      <CircleThalesAngleFigure
        variant="radii-isosceles"
        labelA="35°"
        labelO="80°"
        labelOBC="50°"
        labelC="50°"
        title="Két kapcsolódó egyenlő szárú háromszög körben (OA = OB = OC)"
        footer="OAB egyenlő szárú (35°, 35°, 110°), OBC egyenlő szárú (80°, 50°, 50°) → ABC∠ = 35° + 50° = 85°"
      />
    ),
    caption: 'A körben minden középpontból induló szakasz sugár (r): ez az ábrán vonásokkal bejelölve azonnal láthatóvá teszi az egyenlő szárú háromszögeket.',
  },
  {
    type: 'tip',
    title: 'Ha a körben nincs behúzva a sugár, húzd be segédvonalként!',
    body: `Sok felvételi ábrán csak a kör középpontját ($O$) és egy-két húrt (pl. $AB, BC$) rajzolnak be, de a sugarakat nem mind. Ha összekötöd $O$-t a körvonal pontjaival ($OA, OB, OC$), azonnal **$r$ hosszúságú egyenlő szárú háromszögeket** kapsz, és megindul a szöglánc!`,
  },

  // ── 7. Négyszögekbe és szabályos sokszögekbe rajzolt háromszögek ──
  { type: 'section', title: 'Négyszögekbe és szabályos sokszögekbe rajzolt háromszögek' },
  {
    type: 'rule',
    title: 'Rejtett egyenlő szakaszok négyzetben és szabályos sokszögekben',
    body: `Az egyik legnépszerűbb központi felvételi és versenyfeladat-típus, amikor egy **négyzetbe** (vagy mellé) **szabályos háromszöget** rajzolnak, vagy egy **szabályos sokszögbe** (ötszögbe, hatszögbe) átlókat húznak. Miért nem adnak meg itt szinte egyetlen fokértéket sem? Mert minden adatot ismersz a sokszög tulajdonságaiból:
- **Négyzet:** minden oldala egyenlő ($a$), minden szöge **$90^\\circ$**, az átlója **$45^\\circ$-ra** felezi a sarkokat.
- **Szabályos háromszög:** minden oldala egyenlő, minden szöge **$60^\\circ$**.
- **Ha a közös oldaluk az $AB$:** akkor a négyzet $AD, BC, CD$ oldalai **ugyanolyan hosszúak**, mint a szabályos háromszög $AE, BE$ oldalai ($AD = AE$ és $BC = BE$) — így **két új egyenlő szárú háromszög** ($\\triangle ADE$ és $\\triangle BCE$) keletkezik!
- **Szabályos $n$-szög egy belső szöge:** $\\frac{(n - 2) \\cdot 180^\\circ}{n}$ (ötszögnél **$108^\\circ$**, hatszögnél **$120^\\circ$**, nyolcszögnél **$135^\\circ$**). Egy átló behúzásával egyenlő szárú háromszöget vágsz le a csúcsból!`,
  },
  {
    type: 'figure',
    figure: (
      <SquareEquilateralAngleFigure
        variant="square-inside"
        label1="30°"
        label2="60°"
        labelTarget="150°"
        title="Négyzetbe rajzolt szabályos háromszög (ABCD négyzet, ABE szabályos)"
        footer="DAE∠ = 90° − 60° = 30°, AD = AE → ADE∠ = 75° → EDC∠ = 15° → DEC∠ = 150°"
      />
    ),
    caption: 'A közös AB oldal miatt AD = AE és BC = BE: az ADE és BCE egyenlő szárú háromszögek szárszöge 90° − 60° = 30°, alapszögeik 75°-osak!',
  },
  {
    type: 'figure',
    figure: (
      <SquareEquilateralAngleFigure
        variant="regular-pentagon"
        label1="108°"
        label2="36°"
        labelTarget="36°"
        title="Szabályos ötszög átlói (minden belső szög 108°)"
        footer="ABC egyenlő szárú (108°, 36°, 36°); szimmetria miatt CAD∠ = 108° − 2·36° = 36°"
      />
    ),
    caption: 'Szabályos sokszögben a két szomszédos oldal egyenlő, így egy átlóval levágott háromszög (ABC) mindig egyenlő szárú.',
  },
  {
    type: 'text',
    body: `**Gyakori sokszögek kulcsszögei (érdemes fejből tudni szögszámításhoz):**

| Alakzat | Egy belső szög | Fontos szögtulajdonság ábrán |
|---|---|---|
| **Szabályos háromszög** | $60^\\circ$ | Mindhárom oldala egyenlő ($a = b = c$) |
| **Négyzet** | $90^\\circ$ | Átlója $45^\\circ$-ra felezi a sarkokat; két átló merőleges ($90^\\circ$) |
| **Rombusz** | $\\alpha$ és $180^\\circ - \\alpha$ | Szomszédos szögei $180^\\circ$-ot adnak; átlói **felezik a szögeket** és merőlegesek |
| **Szabályos ötszög** | $108^\\circ$ | Egy csúcsból húzott átlók $36^\\circ$-os szögekre osztják a $108^\\circ$-ot |
| **Szabályos hatszög** | $120^\\circ$ | A középpontból húzott sugarak $6$ egyforma szabályos háromszögre bontják |
| **Szabályos nyolcszög** | $135^\\circ$ | Külső szöge $45^\\circ$ |`,
  },

  // ── 8. Szögszámítás egyenlettel (ismeretlen x bevezetése és arányos szögek) ──
  { type: 'section', title: 'Szögszámítás egyenlettel (ismeretlen x bevezetése és arányos szögek)' },
  {
    type: 'rule',
    title: 'Mikor és hogyan vezessünk be x-et?',
    body: `Ha az ábrán **egyetlen konkrét fokérték sincs megadva** (csak az, hogy mely szakaszok egyenlők), vagy a szögek **arányát / különbségét** adják meg (pl. *„a háromszög szögeinek aránya $2 : 3 : 4$”* vagy *„az egyik szög $18^\\circ$-kal nagyobb a másik kétszeresénél”*), akkor:
1. Jelöld **$x$-szel** a legkisebb (vagy a láncot indító) szöget! Aránynál ($2 : 3 : 4$) legyen a három szög **$2x$, $3x$ és $4x$**!
2. Írd fel a többi szöget **$x$ segítségével** (egyenlő szárú háromszögek, külső szögek, szögfelező, párhuzamosok alapján)!
3. Állíts fel egyetlen egyenletet egy háromszög belső szögösszegéből ($180^\\circ$), egy derékszögből ($90^\\circ$) vagy egy egyenesszögből ($180^\\circ$)!
4. Oldd meg az egyenletet $x$-re, majd **számold ki a ténylegesen kérdezett szöget**!`,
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
        footer="x + 2x + 2x = 180° ⇒ x = 36° (alapszögek: 72°, ADB∠ = 108°)"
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

  // ── 9. Ellenőrzési trükkök és a 8. osztályos felvételi 7. feladatának stratégiája ──
  { type: 'section', title: 'Ellenőrzési trükkök és a 8. osztályos felvételi 7. feladatának stratégiája' },
  {
    type: 'rule',
    title: 'Hogyan szerezz biztosan maximális pontot a felvételi 7. feladatán?',
    body: `A 8. osztályos központi felvételi 7. feladata általában egyetlen vázlatábrához tartozó **3–4 egymásra épülő részkérdésből** (a, b, c, d) áll. Ezekkel a szokásokkal elkerülheted a felesleges pontvesztést:
1. **Olvasd végig a szöveget ceruzával:** húzd alá az összes egyenlőséget ($AB = AC$), párhuzamosságot ($e \\parallel f$), merőlegességet ($\\perp$), szögfelezőt és kör-középpontot, és **azonnal rajzold be őket az ábrára**!
2. **Írd rá a kiszámolt részeredményeket az ábrára:** az a) és b) rész eredményei szinte mindig kellenek a c) és d) részhez — ha ráírod őket a vázlatra, látod a következő háromszöget.
3. **Használj másodlagos ellenőrzést:**
   - **Nagy háromszög próba:** minden részszög kiszámítása után ellenőrizd, hogy a legnagyobb háromszög három szöge tényleg $180^\\circ$-ot ad-e!
   - **Egyenesszög próba:** egy egyenes mentén fekvő szomszédos szögek összege pontosan $180^\\circ$!
   - **Teljes szög próba:** egy belső pont (pl. kör középpontja) körüli szögek összege $360^\\circ$!
4. **Helyes szögjelölés:** a hárombetűs jelölésben ($\\sphericalangle ABC$) a **középső betű mindig a szög csúcsa**! Ügyelj rá, hogy ne cseréld fel például $\\sphericalangle ABD$-t és $\\sphericalangle ADB$-t!`,
  },
  {
    type: 'tip',
    title: 'Ha elakadsz a c) résznél, nézd meg, melyik adatot NEM használtad még!',
    body: `A felvételi feladatokban szinte soha nincs felesleges adat. Ha megakadsz, fuss végig újra a szövegen: maradt ki egy *„$BD = BC$”*, egy *„$CD$ szögfelező”*, egy *„$e \\parallel f$”* vagy egy *„$O$ a kör középpontja”* feltétel? Szinte biztosan pontosan az a hiányzó láncszem a következő lépéshez!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Lépésrend:** jelöld be az egyenlő szakaszokat, párhuzamosokat és derékszögeket, indulj a legtöbb adatot tartalmazó háromszögből, és láncreakcióban haladj tovább!`,
      `**Külső szög tétele:** $\\gamma' = \\alpha + \\beta$ — egy csapásra összeköti a belső és a csatlakozó külső háromszöget.`,
      `**Egyenlő szárú háromszög:** mindig az egyenlő szárakkal **szemközti** szögek egyenlők (figyelj az elforgatott ábrákra!).`,
      `**Párhuzamosok (Z, F, U) és segédvonal:** Z-alak (váltó) és F-alak (egyállású) egyenlő, U-alak (társszög) $180^\\circ$; töréspontokon át húzz **segédpárhuzamost**!`,
      `**Szögfelező és merőleges:** a szögfelező $\\frac{\\gamma}{2}$-re oszt, a merőleges $90^\\circ$-os derékszögű háromszöget ad; a köztük lévő szög $\\frac{\\lvert \\alpha - \\beta \\rvert}{2}$.`,
      `**Kör és sokszögek:** körben minden sugár egyenlő (rejtett egyenlő szárú háromszögek!), Thalész-körben az átmérővel szemközti szög $90^\\circ$; négyzet + szabályos háromszögnél a közös oldal új egyenlő szárú háromszögeket hoz létre.`,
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
        question: `Egy $O$ középpontú körben az $AB$ szakasz átmérő, a $C$ pont pedig a körvonalon van. Ha $\\sphericalangle CAB = 58^\\circ$, hány fokos a $\\sphericalangle BOC$ szög?`,
        options: ['$58^\\circ$', '$64^\\circ$', '$116^\\circ$'],
        correct: 2,
        feedback: `Mivel $OA = OC = r$, az $\\triangle OAC$ egyenlő szárú, tehát $\\sphericalangle OCA = 58^\\circ$. A $\\sphericalangle BOC$ az $\\triangle OAC$ külső szöge $O$-nál, így $\\sphericalangle BOC = 58^\\circ + 58^\\circ = \\mathbf{116^\\circ}$.`,
      },
      {
        question: `Egy $ABCD$ négyzet belsejébe az $AB$ oldal fölé megrajzoljuk az $\\triangle ABE$ szabályos háromszöget. Hány fokos az $\\sphericalangle ADE$ szög?`,
        options: ['$60^\\circ$', '$75^\\circ$', '$80^\\circ$'],
        correct: 1,
        feedback: `$\\sphericalangle DAE = 90^\\circ - 60^\\circ = 30^\\circ$. Mivel $AD = AB = AE$, az $\\triangle ADE$ egyenlő szárú, így $\\sphericalangle ADE = \\frac{180^\\circ - 30^\\circ}{2} = \\mathbf{75^\\circ}$.`,
      },
      {
        question: `Egy $O$ csúcsú szög szárai között $OA = AB = BC$ szakaszok haladnak (váltakozva a két száron). Ha $\\sphericalangle BCA = 44^\\circ$, hány fokos az $O$-nál lévő szög?`,
        options: ['$11^\\circ$', '$22^\\circ$', '$44^\\circ$'],
        correct: 1,
        feedback: `Legyen $\\sphericalangle AOB = x$. $OA = AB$ miatt $\\sphericalangle OBA = x$, így a külső szög $\\sphericalangle BAC = 2x$. $AB = BC$ miatt $\\sphericalangle BCA = 2x = 44^\\circ \\implies x = \\mathbf{22^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: 14 lépésről lépésre megoldott feladat (láncolt egyenlő szárúak, Z/F/U-szögek, szögfelező és magasság, kör és Thalész-tétel, négyzetbe írt szabályos háromszög, egyenletes szögszámítás) és pontozott 8. osztályos 7. feladatok.`,
  },
];
