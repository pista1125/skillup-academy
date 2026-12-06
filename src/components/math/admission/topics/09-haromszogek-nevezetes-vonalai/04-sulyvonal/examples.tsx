import type { ExamType, LessonBlock } from '../../../types';
import {
  CentroidTrisectionFigure,
  MedianAreaHalvingFigure,
  MedianDefinitionFigure,
  RightTriangleMedianFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 9.4 Súlyvonal, súlypont – KIDOLGOZOTT FELADATOK (8. osztály).
 */
export const sulyvonalExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a súlyvonallal kapcsolatos feladatok három fő típusra épülnek:
1. a **súlypont $2 : 1$ arányú osztása** (a súlyvonal egyik részéből vagy teljes hosszából kiszámítani a másikat),
2. a súlyvonalak **területfelező és hatodoló** tulajdonsága (részterületek arányának és hányadának megadása az eredeti háromszöghöz képest),
3. a **derékszögű háromszög** átfogóhoz tartozó súlyvonala ($s_c = \\frac{c}{2}$), amely egyenlő szárú háromszögekre bont.`,
    typicalTasks: [
      'Számítsd ki a CS és SFc szakaszokat a súlypont 2 : 1 harmadolási arányával!',
      'A teljes háromszög területének hányadrésze a súlyvonalak által határolt egy-egy részháromszög?',
      'Határozd meg egy derékszögű háromszög átfogóhoz tartozó súlyvonalának hosszát és szögeit!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Oldalfelezés és a súlypont 2 : 1 aránya',
    difficulty: 1,
    basedOn: 'A súlypont és a 2 : 1 harmadolási arány',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszögben az $AB$ oldal hossza $c = 14\\text{ cm}$, a hozzá tartozó $CF_c$ súlyvonal hossza pedig $s_c = 15\\text{ cm}$. A háromszög súlypontja az $S$ pont.
a) Mekkora az $AF_c$ szakasz hossza?
b) Mekkora a $CS$ és az $SF_c$ szakasz hossza?`,
    figure: (
      <CentroidTrisectionFigure
        upperLabel="CS = ?"
        lowerLabel="SFc = ?"
        title="Mekkorák a CS és SFc részek, ha sc = 15 cm?"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $F_c$ az $AB$ oldal felezőpontja, a súlyvonal felezi a szemközti oldalt:
$$AF_c = \\frac{14}{2} = \\mathbf{7\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A súlypont $2 : 1$ arányban osztja a súlyvonalat a csúcstól számítva ($2 + 1 = 3$ egyenlő rész):
$$SF_c = \\frac{1}{3} \\cdot 15 = \\mathbf{5\\text{ cm}}, \\qquad CS = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $AF_c = \\mathbf{7\\text{ cm}}$; b) $CS = \\mathbf{10\\text{ cm}}$ és $SF_c = \\mathbf{5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Súlyvonalból oldalhossz és kerület számítása',
    difficulty: 1,
    basedOn: 'A háromszög súlyvonala',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög $C$ csúcsából húzott $CF_c$ súlyvonal az $AB$ oldalt az $F_c$ pontban metszi. Tudjuk, hogy $AF_c = 4{,}5\\text{ cm}$, $AC = 8\\text{ cm}$ és $BC = 10\\text{ cm}$.
Mekkora az $ABC$ háromszög kerülete?`,
    figure: (
      <MedianDefinitionFigure
        leftHalfLabel="4,5 cm"
        rightHalfLabel="?"
        medianLabel="sc"
        title="Az Fc pont felezi az AB oldalt"
      />
    ),
    steps: [
      {
        text: `Mivel $CF_c$ súlyvonal, az $F_c$ pont felezi az $AB$ oldalt, ezért $F_cB = AF_c = 4{,}5\\text{ cm}$, így a teljes $AB$ oldal:
$$AB = 4{,}5 + 4{,}5 = 9\\text{ cm}.$$`,
      },
      {
        text: `A háromszög kerülete a három oldal összege:
$$K = 9 + 8 + 10 = \\mathbf{27\\text{ cm}}.$$`,
      },
    ],
    answer: `Az $ABC$ háromszög kerülete **$27\\text{ cm}$**.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Területarányok a súlyvonalak és a súlypont segítségével',
    difficulty: 2,
    basedOn: 'Területfelezés és területarányok',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög területe $T$. Mindhárom súlyvonalát ($AF_a$, $BF_b$, $CF_c$) behúztuk, metszéspontjuk az $S$ súlypont.
a) A teljes $T$ terület hányadrésze az $ASF_c$ kis háromszög területe?
b) A teljes $T$ terület hányadrésze az $AF_cSF_b$ négyszög területe?
c) Hányszorosa az $ABS$ háromszög területe az $ASF_c$ háromszög területének?`,
    figure: (
      <MedianAreaHalvingFigure
        mode="sixths"
        partLabel="?"
        title="Mindhárom súlyvonal 6 egyenlő részre osztja a T területet"
      />
    ),
    steps: [
      {
        text: `**a)** A három súlyvonal **hat egyenlő területű** kis háromszögre bontja az $ABC$ háromszöget, így mindegyik területe a teljes terület hatoda:
