import type { PracticeQuizSet } from '../../../../types';
import {
  AngleBisectorLocusFigure,
  IncenterTriangleFigure,
} from '../figures';

/**
 * 9.2 Szögfelező, a beírt kör – 8. osztályos kvíz ('9-osztaly').
 */
export const szogfelezoQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szgf8-e-1',
      question: `Melyik ponthalmaz alkotja az $\\sphericalangle AOB$ szög belső tartományában a szög **szögfelezőjét**?`,
      options: [
        'Az $A$ és $B$ pontoktól egyenlő távolságra lévő pontok halmaza',
        'A két száregyenestől ($OA$ és $OB$) egyenlő távolságra lévő belső pontok halmaza',
        'Az $O$ csúcstól egyenlő távolságra lévő pontok halmaza',
        'Az $AB$ szakaszhoz legközelebbi pontok halmaza',
      ],
      correctAnswer: 1,
      explanation: `A szögfelező mint mértani hely egy szög belső tartományában pontosan azon pontok halmaza, amelyek a két **száregyenestől** egyenlő távolságra vannak.`,
      questionTypeBadge: 'Ponthalmaz',
    },
    {
      id: 'szgf8-e-2',
      question: `Hol metszik egymást egy háromszög három **belső szögfelezője**?`,
      options: [
        'A háromszög köré írt körének középpontjában',
        'A háromszögbe írt kör középpontjában',
        'A háromszög súlypontjában',
        'A háromszög magasságpontjában',
      ],
      correctAnswer: 1,
      explanation: `A három belső szögfelező metszéspontja ($O$) mindhárom oldaltól egyenlő távolságra van, ezért ez a háromszög **beírt körének középpontja**.`,
      questionTypeBadge: 'Nevezetes pont',
    },
    {
      id: 'szgf8-e-3',
      question: `Milyen típusú háromszögek esetén esik a **beírt kör középpontja** a háromszög **belsejébe**?`,
      options: [
        'Csak hegyesszögű háromszögben',
        'Csak hegyes- és derékszögű háromszögben',
        'Minden háromszögben (hegyes-, derék- és tompaszögűben is)',
        'Csak szabályos háromszögben',
      ],
      correctAnswer: 2,
      explanation: `Mivel a belső szögfelezők mindig a háromszög belsejébe mutatnak, a beírt kör $O$ középpontja **minden háromszög esetén** a háromszög belsejében van!`,
      questionTypeBadge: 'O pont helye',
    },
    {
      id: 'szgf8-e-4',
      question: `Az alábbi ábrán a $P$ pont az $\\sphericalangle AOB$ szög szögfelezőjén van. Ha $PT_1 = 3{,}8\\text{ cm}$, mekkora a $P$ pont távolsága az $OB$ szártól ($PT_2$)?`,
      options: ['$1{,}9\\text{ cm}$', '$3{,}8\\text{ cm}$', '$7{,}6\\text{ cm}$', 'Nem határozható meg'],
      correctAnswer: 1,
      explanation: `A szögfelező minden pontja egyenlő távolságra van a szög két szárától, így $PT_2 = PT_1 = \\mathbf{3{,}8\\text{ cm}}$.`,
      questionTypeBadge: 'Távolság a száraktól',
      figure: (
        <AngleBisectorLocusFigure
          d1Label="3,8 cm"
          d2Label="?"
          title="P az AOB szög szögfelezőjén"
          footer="Adott: PT₁ = 3,8 cm. Mekkora PT₂?"
          ariaLabel="P pont a szögfelezőn, PT1 = 3,8 cm és PT2 = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szgf8-e-5',
      question: `Egy $ABC$ háromszög beírt körének sugara $r = 4\\text{ cm}$. Mekkora a beírt kör $O$ középpontjának távolsága a háromszög oldalaitól?`,
      options: [
        'Mindhárom oldaltól pontosan $4\\text{ cm}$',
        'Mindhárom oldaltól $2\\text{ cm}$',
        'Csak a leghosszabb oldaltól $4\\text{ cm}$',
        'Mindhárom csúcstól $4\\text{ cm}$',
      ],
      correctAnswer: 0,
      explanation: `A beírt kör érinti a háromszög mindhárom oldalát, ezért az $O$ középpont **mindhárom oldaltól** pontosan a kör sugarával ($r = 4\\text{ cm}$) egyenlő távolságra van.`,
      questionTypeBadge: 'Beírt kör sugara',
    },
    {
      id: 'szgf8-e-6',
      question: `Mekkora szöget zár be a beírt kör érintési pontjához húzott $r$ sugár az adott oldallal?`,
      options: ['$45^\\circ$-ot', '$60^\\circ$-ot', '$90^\\circ$-ot', 'Függ a háromszög szögeitől'],
      correctAnswer: 2,
      explanation: `A kör érintője az érintési pontban mindig **merőleges** az érintési pontba húzott sugárra ($90^\\circ$).`,
      questionTypeBadge: 'Érintési tulajdonság',
      figure: (
        <IncenterTriangleFigure
          mode="incenter"
          showRightAngles={false}
          title="A beírt kör és az érintési pontokba húzott r sugarak"
          footer="Milyen szöget zár be a sugár a háromszög oldalával?"
          ariaLabel="Háromszög beírt köre és az oldalakra húzott sugarak derékszögjelölés nélkül"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szgf8-e-7',
      question: `Egy $ABC$ háromszögben $\\gamma = 60^\\circ$. Az $A$ és $B$ csúcsok belső szögfelezői az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög?`,
      options: ['$100^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$'],
      correctAnswer: 1,
      explanation: `$\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2} = 90^\\circ + \\frac{60^\\circ}{2} = \\mathbf{120^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás O-val',
      figure: (
        <IncenterTriangleFigure
          mode="angle-chasing"
          gammaLabel="γ = 60°"
          askedAobLabel="∠AOB = ?"
          title="Adott: γ = 60°, O a belső szögfelezők metszéspontja"
          footer="Számítsd ki az ∠AOB szöget!"
          ariaLabel="ABC háromszögben γ = 60 fok és a belső szögfelezők O metszéspontja"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szgf8-e-8',
      question: `A síkon egy $P$ pont az $\\sphericalangle AOB$ szög belsejében van, és az $OA$ szártól $5\\text{ cm}$, az $OB$ szártól szintén $5\\text{ cm}$ távolságra helyezkedik el. Mit állíthatunk biztosan a $P$ pontról?`,
      options: [
        'A $P$ pont az $AB$ szakasz felezőpontja.',
        'A $P$ pont rajta van az $\\sphericalangle AOB$ szögfelezőjén.',
        'A $P$ pont az $O$ ponttól $5\\text{ cm}$-re van.',
        'Az $\\sphericalangle AOB$ szög derékszög.',
      ],
      correctAnswer: 1,
      explanation: `A ponthalmaz-tétel megfordítása miatt ha egy belső pont egyenlő távolságra van a szög két szárától ($5\\text{ cm} = 5\\text{ cm}$), akkor biztosan rajta van a **szögfelezőn**!`,
      questionTypeBadge: 'Ponthalmaz megfordítása',
    },
    {
      id: 'szgf8-e-9',
      question: `Egy $ABC$ háromszög beírt körének középpontja $O$. Ha $\\sphericalangle OAB = 29^\\circ$ és $\\sphericalangle OBA = 33^\\circ$, mekkora a háromszög $C$ csúcsánál lévő $\\gamma$ szöge?`,
      options: ['$56^\\circ$', '$62^\\circ$', '$118^\\circ$', '$124^\\circ$'],
      correctAnswer: 0,
      explanation: `Mivel $AO$ és $BO$ szögfelezők, $\\alpha = 2 \\cdot 29^\\circ = 58^\\circ$ és $\\beta = 2 \\cdot 33^\\circ = 66^\\circ$. Így $\\gamma = 180^\\circ - (58^\\circ + 66^\\circ) = \\mathbf{56^\\circ}$.`,
      questionTypeBadge: 'Szögfelezőből csúcsszög',
    },
    {
      id: 'szgf8-e-10',
      question: `Melyik háromszögben esik egybe a három belső szögfelező a három oldalfelező merőlegessel?`,
      options: [
        'Csak a derékszögű háromszögben',
        'Csak az egyenlő szárú, nem szabályos háromszögben',
        'A szabályos háromszögben',
        'Minden hegyesszögű háromszögben',
      ],
      correctAnswer: 2,
      explanation: `A **szabályos háromszögben** mindhárom csúcsnál a szögfelező egybeesik a szemközti oldal felezőmerőlegesével (így a beírt és a köré írt kör középpontja is ugyanaz).`,
      questionTypeBadge: 'Nevezetes egybeesés',
    },
  ],
  medium: [
    {
      id: 'szgf8-m-1',
      question: `Egy $ABC$ háromszögben az $A$ és $B$ csúcsból induló belső szögfelezők az $O$ pontban metszik egymást. Ha $\\sphericalangle AOB = 132^\\circ$, mekkora a háromszög $\\gamma = \\sphericalangle ACB$ szöge?`,
      options: ['$42^\\circ$', '$48^\\circ$', '$84^\\circ$', '$96^\\circ$'],
      correctAnswer: 2,
      explanation: `A $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ összefüggésből: $132^\\circ = 90^\\circ + \\frac{\\gamma}{2} \\implies \\frac{\\gamma}{2} = 42^\\circ \\implies \\gamma = \\mathbf{84^\\circ}$.`,
      questionTypeBadge: 'Visszafelé számítás O-ból',
    },
    {
      id: 'szgf8-m-2',
      question: `Az $\\sphericalangle AOB$ szög szögfelezőjén van a $P$ pont, amelyből merőlegeseket bocsátunk az $OA$ és $OB$ szárakra ($T_1$ és $T_2$ talppontok). Ha $\\sphericalangle T_1PT_2 = 114^\\circ$, mekkora az $\\sphericalangle AOB$ szög?`,
      options: ['$33^\\circ$', '$57^\\circ$', '$66^\\circ$', '$114^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $OT_1PT_2$ négyszögben két szög $90^\\circ$-os, ezért $\\sphericalangle AOB + \\sphericalangle T_1PT_2 = 180^\\circ$. Tehát $\\sphericalangle AOB = 180^\\circ - 114^\\circ = \\mathbf{66^\\circ}$.`,
      questionTypeBadge: 'Négyszög szögösszege',
    },
    {
      id: 'szgf8-m-3',
      question: `Egy $ABC$ háromszög beírt körének középpontja $O$, amely a $BC$ oldaltól $5\\text{ cm}$-re van. Mekkora az $ABC$ háromszögbe írható kör **átmérője**?`,
      options: ['$2{,}5\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$', 'Nem határozható meg'],
      correctAnswer: 2,
      explanation: `Az $O$ pont távolsága a $BC$ oldaltól éppen a beírt kör sugara ($r = 5\\text{ cm}$), így az átmérő $d = 2r = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Átmérő számítása',
    },
    {
      id: 'szgf8-m-4',
      question: `Hány olyan pont van egy síkon, amely két **egymást metsző** $e$ és $f$ egyenestől is $3\\text{ cm}$ távolságra van?`,
      options: ['$1$', '$2$', '$4$', 'Végtelen sok'],
      correctAnswer: 2,
      explanation: `A két egyenestől egyenlő távolságra lévő pontok a két (egymásra merőleges) szögfelező egyenesen vannak; mind a $4$ szögtartományban pontosan **egy** pont van $3\\text{ cm}$ távolságra a két száregyenestől — összesen **$4$** pont!`,
      questionTypeBadge: 'Ponthalmazok',
    },
    {
      id: 'szgf8-m-5',
      question: `Egy $ABC$ egyenlő szárú háromszög ($AC = BC$) alapon fekvő szöge $64^\\circ$. Behúzzuk a két alapon fekvő szög szögfelezőjét, amelyek az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög?`,
      options: ['$52^\\circ$', '$116^\\circ$', '$122^\\circ$', '$128^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $A$-nál és $B$-nél lévő félszögek $\\frac{64^\\circ}{2} = 32^\\circ$-osak. Az $AOB$ háromszögben $\\sphericalangle AOB = 180^\\circ - (32^\\circ + 32^\\circ) = \\mathbf{116^\\circ}$. *(Vagy: $\\gamma = 180^\\circ - 2 \\cdot 64^\\circ = 52^\\circ \\implies 90^\\circ + 26^\\circ = 116^\\circ$.)*`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'szgf8-m-6',
      question: `Egy $ABC$ derékszögű háromszögben ($\\gamma = 90^\\circ$) az $A$ és $B$ csúcsból húzott belső szögfelezők az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög **minden** derékszögű háromszögben?`,
      options: ['$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $\\gamma = 90^\\circ$, a $\\sphericalangle AOB = 90^\\circ + \\frac{90^\\circ}{2} = 90^\\circ + 45^\\circ = \\mathbf{135^\\circ}$ mindig, függetlenül a két hegyesszögtől!`,
      questionTypeBadge: 'Állandó szög',
    },
    {
      id: 'szgf8-m-7',
      question: `Két párhuzamos egyenes távolsága $8\\text{ cm}$. Hány olyan pont van a síkon, amely mindkét párhuzamos egyenestől és egy ezeket metsző harmadik egyenestől is ugyanakkora távolságra van?`,
      options: ['$0$', '$1$', '$2$', '$4$'],
      correctAnswer: 2,
      explanation: `A két párhuzamos egyenestől egyenlő távolságra lévő pontok a középpárhuzamos egyenesen vannak ($4\\text{ cm}$-re mindkét egyenestől). A középpárhuzamos egy pontjának tehát a metsző egyenestől is pontosan $4\\text{ cm}$-re kell lennie — egy adott egyenessel párhuzamos, $4\\text{ cm}$-re lévő két egyenes két pontban metszi a középpárhuzamost (vagy szögfelezővel nézve a két belső oldalpár metszéspontja), azaz **$2$** pont!`,
      questionTypeBadge: 'Mértani helyek metszete',
    },
    {
      id: 'szgf8-m-8',
      question: `Egy $ABC$ háromszögben $O$ a beírt kör középpontja. Ha $\\sphericalangle AOB = 115^\\circ$ és $\\sphericalangle BOC = 125^\\circ$, mekkora az $\\sphericalangle AOC$ szög?`,
      options: ['$100^\\circ$', '$110^\\circ$', '$120^\\circ$', '$130^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $O$ pont körül a három szög egy teljes szöget ($360^\\circ$) alkot, így $\\sphericalangle AOC = 360^\\circ - (115^\\circ + 125^\\circ) = 360^\\circ - 240^\\circ = \\mathbf{120^\\circ}$.`,
      questionTypeBadge: 'Teljes szög O körül',
    },
    {
      id: 'szgf8-m-9',
      question: `Egy $ABC$ háromszögben $\\alpha = 46^\\circ$ és $\\beta = 62^\\circ$. A háromszög beírt körének középpontja $O$. Mekkora az $\\sphericalangle OCB$ szög?`,
      options: ['$31^\\circ$', '$36^\\circ$', '$54^\\circ$', '$72^\\circ$'],
      correctAnswer: 1,
      explanation: `Először $\\gamma = 180^\\circ - (46^\\circ + 62^\\circ) = 72^\\circ$. Mivel $CO$ a $\\gamma$ szög szögfelezője, $\\sphericalangle OCB = \\frac{72^\\circ}{2} = \\mathbf{36^\\circ}$.`,
      questionTypeBadge: 'Szögfelező a harmadik csúcsnál',
    },
    {
      id: 'szgf8-m-10',
      question: `Egy $ABC$ háromszögben az $A$ csúcsból húzott belső szögfelező és a $B$ csúcsból húzott **külső** szögfelező lehet-e párhuzamos egymással?`,
      options: [
        'Igen, ha $\\alpha = \\beta$.',
        'Igen, ha $\\alpha = 2\\beta$.',
        'Nem, mert az $AB$ szakasszal bezárt belső szögeik összege mindig kisebb $180^\\circ$-nál.',
        'Igen, ha $\\gamma = 90^\\circ$.',
      ],
      correctAnswer: 2,
      explanation: `Az $AB$ szakasszal bezárt belső szögeik az $A$-nál $\\frac{\\alpha}{2}$, a $B$-nél pedig $\\beta + \\frac{180^\\circ - \\beta}{2} = 90^\\circ + \\frac{\\beta}{2}$. Összegük $90^\\circ + \\frac{\\alpha + \\beta}{2} = 180^\\circ - \\frac{\\gamma}{2} < 180^\\circ$ (hiszen $\\gamma > 0^\\circ$), tehát a két egyenes mindig metszi egymást!`,
      questionTypeBadge: 'Belső és külső szögfelező',
    },
  ],
  hard: [
    {
      id: 'szgf8-h-1',
      question: `Egy $ABC$ háromszög beírt körének középpontja $O$. Tudjuk, hogy $\\sphericalangle AOB = 108^\\circ$ és $\\sphericalangle BOC = 122^\\circ$. Mekkora a háromszög **legnagyobb** belső szöge?`,
      options: ['$64^\\circ$', '$76^\\circ$', '$80^\\circ$', '$84^\\circ$'],
      correctAnswer: 2,
      explanation: `Először $\\sphericalangle AOC = 360^\\circ - (108^\\circ + 122^\\circ) = 130^\\circ$. A $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ képletből: $\\gamma = 2 \\cdot (108^\\circ - 90^\\circ) = 36^\\circ$; hasonlóan $\\alpha = 2 \\cdot (122^\\circ - 90^\\circ) = 64^\\circ$; és $\\beta = 2 \\cdot (130^\\circ - 90^\\circ) = \\mathbf{80^\\circ}$. (Ellenőrzés: $36^\\circ + 64^\\circ + 80^\\circ = 180^\\circ$.)`,
      questionTypeBadge: 'Mindhárom szög visszafejtése',
    },
    {
      id: 'szgf8-h-2',
      question: `Egy $ABC$ háromszögben a $B$ csúcsnál lévő **külső** szög szögfelezője és a $C$ csúcsnál lévő **külső** szög szögfelezője a $K_a$ pontban metszi egymást. Ha $\\alpha = 52^\\circ$, mekkora a $\\sphericalangle BK_aC$ szög?`,
      options: ['$52^\\circ$', '$64^\\circ$', '$116^\\circ$', '$128^\\circ$'],
      correctAnswer: 1,
      explanation: `A $B$-nél lévő külső szög $180^\\circ - \\beta$, fele $90^\\circ - \\frac{\\beta}{2}$; a $C$-nél lévő külső szög fele $90^\\circ - \\frac{\\gamma}{2}$. A $BK_aC$ háromszögben $\\sphericalangle BK_aC = 180^\\circ - \\left(90^\\circ - \\frac{\\beta}{2} + 90^\\circ - \\frac{\\gamma}{2}\\right) = \\frac{\\beta + \\gamma}{2} = \\frac{180^\\circ - \\alpha}{2} = 90^\\circ - \\frac{52^\\circ}{2} = \\mathbf{64^\\circ}$!`,
      questionTypeBadge: 'Külső szögfelezők',
    },
    {
      id: 'szgf8-h-3',
      question: `Egy $ABC$ háromszögben a beírt kör $T_c$ pontban érinti az $AB$ oldalt ($T_c \\in AB$). Ha $AB = 14\\text{ cm}$, $BC = 13\\text{ cm}$ és $AC = 15\\text{ cm}$, mekkora az $AT_c$ érintőszakasz hossza?`,
      options: ['$6\\text{ cm}$', '$7\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Egy külső csúcsból a körhöz húzott két érintőszakasz egyenlő hosszú! Ha $AT_c = x$, akkor $AT_b = x$, így $BT_c = 14 - x = BT_a$ és $CT_b = 15 - x = CT_a$. Mivel $BC = BT_a + CT_a$, ezért $(14 - x) + (15 - x) = 13 \\implies 29 - 2x = 13 \\implies 2x = 16 \\implies x = \\mathbf{8\\text{ cm}}$. *(Röviden: $x = s - a = 21 - 13 = 8\\text{ cm}$.)*`,
      questionTypeBadge: 'Érintőszakaszok',
    },
    {
      id: 'szgf8-h-4',
      question: `Egy derékszögű háromszög befogói $a = 5\\text{ cm}$ és $b = 12\\text{ cm}$, átfogója $c = 13\\text{ cm}$. Mekkora a háromszög **beírt körének sugara ($r$)**?`,
      options: ['$1\\text{ cm}$', '$2\\text{ cm}$', '$2{,}5\\text{ cm}$', '$3\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A derékszögű csúcsnál a beírt kör érintési pontjai egy $r$ oldalú négyzetet alkotnak a középponttal! Így a két befogó maradék részei $a - r$ és $b - r$, amelyek egyenlők az átfogó két részével, tehát $(a - r) + (b - r) = c \\implies r = \\frac{a + b - c}{2} = \\frac{5 + 12 - 13}{2} = \\mathbf{2\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű beírt kör',
    },
    {
      id: 'szgf8-h-5',
      question: `Egy $ABC$ háromszögben a $\\beta$ és $\\gamma$ belső szögek szögfelezői az $O$ pontban metszik egymást, és az $O$ ponton át az $BC$-vel párhuzamos egyenest húzunk, amely az $AB$-t az $M$, az $AC$-t az $N$ pontban metszi. Ha $BM = 4{,}5\\text{ cm}$ és $CN = 5{,}5\\text{ cm}$, mekkora az $MN$ szakasz hossza?`,
      options: ['$8\\text{ cm}$', '$9\\text{ cm}$', '$10\\text{ cm}$', '$11\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $MN \\parallel BC$, a váltószögek miatt $\\sphericalangle MOB = \\sphericalangle OBC = \\sphericalangle OBM$, tehát az $MBO$ háromszög egyenlő szárú: $MO = BM = 4{,}5\\text{ cm}$! Hasonlóan $NO = CN = 5{,}5\\text{ cm}$. Így $MN = MO + ON = 4{,}5 + 5{,}5 = \\mathbf{10\\text{ cm}}$!`,
      questionTypeBadge: 'Párhuzamos + szögfelező',
    },
    {
      id: 'szgf8-h-6',
      question: `Egy $ABC$ háromszögben az $A$ és $B$ csúcsból húzott belső szögfelezők metszéspontja $O$. Mekkora a $\\gamma$ szög, ha $\\sphericalangle AOB = 3\\gamma$?`,
      options: ['$24^\\circ$', '$30^\\circ$', '$36^\\circ$', '$45^\\circ$'],
      correctAnswer: 2,
      explanation: `Tudjuk, hogy $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$. Egyenlet: $3\\gamma = 90^\\circ + \\frac{\\gamma}{2} \\implies \\frac{5}{2}\\gamma = 90^\\circ \\implies \\gamma = \\frac{180^\\circ}{5} = \\mathbf{36^\\circ}$.`,
      questionTypeBadge: 'Szögegyenlet O-val',
    },
    {
      id: 'szgf8-h-7',
      question: `Egy $ABC$ háromszögben $AB = 8\\text{ cm}$, $AC = 12\\text{ cm}$ és $BC = 15\\text{ cm}$. Az $A$ csúcsból húzott $AD$ belső szögfelező a $D$ pontban metszi a $BC$ oldalt. Mekkora a $BD$ szakasz hossza?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$7{,}5\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A szögfelező-tétel szerint $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{8}{12} = \\frac{2}{3}$. A $15\\text{ cm}$-es $BC$ szakaszt $2 : 3$ arányban osztva $2 + 3 = 5$ részre bontjuk, így $BD = \\frac{2}{5} \\cdot 15 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Szögfelező-tétel',
    },
    {
      id: 'szgf8-h-8',
      question: `Egy $ABC$ háromszögben $AB = 9\\text{ cm}$, $AC = 12\\text{ cm}$. Az $A$ csúcs szögfelezője a $BC$ oldalt a $D$ pontban metszi úgy, hogy $BD = 6\\text{ cm}$. Mekkora a $DC$ szakasz hossza?`,
      options: ['$6\\text{ cm}$', '$7{,}5\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A szögfelező-tétellel $\\frac{DC}{BD} = \\frac{AC}{AB} = \\frac{12}{9} = \\frac{4}{3}$, tehát $DC = \\frac{4}{3} \\cdot 6 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Szögfelező-tétel',
    },
    {
      id: 'szgf8-h-9',
      question: `Egy $ABC$ háromszögben az $A$ csúcsnál lévő **belső** szögfelező és a $B$ csúcsnál lévő **külső** szögfelező a $P$ pontban metszi egymást. Ha $\\gamma = \\sphericalangle ACB = 56^\\circ$, mekkora az $\\sphericalangle APB$ szög?`,
      options: ['$28^\\circ$', '$56^\\circ$', '$62^\\circ$', '$118^\\circ$'],
      correctAnswer: 0,
      explanation: `Az $AB$ oldalhoz képest a $B$-nél lévő külső szög $\\alpha + \\gamma$ (külsőszög-tétel!). A külső szögfelező tehát $B$-nél $\\frac{\\alpha + \\gamma}{2}$ szöget ad az $AB$ meghosszabbításával, ami egyben külső szöge az $APB$ háromszögnek is! Így az $APB$ háromszög külsőszög-tételéből: $\\frac{\\alpha + \\gamma}{2} = \\frac{\\alpha}{2} + \\sphericalangle APB \\implies \\sphericalangle APB = \\frac{\\gamma}{2} = \\frac{56^\\circ}{2} = \\mathbf{28^\\circ}$!`,
      questionTypeBadge: 'Belső és külső szögfelező',
    },
    {
      id: 'szgf8-h-10',
      question: `Egy $ABC$ háromszög kerülete $36\\text{ cm}$, beírt körének $O$ középpontja a háromszög minden oldalától $r$ távolságra van. Ha $O$ távolsága a $BC$ oldaltól $3\\text{ cm}$, és a beírt kör az $AB$-t $T_c$-ben, a $BC$-t $T_a$-ban, az $AC$-t $T_b$-ben érinti, mennyi az $AT_c + BT_a + CT_b$ összeg?`,
      options: ['$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Minden csúcsból a két érintési pontig húzott szakasz egyenlő: $AT_c = AT_b$, $BT_c = BT_a$, $CT_a = CT_b$. Az $AB + BC + AC = 36\\text{ cm}$ kerületben minden érintőszakasz pontosan kétszer szerepel, így az egy-egy szakaszból álló összeg $AT_c + BT_a + CT_b = \\frac{36}{2} = \\mathbf{18\\text{ cm}}$!`,
      questionTypeBadge: 'Érintőszakaszok és kerület',
    },
  ],
  cheatSheets: [
    {
      title: 'A szögfelező mint ponthalmaz',
      items: [
        'A szög belső pontjai közül **pontosan azok** vannak rajta a szögfelezőn, amelyek egyenlő távol vannak a két szártól ($PT_1 = PT_2$).',
        'A pont és egy egyenes távolságát mindig **merőlegesen** ($90^\\circ$) mérjük.',
      ],
    },
    {
      title: 'A beírt kör középpontja (O)',
      items: [
        'A három belső szögfelező **egy pontban ($O$)** metszi egymást, és $O$ **mindig belül** van.',
        '$O$ mindhárom oldaltól egyenlő ($r$) távolságra van; a sugár az érintési pontban merőleges az oldalra.',
        'Derékszögű háromszögben: $r = \\frac{a + b - c}{2}$.',
      ],
    },
    {
      title: 'Szögszámítás két szögfelezővel',
      items: [
        '$\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ (mindig tompaszög: $90^\\circ < \\sphericalangle AOB < 180^\\circ$).',
        'Visszafelé: $\\gamma = 2 \\cdot (\\sphericalangle AOB - 90^\\circ)$.',
      ],
    },
  ],
};
