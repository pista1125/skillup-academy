import type { ExamType, LessonBlock } from '../../../types';
import {
  CircumcenterAngleRadiusFigure,
  CircumcenterByTriangleTypeFigure,
  CircumcenterObtuseAngleFigure,
  PerpBisectorConstructionFigure,
  PerpBisectorDefinitionFigure,
  PerpBisectorHalfPlanesFigure,
  PerpBisectorTriangleSideFigure,
  ThreePointsCircleConstructionFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const felezoMerolegesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szakaszfelező merőlegessel kapcsolatos feladatok három fő típusba tartoznak: **szerkesztési kérdések** (milyen körzőnyílás kell, miért metszi két pontban egymást a két körív), **távolság- és félsíkfeladatok** (melyik végponthoz van közelebb egy pont, találkozási pont keresése adott egyenesen), valamint **számítási feladatok** a $PA = PB$ tulajdonság, a szakasz felezése ($AF = FB$) és a keletkező egyenlő szárú, illetve derékszögű háromszögek segítségével.`,
    typicalTasks: [
      'Számítsd ki a PAB háromszög kerületét vagy hiányzó oldalát a PA = PB tulajdonsággal!',
      'Döntsd el, melyik körzőnyílással szerkeszthető meg az AB szakasz felezőmerőlegese!',
      'Döntsd el a félsíkok alapján, melyik végponthoz van közelebb egy adott pont!',
      'Számítsd ki a felezőmerőlegesen lévő pont és a végpontok által bezárt szöget!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szakaszfelező merőleges **ponthalmaz-szerepe** mellett kiemelten fontos a **három oldalfelező merőleges metszéspontja ($K$)**, vagyis a **köré írt kör középpontja**. Gyakran kérdezik, hol található $K$ hegyes-, derék- és tompaszögű háromszögben, mekkora a derékszögű háromszög köré írt körének sugara ($R = \\frac{c}{2}$), milyen szögek adódnak a $KA = KB = KC = R$ egyenlő szárú háromszögekből, illetve hogyan szerkesztünk három ponton átmenő kört.`,
    typicalTasks: [
      'Határozd meg a köré írt kör K középpontjának helyét a háromszög szögei alapján!',
      'Számítsd ki egy derékszögű háromszög köré írt körének sugarát vagy átmérőjét az átfogóból!',
      'Szögszámítás a KA = KB = KC = R egyenlő szárú háromszögek segítségével (belül és kívül eső K esetén is)!',
      'Három ponttól egyenlő távolságra lévő pont (kút, találkozási pont) megtalálása!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 2 hatodik + 2 nyolcadik ───────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egyenlő távolság a végpontoktól és szakaszfelezés',
    difficulty: 1,
    basedOn: 'A szakaszfelező merőleges fogalma és tulajdonsága',
    levels: HATODIK,
    problem: `Az $AB$ szakasz hossza $10\\text{ cm}$, felezőmerőlegese az $f$ egyenes, amely az $F$ pontban metszi az $AB$ szakaszt. Az $f$ egyenesen felveszünk egy $P$ pontot úgy, hogy $PA = 7{,}5\\text{ cm}$.
a) Mekkora az $AF$ szakasz hossza?
b) Mekkora a $PAB$ háromszög kerülete?`,
    figure: (
      <PerpBisectorDefinitionFigure
        leftHalfLabel="?"
        rightHalfLabel="FB"
        paLabel="7,5 cm"
        pbLabel="?"
        title="P az AB szakasz felezőmerőlegesén"
        footer="Adott: AB = 10 cm és PA = 7,5 cm. Keresett: AF és PB."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel a felezőmerőleges pontosan áthalad az $AB$ szakasz $F$ felezőpontján:
$$AF = \\frac{AB}{2} = \\frac{10}{2} = \\mathbf{5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $P$ rajta van az $AB$ szakasz felezőmerőlegesén, egyenlő távolságra van a két végponttól, vagyis $PB = PA = 7{,}5\\text{ cm}$. Így a $PAB$ háromszög kerülete:
$$K_{PAB} = AB + PA + PB = 10 + 7{,}5 + 7{,}5 = \\mathbf{25\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $AF = \\mathbf{5\\text{ cm}}$; b) $K_{PAB} = \\mathbf{25\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Melyik végponthoz van közelebb a pont?',
    difficulty: 1,
    basedOn: 'A szakaszfelező merőleges mint ponthalmaz és a félsíkok',
    levels: HATODIK,
    problem: `Az $AB$ szakasz hossza $14\\text{ cm}$, felezőmerőlegese az $f$ egyenes. Három pontról a következőket tudjuk:
- A $Q$ pont az $f$ egyenes $A$-t tartalmazó félsíkjában van.
- A $P$ pont rajta fekszik az $f$ egyenesen, és $PB = 9\\text{ cm}$.
- Az $R$ pontra igaz, hogy $RA = 11\\text{ cm}$ és $RB = 8\\text{ cm}$.
a) Melyik végponthoz van közelebb $Q$, és melyik félsíkban található $R$?
b) Mekkora a $PA$ szakasz hossza?`,
    figure: <PerpBisectorHalfPlanesFigure />,
    steps: [
      {
        text: `**a)** A felezőmerőleges által leválasztott $A$-oldali félsík minden pontja $A$-hoz van közelebb, ezért **$Q$ az $A$ végponthoz van közelebb** ($QA < QB$).
Az $R$ pontnál $RB = 8\\text{ cm} < 11\\text{ cm} = RA$, tehát $R$ a $B$ végponthoz van közelebb — így **$R$ a $B$-t tartalmazó félsíkban** helyezkedik el.`,
      },
      {
        text: `**b)** Mivel $P$ az $AB$ felezőmerőlegesén fekszik, egyenlő távolságra van $A$-tól és $B$-től:
$$PA = PB = \\mathbf{9\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $Q$ az **$A$** végponthoz van közelebb; $R$ a **$B$-t tartalmazó félsíkban** van; b) $PA = \\mathbf{9\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög köré írt körének sugara',
    difficulty: 1,
    basedOn: 'A középpont helye a háromszög fajtájától függően',
    levels: NYOLCADIK,
    problem: `Egy derékszögű $ABC$ háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$, átfogója $AB = 10\\text{ cm}$.
a) Hol helyezkedik el a háromszög köré írt körének $K$ középpontja?
b) Mekkora a köré írt kör $R$ sugara?`,
    figure: (
      <CircumcenterAngleRadiusFigure
        mode="right-triangle-hypotenuse"
        hypotenuseLabel="10 cm"
        radiusLabel="?"
        title="Derékszögű háromszög köré írt köre"
        footer="Az átfogó hossza AB = 10 cm. Mekkora az R sugár?"
      />
    ),
    steps: [
      {
        text: `**a)** Derékszögű háromszögben a három oldalfelező merőleges pontosan az **átfogó felezőpontjában** metszi egymást (Thalész-tétel megfordítása), tehát $K$ az $AB$ átfogó felezőpontja.`,
      },
      {
        text: `**b)** Mivel $K$ felezi az $AB$ átfogót, a köré írt kör sugara az átfogó fele:
$$R = KA = KB = \\frac{AB}{2} = \\frac{10}{2} = \\mathbf{5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) Az $AB$ átfogó felezőpontjában; b) $R = \\mathbf{5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'A köré írt kör középpontjának helye három háromszögben',
    difficulty: 1,
    basedOn: 'A középpont helye a háromszög fajtájától függően',
    levels: NYOLCADIK,
    problem: `Döntsd el az alábbi három háromszögről, hogy a köré írt kör $K$ középpontja a háromszög **belsejében**, **egyik oldalán**, vagy a **háromszögön kívül** található!
a) Az első háromszög két szöge $54^\\circ$ és $62^\\circ$.
b) A második háromszög két szöge $37^\\circ$ és $53^\\circ$.
c) A harmadik háromszög két szöge $28^\\circ$ és $46^\\circ$.`,
    figure: <CircumcenterByTriangleTypeFigure variant="all" />,
    steps: [
      {
        text: `**a)** A harmadik szög: $180^\\circ - (54^\\circ + 62^\\circ) = 64^\\circ$. Mindhárom szög kisebb $90^\\circ$-nál (hegyesszögű háromszög), ezért $K$ a **háromszög belsejében** van.`,
      },
      {
        text: `**b)** A harmadik szög: $180^\\circ - (37^\\circ + 53^\\circ) = 90^\\circ$. A háromszög derékszögű, ezért $K$ az **átfogó felezőpontjában** (a háromszög leghosszabb oldalán) található.`,
      },
      {
        text: `**c)** A harmadik szög: $180^\\circ - (28^\\circ + 46^\\circ) = 106^\\circ > 90^\\circ$. A háromszög tompaszögű, ezért $K$ a **háromszögön kívül** (a leghosszabb oldalon túl) helyezkedik el.`,
      },
    ],
    answer: `a) **belül** (hegyesszögű); b) az **átfogó felezőpontjában** (derékszögű); c) **kívül** (tompaszögű).`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 3 hatodik + 3 nyolcadik ───────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szerkesztési körzőnyílás és szögszámítás a felezőmerőlegesen',
    difficulty: 2,
    basedOn: 'Szerkesztés körzővel és vonalzóval',
    levels: HATODIK,
    problem: `Egy $9\\text{ cm}$-es $AB$ szakasz felezőmerőlegesét szerkesztjük körzővel és vonalzóval.
a) Melyik körzőnyílás alkalmas a következők közül: $3{,}5\\text{ cm}$; $4{,}5\\text{ cm}$; $6\\text{ cm}$? Indokold!
b) Ha a megszerkesztett felezőmerőlegesen felveszünk egy $P$ pontot, és $\\sphericalangle PAF = 52^\\circ$, mekkora a $\\sphericalangle APF$ és a $\\sphericalangle APB$ szög?`,
    figure: (
      <PerpBisectorConstructionFigure
        radiusLabel="r = ?"
        title="Melyik r körzőnyílással metszi egymást a két ív?"
        footer="Az AB szakasz hossza 9 cm."
      />
    ),
    steps: [
      {
        text: `**a)** A két körív pontosan akkor metszi egymást két különböző pontban, ha a körzőnyílás **szigorúan nagyobb** az $AB$ szakasz felénél ($\\frac{9}{2} = 4{,}5\\text{ cm}$):
- $3{,}5\\text{ cm} < 4{,}5\\text{ cm}$: a két ív nem éri el egymást.
- $4{,}5\\text{ cm} = \\frac{AB}{2}$: csak az $F$ felezőpontban érintenék egymást, nem kapunk két metszéspontot!
- **$6\\text{ cm} > 4{,}5\\text{ cm}$**: **ez a helyes körzőnyílás**.`,
      },
      {
        text: `**b)** A $PFA$ háromszög $F$-nél **derékszögű** ($90^\\circ$), ezért:
$$\\sphericalangle APF = 180^\\circ - 90^\\circ - 52^\\circ = \\mathbf{38^\\circ}.$$
Mivel a felezőmerőleges szimmetriatengelye a $PAB$ egyenlő szárú háromszögnek, $\\sphericalangle BPF = 38^\\circ$ is igaz, tehát:
$$\\sphericalangle APB = 38^\\circ + 38^\\circ = \\mathbf{76^\\circ}.$$`,
      },
    ],
    answer: `a) Csak a **$6\\text{ cm}$** alkalmas ($r > 4{,}5\\text{ cm}$); b) $\\sphericalangle APF = \\mathbf{38^\\circ}$ és $\\sphericalangle APB = \\mathbf{76^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög szögei és kerülete felezőmerőlegessel',
    difficulty: 2,
    basedOn: 'Számítások és egyenlő távolságok a felezőmerőlegesen',
    levels: HATODIK,
    problem: `Az $AB$ szakasz felezőmerőlegese az $F$ pontban metszi az $AB$ szakaszt. A felezőmerőlegesen felvett $P$ pontra tudjuk, hogy a $PAB$ háromszög kerülete $29\\text{ cm}$, $AF = 5{,}5\\text{ cm}$, és $\\sphericalangle APB = 64^\\circ$.
a) Mekkora az $AB$ és a $PA$ szakasz hossza?
b) Mekkora a $\\sphericalangle PAB$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $F$ felezi az $AB$ szakaszt:
$$AB = 2 \\cdot AF = 2 \\cdot 5{,}5 = \\mathbf{11\\text{ cm}}.$$
A $PAB$ háromszögben $PA = PB$, így a két szár összege $29 - 11 = 18\\text{ cm}$, vagyis:
$$PA = PB = \\frac{18}{2} = \\mathbf{9\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A $PAB$ egyenlő szárú háromszögben a két alapon fekvő szög egyenlő ($\\sphericalangle PAB = \\sphericalangle PBA$):
$$\\sphericalangle PAB = \\frac{180^\\circ - 64^\\circ}{2} = \\frac{116^\\circ}{2} = \\mathbf{58^\\circ}.$$`,
      },
    ],
    answer: `a) $AB = \\mathbf{11\\text{ cm}}$, $PA = \\mathbf{9\\text{ cm}}$; b) $\\sphericalangle PAB = \\mathbf{58^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Buszmegálló tervezése az egyenes úton (szöveges feladat)',
    difficulty: 2,
    basedOn: 'Találkozási pont és szöveges feladatok',
    levels: HATODIK,
    problem: `Két kis település ($A$ és $B$) mellett halad egy egyenes főút ($e$). A két település közös buszmegállót ($M$) szeretne építeni az $e$ főút mentén úgy, hogy a megálló légvonalban mindkét településtől pontosan ugyanolyan messze legyen.
a) Hogyan szerkeszthető meg az $M$ pont helye körzővel és vonalzóval?
b) Ha $M$ távolsága $A$-tól $3{,}4\\text{ km}$, és a két település közti légvonalbeli távolság $4{,}8\\text{ km}$, mekkora az $MAB$ háromszög kerülete?`,
    figure: <ThreePointsCircleConstructionFigure mode="road-meeting" />,
    steps: [
      {
        text: `**a)** Az $A$-tól és $B$-től egyenlő távolságra lévő pontok pontosan az $AB$ szakasz **$f$ felezőmerőlegesén** találhatók. Megszerkesztjük $AB$ felezőmerőlegesét körzővel ($r > \\frac{AB}{2}$), és ahol ez az $f$ egyenes **metszi az $e$ főutat**, ott van az $M$ buszmegálló!`,
      },
      {
        text: `**b)** Mivel $M$ az $AB$ felezőmerőlegesén fekszik, $MB = MA = 3{,}4\\text{ km}$. Az $MAB$ háromszög kerülete:
$$K_{MAB} = AB + MA + MB = 4{,}8 + 3{,}4 + 3{,}4 = \\mathbf{11{,}6\\text{ km}}.$$`,
      },
    ],
    answer: `a) Az $AB$ szakasz felezőmerőlegesének és az $e$ útnak a metszéspontja; b) $K_{MAB} = \\mathbf{11{,}6\\text{ km}}$.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás a köré írt kör sugarai segítségével',
    difficulty: 2,
    basedOn: 'A három oldalfelező merőleges és a köré írt kör',
    levels: NYOLCADIK,
    problem: `Az $ABC$ hegyesszögű háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle KAB = 32^\\circ$ és $\\sphericalangle KBC = 24^\\circ$.
a) Mekkora az $\\sphericalangle AKB$ szög?
b) Mekkora a háromszög $B$ csúcsánál lévő $\\beta = \\sphericalangle ABC$ belső szöge?`,
    figure: (
      <CircumcenterAngleRadiusFigure
        mode="isosceles-radii"
        givenAngle="32°"
        askedAngle="?"
        title="Szögszámítás a K középpontból húzott sugarakkal"
        footer="KA = KB = KC = R, és adott ∠KAB = 32°, ∠KBC = 24°."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $KA = KB = R$, a $KAB$ háromszög egyenlő szárú, alapon fekvő szögei egyenlők:
$$\\sphericalangle KBA = \\sphericalangle KAB = 32^\\circ.$$
A $KAB$ háromszög belső szögeinek összege $180^\\circ$, ezért:
$$\\sphericalangle AKB = 180^\\circ - 32^\\circ - 32^\\circ = \\mathbf{116^\\circ}.$$`,
      },
      {
        text: `**b)** Mivel $K$ hegyesszögű háromszögben a háromszög belsejében van, a $BK$ szakasz kettéosztja a $\\beta = \\sphericalangle ABC$ szöget:
$$\\beta = \\sphericalangle KBA + \\sphericalangle KBC = 32^\\circ + 24^\\circ = \\mathbf{56^\\circ}.$$`,
      },
    ],
    answer: `a) $\\sphericalangle AKB = \\mathbf{116^\\circ}$; b) $\\beta = \\mathbf{56^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Közös víztorony három településhez (három ponton átmenő kör)',
    difficulty: 2,
    basedOn: 'Találkozási pont és szöveges feladatok',
    levels: NYOLCADIK,
    problem: `Három falu ($A$, $B$ és $C$) nem egy egyenes mentén fekszik. A közös víztornyot ($K$) úgy szeretnék felépíteni, hogy mindhárom falutól pontosan azonos távolságra legyen.
