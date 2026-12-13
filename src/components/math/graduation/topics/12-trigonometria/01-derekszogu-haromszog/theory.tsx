import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ComplementaryAnglesFigure,
  DoubleRightTriangleFigure,
  ElevationDepressionFigure,
  RightTriangleSidesFigure,
  SpatialInclinationFigure,
  SpecialAnglesFigure,
  SymmetricDecompFigure,
  TrigRatiosFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const derekszoguHaromszogTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **derékszögű háromszög szögfüggvényei** (szinusz, koszinusz, tangens) a középszintű érettségi geometriai feladatainak egyik legbiztosabb pontforrásai. Az I. részben rendszeresen kérdeznek **oldalarányból történő szögfüggvény-felírást**, **nevezetes szögek ($30^\\circ, 45^\\circ, 60^\\circ$) pontos értékeit**, **oldal- vagy szögszámítást** számológéppel, illetve **emelkedési és lejtési szögre** épülő rövid szöveges feladatokat. A II. részben szinte mindig megjelenik egy derékszögű háromszög egyenlő szárú háromszög, rombusz, húrtrapéz, kör húrja vagy gyakorlati (tető, létra, lejtő) feladat részeként.`,
    typicalTasks: [
      'Egy derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$. Add meg a kisebbik hegyesszög szinuszát, koszinuszát és tangensét, majd számítsd ki a szög nagyságát!',
      'Egy $5\\text{ m}$ hosszú létra $68^\\circ$-os szöget zár be a vízszintes talajjal. Milyen magasra ér fel a falon, és milyen messze van az alja a faltól?',
      'Egy $40\\text{ m}$ magas torony tetejéről egy autó $24^\\circ$-os lejtési szögben látszik. Milyen messze van az autó a torony aljától?',
      'Egy $10\\text{ cm}$ sugarú körben egy húrhoz $72^\\circ$-os középponti szög tartozik. Számítsd ki a húr hosszát és a kör középpontjától mért távolságát!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű szögfüggvény-rutin alapvető munkaeszközzé válik **összetett síkbeli és térbeli feladatokban**. Gyakoriak a **két közös befogójú derékszögű háromszögből** felírt egyenletrendszerek (pl. torony vagy hegy magasságának közvetett mérése két mérőpontból), a **szabályos sokszögek** és **érintő–szelő** konfigurációk, valamint a **térgeometriai hajlásszögek** (gúla oldalélének és oldallapjának hajlásszöge az alaplaphoz, téglatest testátlójának hajlásszöge, forgáskúp alkotójának hajlásszöge).`,
    typicalTasks: [
      'Egy egyenes út mentén két, egymástól $50\\text{ m}$-re lévő pontból egy torony csúcsát $32^\\circ$-os, illetve $48^\\circ$-os emelkedési szögben látjuk. Milyen magas a torony?',
      'Egy szabályos négyoldalú gúla alapéle $12\\text{ cm}$, magassága $8\\text{ cm}$. Határozd meg az oldalél és az oldallap alaplappal bezárt hajlásszögét!',
      'Egy téglatest élei $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Mekkora szöget zár be a testátló az alaplappal, és mekkorát a legnagyobb oldallappal?',
      'Igazold, hogy egy hegyesszögű derékszögű háromszögben adott $\\operatorname{tg}\\alpha = \\frac{3}{4}$ érték esetén $\\sin\\alpha$ és $\\cos\\alpha$ számológép nélkül is pontosan meghatározható!',
    ],
  },
  {
    type: 'text',
    body: `A **trigonometria** (szó szerint „háromszögmérés”) hidat épít az oldalak hossza és a szögek nagysága közé. A Pitagorasz-tétellel csak oldalakból tudunk oldalt számolni; a szögfüggvények segítségével viszont már **egyetlen oldal és egy hegyesszög** ismeretében meghatározhatjuk a derékszögű háromszög összes többi oldalát, illetve **két oldalból** kiszámíthatjuk a hegyesszögeket is.`,
  },

  // ── 1. Derékszögű háromszög oldalai és szögei ────────────────
  { type: 'section', title: 'Derékszögű háromszög oldalai és szögei' },
  {
    type: 'definition',
    term: 'Átfogó, szemközti és szomszédos befogó',
    body: `Egy derékszögű háromszögben a $90^\\circ$-os szöggel szemközti (mindig leghosszabb) oldal az **átfogó** ($c$), a derékszöget közrefogó két oldal pedig a **befogók** ($a$ és $b$). Egy kiválasztott $\\alpha$ hegyesszöghöz képest:
- a vele **szemben** fekvő befogó a **szemközti befogó** ($a$),
- a mellette (a csúcsánál) fekvő befogó a **szomszédos befogó** ($b$).`,
  },
  {
    type: 'rule',
    title: 'Alaptulajdonságok derékszögű háromszögben',
    body: `Ha a háromszög $C$ csúcsánál van a derékszög ($\\gamma = 90^\\circ$), akkor:
1. **A két hegyesszög pótszöge egymásnak:** $\\alpha + \\beta = 90^\\circ$, vagyis $\\beta = 90^\\circ - \\alpha$ (és $0^\\circ < \\alpha, \\beta < 90^\\circ$).
2. **Pitagorasz-tétel:** $a^2 + b^2 = c^2$, ahonnan bármely befogó kisebb az átfogónál ($a < c$ és $b < c$).
3. **Szerepcsere a másik hegyesszögnél:** Ami $\\alpha$-hoz képest szemközti befogó ($a$), az $\\beta$-hoz képest már **szomszédos** befogó — az átfogó ($c$) viszont mindig ugyanaz marad!`,
  },
  {
    type: 'figure',
    figure: <RightTriangleSidesFigure />,
    caption: 'Az α hegyesszöghöz képest megkülönböztetjük a szemközti (a) és a szomszédos (b) befogót, míg az átfogó (c) mindig a 90°-os szöggel szemben fekszik.',
  },
  {
    type: 'tip',
    title: 'Mindig jelöld be a derékszöget és a vizsgált szöget',
    body: `Mielőtt bármelyik szögfüggvényt felírnád, az ábrán először keresd meg a $90^\\circ$-os szöget — az azzal szemközti oldal biztosan az **átfogó** ($c$). Utána tedd az ujjad a vizsgált $\\alpha$ szögre: amelyik befogó „nem ér hozzá” $\\alpha$-hoz, az a **szemközti**, amelyik belőle indul, az a **szomszédos** befogó.`,
  },

  // ── 2. Szinusz, koszinusz és tangens definíciója ─────────────
  { type: 'section', title: 'Szinusz, koszinusz és tangens definíciója' },
  {
    type: 'definition',
    term: 'Hegyesszög szinusza, koszinusza és tangense',
    body: `Egy derékszögű háromszög $\\alpha$ hegyesszögének ($0^\\circ < \\alpha < 90^\\circ$) három alapszögfüggvényét a megfelelő oldalak hányadosaként definiáljuk:
$$
\\sin\\alpha = \\frac{\\text{szemközti befogó}}{\\text{átfogó}} = \\frac{a}{c}, \\qquad
\\cos\\alpha = \\frac{\\text{szomszédos befogó}}{\\text{átfogó}} = \\frac{b}{c}, \\qquad
\\operatorname{tg}\\alpha = \\frac{\\text{szemközti befogó}}{\\text{szomszédos befogó}} = \\frac{a}{b}.
$$
*(A kotangens ritkábban szerepel, definíciója $\\operatorname{ctg}\\alpha = \\frac{b}{a} = \\frac{1}{\\operatorname{tg}\\alpha}$.)*`,
  },
  {
    type: 'rule',
    title: 'Miért függetlenek az oldalarányok a háromszög méretétől?',
    body: `Ha két derékszögű háromszög egyik hegyesszöge megegyezik ($\\alpha$), akkor mindhárom szögük egyenlő ($\\alpha, 90^\\circ - \\alpha, 90^\\circ$), így a két háromszög **hasonló**. Hasonló háromszögek megfelelő oldalainak aránya állandó, ezért $\\sin\\alpha$, $\\cos\\alpha$ és $\\operatorname{tg}\\alpha$ **kizárólag az $\\alpha$ szög nagyságától függ**!

**Értékkészlet hegyesszögekre ($0^\\circ < \\alpha < 90^\\circ$):**
- Mivel $0 < a < c$ és $0 < b < c$, mindig teljesül: $0 < \\sin\\alpha < 1$ és $0 < \\cos\\alpha < 1$.
- A tangens bármely pozitív számot felvehet: $\\operatorname{tg}\\alpha > 0$ (ha $a > b$, azaz $\\alpha > 45^\\circ$, akkor $\\operatorname{tg}\\alpha > 1$).
- Ahogy $\\alpha$ nő $0^\\circ$-tól $90^\\circ$-ig, $\\sin\\alpha$ és $\\operatorname{tg}\\alpha$ **szigorúan nő**, míg $\\cos\\alpha$ **szigorúan csökken**.`,
  },
  {
    type: 'figure',
    figure: <TrigRatiosFigure />,
    caption: 'A közös α szögű derékszögű háromszögek hasonlósága miatt a megfelelő oldalak hányadosa (sin α, cos α, tg α) független a háromszög méretétől.',
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: sin és cos soha nem lehet 1-nél nagyobb',
    body: `Ha számolás közben $\\sin\\alpha = 1{,}25$ vagy $\\cos\\alpha = 1{,}4$ adódik, biztosan **felcserélted a számlálót és a nevezőt** (a befogót osztottad az átfogó helyett fordítva). Hegyesszögnél $\\sin\\alpha$ és $\\cos\\alpha$ mindig $0$ és $1$ közé esik, míg $\\operatorname{tg}\\alpha$ lehet $1$-nél nagyobb is!`,
  },

  // ── 3. Nevezetes hegyesszögek pontos szögfüggvény-értékei ────
  { type: 'section', title: 'Nevezetes hegyesszögek pontos szögfüggvény-értékei' },
  {
    type: 'rule',
    title: 'A 30°, 45° és 60° pontos értékei',
    body: `A $45^\\circ - 45^\\circ - 90^\\circ$-os háromszög egy $1$ oldalú **négyzet fele** (oldalai $1, 1, \\sqrt{2}$), a $30^\\circ - 60^\\circ - 90^\\circ$-os háromszög pedig egy $2$ oldalú **szabályos háromszög fele** (oldalai $1, \\sqrt{3}, 2$). Ezekből azonnal adódik a nevezetes szögek táblázata:

| Szög ($\\alpha$) | $\\sin\\alpha$ | $\\cos\\alpha$ | $\\operatorname{tg}\\alpha$ |
| --- | --- | --- | --- |
| $30^\\circ$ | $\\dfrac{1}{2}$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$ |
| $45^\\circ$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $1$ |
| $60^\\circ$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{1}{2}$ | $\\sqrt{3}$ |`,
  },
  {
    type: 'figure',
    figure: <SpecialAnglesFigure />,
    caption: 'A két nevezetes derékszögű háromszög: a négyzet fele (45°) és a szabályos háromszög fele (30° és 60°).',
  },
  {
    type: 'tip',
    title: 'Megjegyzési trükk: a gyök-számláló sorozat',
    body: `A szinusz értékei $30^\\circ, 45^\\circ, 60^\\circ$-ra egyszerű mintát követnek:
$$
\\sin 30^\\circ = \\frac{\\sqrt{1}}{2} = \\frac{1}{2}, \\qquad
\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}, \\qquad
\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}.
$$
A koszinusz sora ugyanez **visszafelé** ($\\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{1}}{2}$), a tangens pedig egyszerűen a szinusz osztva a koszinusszal. A **Függvénytáblázatban** is megtalálod, de a $30^\\circ, 45^\\circ, 60^\\circ$ értékeket fejből is érdemes tudni!`,
  },

  // ── 4. Pótszögek és a szögfüggvények közötti alapösszefüggések ─
  { type: 'section', title: 'Pótszögek és a szögfüggvények közötti alapösszefüggések' },
  {
    type: 'rule',
    title: 'Pótszögek összefüggései',
    body: `Mivel egy derékszögű háromszög másik hegyesszöge $\\beta = 90^\\circ - \\alpha$, és az $\\alpha$-val szemközti $a$ oldal éppen $\\beta$-nak a szomszédos befogója (és fordítva):
$$
\\sin(90^\\circ - \\alpha) = \\cos\\alpha, \\qquad
\\cos(90^\\circ - \\alpha) = \\sin\\alpha, \\qquad
\\operatorname{tg}(90^\\circ - \\alpha) = \\frac{1}{\\operatorname{tg}\\alpha}.
$$
Például $\\sin 20^\\circ = \\cos 70^\\circ$, $\\cos 35^\\circ = \\sin 55^\\circ$, illetve $\\operatorname{tg} 30^\\circ \\cdot \\operatorname{tg} 60^\\circ = 1$.`,
  },
  {
    type: 'rule',
    title: 'Pitagorasz-azonosság és a tangens hányadosképlete',
    body: `Osszuk el a Pitagorasz-tétel $a^2 + b^2 = c^2$ egyenletét $c^2$-tel! Ekkor $\\left(\\frac{a}{c}\\right)^2 + \\left(\\frac{b}{c}\\right)^2 = 1$, vagyis minden $\\alpha$ hegyesszögre teljesül a trigonometria legfontosabb azonossága:
$$
\\sin^2\\alpha + \\cos^2\\alpha = 1.
$$
Továbbá a szinusz és a koszinusz hányadosa éppen a tangens:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}.
$$
**Alkalmazás:** Ha egy $\\alpha$ hegyesszögnek ismerjük **bármelyik egy** szögfüggvényét (pl. $\\sin\\alpha = \\frac{5}{13}$), akkor a többi pontosan kiszámítható: $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\frac{12}{13}$ és $\\operatorname{tg}\\alpha = \\frac{5}{12}$. (Hegyesszögnél minden szögfüggvény pozitív, így a gyök előtt mindig $+$ áll.)`,
  },
  {
    type: 'figure',
    figure: <ComplementaryAnglesFigure />,
    caption: 'A derékszögű háromszög két hegyesszöge (α és 90° − α) pótszögek; a Pitagorasz-tétel c²-tel való elosztása adja a sin²α + cos²α = 1 azonosságot.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög befogói $a = 8\\text{ cm}$ és $b = 15\\text{ cm}$, átfogója $c = 17\\text{ cm}$. Mennyi az $a$ oldallal szemközti $\\alpha$ szög koszinusza?`,
        options: ['$\\frac{8}{17}$', '$\\frac{15}{17}$', '$\\frac{8}{15}$', '$\\frac{17}{15}$'],
        correct: 1,
        feedback: `A koszinusz a szomszédos befogó és az átfogó hányadosa: $\\cos\\alpha = \\frac{b}{c} = \\frac{15}{17}$.`,
      },
      {
        question: `Melyik kifejezés egyenlő $\\sin 28^\\circ$-kal?`,
        options: ['$\\cos 28^\\circ$', '$\\cos 62^\\circ$', '$\\sin 62^\\circ$', '$\\operatorname{tg} 62^\\circ$'],
        correct: 1,
        feedback: `A pótszögek összefüggése szerint $\\sin 28^\\circ = \\cos(90^\\circ - 28^\\circ) = \\cos 62^\\circ$.`,
      },
      {
        question: `Ha egy $\\alpha$ hegyesszögre $\\cos\\alpha = \\frac{3}{5}$, akkor mennyi $\\operatorname{tg}\\alpha$?`,
        options: ['$\\frac{3}{4}$', '$\\frac{4}{5}$', '$\\frac{4}{3}$', '$\\frac{5}{4}$'],
        correct: 2,
        feedback: `$\\sin\\alpha = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$, innen $\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{4/5}{3/5} = \\frac{4}{3}$.`,
      },
    ],
  },

  // ── 5. Oldalak kiszámítása szögfüggvényekkel ─────────────────
  { type: 'section', title: 'Oldalak kiszámítása szögfüggvényekkel' },
  {
    type: 'rule',
    title: 'Melyik szögfüggvényt válasszuk? (3 lépéses recept)',
    body: `Ha adott egy derékszögű háromszögben egy hegyesszög ($\\alpha$) és egy oldal, és egy másik oldalt keresünk:
1. **Nevezd meg** az adott és a keresett oldalt $\\alpha$-hoz képest (szemközti, szomszédos vagy átfogó).
2. **Válaszd ki** azt az egyetlen szögfüggvényt, amelyben ez a két oldal szerepel:
   - szemközti és átfogó $\\longrightarrow \\sin\\alpha$,
   - szomszédos és átfogó $\\longrightarrow \\cos\\alpha$,
   - szemközti és szomszédos $\\longrightarrow \\operatorname{tg}\\alpha$.
3. **Írd fel az egyenletet és rendezd** a keresett oldalra:
   - Ha a keresett oldal a **számlálóban** van, **szorzol**: pl. $\\sin\\alpha = \\frac{a}{c} \\implies a = c \\cdot \\sin\\alpha$.
   - Ha a keresett oldal a **nevezőben** van, **osztasz**: pl. $\\sin\\alpha = \\frac{a}{c} \\implies c = \\frac{a}{\\sin\\alpha}$.`,
  },
  {
    type: 'tip',
    title: 'Ne fejből találgass szorzást vagy osztást!',
    body: `Mindig írd le az eredeti törtet (pl. $\\cos 35^\\circ = \\frac{12}{c}$), és egyetlen algebrai lépéssel rendezd át ($c = \\frac{12}{\\cos 35^\\circ}$)! Így elkerülöd a leggyakoribb hibát, és a kapott eredményt azonnal ellenőrizheted is: az átfogónak mindig **nagyobbnak** kell lennie mindkét befogónál.`,
  },

  // ── 6. Szögek meghatározása számológéppel ────────────────────
  { type: 'section', title: 'Szögek meghatározása számológéppel' },
  {
    type: 'rule',
    title: 'Inverz szögfüggvények és a számológép helyes használata',
    body: `Ha két oldal adott, először kiszámítjuk a megfelelő szögfüggvény értékét (pl. $\\operatorname{tg}\\alpha = \\frac{7}{10} = 0{,}7$), majd a számológép **inverz függvényével** megkapjuk magát a szöget:
- $\\sin\\alpha = y \\implies \\alpha = \\sin^{-1}(y)$ (más néven $\\arcsin y$, billentyű: **SHIFT** + **sin**),
- $\\cos\\alpha = y \\implies \\alpha = \\cos^{-1}(y)$ (más néven $\\arccos y$, billentyű: **SHIFT** + **cos**),
- $\\operatorname{tg}\\alpha = y \\implies \\alpha = \\operatorname{tg}^{-1}(y)$ (más néven $\\operatorname{arctg} y$, billentyű: **SHIFT** + **tan**).

**Fok és perc átszámítása:** $1^\\circ = 60'$ (hatvan szögperc). Ha a kijelzőn például $34{,}992^\\circ$ jelenik meg, a tizedesrész percekben: $0{,}992 \\cdot 60' \\approx 59{,}5' \\approx 60'$, vagyis $\\alpha \\approx 35^\\circ 0'$. A legtöbb tudományos számológépen a **° ' "** (DMS) gomb ezt egyetlen gombnyomással átváltja.`,
  },
  {
    type: 'tip',
    title: 'Érettségi előtt mindig ellenőrizd a DEG módot!',
    body: `A számológép kijelzőjének tetején egy apró **D** vagy **DEG** feliratnak kell látszania (nem **R / RAD** és nem **G / GRAD**)! Gyors teszt: üsd be, hogy $\\sin(30)$. Ha pontosan $0{,}5$-öt ad, jó módban vagy; ha $-0{,}988...$-ot, akkor radián (RAD) módban van a gép — azonnal állítsd át DEG-re!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög átfogója $c = 20\\text{ cm}$, egyik hegyesszöge $\\alpha = 30^\\circ$. Mekkora az $\\alpha$-val szemközti befogó?`,
        options: ['$10\\text{ cm}$', '$10\\sqrt{3}\\text{ cm}$', '$40\\text{ cm}$', '$20\\sqrt{2}\\text{ cm}$'],
        correct: 0,
        feedback: `$a = c \\cdot \\sin 30^\\circ = 20 \\cdot \\frac{1}{2} = 10\\text{ cm}$.`,
      },
      {
        question: `Egy derékszögű háromszögben $\\cos\\alpha = \\frac{b}{c}$, ahol $b = 12\\text{ cm}$ és $\\alpha = 60^\\circ$. Mekkora a $c$ átfogó?`,
        options: ['$6\\text{ cm}$', '$6\\sqrt{3}\\text{ cm}$', '$24\\text{ cm}$', '$12\\sqrt{3}\\text{ cm}$'],
        correct: 2,
        feedback: `$c = \\frac{b}{\\cos 60^\\circ} = \\frac{12}{0{,}5} = 24\\text{ cm}$.`,
      },
      {
        question: `Mennyi $23{,}25^\\circ$ fok–perc alakban?`,
        options: ['$23^\\circ 25\'$', '$23^\\circ 15\'$', '$23^\\circ 40\'$', '$23^\\circ 30\'$'],
        correct: 1,
        feedback: `$0{,}25^\\circ = 0{,}25 \\cdot 60' = 15'$, tehát $23{,}25^\\circ = 23^\\circ 15'$.`,
      },
    ],
  },

  // ── 7. Emelkedési szög, lejtési szög és lejtő meredeksége ────
  { type: 'section', title: 'Emelkedési szög, lejtési szög és lejtő meredeksége' },
  {
    type: 'definition',
    term: 'Emelkedési szög és lejtési szög',
    body: `Ha egy megfigyelő a szemmagasságán átmenő **vízszintes** egyenestől:
- **felfelé** tekint egy magasabban lévő pontra, a vízszintes és a látósugár által bezárt hegyesszög az **emelkedési szög** ($\\alpha$).
- **lefelé** tekint egy alacsonyabban lévő pontra, a vízszintes és a látósugár által bezárt hegyesszög a **lejtési szög** ($\\beta$).

Mivel a megfigyelőnél és a megfigyelt pontnál húzott két vízszintes egyenes párhuzamos, a látósugár mint szelő által alkotott **váltószögek** egyenlők: az $A$-ból $B$-hez mért emelkedési szög mindig egyenlő a $B$-ből $A$-hoz mért lejtési szöggel ($\\alpha = \\beta$).`,
  },
  {
    type: 'rule',
    title: 'Lejtő vagy út meredeksége (emelkedése) százalékban',
    body: `A közlekedési táblákon (pl. „12%-os emelkedő”) az út **meredeksége** a függőleges szintkülönbség ($h$) és a **vízszintes** távolság ($d$) aránya százalékban kifejezve — vagyis pontosan a hajlásszög **tangense** százszorozva:
$$
p\\% = \\frac{h}{d} \\cdot 100\\% = \\operatorname{tg}\\alpha \\cdot 100\\%.
$$
Például egy $10\\%$-os emelkedő azt jelenti, hogy $100\\text{ m}$ vízszintes haladás közben $10\\text{ m}$-t emelkedik az út, azaz $\\operatorname{tg}\\alpha = 0{,}10 \\implies \\alpha \\approx 5{,}71^\\circ$.`,
  },
  {
    type: 'figure',
    figure: <ElevationDepressionFigure />,
    caption: 'Mind az emelkedési (α), mind a lejtési (β) szöget a vízszinteshez mérjük; váltószögek miatt α = β. A lejtő százalékos meredeksége p% = (h/d)·100% = tg α · 100%.',
  },
  {
    type: 'tip',
    title: 'Figyelj a megfigyelő szemmagasságára!',
    body: `Szöveges feladatokban mindig olvasd el, megadták-e a megfigyelő (vagy a mérőműszer) magasságát (pl. $1{,}6\\text{ m}$)! Ha igen, akkor a derékszögű háromszög függőleges befogója csak a szemmagasság **fölötti** rész ($h - 1{,}6\\text{ m}$), ezért a végén hozzá kell adni a szemmagasságot a teljes magassághoz.`,
  },

  // ── 8. Síkidomok felbontása derékszögű háromszögekre ─────────
  { type: 'section', title: 'Síkidomok felbontása derékszögű háromszögekre' },
  {
    type: 'rule',
    title: 'Négy klasszikus síkidom derékszögű felbontása',
    body: `Sok olyan alakzatban is használhatjuk a hegyesszögek szögfüggvényeit, amely elsőre nem derékszögű háromszög — elég behúzni a megfelelő magasságot vagy szimmetriatengelyt:

| Síkidom | Felbontás | Hasznos összefüggések |
| --- | --- | --- |
| **Egyenlő szárú háromszög** (alap $c$, szár $a$, csúcsszög $\\gamma$) | Alaphoz tartozó $m_c$ magasság két egybevágó derékszögű háromszögre vágja | $\\sin\\frac{\\gamma}{2} = \\frac{c/2}{a}$, $\\cos\\frac{\\gamma}{2} = \\frac{m_c}{a}$ |
| **Kör húrja** (sugár $r$, húr $h$, középponti szög $\\varphi$) | A középpontból a húrra bocsátott $d$ merőleges felezi a húrt és a szöget | $\\sin\\frac{\\varphi}{2} = \\frac{h/2}{r}$, $\\cos\\frac{\\varphi}{2} = \\frac{d}{r}$ |
| **Rombusz** (oldal $a$, átlók $e, f$, szög $\\alpha$) | Az átlók merőlegesen felezik egymást és a szögeket | $\\sin\\frac{\\alpha}{2} = \\frac{f/2}{a}$, $\\cos\\frac{\\alpha}{2} = \\frac{e/2}{a}$, $m = a\\sin\\alpha$ |
| **Húrtrapéz** (alapok $a > c$, szár $b$, alapon fekvő szög $\\alpha$) | A két magasság levág két egybevágó derékszögű háromszöget | $\\cos\\alpha = \\frac{(a-c)/2}{b}$, $\\sin\\alpha = \\frac{m}{b}$ |`,
  },
  {
    type: 'figure',
    figure: <SymmetricDecompFigure />,
    caption: 'Balra: a kör középpontjából a húrra bocsátott merőleges felezi a húrt és a középponti szöget. Jobbra: a húrtrapéz két magassága két egybevágó derékszögű háromszöget vág le.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy egyenes hegyi út $15\\%$-os emelkedésű. Melyik egyenlet adja meg az út vízszintessel bezárt $\\alpha$ hajlásszögét?`,
        options: ['$\\sin\\alpha = 0{,}15$', '$\\cos\\alpha = 0{,}15$', '$\\operatorname{tg}\\alpha = 0{,}15$', '$\\operatorname{tg}\\alpha = 15$'],
        correct: 2,
        feedback: `A százalékos meredekség definíció szerint $\\operatorname{tg}\\alpha \\cdot 100\\% = 15\\%$, innen $\\operatorname{tg}\\alpha = 0{,}15$.`,
      },
      {
        question: `Egy $12\\text{ cm}$ sugarú körben egy húrhoz $60^\\circ$-os középponti szög tartozik. Milyen hosszú a húr?`,
        options: ['$6\\text{ cm}$', '$12\\text{ cm}$', '$12\\sqrt{3}\\text{ cm}$', '$6\\sqrt{2}\\text{ cm}$'],
        correct: 1,
        feedback: `A fél húr $\\frac{h}{2} = r \\cdot \\sin 30^\\circ = 12 \\cdot \\frac{1}{2} = 6\\text{ cm}$, tehát a teljes húr $h = 12\\text{ cm}$ (szabályos háromszög keletkezik).`,
      },
      {
        question: `Egy rombusz oldala $10\\text{ cm}$, egyik hegyesszöge $30^\\circ$. Mekkora a rombusz magassága ($m$)?`,
        options: ['$5\\text{ cm}$', '$5\\sqrt{3}\\text{ cm}$', '$10\\sqrt{3}\\text{ cm}$', '$20\\text{ cm}$'],
        correct: 0,
        feedback: `A magasság a $30^\\circ$-os szöggel szemközti befogó a $10\\text{ cm}$ átfogójú derékszögű háromszögben: $m = 10 \\cdot \\sin 30^\\circ = 5\\text{ cm}$.`,
      },
    ],
  },

  // ── 9. EMELT: Közvetett mérések és összetett síkbeli alkalmazások ─
  { type: 'section', levels: EMELT, title: 'Közvetett mérések és összetett síkbeli alkalmazások' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két közös befogójú derékszögű háromszög rendszere',
    body: `Gyakori emelt szintű feladat, hogy egy nehezen megközelíthető objektum (torony, hegycsúcs, folyó túlsó partja) $h$ magasságát vagy $x$ távolságát két mérőpontból ($A$ és $B$, távolságuk $AB = d$) mért $\\alpha$ és $\\beta$ ($\\alpha < \\beta$) emelkedési szögből kell meghatározni.

A közös $CT = h$ magasságra két derékszögű háromszögben ($BTC$ és $ATC$) írjuk fel a tangenst:
$$
\\operatorname{tg}\\beta = \\frac{h}{x} \\implies x = \\frac{h}{\\operatorname{tg}\\beta}, \\qquad
\\operatorname{tg}\\alpha = \\frac{h}{d + x} \\implies d + x = \\frac{h}{\\operatorname{tg}\\alpha}.
$$
A két egyenletből $x$-et kiküszöbölve:
$$
d = h\\left(\\frac{1}{\\operatorname{tg}\\alpha} - \\frac{1}{\\operatorname{tg}\\beta}\\right)
\\quad \\Longrightarrow \\quad
h = \\frac{d}{\\dfrac{1}{\\operatorname{tg}\\alpha} - \\dfrac{1}{\\operatorname{tg}\\beta}}
= \\frac{d \\cdot \\operatorname{tg}\\alpha \\cdot \\operatorname{tg}\\beta}{\\operatorname{tg}\\beta - \\operatorname{tg}\\alpha}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DoubleRightTriangleFigure />,
    caption: 'Két mérőpontból (A és B) felírt tangensegyenletekből a közös h magasság és az ismeretlen x távolság egyaránt meghatározható.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindig pontos képlettel dolgozz a legutolsó lépésig!',
    body: `Két háromszögből álló rendszernél **soha ne kerekíts közben** (pl. ne írd be, hogy $\\operatorname{tg} 32^\\circ \\approx 0{,}62$)! Fejezd ki $h$-t szimbolikusan ($h = \\frac{d \\cdot \\operatorname{tg}\\alpha \\cdot \\operatorname{tg}\\beta}{\\operatorname{tg}\\beta - \\operatorname{tg}\\alpha}$), és csak a legvégén add be egyetlen kifejezésként a számológépbe — különben a nevezőbeli kivonás miatt akár több százalékos kerekítési hiba is keletkezhet.`,
  },

  // ── 10. EMELT: Térbeli hajlásszögek és derékszögű háromszögek ─
  { type: 'section', levels: EMELT, title: 'Térbeli hajlásszögek és derékszögű háromszögek a térben' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Egyenes és sík, valamint két sík hajlásszöge',
    body: `Térgeometriai feladatokban minden hajlásszöget egy ügyesen kiválasztott **síkmetszetben** keletkező derékszögű háromszögben számolunk ki:
1. **Egyenes és sík hajlásszöge:** az egyenes és a síkra bocsátott **merőleges vetülete** által bezárt hegyesszög. (Húzz merőlegest az egyenes egy pontjából a síkra — ez lesz a szemközti befogó!)
2. **Két sík hajlásszöge (lapszög):** a két sík metszésvonalának egy pontjában mindkét síkban állított **metszésvonalra merőleges** egyenesek hajlásszöge.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tipikus térbeli derékszögű háromszögek',
    body: `| Test | Keresett hajlásszög | Derékszögű háromszög oldalai | Képlet |
| --- | --- | --- | --- |
| **Szabályos négyoldalú gúla** (alapéle $a$, magassága $m$) | Oldalél ($b$) és alaplap szöge ($\\alpha$) | Befogók: $m$ és az alap félátlója $\\frac{a\\sqrt{2}}{2}$; átfogó: $b$ | $\\operatorname{tg}\\alpha = \\dfrac{m}{a\\sqrt{2}/2}$ |
| **Szabályos négyoldalú gúla** | Oldallap és alaplap szöge ($\\beta$) | Befogók: $m$ és az alapél fele $\\frac{a}{2}$; átfogó: oldallap magassága $m_o$ | $\\operatorname{tg}\\beta = \\dfrac{m}{a/2}$ |
| **Téglatest** (élei $a, b, c$) | Testátló ($D$) és az $a \\times b$ alaplap szöge ($\\gamma$) | Befogók: $c$ és az alaplap átlója $d = \\sqrt{a^2 + b^2}$; átfogó: $D$ | $\\operatorname{tg}\\gamma = \\dfrac{c}{\\sqrt{a^2 + b^2}}$ |
| **Egyenes körkúp** (sugár $r$, magasság $m$, alkotó $a$) | Alkotó és alaplap szöge ($\\alpha$) | Befogók: $m$ és $r$; átfogó: $a$ | $\\operatorname{tg}\\alpha = \\dfrac{m}{r}$, $\\cos\\alpha = \\dfrac{r}{a}$ |`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SpatialInclinationFigure />,
    caption: 'Szabályos négyoldalú gúlában az oldalél hajlásszöge (α, a △SOA-ban) mindig kisebb, mint az oldallap hajlásszöge (β, a △SOF-ben), mert a félátló hosszabb a fél alapélnél.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindig rajzold ki külön síkban a kiemelt derékszögű háromszöget!',
    body: `A perspektivikus térbeli ábrán a derékszögek gyakran nem látszanak $90^\\circ$-osnak. Miután azonosítottad a térbeli derékszögű háromszöget (pl. $SOA$ vagy $SOF$), **rajzold ki mellé síkban**, írd fel rá a csúcsokat és az ismert oldalakat — így a számítás már ugyanolyan egyszerű lesz, mint síkgeometriában!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy szabályos négyoldalú gúla alapéle $a = 10\\text{ cm}$, magassága $m = 5\\text{ cm}$. Mekkora az **oldallap** alaplappal bezárt hajlásszöge?`,
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$35{,}3^\\circ$'],
        correct: 1,
        feedback: `Az oldallap hajlásszögéhez tartozó $\\triangle SOF$ háromszög befogói $m = 5\\text{ cm}$ és $\\frac{a}{2} = 5\\text{ cm}$, így $\\operatorname{tg}\\beta = \\frac{5}{5} = 1 \\implies \\beta = 45^\\circ$.`,
      },
      {
        question: `Egy szabályos négyoldalú gúlában melyik igaz mindig az oldalél ($\\alpha$) és az oldallap ($\\beta$) alaplappal bezárt hajlásszögére?`,
        options: ['$\\alpha > \\beta$', '$\\alpha = \\beta$', '$\\alpha < \\beta$', 'Az alapél hosszától függ'],
        correct: 2,
        feedback: `Mivel $\\operatorname{tg}\\alpha = \\frac{m}{a\\sqrt{2}/2}$ és $\\operatorname{tg}\\beta = \\frac{m}{a/2}$, és $\\frac{a\\sqrt{2}}{2} > \\frac{a}{2}$, ezért $\\operatorname{tg}\\alpha < \\operatorname{tg}\\beta$, tehát hegyesszögekre mindig $\\alpha < \\beta$.`,
      },
      {
        question: `Egy $a$ élű kocka testátlója mekkora $\\gamma$ szöget zár be az alaplappal?`,
        options: ['$\\operatorname{tg}\\gamma = 1$', '$\\operatorname{tg}\\gamma = \\frac{1}{\\sqrt{2}}$', '$\\operatorname{tg}\\gamma = \\sqrt{2}$', '$\\operatorname{tg}\\gamma = \\frac{1}{\\sqrt{3}}$'],
        correct: 1,
        feedback: `A kocka magassága $a$, az alaplap átlója $a\\sqrt{2}$, így $\\operatorname{tg}\\gamma = \\frac{a}{a\\sqrt{2}} = \\frac{1}{\\sqrt{2}}$ ($\\gamma \\approx 35{,}26^\\circ$).`,
      },
      {
        question: `Egy torony csúcsa az $A$ pontból $30^\\circ$-os, a toronyhoz $d$ távolsággal közelebbi $B$ pontból $45^\\circ$-os emelkedési szögben látszik ($A, B, T$ egy egyenesen). Ha a torony magassága $h$, mekkora $d$?`,
        options: ['$h(\\sqrt{3} - 1)$', '$h\\sqrt{3}$', '$h(\\sqrt{3} + 1)$', '$\\frac{h}{\\sqrt{3}}$'],
        correct: 0,
        feedback: `$BT = \\frac{h}{\\operatorname{tg} 45^\\circ} = h$ és $AT = \\frac{h}{\\operatorname{tg} 30^\\circ} = h\\sqrt{3}$, ezért $d = AT - BT = h(\\sqrt{3} - 1)$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Definíciók:** $\\sin\\alpha = \\frac{a}{c}$ (szemközti/átfogó), $\\cos\\alpha = \\frac{b}{c}$ (szomszédos/átfogó), $\\operatorname{tg}\\alpha = \\frac{a}{b}$ (szemközti/szomszédos). Hegyesszögnél $0 < \\sin\\alpha, \\cos\\alpha < 1$.',
      '**Nevezetes szögek:** $30^\\circ$ ($\\sin = \\frac{1}{2}, \\cos = \\frac{\\sqrt{3}}{2}, \\operatorname{tg} = \\frac{\\sqrt{3}}{3}$), $45^\\circ$ ($\\sin = \\cos = \\frac{\\sqrt{2}}{2}, \\operatorname{tg} = 1$), $60^\\circ$ ($\\sin = \\frac{\\sqrt{3}}{2}, \\cos = \\frac{1}{2}, \\operatorname{tg} = \\sqrt{3}$).',
      '**Azonosságok és számológép:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$, $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$; szög keresésekor **DEG** módban $\\sin^{-1}, \\cos^{-1}, \\operatorname{tg}^{-1}$.',
      '**Alkalmazások:** emelkedési és lejtési szög mindig a **vízszinteshez** mért ($\\alpha = \\beta$), meredekség $p\\% = \\operatorname{tg}\\alpha \\cdot 100\\%$; szimmetrikus síkidomokat (húr, rombusz, húrtrapéz) bontsd derékszögű háromszögekre!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** $\\sin, \\cos, \\operatorname{tg}$ definíciója, $30^\\circ / 45^\\circ / 60^\\circ$ pontos értékei, $\\sin^2\\alpha + \\cos^2\\alpha = 1$, pótszögek, emelkedési/lejtési szög, síkidomok felbontása.',
      '**Közvetett mérések:** két közös befogójú derékszögű háromszög tangens-egyenletrendszere ($h = \\frac{d \\cdot \\operatorname{tg}\\alpha \\cdot \\operatorname{tg}\\beta}{\\operatorname{tg}\\beta - \\operatorname{tg}\\alpha}$); köztes kerekítés nélkül, a végén számolj!',
      '**Térbeli hajlásszögek:** egyenes és sík szöge a merőleges vetülettel bezárt szög; két sík hajlásszöge a metszésvonalra merőleges egyenesek szöge.',
      '**Gúla és téglatest:** szabályos négyoldalú gúlában oldalél szöge a félátlóval ($\\frac{a\\sqrt{2}}{2}$), oldallap szöge a fél alapéllel ($\\frac{a}{2}$) adódik ($\\alpha < \\beta$); téglatest testátlójának alaplap-hajlásszöge $\\operatorname{tg}\\gamma = \\frac{c}{\\sqrt{a^2+b^2}}$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
