import type { PracticeQuizSet } from '../../../../types';
import {
  ClockAngleFigure,
  ShapeAnglesFigure,
  SingleAngleFigure,
} from '../figures';

/**
 * 7.2 Szögek és szögpárok – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 * Kizárólag vizuális felismerés és összehasonlítás (hegyesszög, derékszög, tompaszög),
 * óramutatók és síkidomok derékszögei (fokszámítás és szögpárok nélkül!).
 */
export const szogekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'szog4-e-1',
      question: `Hogyan nevezzük a szög két szárának közös kezdőpontját?`,
      options: ['A szög oldala', 'A szög csúcsa', 'A szög közepe', 'A szög vége'],
      correctAnswer: 1,
      explanation: `A két félegyenes közös kezdőpontja a szög **csúcsa**, a két félegyenes pedig a szög két **szára**.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'szog4-e-2',
      question: `Nézd meg az ábrán a zöld ívvel jelölt szöget! Milyen fajta szög látható itt?`,
      options: ['Hegyesszög', 'Derékszög', 'Tompaszög', 'Nem zárnak be szöget'],
      correctAnswer: 0,
      explanation: `A két szár közötti nyílás jól láthatóan **szűkebb (kisebb)**, mint egy derékszög (füzetlap sarka), ezért ez egy **hegyesszög**.`,
      questionTypeBadge: 'Szög felismerése',
      figure: (
        <SingleAngleFigure
          ray1Deg={0}
          ray2Deg={40}
          arcLabel="?"
          color="#059669"
          ariaText="Két szár egy zöld ívvel és kérdőjellel jelölt szöggel"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'szog4-e-3',
      question: `Melyik hétköznapi tárgy sarka mutat pontosan **derékszöget**?`,
      options: [
        'Egy félig kinyitott olló két pengéje',
        'Egy téglalap alakú füzetlap sarka',
        'Egy hegyes ceruza hegye',
        'Egy hátradöntött szék támlája és ülőkéje',
      ],
      correctAnswer: 1,
      explanation: `A téglalap alakú füzetlap minden sarka pontosan **derékszög**.`,
      questionTypeBadge: 'Hétköznapi példa',
    },
    {
      id: 'szog4-e-4',
      question: `Milyen szöget zár be a két mutató az ábrán látható óralapon ($3$ órakor)?`,
      options: ['Hegyesszöget', 'Tompaszöget', 'Derékszöget', 'Kisebbet a hegyesszögnél'],
      correctAnswer: 2,
      explanation: `$3$ órakor a nagymutató felfelé ($12$-esre), a kismutató jobbra ($3$-asra) mutat — pontosan a számlap negyedét fogják közre, azaz **derékszöget** alkotnak.`,
      questionTypeBadge: 'Óralap',
      figure: (
        <ClockAngleFigure
          hour={3}
          minute={0}
          arcLabel="?"
          ariaText="Óralap 3 órakor kérdőjeles szögívvel"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog4-e-5',
      question: `Hány **derékszög** található összesen egy négyzet belsejében?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 3,
      explanation: `A négyzetnek $4$ csúcsa van, és mind a $4$ sarkánál pontosan **derékszög** található.`,
      questionTypeBadge: 'Alakzatok szögei',
    },
    {
      id: 'szog4-e-6',
      question: `Melyik szög **nagyobb** a derékszögnél?`,
      options: ['A hegyesszög', 'A tompaszög', 'Mindkettő kisebb nála', 'Egyik sem nagyobb nála'],
      correctAnswer: 1,
      explanation: `A **hegyesszög** kisebb a derékszögnél, a **tompaszög** pedig nagyobb (tágabb nyílású) a derékszögnél.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'szog4-e-7',
      question: `Milyen fajta szög látható az ábrán piros ívvel jelölve?`,
      options: ['Hegyesszög', 'Derékszög', 'Tompaszög', 'Nulla nyílású szög'],
      correctAnswer: 2,
      explanation: `A szög nyílása szemmel láthatóan **nagyobb (tágabb)**, mint a derékszög, tehát ez egy **tompaszög**.`,
      questionTypeBadge: 'Szög felismerése',
      figure: (
        <SingleAngleFigure
          ray1Deg={0}
          ray2Deg={132}
          arcLabel="?"
          color="#e11d48"
          ariaText="Két szár egy piros ívvel és kérdőjellel jelölt szöggel"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'szog4-e-8',
      question: `Az alábbi időpontok közül mikor zár be **hegyesszöget** az óra két mutatója?`,
      options: ['$3$ órakor', '$2$ órakor', '$4$ órakor', '$9$ órakor'],
      correctAnswer: 1,
      explanation: `$3$ és $9$ órakor derékszöget zárnak be, $4$ órakor tompaszöget, míg **$2$ órakor** szűkebb a nyílásuk a derékszögnél, vagyis **hegyesszöget** alkotnak.`,
      questionTypeBadge: 'Óralap',
    },
    {
      id: 'szog4-e-9',
      question: `Hogyan jelöljük a rajzokon a **derékszöget**?`,
      options: [
        'Két párhuzamos vonallal',
        'Negyedkörívvel és a közepén egy ponttal',
        'Egy kis háromszöggel a sarokban',
        'Két szaggatott nyíllal',
      ],
      correctAnswer: 1,
      explanation: `A derékszöget mindig egy **negyedkörívvel és benne egy ponttal** jelöljük a csúcsnál.`,
      questionTypeBadge: 'Jelölés',
    },
    {
      id: 'szog4-e-10',
      question: `Hány szára van minden szögnek?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation: `Minden szög egy közös csúcsból kiinduló **$2$ félegyenesből** (szárból) áll.`,
      questionTypeBadge: 'Alapfogalom',
    },
  ],
  medium: [
    {
      id: 'szog4-m-1',
      question: `Az ábrán látható óralapon $4$ óra van. Milyen fajta a két mutató közötti kisebbik szög?`,
      options: ['Hegyesszög', 'Derékszög', 'Tompaszög', 'Ugyanolyan, mint $2$ órakor'],
      correctAnswer: 2,
      explanation: `$4$ órakor a kismutató már továbbhaladt a $3$-ason (ami derékszög lenne), így a nyílás nagyobb a derékszögnél: **tompaszög**.`,
      questionTypeBadge: 'Óralap',
      figure: (
        <ClockAngleFigure
          hour={4}
          minute={0}
          arcLabel="?"
          ariaText="Óralap 4 órakor kérdőjeles szögívvel"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog4-m-2',
      question: `Két szöget hasonlítunk össze: az első hegyesszög, de a szárait nagyon hosszúra rajzoltuk; a második tompaszög, de rövid szárakkal. Melyik szög a **nagyobb**?`,
      options: [
        'Az első, mert hosszabbak a szárai',
        'A második, mert a tompaszög mindig nagyobb a hegyesszögnél',
        'Egyformák, mert mindkettőnek két szára van',
        'Nem lehet eldönteni a szárak hossza nélkül',
      ],
      correctAnswer: 1,
      explanation: `A szög nagyságát **a szárak nyílása** határozza meg, nem a rajzolt szárak hossza! Mivel a tompaszög nagyobb a derékszögnél, a hegyesszög pedig kisebb nála, a **tompaszög** biztosan nagyobb.`,
      questionTypeBadge: 'Gyakori tévhit',
    },
    {
      id: 'szog4-m-3',
      question: `Hány **derékszög** található az ábrán látható derékszögű háromszög belsejében?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 1,
      explanation: `Egy derékszögű háromszögnek pontosan **$1$ derékszöge** van, a másik két szöge hegyesszög.`,
      questionTypeBadge: 'Alakzatok szögei',
      figure: (
        <ShapeAnglesFigure
          points={[
            [80, 160],
            [250, 160],
            [80, 48],
          ]}
          corners={[
            { vertexIdx: 0, kind: 'arc', label: '?', color: '#7c3aed' },
            { vertexIdx: 1, kind: 'arc', label: '?', color: '#059669' },
            { vertexIdx: 2, kind: 'arc', label: '?', color: '#059669' },
          ]}
          ariaText="Háromszög függőleges és vízszintes oldallal"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'szog4-m-4',
      question: `Melyik időpontban zár be **tompaszöget** a két mutató az óralapon?`,
      options: ['$1$ órakor', '$3$ órakor', '$8$ órakor', '$11$ órakor'],
      correctAnswer: 2,
      explanation: `$1$ és $11$ órakor a két mutató csak $1$ számtávolságra van egymástól (hegyesszög), $3$ órakor derékszög. **$8$ órakor** $4$ számtávolságra vannak (nagyobb, mint a $9$ órás derékszög), ezért **tompaszöget** zárnak be.`,
      questionTypeBadge: 'Óralap',
    },
    {
      id: 'szog4-m-5',
      question: `Egy papírsarkot (derékszöget) illesztünk egy ismeretlen szög csúcsára úgy, hogy az egyik éle pontosan a szög egyik szárára fekszik. A szög másik szára a papírlap **belsejébe** esik. Milyen szög ez?`,
      options: ['Derékszög', 'Hegyesszög', 'Tompaszög', 'Téglalapszög'],
      correctAnswer: 1,
      explanation: `Ha a másik szár a derékszögű papírlap belsejébe esik, akkor a szög nyílása szűkebb a derékszögnél — tehát **hegyesszög**.`,
      questionTypeBadge: 'Mérés papírsarokkal',
    },
    {
      id: 'szog4-m-6',
      question: `Hány **derékszög** látható az ábrán szereplő L-alakú síkidom belsejében? *(A szakaszok vagy vízszintesek, vagy függőlegesek.)*`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 2,
      explanation: `Az L-alakzatnak $6$ csúcsa van. Az $5$ külső saroknál mindenütt vízszintes és függőleges oldal találkozik befelé fordulva: ezek **derékszögek** ($5$ darab). A belső behajló sarok viszont nagyobb a derékszögnél!`,
      questionTypeBadge: 'Sokszög szögei',
      figure: (
        <ShapeAnglesFigure
          points={[
            [60, 165],
            [240, 165],
            [240, 110],
            [135, 110],
            [135, 35],
            [60, 35],
          ]}
          ariaText="L-alakú sokszög a derékszögek megszámolásához"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'szog4-m-7',
      question: `Melyik nyomtatott nagybetűben van a **legtöbb** derékszög a betű vonalai között? (A betűk vonalai vízszintesek és függőlegesek, ahol találkoznak.)`,
      options: ['**L**', '**T**', '**E**', '**V**'],
      correctAnswer: 2,
      explanation: `Az **L**-ben $1$, a **T**-ben $2$ (bal és jobb oldalon), a **V**-ben $0$ derékszög van. Az **E** betűben a függőleges szár és a $3$ vízszintes szár találkozásainál (a felső és alsó saroknál $1$-$1$, a középső szárnál alul-felül $2$) összesen **$4$ derékszög** található!`,
      questionTypeBadge: 'Betűk és szögek',
    },
    {
      id: 'szog4-m-8',
      question: `Az ábrán egy elforgatott szög látható, egyik szára sem vízszintes. Ha tudjuk, hogy a sárga szaggatott segédvonal pont merőleges az alsó szárra, milyen fajta szög az ábrázolt kék szög?`,
      options: ['Hegyesszög', 'Derékszög', 'Tompaszög', 'Nem állapítható meg'],
      correctAnswer: 0,
      explanation: `A sárga segédvonal a derékszöget mutatja. A második fekete szár a derékszögön **belül** halad, így a nyílása kisebb a derékszögnél: **hegyesszög**.`,
      questionTypeBadge: 'Elforgatott szög',
      figure: (
        <SingleAngleFigure
          ray1Deg={25}
          ray2Deg={82}
          arcLabel="?"
          showCornerHelper={true}
          color="#4f46e5"
          ariaText="Elforgatott ismeretlen szög sárga merőleges segédvonallal"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'szog4-m-9',
      question: `Egy négyszögnek van három derékszöge. Milyen fajta lehet a negyedik szöge?`,
      options: ['Csak hegyesszög', 'Csak derékszög', 'Csak tompaszög', 'Lehet hegyes- vagy tompaszög is'],
      correctAnswer: 1,
      explanation: `Ha egy négyszögben három sarok is derékszög (mint egy téglalap három sarka), akkor a negyedik saroknál a két oldal szintén pontosan **derékszögben** találkozik (az alakzat téglalap vagy négyzet).`,
      questionTypeBadge: 'Alakzat tulajdonsága',
    },
    {
      id: 'szog4-m-10',
      question: `Melyik sorrend helyes a szögek nagysága szerint **növekvő** sorrendben (a legkisebbtől a legnagyobbig)?`,
      options: [
        'derékszög $<$ hegyesszög $<$ tompaszög',
        'hegyesszög $<$ derékszög $<$ tompaszög',
        'tompaszög $<$ derékszög $<$ hegyesszög',
        'hegyesszög $<$ tompaszög $<$ derékszög',
      ],
      correctAnswer: 1,
      explanation: `A hegyesszög kisebb a derékszögnél, a tompaszög pedig nagyobb nála, így a növekvő sorrend: **hegyesszög $<$ derékszög $<$ tompaszög**.`,
      questionTypeBadge: 'Rendezés',
    },
  ],
  hard: [
    {
      id: 'szog4-h-1',
      question: `Egy órán pontosan **$9$ óra** van. Hány olyan **egész óra** lesz ezután a következő $3$ órában ($10, 11, 12$ órakor), amikor a két mutató **hegyesszöget** zár be?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 2,
      explanation: `$10$ órakor a két mutató $2$ számtávolságra van (**hegyesszög**), $11$ órakor $1$ számtávolságra (szintén **hegyesszög**), $12$ órakor pedig a két mutató fedi egymást (nincs nyílás köztük). Tehát összesen **$2$** ilyen egész óra van.`,
      questionTypeBadge: 'Óralap logika',
    },
    {
      id: 'szog4-h-2',
      question: `Hány **hegyesszög** és hány **tompaszög** van az ábrán látható négy csúcsú síkidom belsejében? *(A bal oldali két csúcsnál vízszintes és függőleges oldalak találkoznak.)*`,
      options: [
        '$2$ hegyesszög, $0$ tompaszög',
        '$1$ hegyesszög, $1$ tompaszög',
        '$0$ hegyesszög, $2$ tompaszög',
        '$2$ hegyesszög, $2$ tompaszög',
      ],
      correctAnswer: 1,
      explanation: `A bal alsó és a bal felső csúcs **derékszög** ($2$ db). A jobb alsó csúcsnál a ferde oldal befelé hajlik, tehát szűkebb a derékszögnél (**$1$ hegyesszög**). A jobb felső csúcsnál viszont a nyílás tágabb a derékszögnél (**$1$ tompaszög**).`,
      questionTypeBadge: 'Síkidom szögei',
      figure: (
        <ShapeAnglesFigure
          points={[
            [65, 162],
            [260, 162],
            [185, 48],
            [65, 48],
          ]}
          corners={[
            { vertexIdx: 1, kind: 'arc', label: '?', color: '#7c3aed' },
            { vertexIdx: 2, kind: 'arc', label: '?', color: '#7c3aed' },
          ]}
          ariaText="Négyszög két bal oldali derékszöggel és két jobb oldali kérdőjeles szöggel"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'szog4-h-3',
      question: `Ha egy négyzet alakú papírlapból egyetlen egyenes vágással levágjuk az egyik sarkát (egy kis háromszöget), hány **derékszöge** marad az így kapott ötszög alakú papírlapnak?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `Az eredeti $4$ derékszögű sarokból $1$-et levágtunk, a másik **$3$ eredeti derékszög** érintetlenül megmaradt. A vágás mentén keletkező két új csúcsnál pedig tág (tompa) szögek jöttek létre, tehát pontosan **$3$ derékszög** maradt.`,
      questionTypeBadge: 'Papírvágás',
    },
    {
      id: 'szog4-h-4',
      question: `Az ábrán látható kétlépcsős alakzatnak csak vízszintes és függőleges oldalai vannak. Hány **derékszög** van az alakzat **belsejében**?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation: `Számoljuk meg az összes csúcsot: a $8$ csúcsból a $2$ belső, behajló lépcsősarok nagyobb a derékszögnél, míg a többi **$6$ külső sarok** mindegyike pontosan **derékszög**!`,
      questionTypeBadge: 'Lépcsős alakzat',
      figure: (
        <ShapeAnglesFigure
          points={[
            [50, 168],
            [290, 168],
            [290, 128],
            [210, 128],
            [210, 84],
            [130, 84],
            [130, 40],
            [50, 40],
          ]}
          ariaText="Kétlépcsős sokszög vízszintes és függőleges oldalakkal"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'szog4-h-5',
      question: `Bence elindult egyenesen előre, majd fordult egy **derékszöget jobbra**, ment tovább, aztán fordult még egy **derékszöget jobbra**, és ment tovább. Hogyan halad most az eredeti irányához képest?`,
      options: [
        'Ugyanabba az irányba, amerre indult',
        'Pont az ellenkező (visszafelé) irányba',
        'Balra fordulva az eredetihez képest',
        'Ferde irányba, hegyesszögben',
      ],
      correctAnswer: 1,
      explanation: `Egy derékszög jobbra fordulás oldalra viszi, a második ugyanakkora jobbra fordulás pedig pontosan **visszafelé (az ellenkező irányba)** fordítja!`,
      questionTypeBadge: 'Fordulások',
    },
    {
      id: 'szog4-h-6',
      question: `Ha egy pontból három félegyenes indul ki, és a két szomszédos szög mindegyike **hegyesszög**, milyen fajta lehet a két szélső szár által bezárt nagyobbik (összetett) szög?`,
      options: [
        'Biztosan hegyesszög',
        'Biztosan derékszög',
        'Biztosan tompaszög',
        'Lehet hegyesszög, derékszög vagy tompaszög is',
      ],
      correctAnswer: 3,
      explanation: `Két kicsi hegyesszög együtt maradhat hegyesszög, két közepes hegyesszög kiadhat pontosan egy derékszöget, két nagyobb hegyesszög együtt pedig tompaszöget alkothat — tehát **mindhárom** előfordulhat!`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'szog4-h-7',
      question: `Hány olyan csúcsa van egy ötszög alakú „házikónak” (függőleges falak, vízszintes alap, lapos ferde tető), ahol a belső szög **tompaszög**?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `A két alsó saroknál a fal és az alap derékszöget zár be ($2$ derékszög). A két oldalsó tetősarok és a lapos felső tetőcsúcs nyílása mind tágabb a derékszögnél, így **$3$ tompaszög** van benne.`,
      questionTypeBadge: 'Sokszög szögei',
    },
    {
      id: 'szog4-h-8',
      question: `Mennyi idő telik el **$3$ óra** és a legközelebbi olyan **egész óra** között, amikor a két mutató ismét **derékszöget** zár be egymással?`,
      options: ['$3$ óra', '$4$ óra', '$6$ óra', '$9$ óra'],
      correctAnswer: 2,
      explanation: `$3$ óra után a következő olyan egész óra, amikor a két mutató derékszöget zár be, **$9$ óra**. Addig $9 - 3 = \\mathbf{6}$ óra telik el.`,
      questionTypeBadge: 'Óralap logika',
    },
    {
      id: 'szog4-h-9',
      question: `Két pálcát úgy teszünk az asztalra, hogy keresztezik egymást, és a négy keletkező sarok mindegyike egyforma nyílású. Milyen szögek ezek?`,
      options: ['Mind a négy hegyesszög', 'Mind a négy derékszög', 'Mind a négy tompaszög', 'Kettő hegyes, kettő tompa'],
      correctAnswer: 1,
      explanation: `Ha két egyenes pálca keresztezi egymást, és a négy sarok egyforma nagyságú, akkor a két pálca merőleges egymásra, tehát mind a négy szög **derékszög**!`,
      questionTypeBadge: 'Logikai feladat',
    },
    {
      id: 'szog4-h-10',
      question: `Egy háromszög egyik szöge tompaszög. Milyen fajta lehet a másik két szöge?`,
      options: [
        'Mindkettő hegyesszög',
        'Az egyik derékszög, a másik hegyesszög',
        'Mindkettő tompaszög',
        'Az egyik tompaszög, a másik hegyesszög',
      ],
      correctAnswer: 0,
      explanation: `Ha egy háromszögnek van egy tompaszöge, a másik két csúcsnál a szárak összezárnak, így azok biztosan **mindketten hegyesszögek** (egy háromszögben legfeljebb egy derékszög vagy egy tompaszög lehet).`,
      questionTypeBadge: 'Háromszög szögei',
    },
  ],
  cheatSheets: [
    {
      title: 'A szögek három alapfajtája',
      items: [
        'A szög közös kezdőpontja a **csúcs**, a két félegyenes a **szár**.',
        '**Derékszög:** olyan, mint a téglalap vagy a füzetlap sarka (jele: negyedkörív + pont).',
        '**Hegyesszög:** kisebb (szűkebb) a derékszögnél.',
        '**Tompaszög:** nagyobb (tágabb) a derékszögnél, de még nem egyenes.',
      ],
    },
    {
      title: 'Fontos trükkök az összehasonlításhoz',
      items: [
        'A szárak rajzolt hossza **nem számít** — csak a két szár közötti **nyílás** dönti el a szög nagyságát!',
        'Elforgatott szög is lehet derékszög: illessz a csúcsra képzeletben egy papírsarkot!',
        'Két pálca akkor metsződik merőlegesen, ha mind a négy sarok egyforma derékszög.',
      ],
    },
    {
      title: 'Derékszög az óralapon és alakzatokban',
      items: [
        '**3 órakor** és **9 órakor** a két mutató **derékszöget** zár be.',
        '**1, 2, 10, 11 órakor** hegyesszöget; **4, 5, 7, 8 órakor** tompaszöget alkotnak.',
        'A négyzetben és téglalapban **4 derékszög**, a derékszögű háromszögben **1 derékszög** van.',
      ],
    },
  ],
};