a) Legalább hány szakaszfelező merőlegest kell megszerkeszteni a térképen $K$ megtalálásához?
b) Ha $K$-tól az $A$ falu $6{,}5\\text{ km}$-re van, és az $ABC$ háromszög $C$-nél derékszögű, milyen messze van egymástól $A$ és $B$?`,
    figure: <ThreePointsCircleConstructionFigure mode="three-points" />,
    steps: [
      {
        text: `**a)** Elég **két** szakaszfelező merőlegest (például az $AB$ és a $BC$ szakasz felezőmerőlegesét) megszerkeszteni! A metszéspontjukra $KA = KB$ és $KB = KC$, tehát automatikusan $KA = KB = KC$.`,
      },
      {
        text: `**b)** A víztorony a háromszög köré írt körének középpontja, így a kör sugara $R = KA = 6{,}5\\text{ km}$. Mivel az $ABC$ háromszög $C$-nél derékszögű, az $AB$ átfogó a köré írt kör átmérője:
$$AB = 2R = 2 \\cdot 6{,}5 = \\mathbf{13\\text{ km}}.$$`,
      },
    ],
    answer: `a) Legalább **2** szakaszfelező merőlegest; b) $AB = \\mathbf{13\\text{ km}}$.`,
  },
  {
    type: 'example',
    title: 'Mindhárom belső szög kiszámítása a köré írt kör sugaraiból',
    difficulty: 2,
    basedOn: 'A köré írt kör sugara és szögszámítás sugarakkal',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ hegyesszögű háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle AKB = 110^\\circ$ és $\\sphericalangle BKC = 130^\\circ$.
a) Mekkora az $\\sphericalangle AKC$ szög?
b) Számítsd ki az $ABC$ háromszög mindhárom belső szögét ($\\alpha, \\beta, \\gamma$)!`,
    steps: [
      {
        text: `**a)** A $K$ pont körüli teljesszög $360^\\circ$, ezért:
$$\\sphericalangle AKC = 360^\\circ - (110^\\circ + 130^\\circ) = \\mathbf{120^\\circ}.$$`,
      },
      {
        text: `**b)** A $KAB$, $KBC$ és $KCA$ háromszögek egyenlő szárúak ($KA = KB = KC = R$), így az alapszögeik:
- $KAB$-ben: $\\sphericalangle KAB = \\sphericalangle KBA = \\frac{180^\\circ - 110^\\circ}{2} = 35^\\circ$,
- $KBC$-ben: $\\sphericalangle KBC = \\sphericalangle KCB = \\frac{180^\\circ - 130^\\circ}{2} = 25^\\circ$,
- $KCA$-ban: $\\sphericalangle KCA = \\sphericalangle KAC = \\frac{180^\\circ - 120^\\circ}{2} = 30^\\circ$.

Mivel $K$ a háromszög belsejében van, a belső szögek az alapszögek összegei:
$$\\alpha = 35^\\circ + 30^\\circ = \\mathbf{65^\\circ}, \\quad \\beta = 35^\\circ + 25^\\circ = \\mathbf{60^\\circ}, \\quad \\gamma = 25^\\circ + 30^\\circ = \\mathbf{55^\\circ}.$$
*(Ellenőrzés: $65^\\circ + 60^\\circ + 55^\\circ = 180^\\circ$!)*`,
      },
    ],
    answer: `a) $\\sphericalangle AKC = \\mathbf{120^\\circ}$; b) $\\alpha = \\mathbf{65^\\circ}$, $\\beta = \\mathbf{60^\\circ}$, $\\gamma = \\mathbf{55^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 2 hatodik + 2 nyolcadik ────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Háromszög egyik oldalának felezőmerőlegese és szögösszefüggés',
    difficulty: 3,
    basedOn: 'Számítások és egyenlő távolságok a felezőmerőlegesen',
    levels: HATODIK,
    problem: `Egy $ABC$ háromszögben az $AC$ oldal felezőmerőlegese az $E$ pontban metszi a $BC$ oldalt. Tudjuk, hogy $AE = 6{,}4\\text{ cm}$, $EB = 3{,}6\\text{ cm}$, $AB = 5\\text{ cm}$ és $\\sphericalangle C = 41^\\circ$.