$$T_{ASF_c} = \\mathbf{\\frac{1}{6} T}.$$`,
      },
      {
        text: `**b)** Az $AF_cSF_b$ négyszög két szomszédos hatodrészből ($\\triangle ASF_c$ és $\\triangle ASF_b$) áll, így a területe:
$$T_{AF_cSF_b} = \\frac{2}{6} T = \\mathbf{\\frac{1}{3} T}.$$`,
      },
      {
        text: `**c)** Az $ABS$ háromszög két hatodrészből ($\\triangle ASF_c$ és $\\triangle BSF_c$) áll, tehát területe pontosan **$2$-szerese** az $ASF_c$ háromszög területének ($\\frac{1}{3}T : \\frac{1}{6}T = 2 : 1$).`,
      },
    ],
    answer: `a) $T_{ASF_c} = \\mathbf{\\frac{1}{6} T}$; b) $T_{AF_cSF_b} = \\mathbf{\\frac{1}{3} T}$; c) **$2$-szerese**.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög átfogóhoz tartozó súlyvonala és szögei',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög átfogóhoz tartozó súlyvonala',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$, az $AB$ átfogó hossza $c = 16\\text{ cm}$, és $\\alpha = \\sphericalangle CAB = 34^\\circ$. Meghúzzuk a $C$ csúcsból az $AB$ átfogó $F_c$ felezőpontjába vezető $CF_c$ súlyvonalat.
a) Milyen hosszú a $CF_c$ súlyvonal?
b) Mekkora a $\\sphericalangle F_cCB$ szög?`,
    figure: (
      <RightTriangleMedianFigure
        hypotenuseLabel="c = 16 cm"
        medianLabel="sc = ?"
        angleALabel="34°"
        title="Derékszögű háromszög átfogóhoz tartozó súlyvonala"
      />
    ),
    steps: [
      {
        text: `**a)** Derékszögű háromszögben az átfogóhoz tartozó súlyvonal pontosan az átfogó fele:
$$CF_c = \\frac{AB}{2} = \\frac{16}{2} = \\mathbf{8\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Először a derékszögű háromszögből $\\beta = 90^\\circ - 34^\\circ = 56^\\circ$. Mivel $CF_c = F_cB = 8\\text{ cm}$, a $BF_cC$ háromszög **egyenlő szárú**, így az alapon ($BC$) fekvő szögei egyenlők:
$$\\sphericalangle F_cCB = \\beta = \\mathbf{56^\\circ}.$$
(Másik út: $\\triangle AF_cC$ is egyenlő szárú, $\\sphericalangle ACF_c = 34^\\circ$, így $\\sphericalangle F_cCB = 90^\\circ - 34^\\circ = 56^\\circ$.)`,
      },
    ],
    answer: `a) $CF_c = \\mathbf{8\\text{ cm}}$; b) $\\sphericalangle F_cCB = \\mathbf{56^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Rész-háromszög kerülete a súlypont és két súlyvonal segítségével',
    difficulty: 3,
    basedOn: 'A súlypont és a 2 : 1 harmadolási arány',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszögben az $A$ csúcsból induló súlyvonal hossza $s_a = 15\\text{ cm}$, a $B$ csúcsból induló súlyvonal hossza $s_b = 12\\text{ cm}$, az $AB$ oldal pedig $c = 13\\text{ cm}$. A súlyvonalak metszéspontja az $S$ súlypont.
Mekkora az $ABS$ háromszög kerülete?`,
    steps: [
      {
        text: `Az $ABS$ háromszög három oldala az $AS$, a $BS$ és az $AB$ szakasz. A súlypont $2 : 1$ arányban osztja a súlyvonalakat a csúcsoktól számítva, tehát $AS = \\frac{2}{3} s_a$ és $BS = \\frac{2}{3} s_b$:
$$AS = \\frac{2}{3} \\cdot 15 = 10\\text{ cm}, \\qquad BS = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}.$$`,
      },
      {
        text: `Ellenőrizzük a háromszög-egyenlőtlenséget az $ABS$ háromszögben: $10 + 8 = 18 > 13$, tehát a háromszög létezik. A kerülete:
$$K_{ABS} = AS + BS + AB = 10 + 8 + 13 = \\mathbf{31\\text{ cm}}.$$`,
      },
    ],
    answer: `Az $ABS$ háromszög kerülete **$31\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Lépcsőzetes területfelezés súlyvonalakkal',
    difficulty: 3,
    basedOn: 'Területfelezés és területarányok',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög területe $T$. Először behúzzuk az $AF_a$ súlyvonalat, majd az $ABF_a$ háromszögben behúzzuk a $B$ csúcsból induló $BF^*$ súlyvonalat (ahol $F^*$ az $AF_a$ szakasz felezőpontja).
