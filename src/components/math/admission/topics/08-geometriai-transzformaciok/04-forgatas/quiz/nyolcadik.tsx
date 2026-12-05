import type { PracticeQuizSet } from '../../../../types';
import {
  GridRotationFigure,
  RotatedAngleFigure,
  RotationalSymmetryFigure,
  RotationDefinitionFigure,
  RotationPropertiesTriangleFigure,
  SuccessiveRotationFigure,
} from '../figures';

/**
 * 8.4 Forgatás – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Prefix: forg8- (10 könnyű + 10 közepes + 10 nehéz = 30 kérdés).
 */
export const forgatasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'forg8-e-1',
      question: `Az ábrán a $P$ pontot az $O$ pont körül **$+90^\\circ$-kal** (pozitív irányban) elforgatjuk. Melyik jelölt pont lesz a $P$ pont képe?`,
      options: ['A $K$ pont', 'Az $L$ pont', 'Az $M$ pont', 'Az $N$ pont'],
      correctAnswer: 0,
      explanation: `A pozitív ($+90^\\circ$-os) forgatás iránya az óramutató járásával **ellentétes**. Az $OP$-vel derékszöget bezáró, óramutató járásával ellentétes irányba eső, $OP$-vel azonos távolságú pont a **$K$ pont**.`,
      questionTypeBadge: 'Forgatás iránya',
      figure: (
        <RotationDefinitionFigure
          angleDeg={90}
          startDeg={10}
          hideImage
          showDirectionArc={false}
          candidates={[
            { label: 'K', angleFromStartDeg: 90, color: '#059669' },
            { label: 'L', angleFromStartDeg: -90, color: '#d97706' },
            { label: 'M', angleFromStartDeg: 180, color: '#4f46e5' },
            { label: 'N', angleFromStartDeg: 45, color: '#e11d48' },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-e-2',
      question: `Hány fixpontja (helyben maradó pontja) van egy $+60^\\circ$-os forgatásnak az $O$ pont körül a síkban?`,
      options: ['Nincs fixpontja', 'Pontosan $1$ (csak az $O$ pont)', 'Végtelen sok', '$2$ fixpontja van'],
      correctAnswer: 1,
      explanation: `Minden $0^\\circ < \\lvert \\alpha \\rvert < 360^\\circ$ forgatásnál kizárólag a forgatás **$O$ középpontja** marad helyben, minden más pont elmozdul.`,
      questionTypeBadge: 'Forgatás tulajdonságai',
    },
    {
      id: 'forg8-e-3',
      question: `Az ábrán látható négyzethálón a $P$ pontot az $O$ pont körül **$+90^\\circ$-kal** (óramutatóval ellentétesen) elforgatjuk. Melyik jelölt pont lesz a $P'$ kép?`,
      options: ['Az $A$ pont', 'A $B$ pont', 'A $C$ pont', 'A $D$ pont'],
      correctAnswer: 0,
      explanation: `$O$-ból $P$-be $3$ lépés jobbra és $1$ lépés felfelé vezet. $+90^\\circ$-os forgatásnál ebből **$1$ balra, $3$ fel** lesz, ami pontosan az **$A$ pontba** mutat.`,
      questionTypeBadge: 'Négyzethálós forgatás',
      figure: (
        <GridRotationFigure
          cols={10}
          rows={8}
          origin={[5, 4]}
          shape={[{ x: 8, y: 5, label: 'P' }]}
          angleDeg={90}
          showImage={false}
          showStepsForVertex={0}
          showRotationArc={false}
          candidatePoints={[
            { x: 4, y: 7, label: 'A', color: '#059669' },
            { x: 6, y: 1, label: 'B', color: '#d97706' },
            { x: 2, y: 3, label: 'C', color: '#e11d48' },
            { x: 2, y: 5, label: 'D', color: '#7c3aed' },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-e-4',
      question: `Mekkora egy szabályos hatszög legkisebb forgásszöge a középpontja körül?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `A szabályos $n$-szög legkisebb forgásszöge $\\frac{360^\\circ}{n}$, tehát hatszögnél $\\frac{360^\\circ}{6} = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög forgásszöge',
    },
    {
      id: 'forg8-e-5',
      question: `Az $\\triangle ABC$ derékszögű háromszöget az $O$ pont körül $+90^\\circ$-kal elforgattuk az $\\triangle A'B'C'$ háromszögbe ($\\sphericalangle CAB = 90^\\circ$). Ha $\\sphericalangle ABC = 35^\\circ$, hány fokos az $\\sphericalangle A'C'B'$ szög?`,
      options: ['$35^\\circ$', '$45^\\circ$', '$55^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ - 35^\\circ = 55^\\circ$. Mivel a forgatás szögtartó, $\\sphericalangle A'C'B' = \\sphericalangle ACB = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Egybevágóság és szögtartás',
      figure: (
        <RotationPropertiesTriangleFigure
          mode="right-triangle-congruence"
          angleDeg={90}
          showAngleLabel={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-e-6',
      question: `Melyik másik geometriai transzformációval egyezik meg pontosan az $O$ pont körüli $180^\\circ$-os forgatás?`,
      options: [
        'Tengelyes tükrözéssel',
        'Az $O$ pontra vonatkozó középpontos tükrözéssel',
        'Eltolással',
        'Nagyítással',
      ],
      correctAnswer: 1,
      explanation: `A $180^\\circ$-os elforgatás minden $P$ pontot a vele ellentétes irányba, $OP = OP'$ távolságra visz át — azaz $O$ az $PP'$ szakasz felezőpontja lesz, ami pontosan az **$O$ pontra vett középpontos tükrözés**.`,
      questionTypeBadge: 'Különleges forgatásszög',
    },
    {
      id: 'forg8-e-7',
      question: `Mekkora az ábrán látható négyzet legkisebb forgásszöge a szimmetriaközéppontja körül?`,
      options: ['$45^\\circ$', '$90^\\circ$', '$120^\\circ$', '$180^\\circ$'],
      correctAnswer: 1,
      explanation: `A négyzet $4$ egyenlő oldalú szabályos sokszög, így legkisebb forgásszöge $\\frac{360^\\circ}{4} = \\mathbf{90^\\circ}$.`,
      questionTypeBadge: 'Forgásszimmetria',
      figure: (
        <RotationalSymmetryFigure
          shape="square"
          angleLabel="?"
          showCenterRightAngle={false}
          maxWidth={350}
        />
      ),
    },
    {
      id: 'forg8-e-8',
      question: `Hogyan változik egy háromszög körüljárási iránya egy $-75^\\circ$-os elforgatás után?`,
      options: [
        'Nem változik meg, megegyező marad',
        'Ellentétes lesz',
        'Csak $90^\\circ$-nál marad meg',
        'Attól függ, hogy a háromszög hegyesszögű-e',
      ],
      correctAnswer: 0,
      explanation: `A forgatás **megtartja a körüljárási irányt**, függetlenül a forgatás szögétől és irányától (ellentétben a tengelyes tükrözéssel).`,
      questionTypeBadge: 'Körüljárási irány',
    },
    {
      id: 'forg8-e-9',
      question: `Az $OP$ szakaszt az $O$ pont körül $+80^\\circ$-kal elforgatjuk az $OP'$ szakaszba. Hány fokos az $\\sphericalangle OPP'$ szög?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$80^\\circ$', '$100^\\circ$'],
      correctAnswer: 1,
      explanation: `$OP = OP'$ miatt az $\\triangle OPP'$ háromszög egyenlő szárú, $O$-nál lévő szárszöge $80^\\circ$. Ezért $\\sphericalangle OPP' = \\frac{180^\\circ - 80^\\circ}{2} = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög forgatással',
      figure: (
        <RotatedAngleFigure
          variant="isosceles-sweep"
          angleDeg={80}
          alphaLabel="+80°"
          baseAngleLabel="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-e-10',
      question: `Melyik síkidom **NEM** forgásszimmetrikus?`,
      options: [
        'Szabályos ötszög',
        'Paralelogramma',
        'Rombusz',
        'Nem szabályos, csak tengelyesen szimmetrikus egyenlő szárú háromszög',
      ],
      correctAnswer: 3,
      explanation: `A szabályos ötszög ($72^\\circ$), a paralelogramma ($180^\\circ$) és a rombusz ($180^\\circ$) mind forgásszimmetrikus. Egy nem szabályos egyenlő szárú háromszöget csak $360^\\circ$-kal forgatva kapjuk vissza önmagát.`,
      questionTypeBadge: 'Forgásszimmetrikus alakzatok',
    },
  ],

  medium: [
    {
      id: 'forg8-m-1',
      question: `Az ábrán látható négyzethálón az $\\triangle ABC$ háromszöget az $O$ pont körül **$-90^\\circ$-kal** (óramutatóval megegyezően) elforgatjuk. Melyik jelölt pont lesz az $A$ csúcs $A'$ képe?`,
      options: ['A $P$ pont', 'A $Q$ pont', 'Az $R$ pont', 'Az $S$ pont'],
      correctAnswer: 0,
      explanation: `$O$-ból $A$-ba $2$ jobbra és $2$ fel vezet. $-90^\\circ$-os (óra szerinti) forgatásnál a „$j$ jobbra, $f$ fel” lépésből **„$f$ jobbra, $j$ le”** lesz, vagyis **$2$ jobbra, $2$ le**, ami a **$P$ pont**.`,
      questionTypeBadge: 'Negatív forgatás négyzethálón',
      figure: (
        <GridRotationFigure
          cols={10}
          rows={8}
          origin={[5, 4]}
          shape={[
            { x: 7, y: 6, label: 'A' },
            { x: 9, y: 5, label: 'B' },
            { x: 7, y: 4, label: 'C' },
          ]}
          angleDeg={-90}
          showImage={false}
          showRotationArc={false}
          candidatePoints={[
            { x: 7, y: 2, label: 'P', color: '#059669' },
            { x: 3, y: 6, label: 'Q', color: '#d97706' },
            { x: 3, y: 2, label: 'R', color: '#e11d48' },
            { x: 5, y: 1, label: 'S', color: '#7c3aed' },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-m-2',
      question: `Az ábrán az $AB$ szakaszt az $O$ pont körül $+90^\\circ$-kal elforgattuk $A'B'$-be. Ha az $\\triangle OAB$ háromszögben $\\sphericalangle OAB = 70^\\circ$ és $\\sphericalangle OBA = 58^\\circ$, hány fokos az $\\sphericalangle BOA'$ szög?`,
      options: ['$12^\\circ$', '$38^\\circ$', '$52^\\circ$', '$70^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $\\triangle OAB$ háromszögben $\\sphericalangle AOB = 180^\\circ - 70^\\circ - 58^\\circ = 52^\\circ$. Mivel $\\sphericalangle AOA' = 90^\\circ$ és az $OB$ félegyenes az $OA$ és $OA'$ között halad, ezért $\\sphericalangle BOA' = 90^\\circ - 52^\\circ = \\mathbf{38^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás 90°-os forgatással',
      figure: (
        <RotationPropertiesTriangleFigure
          mode="perpendicular-segments"
          showAngleLabel={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-m-3',
      question: `Hány olyan $0^\\circ < \\alpha < 360^\\circ$ forgatási szög van, amellyel az ábrán látható szabályos ötszöget az $O$ középpontja körül elforgatva önmagába visszük át?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 2,
      explanation: `A szabályos ötszög legkisebb forgásszöge $360^\\circ : 5 = 72^\\circ$. A $360^\\circ$-nál kisebb pozitív többszörösei: $72^\\circ, 144^\\circ, 216^\\circ, 288^\\circ$, tehát **$4$ darab** ilyen szög van.`,
      questionTypeBadge: 'Szimmetriaforgatások száma',
      figure: (
        <RotationalSymmetryFigure
          shape="pentagon"
          angleLabel="?"
          maxWidth={350}
        />
      ),
    },
    {
      id: 'forg8-m-4',
      question: `Melyik állítás **IGAZ** a forgásszimmetriára és a középpontos szimmetriára?`,
      options: [
        'Minden forgásszimmetrikus alakzat középpontosan szimmetrikus is',
        'Minden középpontosan szimmetrikus alakzat forgásszimmetrikus $180^\\circ$-kal',
        'A szabályos háromszög középpontosan szimmetrikus',
        'A paralelogramma legkisebb forgásszöge $90^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `A középpontos szimmetria pontosan a $180^\\circ$-os forgásszimmetria, így minden középpontosan szimmetrikus síkidom egyben forgásszimmetrikus is. A szabályos háromszög viszont forgásszimmetrikus ($120^\\circ$), mégsem középpontosan szimmetrikus.`,
      questionTypeBadge: 'Szimmetriafajták kapcsolata',
    },
    {
      id: 'forg8-m-5',
      question: `Az $\\triangle ABC$ háromszöget a $C$ csúcsa körül $+64^\\circ$-kal elforgatjuk az $\\triangle A'B'C$ helyzetbe. Hány fokos az $\\sphericalangle CAA'$ szög?`,
      options: ['$32^\\circ$', '$52^\\circ$', '$58^\\circ$', '$64^\\circ$'],
      correctAnswer: 2,
      explanation: `A $C$ középpontú elforgatás miatt $CA = CA'$ és $\\sphericalangle ACA' = 64^\\circ$. Az $\\triangle CAA'$ egyenlő szárú háromszögben $\\sphericalangle CAA' = \\frac{180^\\circ - 64^\\circ}{2} = \\mathbf{58^\\circ}$.`,
      questionTypeBadge: 'Háromszög forgatása csúcs körül',
      figure: (
        <RotatedAngleFigure
          variant="triangle-around-vertex"
          angleDeg={64}
          alphaLabel="+64°"
          baseAngleLabel="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-m-6',
      question: `Egy négyzethálón az $O$ pontból a $P$ pontba $5$ lépés balra és $3$ lépés lefelé vezet. Hogyan jutunk el $O$-ból a $180^\\circ$-kal elforgatott $P'$ pontba?`,
      options: [
        '$3$ jobbra, $5$ fel',
        '$5$ balra, $3$ fel',
        '$3$ balra, $5$ le',
        '$5$ jobbra, $3$ fel',
      ],
      correctAnswer: 3,
      explanation: `$180^\\circ$-os forgatásnál (középpontos tükrözésnél) mindkét irány az ellentettjére fordul: $5$ balra $\\to$ **$5$ jobbra**, $3$ le $\\to$ **$3$ fel**.`,
      questionTypeBadge: 'Félfordulat négyzethálón',
    },
    {
      id: 'forg8-m-7',
      question: `Az $O$ pont körül a $P$ pontot először $+110^\\circ$-kal ($P'$), majd ugyanazon $O$ pont körül $-20^\\circ$-kal forgatjuk el ($P''$). Mekkora az eredő forgatási szög és az $\\sphericalangle OPP''$ szög?`,
      options: [
        '$+130^\\circ$ és $25^\\circ$',
        '$+90^\\circ$ és $45^\\circ$',
        '$+90^\\circ$ és $90^\\circ$',
        '$-90^\\circ$ és $45^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Azonos középpont körüli forgatások összeadódnak: $+110^\\circ + (-20^\\circ) = \\mathbf{+90^\\circ}$. Ekkor az $\\triangle OPP''$ derékszögű egyenlő szárú háromszög, így $\\sphericalangle OPP'' = \\frac{180^\\circ - 90^\\circ}{2} = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Egymás utáni forgatások',
      figure: (
        <SuccessiveRotationFigure
          angle1Deg={110}
          angle2Deg={-20}
          label1="+110°"
          label2="−20°"
          totalLabel="?"
          hideFinal
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-m-8',
      question: `Egy szabályos sokszög legkisebb forgásszöge $30^\\circ$. Hány oldala van ennek a sokszögnek?`,
      options: ['$8$', '$10$', '$12$', '$15$'],
      correctAnswer: 2,
      explanation: `Mivel $\\frac{360^\\circ}{n} = 30^\\circ$, ezért $n = \\frac{360^\\circ}{30^\\circ} = \\mathbf{12}$ oldala van.`,
      questionTypeBadge: 'Oldalszám forgásszögből',
    },
    {
      id: 'forg8-m-9',
      question: `Az ábrán látható négyzethálón az $\\triangle ABC$ háromszöget az $O$ pont körül $180^\\circ$-kal elforgatjuk. Hogyan jutunk el $O$-ból a $C'$ képcsúcsba?`,
      options: [
        '$3$ jobbra, $3$ le',
        '$3$ balra, $3$ le',
        '$3$ balra, $3$ fel',
        '$2$ balra, $3$ le',
      ],
      correctAnswer: 1,
      explanation: `Az ábráról leolvasható, hogy $O$-ból $C$-be **$3$ jobbra, $3$ fel** vezet az út. $180^\\circ$-os elforgatás után az ellentétes irányba lépünk: **$3$ balra, $3$ le**.`,
      questionTypeBadge: 'Sokszög 180°-os forgatása',
      figure: (
        <GridRotationFigure
          cols={10}
          rows={8}
          origin={[5, 4]}
          shape={[
            { x: 6, y: 4, label: 'A' },
            { x: 8, y: 4, label: 'B' },
            { x: 8, y: 7, label: 'C' },
          ]}
          angleDeg={180}
          showImage={false}
          showRotationArc={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-m-10',
      question: `Az $e$ és $f$ egyenesek $40^\\circ$-os hegyesszöget zárnak be egymással. Ha csak az $e$ egyenest elforgatjuk a sík egy $O$ pontja körül $+90^\\circ$-kal az $e'$ egyenesbe, hány fokos hegyesszöget zár be az $e'$ egyenes az $f$ egyenessel?`,
      options: ['$40^\\circ$', '$45^\\circ$', '$50^\\circ$', '$130^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel a $90^\\circ$-os elforgatás miatt $e' \\perp e$, az $e'$, $e$ és $f$ egyenesek által bezárt derékszögű háromszögben (vagy egy közös metszéspontba tolva) a keresett hegyesszög $90^\\circ - 40^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Egyenesek szöge 90°-os forgatás után',
    },
  ],

  hard: [
    {
      id: 'forg8-h-1',
      question: `Az $ABCD$ négyzet belsejében lévő $P$ pontra $\\sphericalangle APB = 118^\\circ$. Az $\\triangle ABP$ háromszöget az $A$ csúcs körül $+90^\\circ$-kal elforgatjuk az $\\triangle ADP'$ háromszögbe. Hány fokos a $\\sphericalangle BPP'$ szög?`,
      options: ['$45^\\circ$', '$118^\\circ$', '$153^\\circ$', '$163^\\circ$'],
      correctAnswer: 3,
      explanation: `Mivel $AP = AP'$ és $\\sphericalangle PAP' = 90^\\circ$, az $\\triangle APP'$ derékszögű egyenlő szárú háromszög, így $\\sphericalangle APP' = 45^\\circ$. A $P$ pontnál a két szomszédos szög összege: $\\sphericalangle BPP' = \\sphericalangle APB + \\sphericalangle APP' = 118^\\circ + 45^\\circ = \\mathbf{163^\\circ}$.`,
      questionTypeBadge: 'Négyzetben elforgatott háromszög',
      figure: (
        <RotatedAngleFigure
          variant="square-on-side"
          angleDeg={90}
          alphaLabel="+90°"
          extraAngleLabel="118°"
          baseAngleLabel="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-h-2',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle ACB = 34^\\circ$. A háromszöget a $C$ csúcsa körül $+76^\\circ$-kal elforgatjuk az $\\triangle A'B'C$ helyzetbe (az $A$-ból $A'$-be vezető pozitív forgás áthalad a $CB$ félegyenesen). Hány fokos az $\\sphericalangle BCA'$ szög?`,
      options: ['$34^\\circ$', '$42^\\circ$', '$52^\\circ$', '$110^\\circ$'],
      correctAnswer: 1,
      explanation: `A $CA$ és $CA'$ sugarak szöge $\\sphericalangle ACA' = 76^\\circ$, a közbülső $CB$ félegyenes pedig $\\sphericalangle ACB = 34^\\circ$-ot zár be $CA$-val. Ezért $\\sphericalangle BCA' = 76^\\circ - 34^\\circ = \\mathbf{42^\\circ}$.`,
      questionTypeBadge: 'Forgatásszög felbontása',
      figure: (
        <RotatedAngleFigure
          variant="triangle-around-vertex"
          angleDeg={76}
          alphaLabel="+76°"
          extraAngleLabel="34°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-h-3',
      question: `Egy négyzethálón az $A$ pontból a $B$ pontba $2$ lépés jobbra és $1$ lépés felfelé vezet. Egy ismeretlen $O$ rácspont körüli $+90^\\circ$-os elforgatás után $O$-ból az $A'$ képcsúcsba $1$ lépés balra és $3$ lépés felfelé jutunk. Hogyan jutunk el $O$-ból a $B$ pontba?`,
      options: [
        '$1$ jobbra, $2$ fel',
        '$3$ jobbra, $1$ fel',
        '$5$ jobbra, $2$ fel',
        '$1$ balra, $4$ fel',
      ],
      correctAnswer: 2,
      explanation: `Visszafelé a $+90^\\circ$-os szabályból: ha $O \\to A'$ ($1$ balra, $3$ fel), akkor az eredeti $O \\to A$ lépés **$3$ jobbra, $1$ fel** volt (mert $3$ jobbra, $1$ fel $+90^\\circ$ alatt $1$ balra, $3$ fel lesz). Innen $B$-hez még $2$ jobbra és $1$ fel lépünk: $O \\to B$ = **$5$ jobbra, $2$ fel**.`,
      questionTypeBadge: 'Középpont visszafejtése',
    },
    {
      id: 'forg8-h-4',
      question: `Az $O$ pont körül a $P$ pontot először $+68^\\circ$-kal ($P'$), majd ugyanazon $O$ pont körül $+52^\\circ$-kal tovább forgatjuk ($P''$). Hány fokos az $\\sphericalangle OPP''$ szög?`,
      options: ['$30^\\circ$', '$34^\\circ$', '$60^\\circ$', '$120^\\circ$'],
      correctAnswer: 0,
      explanation: `Az eredő forgatási szög $\\sphericalangle POP'' = 68^\\circ + 52^\\circ = 120^\\circ$. Mivel $OP = OP''$, az $\\triangle OPP''$ egyenlő szárú háromszög, így $\\sphericalangle OPP'' = \\frac{180^\\circ - 120^\\circ}{2} = \\mathbf{30^\\circ}$.`,
      questionTypeBadge: 'Kettős forgatás szögszámítása',
      figure: (
        <SuccessiveRotationFigure
          angle1Deg={68}
          angle2Deg={52}
          label1="+68°"
          label2="+52°"
          totalLabel="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-h-5',
      question: `Hány olyan egybevágósági transzformáció (forgatás vagy tükrözés, beleértve a $0^\\circ$-os helybenhagyást is) van, amely az ábrán látható négyágú szélkereket önmagába viszi át?`,
      options: ['$3$', '$4$', '$8$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `A szélkeréknek **nincs egyetlen szimmetriatengelye sem** (minden szárny ugyanabba az irányba hajlik), viszont $90^\\circ$-onként forgásszimmetrikus: a $0^\\circ$-os, $90^\\circ$-os, $180^\\circ$-os és $270^\\circ$-os forgatások viszik önmagába, ez összesen **$4$** egybevágóság.`,
      questionTypeBadge: 'Szimmetriatranszformációk száma',
      figure: (
        <RotationalSymmetryFigure
          shape="pinwheel"
          angleLabel="?"
          showCenterRightAngle={false}
          maxWidth={350}
        />
      ),
    },
    {
      id: 'forg8-h-6',
      question: `Egy szabályos $n$-szög egyik csúcsából a szomszédos csúcsba a középpont körüli $+36^\\circ$-os forgatással jutunk el. Hány fokos ennek a sokszögnek egy belső szöge?`,
      options: ['$108^\\circ$', '$135^\\circ$', '$144^\\circ$', '$150^\\circ$'],
      correctAnswer: 2,
      explanation: `A sokszög oldalszáma $n = \\frac{360^\\circ}{36^\\circ} = 10$ (szabályos tízszög). Egy külső szöge $36^\\circ$, így egy belső szöge $180^\\circ - 36^\\circ = \\mathbf{144^\\circ}$.`,
      questionTypeBadge: 'Forgásszög és belső szög',
    },
    {
      id: 'forg8-h-7',
      question: `Az ábrán az $\\triangle ABC$ derékszögű háromszöget az $O$ pont körül $+90^\\circ$-kal elforgattuk az $\\triangle A'B'C'$ háromszögbe. Ha $\\sphericalangle OAB = 148^\\circ$ és $\\sphericalangle OBA = 14^\\circ$ (az $OB$ félegyenes pedig az $OA$ és $OA'$ között halad), hány fokos az $\\sphericalangle BOA'$ szög?`,
      options: ['$18^\\circ$', '$32^\\circ$', '$72^\\circ$', '$108^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $\\triangle OAB$ háromszög szögösszegéből $\\sphericalangle AOB = 180^\\circ - 148^\\circ - 14^\\circ = 18^\\circ$. Mivel az $A$ pont $+90^\\circ$-kal fordult el $A'$-be az $O$ körül, $\\sphericalangle AOA' = 90^\\circ$, így $\\sphericalangle BOA' = 90^\\circ - 18^\\circ = \\mathbf{72^\\circ}$.`,
      questionTypeBadge: 'Forgatási sugárszögek',
      figure: (
        <RotationPropertiesTriangleFigure
          mode="right-triangle-congruence"
          angleDeg={90}
          showAngleLabel
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-h-8',
      question: `Egy szabályos háromszög ($\\triangle ABC$) forgásszimmetria-középpontja $O$ ($OA = OB = OC$). Ha a háromszöget $O$ körül $+120^\\circ$-kal elforgatjuk, $A$ a $B$-be, $B$ a $C$-be kerül. Hány fokos az $\\sphericalangle OAB$ szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
      correctAnswer: 0,
      explanation: `Mivel $OA = OB$ és $\\sphericalangle AOB = 120^\\circ$, az $\\triangle OAB$ egyenlő szárú háromszög, így $\\sphericalangle OAB = \\frac{180^\\circ - 120^\\circ}{2} = \\mathbf{30^\\circ}$.`,
      questionTypeBadge: 'Szabályos háromszög forgatása',
    },
    {
      id: 'forg8-h-9',
      question: `Az ábrán látható négyzethálón az $\\triangle ABC$ háromszöget az $O$ pont körül először $180^\\circ$-kal, majd az új helyzetéből ugyanazon $O$ pont körül $+90^\\circ$-kal forgatjuk el. Hány lépéssel jutunk el $O$-ból a $B$ csúcs végső $B''$ képébe?`,
      options: [
        '$2$ balra, $3$ fel',
        '$2$ jobbra, $3$ le',
        '$3$ balra, $2$ le',
        '$3$ jobbra, $2$ le',
      ],
      correctAnswer: 1,
      explanation: `Az eredő elforgatás $180^\\circ + 90^\\circ = 270^\\circ$ (CCW), ami megegyezik egy **$-90^\\circ$-os** (CW) elforgatással! Mivel $O$-ból $B$-be $3$ jobbra, $2$ fel vezet, $-90^\\circ$ után ebből **$2$ jobbra, $3$ le** lesz.`,
      questionTypeBadge: 'Összetett négyzethálós forgatás',
      figure: (
        <GridRotationFigure
          cols={10}
          rows={8}
          origin={[5, 4]}
          shape={[
            { x: 7, y: 4, label: 'A' },
            { x: 8, y: 6, label: 'B' },
            { x: 6, y: 6, label: 'C' },
          ]}
          angleDeg={-90}
          showImage={false}
          showRotationArc={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'forg8-h-10',
      question: `Az $OP$ szakaszt az $O$ pont körül egy $\\alpha$ ($0^\\circ < \\alpha < 180^\\circ$) szöggel elforgatjuk az $OP'$ szakaszba. Az $\\triangle OPP'$ háromszögben az $\\alpha$ forgatási szög pontosan $15^\\circ$-kal nagyobb az $\\sphericalangle OPP'$ alapszögnél. Hány fokos az $\\alpha$ forgatási szög?`,
      options: ['$55^\\circ$', '$65^\\circ$', '$70^\\circ$', '$75^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen $\\sphericalangle OPP' = x$. Ekkor $\\alpha = x + 15^\\circ$. Mivel $OP = OP'$, az $\\triangle OPP'$ szögösszege: $(x + 15^\\circ) + x + x = 180^\\circ \\implies 3x = 165^\\circ \\implies x = 55^\\circ$, tehát $\\alpha = 55^\\circ + 15^\\circ = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Egyenletes forgatási feladat',
    },
  ],

  cheatSheets: [
    {
      title: 'A forgatás fogalma és tulajdonságai',
      items: [
        'Adott az $O$ középpont és az $\\alpha$ szög: $OP = OP\'$ és $\\sphericalangle POP\' = \\alpha$.',
        'Pozitív ($+$) irány: óramutató járásával **ellentétes**; negatív ($-$): óramutató járásával **megegyező**.',
        'Egybevágósági transzformáció: távolság- és szögtartó, **megtartja a körüljárási irányt**.',
        'Fixpontok: $0^\\circ < \\lvert \\alpha \\rvert < 360^\\circ$ esetén csak az **$O$ pont**; $180^\\circ$-os forgatás = középpontos tükrözés.',
      ],
    },
    {
      title: 'Forgatás négyzethálón (lépésszabály)',
      items: [
        'Ha $O \\to P$: $j$ jobbra, $f$ fel:',
        '**$+90^\\circ$** (óra elleni): $f$ balra, $j$ fel.',
        '**$-90^\\circ$** (óra szerinti): $f$ jobbra, $j$ le.',
        '**$180^\\circ$** (félfordulat): $j$ balra, $f$ le.',
        '$90^\\circ$-os elforgatásnál minden szakasz és képe **merőleges egymásra** ($AB \\perp A\'B\'$).',
      ],
    },
    {
      title: 'Forgásszimmetrikus alakzatok',
      items: [
        'Szabályos $n$-szög legkisebb forgásszöge: $\\frac{360^\\circ}{n}$.',
        'Szabályos háromszög: $120^\\circ$; négyzet: $90^\\circ$; szabályos ötszög: $72^\\circ$; szabályos hatszög: $60^\\circ$.',
        'Paralelogramma, téglalap, rombusz: $180^\\circ$ (középpontosan szimmetrikus).',
        'Páratlan oldalszámú szabályos sokszög (pl. háromszög, ötszög) forgásszimmetrikus, de **nem** középpontosan szimmetrikus.',
      ],
    },
    {
      title: 'Szögszámítás és egymás utáni forgatások',
      items: [
        '$OP = OP\'$ miatt az $\\triangle OPP\'$ mindig **egyenlő szárú**, így $\\sphericalangle OPP\' = \\frac{180^\\circ - \\alpha}{2}$.',
        'Ha $\\alpha = 90^\\circ$, akkor $\\triangle OPP\'$ derékszögű egyenlő szárú: alapszögei **$45^\\circ$**-osak.',
        'Azonos $O$ középpont körüli egymás utáni forgatások szögei előjelesen összeadódnak: $\\alpha_1 + \\alpha_2$.',
      ],
    },
  ],
};
