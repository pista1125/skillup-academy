import type { LessonBlock } from '../../../types';
import {
  GridRotationFigure,
  RotatedAngleFigure,
  RotationalSymmetryFigure,
  RotationPropertiesTriangleFigure,
  SuccessiveRotationFigure,
} from './figures';

/**
 * 8.4 Forgatás – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const forgatasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **forgatás** két jellegzetes szerepben fordul elő: egyrészt a **négyzethálós / szerkesztős feladatokban** ($90^\\circ$-os és $180^\\circ$-os elforgatás adott pont körül), másrészt **szögszámítási és forgásszimmetriai kérdésekben** (ahol a $OP = OP'$ egyenlő szárúság, a $90^\\circ$-os elforgatás merőlegessége, vagy a szabályos sokszögek $\\frac{360^\\circ}{n}$ forgásszöge adja a megoldás kulcsát).`,
    typicalTasks: [
      'Háromszög vagy sokszög elforgatása négyzethálón adott O pont körül +90°-kal, -90°-kal vagy 180°-kal',
      'Forgásszimmetrikus alakzatok és szabályos sokszögek legkisebb forgásszögének kiszámítása',
      'Szögszámítás csúcs körül elforgatott háromszögben vagy négyzetben (OP = OP\' egyenlő szárú háromszög)',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Elforgatott derékszögű háromszög tulajdonságai',
    difficulty: 1,
    basedOn: 'A forgatás fogalma, iránya és tulajdonságai',
    problem: `Az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle CAB = 90^\\circ$, $AB = 6\\text{ cm}$, $AC = 4{,}5\\text{ cm}$, $BC = 7{,}5\\text{ cm}$, és $\\sphericalangle ABC = 37^\\circ$. A háromszöget az $O$ pont körül $+90^\\circ$-kal elforgatjuk az $\\triangle A'B'C'$ háromszögbe.
a) Mekkora az $A'C'$ oldal hossza és a $\\sphericalangle C'A'B'$ szög?
b) Hány fokos az $\\sphericalangle B'C'A'$ szög?
c) Milyen a két háromszög körüljárási iránya, és hány fixpontja van ennek a forgatásnak?`,
    figure: (
      <RotationPropertiesTriangleFigure
        mode="right-triangle-congruence"
        angleDeg={90}
        showAngleLabel
        title="ABC△ +90°-os elforgatása az O pont körül"
        footer="Egybevágósági transzformáció: minden oldal és szög megmarad"
      />
    ),
    steps: [
      {
        text: `**a)** A forgatás **távolság- és szögtartó**, ezért a megfelelő oldalak és szögek egyenlők:
$$A'C' = AC = \\mathbf{4{,}5\\text{ cm}}, \\qquad \\sphericalangle C'A'B' = \\sphericalangle CAB = \\mathbf{90^\\circ}$$`,
      },
      {
        text: `**b)** Az eredeti $\\triangle ABC$ derékszögű háromszögben a két hegyesszög összege $90^\\circ$:
$$\\sphericalangle BCA = 90^\\circ - 37^\\circ = 53^\\circ$$
Szögtartás miatt a képháromszögben is $\\sphericalangle B'C'A' = \\mathbf{53^\\circ}$.`,
      },
      {
        text: `**c)** A forgatás **megtartja a körüljárási irányt** (mindkét háromszögben $A \\to B \\to C$ azonos körüljárású). Mivel $0^\\circ < 90^\\circ < 360^\\circ$, a forgatásnak **egyetlen fixpontja** van: maga az **$O$ forgatási középpont**.`,
      },
    ],
    answer: `a) $A'C' = 4{,}5\\text{ cm}$, $\\sphericalangle C'A'B' = 90^\\circ$; b) $53^\\circ$; c) megegyező körüljárás, $1$ fixpont ($O$).`,
  },
  {
    type: 'example',
    title: 'Háromszög elforgatása négyzethálón -90°-kal',
    difficulty: 1,
    basedOn: 'Forgatás négyzethálón 90°-kal és 180°-kal',
    problem: `Az alábbi négyzethálón az $O$ pont körül forgasd el az $\\triangle ABC$ háromszöget **$-90^\\circ$-kal** (az óramutató járásával megegyező irányba)! Határozd meg, hogyan jutsz el $O$-ból az $A'$, $B'$ és $C'$ képcsúcsokba!`,
    figure: (
      <GridRotationFigure
        cols={10}
        rows={8}
        origin={[4, 4]}
        shape={[
          { x: 5, y: 6, label: 'A' },
          { x: 7, y: 5, label: 'B' },
          { x: 5, y: 4, label: 'C' },
        ]}
        angleDeg={-90}
        showImage={false}
        showStepsForVertex={0}
        title="Forgasd el az ABC△-et -90°-kal az O pont körül!"
        footer="Keresd meg külön az A', B', C' pontok lépéseit O-ból!"
      />
    ),
    steps: [
      {
        text: `**1. Olvasd le az $O$-ból induló lépéseket az eredeti csúcsokhoz:**
- $O \\to A$: **$1$ jobbra, $2$ fel**
- $O \\to B$: **$3$ jobbra, $1$ fel**
- $O \\to C$: **$1$ jobbra, $0$ fel** (vízszintesen jobbra)`,
      },
      {
        text: `**2. Alkalmazd a $-90^\\circ$-os (óra szerinti) lépésszabályt** ($j$ jobbra, $f$ fel $\\mapsto$ $f$ jobbra, $j$ le):
- $O \\to A'$: **$2$ jobbra, $1$ le**
- $O \\to B'$: **$1$ jobbra, $3$ le**
- $O \\to C'$: **$0$ jobbra, $1$ le** (azaz $1$ egységgel közvetlenül $O$ alatt)`,
        figure: (
          <GridRotationFigure
            cols={10}
            rows={8}
            origin={[4, 4]}
            shape={[
              { x: 5, y: 6, label: 'A' },
              { x: 7, y: 5, label: 'B' },
              { x: 5, y: 4, label: 'C' },
            ]}
            angleDeg={-90}
            showImage
            showStepsForVertex={0}
            title="A -90°-kal elforgatott A'B'C' háromszög"
            footer="Ellenőrzés: O→A (1 jobbra, 2 fel) ⇒ O→A' (2 jobbra, 1 le) és AOA'∠ = 90°"
          />
        ),
      },
      {
        text: `**3. Gyors ellenőrzés:** Az $AC$ függőleges szakasz hossza $2$ egység; a $-90^\\circ$-os elforgatott $A'C'$ vízszintes szakasz, hossza szintén $2$ egység, és $AC \\perp A'C'$. ✓`,
      },
    ],
    answer: `$O \\to A'$: $2$ jobbra, $1$ le; $O \\to B'$: $1$ jobbra, $3$ le; $O \\to C'$: $1$ le.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szabályos sokszög és szélkerék forgásszimmetriája',
    difficulty: 2,
    basedOn: 'Forgásszimmetrikus alakzatok és legkisebb forgásszög',
    problem: `a) Mekkora egy **szabályos nyolcszög** legkisebb forgásszöge, és hány olyan $0^\\circ < \\alpha < 360^\\circ$ forgatás van, amely önmagába viszi át?
b) Az ábrán látható $4$ egybevágó derékszögű szárnyból álló „szélkerék” forgásszimmetrikus, de van-e szimmetriatengelye? Mekkora a legkisebb forgásszöge?`,
    figure: (
      <RotationalSymmetryFigure
        shape="pinwheel"
        angleLabel="?"
        title="Négyágú szélkerék szimmetriája"
        footer="Vizsgáld meg a legkisebb forgásszöget és a tükörtengelyeket!"
      />
    ),
    steps: [
      {
        text: `**a)** A szabályos $n$-szög legkisebb forgásszöge $\\frac{360^\\circ}{n}$. Nyolcszögnél ($n = 8$):
$$\\alpha_{\\min} = \\frac{360^\\circ}{8} = \\mathbf{45^\\circ}$$
A $360^\\circ$-nál kisebb pozitív többszörösei: $45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ, 225^\\circ, 270^\\circ, 315^\\circ$ — ez összesen **$7$ darab** valódi elforgatás.`,
      },
      {
        text: `**b)** A $4$ azonos szárny $90^\\circ$-onként ismétlődik az $O$ középpont körül, tehát a szélkerék legkisebb forgásszöge $\\frac{360^\\circ}{4} = \\mathbf{90^\\circ}$ (és $180^\\circ$-ra középpontosan is szimmetrikus).
Viszont **nincs egyetlen szimmetriatengelye sem**, mert a szárnyak mind ugyanabba az irányba „hajlanak” — egy tükörtengely megfordítaná a forgásirányukat.`,
      },
    ],
    answer: `a) $45^\\circ$ ($7$ darab $0^\\circ < \\alpha < 360^\\circ$ forgatás); b) $90^\\circ$, nincs szimmetriatengelye.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás csúcs körül elforgatott háromszögben',
    difficulty: 2,
    basedOn: 'Szögszámítás forgatás után és egymás utáni forgatások',
    problem: `Az $\\triangle ABC$ háromszöget a $C$ csúcsa körül $+70^\\circ$-kal elforgatjuk az $\\triangle A'B'C$ helyzetbe. Tudjuk, hogy $\\sphericalangle ACB = 40^\\circ$ és $\\sphericalangle CAB = 62^\\circ$.
a) Hány fokos az $\\sphericalangle CAA'$ szög?
b) Hány fokos az $\\sphericalangle BCA'$ szög?`,
    figure: (
      <RotatedAngleFigure
        variant="triangle-around-vertex"
        angleDeg={70}
        alphaLabel="+70°"
        extraAngleLabel="40°"
        baseAngleLabel="?"
        title="ABC△ elforgatása a C csúcs körül +70°-kal"
        footer="Keresd a CAA'∠ és a BCA'∠ szögeket!"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $A$ pontot a $C$ középpont körül $+70^\\circ$-kal forgattuk el $A'$-be, teljesül, hogy $CA = CA'$ és $\\sphericalangle ACA' = 70^\\circ$.
Tehát a $\\triangle CAA'$ háromszög **egyenlő szárú**, a $C$-nél lévő szárszöge $70^\\circ$:
$$\\sphericalangle CAA' = \\frac{180^\\circ - 70^\\circ}{2} = \\frac{110^\\circ}{2} = \\mathbf{55^\\circ}$$`,
      },
      {
        text: `**b)** Nézzük a $C$ csúcs körüli szögeket! Az $A$-ból $B$-be $+40^\\circ$-os irányban jutunk el ($\\sphericalangle ACB = 40^\\circ$), az $A$-ból $A'$-be pedig ugyanabba a pozitív irányba $+70^\\circ$-kal. Ezért a $CB$ félegyenes $CA$ és $CA'$ között fekszik, és:
$$\\sphericalangle BCA' = \\sphericalangle ACA' - \\sphericalangle ACB = 70^\\circ - 40^\\circ = \\mathbf{30^\\circ}$$`,
      },
    ],
    answer: `a) $\\sphericalangle CAA' = 55^\\circ$; b) $\\sphericalangle BCA' = 30^\\circ$.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ──────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Négyzet belsejében lévő pont +90°-os elforgatása (verseny- és 8. osztályos minta)',
    difficulty: 3,
    basedOn: 'Szögszámítás forgatás után és egymás utáni forgatások',
    problem: `Az $ABCD$ négyzet belsejében felvettünk egy $P$ pontot úgy, hogy $\\sphericalangle APB = 115^\\circ$ és $\\sphericalangle BAP = 25^\\circ$. Forgassuk el az $\\triangle ABP$ háromszöget az $A$ csúcs körül $+90^\\circ$-kal (óramutató járásával ellentétesen)! Így a $B$ csúcs képe a $D$ csúcs lesz, a $P$ pont képe pedig a $P'$ pont.
a) Hány fokos az $\\sphericalangle APP'$ szög?
b) Hány fokos az $\\sphericalangle BPP'$ szög?`,
    figure: (
      <RotatedAngleFigure
        variant="square-on-side"
        angleDeg={90}
        alphaLabel="+90°"
        baseAngleLabel="?"
        title="ABP△ elforgatása az A csúcs körül +90°-kal ADP'△-be"
        footer="Kössük össze P-t és P'-t: milyen háromszög keletkezik?"
      />
    ),
    steps: [
      {
        text: `**1. Miért derékszögű egyenlő szárú az $\\triangle APP'$ háromszög?**
A $+90^\\circ$-os forgatás középpontja $A$, tehát $AP = AP'$ és $\\sphericalangle PAP' = 90^\\circ$.
Így az $\\triangle APP'$ háromszög **derékszögű egyenlő szárú**, alapszögei pedig:
$$\\sphericalangle APP' = \\sphericalangle AP'P = \\frac{180^\\circ - 90^\\circ}{2} = \\mathbf{45^\\circ}$$`,
      },
      {
        text: `**2. A $\\sphericalangle BPP'$ szög kiszámítása:**
Mivel a $P$ pont az $ABCD$ négyzet belsejében van, $\\sphericalangle BAP = 25^\\circ < 90^\\circ$, és az $AB \\to AP \\to AP' \\to AD$ sugarak sorrendjében az $AP$ félegyenes az $AB$ és $AP'$ között helyezkedik el (ugyanis $\\sphericalangle DAP' = 25^\\circ$, így $\\sphericalangle PAP' = 90^\\circ$).
A $P$ csúcsnál ezért az $\\sphericalangle APB = 115^\\circ$ és az $\\sphericalangle APP' = 45^\\circ$ szögek **összeadódnak**:
$$\\sphericalangle BPP' = \\sphericalangle APB + \\sphericalangle APP' = 115^\\circ + 45^\\circ = \\mathbf{160^\\circ}$$`,
      },
    ],
    answer: `a) $\\sphericalangle APP' = 45^\\circ$; b) $\\sphericalangle BPP' = 160^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Egymás utáni forgatások azonos középpont körül',
    difficulty: 3,
    basedOn: 'Szögszámítás forgatás után és egymás utáni forgatások',
    problem: `Az $O$ pont körül egy $P$ pontot először $+135^\\circ$-kal forgatunk el ($P'$), majd a $P'$ pontot ugyanazon $O$ pont körül $-45^\\circ$-kal tovább forgatjuk ($P''$).
a) Milyen egyetlen elforgatás viszi át közvetlenül $P$-t $P''$-be az $O$ pont körül?
b) Ha $OP = 6\\text{ cm}$, mekkora a $PP''$ szakasz hossza (vagy négyzete)? És hány fokos a $\\sphericalangle OPP''$ szög?`,
    figure: (
      <SuccessiveRotationFigure
        angle1Deg={135}
        angle2Deg={-45}
        label1="+135°"
        label2="−45°"
        totalLabel="?"
        title="Egymás utáni forgatások: +135°, majd −45°"
        footer="Azonos középpont esetén a szögek előjelesen összeadódnak!"
      />
    ),
    steps: [
      {
        text: `**a)** Azonos $O$ középpont körüli forgatások szögei előjelesen összeadódnak:
$$\\alpha_{\\text{eredő}} = +135^\\circ + (-45^\\circ) = \\mathbf{+90^\\circ}$$
Tehát egyetlen **$+90^\\circ$-os** (óramutató járásával ellentétes) forgatás viszi át $P$-t $P''$-be.`,
      },
      {
        text: `**b)** Mivel $\\sphericalangle POP'' = 90^\\circ$ és $OP = OP'' = 6\\text{ cm}$, az $\\triangle OPP''$ háromszög **derékszögű egyenlő szárú**.
- Alapszöge: $\\sphericalangle OPP'' = \\frac{180^\\circ - 90^\\circ}{2} = \\mathbf{45^\\circ}$.
- A $PP''$ átfogó négyzete Pitagorasz tételével: $PP''^2 = 6^2 + 6^2 = 72$, tehát $PP'' = \\sqrt{72} = \\mathbf{6\\sqrt{2}\\text{ cm}}$.`,
      },
    ],
    answer: `a) $+90^\\circ$-os forgatás $O$ körül; b) $\\sphericalangle OPP'' = 45^\\circ$, $PP'' = 6\\sqrt{2}\\text{ cm}$ ($PP''^2 = 72$).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A forgatási középpontot mindig a síkidom egyik csúcsának hiszik',
    wrong: `„Ha a feladat nem mondja másképp, a háromszöget biztosan a $C$ csúcsa körül kell elforgatni.”`,
    why: `A forgatás középpontja ($O$) **bármely pont** lehet a síkban: az alakzat egyik csúcsa, az oldal felezőpontja, belső pontja vagy egy teljesen különálló külső pont is! Külső $O$ pontnál maga az alakzat egyik csúcsa sem marad helyben.`,
    right: `Mindig olvasd el pontosan, **melyik pont** körül és **milyen irányban** történik a forgatás, majd ebből a középpontból indítsd a sugarakat vagy a rácslépéseket!`,
  },
  {
    type: 'tip',
    title: 'Kettős ellenőrzés négyzethálós forgatás után',
    body: `Miután berajzoltad a képalakzatot a négyzethálóra, ellenőrizd két dologgal:
1. **Szakaszok hossza:** számold meg az oldalak rácslépéseit (pl. „2 jobbra, 1 fel”) — egybevágóság miatt az oldalak hossza nem változhat!
2. **$90^\\circ$-nál merőlegesség:** egy eredeti függőleges él képe biztosan vízszintes, egy vízszintes él képe pedig biztosan függőleges lett!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: '8. osztályos felvételi minta — Négyzethálós forgatás és tulajdonságai',
    points: 4,
    problem: `Az alábbi négyzethálón látható az $\\triangle ABC$ háromszög és az $O$ pont. Forgasd el az $\\triangle ABC$ háromszöget az $O$ pont körül **$+90^\\circ$-kal** (az óramutató járásával ellentétes irányba)!
a) Add meg az $O$ pontból kiindulva az $A'$, $B'$ és $C'$ képcsúcsok elérését lépésekkel (pl. „$2$ balra, $1$ fel”)!
b) Hány fokos szöget zár be az $AB$ oldal egyenese az $A'B'$ oldal egyenesével?
c) Igaz-e, hogy az $A'B'C'$ háromszög területe megegyezik az $ABC$ háromszög területével? Indokold egy mondattal!`,
    figure: (
      <GridRotationFigure
        cols={10}
        rows={8}
        origin={[5, 3]}
        shape={[
          { x: 6, y: 3, label: 'A' },
          { x: 9, y: 3, label: 'B' },
          { x: 8, y: 5, label: 'C' },
        ]}
        angleDeg={90}
        showImage={false}
        showStepsForVertex={1}
        title="Felvételi mintafeladat: +90°-os forgatás az O pont körül"
        footer="Határozd meg A', B', C' helyzetét, majd válaszolj a kérdésekre!"
      />
    ),
    steps: [
      {
        text: `**a)** Az eredeti lépések $O$-ból: $A$ ($1$ jobbra, $0$ fel), $B$ ($4$ jobbra, $0$ fel), $C$ ($3$ jobbra, $2$ fel).
A $+90^\\circ$-os szabály ($j$ jobbra, $f$ fel $\\mapsto$ $f$ balra, $j$ fel) szerint:
- $O \\to A'$: **$0$ balra, $1$ fel** ($1$ egységgel $O$ felett)
- $O \\to B'$: **$0$ balra, $4$ fel** ($4$ egységgel $O$ felett)
- $O \\to C'$: **$2$ balra, $3$ fel**`,
        figure: (
          <GridRotationFigure
            cols={10}
            rows={8}
            origin={[5, 3]}
            shape={[
              { x: 6, y: 3, label: 'A' },
              { x: 9, y: 3, label: 'B' },
              { x: 8, y: 5, label: 'C' },
            ]}
            angleDeg={90}
            showImage
            showStepsForVertex={1}
            title="A +90°-kal elforgatott A'B'C' háromszög"
          />
        ),
      },
      {
        text: `**b)** A $90^\\circ$-os elforgatás minden szakaszt a rá merőleges irányba fordít (itt $AB$ vízszintes, $A'B'$ pedig függőleges), ezért a két egyenes **$90^\\circ$-os (derékszöget)** zár be egymással.`,
      },
      {
        text: `**c)** **Igen**, mert a forgatás egybevágósági transzformáció, így az $\\triangle ABC$ és az $\\triangle A'B'C'$ háromszögek egybevágók, ezért a területük is egyenlő.`,
      },
    ],
    answer: `a) $A'$: $1$ fel; $B'$: $4$ fel; $C'$: $2$ balra, $3$ fel; b) $90^\\circ$; c) Igen, mert egybevágósági transzformáció.`,
    scoring: [
      `a) 2 pont az $A'$, $B'$ és $C'$ csúcsok helyes meghatározásáért (részpont adható, ha csak két csúcs pontos).`,
      `b) 1 pont a $90^\\circ$-os szög (merőlegesség) helyes megadásáért.`,
      `c) 1 pont az egybevágóságra alapozott helyes válaszért.`,
    ],
  },
  {
    type: 'exam-task',
    title: '8. osztályos felvételi minta — Szögszámítás forgatással és szabályos sokszöggel',
    points: 5,
    problem: `Az $\\triangle ABC$ háromszögben $\\sphericalangle ACB = 48^\\circ$ és $\\sphericalangle CAB = 68^\\circ$. A háromszöget a $C$ csúcsa körül pozitív irányban úgy forgatjuk el az $\\triangle A'B'C$ helyzetbe, hogy az $A'$ pont pontosan a $CB$ félegyenesre essen. *(Az ábra csak tájékoztató jellegű vázlat.)*
a) Hány fokos forgatási szöggel forgattuk el a háromszöget?
b) Hány fokos az $\\sphericalangle CAA'$ szög?
c) Hány fokos a $\\sphericalangle B'A'C$ szög?
d) Egy másik ábrán egy szabályos $n$-szög legkisebb forgásszöge $40^\\circ$. Hány oldala van ennek a sokszögnek?`,
    figure: (
      <RotatedAngleFigure
        variant="triangle-around-vertex"
        angleDeg={48}
        alphaLabel="?"
        extraAngleLabel="48°"
        title="ABC△ elforgatása a C csúcs körül"
        footer="A' a CB félegyenesen helyezkedik el"
      />
    ),
    steps: [
      {
        text: `**a)** Ha az $A$ csúcs képe, az $A'$ pont pontosan a $CB$ félegyenesre esik, akkor a $CA$ félegyenest éppen a $\\sphericalangle ACB$ szöggel kell elforgatni $C$ körül, így a forgatás szöge **$48^\\circ$** (pozitív irányban $+48^\\circ$).`,
      },
      {
        text: `**b)** Mivel $CA = CA'$ és $\\sphericalangle ACA' = 48^\\circ$, a $\\triangle CAA'$ háromszög egyenlő szárú:
$$\\sphericalangle CAA' = \\frac{180^\\circ - 48^\\circ}{2} = \\frac{132^\\circ}{2} = \\mathbf{66^\\circ}$$`,
      },
      {
        text: `**c)** A forgatás szögtartó, így $\\sphericalangle B'A'C = \\sphericalangle BAC = \\mathbf{68^\\circ}$.`,
      },
      {
        text: `**d)** Szabályos $n$-szögnél $\\frac{360^\\circ}{n} = 40^\\circ \\implies n = \\frac{360^\\circ}{40^\\circ} = \\mathbf{9}$, tehát szabályos **kilencszög**.`,
      },
    ],
    answer: `a) $48^\\circ$; b) $66^\\circ$; c) $68^\\circ$; d) $9$ oldala van (szabályos kilencszög).`,
    scoring: [
      `a) 1 pont a $48^\\circ$-os forgatási szög felismeréséért.`,
      `b) 2 pont: a $CA = CA'$ egyenlő szárúság felírásáért és a $66^\\circ$-os végeredményért.`,
      `c) 1 pont a szögtartás alapján kapott $68^\\circ$-ért.`,
      `d) 1 pont a $9$-oldalú sokszög helyes kiszámításáért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a forgatás tulajdonságait, a négyzethálós lépésszabályt vagy a szabályos sokszögek forgásszögeit? Térj vissza a Tananyag fülre!`,
  },
];