a) Mekkora a $BC$ oldal hossza?
b) Mekkora az $ABE$ háromszög kerülete?
c) Mekkora az $\\sphericalangle AEB$ szög?`,
    figure: (
      <PerpBisectorTriangleSideFigure
        angleCLabel="41°"
        eaLabel="6,4 cm"
        ecLabel="?"
        title="AC oldal felezőmerőlegese metszi BC-t az E pontban"
        footer="Adott: AE = 6,4 cm, EB = 3,6 cm, AB = 5 cm, ∠C = 41°."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $E$ pont rajta van az $AC$ szakasz felezőmerőlegesén, egyenlő távol van $A$-tól és $C$-től, tehát:
$$EC = EA = 6{,}4\\text{ cm}.$$
Az $E$ pont a $BC$ oldalon van, így:
$$BC = BE + EC = 3{,}6 + 6{,}4 = \\mathbf{10\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Az $ABE$ háromszög kerülete:
$$K_{ABE} = AB + BE + EA = 5 + 3{,}6 + 6{,}4 = \\mathbf{15\\text{ cm}}.$$`,
      },
      {
        text: `**c)** Mivel $EC = EA$, az $AEC$ háromszög egyenlő szárú ($AC$ az alapja), ezért $\\sphericalangle EAC = \\sphericalangle C = 41^\\circ$. A külső szög (vagy $180^\\circ - \\sphericalangle AEC$) segítségével:
$$\\sphericalangle AEC = 180^\\circ - 2 \\cdot 41^\\circ = 98^\\circ \\implies \\sphericalangle AEB = 180^\\circ - 98^\\circ = \\mathbf{82^\\circ}.$$`,
      },
    ],
    answer: `a) $BC = \\mathbf{10\\text{ cm}}$; b) $K_{ABE} = \\mathbf{15\\text{ cm}}$; c) $\\sphericalangle AEB = \\mathbf{82^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Két pont a felezőmerőlegesen: kerület- és szögegyenlet',
    difficulty: 3,
    basedOn: 'A szakaszfelező merőleges fogalma és tulajdonsága',
    levels: HATODIK,
    problem: `Az $AB$ szakasz felezőmerőlegesén két pontot veszünk fel az $AB$ szakasz két **ellenkező** oldalán: $P$-t fölötte, $Q$-t alatta. Tudjuk, hogy $PA = 8\\text{ cm}$, $QA = 11\\text{ cm}$, $\\sphericalangle PAB = 48^\\circ$ és $\\sphericalangle QAB = 62^\\circ$.
