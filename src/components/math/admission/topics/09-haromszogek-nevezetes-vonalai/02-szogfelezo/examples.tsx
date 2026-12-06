import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleBisectorDefinitionFigure,
  AngleBisectorLocusFigure,
  BisectorAngleCalcFigure,
  IncenterTriangleFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const szogfelezoExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szögfelezővel kapcsolatos feladatok leginkább **szögszámítások** formájában jönnek elő: egy szöget vagy annak mellékszögét felezzük meg, esetleg egy háromszög egyik csúcsából húzunk szögfelezőt, és a keletkező kisebb háromszögek szögeit kell meghatározni. Fontos a körzővel-vonalzóval történő szerkesztés lépéseinek ismerete is.`,
    typicalTasks: [
      'Számítsd ki a félszöget vagy a teljes szöget a szögfelező alapján!',
      'Számítsd ki két mellékszög egyik szárával vagy a két szögfelezővel bezárt szöget!',
      'Határozd meg a háromszög szögfelezője által létrehozott rész-háromszögek szögeit!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szögfelező **ponthalmaz-tulajdonsága** (egyenlő merőleges távolság a száraktól), a **beírt kör $O$ középpontja** (mindig a háromszög belsejében van, minden oldaltól $r$ távolságra), valamint az összetett **szögfelezős szögszámítások** ($\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$, egyenletek két vagy három belső szögfelezővel) a leggyakoribbak.`,
    typicalTasks: [
      'Használd a szögfelező ponthalmaz-tulajdonságát a száraktól mért távolság kiszámításához!',
      'Számítsd ki a két belső szögfelező metszéspontjánál lévő ∠AOB szöget, vagy fordítva: ∠AOB-ből a γ szöget!',
      'Igazold vagy alkalmazd, hogy a beírt kör sugara merőleges az érintett oldalra!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szögfelező és mellékszög egyszerre',
    difficulty: 1,
    basedOn: 'A szögfelező fogalma és tulajdonsága',
    levels: HATODIK,
    problem: `Az $\\sphericalangle AOB$ szög nagysága $136^\\circ$, és az $f$ félegyenes a szögfelezője.
a) Mekkora szöget zár be az $f$ szögfelező az $OA$ szárral?
b) Ha meghosszabbítjuk az $OA$ szárat az $O$ ponton túl egy egyenessé, mekkora az $\\sphericalangle AOB$ mellékszögének a fele?`,
    figure: (
      <AngleBisectorDefinitionFigure
        topLabel="?"
        bottomLabel="?"
        title="Adott: ∠AOB = 136°, f szögfelező"
        footer="Mekkora az egyik félszög?"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $f$ félegyenes felezi a $136^\\circ$-os $\\sphericalangle AOB$ szöget:
$$\\sphericalangle AOf = \\frac{136^\\circ}{2} = \\mathbf{68^\\circ}.$$`,
      },
      {
        text: `**b)** Az $\\sphericalangle AOB$ mellékszöge $180^\\circ - 136^\\circ = 44^\\circ$. Ennek a fele:
$$\\frac{44^\\circ}{2} = \\mathbf{22^\\circ}.$$
*(Ellenőrzés: a két félszög összege $68^\\circ + 22^\\circ = 90^\\circ$!)*`,
      },
    ],
    answer: `a) $\\mathbf{68^\\circ}$; b) $\\mathbf{22^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő távolság a szög száraitól',
    difficulty: 1,
    basedOn: 'A szögfelező mint ponthalmaz (távolság a száraktól)',
    levels: NYOLCADIK,
    problem: `Az $\\sphericalangle AOB$ szög szögfelezőjén fekszik egy $P$ pont. A $P$ pontból merőlegest állítunk az $OA$ szárra ($T_1$ talppont) és az $OB$ szárra ($T_2$ talppont). Tudjuk, hogy $PT_1 = 4{,}6\\text{ cm}$ és $\\sphericalangle AOP = 28^\\circ$.
a) Milyen messze van a $P$ pont az $OB$ szártól?
b) Mekkora az $\\sphericalangle T_1PT_2$ szög?`,
    figure: (
      <AngleBisectorLocusFigure
        d1Label="4,6 cm"
        d2Label="?"
        title="P az AOB szög szögfelezőjén"
        footer="Adott: PT₁ = 4,6 cm és ∠AOP = 28°. Keresett: PT₂ és ∠T₁PT₂."
      />
    ),
    steps: [
      {
        text: `**a)** A szögfelező mint ponthalmaz minden pontja egyenlő távolságra van a két szártól, ezért:
$$PT_2 = PT_1 = \\mathbf{4{,}6\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel az $OP$ szögfelező felezi a szöget, $\\sphericalangle AOB = 2 \\cdot 28^\\circ = 56^\\circ$.
Az $OT_1PT_2$ négyszögben két szög derékszög ($90^\\circ$ a $T_1$ és $T_2$ pontoknál), így a negyedik szög:
$$\\sphericalangle T_1PT_2 = 360^\\circ - 90^\\circ - 90^\\circ - 56^\\circ = 180^\\circ - 56^\\circ = \\mathbf{124^\\circ}.$$`,
      },
    ],
    answer: `a) $PT_2 = \\mathbf{4{,}6\\text{ cm}}$; b) $\\sphericalangle T_1PT_2 = \\mathbf{124^\\circ}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Háromszög szögeinek számítása egy szögfelező segítségével',
    difficulty: 2,
    basedOn: 'Szögszámítás szögfelezővel és mellékszögekkel',
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben $\\alpha = \\sphericalangle CAB = 74^\\circ$ és $\\gamma = \\sphericalangle ACB = 46^\\circ$. Az $A$ csúcsból húzott szögfelező a $D$ pontban metszi a $BC$ oldalt.
a) Mekkora a $\\beta = \\sphericalangle ABC$ szög?
b) Mekkora az $\\sphericalangle ADB$ és az $\\sphericalangle ADC$ szög?`,
    figure: (
      <BisectorAngleCalcFigure
        alphaLabel="74°"
        gammaLabel="46°"
        askedLabel="?"
        title="ABC háromszögben AD szögfelező"
        footer="Adott: α = 74°, γ = 46°. Számítsd ki az ∠ADB szöget!"
      />
    ),
    steps: [
      {
        text: `**a)** Az $ABC$ háromszög belső szögeinek összege $180^\\circ$:
$$\\beta = 180^\\circ - (74^\\circ + 46^\\circ) = 180^\\circ - 120^\\circ = \\mathbf{60^\\circ}.$$`,
      },
      {
        text: `**b)** Mivel $AD$ felezi a $74^\\circ$-os $\\alpha$ szöget:
$$\\sphericalangle DAB = \\sphericalangle DAC = \\frac{74^\\circ}{2} = 37^\\circ.$$
Az $ABD$ háromszögben:
$$\\sphericalangle ADB = 180^\\circ - (37^\\circ + 60^\\circ) = \\mathbf{83^\\circ}.$$
Mellékszöge (vagy az $ACD$ háromszögből):
$$\\sphericalangle ADC = 180^\\circ - 83^\\circ = \\mathbf{97^\\circ}.$$`,
      },
    ],
    answer: `a) $\\beta = \\mathbf{60^\\circ}$; b) $\\sphericalangle ADB = \\mathbf{83^\\circ}$ és $\\sphericalangle ADC = \\mathbf{97^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Két belső szögfelező metszéspontja (beírt kör középpontja)',
    difficulty: 2,
    basedOn: 'Szögszámítás háromszög szögfelezőivel',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög belső szögfelezői az $O$ pontban metszik egymást, és tudjuk, hogy $\\sphericalangle AOB = 124^\\circ$.
a) Mekkora a $\\frac{\\alpha}{2} + \\frac{\\beta}{2}$ összeg?
b) Mekkora a háromszög $C$ csúcsánál lévő $\\gamma$ szöge?`,
    figure: (
      <IncenterTriangleFigure
        mode="angle-chasing"
        gammaLabel="γ = ?"
        askedAobLabel="∠AOB = 124°"
        title="Visszafelé számítás: ∠AOB = 124° → mekkora γ?"
        footer="Az A és B csúcsok belső szögfelezői az O pontban találkoznak."
      />
    ),
    steps: [
      {
        text: `**a)** Az $AOB$ háromszögben a három belső szög összege $180^\\circ$:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = 180^\\circ - \\sphericalangle AOB = 180^\\circ - 124^\\circ = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Szorozzuk meg az előző összeget $2$-vel, hogy megkapjuk $\\alpha + \\beta$-t:
$$\\alpha + \\beta = 2 \\cdot 56^\\circ = 112^\\circ.$$
Az $ABC$ háromszög szögösszegéből:
$$\\gamma = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}.$$
*(Ellenőrzés a képlettel: $90^\\circ + \\frac{68^\\circ}{2} = 90^\\circ + 34^\\circ = 124^\\circ$.)*`,
      },
    ],
    answer: `a) $\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\mathbf{56^\\circ}$; b) $\\gamma = \\mathbf{68^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Szögfelező, szerkesztési feltétel és szögegyenlet',
    difficulty: 3,
    basedOn: 'A szögfelező szerkesztése körzővel és vonalzóval',
    levels: HATODIK,
    problem: `Két mellékszög ($\\alpha$ és $\\beta$) közül $\\alpha$ akkora, mint a mellette lévő $\\beta$ szög háromszorosa ($\\alpha = 3\\beta$).
a) Mekkora az $\\alpha$ és a $\\beta$ szög?
b) A $\\beta$ szöghöz szögfelezőt szerkesztünk körzővel és vonalzóval ($f_\\beta$), majd a mellette lévő $\\alpha$ szöghöz is ($f_\\alpha$). Mekkora szöget zár be az $f_\\beta$ szögfelező az $\\alpha$ és $\\beta$ közös szárával, és mekkora szöget zár be $f_\\alpha$ és $f_\\beta$?`,
    steps: [
      {
        text: `**a)** Mivel mellékszögek, összegük $180^\\circ$:
$$3\\beta + \\beta = 180^\\circ \\implies 4\\beta = 180^\\circ \\implies \\beta = \\mathbf{45^\\circ}, \\quad \\alpha = 3 \\cdot 45^\\circ = \\mathbf{135^\\circ}.$$`,
      },
      {
        text: `**b)** Az $f_\\beta$ szögfelező megfelezi a $\\beta = 45^\\circ$-os szöget, így a közös szárral bezárt szöge:
$$\\frac{45^\\circ}{2} = \\mathbf{22{,}5^\\circ}.$$
Az $f_\\alpha$ és $f_\\beta$ szögfelezők közti szög pedig:
$$\\frac{135^\\circ}{2} + \\frac{45^\\circ}{2} = 67{,}5^\\circ + 22{,}5^\\circ = \\mathbf{90^\\circ}.$$`,
      },
    ],
    answer: `a) $\\alpha = \\mathbf{135^\\circ}$, $\\beta = \\mathbf{45^\\circ}$; b) $f_\\beta$ és a közös szár szöge $\\mathbf{22{,}5^\\circ}$, a két szögfelező közötti szög $\\mathbf{90^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Beírt kör középpontja és szögegyenlet szögfelezőkkel',
    difficulty: 3,
    basedOn: 'A belső szögfelezők metszéspontja és a beírt kör',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög beírt körének középpontja $O$. Tudjuk, hogy $\\sphericalangle OAB = 25^\\circ$, és $\\sphericalangle AOB$ kétszerese az $\\sphericalangle ACB = \\gamma$ szögnek ($\\sphericalangle AOB = 2\\gamma$).
a) Mekkora az $\\alpha = \\sphericalangle CAB$ szög?
b) Mekkora a $\\gamma$ és a $\\beta$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $O$ a három belső szögfelező metszéspontja, az $AO$ szakasz felezi az $\\alpha$ szöget:
$$\\alpha = 2 \\cdot \\sphericalangle OAB = 2 \\cdot 25^\\circ = \\mathbf{50^\\circ}.$$`,
      },
      {
        text: `**b)** Tudjuk, hogy két belső szögfelező metszéspontjánál $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$. Mivel a feladat szerint $\\sphericalangle AOB = 2\\gamma$:
$$2\\gamma = 90^\\circ + \\frac{\\gamma}{2} \\implies \\frac{3}{2}\\gamma = 90^\\circ \\implies \\gamma = \\mathbf{60^\\circ}.$$
Ebből a harmadik belső szög:
$$\\beta = 180^\\circ - (\\alpha + \\gamma) = 180^\\circ - (50^\\circ + 60^\\circ) = \\mathbf{70^\\circ}.$$`,
      },
    ],
    answer: `a) $\\alpha = \\mathbf{50^\\circ}$; b) $\\gamma = \\mathbf{60^\\circ}$ és $\\beta = \\mathbf{70^\\circ}$.`,
  },

  // ── Tipikus hibák és trükkök ──────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A szögfelezőt összekeveri az oldalfelezővel',
    levels: HATODIK,
    wrong: `„Ha a szögfelezőt behúzom az $ABC$ háromszögben, akkor a szemközti $BC$ oldalt is pontosan félbevágja ($BD = DC$).”`,
    why: `Általános háromszögben a belső szögfelező **a szöget** felezi, nem a szemközti oldalt! (Csak akkor felezi a szemközti oldalt is, ha a csúcsból induló két oldal egyenlő hosszú.)`,
    right: `Mindig tartsd észben: a szögfelező **a szöget** osztja két egyenlő részre ($\\frac{\\alpha}{2}$ és $\\frac{\\alpha}{2}$)!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés a beírt kör középpontjával (O)',
    levels: NYOLCADIK,
    body: `Ha két belső szögfelező metszéspontjánál ($\\sphericalangle AOB$) számolsz:
- $\\sphericalangle AOB$ mindig **tompaszög** (szigorúan $90^\\circ$ és $180^\\circ$ között van, hiszen $90^\\circ + \\frac{\\gamma}{2} > 90^\\circ$)!
- Ha eredményül hegyesszöget kapnál $\\sphericalangle AOB$-re, biztosan elszámoltad a kivonást vagy megfeledkeztél a $\\frac{\\gamma}{2}$ osztásról.`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Szögfelezők és mellékszögek szögszámítása (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben az $A$ csúcsnál lévő szög $\\alpha = 64^\\circ$, a $C$ csúcsnál lévő szög $\\gamma = 52^\\circ$. A $B$ csúcsból húzzuk be a $\\beta$ szög szögfelezőjét, amely az $AC$ oldalt a $D$ pontban metszi!
a) Mekkora a háromszög $\\beta$ szöge?
b) Mekkora szögekre osztja a $BD$ szögfelező a $\\beta$ szöget?
c) Mekkora az $\\sphericalangle ADB$ és az $\\sphericalangle BDC$ szög?`,
    steps: [
      {
        text: `**a)** A háromszög belső szögeinek összege $180^\\circ$:
