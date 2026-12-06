import type { PracticeQuizSet } from '../../../../types';
import {
  CubeAndCuboidNetFigure,
  OrthogonalViewsFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from '../figures';

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – 6. osztályos kvíz ('6-osztaly').
 */
export const testekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'test6-e-1',
      question: `Hány **éle** van egy háromszög alapú egyenes hasábnak?`,
      options: ['$6$', '$8$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: `A háromszög alapú hasábnak $3$ alsó alapéle, $3$ felső alapéle és $3$ oldaléle van, vagyis összesen $3 + 3 + 3 = \\mathbf{9}$ éle.`,
      questionTypeBadge: 'Hasáb adatai',
      figure: (
        <SolidsGalleryFigure
          variant="prisms-pyramids"
          showLabels={false}
          title="Háromszög alapú hasáb, négyoldalú gúla és hatszög alapú hasáb"
          footer="Számold össze a bal oldali háromszög alapú hasáb éleit!"
          maxWidth={460}
        />
      ),
    },
    {
      id: 'test6-e-2',
      question: `Hány **csúcsa** van egy négyoldalú (négyzet alapú) gúlának?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `A négyoldalú gúla alaplapján $4$ csúcs van, felül pedig $1$ közös csúcs, tehát összesen $4 + 1 = \\mathbf{5}$ csúcsa van.`,
      questionTypeBadge: 'Gúla adatai',
    },
    {
      id: 'test6-e-3',
      question: `Hány **lapja** van egy hatszög alapú hasábnak?`,
      options: ['$6$', '$7$', '$8$', '$12$'],
      correctAnswer: 2,
      explanation: `A hatszög alapú hasábnak $2$ hatszög alaplapja és $6$ téglalap oldallapja van, összesen $2 + 6 = \\mathbf{8}$ lapja.`,
      questionTypeBadge: 'Hasáb adatai',
    },
    {
      id: 'test6-e-4',
      question: `Milyen alakúak a **gúla oldallapjai** minden esetben?`,
      options: ['Négyzetek', 'Téglalapok', 'Háromszögek', 'Trapézok'],
      correctAnswer: 2,
      explanation: `A gúla oldallapjai az alaplap oldalai fölött egyetlen közös csúcsban találkoznak, ezért minden oldallapja **háromszög**.`,
      questionTypeBadge: 'Testek szerkezete',
    },
    {
      id: 'test6-e-5',
      question: `Egy téglatestet a képen látható módon $6$ téglalapból álló hálóként terítettünk ki (középen $4$ egyforma $4 \\times 2$-es oldallap, felül és alul $1$-$1$ db $2 \\times 2$-es négyzet). Melyik lap kerül a **$2 \\times 2$-es felső lappal szembe**?`,
      options: [
        'Az egyik $4 \\times 2$-es oldallap',
        'A másik $2 \\times 2$-es négyzet alaplap',
        'Mindkettővel szemben üres hely van',
        'Nem hajtható össze téglatestté',
      ],
      correctAnswer: 1,
      explanation: `A téglatesthálón a két párhuzamos alaplap (a két $2 \\times 2$-es négyzet) összehajtás után mindig **egymással szemben** helyezkedik el.`,
      questionTypeBadge: 'Téglatestháló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 1, row: 0, label: '2×2', tone: 'emerald' },
            { col: 0, row: 1, label: '4×2', tone: 'base', hScale: 2 },
            { col: 1, row: 1, label: '4×2', tone: 'base', hScale: 2 },
            { col: 2, row: 1, label: '4×2', tone: 'base', hScale: 2 },
            { col: 3, row: 1, label: '4×2', tone: 'base', hScale: 2 },
            { col: 2, row: 3, label: '2×2', tone: 'emerald' },
          ]}
          cellSize={30}
          title="Téglatest kiterített hálója"
          footer="A négy középső téglalap alkotja a palástot, a két négyzet pedig a két alapot."
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test6-e-6',
      question: `Hány kiskockából áll a képen látható, két sorból álló építmény?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `Számoljuk össze az oszlopok magasságát hátulról előre:
- Hátsó sor: $3 + 1 = 4$ kiskocka.
- Első sor: $2 + 2 = 4$ kiskocka.
Összesen $4 + 4 = \\mathbf{8}$ kiskocka alkotja az építményt.`,
      questionTypeBadge: 'Kiskocka-építmény',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [3, 1],
            [2, 2],
          ]}
          title="Hány kiskockából áll az építmény?"
          footer="Nézd meg a hátsó és az első sor két-két oszlopát!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test6-e-7',
      question: `Hány **oldallapja** van egy ötszög alapú egyenes hasábnak?`,
      options: ['$2$', '$5$', '$7$', '$10$'],
      correctAnswer: 1,
      explanation: `Az ötszög alaplap minden oldala fölött $1$-$1$ téglalap oldallap emelkedik, így pontosan **$5$ oldallapja** van (a $2$ alaplappal együtt összesen $7$ lap).`,
      questionTypeBadge: 'Hasábok',
    },
    {
      id: 'test6-e-8',
      question: `Melyik testnek van pontosan **$5$ lapja, $8$ éle és $5$ csúcsa**?`,
      options: [
        'Háromszög alapú hasáb',
        'Háromoldalú gúla',
        'Négyoldalú gúla',
        'Ötoldalú hasáb',
      ],
      correctAnswer: 2,
      explanation: `A **négyoldalú gúla** $1$ négyszög alaplapból és $4$ háromszög oldallapból áll ($5$ lap), $4 + 4 = 8$ éle és $4 + 1 = 5$ csúcsa van.`,
      questionTypeBadge: 'Test azonosítása',
    },
    {
      id: 'test6-e-9',
      question: `Az alábbi **nézetek** közül melyik mutatja a kiskocka-építmény **alaprajzát**?`,
      options: ['Elölnézet', 'Oldalnézet', 'Felülnézet', 'Hátsónézet'],
      correctAnswer: 2,
      explanation: `A **felülnézet** felülről mutatja meg, hogy a négyzetrács mely mezőin áll legalább egy kiskocka, vagyis az építmény alaprajzát adja.`,
      questionTypeBadge: 'Nézetek fogalma',
    },
    {
      id: 'test6-e-10',
      question: `Egy kocka összes élének hossza együtt $60\\text{ cm}$. Milyen hosszú egyetlen éle?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A kockának $12$ egyenlő hosszú éle van, ezért egy él hossza $60 : 12 = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Élhossz',
    },
  ],
  medium: [
    {
      id: 'test6-m-1',
      question: `Egy $6\\text{ cm} \\times 4\\text{ cm} \\times 2\\text{ cm}$-es téglatest hálóját próbáltuk megrajzolni az alábbi vázlatos ábrán. Melyik megjelölt lap mérete **HIBÁS** (nem tartozhat ehhez a téglatesthez)?`,
      options: ['Az $A$ lap', 'A $B$ lap', 'Az $E$ lap', 'Az $F$ lap'],
      correctAnswer: 3,
      explanation: `A $6\\text{ cm} \\times 4\\text{ cm} \\times 2\\text{ cm}$-es téglatestnek csak $4 \\times 2$, $2 \\times 6$ és $4 \\times 6$ méretű téglalapjai vannak. Az **$F$ lap** mérete viszont $4 \\times 3$, ami sem a téglatest éleiből nem jön ki, sem az $A$ alaplappal nem egybevágó!`,
      questionTypeBadge: 'Téglatestháló hiba',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 1, row: 0, label: 'A: 4×2', tone: 'emerald' },
            { col: 0, row: 1, label: 'B: 2×6', tone: 'amber', hScale: 2 },
            { col: 1, row: 1, label: 'C: 4×6', tone: 'base', hScale: 2 },
            { col: 2, row: 1, label: 'D: 2×6', tone: 'amber', hScale: 2 },
            { col: 3, row: 1, label: 'E: 4×6', tone: 'base', hScale: 2 },
            { col: 1, row: 3, label: 'F: 4×3', tone: 'rose' },
          ]}
          cellSize={42}
          title="Melyik lap mérete hibás egy 6 × 4 × 2 cm-es téglatest hálóján?"
          footer="Egy téglatestben pontosan 3 pár egybevágó téglalap szerepel."
          maxWidth={390}
        />
      ),
    },
    {
      id: 'test6-m-2',
      question: `Melyik betű kerül az **$A$** lappal szembe a képen látható kockahálón?`,
      options: ['$B$', '$C$', '$E$', '$F$'],
      correctAnswer: 2,
      explanation: `Válasszuk $C$-t alulra: akkor $B$ a bal fal és $D$ a jobb fal ($B$ és $D$ szemben vannak). A $B$ felett lévő $A$ hátrafelé hajlik fel (**hátsó** fal), a $D$ alatt lévő $E$ pedig előrehajlik (**első** fal). Így az $A$ lappal az **$E$** lap kerül szembe (míg $F$ lesz a tető, $C$-vel szemben).`,
      questionTypeBadge: 'Kockaháló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 0, row: 0, label: 'A', tone: 'base' },
            { col: 0, row: 1, label: 'B', tone: 'base' },
            { col: 1, row: 1, label: 'C', tone: 'base' },
            { col: 2, row: 1, label: 'D', tone: 'base' },
            { col: 2, row: 2, label: 'E', tone: 'base' },
            { col: 3, row: 2, label: 'F', tone: 'base' },
          ]}
          title="Melyik lap kerül az A lappal szembe?"
          footer="Képzeld el C-t alulra, és hajtsd fel mellé a B és D falakat!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test6-m-3',
      question: `Az alábbi **elölnézet**, **oldalnézet** és **felülnézet** alapján **legfeljebb** hány kiskocka lehet az építményben?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `Minden a felülnézeten foglalt mező oszlopmagassága legfeljebb az elölnézet és az oldalnézet megfelelő maximumainak kisebbike lehet:
- Hátsó sor: balra $\\min(3, 3) = 3$, jobbra $\\min(2, 3) = 2$.
- Első sor: balra $\\min(3, 1) = 1$, jobbra $\\min(2, 1) = 1$.
Összesen $3 + 2 + 1 + 1 = \\mathbf{7}$ kiskocka.`,
      questionTypeBadge: 'Maximum kockaszám',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'Elölnézet',
              tone: 'indigo',
              grid: [
                [1, 0],
                [1, 1],
                [1, 1],
              ],
            },
            {
              label: 'Oldalnézet (jobbról)',
              tone: 'purple',
              grid: [
                [1, 0],
                [1, 0],
                [1, 1],
              ],
            },
            {
              label: 'Felülnézet',
              tone: 'emerald',
              grid: [
                [1, 1],
                [1, 1],
              ],
            },
          ]}
          title="Legfeljebb hány kiskocka lehet az építményben?"
          footer="Töltsd fel minden foglalt mező oszlopát a lehető legmagasabbra!"
          maxWidth={480}
        />
      ),
    },
    {
      id: 'test6-m-4',
      question: `Az alábbi három nézethez (teljes $2 \\times 2$-es felülnézet; mindkét irányból $2$ magas oszlopok) **legkevesebb** hány kiskocka szükséges?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation: `Mivel mind a $4$ alapmezőn legalább $1$ kiskocka áll, $4$ kocka biztosan kell. Ha két átlósan szemközti mezőre (pl. a bal-hátsóra és a jobb-elsőre) $2$-$2$ kockát teszünk, a másik két mezőbe pedig $1$-$1$ marad, akkor az elölnézet és az oldalnézet mindkét oszlopa $2$ magas lesz. Így a legkisebb kockaszám $2 + 1 + 1 + 2 = \\mathbf{6}$ kiskocka.`,
      questionTypeBadge: 'Minimum kockaszám',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'Elölnézet',
              tone: 'indigo',
              grid: [
                [1, 1],
                [1, 1],
              ],
            },
            {
              label: 'Oldalnézet (jobbról)',
              tone: 'purple',
              grid: [
                [1, 1],
                [1, 1],
              ],
            },
            {
              label: 'Felülnézet',
              tone: 'emerald',
              grid: [
                [1, 1],
                [1, 1],
              ],
            },
          ]}
          title="Legkevesebb hány kiskockából építhető meg?"
          footer="Mind a 4 alapmezőn áll legalább 1 kiskocka."
          maxWidth={460}
        />
      ),
    },
    {
      id: 'test6-m-5',
      question: `Egy hasábnak pontosan **$18$ éle** van. Hány **lapja** van ennek a hasábnak összesen?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 2,
      explanation: `Egy hasábnak az alaplapja $18 : 3 = 6$ oldalú (**hatszög**). Így $2$ alaplapja és $6$ oldallapja van, vagyis összesen $2 + 6 = \\mathbf{8}$ lapja.`,
      questionTypeBadge: 'Hasáb adatai',
    },
    {
      id: 'test6-m-6',
      question: `Egy egyenes gúlának **$7$ csúcsa** van. Hány **éle** van ennek a gúlának?`,
      options: ['$7$', '$10$', '$12$', '$14$'],
      correctAnswer: 2,
      explanation: `A $7$ csúcsból $1$ a felső csúcs, tehát az alaplapon $7 - 1 = 6$ csúcs (hatszög) található. A hatszög alapú gúlának $6$ alapéle és $6$ oldaléle van, összesen $6 + 6 = \\mathbf{12}$ éle.`,
      questionTypeBadge: 'Gúla adatai',
    },
    {
      id: 'test6-m-7',
      question: `Hány kiskockából áll az alábbi, középen lyukas (U-alakú) építmény?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Számoljuk össze az egyes helyeken álló tornyok magasságát:
- Hátsó sor: $2 + 2 + 2 = 6$ kiskocka.
- Első sor: balra $2$, középen $0$ (üres), jobbra $1$ kiskocka ($2 + 0 + 1 = 3$).
Összesen $6 + 3 = \\mathbf{9}$ kiskocka.`,
      questionTypeBadge: 'Kiskocka-építmény',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [2, 2, 2],
            [2, 0, 1],
          ]}
          title="Hány kiskocka van az építményben?"
          footer="Figyeld meg az első sor középső üres helyét!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test6-m-8',
      question: `Egy téglatest élei $5\\text{ cm}$, $3\\text{ cm}$ és $2\\text{ cm}$. Milyen hosszú a téglatest **összes élének** az összege?`,
      options: ['$10\\text{ cm}$', '$20\\text{ cm}$', '$30\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A téglatestben minden élhosszból $4$-$4$ darab van, tehát az élek összege: $4 \\cdot (5 + 3 + 2) = 4 \\cdot 10 = \\mathbf{40\\text{ cm}}$.`,
      questionTypeBadge: 'Élhosszak összege',
    },
    {
      id: 'test6-m-9',
      question: `Egy $6$ egybevágó négyzetből álló hálóban az első sorban $3$ négyzet van egymás mellett, közvetlenül alattuk a második sorban pedig még $3$ négyzet (egy $3 \\times 2$-es téglalap alakú lap). Hajtható-e belőle zárt kocka?`,
      options: [
        'Igen, mert pontosan $6$ négyzet van',
        'Igen, mert nincs $5$ egy sorban',
        'Nem, mert $2 \\times 2$-es négyzetblokkot tartalmaz, így lapok ütköznek',
        'Igen, ha a sarkoknál ragasztjuk össze',
      ],
      correctAnswer: 2,
      explanation: `A $3 \\times 2$-es elrendezés tartalmaz $2 \\times 2$-es négyzetet, ezért összehajtás közben a szomszédos lapok egymásra csúsznak — **nem** kockaháló.`,
      questionTypeBadge: 'Hibás kockaháló',
    },
    {
      id: 'test6-m-10',
      question: `Melyik az egyetlen olyan test az alábbiak közül, amelynek pontosan **annyi lapja van, ahány csúcsa**?`,
      options: ['Kocka', 'Háromszög alapú hasáb', 'Négyoldalú gúla', 'Hatszög alapú hasáb'],
      correctAnswer: 2,
      explanation: `A **négyoldalú gúlának** $5$ lapja ($1 + 4$) és $5$ csúcsa ($4 + 1$) van. (A kockánál $6 \\neq 8$, a háromszög alapú hasábnál $5 \\neq 6$, a hatszög alapú hasábnál $8 \\neq 12$.)`,
      questionTypeBadge: 'Logikai összehasonlítás',
    },
  ],
  hard: [
    {
      id: 'test6-h-1',
      question: `Egy kiskocka-építmény **elölnézete** balról jobbra $3$, $1$ és $2$ magas, **oldalnézete** hátulról előre $3$ és $2$ magas, a **felülnézete** pedig a teljes $3 \\times 2$-es téglalap (minden mezőben van legalább $1$ kocka). **Legkevesebb** hány kiskockából állhat az építmény?`,
      options: ['$8$', '$9$', '$10$', '$11$'],
      correctAnswer: 1,
      explanation: `Mind a $6$ mezőben van legalább $1$ kocka ($6$ db).
- A bal-hátsó sarokba $3$-at téve ($+2$) teljesül a bal $3$-as elölnézet és a hátsó $3$-as oldalnézet is!
- A jobb-első sarokba $2$-t téve ($+1$) teljesül a jobb $2$-es elölnézet és az első $2$-es oldalnézet is!
- A többi $4$ mezőben elég $1$-$1$ kocka (a középső oszlop $1$ magas).
Így a minimum: $3 + 1 + 1 + 1 + 1 + 2 = \\mathbf{9}$ kiskocka.`,
      questionTypeBadge: 'Minimum kockaszám',
    },
    {
      id: 'test6-h-2',
      question: `Egy $3 \\times 2$-es alapú építménynek (ugyanazzal a teljes felülnézettel) az elölnézete balról jobbra $3, 1, 2$ magas, oldalnézete hátulról előre $3$ és $2$ magas. **Legfeljebb** hány kiskockából állhat az építmény?`,
      options: ['$10$', '$11$', '$12$', '$14$'],
      correctAnswer: 1,
      explanation: `Minden mező legfeljebb a sor és oszlop elöl-/oldalnézeti magasságának kisebbike lehet:
- Hátsó sor (max $3$): $\\min(3,3)=3$, $\\min(1,3)=1$, $\\min(2,3)=2$ $\\implies 3 + 1 + 2 = 6$.
- Első sor (max $2$): $\\min(3,2)=2$, $\\min(1,2)=1$, $\\min(2,2)=2$ $\\implies 2 + 1 + 2 = 5$.
Maximum: $6 + 5 = \\mathbf{11}$ kiskocka.`,
      questionTypeBadge: 'Maximum kockaszám',
    },
    {
      id: 'test6-h-3',
      question: `Egy háromszög alapú egyenes hasáb alaplapja egy $3\\text{ cm}$, $4\\text{ cm}$, $5\\text{ cm}$ oldalú derékszögű háromszög, a hasáb magassága pedig $6\\text{ cm}$. Mekkora a hasáb **összes élhosszának összege**?`,
      options: ['$30\\text{ cm}$', '$36\\text{ cm}$', '$42\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A hasábnak $2$ háromszög alapja van ($2 \\cdot (3 + 4 + 5) = 24\\text{ cm}$), és $3$ függőleges oldaléle ($3 \\cdot 6 = 18\\text{ cm}$). Összesen: $24 + 18 = \\mathbf{42\\text{ cm}}$.`,
      questionTypeBadge: 'Élhosszak összege',
    },
    {
      id: 'test6-h-4',
      question: `Egy kocka hálóján a középső sorban balról jobbra a $2$, az $1$ és a $3$ számok állnak egymás mellett. A $2$-es alatt a $6$, a $3$-as felett a $4$, a $4$-es felett pedig az $5$ helyezkedik el. Összehajtáskor melyik szám lesz a **$2$-essel szemben**?`,
      options: ['$1$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `A vízszintes sorban $2, 1, 3$ egymás mellett fekszik: az $1$ az alaplap, $2$ a bal fal, $3$ pedig a **jobb** fal — tehát a **$2$-essel szemben a $3$-as** kerül.`,
      questionTypeBadge: 'Háló elemzése',
    },
    {
      id: 'test6-h-5',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kockát $27$ darab kiskockából raktunk össze, majd a teljes külső felületét kékre festettük. Hány kiskockának lesz **pontosan $3$** kék lapja?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 2,
      explanation: `Pontosan $3$ lapja csak a nagy kocka **sarkainál** lévő kiskockáknak látszik kívülről. Mivel a kockának $8$ csúcsa van, pontosan **$8$** ilyen kiskocka van.`,
      questionTypeBadge: 'Festett kocka',
    },
    {
      id: 'test6-h-6',
      question: `Egy téglatestet kiterítve $6$ téglalapot kapunk: kettő $5 \\times 4\\text{ cm}$-es, kettő $5 \\times 2\\text{ cm}$-es, és kettő ismeretlen méretű. Mekkora a hiányzó két téglalap mérete?`,
      options: ['$2 \\times 2\\text{ cm}$', '$4 \\times 2\\text{ cm}$', '$5 \\times 5\\text{ cm}$', '$4 \\times 4\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A téglatest élei $a, b, c$. Mivel az első két pár mérete $5 \\times 4$ és $5 \\times 2$, a téglatest három éle $5\\text{ cm}$, $4\\text{ cm}$ és $2\\text{ cm}$. A harmadik pár mérete tehát **$4 \\times 2\\text{ cm}$**.`,
      questionTypeBadge: 'Téglatest lapjai',
    },
    {
      id: 'test6-h-7',
      question: `Egy háromszög alapú hasáb egyik alaplapjára ráillesztünk egy pontosan ugyanakkora alapú háromoldalú gúlát úgy, hogy a két háromszög alaplap teljesen fedje egymást (azokat összeragasztjuk). Hány **lapja** és hány **éle** lesz az így kapott új testnek?`,
      options: [
        '$6$ lapja és $9$ éle',
        '$6$ lapja és $12$ éle',
        '$7$ lapja és $12$ éle',
        '$8$ lapja és $15$ éle',
      ],
      correctAnswer: 2,
      explanation: `Az összeragasztott két háromszög alaplap eltűnik a test belsejében. Kívül marad a hasáb másik háromszög alaplapja ($1$), a hasáb $3$ téglalap oldallapja ($3$) és a gúla $3$ háromszög oldallapja ($3$), vagyis $1 + 3 + 3 = \\mathbf{7}$ lap. A hasáb $9$ éléhez hozzájön a gúla $3$ oldaléle, így $9 + 3 = \\mathbf{12}$ él lesz.`,
      questionTypeBadge: 'Összeragasztott testek',
    },
    {
      id: 'test6-h-8',
      question: `Az alábbi $2 \\times 2$-es alapú kiskocka-építményben **hány kiskockának szabad (látható) mind a $4$ oldallapja** az oldalnézetek irányából (elöl, hátul, balra, jobbra)?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 0,
      explanation: `A bal-hátsó oszlop $2.$ emeleti kockájának mind a $4$ oldalsó lapja és a teteje is szabad! Az alsó rétegben lévő $4$ kocka mindegyike érintkezik legalább $2$ másik kockával oldalról, így csak pontosan **$1$** kiskockának szabad mind a $4$ oldallapja.`,
      questionTypeBadge: 'Szabad lapok',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [2, 1],
            [1, 1],
          ]}
          title="Hány kiskockának szabad mind a 4 oldallapja?"
          footer="Figyeld meg az alsó és a felső réteg kockáit!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test6-h-9',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kockát $27$ kiskockából raktunk össze, majd a tetejéről eltávolítottuk a **középső** kiskockát (a felső lap közepéről $1$-et). Hány kiskocka maradt, és hány kis négyzetlapból áll most a test külső felszíne?`,
      options: [
        '$26$ kocka, és a felszín nem változott ($54$ négyzetlap)',
        '$26$ kocka, és a felszín nőtt ($58$ négyzetlap)',
        '$26$ kocka, és a felszín csökkent ($50$ négyzetlap)',
        '$25$ kocka, és $56$ négyzetlap',
      ],
      correctAnswer: 1,
      explanation: `Ha a felső lap közepéről kiveszünk $1$ kockát, $27 - 1 = 26$ kocka marad. A kivett kocka felső lapja eltűnt ($-1$), de a gödör alján és $4$ belső falán megjelent $1 + 4 = 5$ új négyzetlap! Így $54 - 1 + 5 = \\mathbf{58}$ négyzetlap lesz kívül.`,
      questionTypeBadge: 'Kockák elvétele',
    },
    {
      id: 'test6-h-10',
      question: `Egy $n$-oldalú hasábnak és egy ismeretlen gúlának **ugyanannyi** az éleinek száma ($18$). Hány oldalú a gúla alaplapja?`,
      options: ['$6$', '$8$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: `A gúla éleinek száma az alapél + oldalél, vagyis az alaplap oldalszámának kétszerese: $2k = 18 \\implies k = \\mathbf{9}$ (kilencoldalú gúla).`,
      questionTypeBadge: 'Hasáb és gúla összevetése',
    },
  ],
  cheatSheets: [
    {
      title: 'Testek lapjai, élei, csúcsai',
      items: [
        '**Kocka és téglatest:** $6$ lap, $12$ él, $8$ csúcs.',
        '**Háromszög alapú hasáb:** $5$ lap, $9$ él, $6$ csúcs.',
        '**Négyoldalú gúla:** $5$ lap, $8$ él, $5$ csúcs.',
        '**Hatszög alapú hasáb:** $8$ lap, $18$ él, $12$ csúcs.',
      ],
    },
    {
      title: 'Téglatesthálók és kockahálók',
      items: [
        'A téglatesthálón **$3$ pár egybevágó** téglalap van.',
        'Az összehajtáskor összeérő élek hosszának **meg kell egyeznie**!',
        'Kockahálón egy egyenes sorban minden **második** lap kerül szembe.',
      ],
    },
    {
      title: 'Három nézetből építmény (min / max)',
      items: [
        'A **felülnézet** jelöli ki a foglalt mezőket (ahol legalább $1$ kocka áll).',
        '**Maximum:** minden foglalt mezőbe írjuk be a sor- és oszlopmagasság **kisebbikét** ($\\min$).',
        '**Minimum:** próbáljuk egyetlen magas oszloppal kielégíteni a sor és az oszlop maximumát egyszerre!',
      ],
    },
  ],
};