a) Mekkora a $PAQB$ négyszög kerülete?
b) Mekkora a $PAQB$ négyszög $\\sphericalangle PAQ$ és $\\sphericalangle APB$ szöge?`,
    steps: [
      {
        text: `**a)** Mivel $P$ és $Q$ is rajta van az $AB$ szakasz felezőmerőlegesén:
$$PB = PA = 8\\text{ cm} \\qquad \\text{és} \\qquad QB = QA = 11\\text{ cm}.$$
A $PAQB$ négyszög kerülete tehát:
$$K_{PAQB} = PA + PB + QA + QB = 8 + 8 + 11 + 11 = \\mathbf{38\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $P$ és $Q$ az $AB$ szakasz ellentétes oldalán vannak, az $A$ csúcsnál lévő két szög összeadódik:
$$\\sphericalangle PAQ = \\sphericalangle PAB + \\sphericalangle QAB = 48^\\circ + 62^\\circ = \\mathbf{110^\\circ}.$$
A $PAB$ egyenlő szárú háromszögben $\\sphericalangle PBA = \\sphericalangle PAB = 48^\\circ$, ezért:
$$\\sphericalangle APB = 180^\\circ - 2 \\cdot 48^\\circ = \\mathbf{84^\\circ}.$$`,
      },
    ],
    answer: `a) $K_{PAQB} = \\mathbf{38\\text{ cm}}$; b) $\\sphericalangle PAQ = \\mathbf{110^\\circ}$ és $\\sphericalangle APB = \\mathbf{84^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Ponthalmaz és a háromszögön kívüli K pont',
    difficulty: 3,
    basedOn: 'A szakaszfelező merőleges mint ponthalmaz és a félsíkok',
    levels: NYOLCADIK,
    problem: `Az $ABC$ tompaszögű háromszögben $\\alpha = 38^\\circ$ és $\\beta = 30^\\circ$ (a legnagyobb szög a $C$ csúcsnál van). A három oldalfelező merőleges metszéspontja $K$.
a) Mekkora a $\\gamma = \\sphericalangle ACB$ szög, és hol helyezkedik el $K$ a háromszöghöz képest?
b) Számítsd ki az $\\sphericalangle KAB$ és az $\\sphericalangle AKB$ szögeket!`,
    figure: (
      <CircumcenterObtuseAngleFigure
        gammaLabel="112°"
        akbLabel="?"
        title="Tompaszögű háromszög: α = 38°, β = 30°"
        footer="K az AB oldalon túl helyezkedik el; határozd meg ∠KAB-t és ∠AKB-t!"
      />
    ),
    steps: [
      {
        text: `**a)** A háromszög harmadik belső szöge:
$$\\gamma = 180^\\circ - (38^\\circ + 30^\\circ) = \\mathbf{112^\\circ}.$$
Mivel $\\gamma = 112^\\circ > 90^\\circ$, a háromszög tompaszögű, ezért a köré írt kör $K$ középpontja a **háromszögön kívül**, a tompaszöggel szemközti $AB$ oldalon túli félsíkban található.`,
      },
      {
        text: `**b)** Mivel $KA = KB = KC = R$, a $KAB$, $KAC$ és $KBC$ háromszögek egyenlő szárúak. Legyen $\\sphericalangle KAB = \\sphericalangle KBA = x$.
Mivel $K$ az $AB$ oldal $C$-vel átellenes oldalán van, a $KC$ szakasz metszi az $AB$ oldalt, így $\\sphericalangle KAC = \\alpha + x = 38^\\circ + x$, $\\sphericalangle KBC = \\beta + x = 30^\\circ + x$, és $\\sphericalangle KCA + \\sphericalangle KCB = \\gamma = 112^\\circ$. Ebből:
$$(38^\\circ + x) + (30^\\circ + x) = 112^\\circ \\implies 68^\\circ + 2x = 112^\\circ \\implies 2x = 44^\\circ \\implies x = \\mathbf{22^\\circ}.$$
Tehát $\\sphericalangle KAB = \\mathbf{22^\\circ}$, és a $KAB$ egyenlő szárú háromszögből:
$$\\sphericalangle AKB = 180^\\circ - 2 \\cdot 22^\\circ = \\mathbf{136^\\circ}.$$`,
      },
    ],
    answer: `a) $\\gamma = \\mathbf{112^\\circ}$, $K$ a **háromszögön kívül** ($AB$-n túl) van; b) $\\sphericalangle KAB = \\mathbf{22^\\circ}$, $\\sphericalangle AKB = \\mathbf{136^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Két oldalfelező merőleges metszi a harmadik oldalt',
    difficulty: 3,
    basedOn: 'A köré írt kör sugara és szögszámítás sugarakkal',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszögben $\\alpha = \\sphericalangle CAB = 114^\\circ$. Az $AB$ oldal felezőmerőlegese az $E$ pontban, az $AC$ oldal felezőmerőlegese pedig a $D$ pontban metszi a $BC$ oldalt (a pontok sorrendje a $BC$ oldalon: $B, E, D, C$).
a) Mekkora az $\\sphericalangle EAD$ szög?
b) Ha $BC = 18\\text{ cm}$, mekkora az $AED$ háromszög kerülete?`,
    steps: [
      {
        text: `**a)** Mivel $E$ rajta van $AB$ felezőmerőlegesén, $EA = EB$, így $\\sphericalangle EAB = \\beta$.
Mivel $D$ rajta van $AC$ felezőmerőlegesén, $DA = DC$, így $\\sphericalangle DAC = \\gamma$.
A háromszög szögösszegéből $\\beta + \\gamma = 180^\\circ - 114^\\circ = 66^\\circ$.
Mivel $B, E, D, C$ ebben a sorrendben vannak, a $CAB$ szöget az $AE$ és $AD$ szakaszok három részre osztják:
$$\\sphericalangle EAD = \\alpha - (\\beta + \\gamma) = 114^\\circ - 66^\\circ = \\mathbf{48^\\circ}.$$`,
      },
      {
        text: `**b)** Használjuk ki, hogy $EA = EB$ és $DA = DC$! Így az $AED$ háromszög kerülete:
$$K_{AED} = EA + ED + DA = EB + ED + DC = BC = \\mathbf{18\\text{ cm}}!$$`,
      },
    ],
    answer: `a) $\\sphericalangle EAD = \\mathbf{48^\\circ}$; b) $K_{AED} = \\mathbf{18\\text{ cm}}$.`,
  },

  // ── Tipikus hibák és trükkök (4 mistake blokk: 2 hatodik + 2 nyolcadik) ──
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A szárak hosszát veszi az alap helyett a kerületnél',
    levels: HATODIK,
    wrong: `„Ha $AB = 8\\text{ cm}$ és a felezőmerőlegesen lévő $P$ pont távolsága $A$-tól $6\\text{ cm}$, akkor a $PAB$ háromszög kerülete $8 + 8 + 6 = 22\\text{ cm}$.”`,
    why: `A felezőmerőleges minden pontja a két végponttól ($A$-tól és $B$-től) van egyenlő távol, tehát $PB = PA = 6\\text{ cm}$, nem pedig $AB$-vel egyenlő!`,
    right: `Mindig a $PA$ és $PB$ szakaszok egyenlők ($PA = PB = 6\\text{ cm}$), így $K_{PAB} = 8 + 6 + 6 = \\mathbf{20\\text{ cm}}$.`,
  },
  {
    type: 'mistake',
    title: 'A szakasz felével egyenlő körzőnyílást is jónak hisz',
    levels: HATODIK,
    wrong: `„Egy $10\\text{ cm}$-es $AB$ szakasz felezőmerőlegeséhez elég az $5\\text{ cm}$-es körzőnyílás is, mert $5 + 5 = 10$.”`,
    why: `Ha $r = \\frac{AB}{2} = 5\\text{ cm}$, akkor az $A$-ból és $B$-ből húzott két körív csak egyetlen pontban (az $F$ felezőpontban) érinti egymást — egyetlen ponton át pedig végtelen sok egyenes húzható!`,
    right: `A körzőnyílásnak **szigorúan nagyobbnak** kell lennie az $AB$ szakasz felénél ($r > 5\\text{ cm}$), hogy két különböző metszéspontot ($M_1$ és $M_2$) kapjunk.`,
  },
  {
    type: 'mistake',
    title: 'A köré írt kör középpontját összekeveri a belső szögfelezőkkel',
    levels: NYOLCADIK,
    wrong: `„A köré írt kör $K$ középpontja a háromszög oldalaitól van egyenlő távolságra, ezért mindig a háromszög belsejében van.”`,
    why: `Az oldalfelező merőlegesek metszéspontja ($K$) a **csúcsoktól** van egyenlő ($R$) távolságra, nem az oldalaktól! Tompaszögű háromszögben ráadásul $K$ a háromszögön **kívül** esik.`,
    right: `Mindig kösd össze a fogalmakat: **oldalfelező merőlegesek $\\to$ csúcsoktól egyenlő távol ($KA = KB = KC = R$) $\\to$ köré írt kör**.`,
  },
  {
    type: 'mistake',
    title: 'Derékszögű háromszögben a befogó felét veszi sugárnak',
    levels: NYOLCADIK,
    wrong: `„A $6\\text{ cm}$, $8\\text{ cm}$, $10\\text{ cm}$ oldalú derékszögű háromszög köré írt körének sugara $R = \\frac{8}{2} = 4\\text{ cm}$.”`,
    why: `A köré írt kör átmérője mindig a **leghosszabb oldal (az átfogó)**, nem valamelyik befogó!`,
    right: `Derékszögű háromszögben $R = \\frac{c}{2} = \\frac{10}{2} = \\mathbf{5\\text{ cm}}$, ahol $c$ az átfogó.`,
  },
  {
    type: 'tip',
    title: 'Gyors döntés K helyéről egyetlen szögből',
    levels: NYOLCADIK,
    body: `Ha csak a háromszög szögeit adják meg:
- ha **minden** szög $< 90^\\circ$ $\\Rightarrow$ $K$ **belül** van;
- ha van **$90^\\circ$-os** szög $\\Rightarrow$ $K$ a **leghosszabb oldal (átfogó) felezőpontja**;
- ha van **$> 90^\\circ$-os** szög $\\Rightarrow$ $K$ **kívül** van!`,
  },

  // ── Így jöhet a felvételin (eredeti exam-task blokkok érintetlenül!) ─────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Szakaszfelező merőleges és kerületszámítás (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Az $AB$ szakasz hossza $12\\text{ cm}$, az $f$ egyenes pedig az $AB$ szakasz felezőmerőlegese, amely az $F$ pontban metszi az $AB$ szakaszt. Az $f$ egyenesen felvesszük a $P$ pontot úgy, hogy $\\sphericalangle PAF = 60^\\circ$ és $PA = 12\\text{ cm}$.