$$\\beta = 180^\\circ - (64^\\circ + 52^\\circ) = 180^\\circ - 116^\\circ = \\mathbf{64^\\circ}.$$`,
      },
      {
        text: `**b)** A $BD$ szögfelező megfelezi a $\\beta$ szöget:
$$\\sphericalangle ABD = \\sphericalangle CBD = \\frac{64^\\circ}{2} = \\mathbf{32^\\circ}.$$`,
      },
      {
        text: `**c)** Az $ABD$ háromszög szögösszegéből:
$$\\sphericalangle ADB = 180^\\circ - (64^\\circ + 32^\\circ) = \\mathbf{84^\\circ}.$$
Mellékszöge az $AC$ egyenesen:
$$\\sphericalangle BDC = 180^\\circ - 84^\\circ = \\mathbf{96^\\circ}.$$`,
      },
    ],
    answer: `a) $\\beta = \\mathbf{64^\\circ}$; b) $\\mathbf{32^\\circ}$-os szögekre; c) $\\sphericalangle ADB = \\mathbf{84^\\circ}$, $\\sphericalangle BDC = \\mathbf{96^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a 180°-os szögösszeg felírásáért, 1 pont a β = 64° eredményért.`,
      `b) 1 pont: a félszög (32°) megadásáért.`,
      `c) 3 pont: 2 pont az ∠ADB = 84° kiszámításáért, 1 pont az ∠BDC = 96° mellékszög megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Beírt kör középpontja és szögszámítás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszögben $\\alpha = 52^\\circ$ és $\\beta = 68^\\circ$. A háromszög beírt körének középpontja $O$, amely a háromszög $AB$ oldalától $3{,}2\\text{ cm}$ távolságra van.
a) Milyen messze van az $O$ pont a $BC$ és az $AC$ oldaltól? Indokold röviden!
b) Mekkora a $\\gamma = \\sphericalangle ACB$ szög?
c) Mekkora az $\\sphericalangle AOB$ és az $\\sphericalangle AOC$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $O$ a három belső szögfelező metszéspontja (a beírt kör középpontja), mindhárom oldaltól azonos ($r$) távolságra van, tehát a $BC$ és az $AC$ oldaltól is pontosan **$3{,}2\\text{ cm}$-re** van.`,
      },
      {
        text: `**b)** A háromszög szögösszegéből:
$$\\gamma = 180^\\circ - (52^\\circ + 68^\\circ) = \\mathbf{60^\\circ}.$$`,
      },
      {
        text: `**c)** Mivel $AO, BO, CO$ szögfelezők:
$$\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2} = 90^\\circ + \\frac{60^\\circ}{2} = \\mathbf{120^\\circ},$$
$$\\sphericalangle AOC = 90^\\circ + \\frac{\\beta}{2} = 90^\\circ + \\frac{68^\\circ}{2} = \\mathbf{124^\\circ}.$$`,
      },
    ],
    answer: `a) Mindkét oldaltól **$3{,}2\\text{ cm}$-re**; b) $\\gamma = \\mathbf{60^\\circ}$; c) $\\sphericalangle AOB = \\mathbf{120^\\circ}$, $\\sphericalangle AOC = \\mathbf{124^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a 3,2 cm-es távolságért, 1 pont a helyes indoklásért (beírt kör sugara / szögfelező ponthalmaz).`,
      `b) 1 pont: a γ = 60° kiszámításáért.`,
      `c) 3 pont: 1 pont a szögfelezés használatáért (félszögek), 1 pont az ∠AOB = 120° eredményért, 1 pont az ∠AOC = 124° eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szögfelező szerkesztését és a mellékszögek szögfelezőinek szabályát? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szögfelező ponthalmaz-tulajdonságát vagy a beírt kör középpontjának szabályait? Kattints vissza a Tananyag fülre!`,
  },
];
