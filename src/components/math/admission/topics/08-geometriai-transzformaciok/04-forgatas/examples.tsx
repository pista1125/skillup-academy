import type { LessonBlock } from '../../../types';
import {
  EquilateralRotation60Figure,
  GridRotationFigure,
  RotatedAngleFigure,
  Rotation270EquivFigure,
  RotationDirectionCompareFigure,
  RotationalSymmetryFigure,
  RotationPropertiesTriangleFigure,
  SuccessiveRotationFigure,
  TwoIntersectingAxesRotationFigure,
} from './figures';

/**
 * 8.4 Forgatás – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const forgatasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **forgatás** két jellegzetes szerepben fordul elő: egyrészt a **négyzethálós / szerkesztős feladatokban** ($90^\\circ$-os, $180^\\circ$-os és $270^\\circ$-os elforgatás adott pont körül), másrészt **szögszámítási és forgásszimmetriai kérdésekben** (ahol a $OP = OP'$ egyenlő szárúság, a $60^\\circ$-os szabályos háromszög, a $90^\\circ$-os elforgatás merőlegessége, vagy a szabályos sokszögek $\\frac{360^\\circ}{n}$ forgatási szöge adja a megoldás kulcsát).`,
    typicalTasks: [
      'Háromszög vagy sokszög elforgatása négyzethálón adott O pont körül +90°-kal, −90°-kal, 180°-kal vagy +270°-kal',
      'Forgásszimmetrikus alakzatok és szabályos sokszögek legkisebb forgatási szögének kiszámítása',
      'Szögszámítás csúcs körül elforgatott háromszögben vagy négyzetben (OP = OP′ egyenlő szárú / szabályos háromszög)',
      'Egymás utáni forgatások összevonása modulo 360°, illetve két metsző tükörtengely helyettesítése forgatással',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Elforgatott derékszögű háromszög tulajdonságai',
    difficulty: 1,
    basedOn: 'A forgatás tulajdonságai',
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
    title: 'Háromszög elforgatása négyzethálón −90°-kal',
    difficulty: 1,
    basedOn: 'Forgatás 90°-kal négyzethálón: az L-lépés módszer',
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
        text: `**2. Alkalmazd a $-90^\\circ$-os (óra szerinti) L-lépés szabályt** ($j$ jobbra, $f$ fel $\\mapsto$ $f$ jobbra, $j$ le):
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
  {
    type: 'example',
    title: 'Pozitív és negatív forgatási irány felismerése',
    difficulty: 1,
    basedOn: 'A forgatás fogalma: középpont, szög és irány',
    problem: `Az $O$ pontból jobbra (vízszintesen, 3 óra irányába) mutat az $OP$ szakasz ($OP = 5\\text{ cm}$).
a) Melyik órairányba mutat az $OP'$ szakasz $+90^\\circ$-os, illetve $-90^\\circ$-os elforgatás után?
b) Hány fokos (negatív előjelű) elforgatás viszi el a mutatót a $12$-esről a $4$-esre?`,
    figure: (
      <RotationDirectionCompareFigure
        title="Pozitív (+90°) és negatív (−90°) irány az óralaphoz viszonyítva"
        footer="Pozitív: óra ellenében (3 → 12) | Negatív: óra szerint (3 → 6)"
      />
    ),
    steps: [
      {
        text: `**a) $3$ óra irányából indulva:**
- **$+90^\\circ$** (óramutatóval ellentétesen): $3$ órától visszafelé negyed kört haladunk $\\implies$ **$12$ óra** (felfelé).
- **$-90^\\circ$** (óramutatóval megegyezően): $3$ órától előre negyed kört haladunk $\\implies$ **$6$ óra** (lefelé).`,
      },
      {
        text: `**b) $12$-esről a $4$-esre:** Az óralapon $12$ egyenlő osztás van, egy óraosztás $\\frac{360^\\circ}{12} = 30^\\circ$.
A $12$-estől a $4$-esig $4$ osztást haladunk az óramutató járásával **megegyező (negatív)** irányba:
$$\\varphi = -4 \\cdot 30^\\circ = \\mathbf{-120^\\circ}$$`,
      },
    ],
    answer: `a) $+90^\\circ$: $12$ óra (felfelé), $-90^\\circ$: $6$ óra (lefelé); b) $-120^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Alakzat elforgatása 180°-kal és +270°-kal négyzethálón',
    difficulty: 1,
    basedOn: 'Forgatás 180°-kal és 270°-kal',
    problem: `Egy négyzethálón az $O$ középpontból a $P$ pontba **$3$ jobbra, $2$ fel** lépéssel jutunk el.
a) Hogyan jutsz el $O$-ból a $180^\\circ$-kal elforgatott $P_1$ pontba?
b) Hogyan jutsz el $O$-ból a $+270^\\circ$-kal elforgatott $P_2$ pontba?`,
    figure: (
      <Rotation270EquivFigure
        title="Emlékeztető: 180° = középpontos tükrözés, +270° = −90°"
        footer="A +270°-os elforgatás helyett használd a sokkal gyorsabb −90°-os L-lépést!"
      />
    ),
    steps: [
      {
        text: `**a) $180^\\circ$-os forgatás (= középpontos tükrözés $O$-ra):** Mindkét lépésirány megfordul, a számok nem cserélődnek fel:
$$(3\\text{ jobbra},\\ 2\\text{ fel}) \\longmapsto \\mathbf{(3\\text{ balra},\\ 2\\text{ le})}$$`,
      },
      {
        text: `**b) $+270^\\circ$-os forgatás:** Tudjuk, hogy $+270^\\circ = -90^\\circ$ (óra szerinti negyed fordulat). A $-90^\\circ$-os szabály ($j$ jobbra, $f$ fel $\\mapsto$ $f$ jobbra, $j$ le) alapján:
$$(3\\text{ jobbra},\\ 2\\text{ fel}) \\longmapsto \\mathbf{(2\\text{ jobbra},\\ 3\\text{ le})}$$`,
      },
    ],
    answer: `a) $P_1$: $3$ balra, $2$ le; b) $P_2$: $2$ jobbra, $3$ le.`,
  },
  {
    type: 'example',
    title: 'Szabályos hatszög és téglalap legkisebb forgatási szöge',
    difficulty: 1,
    basedOn: 'Forgásszimmetrikus alakzatok és legkisebb forgatási szög',
    problem: `Határozd meg a legkisebb forgatási szöget ($0^\\circ < \\varphi < 360^\\circ$) az alábbi három síkidomnál, és írd le, hány ilyen elforgatás viszi önmagába az alakzatot!
a) Szabályos hatszög
b) Téglalap (amely nem négyzet)
c) Egyenlő szárú (nem szabályos) háromszög`,
    figure: (
      <RotationalSymmetryFigure
        shape="hexagon"
        angleLabel="60°"
        title="Szabályos hatszög legkisebb forgatási szöge: 360° : 6 = 60°"
        footer="Minden 60°-os többszörös (60°, 120°, 180°, 240°, 300°) önmagába viszi"
      />
    ),
    steps: [
      {
        text: `**a) Szabályos hatszög ($n = 6$):**
$$\\varphi_{\\min} = \\frac{360^\\circ}{6} = \\mathbf{60^\\circ}$$
A $360^\\circ$-nál kisebb többszörösei: $60^\\circ, 120^\\circ, 180^\\circ, 240^\\circ, 300^\\circ$ — összesen **$5$ darab**.`,
      },
      {
        text: `**b) Téglalap (nem négyzet):** $90^\\circ$-os elforgatásnál a hosszabb és rövidebb oldal felcserélődne, így csak **$180^\\circ$-nál** fedi le önmagát ($\\mathbf{1}$ darab $0^\\circ < \\varphi < 360^\\circ$ elforgatás).`,
      },
      {
        text: `**c) Egyenlő szárú (nem szabályos) háromszög:** **Nem forgásszimmetrikus**, csak a teljes $360^\\circ$-os elforgatás viszi önmagába (**$0$ darab** $0^\\circ < \\varphi < 360^\\circ$ elforgatás).`,
      },
    ],
    answer: `a) $60^\\circ$ ($5$ db); b) $180^\\circ$ ($1$ db); c) nem forgásszimmetrikus ($0$ db).`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szabályos sokszög és szélkerék forgásszimmetriája',
    difficulty: 2,
    basedOn: 'Forgásszimmetrikus alakzatok és legkisebb forgatási szög',
    problem: `a) Mekkora egy **szabályos nyolcszög** legkisebb forgatási szöge, és hány olyan $0^\\circ < \\varphi < 360^\\circ$ forgatás van, amely önmagába viszi át?
b) Az ábrán látható $4$ egybevágó derékszögű szárnyból álló „szélkerék” forgásszimmetrikus, de van-e szimmetriatengelye? Mekkora a legkisebb forgatási szöge?`,
    figure: (
      <RotationalSymmetryFigure
        shape="pinwheel"
        angleLabel="?"
        title="Négyágú szélkerék szimmetriája"
        footer="Vizsgáld meg a legkisebb forgatási szöget és a tükörtengelyeket!"
      />
    ),
    steps: [
      {
        text: `**a)** A szabályos $n$-szög legkisebb forgatási szöge $\\frac{360^\\circ}{n}$. Nyolcszögnél ($n = 8$):
$$\\varphi_{\\min} = \\frac{360^\\circ}{8} = \\mathbf{45^\\circ}$$
A $360^\\circ$-nál kisebb pozitív többszörösei: $45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ, 225^\\circ, 270^\\circ, 315^\\circ$ — ez összesen **$7$ darab** valódi elforgatás.`,
      },
      {
        text: `**b)** A $4$ azonos szárny $90^\\circ$-onként ismétlődik az $O$ középpont körül, tehát a szélkerék legkisebb forgatási szöge $\\frac{360^\\circ}{4} = \\mathbf{90^\\circ}$ (és $180^\\circ$-ra középpontosan is szimmetrikus).
Viszont **nincs egyetlen szimmetriatengelye sem**, mert a szárnyak mind ugyanabba az irányba „hajlanak” — egy tükörtengely megfordítaná a forgásirányukat.`,
      },
    ],
    answer: `a) $45^\\circ$ ($7$ darab $0^\\circ < \\varphi < 360^\\circ$ forgatás); b) $90^\\circ$, nincs szimmetriatengelye.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás csúcs körül elforgatott háromszögben',
    difficulty: 2,
    basedOn: 'Szögek és háromszögek forgatás után',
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
  {
    type: 'example',
    title: '60°-os elforgatás és szabályos háromszög felismerése',
    difficulty: 2,
    basedOn: 'Szögek és háromszögek forgatás után',
    problem: `Az $O$ ponttól $7{,}5\\text{ cm}$ távolságra felvett $P$ pontot az $O$ pont körül **$+60^\\circ$-kal** elforgatjuk a $P'$ pontba.
a) Milyen különleges háromszög az $\\triangle OPP'$? Indokold!
b) Mekkora a $PP'$ szakasz hossza és az $\\triangle OPP'$ háromszög kerülete?`,
    figure: (
      <EquilateralRotation60Figure
        sideLabel="7,5 cm"
        title="OP = 7,5 cm elforgatása O körül +60°-kal"
        footer="Egyenlő szárú háromszög 60°-os szárszöggel ⇒ szabályos háromszög!"
      />
    ),
    steps: [
      {
        text: `**a) A háromszög típusa:** A forgatás definíciója miatt $OP = OP' = 7{,}5\\text{ cm}$ és $\\sphericalangle POP' = 60^\\circ$.
Az egyenlő szárú $\\triangle OPP'$ alapszögei:
$$\\sphericalangle OPP' = \\sphericalangle OP'P = \\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ$$
Mivel mindhárom belső szöge $60^\\circ$, az $\\triangle OPP'$ **szabályos háromszög**!`,
      },
      {
        text: `**b) $PP'$ hossza és a kerület:** Szabályos háromszögben mindhárom oldal egyenlő, tehát:
$$PP' = OP = \\mathbf{7{,}5\\text{ cm}}$$
$$K = 3 \\cdot 7{,}5 = \\mathbf{22{,}5\\text{ cm}}$$`,
      },
    ],
    answer: `a) Szabályos háromszög; b) $PP' = 7{,}5\\text{ cm}$, $K = 22{,}5\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Egyenesek és szakaszok bezárt szöge elforgatás után',
    difficulty: 2,
    basedOn: 'Egyenesek és szakaszok szöge elforgatás után',
    problem: `Egy $AB = 9\\text{ cm}$ hosszú szakaszt az egyenesén kívüli $O$ pont körül elforgatunk az $A'B'$ szakaszba.
a) Mekkora szöget zár be az $AB$ és $A'B'$ egyenes, ha a forgatás szöge $+90^\\circ$? És mekkora $A'B'$ hossza?
b) Mekkora hegyesszöget zár be a két egyenes, ha a forgatás szöge $+125^\\circ$?`,
    figure: (
      <RotationPropertiesTriangleFigure
        mode="perpendicular-segments"
        title="+90°-os elforgatásnál az AB és A′B′ egyenesek merőlegesek"
        footer="Az elforgatás szöge határozza meg az eredeti és a képegyenes hajlásszögét"
      />
    ),
    steps: [
      {
        text: `**a) $+90^\\circ$-os forgatás:** Minden $90^\\circ$-os elforgatás merőleges képegyenest ad, ezért $AB \\perp A'B'$, azaz a két egyenes **$90^\\circ$-os (derékszöget)** zár be egymással. Távolságtartás miatt **$A'B' = AB = 9\\text{ cm}$**.`,
      },
      {
        text: `**b) $+125^\\circ$-os forgatás:** Az egyenes iránya $125^\\circ$-kal fordul el, így a két metsző egyenes által bezárt tompaszög $125^\\circ$, a mellékszöge (vagyis a hegyesszögű hajlásszög) pedig:
$$180^\\circ - 125^\\circ = \\mathbf{55^\\circ}$$`,
      },
    ],
    answer: `a) $90^\\circ$ (merőlegesek) és $A'B' = 9\\text{ cm}$; b) $55^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Két metsző tengelyre való egymás utáni tükrözés forgatásként',
    difficulty: 2,
    basedOn: 'Egymás utáni forgatások és kapcsolat a tengelyes tükrözéssel',
    problem: `A $t_1$ és $t_2$ egyenesek az $O$ pontban $35^\\circ$-os szöget zárnak be egymással ($t_1$-ből $t_2$-be pozitív irányban $+35^\\circ$-kal jutunk). Egy $P$ pontot először $t_1$-re tükrözünk ($P_1$), majd $P_1$-et $t_2$-re tükrözünk ($P'$).
a) Milyen egyetlen elforgatással helyettesíthető a két tengelyes tükrözés?
b) Hány fokos az $\\sphericalangle OPP'$ szög?`,
    figure: (
      <TwoIntersectingAxesRotationFigure
        axisAngleDeg={35}
        axisAngleLabel="35°"
        rotAngleLabel="+70°"
        title="t₁, majd t₂ tengelyre tükrözés (bezárt szögük 35°)"
        footer="Két metsző tengelyre tükrözés = az O metszéspont körüli 2α szögű forgatás"
      />
    ),
    steps: [
      {
        text: `**a) A helyettesítő forgatás:** Két $\\alpha$ szögben metsző tengelyre való egymás utáni tükrözés az $O$ metszéspont körüli **$2\\alpha$** szögű forgatással egyenlő ($t_1$-től $t_2$ irányába):
$$\\varphi = 2 \\cdot (+35^\\circ) = \\mathbf{+70^\\circ}$$`,
      },
      {
        text: `**b) Az $\\sphericalangle OPP'$ szög:** Mivel $P'$ a $P$ pont $O$ körüli $+70^\\circ$-os elforgatottja, $OP = OP'$ és $\\sphericalangle POP' = 70^\\circ$. Az egyenlő szárú $\\triangle OPP'$ alapszöge:
$$\\sphericalangle OPP' = \\frac{180^\\circ - 70^\\circ}{2} = \\mathbf{55^\\circ}$$`,
      },
    ],
    answer: `a) Az $O$ pont körüli $+70^\\circ$-os forgatással; b) $\\sphericalangle OPP' = 55^\\circ$.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ──────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Négyzet belsejében lévő pont +90°-os elforgatása',
    difficulty: 3,
    basedOn: 'Szögek és háromszögek forgatás után',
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
    basedOn: 'Egymás utáni forgatások és kapcsolat a tengelyes tükrözéssel',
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
$$\\varphi_{\\text{eredő}} = +135^\\circ + (-45^\\circ) = \\mathbf{+90^\\circ}$$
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
  {
    type: 'example',
    title: 'Több lépéses forgatás modulo 360° és visszafordítás',
    difficulty: 3,
    basedOn: 'Forgatás 180°-kal és 270°-kal',
    problem: `Egy síkidomot az $O$ pont körül három lépésben forgatunk el: először $+200^\\circ$-kal, majd $+130^\\circ$-kal, végül $+120^\\circ$-kal.
a) Milyen egyetlen, $-180^\\circ$ és $+180^\\circ$ közötti elforgatással helyettesíthető a három lépés együtt?
b) Hány fokkal és milyen irányba kell elforgatni az eredményt ahhoz, hogy pontosan visszakerüljön az eredeti helyzetébe?`,
    figure: (
      <SuccessiveRotationFigure
        angle1Deg={200}
        angle2Deg={-110}
        label1="+200°"
        label2="összesen +90°"
        totalLabel="450° → +90°"
        title="Teljes fordulatok levonása (modulo 360°)"
        footer="Ha a szögösszeg nagyobb 360°-nál, egyszerűen vonj le 360°-ot!"
      />
    ),
    steps: [
      {
        text: `**a) A három szög összege:**
$$\\varphi_{\\text{összes}} = +200^\\circ + 130^\\circ + 120^\\circ = +450^\\circ$$
Vonjunk le egy teljes fordulatot ($360^\\circ$-ot):
$$450^\\circ - 360^\\circ = \\mathbf{+90^\\circ}$$
Tehát a három elforgatás együtt pontosan egyetlen **$+90^\\circ$-os** forgatás!`,
      },
      {
        text: `**b) Visszafordítás az eredeti helyzetbe:** Ahhoz, hogy a $+90^\\circ$-os elforgatást semlegesítsük, **$-90^\\circ$-kal** (vagy $+270^\\circ$-kal) kell elforgatni az $O$ pont körül.`,
      },
    ],
    answer: `a) $+90^\\circ$-os elforgatás; b) $-90^\\circ$-kal (óramutató járásával megegyezően $90^\\circ$-kal).`,
  },
  {
    type: 'example',
    title: 'Hibásan elforgatott háromszög ellenőrzése és javítása',
    difficulty: 3,
    basedOn: 'Forgatásos felvételi feladatok ellenőrzése és tipikus csapdák',
    problem: `Dani a négyzethálón az $O(5; 4)$ pont körül **$+90^\\circ$-kal** szerette volna elforgatni az $A(7; 5)$, $B(9; 5)$, $C(8; 7)$ háromszöget, és az alábbi képcsúcsokat írta fel:
$A'(3; 5)$, $B'(1; 5)$, $C'(2; 7)$.
a) Miért látszik azonnal a $4$ lépéses ellenőrzéssel, hogy Dani megoldása hibás? Milyen transzformációt végzett el valójában?
b) Add meg a helyes $A'$, $B'$, $C'$ képcsúcsok koordinátáit!`,
    figure: (
      <GridRotationFigure
        cols={10}
        rows={8}
        origin={[5, 4]}
        shape={[
          { x: 7, y: 5, label: 'A' },
          { x: 9, y: 5, label: 'B' },
          { x: 8, y: 7, label: 'C' },
        ]}
        angleDeg={90}
        showImage
        showStepsForVertex={0}
        title="A helyes +90°-os elforgatott A'B'C' háromszög"
        footer="Ellenőrizd az AB vízszintes oldal merőleges (függőleges) A'B' képét!"
      />
    ),
    steps: [
      {
        text: `**a) Hibakeresés:** Az eredeti $AB$ oldal **vízszintes** ($y = 5$). $+90^\\circ$-os elforgatás után az $A'B'$ képnek **függőlegesnek** kellene lennie! Dani megoldásában viszont $A'(3; 5)$ és $B'(1; 5)$ továbbra is vízszintes, sőt az $y$-koordináták változatlanok maradtak, csak az $x$-lépés fordult meg — Dani valójában az $O$-n átmenő **függőleges egyenesre tükrözött tengelyesen**!`,
      },
      {
        text: `**b) A helyes $+90^\\circ$-os forgatás** ($j$ jobbra, $f$ fel $\\mapsto$ $f$ balra, $j$ fel az $O(5; 4)$ pontból):
- $O \\to A(7; 5)$: $(2\\text{ jobbra}, 1\\text{ fel}) \\mapsto (1\\text{ balra}, 2\\text{ fel}) \\implies A' = \\mathbf{(4; 6)}$
- $O \\to B(9; 5)$: $(4\\text{ jobbra}, 1\\text{ fel}) \\mapsto (1\\text{ balra}, 4\\text{ fel}) \\implies B' = \\mathbf{(4; 8)}$
- $O \\to C(8; 7)$: $(3\\text{ jobbra}, 3\\text{ fel}) \\mapsto (3\\text{ balra}, 3\\text{ fel}) \\implies C' = \\mathbf{(2; 7)}$
Ellenőrzés: $A'B'$ valóban függőleges ($x = 4$) és hossza $8 - 6 = 2 = AB$. ✓`,
      },
    ],
    answer: `a) $A'B'$ nem lett függőleges — Dani tengelyesen tükrözött az $x = 5$ egyenesre; b) $A'(4; 6)$, $B'(4; 8)$, $C'(2; 7)$.`,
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
    type: 'mistake',
    title: 'A pozitív és negatív forgatási irány felcserélése',
    wrong: `„A $+90^\\circ$ az óramutató járásával megegyező irány, mert a pozitív irány az óra járása.”`,
    why: `A matematikában fordított a megállapodás: a **pozitív ($+$)** forgatási irány az óramutató járásával **ellentétes**, a **negatív ($-$)** pedig az óramutató járásával **megegyező**!`,
    right: `Mindig ellenőrizd a feladat szövegét: *„pozitív irány”* = **óra ellenében**, *„negatív irány”* = **óra járásával megegyezően**.`,
  },
  {
    type: 'mistake',
    title: 'A lépésszámok felcserélésének elmulasztása 90°-os négyzethálós forgatásnál',
    wrong: `„Ha $O \\to P$ 3 jobbra és 1 fel, akkor $+90^\\circ$-kal elforgatva 3 balra és 1 fel lesz.”`,
    why: `Ha csak az egyik irányt fordítod meg anélkül, hogy felcserélnéd a vízszintes és függőleges lépésszámot, akkor **tengelyes tükrözést** hajtasz végre, nem $90^\\circ$-os forgatást!`,
    right: `$90^\\circ$-os forgatásnál a két szám **mindig helyet cserél**: $+90^\\circ$-nál ($3$ jobbra, $1$ fel) $\\mapsto$ **$1$ balra, $3$ fel**.`,
  },
  {
    type: 'mistake',
    title: 'A szabályos sokszög belső szögének összekeverése a legkisebb forgatási szöggel',
    wrong: `„A szabályos ötszög belső szöge $108^\\circ$, tehát a legkisebb forgatási szöge is $108^\\circ$.”`,
    why: `A legkisebb forgatási szög a középpont körüli $360^\\circ$-os teljes szög $n$-ed része, nem pedig a csúcsnál lévő belső szög!`,
    right: `Szabályos $n$-szögnél mindig a **$\\frac{360^\\circ}{n}$** képletet használd: ötszögnél $\\frac{360^\\circ}{5} = \\mathbf{72^\\circ}$.`,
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
    body: `Szeretnéd átismételni a forgatás tulajdonságait, a négyzethálós L-lépés szabályt vagy a szabályos sokszögek forgatási szögeit? Térj vissza a Tananyag fülre!`,
  },
];
