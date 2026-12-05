import type { PracticeQuizSet } from '../../../../types';
import { QuadAnglePuzzleFigure, QuadrilateralGalleryFigure } from '../figures';

/**
 * 7.4 Négyszögek és sokszögek – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Négyszögek osztályozása (trapéz, paralelogramma, rombusz, deltoid, téglalap, négyzet),
 * tulajdonságaik és a négyszögek 360°-os belső szögösszege.
 */
export const negyszogekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'nsz6-e-1',
      question: `Hány fok bármely négyszög belső szögeinek összege?`,
      options: ['$180^\\circ$', '$270^\\circ$', '$360^\\circ$', '$540^\\circ$'],
      correctAnswer: 2,
      explanation: `Minden négyszög egy átlóval két háromszögre bontható, így a négy belső szög összege $2 \\cdot 180^\\circ = \\mathbf{360^\\circ}$.`,
      questionTypeBadge: 'Belső szögösszeg',
    },
    {
      id: 'nsz6-e-2',
      question: `Mi a neve annak a négyszögnek, amelynek van legalább egy párhuzamos oldalpárja?`,
      options: ['Deltoid', 'Trapéz', 'Rombusz', 'Általános négyszög'],
      correctAnswer: 1,
      explanation: `A **trapéz** olyan négyszög, amelynek legalább egy pár szemközti oldala párhuzamos.`,
      questionTypeBadge: 'Négyszögek definíciója',
    },
    {
      id: 'nsz6-e-3',
      question: `Mi a neve a négy egyenlő oldalú négyszögnek?`,
      options: ['Rombusz', 'Trapéz', 'Deltoid', 'Paralelogramma'],
      correctAnswer: 0,
      explanation: `A **rombusz** olyan négyszög, amelynek mind a négy oldala egyenlő hosszúságú.`,
      questionTypeBadge: 'Négyszögek definíciója',
    },
    {
      id: 'nsz6-e-4',
      question: `Melyik négyszög látható az ábrán? *(A rovátkák az egyenlő oldalakat jelölik.)*`,
      options: ['Trapéz', 'Paralelogramma', 'Deltoid', 'Téglalap'],
      correctAnswer: 2,
      explanation: `Az ábrán $2$-$2$ szomszédos oldal egyenlő, és az átlók merőlegesek egymásra: ez a **deltoid**.`,
      questionTypeBadge: 'Alakzat felismerése',
      figure: (
        <QuadrilateralGalleryFigure
          singleKind="deltoid"
          hideTitle
          ariaText="Négyszög egyenlő szomszédos oldalakkal és merőleges átlókkal"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'nsz6-e-5',
      question: `Egy négyszög három belső szöge $90^\\circ$, $100^\\circ$ és $85^\\circ$. Hány fokos a negyedik szöge?`,
      options: ['$75^\\circ$', '$85^\\circ$', '$95^\\circ$', '$105^\\circ$'],
      correctAnswer: 1,
      explanation: `A négy szög összege $360^\\circ$: $360^\\circ - (90^\\circ + 100^\\circ + 85^\\circ) = 360^\\circ - 275^\\circ = \\mathbf{85^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'nsz6-e-6',
      question: `Melyik állítás **IGAZ** a **paralelogrammára**?`,
      options: [
        'Mind a négy szöge mindig derékszög',
        'Átlói mindig egyenlő hosszúak',
        'Átlói felezik egymást',
        'Csak egy pár párhuzamos oldala van',
      ],
      correctAnswer: 2,
      explanation: `Minden paralelogramma mindkét szemközti oldalpárja párhuzamos, és **átlói felezik egymást**.`,
      questionTypeBadge: 'Paralelogramma',
    },
    {
      id: 'nsz6-e-7',
      question: `Egy **téglalap** egyik átlója $14$ cm hosszú. Hány cm hosszú a másik átlója?`,
      options: ['$7$ cm', '$14$ cm', '$28$ cm', '$10$ cm'],
      correctAnswer: 1,
      explanation: `A téglalap két átlója mindig egyenlő hosszúságú, tehát a másik átlója is **$14$ cm**.`,
      questionTypeBadge: 'Téglalap átlói',
    },
    {
      id: 'nsz6-e-8',
      question: `Hány fokosak egy **rombusz** egy oldalon fekvő (szomszédos) szögeinek összege?`,
      options: ['$90^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
      correctAnswer: 1,
      explanation: `A rombusz szemközti oldalai párhuzamosak, így a szomszédos belső szögei kiegészítő szögek: összegük **$180^\\circ$**.`,
      questionTypeBadge: 'Rombusz szögei',
    },
    {
      id: 'nsz6-e-9',
      question: `Milyen szöget zár be egymással a **deltoid** két átlója?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `A deltoid (ahogy a rombusz és a négyzet is) két átlója mindig **merőleges egymásra**, azaz $90^\\circ$-os szöget zárnak be.`,
      questionTypeBadge: 'Deltoid átlói',
    },
    {
      id: 'nsz6-e-10',
      question: `Mikor mondjuk egy sokszögre, hogy **konvex**?`,
      options: [
        'Ha minden oldala egyenlő hosszú',
        'Ha minden belső szöge $180^\\circ$-nál kisebb (nem horpad be)',
        'Ha pontosan $4$ oldala van',
        'Ha van benne legalább egy derékszög',
      ],
      correctAnswer: 1,
      explanation: `A konvex sokszög nem horpad be: minden belső szöge $180^\\circ$-nál kisebb.`,
      questionTypeBadge: 'Konvex sokszög',
    },
  ],
  medium: [
    {
      id: 'nsz6-m-1',
      question: `Az ábrán látható $ABCD$ négyszögben három szög ismert. Hány fokos a kérdőjellel jelölt $\\delta$ szög?`,
      options: ['$104^\\circ$', '$108^\\circ$', '$114^\\circ$', '$118^\\circ$'],
      correctAnswer: 0,
      explanation: `A négyszög belső szögeinek összege $360^\\circ$: $360^\\circ - (68^\\circ + 76^\\circ + 112^\\circ) = 360^\\circ - 256^\\circ = \\mathbf{104^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás ábrán',
      figure: (
        <QuadAnglePuzzleFigure
          vertices={[
            { name: 'A', x: 65, y: 182, label: '68°' },
            { name: 'B', x: 270, y: 182, label: '76°' },
            { name: 'C', x: 242, y: 55, label: '112°' },
            { name: 'D', x: 98, y: 65, label: '?', isUnknown: true },
          ]}
          ariaText="Négyszög három ismert szöggel és egy kérdőjellel"
        />
      ),
    },
    {
      id: 'nsz6-m-2',
      question: `Egy **paralelogramma** egyik belső szöge $52^\\circ$. Mekkorák a másik három szöge?`,
      options: [
        '$52^\\circ$, $128^\\circ$, $128^\\circ$',
        '$52^\\circ$, $52^\\circ$, $204^\\circ$',
        '$38^\\circ$, $142^\\circ$, $128^\\circ$',
        '$90^\\circ$, $90^\\circ$, $128^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `A szemközti szög szintén $52^\\circ$, a két szomszédos szög pedig egyaránt $180^\\circ - 52^\\circ = \\mathbf{128^\\circ}$.`,
      questionTypeBadge: 'Paralelogramma szögei',
    },
    {
      id: 'nsz6-m-3',
      question: `Egy **húrtrapéz** (egyenlő szárú trapéz) egyik alapon fekvő szöge $64^\\circ$. Hány fokos a felső (másik) alapon fekvő két szöge egyenként?`,
      options: ['$64^\\circ$', '$106^\\circ$', '$116^\\circ$', '$126^\\circ$'],
      correctAnswer: 2,
      explanation: `A trapéz egy száron fekvő szögeinek összege $180^\\circ$: $180^\\circ - 64^\\circ = \\mathbf{116^\\circ}$. Húrtrapéznál mindkét felső szög $116^\\circ$-os.`,
      questionTypeBadge: 'Húrtrapéz szögei',
    },
    {
      id: 'nsz6-m-4',
      question: `Melyik két négyszög átlói **mindig egyenlő hosszúak** az alábbiak közül?`,
      options: [
        'Rombusz és deltoid',
        'Téglalap és húrtrapéz',
        'Általános paralelogramma és deltoid',
        'Derékszögű trapéz és rombusz',
      ],
      correctAnswer: 1,
      explanation: `A **téglalap** (és a négyzet) valamint a **húrtrapéz** átlói mindig egyenlő hosszúak.`,
      questionTypeBadge: 'Átlók tulajdonságai',
    },
    {
      id: 'nsz6-m-5',
      question: `Az ábrán egy **derékszögű trapéz** látható. Hány fokos a kérdőjellel jelölt szög?`,
      options: ['$116^\\circ$', '$126^\\circ$', '$136^\\circ$', '$144^\\circ$'],
      correctAnswer: 2,
      explanation: `A $BC$ száron fekvő két szög összege $180^\\circ$, így a kérdőjeles szög $180^\\circ - 44^\\circ = \\mathbf{136^\\circ}$.`,
      questionTypeBadge: 'Derékszögű trapéz',
      figure: (
        <QuadAnglePuzzleFigure
          vertices={[
            { name: 'A', x: 70, y: 180, isRightAngle: true },
            { name: 'B', x: 270, y: 180, label: '44°' },
            { name: 'C', x: 215, y: 65, label: '?', isUnknown: true },
            { name: 'D', x: 70, y: 65, isRightAngle: true },
          ]}
          parallelEdges={[
            { a: 0, b: 1, count: 1 },
            { a: 3, b: 2, count: 1 },
          ]}
          ariaText="Derékszögű trapéz 44°-os és kérdőjellel jelölt szöggel"
        />
      ),
    },
    {
      id: 'nsz6-m-6',
      question: `Egy **deltoid** két különböző hosszú oldal által közrefogott két egyenlő szöge $98^\\circ$, a harmadik szöge $114^\\circ$. Hány fokos a negyedik szöge?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$70^\\circ$'],
      correctAnswer: 1,
      explanation: `A deltoid négy szögének összege $360^\\circ$: $360^\\circ - (98^\\circ + 98^\\circ + 114^\\circ) = 360^\\circ - 310^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Deltoid szögei',
    },
    {
      id: 'nsz6-m-7',
      question: `Egy **rombusz** átlói $10$ cm és $16$ cm hosszúak. Mekkora a távolság a két átló metszéspontjától a rombusz csúcsaiig?`,
      options: ['$5$ cm és $8$ cm', '$10$ cm és $16$ cm', '$5$ cm és $16$ cm', '$4$ cm és $6$ cm'],
      correctAnswer: 0,
      explanation: `A rombusz átlói **felezik egymást**, ezért a metszésponttól az egyik csúcspárig $10 : 2 = \\mathbf{5}$ cm, a másik csúcspárig $16 : 2 = \\mathbf{8}$ cm a távolság.`,
      questionTypeBadge: 'Rombusz átlói',
    },
    {
      id: 'nsz6-m-8',
      question: `Melyik állítás **HAMIS** a trapézra?`,
      options: [
        'Van legalább egy pár párhuzamos oldala',
        'Egy száron fekvő két szögének összege $180^\\circ$',
        'Lehet két derékszöge',
        'Átlói mindig felezik egymást',
      ],
      correctAnswer: 3,
      explanation: `Egy általános trapéz (vagy húrtrapéz) átlói **nem felezik egymást** — ez a tulajdonság a paralelogrammákra jellemző.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'nsz6-m-9',
      question: `Hány átlója van összesen egy konvex **ötszögnek** (összes csúcsából berajzolva és megszámolva)?`,
      options: ['$2$', '$4$', '$5$', '$7$'],
      correctAnswer: 2,
      explanation: `Egy konvex ötszög két-két nem szomszédos csúcsát összekötve összesen **$5$ átló** (egy belső ötágú csillag) keletkezik.`,
      questionTypeBadge: 'Ötszög átlói',
    },
    {
      id: 'nsz6-m-10',
      question: `Egy négyszög belső szögei közül kettő derékszög ($90^\\circ$), a harmadik pedig $132^\\circ$. Hány fokos a negyedik szög?`,
      options: ['$48^\\circ$', '$58^\\circ$', '$68^\\circ$', '$138^\\circ$'],
      correctAnswer: 0,
      explanation: `$360^\\circ - (90^\\circ + 90^\\circ + 132^\\circ) = 360^\\circ - 312^\\circ = \\mathbf{48^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
  ],
  hard: [
    {
      id: 'nsz6-h-1',
      question: `Egy **paralelogramma** egyik szöge $40^\\circ$-kal nagyobb a szomszédos szögénél. Hány fokos a paralelogramma **kisebbik** szöge?`,
      options: ['$60^\\circ$', '$70^\\circ$', '$80^\\circ$', '$110^\\circ$'],
      correctAnswer: 1,
      explanation: `Két szomszédos szög összege $180^\\circ$. Ha a kisebbik $\\alpha$, akkor $\\alpha + (\\alpha + 40^\\circ) = 180^\\circ \\Rightarrow 2\\alpha = 140^\\circ \\Rightarrow \\alpha = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'nsz6-h-2',
      question: `Egy **deltoid** egyik csúcsánál lévő szöge $60^\\circ$, a vele szemközti csúcsnál lévő szöge $80^\\circ$ (a két szomszédos oldal ezeknél a csúcsoknál egyenlő-egyenlő). Hány fokos a másik két egyenlő szöge egyenként?`,
      options: ['$100^\\circ$', '$110^\\circ$', '$120^\\circ$', '$220^\\circ$'],
      correctAnswer: 1,
      explanation: `A maradék két egyenlő szög összege $360^\\circ - (60^\\circ + 80^\\circ) = 220^\\circ$, tehát egyenként $220^\\circ : 2 = \\mathbf{110^\\circ}$-osak.`,
      questionTypeBadge: 'Deltoid szögei',
    },
    {
      id: 'nsz6-h-3',
      question: `Melyik négyszögre igaz egyszerre mindhárom feltétel: **szemközti oldalai párhuzamosak**, **átlói merőlegesek egymásra**, de **átlói nem egyenlő hosszúak**?`,
      options: ['Négyzet', 'Téglalap', 'Rombusz (nem négyzet)', 'Deltoid'],
      correctAnswer: 2,
      explanation: `Szemközti oldalai párhuzamosak $\\to$ paralelogramma. Átlói merőlegesek $\\to$ rombusz vagy négyzet. Mivel átlói **nem egyenlők**, nem lehet négyzet: tehát egy **nem négyzet rombusz**.`,
      questionTypeBadge: 'Tulajdonság-kirakó',
    },
    {
      id: 'nsz6-h-4',
      question: `Egy **rombusz** egyik belső szöge kétszer akkora, mint a mellette lévő szög. Mekkorák a rombusz szögei?`,
      options: [
        '$45^\\circ$ és $135^\\circ$',
        '$60^\\circ$ és $120^\\circ$',
        '$50^\\circ$ és $100^\\circ$',
        '$72^\\circ$ és $108^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `A szomszédos szögek összege $180^\\circ$. Ha a kisebbik $1$ rész, a nagyobbik $2$ rész, akkor összesen $3$ rész $= 180^\\circ \\Rightarrow 1$ rész $= \\mathbf{60^\\circ}$, $2$ rész $= \\mathbf{120^\\circ}$.`,
      questionTypeBadge: 'Rombusz szögei',
    },
    {
      id: 'nsz6-h-5',
      question: `Egy trapéz két szomszédos szöge az egyik alapon $55^\\circ$ és $75^\\circ$. Hány fokosak a trapéz másik alapján fekvő szögek?`,
      options: ['$105^\\circ$ és $125^\\circ$', '$115^\\circ$ és $125^\\circ$', '$105^\\circ$ és $115^\\circ$', '$125^\\circ$ és $135^\\circ$'],
      correctAnswer: 0,
      explanation: `Az egyik száron fekvő pár: $180^\\circ - 55^\\circ = \\mathbf{125^\\circ}$; a másik száron fekvő pár: $180^\\circ - 75^\\circ = \\mathbf{105^\\circ}$.`,
      questionTypeBadge: 'Trapéz szögei',
    },
    {
      id: 'nsz6-h-6',
      question: `Az ábrán egy **húrtrapéz** látható, amelynek az alapon fekvő egyik szöge $68^\\circ$. Hány fokos a kérdőjellel jelölt felső szöge?`,
      options: ['$68^\\circ$', '$102^\\circ$', '$112^\\circ$', '$122^\\circ$'],
      correctAnswer: 2,
      explanation: `A száron fekvő szög $180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$, és mivel húrtrapéz, mindkét felső szöge $112^\\circ$.`,
      questionTypeBadge: 'Húrtrapéz ábrán',
      figure: (
        <QuadAnglePuzzleFigure
          vertices={[
            { name: 'A', x: 55, y: 180, label: '68°' },
            { name: 'B', x: 285, y: 180 },
            { name: 'C', x: 235, y: 65, label: '?', isUnknown: true },
            { name: 'D', x: 105, y: 65 },
          ]}
          parallelEdges={[
            { a: 0, b: 1, count: 1 },
            { a: 3, b: 2, count: 1 },
          ]}
          equalEdges={[
            { a: 0, b: 3, count: 1 },
            { a: 1, b: 2, count: 1 },
          ]}
          ariaText="Húrtrapéz 68°-os alsó és kérdőjellel jelölt felső szöggel"
        />
      ),
    },
    {
      id: 'nsz6-h-7',
      question: `Egy konvex négyszög szögeinek aránya $1 : 2 : 3 : 4$. Hány fokos a **legnagyobb** szöge?`,
      options: ['$108^\\circ$', '$120^\\circ$', '$144^\\circ$', '$160^\\circ$'],
      correctAnswer: 2,
      explanation: `Összesen $1 + 2 + 3 + 4 = 10$ egyenlő rész alkotja a $360^\\circ$-ot, így $1$ rész $= 36^\\circ$. A legnagyobb szög $4 \\cdot 36^\\circ = \\mathbf{144^\\circ}$.`,
      questionTypeBadge: 'Szögarányok',
    },
    {
      id: 'nsz6-h-8',
      question: `Melyik négyszögre **NEM** igaz, hogy minden szemközti oldalpárja párhuzamos?`,
      options: ['Téglalap', 'Rombusz', 'Négyzet', 'Húrtrapéz (ha nem téglalap)'],
      correctAnswer: 3,
      explanation: `A téglalap, a rombusz és a négyzet mind paralelogrammák (két pár párhuzamos oldaluk van), míg a húrtrapéz szárai nem párhuzamosak.`,
      questionTypeBadge: 'Osztályozás',
    },
    {
      id: 'nsz6-h-9',
      question: `Egy négyszög két szomszédos oldala egyaránt $7$ cm, a másik két oldala pedig egyaránt $11$ cm. Mi lehet ennek a négyszögnek a neve?`,
      options: ['Rombusz', 'Deltoid', 'Négyzet', 'Téglalap'],
      correctAnswer: 1,
      explanation: `Ha $2$-$2$ **szomszédos** oldala egyenlő hosszú ($7$ cm, $7$ cm és $11$ cm, $11$ cm), akkor a négyszög **deltoid**! *(Téglalapnál a szemköztiek egyenlők lennének.)*`,
      questionTypeBadge: 'Négyszög azonosítása',
    },
    {
      id: 'nsz6-h-10',
      question: `Egy ötszög egy csúcsából behúzzuk az összes lehetséges átlót. Hány **háromszögre** vágják szét az átlók az ötszöget, és ebből hány fok az ötszög belső szögeinek összege?`,
      options: [
        '$2$ háromszög, $360^\\circ$',
        '$3$ háromszög, $540^\\circ$',
        '$4$ háromszög, $720^\\circ$',
        '$5$ háromszög, $900^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Egy csúcsból az ötszögben $2$ átló indul, amelyek **$3$ háromszögre** osztják az ötszöget: $3 \\cdot 180^\\circ = \\mathbf{540^\\circ}$.`,
      questionTypeBadge: 'Ötszög felbontása',
    },
  ],
  cheatSheets: [
    {
      title: 'A 6 nevezetes négyszög',
      items: [
        '**Trapéz:** van legalább $1$ párhuzamos oldalpár (egy száron lévő szögek összege $180^\\circ$).',
        '**Paralelogramma:** $2$ párhuzamos oldalpár; átlói felezik egymást.',
        '**Rombusz:** $4$ egyenlő oldal; átlói merőlegesen felezik egymást.',
        '**Deltoid:** $2$-$2$ szomszédos oldal egyenlő; átlói merőlegesek.',
        '**Téglalap:** $4$ derékszög; átlói egyenlők és felezik egymást.',
        '**Négyzet:** $4$ egyenlő oldal + $4$ derékszög.',
      ],
    },
    {
      title: 'Négyszög szögszámítás (360°)',
      items: [
        'Minden négyszög négy belső szögének összege $360^\\circ$.',
        'Paralelogrammában és rombuszban a szemközti szögek egyenlők, a szomszédosak összege $180^\\circ$.',
        'Húrtrapézban az alapon fekvő két szög egyenlő.',
      ],
    },
    {
      title: 'Átlók gyorsellenőrzése',
      items: [
        '**Merőleges átlók:** rombusz, deltoid, négyzet.',
        '**Egyenlő hosszú átlók:** téglalap, négyzet, húrtrapéz.',
        '**Felezik egymást:** paralelogramma, rombusz, téglalap, négyzet.',
      ],
    },
  ],
};
