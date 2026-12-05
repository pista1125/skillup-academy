import type { PracticeQuizSet } from '../../../../types';
import { BasicShapesGridFigure, PolygonDiagonalsFigure } from '../figures';

/**
 * 7.4 Négyszögek és sokszögek – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 * Kizárólag: négyzet, téglalap, sokszögek (oldalak, csúcsok, derékszögek, átlók), alakzatok négyzethálón.
 */
export const negyszogekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'nsz4-e-1',
      question: `Hány **oldala** és hány **csúcsa** van egy **téglalapnak**?`,
      options: ['$4$ oldala és $4$ csúcsa', '$4$ oldala és $2$ csúcsa', '$2$ oldala és $4$ csúcsa', '$6$ oldala és $6$ csúcsa'],
      correctAnswer: 0,
      explanation: `A téglalap négyszög, ezért pontosan **$4$ oldala** és **$4$ csúcsa** van.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'nsz4-e-2',
      question: `Hány **derékszöge** van egy **négyzetnek**?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 3,
      explanation: `A négyzet mind a négy belső szöge derékszög, tehát **$4$** derékszöge van.`,
      questionTypeBadge: 'Négyzet tulajdonságai',
    },
    {
      id: 'nsz4-e-3',
      question: `Mi a neve annak a sokszögnek, amelynek **$5$ oldala** van?`,
      options: ['Négyszög', 'Ötszög', 'Hatszög', 'Háromszög'],
      correctAnswer: 1,
      explanation: `A sokszög nevét az oldalainak száma adja: az $5$ oldalú sokszög az **ötszög**.`,
      questionTypeBadge: 'Sokszögek neve',
    },
    {
      id: 'nsz4-e-4',
      question: `Hány **átlója** van egy **négyzetnek**?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation: `A négyzetben két pár nem szomszédos csúcs van, így pontosan **$2$ átlója** van.`,
      questionTypeBadge: 'Átlók',
    },
    {
      id: 'nsz4-e-5',
      question: `Egy téglalap két szomszédos oldala $3$ cm és $7$ cm. Milyen hosszúak a másik két oldala?`,
      options: ['$3$ cm és $7$ cm', '$7$ cm és $7$ cm', '$3$ cm és $3$ cm', '$4$ cm és $10$ cm'],
      correctAnswer: 0,
      explanation: `A téglalap szemközti oldalai egyenlő hosszúak, ezért a másik két oldal is **$3$ cm** és **$7$ cm**.`,
      questionTypeBadge: 'Téglalap oldalai',
    },
    {
      id: 'nsz4-e-6',
      question: `Mi látható a képen a négyzethálóra rajzolva?`,
      options: ['Ötszög', 'Hatszög', 'Négyszög', 'Hétszög'],
      correctAnswer: 1,
      explanation: `Számoljuk meg az alakzat oldalait (vagy csúcsait): $6$ oldala van, tehát ez egy **hatszög**.`,
      questionTypeBadge: 'Alakzat felismerése',
      figure: (
        <PolygonDiagonalsFigure
          n={6}
          mode="clean"
          showLabels={false}
          ariaText="Sokszög oldalaival és csúcsaival"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'nsz4-e-7',
      question: `Melyik síkidomra igaz, hogy **minden oldala egyenlő hosszú** és **minden szöge derékszög**?`,
      options: ['Háromszög', 'Ötszög', 'Négyzet', 'Általános téglalap'],
      correctAnswer: 2,
      explanation: `A **négyzet** mind a $4$ oldala egyenlő, és mind a $4$ szöge derékszög.`,
      questionTypeBadge: 'Síkidom felismerése',
    },
    {
      id: 'nsz4-e-8',
      question: `Hány **átlója** van egy **háromszögnek**?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 0,
      explanation: `A háromszög bármely két csúcsa szomszédos (oldal köti össze őket), ezért a háromszögnek **$0$ átlója** van.`,
      questionTypeBadge: 'Átlók',
    },
    {
      id: 'nsz4-e-9',
      question: `Egy **négyzet** egyik oldala $8$ cm hosszú. Milyen hosszú a többi három oldala?`,
      options: ['Mindhárom $4$ cm', 'Mindhárom $8$ cm', '$8$ cm, $4$ cm és $4$ cm', 'Nem lehet megmondani'],
      correctAnswer: 1,
      explanation: `A négyzet minden oldala egyforma hosszú, így a másik három oldala is egyaránt **$8$ cm**.`,
      questionTypeBadge: 'Négyzet oldalai',
    },
    {
      id: 'nsz4-e-10',
      question: `Melyik állítás **IGAZ** minden téglalapra?`,
      options: [
        'Minden oldala egyenlő hosszú',
        'Szemközti oldalai egyenlő hosszúak',
        'Öt csúcsa van',
        'Csak két derékszöge van',
      ],
      correctAnswer: 1,
      explanation: `A téglalapnak $4$ csúcsa, $4$ derékszöge van, és a **szemközti oldalai egyenlő hosszúak**.`,
      questionTypeBadge: 'Téglalap tulajdonságai',
    },
  ],
  medium: [
    {
      id: 'nsz4-m-1',
      question: `Hány **oldala** van az ábrán a négyzethálóra rajzolt lila sokszögnek?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `Körbehaladva $6$ szakaszt számolhatunk meg ($3$ vízszintes és $3$ függőleges), tehát **$6$ oldala** van.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <BasicShapesGridFigure
          cols={6}
          rows={5}
          showRightAngles={false}
          shapes={[
            {
              vertices: [
                [1, 1],
                [5, 1],
                [5, 2],
                [3, 2],
                [3, 4],
                [1, 4],
              ],
              fill: 'rgba(124, 58, 237, 0.14)',
              stroke: '#7c3aed',
            },
          ]}
          ariaText="L-alakú sokszög a négyzethálón"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'nsz4-m-2',
      question: `Egy **hatszög** egy kiválasztott csúcsából hány **átlót** tudunk húzni?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `A $6$ csúcsból levonjuk magát a csúcsot és a két közvetlen szomszédját: $6 - 3 = \\mathbf{3}$ átló indul egy csúcsból.`,
      questionTypeBadge: 'Átlók egy csúcsból',
    },
    {
      id: 'nsz4-m-3',
      question: `Melyik állítás **IGAZ** a négyzet és a téglalap kapcsolatáról?`,
      options: [
        'Minden téglalap négyzet is',
        'Minden négyzet téglalap is',
        'A négyzetnek kevesebb derékszöge van, mint a téglalapnak',
        'A négyzetnek több átlója van, mint a téglalapnak',
      ],
      correctAnswer: 1,
      explanation: `A négyzetnek $4$ derékszöge van és szemközti oldalai egyenlők, tehát **minden négyzet téglalap is** — csak különleges, egyenlő oldalú téglalap.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'nsz4-m-4',
      question: `Hány **átlója** van összesen egy **ötszögnek** (ha mind az $5$ csúcsból behúzzuk az összes átlót)?`,
      options: ['$3$', '$4$', '$5$', '$10$'],
      correctAnswer: 2,
      explanation: `Az ötszög átlói egy ötágú csillagot alkotnak az alakzaton belül: pontosan **$5$ átlója** van.`,
      questionTypeBadge: 'Ötszög átlói',
    },
    {
      id: 'nsz4-m-5',
      question: `Hány **derékszöge** van belül az ábrán látható U-alakú zöld sokszögnek?`,
      options: ['$4$', '$6$', '$8$', '$2$'],
      correctAnswer: 1,
      explanation: `A $8$ csúcsból a $6$ külső sarok mindegyikénél egy-egy derékszög van belül, míg a $2$ belső sarokban a szög nagyobb a derékszögnél. Így **$6$** derékszöge van.`,
      questionTypeBadge: 'Derékszögek számlálása',
      figure: (
        <BasicShapesGridFigure
          cols={7}
          rows={5}
          showRightAngles={false}
          shapes={[
            {
              vertices: [
                [1, 1],
                [2, 1],
                [2, 3],
                [5, 3],
                [5, 1],
                [6, 1],
                [6, 4],
                [1, 4],
              ],
              fill: 'rgba(5, 150, 105, 0.14)',
              stroke: '#059669',
            },
          ]}
          ariaText="U-alakú sokszög a négyzethálón"
          maxWidth={330}
        />
      ),
    },
    {
      id: 'nsz4-m-6',
      question: `Milyen tulajdonsága közös a **négyzetnek** és a **téglalapnak**?`,
      options: [
        'Mind a négy oldaluk mindig egyenlő',
        'Átlóik mindig derékszöget zárnak be egymással',
        'Mindkettőnek $4$ derékszöge és $2$ egyenlő hosszú átlója van',
        'Mindkettőnek $5$ csúcsa van',
      ],
      correctAnswer: 2,
      explanation: `Mind a téglalapnak, mind a négyzetnek **$4$ derékszöge** van, és a $2$ átlójuk egyenlő hosszú.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'nsz4-m-7',
      question: `Egy **nyolcszög** egy csúcsából hány átló indul?`,
      options: ['$3$', '$5$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `A $8$ csúcsból magát a csúcsot és a két szomszédját kivonva $8 - 3 = \\mathbf{5}$ átló indul egy csúcsból.`,
      questionTypeBadge: 'Átlók egy csúcsból',
    },
    {
      id: 'nsz4-m-8',
      question: `Hány darab kis rácsnégyzetből áll az ábrán látható kék téglalap belseje?`,
      options: ['$8$', '$10$', '$12$', '$14$'],
      correctAnswer: 2,
      explanation: `Számoljuk meg a téglalapon belüli sorokat és oszlopokat: $4$ oszlop széles és $3$ sor magas, így $4 \\cdot 3 = \\mathbf{12}$ kis rácsnégyzetből áll.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <BasicShapesGridFigure
          cols={6}
          rows={5}
          showRightAngles={false}
          shapes={[
            {
              vertices: [
                [1, 1],
                [5, 1],
                [5, 4],
                [1, 4],
              ],
              fill: 'rgba(79, 70, 229, 0.14)',
              stroke: '#4f46e5',
            },
          ]}
          ariaText="Téglalap a négyzethálón"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'nsz4-m-9',
      question: `Egy téglalap átlói milyen hosszúak egymáshoz képest, és hogyan metszik egymást?`,
      options: [
        'Különböző hosszúak és nem felezik egymást',
        'Egyenlő hosszúak és felezik egymást',
        'Mindig feleakkora az egyik, mint a másik',
        'Egy téglalapnak csak egy átlója van',
      ],
      correctAnswer: 1,
      explanation: `A téglalap két átlója **egyenlő hosszú** és pontosan a közepükben **felezik egymást**.`,
      questionTypeBadge: 'Téglalap átlói',
    },
    {
      id: 'nsz4-m-10',
      question: `Melyik sokszögnek van pontosan **$7$ csúcsa**?`,
      options: ['Ötszög', 'Hatszög', 'Hétszög', 'Nyolcszög'],
      correctAnswer: 2,
      explanation: `A **hétszögnek** $7$ oldala és $7$ csúcsa van.`,
      questionTypeBadge: 'Sokszögek neve',
    },
  ],
  hard: [
    {
      id: 'nsz4-h-1',
      question: `Egy **négyzet** egyik átlójával kettévágjuk a négyzetet. Milyen két síkidomot kapunk?`,
      options: [
        'Két kis négyzetet',
        'Két derékszögű háromszöget',
        'Két téglalapot',
        'Két ötszöget',
      ],
      correctAnswer: 1,
      explanation: `A négyzetnek $4$ derékszöge van; ha egy átló mentén kettévágjuk, mindkét félben megmarad a négyzet egyik derékszöge és két egyenlő oldala: **két derékszögű háromszöget** kapunk.`,
      questionTypeBadge: 'Alakzat feldarabolása',
    },
    {
      id: 'nsz4-h-2',
      question: `Hány **oldala** van egy olyan sokszögnek, amelynek egyik csúcsából pontosan **$4$ átlót** lehet húzni?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `Egy csúcsból a többi csúcs felé húzhatunk átlót, kivéve önmagát és a két szomszédját ($3$ csúcs). Így a csúcsok (és oldalak) száma $4 + 3 = \\mathbf{7}$ (hétszög).`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'nsz4-h-3',
      question: `Egy téglalap két átlója az $M$ pontban metszi egymást. Ha az egyik átló teljes hossza $12$ cm, milyen hosszú az $M$ ponttól egy csúcsig tartó szakasz?`,
      options: ['$4$ cm', '$6$ cm', '$12$ cm', '$24$ cm'],
      correctAnswer: 1,
      explanation: `A téglalap két átlója egyenlő hosszú ($12$ cm) és **felezi egymást** az $M$ pontban, ezért $M$ minden csúcstól $12 : 2 = \\mathbf{6}$ cm-re van.`,
      questionTypeBadge: 'Téglalap átlói',
    },
    {
      id: 'nsz4-h-4',
      question: `Hány **csúcsa** van az ábrán látható lépcsős piros sokszögnek?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 1,
      explanation: `Kövessük a piros vonal irányváltásait körbe: $8$ sarkot (irányváltást) számolunk össze, tehát **$8$ csúcsa** van.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <BasicShapesGridFigure
          cols={8}
          rows={6}
          showRightAngles={false}
          shapes={[
            {
              vertices: [
                [1, 5],
                [7, 5],
                [7, 3],
                [5, 3],
                [5, 2],
                [3, 2],
                [3, 1],
                [1, 1],
              ],
              fill: 'rgba(225, 29, 72, 0.12)',
              stroke: '#e11d48',
            },
          ]}
          ariaText="Lépcsős sokszög a négyzethálón"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'nsz4-h-5',
      question: `Két egyforma **négyzetet** úgy teszünk szorosan egymás mellé (teljes oldalukkal illeszkedve), hogy egy nagyobb sokszöget alkossanak. Milyen alakzat keletkezik?`,
      options: ['Nagyobb négyzet', 'Téglalap', 'Ötszög', 'Háromszög'],
      correctAnswer: 1,
      explanation: `Ha két egyforma négyzetet egy oldaluknál összeragasztunk, az új alakzatnak $4$ derékszöge lesz, rövidebb oldala $1$ négyzetoldal, hosszabb oldala $2$ négyzetoldal: egy **téglalap** keletkezik.`,
      questionTypeBadge: 'Alakzatok összeillesztése',
    },
    {
      id: 'nsz4-h-6',
      question: `Legalább hány egyforma **kis négyzetet** kell egymás mellé tenni úgy, hogy belőlük egy **nagyobb négyzetet** rakjunk ki?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation: `$2$ vagy $3$ kis négyzetből még csak téglalap rakható ki; négyzetet $2 \\times 2 = \\mathbf{4}$ kis négyzetből lehet először kirakni.`,
      questionTypeBadge: 'Négyzetek kirakása',
    },
    {
      id: 'nsz4-h-7',
      question: `Egy **hatszög** összes csúcsából behúzzuk az összes átlóját. Hány átlója van összesen a hatszögnek?`,
      options: ['$6$', '$8$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: `Minden csúcsból $3$ átló indul, így a $6$ csúcsnál összesen $6 \\cdot 3 = 18$ átlóvéget számolunk. Mivel minden átlónak $2$ vége van, a hatszögnek $18 : 2 = \\mathbf{9}$ átlója van.`,
      questionTypeBadge: 'Átlók számlálása',
    },
    {
      id: 'nsz4-h-8',
      question: `Melyik állítás **HAMIS** a négyzetre?`,
      options: [
        'Minden négyzetnek $4$ derékszöge van',
        'A négyzet két átlója derékszöget zár be egymással',
        'A négyzet két átlója különböző hosszúságú',
        'A négyzet egyben téglalap is',
      ],
      correctAnswer: 2,
      explanation: `A négyzet két átlója **egyenlő hosszúságú**, ezért hamis az az állítás, hogy különböző hosszúságúak.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'nsz4-h-9',
      question: `Hány darab kis téglalap vagy négyzet (összesen hány **téglalap**) látható egy $2 \\times 1$-es (két kis négyzetből álló) rácsban? *(Ne feledd: a négyzet is téglalap!)*`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `Van $2$ darab $1 \\times 1$-es kis négyzet (amelyek téglalapok is!), és $1$ darab nagy $2 \\times 1$-es téglalap: összesen $2 + 1 = \\mathbf{3}$ téglalap.`,
      questionTypeBadge: 'Alakzatszámlálás',
    },
    {
      id: 'nsz4-h-10',
      question: `Egy téglalapból levágunk egyetlen egyenes vágással az egyik sarkánál egy kis háromszöget (a vágás a téglalap két szomszédos oldalát metszi). Hány oldalú sokszög marad meg a téglalapból?`,
      options: ['Háromszög', 'Négyszög', 'Ötszög', 'Hatszög'],
      correctAnswer: 2,
      explanation: `Egy sarok levágásakor az $1$ csúcs helyett $2$ új csúcs keletkezik, így a $4$ oldalú téglalapból **$5$ oldalú sokszög (ötszög)** lesz!`,
      questionTypeBadge: 'Gondolkodtató',
    },
  ],
  cheatSheets: [
    {
      title: 'Sokszögek neve, oldala, csúcsa',
      items: [
        '$3$ oldal = háromszög, $4$ = négyszög, $5$ = ötszög, $6$ = hatszög, $7$ = hétszög, $8$ = nyolcszög.',
        'Minden sokszögnek ugyanannyi oldala és csúcsa van.',
      ],
    },
    {
      title: 'Téglalap és négyzet',
      items: [
        'Mindkettőnek $4$ derékszöge és $2$ egyenlő hosszú, egymást felező átlója van.',
        'Téglalap: szemközti oldalai egyenlők. Négyzet: mind a $4$ oldala egyenlő, és átlói derékszöget zárnak be.',
        'Minden négyzet egyben téglalap is!',
      ],
    },
    {
      title: 'Átlók számlálása',
      items: [
        'Átló: két nem szomszédos csúcsot összekötő szakasz.',
        'Egy csúcsból induló átlók száma = csúcsok száma $- 3$ (a háromszögnek $0$, a négyszögnek $2$, az ötszögnek $5$, a hatszögnek $9$ átlója van).',
      ],
    },
  ],
};