a) Mekkora az $AF$ és a $PB$ szakasz hossza?
b) Mekkora a $PAB$ háromszög kerülete?
c) Mekkora az $\\sphericalangle APF$ és az $\\sphericalangle APB$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $F$ felezi az $AB$ szakaszt:
$$AF = \\frac{12}{2} = \\mathbf{6\\text{ cm}}.$$
Mivel $P$ rajta van az $AB$ szakasz felezőmerőlegesén, $PB = PA = \\mathbf{12\\text{ cm}}$.`,
      },
      {
        text: `**b)** A $PAB$ háromszög kerülete:
$$K_{PAB} = 12 + 12 + 12 = \\mathbf{36\\text{ cm}}.$$`,
      },
      {
        text: `**c)** A $PFA$ derékszögű háromszögben $\\sphericalangle PFA = 90^\\circ$ és $\\sphericalangle PAF = 60^\\circ$, ezért:
$$\\sphericalangle APF = 180^\\circ - 90^\\circ - 60^\\circ = \\mathbf{30^\\circ}.$$
Szimmetria miatt $\\sphericalangle BPF = 30^\\circ$, így $\\sphericalangle APB = 30^\\circ + 30^\\circ = \\mathbf{60^\\circ}$.`,
      },
    ],
    answer: `a) $AF = \\mathbf{6\\text{ cm}}$, $PB = \\mathbf{12\\text{ cm}}$; b) $K = \\mathbf{36\\text{ cm}}$; c) $\\sphericalangle APF = \\mathbf{30^\\circ}$, $\\sphericalangle APB = \\mathbf{60^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont az AF = 6 cm, 1 pont a PB = 12 cm megadásáért.`,
      `b) 1 pont: a 36 cm-es kerület kiszámításáért.`,
      `c) 3 pont: 2 pont az ∠APF = 30° kiszámításáért (90° felismerésével), 1 pont az ∠APB = 60° megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Köré írt kör középpontja és szögszámítás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög oldalfelező merőlegesei a $K$ pontban metszik egymást, amely a háromszög belsejében van. Tudjuk, hogy $KA = 7\\text{ cm}$, $\\sphericalangle KAC = 25^\\circ$ és $\\sphericalangle KBC = 35^\\circ$.