Az eredeti $ABC$ háromszög területének hányadrésze (és hány százaléka) a $BF^*F_a$ háromszög területe?`,
    steps: [
      {
        text: `Az $AF_a$ súlyvonal két egyenlő területű részre osztja az $ABC$ háromszöget, ezért az $ABF_a$ háromszög területe:
$$T_{ABF_a} = \\frac{1}{2} T.$$`,
      },
      {
        text: `A $BF^*$ szakasz az $ABF_a$ háromszög **súlyvonala** (mert $F^*$ felezi az $AF_a$ oldalt), így tovább felezi az $ABF_a$ területét:
$$T_{BF^*F_a} = \\frac{1}{2} \\cdot \\frac{1}{2} T = \\mathbf{\\frac{1}{4} T} = \\mathbf{25\\%} \\cdot T.$$`,
      },
    ],
    answer: `A $BF^*F_a$ háromszög területe az eredeti háromszög **$\\frac{1}{4}$** része (azaz **$25\\%$-a**).`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Felcseréli a 2 : 1 arány két oldalát',
    levels: NYOLCADIK,
    wrong: `„A $CS$ szakasz a rövidebb, mert $C$ fent van, az $SF_c$ pedig a hosszabb rész.”`,
    why: `A súlypont mindig az **oldalfelezőhöz van közelebb** és a **csúcstól távolabb**! A csúcstól mért szakasz kétszer akkora, mint az oldalfelezőtől mért szakasz.`,
    right: `Emlékezz: **csúcs $\\leftrightarrow S$ = $2$ rész**, **$S \\leftrightarrow$ oldalfelező = $1$ rész** ($CS = 2 \\cdot SF_c$).`,
  },
  {
    type: 'tip',
    title: 'Ha csak a két rész különbségét adják meg',
    levels: NYOLCADIK,
    body: `Gyakori felvételi csavar, hogy megadják: „a súlypont és a csúcs közötti szakasz $4\\text{ cm}$-rel hosszabb, mint a súlypont és az oldalfelező közötti rész”. Mivel a két rész $2x$ és $x$, különbségük $2x - x = x$, vagyis **éppen a rövidebbik rész** ($SF_c = 4\\text{ cm}$)! Innen a hosszabbik $8\\text{ cm}$, a teljes súlyvonal pedig $12\\text{ cm}$.`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Súlypont, 2 : 1 arány és területfelosztás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög területe $T$, súlypontja $S$. A $C$ csúcsból induló $CF_c$ súlyvonalon a súlyponttól az $F_c$ oldalfelező pontig tartó $SF_c$ szakasz hossza $3{,}5\\text{ cm}$, továbbá $AF_c = 6\\text{ cm}$.
a) Mekkora a $CF_c$ súlyvonal teljes hossza és az $AB$ oldal hossza?
b) Mekkora a $CS$ szakasz hossza?
c) Az eredeti $T$ terület hányadrésze az $ASF_c$ háromszög, illetve az $ABS$ háromszög területe?`,
    steps: [
      {
        text: `**a)** A súlypont harmadolja a súlyvonalat ($SF_c = \\frac{1}{3} CF_c$), ezért:
$$CF_c = 3 \\cdot 3{,}5 = \\mathbf{10{,}5\\text{ cm}}.$$
Mivel $F_c$ az $AB$ oldal felezőpontja:
$$AB = 2 \\cdot AF_c = 2 \\cdot 6 = \\mathbf{12\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A $CS$ szakasz az $SF_c$ kétszerese:
$$CS = 2 \\cdot 3{,}5 = \\mathbf{7\\text{ cm}}.$$`,
      },
      {
        text: `**c)** A három súlyvonal $6$ egyenlő területű kis háromszögre osztja az $ABC$ háromszöget, így:
$$T_{ASF_c} = \\mathbf{\\frac{1}{6} T}.$$
Az $ABS$ háromszög két ilyen kis háromszögből ($\\triangle ASF_c$ és $\\triangle BSF_c$) áll, ezért:
$$T_{ABS} = \\frac{2}{6} T = \\mathbf{\\frac{1}{3} T}.$$`,
      },
    ],
    answer: `a) $CF_c = \\mathbf{10{,}5\\text{ cm}}$, $AB = \\mathbf{12\\text{ cm}}$; b) $CS = \\mathbf{7\\text{ cm}}$; c) $T_{ASF_c} = \\mathbf{\\frac{1}{6} T}$, $T_{ABS} = \\mathbf{\\frac{1}{3} T}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $CF_c = 10{,}5\\text{ cm}$, 1 pont az $AB = 12\\text{ cm}$ helyes kiszámításáért.`,
      `b) 1 pont: a $CS = 7\\text{ cm}$ helyes megadásáért.`,
      `c) 3 pont: 1 pont a hatodolás felismeréséért ($1/6$), 1 pont az $ASF_c$ területarányának ($\\frac{1}{6}T$), 1 pont az $ABS$ területarányának ($\\frac{1}{3}T$) helyes megadásáért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a súlyvonal definícióját, a $2 : 1$ arányt vagy a területfelezés bizonyítását? Kattints vissza a Tananyag fülre!`,
  },
];
