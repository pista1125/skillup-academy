import type { PracticeQuizSet } from '../../../../types';
import {
  CircumcenterAngleRadiusFigure,
  CircumcenterByTriangleTypeFigure,
  PerpBisectorDefinitionFigure,
} from '../figures';

/**
 * 9.1 Szakaszfelező merőleges, a köré írt kör – 8. osztályos kvíz ('9-osztaly').
 */
export const felezoMerolegesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szfm8-e-1',
      question: `Melyik ponthalmaz alkotja pontosan az $AB$ szakasz **felezőmerőlegesét** a síkon?`,
      options: [
        'Azon pontok halmaza, amelyek az $A$ ponttól adott távolságra vannak.',
        'Azon pontok halmaza, amelyek az $A$ és a $B$ ponttól egyenlő távolságra vannak.',
        'Azon pontok halmaza, amelyek közelebb vannak $A$-hoz, mint $B$-hez.',
        'Az $A$ és $B$ pontot összekötő egyenes összes pontja.',
      ],
      correctAnswer: 1,
      explanation: `A szakaszfelező merőleges mint mértani hely pontosan azon $P$ pontok halmaza, amelyekre **$PA = PB$**.`,
      questionTypeBadge: 'Ponthalmaz',
    },
    {
      id: 'szfm8-e-2',
      question: `Hol metszik egymást egy háromszög három oldalának felezőmerőlegesei?`,
      options: [
        'A háromszög beírt körének középpontjában',
        'A háromszög köré írt körének középpontjában',
        'Mindig a háromszög belsejében lévő súlypontban',
        'Mindig az egyik oldalon',
      ],
      correctAnswer: 1,
      explanation: `A három oldalfelező merőleges metszéspontja ($K$) mindhárom csúcstól egyenlő távolságra van ($KA = KB = KC = R$), ezért ez a **köré írt kör középpontja**.`,
      questionTypeBadge: 'Köré írt kör',
    },
    {
      id: 'szfm8-e-3',
      question: `Hol található a köré írt kör középpontja egy **hegyesszögű** háromszög esetén?`,
      options: [
        'A háromszög belsejében',
        'A háromszögön kívül',
        'A leghosszabb oldal felezőpontjában',
        'Az egyik csúcsban',
      ],
      correctAnswer: 0,
      explanation: `Hegyesszögű háromszög esetén a köré írt kör $K$ középpontja mindig a **háromszög belsejében** helyezkedik el.`,
      questionTypeBadge: 'K középpont helye',
    },
    {
      id: 'szfm8-e-4',
      question: `Hol helyezkedik el a köré írt kör középpontja egy **derékszögű** háromszög esetén?`,
      options: [
        'A derékszögű csúcsban',
        'Az átfogó felezőpontjában',
        'A rövidebb befogó felezőpontjában',
        'A háromszögön kívül',
      ],
      correctAnswer: 1,
      explanation: `Thalész-tétel megfordítása miatt a derékszögű háromszög köré írt körének középpontja pontosan az **átfogó felezőpontja**.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'szfm8-e-5',
      question: `Hol esik a köré írt kör középpontja egy **tompaszögű** háromszögben?`,
      options: [
        'A háromszög belsejében',
        'A tompaszögű csúcsban',
        'A leghosszabb oldal felezőpontjában',
        'A háromszögön kívül',
      ],
      correctAnswer: 3,
      explanation: `Tompaszögű háromszögben a köré írt kör $K$ középpontja a **háromszögön kívülre** esik (a tompaszöggel szemközti oldal túloldalán).`,
      questionTypeBadge: 'Tompaszögű háromszög',
    },
    {
      id: 'szfm8-e-6',
      question: `Egy derékszögű háromszög átfogója $16\\text{ cm}$. Mekkora a háromszög köré írt körének **sugara**?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$', '$32\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben a köré írt kör középpontja az átfogó felezőpontja, így a sugara az átfogó fele: $R = \\frac{16}{2} = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Sugárszámítás',
      figure: (
        <CircumcenterAngleRadiusFigure
          mode="right-triangle-hypotenuse"
          hypotenuseLabel="16 cm"
          radiusLabel="?"
          title="Derékszögű háromszög: AB = 16 cm"
          footer="Mekkora a köré írt kör R sugara?"
          ariaLabel="Derékszögű háromszög AB = 16 cm átfogóval és köré írt körrel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szfm8-e-7',
      question: `Egy $ABC$ háromszög köré írt körének középpontja $K$. Ha $KA = 6{,}5\\text{ cm}$, mekkora a $KB + KC$ összeg?`,
      options: ['$6{,}5\\text{ cm}$', '$13\\text{ cm}$', '$19{,}5\\text{ cm}$', 'Nem határozható meg'],
      correctAnswer: 1,
      explanation: `Mivel $K$ a köré írt kör középpontja, minden csúcstól egyenlő távolságra van: $KB = KC = KA = 6{,}5\\text{ cm}$. Így $KB + KC = 6{,}5 + 6{,}5 = \\mathbf{13\\text{ cm}}$.`,
      questionTypeBadge: 'Körsugarak',
    },
    {
      id: 'szfm8-e-8',
      question: `Az alábbi ábrán a köré írt kör $K$ középpontjának lehetséges helyzeteit látjuk különböző háromszögekben. Melyik ábra mutat **tompaszögű** háromszöget?`,
      options: ['Az $1$. ábra', 'A $2$. ábra', 'A $3$. ábra', 'Mindegyik'],
      correctAnswer: 2,
      explanation: `Tompaszögű háromszögben a köré írt kör $K$ középpontja a háromszögön **kívülre** esik — ez a **$3$. ábrán** látható.`,
      questionTypeBadge: 'Ábrafelismerés',
      figure: (
        <CircumcenterByTriangleTypeFigure
          variant="all"
          hideTypeLabels
          title="Melyik ábra mutat tompaszögű háromszöget?"
          ariaLabel="Három háromszög K középpontokkal típuscímkék nélkül"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'szfm8-e-9',
      question: `A sík $P$ pontjára igaz, hogy $PA = PB = 5\\text{ cm}$, ahol $AB = 8\\text{ cm}$. Mit állíthatunk biztosan a $P$ pontról?`,
      options: [
        'A $P$ pont az $AB$ szakasz felezőpontja.',
        'A $P$ pont rajta van az $AB$ szakasz felezőmerőlegesén.',
        'A $P$ pont az $AB$ egyenesen fekszik.',
        'A $PAB$ háromszög derékszögű.',
      ],
      correctAnswer: 1,
      explanation: `A ponthalmaz-tétel megfordítása szerint minden olyan pont, amely egyenlő távol van $A$-tól és $B$-től ($PA = PB$), biztosan rajta van az $AB$ szakasz **felezőmerőlegesén**.`,
      questionTypeBadge: 'Mértani hely',
    },
    {
      id: 'szfm8-e-10',
      question: `Egy háromszög oldalfelező merőlegesei a $K$ pontban metszik egymást, és az egyik oldalfelező merőleges **áthalad a szemközti csúcson** is. Milyen biztosan ez a háromszög?`,
      options: ['Tompaszögű', 'Egyenlő szárú', 'Derékszögű', 'Általános'],
      correctAnswer: 1,
      explanation: `Ha az $AB$ oldal felezőmerőlegese átmegy a $C$ csúcson, akkor $CA = CB$, tehát a háromszög biztosan **egyenlő szárú**!`,
      questionTypeBadge: 'Következtetés',
    },
  ],
  medium: [
    {
      id: 'szfm8-m-1',
      question: `Egy $ABC$ háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle KAB = 37^\\circ$. Mekkora az $\\sphericalangle AKB$ szög?`,
      options: ['$37^\\circ$', '$74^\\circ$', '$106^\\circ$', '$143^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $KA = KB = R$, a $KAB$ háromszög egyenlő szárú, tehát $\\sphericalangle KBA = \\sphericalangle KAB = 37^\\circ$. Így $\\sphericalangle AKB = 180^\\circ - 2 \\cdot 37^\\circ = \\mathbf{106^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás K-val',
      figure: (
        <CircumcenterAngleRadiusFigure
          mode="isosceles-radii"
          givenAngle="37°"
          askedAngle="?"
          title="Adott: ∠KAB = 37°"
          footer="Mekkora az ∠AKB középponti szög?"
          ariaLabel="Köré írt kör K középponttal, adott 37 fokos szög és keresett AKB szög"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szfm8-m-2',
      question: `Egy derékszögű háromszög befogói $9\\text{ cm}$ és $12\\text{ cm}$, átfogója $15\\text{ cm}$. Milyen messze van a köré írt kör $K$ középpontja a derékszögű csúcstól?`,
      options: ['$6\\text{ cm}$-re', '$7{,}5\\text{ cm}$-re', '$9\\text{ cm}$-re', '$15\\text{ cm}$-re'],
      correctAnswer: 1,
      explanation: `A köré írt kör középpontja minden csúcstól — így a derékszögű csúcstól is — $R$ távolságra van! Mivel derékszögű háromszögben $R = \\frac{c}{2} = \\frac{15}{2} = \\mathbf{7{,}5\\text{ cm}}$, a távolság $7{,}5\\text{ cm}$.`,
      questionTypeBadge: 'Középpont és csúcs távolsága',
    },
    {
      id: 'szfm8-m-3',
      question: `Egy $ABC$ háromszög belső szögei $\\alpha = 48^\\circ$ és $\\beta = 42^\\circ$. Hol található a háromszög köré írt körének középpontja?`,
      options: [
        'A háromszög belsejében',
        'Az $AB$ oldal felezőpontjában',
        'A $BC$ oldal felezőpontjában',
        'A háromszögön kívül',
      ],
      correctAnswer: 1,
      explanation: `A harmadik szög $\\gamma = 180^\\circ - (48^\\circ + 42^\\circ) = 90^\\circ$, tehát a háromszög **derékszögű** a $C$ csúcsnál! Így az átfogó az $AB$ oldal, és $K$ pontosan az **$AB$ oldal felezőpontjában** van.`,
      questionTypeBadge: 'K helye szögekből',
    },
    {
      id: 'szfm8-m-4',
      question: `Az $ABC$ háromszög belső szögei $\\alpha = 34^\\circ$ és $\\beta = 52^\\circ$. Hol helyezkedik el a köré írt körének középpontja?`,
      options: [
        'A háromszög belsejében',
        'Az $AB$ oldal felezőpontjában',
        'A háromszögön kívül',
        'Az $A$ csúcsban',
      ],
      correctAnswer: 2,
      explanation: `A harmadik szög $\\gamma = 180^\\circ - (34^\\circ + 52^\\circ) = 94^\\circ > 90^\\circ$, ezért a háromszög **tompaszögű**! Így a köré írt kör középpontja a **háromszögön kívülre** esik.`,
      questionTypeBadge: 'Tompaszögű eset',
    },
    {
      id: 'szfm8-m-5',
      question: `Hány olyan pont van egy síkon, amely három **egy egyenesre nem eső** $A, B, C$ ponttól egyenlő távolságra van?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `A három nem kollineáris pont egy háromszöget határoz meg, amelynek pontosan **egy** köré írható köre van, így pontosan **$1$** ilyen pont létezik (a köré írt kör $K$ középpontja).`,
      questionTypeBadge: 'Egyértelműség',
    },
    {
      id: 'szfm8-m-6',
      question: `Miért **nincs** olyan pont a síkon, amely három egy egyenesre eső, különböző $A, B, C$ ponttól egyenlő távolságra lenne?`,
      options: [
        'Mert az $AB$ felezőmerőlegese merőleges az egyenesre.',
        'Mert az $AB$ és $BC$ szakaszok felezőmerőlegesei párhuzamosak, így nem metszik egymást.',
        'Mert az $AB$ és $BC$ felezőmerőlegesei egybeesnek.',
        'Mert $AB + BC = AC$.',
      ],
      correctAnswer: 1,
      explanation: `Mind az $AB$, mind a $BC$ felezőmerőlegese merőleges ugyanarra az egyenesre, de különböző felezőpontokon mennek át, ezért **párhuzamosak** — így nincs közös metszéspontjuk!`,
      questionTypeBadge: 'Ponthalmazok metszése',
    },
    {
      id: 'szfm8-m-7',
      question: `Egy $ABC$ hegyesszögű háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle KAC = 22^\\circ$ és $\\sphericalangle KBC = 31^\\circ$. Mekkora a $\\gamma = \\sphericalangle ACB$ szög?`,
      options: ['$43^\\circ$', '$53^\\circ$', '$84^\\circ$', '$106^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $KA = KC$, $\\sphericalangle KCA = \\sphericalangle KAC = 22^\\circ$. Mivel $KB = KC$, $\\sphericalangle KCB = \\sphericalangle KBC = 31^\\circ$. Mivel $K$ a háromszög belsejében van, $\\gamma = 22^\\circ + 31^\\circ = \\mathbf{53^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás K-val',
    },
    {
      id: 'szfm8-m-8',
      question: `Egy $ABC$ háromszög köré írt körének középpontja $K$. Tudjuk, hogy a $K$ pont **nem esik bele** a háromszög belsejébe és **nincs rajta** egyik oldalán sem. Mit tudunk biztosan a háromszög legnagyobb szögéről?`,
      options: [
        'Kisebb, mint $60^\\circ$.',
        'Pontosán $90^\\circ$.',
        'Nagyobb, mint $90^\\circ$.',
        'Pontosán $60^\\circ$.',
      ],
      correctAnswer: 2,
      explanation: `Ha $K$ a háromszögön **kívül** helyezkedik el, akkor a háromszög biztosan **tompaszögű**, vagyis legnagyobb szöge nagyobb $90^\\circ$-nál.`,
      questionTypeBadge: 'Fordított következtetés',
    },
    {
      id: 'szfm8-m-9',
      question: `Egy háromszög oldalfelező merőlegesei a $K$ pontban metszik egymást, és az $AB$ oldal felezőmerőlegese a $BC$ oldal felezőpontjában metszi a $BC$ oldalt. Melyik állítás **IGAZ** biztosan?`,
      options: [
        'A háromszög szabályos.',
        'A háromszög derékszögű az $A$ csúcsnál.',
        'A háromszög derékszögű a $C$ csúcsnál.',
        'A $K$ pont a háromszögön kívül van.',
      ],
      correctAnswer: 1,
      explanation: `Az $AB$ és a $BC$ oldal felezőmerőlegese is átmegy a $BC$ oldal $F_a$ felezőpontján, tehát $K = F_a$! A köré írt kör középpontja pontosan akkor van a $BC$ oldal felezőpontjában, ha a $BC$ oldal az átfogó, vagyis a szemközti **$A$ csúcsnál van a derékszög**!`,
      questionTypeBadge: 'Mélyebb összefüggés',
    },
    {
      id: 'szfm8-m-10',
      question: `Az $AB$ szakasz $f$ felezőmerőlegese és egy $Q$ pont távolsága $5\\text{ cm}$, míg a $Q$ pont az $A$ végpontra eső oldalán helyezkedik el $f$-nek. Melyik állítás **IGAZ** biztosan?`,
      options: [
        '$QA = QB$',
        '$QA < QB$',
        '$QA > QB$',
        '$QA + QB = AB$',
      ],
      correctAnswer: 1,
      explanation: `A felezőmerőleges két félsíkra osztja a síkot: az $A$-t tartalmazó félsík minden pontja közelebb van $A$-hoz, mint $B$-hez, tehát biztosan **$QA < QB$**.`,
      questionTypeBadge: 'Félsíkok és ponthalmaz',
      figure: (
        <PerpBisectorDefinitionFigure
          showPointP={false}
          showOffLinePointQ
          offLineSide="A"
          title="Q az f felezőmerőleges A felőli oldalán van"
          footer="Hasonlítsd össze Q távolságát A-tól és B-től!"
          ariaLabel="AB szakasz f felezőmerőlegese és egy Q pont az A-hoz közelebbi oldalon"
          maxWidth={380}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'szfm8-h-1',
      question: `Egy $ABC$ hegyesszögű háromszög köré írt körének középpontja $K$, és $\\sphericalangle ACB = 64^\\circ$. Mekkora az $\\sphericalangle AKB$ szög?`,
      options: ['$64^\\circ$', '$116^\\circ$', '$128^\\circ$', '$152^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen $\\sphericalangle KAC = \\sphericalangle KCA = x$ és $\\sphericalangle KBC = \\sphericalangle KCB = y$. Ekkor $x + y = \\sphericalangle ACB = 64^\\circ$. A háromszög szögösszegéből $\\sphericalangle KAB + \\sphericalangle KBA = 180^\\circ - 2(x + y) = 180^\\circ - 128^\\circ = 52^\\circ$, tehát $\\sphericalangle AKB = 180^\\circ - 52^\\circ = \\mathbf{128^\\circ}$ (pontosan a kerületi szög kétszerese)!`,
      questionTypeBadge: 'Középponti szög',
    },
    {
      id: 'szfm8-h-2',
      question: `Egy $ABC$ háromszög köré írt körének sugara $R = 6{,}5\\text{ cm}$, egyik oldala $AB = 13\\text{ cm}$, a $BC$ oldal pedig $5\\text{ cm}$. Mekkora a harmadik ($AC$) oldal hossza?`,
      options: ['$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $AB = 13\\text{ cm} = 2R$, az $AB$ oldal a köré írt kör **átmérője**! Thalész-tétel szerint a $C$-nél lévő szög $90^\\circ$, így Pitagorasz-tétellel $AC = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Thalész és Pitagorasz',
    },
    {
      id: 'szfm8-h-3',
      question: `Egy $ABC$ hegyesszögű háromszögben a $BC$ és az $AC$ oldal felezőpontja $F_a$ és $F_b$, az oldalfelező merőlegesek metszéspontja pedig $K$. Ha az $F_a K F_b C$ négyszögben $\\sphericalangle F_a K F_b = 125^\\circ$, mekkora a háromszög $C$ csúcsánál lévő $\\gamma = \\sphericalangle ACB$ szöge?`,
      options: ['$35^\\circ$', '$55^\\circ$', '$70^\\circ$', '$125^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $F_a K F_b C$ négyszögben két szög derékszög ($\\sphericalangle C F_a K = \\sphericalangle C F_b K = 90^\\circ$). A négyszög belső szögeinek összege $360^\\circ$, ezért $\\gamma + 125^\\circ + 90^\\circ + 90^\\circ = 360^\\circ \\implies \\gamma = 180^\\circ - 125^\\circ = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Merőleges szárú szögek',
    },
    {
      id: 'szfm8-h-4',
      question: `Egy $ABC$ tompaszögű háromszögben $\\sphericalangle ACB = 108^\\circ$, és $K$ a köré írt kör középpontja. Mekkora az $\\sphericalangle AKB$ szög?`,
      options: ['$72^\\circ$', '$108^\\circ$', '$144^\\circ$', '$156^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $K$ kívül esik az $AB$ oldal túloldalán, a $KAC$ és $KBC$ egyenlő szárú háromszögek $C$-nél lévő szögeinek különbsége adja $\\gamma$-t vagy a teljes szögből számolunk: $\\sphericalangle AKC + \\sphericalangle BKC = 360^\\circ - \\sphericalangle AKB$, és az alapszögek révén $\\sphericalangle AKB = 2 \\cdot (180^\\circ - 108^\\circ) = 2 \\cdot 72^\\circ = \\mathbf{144^\\circ}$.`,
      questionTypeBadge: 'Tompaszögű K-szög',
    },
    {
      id: 'szfm8-h-5',
      question: `Egy $ABC$ egyenlő szárú háromszögben $AC = BC = 10\\text{ cm}$, és a köré írt kör $K$ középpontja pontosan **az $AB$ alapon** helyezkedik el. Mekkora az $AB$ alap hossza?`,
      options: ['$10\\text{ cm}$', '$10\\sqrt{2}\\text{ cm}$', '$20\\text{ cm}$', '$5\\sqrt{2}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha $K$ az $AB$ oldalon fekszik, akkor az $AB$ oldal felezőpontja $K$, vagyis $ABC$ derékszögű a $C$ csúcsnál ($AC = BC = 10\\text{ cm}$). Pitagorasz-tétellel $AB = \\sqrt{10^2 + 10^2} = \\sqrt{200} = \\mathbf{10\\sqrt{2}\\text{ cm}}$.`,
      questionTypeBadge: 'Speciális eset',
    },
    {
      id: 'szfm8-h-6',
      question: `Adott egy $ABC$ háromszög. Hány olyan pont van a síkon, amely a három oldal **egyenesétől** nincs feltétlenül egyenlő távolságra, de pontosan két csúcstól ($A$-tól és $B$-től) egyenlő távolságra van, és egyben rajta fekszik az $AB$ oldalon?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Az $A$-tól és $B$-től egyenlő távolságra lévő pontok halmaza az $AB$ felezőmerőlegese. Ennek és az $AB$ szakasznak pontosan **egy ($1$)** közös pontja van: az $AB$ szakasz $F$ felezőpontja!`,
      questionTypeBadge: 'Ponthalmazok metszete',
    },
    {
      id: 'szfm8-h-7',
      question: `Egy derékszögű háromszög két befogója $10\\text{ cm}$ és $24\\text{ cm}$. Mekkora a háromszög köré írt körének átmérője?`,
      options: ['$13\\text{ cm}$', '$24\\text{ cm}$', '$26\\text{ cm}$', '$34\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Pitagorasz-tétellel az átfogó $c = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\text{ cm}$. Derékszögű háromszögben a köré írt kör átmérője pontosan az átfogó: $d = 2R = c = \\mathbf{26\\text{ cm}}$.`,
      questionTypeBadge: 'Átmérő számítása',
    },
    {
      id: 'szfm8-h-8',
      question: `Egy $ABC$ háromszögben az $AB$ oldal felezőmerőlegese az $AC$ oldalt a $D$ pontban metszi. Ha $AD = 7\\text{ cm}$, $DC = 4\\text{ cm}$ és $BC = 9\\text{ cm}$, mekkora a $BDC$ háromszög kerülete?`,
      options: ['$18\\text{ cm}$', '$20\\text{ cm}$', '$22\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $D$ az $AB$ oldal felezőmerőlegesén van, $BD = DA = 7\\text{ cm}$. A $BDC$ háromszög kerülete: $BD + DC + BC = 7 + 4 + 9 = \\mathbf{20\\text{ cm}}$.`,
      questionTypeBadge: 'Felezőmerőleges és kerület',
    },
    {
      id: 'szfm8-h-9',
      question: `Az $ABC$ háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle KAB = 40^\\circ$ és $\\sphericalangle KBC = 20^\\circ$, valamint a $K$ pont a háromszög belsejében van. Mekkora a háromszög $\\alpha = \\sphericalangle CAB$ szöge?`,
      options: ['$40^\\circ$', '$60^\\circ$', '$70^\\circ$', '$80^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $KA = KB$, $\\sphericalangle KBA = 40^\\circ$, így $\\beta = 40^\\circ + 20^\\circ = 60^\\circ$. Mivel $KB = KC$, $\\sphericalangle KCB = 20^\\circ$. Legyen $\\sphericalangle KAC = \\sphericalangle KCA = x$. A szögösszegből $2 \\cdot (40^\\circ + 20^\\circ + x) = 180^\\circ \\implies 60^\\circ + x = 90^\\circ \\implies x = 30^\\circ$. Tehát $\\alpha = 40^\\circ + 30^\\circ = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Összetett szögszámítás',
    },
    {
      id: 'szfm8-h-10',
      question: `Egy $8\\text{ cm}$, $15\\text{ cm}$ és $17\\text{ cm}$ oldalú háromszög köré írt körének $K$ középpontja milyen messze van a $17\\text{ cm}$-es oldal felezőpontjától?`,
      options: ['$0\\text{ cm}$-re', '$4\\text{ cm}$-re', '$7{,}5\\text{ cm}$-re', '$8{,}5\\text{ cm}$-re'],
      correctAnswer: 0,
      explanation: `Ellenőrizzük Pitagorasz-tétellel: $8^2 + 15^2 = 64 + 225 = 289 = 17^2$, tehát a háromszög **derékszögű**, a $17\\text{ cm}$-es oldal az átfogó! A köré írt kör $K$ középpontja pontosan az átfogó felezőpontján van, így a távolsága **$0\\text{ cm}$**.`,
      questionTypeBadge: 'Pitagorasz + K helye',
    },
  ],
  cheatSheets: [
    {
      title: 'Szakaszfelező merőleges mint ponthalmaz',
      items: [
        '$P \\in f_{AB} \\iff PA = PB$ (minden pontja és **csak** a pontjai vannak egyenlő távol $A$-tól és $B$-től).',
        'Két egymást metsző oldalfelező merőleges metszéspontja ($K$) a harmadikra is illeszkedik.',
      ],
    },
    {
      title: 'A köré írt kör középpontja (K)',
      items: [
        '$KA = KB = KC = R$ (a köré írt kör sugara; $K$ a csúcsoktól van egyenlő távol!).',
        '**Hegyesszögű:** $K$ belül | **Derékszögű:** $K$ az átfogó felezőpontja ($R = \\frac{c}{2}$) | **Tompaszögű:** $K$ kívül.',
      ],
    },
    {
      title: 'Szögszámítás a sugarakkal',
      items: [
        'A $KAB$, $KBC$, $KCA$ háromszögek **egyenlő szárúak** ($KA = KB = KC = R$).',
        'Hegyesszögű háromszögben a három $K$-nál lévő szög összege $360^\\circ$, és $\\sphericalangle AKB = 2\\gamma$.',
      ],
    },
  ],
};