a) Mekkora a háromszög köré írt körének átmérője?
b) Mekkora a háromszög $\\gamma = \\sphericalangle ACB$ szöge?
c) Mekkora az $\\sphericalangle AKB$ szög?`,
    steps: [
      {
        text: `**a)** A köré írt kör sugara $R = KA = 7\\text{ cm}$, ezért az átmérője:
$$d = 2R = 2 \\cdot 7 = \\mathbf{14\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $KA = KC = R$, $\\sphericalangle KCA = \\sphericalangle KAC = 25^\\circ$.
Mivel $KB = KC = R$, $\\sphericalangle KCB = \\sphericalangle KBC = 35^\\circ$.
Mivel $K$ a háromszög belsejében van:
$$\\gamma = \\sphericalangle KCA + \\sphericalangle KCB = 25^\\circ + 35^\\circ = \\mathbf{60^\\circ}.$$`,
      },
      {
        text: `**c)** A háromszög belső szögeinek összege $180^\\circ$, és a $KAB$ egyenlő szárú háromszög két alapon fekvő szöge ($\\sphericalangle KAB = \\sphericalangle KBA$) együtt:
$$180^\\circ - (25^\\circ + 25^\\circ + 35^\\circ + 35^\\circ) = 180^\\circ - 120^\\circ = 60^\\circ.$$
Tehát $\\sphericalangle KAB = \\sphericalangle KBA = 30^\\circ$, amiből:
$$\\sphericalangle AKB = 180^\\circ - 2 \\cdot 30^\\circ = \\mathbf{120^\\circ}.$$`,
      },
    ],
    answer: `a) $d = \\mathbf{14\\text{ cm}}$; b) $\\gamma = \\mathbf{60^\\circ}$; c) $\\sphericalangle AKB = \\mathbf{120^\\circ}$.`,
    scoring: [
      `a) 1 pont: a 14 cm-es átmérő megadásáért (R = 7 cm alapján).`,
      `b) 2 pont: 1 pont a KAC és KBC egyenlő szárú háromszögek felismeréséért, 1 pont a γ = 60° eredményért.`,
      `c) 3 pont: 2 pont az alapszögek (30°) meghatározásáért, 1 pont az ∠AKB = 120° végeredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szakaszfelező merőleges szerkesztési lépéseit, a félsíkokat vagy a PA = PB tulajdonságot? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szakaszfelező merőleges ponthalmaz-tulajdonságát vagy a köré írt kör középpontjának helyét? Kattints vissza a Tananyag fülre!`,
  },
];
