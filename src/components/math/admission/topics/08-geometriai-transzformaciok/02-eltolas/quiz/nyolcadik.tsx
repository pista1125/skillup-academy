import type { PracticeQuizSet } from '../../../../types';
import {
  CandidateTranslationsFigure,
  GridTranslationFigure,
  RightTriangleTranslationFigure,
  SuccessiveTranslationFigure,
  VectorTranslationFigure,
} from '../figures';

/**
 * 8.2 Eltolás – 8. osztályos gyakorló kvíz ('9-osztaly').
 * Eltolás vektorral, az eltolás tulajdonságai, egymás utáni eltolások, párhuzamos szakaszok, paralelogramma.
 */
export const eltolasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'elt8-e-1',
      question: `Egy alakzatot eltolunk egy $\\vec{v} \\ne \\vec{0}$ (nem null) vektorral. Hány **fixpontja** (helyben maradó pontja) van ennek az eltolásnak?`,
      options: ['Végtelen sok', '$1$ fixpont', '$2$ fixpont', 'Nincs fixpontja ($0$ db)'],
      correctAnswer: 3,
      explanation: `Mivel $\\vec{v} \\ne \\vec{0}$, a sík minden pontja pontosan a $\\vec{v}$ vektorral elmozdul ($\\overrightarrow{PP'} = \\vec{v} \\ne \\vec{0}$), így egyetlen pont sem marad helyben.`,
      questionTypeBadge: 'Fixpontok',
    },
    {
      id: 'elt8-e-2',
      question: `Az alábbi ábrán az $ABC$ háromszöget eltoltuk a $\\vec{v}$ vektorral az $A'B'C'$ háromszögbe. Melyik állítás **IGAZ** a képháromszög csúcsainak **körüljárási irányára**?`,
      options: [
        'Az eltolás megőrzi a körüljárási irányt (megegyezik az eredetivel).',
        'Az eltolás ellentétes körüljárási irányba fordítja a háromszöget.',
        'Csak akkor marad meg, ha a vektor vízszintes.',
        'A körüljárási irány attól függ, mekkora a vektor hossza.',
      ],
      correctAnswer: 0,
      explanation: `Az eltolás azonos körüljárású (direkt) egybevágósági transzformáció: az $ABC$ és az $A'B'C'$ háromszög körüljárási iránya **mindig megegyezik**.`,
      questionTypeBadge: 'Körüljárási irány',
      figure: <VectorTranslationFigure mode="triangle" maxWidth={410} />,
    },
    {
      id: 'elt8-e-3',
      question: `Egy $P$ pontot a $\\vec{v}$ vektorral toljuk el a $P'$ pontba. Melyik vektorral kell eltolnunk a $P'$ pontot, hogy **visszajussunk** a $P$ pontba?`,
      options: ['A $\\vec{v}$ vektorral', 'A $2\\vec{v}$ vektorral', 'A $-\\vec{v}$ ellentett vektorral', 'A $\\vec{0}$ nullvektorral'],
      correctAnswer: 2,
      explanation: `A $\\vec{v}$ eltolás megfordítása a **$-\\vec{v}$** ellentett vektorral történő eltolás: hossza és állása ugyanaz, iránya ellentétes.`,
      questionTypeBadge: 'Ellentett vektor',
      figure: (
        <SuccessiveTranslationFigure
          mode="reverse"
          v1Label="v"
          v2Label="?"
          title="Melyik vektor viszi vissza P'-t P-be?"
          footer="A v vektor P-ből P'-be visz."
          maxWidth={390}
        />
      ),
    },
    {
      id: 'elt8-e-4',
      question: `Ha egy $e$ egyenest eltolunk a síkon egy $\\vec{v}$ vektorral, milyen lesz a kapott $e'$ képegyenes helyzete az $e$ egyeneshez képest?`,
      options: [
        'Mindig merőleges az $e$ egyenesre',
        'Minden esetben metszi az $e$ egyenest pontosan egy pontban',
        'Párhuzamos az $e$ egyenessel (vagy egybeesik vele)',
        'Különböző szöget zár be az $e$ egyenessel a vektor hosszától függően',
      ],
      correctAnswer: 2,
      explanation: `Eltoláskor minden egyenes képe önmagával **párhuzamos** ($e' \\parallel e$); különleges esetben, ha $\\vec{v}$ iránya párhuzamos $e$-vel, akkor $e' = e$ (egymásba csúsznak).`,
      questionTypeBadge: 'Egyenes képe',
    },
    {
      id: 'elt8-e-5',
      question: `Az alábbi négy ábra közül melyik mutatja a kék sokszög helyes **eltolását** (azonos méret, azonos körüljárás és párhuzamos megfelelő oldalak)?`,
      options: ['Az A ábra', 'A B ábra', 'A C ábra', 'A D ábra'],
      correctAnswer: 2,
      explanation: `A **C ábrán** a zöld alakzat egybevágó a kékkel, azonos körüljárású, és minden megfelelő oldala párhuzamos az eredetivel (az A és B tükrözött/forgatott, a D torzult).`,
      questionTypeBadge: 'Eltolás felismerése',
      figure: (
        <CandidateTranslationsFigure
          panels={[
            {
              badge: 'A',
              orig: [
                [1, 1],
                [3, 1],
                [2.5, 3],
                [1, 2.5],
              ],
              cand: [
                [4, 1],
                [5.5, 1],
                [5.5, 2.5],
                [4, 3],
              ],
            },
            {
              badge: 'B',
              orig: [
                [1, 1],
                [3, 1],
                [2.5, 3],
                [1, 2.5],
              ],
              cand: [
                [3.5, 3],
                [5.5, 3],
                [5, 1],
                [3.5, 1.5],
              ],
            },
            {
              badge: 'C',
              orig: [
                [1, 1],
                [3, 1],
                [2.5, 3],
                [1, 2.5],
              ],
              cand: [
                [3.5, 2],
                [5.5, 2],
                [5, 4],
                [3.5, 3.5],
              ],
            },
            {
              badge: 'D',
              orig: [
                [1, 1],
                [3, 1],
                [2.5, 3],
                [1, 2.5],
              ],
              cand: [
                [4, 1],
                [5, 1],
                [4.75, 2],
                [4, 1.75],
              ],
            },
          ]}
          ariaLabel="Négy négyzetrácsos alakzatpár eltolás felismeréséhez"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'elt8-e-6',
      question: `Az $A$ pontot a $\\vec{v}$ vektor a $B$ pontba viszi ($AB = 7\\text{ cm}$). Mekkora a $\\vec{v}$ vektor hossza, és mekkora lesz a $CD$ szakasz $C'D'$ képe, ha $CD = 11\\text{ cm}$?`,
      options: [
        '$\\lvert\\vec{v}\\rvert = 7\\text{ cm}$, $C\'D\' = 11\\text{ cm}$',
        '$\\lvert\\vec{v}\\rvert = 11\\text{ cm}$, $C\'D\' = 7\\text{ cm}$',
        '$\\lvert\\vec{v}\\rvert = 7\\text{ cm}$, $C\'D\' = 18\\text{ cm}$',
        '$\\lvert\\vec{v}\\rvert = 4\\text{ cm}$, $C\'D\' = 11\\text{ cm}$',
      ],
      correctAnswer: 0,
      explanation: `Mivel $\\overrightarrow{AB} = \\vec{v}$, a vektor hossza $AB = \\mathbf{7\\text{ cm}}$. Az eltolás távolságtartó, így $C'D' = CD = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Vektor hossza',
    },
    {
      id: 'elt8-e-7',
      question: `Melyik állítás **HAMIS** az eltolásra? Az eltolás:`,
      options: [
        'távolságtartó',
        'szögtartó',
        'megőrzi a körüljárási irányt',
        'megváltoztatja a sokszög területét',
      ],
      correctAnswer: 3,
      explanation: `Az eltolás egybevágósági transzformáció, ezért **nem változtatja meg** a területet sem (távolság-, szög-, terület- és körüljárástartó).`,
      questionTypeBadge: 'Alaptulajdonságok',
    },
    {
      id: 'elt8-e-8',
      question: `Ha egy $ABC$ háromszögben $\\alpha = 54^\\circ$ és $\\beta = 68^\\circ$, akkor a $\\vec{v}$ vektorral eltolt $A'B'C'$ háromszögben hány fokos a $\\gamma'$ szög?`,
      options: ['$54^\\circ$', '$58^\\circ$', '$68^\\circ$', '$122^\\circ$'],
      correctAnswer: 1,
      explanation: `Az eredeti háromszögben $\\gamma = 180^\\circ - (54^\\circ + 68^\\circ) = 58^\\circ$. Mivel az eltolás szögtartó, $\\gamma' = \\gamma = \\mathbf{58^\\circ}$.`,
      questionTypeBadge: 'Szögtartás',
    },
    {
      id: 'elt8-e-9',
      question: `A síkon két egymás utáni eltolást végzünk: először a $\\vec{v}_1$ vektorral, majd a $\\vec{v}_2$ vektorral. Milyen **egyetlen** eltolással helyettesíthető ez a két lépés?`,
      options: [
        'A $\\vec{v}_1 - \\vec{v}_2$ vektorral',
        'A $\\vec{v}_1 + \\vec{v}_2$ összegvektorral',
        'Mindig a $\\vec{0}$ nullvektorral',
        'Csak az eredeti vektorok egyikével',
      ],
      correctAnswer: 1,
      explanation: `Két egymás utáni eltolás eredője a két eltolásvektor összege: **$\\vec{v}_1 + \\vec{v}_2$** (ráadásul a sorrend felcserélhető).`,
      questionTypeBadge: 'Egymás utáni eltolások',
    },
    {
      id: 'elt8-e-10',
      question: `Az alábbi négyzethálón egy derékszögű háromszöget toltunk el a $\\vec{v}$ vektorral. Hány fokos szög van az eltolt háromszög $A'$ csúcsánál?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$135^\\circ$'],
      correctAnswer: 2,
      explanation: `Az eltolás szögtartó: mivel az $A$ csúcsnál derékszög ($90^\\circ$) van, az $A'$ csúcsnál is **$90^\\circ$** lesz.`,
      questionTypeBadge: 'Szögtartás',
      figure: (
        <RightTriangleTranslationFigure
          dx={5}
          dy={1}
          showVectorLabels
          showImageRightAngle={false}
          questionAngle="?"
          hideImageSideLabels
          title="Mekkora az A' csúcsnál lévő szög?"
          footer="Az eltolás a v vektorral történik."
          maxWidth={410}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'elt8-m-1',
      question: `Az alábbi ábrán az $AB$ szakaszt eltoltuk egy vele nem párhuzamos $\\vec{v}$ vektorral az $A'B'$ szakaszba. Ha $AB = 9\\text{ cm}$ és $\\lvert\\vec{v}\\rvert = 5\\text{ cm}$, mekkora az $ABB'A'$ négyszög **kerülete**?`,
      options: ['$14\\text{ cm}$', '$23\\text{ cm}$', '$28\\text{ cm}$', '$45\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Eltolás miatt $A'B' = AB = 9\\text{ cm}$ és $AA' = BB' = \\lvert\\vec{v}\\rvert = 5\\text{ cm}$, tehát az $ABB'A'$ paralelogramma kerülete $2 \\cdot (9 + 5) = \\mathbf{28\\text{ cm}}$.`,
      questionTypeBadge: 'Paralelogramma kerülete',
      figure: (
        <VectorTranslationFigure
          mode="parallelogram"
          showStandaloneVector={false}
          questionTarget="?"
          title="AB szakasz eltolása v vektorral"
          footer="Hány cm az ABB'A' négyszög kerülete, ha AB = 9 cm és |v| = 5 cm?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'elt8-m-2',
      question: `Egy $AB$ szakaszt eltolunk egy vele nem párhuzamos $\\vec{v}$ vektorral az $A'B'$ szakaszba úgy, hogy $\\angle BAA' = 112^\\circ$. Hány fokos az $ABB'A'$ paralelogramma $\\angle AA'B'$ szöge?`,
      options: ['$56^\\circ$', '$68^\\circ$', '$112^\\circ$', '$180^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $ABB'A'$ négyszög paralelogramma ($AB \\parallel A'B'$ és $AA' \\parallel BB'$). Az $AA'$ szár mellett fekvő belső szögek összege $180^\\circ$: $\\angle AA'B' = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás paralelogrammában',
    },
    {
      id: 'elt8-m-3',
      question: `Az alábbi ábrán az $A$ pontot először a $\\vec{v}_1$ vektorral eltoltuk az $A'$ pontba, majd onnan a $\\vec{v}_2$ vektorral az $A''$ pontba. Melyik egyetlen vektor viszi az $A$ pontot közvetlenül az $A''$ pontba?`,
      options: [
        'A $\\vec{v}_1 - \\vec{v}_2$ vektor',
        'A $\\vec{v}_2 - \\vec{v}_1$ vektor',
        'A $\\vec{v}_1 + \\vec{v}_2$ vektor',
        'A $-(\\vec{v}_1 + \\vec{v}_2)$ vektor',
      ],
      correctAnswer: 2,
      explanation: `A láncba fűzött két eltolás ($A \\to A' \\to A''$) eredője az $A$-ból $A''$-be mutató **$\\vec{v}_1 + \\vec{v}_2$** vektorösszeg.`,
      questionTypeBadge: 'Vektorösszegzés',
      figure: (
        <SuccessiveTranslationFigure
          mode="sum"
          v1Label="v1"
          v2Label="v2"
          sumLabel="?"
          title="Melyik vektor mutat A-ból A''-be?"
          footer="Előbb v1-gyel A'-be, majd v2-vel A''-be tolunk."
          maxWidth={410}
        />
      ),
    },
    {
      id: 'elt8-m-4',
      question: `Egy $P$ pontot eltolunk a $6\\text{ cm}$ hosszú, keletre mutató $\\vec{v}_1$ vektorral, majd a $10\\text{ cm}$ hosszú, nyugatra (ellentétes irányba) mutató $\\vec{v}_2$ vektorral. Mekkora az eredő $\\vec{v}_1 + \\vec{v}_2$ vektor hossza és iránya?`,
      options: [
        '$16\\text{ cm}$, keletre',
        '$4\\text{ cm}$, keletre',
        '$4\\text{ cm}$, nyugatra',
        '$16\\text{ cm}$, nyugatra',
      ],
      correctAnswer: 2,
      explanation: `A két ellentétes irányú vektor különbsége adja az eredőt: $10 - 6 = \\mathbf{4\\text{ cm}}$, a hosszabbik ($\\vec{v}_2$) irányába, azaz **nyugatra**.`,
      questionTypeBadge: 'Ellentétes irányú vektorok',
    },
    {
      id: 'elt8-m-5',
      question: `Mekkora eltolást ad két párhuzamos tükörtengelyre ($t_1 \\parallel t_2$) végzett egymás utáni tengelyes tükrözés, ha a két tengely távolsága $d = 4{,}5\\text{ cm}$?`,
      options: [
        '$4{,}5\\text{ cm}$ nagyságú, tengelyekkel párhuzamos eltolás',
        '$9\\text{ cm}$ nagyságú, a tengelyekre merőleges eltolás',
        '$2{,}25\\text{ cm}$ nagyságú, a tengelyekre merőleges eltolás',
        '$9\\text{ cm}$ nagyságú, a tengelyekkel párhuzamos eltolás',
      ],
      correctAnswer: 1,
      explanation: `Két párhuzamos egyenesre végzett egymás utáni tengelyes tükrözés mindig a **tengelyekre merőleges**, a távolságuk kétszeresével ($2d = 2 \\cdot 4{,}5 = \\mathbf{9\\text{ cm}}$) történő eltolással egyenértékű.`,
      questionTypeBadge: 'Párhuzamos tengelyek',
    },
    {
      id: 'elt8-m-6',
      question: `Melyik az egyetlen olyan eset, amikor a síkbeli eltolásnak **van fixegyenes**e (olyan $e$ egyenes, amely önmagába megy át)?`,
      options: [
        'Csak ha $\\vec{v} = \\vec{0}$',
        'Minden $e$ egyenesre, amely párhuzamos a $\\vec{v}$ vektor állásával',
        'Minden $e$ egyenesre, amely merőleges a $\\vec{v}$ vektorra',
        'Soha nincs fixegyenese az eltolásnak',
      ],
      correctAnswer: 1,
      explanation: `Ha egy $e$ egyenes párhuzamos a $\\vec{v}$ vektor állásával, akkor minden $P \\in e$ pont $P'$ képe is rajta marad az $e$ egyenesen — vagyis $e' = e$, az egyenes **önmagába csúszik** (fixegyenes)!`,
      questionTypeBadge: 'Fixegyenesek',
    },
    {
      id: 'elt8-m-7',
      question: `Az alábbi négyzethálón a kék háromszöget két vektorral toljuk el: $\\vec{v}_1$ lépése $3$ jobbra és $4$ fel, $\\vec{v}_2$ lépése $2$ balra és $1$ le. Ha egy rácsegység $1\\text{ cm}$, milyen messze van egymástól az eredeti $A$ és a végső $A''$ pont?`,
      options: ['$2\\text{ cm}$', '$\\sqrt{10}\\text{ cm}$', '$4\\text{ cm}$', '$\\sqrt{26}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eredő eltolás lépései: vízszintesen $3 - 2 = 1$ jobbra, függőlegesen $4 - 1 = 3$ fel. Pitagorasz-tétellel a távolság: $AA'' = \\sqrt{1^2 + 3^2} = \\mathbf{\\sqrt{10}\\text{ cm}}$.`,
      questionTypeBadge: 'Eredő vektor hossza',
      figure: (
        <GridTranslationFigure
          cols={8}
          rows={5}
          origPolygon={{
            points: [
              [1, 1],
              [3, 1],
              [1, 3],
            ],
            tone: 'indigo',
            vertexLabels: ['A', 'B', 'C'],
            labelOffsets: [
              [-10, 14],
              [10, 14],
              [-10, -8],
            ],
          }}
          dots={[{ x: 2, y: 4, label: "A''", dx: 12, dy: -8, tone: 'emerald' }]}
          ariaLabel="Kék háromszög és az A'' végpont a négyzethálón"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'elt8-m-8',
      question: `Egy $ABCD$ négyzetet eltolunk a $\\overrightarrow{AC}$ átlójával (tehát az $A$ csúcs pontosan a $C$ csúcsba kerül). Hány közös pontja van az eredeti $ABCD$ négyzetlemeznek és az eltolt $A'B'C'D'$ négyzetlemeznek?`,
      options: ['Csak $1$ közös pont ($C$)', 'Egy teljes szakasz', 'Egy kisebb négyzet', 'Nincs közös pontjuk'],
      correctAnswer: 0,
      explanation: `Mivel az eltolás iránya és nagysága pontosan $\\overrightarrow{AC}$, az új négyzet $A'$ sarka éppen az eredeti $C$ sarkára illeszkedik, míg többi pontja mind jobbra és felfelé esik $C$-től. Így a két négyzetlemeznek pontosan **egy közös pontja** van: a $C = A'$ csúcs.`,
      questionTypeBadge: 'Négyzet eltolása',
    },
    {
      id: 'elt8-m-9',
      question: `Egy $\\vec{v}$ vektorral eltolt $AB$ szakasz képe $A'B'$. Ha $AA' = 8\\text{ cm}$, $AB = 12\\text{ cm}$ és $\\vec{v} \\perp AB$, mekkora az $ABB'A'$ négyszög **területe**?`,
      options: ['$20\\text{ cm}^2$', '$40\\text{ cm}^2$', '$48\\text{ cm}^2$', '$96\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `Mivel $\\vec{v} \\perp AB$, az $ABB'A'$ paralelogramma szögei derékszögek, tehát egy $12\\text{ cm} \\times 8\\text{ cm}$-es **téglalap**! Területe: $12 \\cdot 8 = \\mathbf{96\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területszámítás',
    },
    {
      id: 'elt8-m-10',
      question: `Ha egy $ABC$ háromszög kerülete $24\\text{ cm}$, területe $24\\text{ cm}^2$, és eltoljuk a $\\vec{v}_1$, majd a $\\vec{v}_2$, végül a $-(\\vec{v}_1 + \\vec{v}_2)$ vektorral, milyen lesz a végső háromszög helyzete?`,
      options: [
        'Kétszeresére nőtt, de helyben maradt',
        'Pontosan visszakerült az eredeti $ABC$ háromszög helyére (helybenhagyás)',
        'Elfordult $180^\\circ$-kal',
        'A $\\vec{v}_1$ vektorral tolódott el',
      ],
      correctAnswer: 1,
      explanation: `A három eltolás eredője: $\\vec{v}_1 + \\vec{v}_2 - (\\vec{v}_1 + \\vec{v}_2) = \\vec{0}$, így minden pont visszakerül az eredeti helyére (**helybenhagyás**).`,
      questionTypeBadge: 'Zárt vektorlánc',
    },
  ],
  hard: [
    {
      id: 'elt8-h-1',
      question: `Egy $P$ pontot eltolunk a $6\\text{ cm}$ hosszú, vízszintesen jobbra mutató $\\vec{v}_1$ vektorral, majd a $8\\text{ cm}$ hosszú, függőlegesen felfelé mutató $\\vec{v}_2$ vektorral a $P''$ pontba. Mekkora a $PP''$ szakasz hossza?`,
      options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$2\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A két eltolásvektor merőleges egymásra, így a $PP''$ eredő eltolás hossza egy $6\\text{ cm}$-es és $8\\text{ cm}$-es befogójú derékszögű háromszög átfogója: $\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Merőleges vektorok eredője',
    },
    {
      id: 'elt8-h-2',
      question: `Két párhuzamos tükörtengely ($t_1 \\parallel t_2$) távolsága $d$. Egy alakzatot először tükrözünk $t_1$-re, majd a kapott képet $t_2$-re, végül ezt is eltoljuk egy olyan $\\vec{w}$ vektorral, amely visszaviszi az alakzatot pontosan a kiindulási helyére. Ha $\\lvert\\vec{w}\\rvert = 11\\text{ cm}$, mekkora a $t_1$ és $t_2$ tengelyek $d$ távolsága?`,
      options: ['$22\\text{ cm}$', '$11\\text{ cm}$', '$5{,}5\\text{ cm}$', '$2{,}75\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A két párhuzamos tengelyre történő tükrözés egy $2d$ hosszúságú eltolással egyenértékű. Ahhoz, hogy $\\vec{w}$ pontosan visszavigye az alakzatot, $\\lvert\\vec{w}\\rvert = 2d = 11\\text{ cm}$ kell legyen, tehát $d = 11 : 2 = \\mathbf{5{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Tükrözés és eltolás',
    },
    {
      id: 'elt8-h-3',
      question: `Egy $10\\text{ cm}$ hosszú $AB$ szakaszt eltolunk a $\\vec{v}$ vektorral úgy, hogy az $ABB'A'$ paralelogramma egyik átlója, $AB'$ merőleges legyen $AB$-re, és $AB' = 24\\text{ cm}$. Mekkora a $\\vec{v}$ eltolásvektor hossza ($BB'$)?`,
      options: ['$14\\text{ cm}$', '$26\\text{ cm}$', '$34\\text{ cm}$', '$13\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $ABB'$ derékszögű háromszögben (mivel $AB' \\perp AB$) a két befogó $AB = 10\\text{ cm}$ és $AB' = 24\\text{ cm}$. Az átfogó maga a $BB' = \\lvert\\vec{v}\\rvert$ eltolásvektor: $\\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = \\mathbf{26\\text{ cm}}$.`,
      questionTypeBadge: 'Paralelogramma átlója',
    },
    {
      id: 'elt8-h-4',
      question: `Egy $A, B, C$ csúcsokkal adott háromszöget eltolunk a $\\overrightarrow{BC}$ vektorral, így kapjuk az $A'B'C'$ háromszöget. Melyik két csúcs esik egybe, és milyen alakzatot alkot az $ABCA'$ pontnégyes?`,
      options: [
        "$B'$ egybeesik $C$-vel, és $ABCA'$ paralelogramma (ha a pontok nem kollineárisak)",
        "$A'$ egybeesik $B$-vel, és $ABCA'$ deltoid",
        "$C'$ egybeesik $A$-val, és $ABCA'$ rombusz",
        'Egyetlen csúcs sem esik egybe',
      ],
      correctAnswer: 0,
      explanation: `Mivel a vektor $\\overrightarrow{BC}$, a $B$ pont eltoltja a $C$ pont ($B' = C$). Továbbá $\\overrightarrow{AA'} = \\overrightarrow{BC}$, vagyis $AA' \\parallel BC$ és $AA' = BC$, valamint $AB \\parallel CA'$ és $AB = CA'$ — tehát az $ABCA'$ pontnégyes **paralelogrammát** alkot.`,
      questionTypeBadge: 'Vektoros következtetés',
    },
    {
      id: 'elt8-h-5',
      question: `Egy $12\\text{ cm}$ sugarú kör középpontja $O$. A kört eltoljuk egy $10\\text{ cm}$ hosszú $\\vec{v}$ vektorral $K'$ körbe, majd a $K'$ kört eltoljuk a $\\vec{v}$-vel ellentétes irányú, $4\\text{ cm}$ hosszú $\\vec{w}$ vektorral $K''$ körbe. Mekkora az $O$ és $O''$ középpontok közötti távolság, és hogyan helyezkedik el a $K$ és $K''$ kör?`,
      options: [
        '$OO\'\' = 6\\text{ cm}$, a két kör metszi egymást ($2$ közös pont)',
        '$OO\'\' = 14\\text{ cm}$, a két kör érintkezik',
        '$OO\'\' = 6\\text{ cm}$, az egyik kör teljesen a másik belsejében van',
        '$OO\'\' = 24\\text{ cm}$, a két kör kívül fekszik egymáson',
      ],
      correctAnswer: 0,
      explanation: `A két ellentétes vektor eredője $10 - 4 = \\mathbf{6\\text{ cm}}$, tehát $OO'' = 6\\text{ cm}$. Mivel mindkét kör sugara $r = 12\\text{ cm}$, és $0 < OO'' = 6 < 2r = 24$, a két körvonal **$2$ pontban metszi egymást**.`,
      questionTypeBadge: 'Körök eltolása',
    },
    {
      id: 'elt8-h-6',
      question: `Egy rombusz két átlója $12\\text{ cm}$ és $16\\text{ cm}$. Eltoljuk a rombuszt az egyik oldalával párhuzamos vektorral, melynek hossza megegyezik a rombusz oldalhosszával. Mekkora a keletkezett új rombusz kerülete?`,
      options: ['$28\\text{ cm}$', '$40\\text{ cm}$', '$56\\text{ cm}$', '$96\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A rombusz átlói merőlegesen felezik egymást, így a félátlók $6\\text{ cm}$ és $8\\text{ cm}$. Pitagorasz-tétellel a rombusz egy oldala $a = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. Az eltolás távolságtartó, így az új rombusz kerülete is $4 \\cdot 10 = \\mathbf{40\\text{ cm}}$.`,
      questionTypeBadge: 'Rombusz és eltolás',
    },
    {
      id: 'elt8-h-7',
      question: `Egy $4\\text{ cm}$ oldalú $ABCDEF$ szabályos hatszöget eltolunk a szomszédos csúcsokat összekötő $\\overrightarrow{AB}$ vektorral az $A'B'C'D'E'F'$ hatszögbe. Mi igaz a két hatszög közös részére?`,
      options: [
        'Nincs közös oldaluk, pontosan két közös csúcsuk van ($B = A\'$ és $D = E\'$), közös belső részük pedig egy $4\\text{ cm}$ oldalú rombusz',
        '$4\\text{ cm}$ hosszú közös oldaluk van, és nem fedik át egymást',
        'Nincs sem közös csúcsuk, sem átfedő részük',
        'Csak egyetlen közös csúcsuk van ($B = A\'$), a belsejük nem fedi át egymást',
      ],
      correctAnswer: 0,
      explanation: `Az $ABCDEF$ szabályos hatszögben $\\overrightarrow{AB} = \\overrightarrow{ED} = \\overrightarrow{FO}$ (ahol $O$ a hatszög középpontja). Ezért eltoláskor $A' = B$, $E' = D$ és $F' = O$ lesz! A két hatszögnek így nincs közös oldala, de **két közös csúcsuk** van ($B = A'$ és $D = E'$), belső átfedésük pedig a $4\\text{ cm}$ oldalú $BCDF'$ (azaz $BCDO$) **rombusz**.`,
      questionTypeBadge: 'Sokszög eltolása',
    },
    {
      id: 'elt8-h-8',
      question: `Egy síkon adott két vektor: $\\lvert\\vec{a}\\rvert = 5\\text{ cm}$ és $\\lvert\\vec{b}\\rvert = 12\\text{ cm}$. Mi **NEM LEHET** az $\\vec{a} + \\vec{b}$ eredő vektor hossza semmilyen szögállás mellett sem?`,
      options: ['$7\\text{ cm}$', '$13\\text{ cm}$', '$17\\text{ cm}$', '$19\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `Két vektor összegének hossza a háromszög-egyenlőtlenség miatt mindig $\\lvert\\vec{b}\\rvert - \\lvert\\vec{a}\\rvert = 7\\text{ cm}$ és $\\lvert\\vec{a}\\rvert + \\lvert\\vec{b}\\rvert = 17\\text{ cm}$ között (a végpontokat is beleértve) lehet. A **$19\\text{ cm} > 17\\text{ cm}$** lehetetlen!`,
      questionTypeBadge: 'Vektorösszeg korlátai',
    },
    {
      id: 'elt8-h-9',
      question: `Az $ABCD$ téglalap oldalai $AB = 8\\text{ cm}$ és $BC = 6\\text{ cm}$. Eltoljuk a téglalapot az $\\overrightarrow{AC}$ átló felével ($\\frac{1}{2}\\overrightarrow{AC}$ vektorral) az $A'B'C'D'$ téglalapba. Mekkora a két téglalap **közös részének (átfedésének) területe**?`,
      options: ['$12\\text{ cm}^2$', '$16\\text{ cm}^2$', '$24\\text{ cm}^2$', '$48\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `A $\\frac{1}{2}\\overrightarrow{AC}$ vektor vízszintesen az $AB$ oldal felével ($4\\text{ cm}$-rel), függőlegesen a $BC$ oldal felével ($3\\text{ cm}$-rel) tolja el a téglalapot. Így a közös rész egy $(8 - 4) \\times (6 - 3) = 4\\text{ cm} \\times 3\\text{ cm}$-es téglalap, amelynek területe $4 \\cdot 3 = \\mathbf{12\\text{ cm}^2}$.`,
      questionTypeBadge: 'Téglalap átfedése',
    },
    {
      id: 'elt8-h-10',
      question: `Melyik állítás **HAMIS** a síkbeli eltolás tulajdonságaira vonatkozóan?`,
      options: [
        'Két egymás utáni eltolás eredménye független a végrehajtás sorrendjétől.',
        'Minden eltolás egyben közös irányba mutató párhuzamos elmozdulás.',
        'Ha egy alakzatot eltolunk, minden szakasz képe párhuzamos és egyenlő az eredetivel.',
        'Két különböző nem nulla eltolás egymásutánja soha nem eredményezhet helybenhagyást.',
      ],
      correctAnswer: 3,
      explanation: `Ha a második eltolás éppen az első ellentett vektora ($\\vec{v}_2 = -\\vec{v}_1 \\ne \\vec{0}$), akkor két különböző nem nulla eltolás egymásutánja **igenis helybenhagyást** ($\\vec{v}_1 + (-\\vec{v}_1) = \\vec{0}$) eredményez!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'Eltolás vektorral és tulajdonságai',
      items: [
        'A $\\vec{v}$ vektorral való eltolásnál minden $P$ pontra $\\overrightarrow{PP\'} = \\vec{v}$.',
        '**Egybevágósági transzformáció:** távolságtartó, szögtartó és **megőrzi a körüljárási irányt**.',
        '**Fixpontok:** ha $\\vec{v} \\ne \\vec{0}$, **nincs fixpont** ($0$ db); a $\\vec{v}$-vel párhuzamos egyenesek fixegyenesek.',
      ],
    },
    {
      title: 'Párhuzamos szakaszok és paralelogramma',
      items: [
        'Minden szakasz és képe párhuzamos és egyenlő: $AB \\parallel A\'B\'$ és $AB = A\'B\'$.',
        'Ha $\\vec{v}$ nem párhuzamos $AB$-vel, akkor az $ABB\'A\'$ négyszög **paralelogramma**.',
        'Két párhuzamos tükörtengely ($d$ távolságra) egymás utáni tükrözése $= \\mathbf{2d}$ nagyságú, a tengelyekre merőleges eltolás.',
      ],
    },
    {
      title: 'Egymás utáni eltolások és ellentett vektor',
      items: [
        'Két eltolás ($\\vec{v}_1$, majd $\\vec{v}_2$) eredője a **$\\vec{v}_1 + \\vec{v}_2$** vektorösszeg; a sorrend felcserélhető.',
        'A $\\vec{v}$ eltolás megfordítása a **$-\\vec{v}$** ellentett vektorral történik.',
        'Merőleges vektorok ($\\vec{v}_1 \\perp \\vec{v}_2$) eredőjének hossza: $\\sqrt{\\lvert\\vec{v}_1\\rvert^2 + \\lvert\\vec{v}_2\\rvert^2}$.',
      ],
    },
  ],
};
