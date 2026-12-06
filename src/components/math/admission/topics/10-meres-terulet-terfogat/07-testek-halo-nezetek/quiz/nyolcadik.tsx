import type { PracticeQuizSet } from '../../../../types';
import {
  CubeAndCuboidNetFigure,
  OrthogonalViewsFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from '../figures';

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – 8. osztályos kvíz ('9-osztaly').
 */
export const testekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'test8-e-1',
      question: `Hány **csúcsa** van egy tízszög alapú egyenes hasábnak?`,
      options: ['$10$', '$12$', '$20$', '$30$'],
      correctAnswer: 2,
      explanation: `Egy $n$-oldalú hasábnak az alsó és felső alaplapján is $n$ csúcs van, tehát $Cs = 2n = 2 \\cdot 10 = \\mathbf{20}$.`,
      questionTypeBadge: 'Általános hasáb',
    },
    {
      id: 'test8-e-2',
      question: `Hány **lapja** van egy nyolcoldalú gúlának?`,
      options: ['$8$', '$9$', '$10$', '$16$'],
      correctAnswer: 1,
      explanation: `Egy $n$-oldalú gúlának $1$ alaplapja és $n$ háromszög oldallapja van, vagyis $L = n + 1 = 8 + 1 = \\mathbf{9}$.`,
      questionTypeBadge: 'Általános gúla',
    },
    {
      id: 'test8-e-3',
      question: `Egy egyenes hasábnak összesen **$36$ éle** van. Hány oldalú az alaplapja?`,
      options: ['$9$', '$12$', '$18$', '$6$'],
      correctAnswer: 1,
      explanation: `Egy $n$-oldalú hasábnak $3n$ éle van ($n$ alsó, $n$ felső és $n$ oldalél). Ebből $3n = 36 \\implies n = \\mathbf{12}$ (tizenkétszög).`,
      questionTypeBadge: 'Hasáb alapja',
    },
    {
      id: 'test8-e-4',
      question: `Melyik az az egyetlen gúla, amelynek az alaplapja is és az oldallapjai is **háromszögek**?`,
      options: ['Háromoldalú gúla (tetraéder)', 'Négyoldalú gúla', 'Ötoldalú gúla', 'Hatoldalú gúla'],
      correctAnswer: 0,
      explanation: `A **háromoldalú gúla** (tetraéder) alaplapja háromszög, és a $3$ oldallapja is háromszög (összesen $4$ háromszög lapja van).`,
      questionTypeBadge: 'Speciális gúla',
    },
    {
      id: 'test8-e-5',
      question: `Az alábbi jelölt kockahálón melyik lap kerül az **$E$** lappal szembe?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 2,
      explanation: `A középső vízszintes sorban a $C$, $D$ és $E$ négyzetek közvetlenül egymás mellett helyezkednek el, így összehajtás után a két szélső — a **$C$ és az $E$** — kerül egymással szembe.`,
      questionTypeBadge: 'Kockaháló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 0, row: 0, label: 'A', tone: 'base' },
            { col: 1, row: 0, label: 'B', tone: 'base' },
            { col: 1, row: 1, label: 'C', tone: 'base' },
            { col: 2, row: 1, label: 'D', tone: 'base' },
            { col: 3, row: 1, label: 'E', tone: 'base' },
            { col: 3, row: 2, label: 'F', tone: 'base' },
          ]}
          title="Melyik lap kerül az E lappal szembe?"
          footer="Figyeld meg a C, D, E egymás melletti elhelyezkedését!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test8-e-6',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kockát $27$ kiskockából raktunk össze, majd kívülről befestettük. Hány kiskocka maradt **teljesen festetlen** (egyetlen lapja sem festett)?`,
      options: ['$0$', '$1$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `Csak a $3 \\times 3 \\times 3$-as kocka **legbelső középpontjában** lévő $(3 - 2)^3 = 1^3 = \\mathbf{1}$ darab kiskocka nem érintkezik a külső felszínnel.`,
      questionTypeBadge: 'Festett kocka',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [3, 3, 3],
            [3, 3, 3],
            [3, 3, 3],
          ]}
          cubeSize={20}
          title="3 × 3 × 3-as tömör kocka"
          footer="Hány kiskocka rejtőzik teljesen a kocka belsejében?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test8-e-7',
      question: `Egy konvex poliédernek $9$ lapja és $14$ csúcsa van. Az Euler-összefüggés ($L + Cs - \\text{É} = 2$) alapján hány **éle** van?`,
      options: ['$19$', '$21$', '$23$', '$25$'],
      correctAnswer: 1,
      explanation: `Az Euler-összefüggésből $9 + 14 - \\text{É} = 2 \\implies 23 - \\text{É} = 2 \\implies \\text{É} = \\mathbf{21}$.`,
      questionTypeBadge: 'Euler-összefüggés',
    },
    {
      id: 'test8-e-8',
      question: `Hány darab **téglalap** oldallapja van a jobb oldalon látható hatszög alapú hasábnak?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `A hatszög alapú hasábnak $2$ hatszög alaplapja és **$6$** téglalap oldallapja van.`,
      questionTypeBadge: 'Hasáb felépítése',
      figure: (
        <SolidsGalleryFigure
          variant="prisms-pyramids"
          showLabels={false}
          title="Háromszög alapú hasáb, négyoldalú gúla és hatszög alapú hasáb"
          footer="Vizsgáld meg a jobb oldali hatszög alapú hasábot!"
          maxWidth={460}
        />
      ),
    },
    {
      id: 'test8-e-9',
      question: `Egy kiskocka-építmény $2 \\times 2$-es alaprajzának bal-hátsó mezőjén $3$, jobb-hátsóján $2$, bal-elsőjén $1$, jobb-elsőjén $2$ kiskocka áll. Milyen magas oszlopokat látunk **oldalnézetből** (jobbról nézve, hátulról előre)?`,
      options: ['$3$ és $2$', '$2$ és $2$', '$3$ és $1$', '$1$ és $2$'],
      correctAnswer: 0,
      explanation: `Oldalnézetben (jobbról nézve) a hátsó sor maximumát ($\\max(3, 2) = 3$) és az első sor maximumát ($\\max(1, 2) = 2$) látjuk, vagyis **$3$ és $2$** magas oszlopokat.`,
      questionTypeBadge: 'Oldalnézet',
    },
    {
      id: 'test8-e-10',
      question: `Hány olyan $n$-oldalú hasáb létezik, amelynek összesen **$17$ éle** van?`,
      options: ['$0$ (nem létezik ilyen hasáb)', '$1$ (ötoldalú)', '$1$ (hatoldalú)', '$1$ (nyolcoldalú)'],
      correctAnswer: 0,
      explanation: `Minden $n$-oldalú hasáb éleinek száma $3n$, tehát osztható $3$-mal. Mivel a $17$ nem osztható $3$-mal, **$0$** (nem létezik ilyen hasáb).`,
      questionTypeBadge: 'Oszthatósági feltétel',
    },
  ],
  medium: [
    {
      id: 'test8-m-1',
      question: `Egy egyenes hasáb és egy gúla alaplapja is ugyanaz a szabályos $n$-szög. A hasáb éleinek és a gúla éleinek száma együtt **$45$**. Hány oldalú az alaplapjuk ($n$)?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Az $n$-oldalú hasábnak $3n$, az $n$-oldalú gúlának $2n$ éle van. Összesen $3n + 2n = 5n = 45 \\implies n = \\mathbf{9}$ (kilencszög).`,
      questionTypeBadge: 'Hasáb és gúla egyenlete',
    },
    {
      id: 'test8-m-2',
      question: `A képen látható kockahálóban az $A, B, C, D, E, F$ lapok szerepelnek ($A, B$ az $1.$ sorban, $C, D, E$ a $2.$ sorban, $F$ az $E$ alatt). Ha összehajtjuk kockává, melyik két lap **nem érintkezik** egymással még egy csúcsban sem (azaz párhuzamosak)?`,
      options: ['$A$ és $D$', '$B$ és $E$', '$C$ és $F$', '$A$ és $F$'],
      correctAnswer: 0,
      explanation: `Válasszuk $C$-t alulra: akkor $D$ a jobb fal, $E$ a tető ($C$ és $E$ szemben vannak), $B$ a hátsó fal, $A$ pedig a $B$ bal oldaláról behajlik a **bal** falnak — tehát **$A$ és $D$** párhuzamos (szemközti) lapok, amelyek sehol sem érintkeznek!`,
      questionTypeBadge: 'Párhuzamos lapok',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 0, row: 0, label: 'A', tone: 'base' },
            { col: 1, row: 0, label: 'B', tone: 'base' },
            { col: 1, row: 1, label: 'C', tone: 'base' },
            { col: 2, row: 1, label: 'D', tone: 'base' },
            { col: 3, row: 1, label: 'E', tone: 'base' },
            { col: 3, row: 2, label: 'F', tone: 'base' },
          ]}
          title="Melyik két lap lesz párhuzamos összehajtás után?"
          footer="Figyeld a 6 négyzet elhelyezkedését!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test8-m-3',
      question: `Egy $4 \\times 4 \\times 4$-es tömör nagy kocka minden külső lapját pirosra festjük, majd $1 \\times 1 \\times 1$-es kiskockákra vágjuk fel. Hány kiskockának lesz **pontosan $1$** piros lapja?`,
      options: ['$8$', '$16$', '$24$', '$32$'],
      correctAnswer: 2,
      explanation: `Minden lap belsejében $(n - 2)^2 = (4 - 2)^2 = 4$ darab egyoldalasan festett kiskocka van. A $6$ lapon összesen $6 \\cdot 4 = \\mathbf{24}$ ilyen kiskocka található.`,
      questionTypeBadge: 'Festett kocka',
    },
    {
      id: 'test8-m-4',
      question: `Az alábbi három nézet egy $3 \\times 2$-es alapú kiskocka-építményhez tartozik (a felülnézeten a bal első sarok üres, így $5$ mező foglalt). **Legkevesebb** hány kiskocka van az építményben?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Vizsgáljuk az egyes oszlopokat külön-külön:
- A bal oszlopban csak a hátsó mező foglalt, ezért ott pontosan $3$ kiskockának kell állnia.
- A középső oszlop mindkét mezője foglalt, és az elölnézete $2$ magas, ezért ebben az oszlopban legalább $2 + 1 = 3$ kiskocka áll.
- A jobb oszlop mindkét mezője foglalt, és az elölnézete $2$ magas, ezért itt is legalább $2 + 1 = 3$ kiskocka áll (ha a $2$-est az első sorba tesszük, az az első sor $2$-es oldalnézetét is teljesíti).
Összesen legalább $3 + 3 + 3 = \\mathbf{9}$ kiskocka szükséges.`,
      questionTypeBadge: 'Minimum nézetekből',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'Elölnézet',
              tone: 'indigo',
              grid: [
                [1, 0, 0],
                [1, 1, 1],
                [1, 1, 1],
              ],
            },
            {
              label: 'Oldalnézet (jobbról)',
              tone: 'purple',
              grid: [
                [1, 0],
                [1, 1],
                [1, 1],
              ],
            },
            {
              label: 'Felülnézet',
              tone: 'emerald',
              grid: [
                [1, 1, 1],
                [0, 1, 1],
              ],
            },
          ]}
          title="Legkevesebb hány kiskockából állhat?"
          footer="A felülnézeten a bal első sarok üres (5 foglalt mező van)."
          maxWidth={480}
        />
      ),
    },
    {
      id: 'test8-m-5',
      question: `Egy $n$-oldalú hasáb éleinek száma $12$-vel több, mint a lapjainak száma ($\\text{É} = L + 12$). Hány **csúcsa** van ennek a hasábnak?`,
      options: ['$10$', '$12$', '$14$', '$16$'],
      correctAnswer: 2,
      explanation: `Egy $n$-oldalú hasábra $\\text{É} = 3n$ és $L = n + 2$. A feltétel szerint:
$$3n = (n + 2) + 12 \\implies 2n = 14 \\implies n = 7.$$
A hétoldalú hasábnak $Cs = 2n = \\mathbf{14}$ csúcsa van.`,
      questionTypeBadge: 'Hasáb egyenlete',
    },
    {
      id: 'test8-m-6',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kocka **egyetlen sarkából** eltávolítottunk $1$ darab $1 \\times 1 \\times 1$-es kiskockát. Hány **lapja** és hány **éle** van az így kapott új testnek?`,
      options: [
        '$9$ lapja és $21$ éle',
        '$9$ lapja és $18$ éle',
        '$7$ lapja és $15$ éle',
        '$8$ lapja és $21$ éle',
      ],
      correctAnswer: 0,
      explanation: `A nagy kocka $6$ lapja megmarad, és a kivágott sarok helyén $3$ új belső négyzetlap keletkezik: $L = 6 + 3 = \\mathbf{9}$ lap. A csúcsok száma $7$ régi + $7$ új $= 14$, így az Euler-összefüggésből ($L + Cs - \\text{É} = 2$): $9 + 14 - \\text{É} = 2 \\implies \\text{É} = \\mathbf{21}$ él.`,
      questionTypeBadge: 'Sarok kivágása',
    },
    {
      id: 'test8-m-7',
      question: `Egy $3 \\times 3$-as alapú kiskocka-építmény $9$ mezőjének magasságait egy táblázatba írtuk:
- $1.$ sor: $2, 1, 3$
- $2.$ sor: $1, 0, 2$
- $3.$ sor: $2, 2, 1$
Hány négyzetből áll ennek az építménynek az **elölnézete** (az $1.$ sor van hátul, a $3.$ sor elöl)?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 1,
      explanation: `Az elölnézet minden oszlopban a legnagyobb magasságot mutatja:
- $1.$ oszlop: $\\max(2, 1, 2) = 2$,
- $2.$ oszlop: $\\max(1, 0, 2) = 2$,
- $3.$ oszlop: $\\max(3, 2, 1) = 3$.
Az elölnézetben látható négyzetek száma: $2 + 2 + 3 = \\mathbf{7}$.`,
      questionTypeBadge: 'Nézet alaprajzból',
    },
    {
      id: 'test8-m-8',
      question: `Egy hasábról tudjuk, hogy pontosan **$16$ csúcsa** van. Hány **éle** és hány **lapja** van ennek a hasábnak?`,
      options: [
        '$24$ éle és $10$ lapja',
        '$24$ éle és $8$ lapja',
        '$16$ éle és $9$ lapja',
        '$32$ éle és $10$ lapja',
      ],
      correctAnswer: 0,
      explanation: `A hasáb csúcsainak száma $2n = 16 \\implies n = 8$ (nyolcszög alapú hasáb). Így $\\text{É} = 3 \\cdot 8 = \\mathbf{24}$ él, és $L = 8 + 2 = \\mathbf{10}$ lap.`,
      questionTypeBadge: 'Hasáb adatai',
    },
    {
      id: 'test8-m-9',
      question: `Hány kiskockából áll az alábbi lépcsős-tornyos építmény?`,
      options: ['$10$', '$11$', '$12$', '$13$'],
      correctAnswer: 2,
      explanation: `Számoljuk össze oszloponként hátulról előre:
- Hátsó sor: $3 + 2 + 2 = 7$ kiskocka.
- Első sor: $2 + 2 + 1 = 5$ kiskocka.
Összesen $7 + 5 = \\mathbf{12}$ kiskocka.`,
      questionTypeBadge: 'Kiskocka-építmény',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [3, 2, 2],
            [2, 2, 1],
          ]}
          title="Hány kiskockából áll a 3 × 2-es alapú építmény?"
          footer="Add össze a hátsó és az első sor toronymagasságait!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test8-m-10',
      question: `Egy szabályos téglatestnek $4\\text{ cm}$, $6\\text{ cm}$ és $10\\text{ cm}$ hosszú élei vannak. Egy huzalból szeretnénk elkészíteni a téglatest **élvázát** (minden éle egy drótdarab). Legalább hány centiméter huzalra van szükségünk?`,
      options: ['$40\\text{ cm}$', '$60\\text{ cm}$', '$80\\text{ cm}$', '$120\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A téglatestnek mindhárom élhosszból $4$-$4$ darab van, így az élváz teljes hossza: $4 \\cdot (4 + 6 + 10) = 4 \\cdot 20 = \\mathbf{80\\text{ cm}}$.`,
      questionTypeBadge: 'Élváz hossza',
    },
  ],
  hard: [
    {
      id: 'test8-h-1',
      question: `Egy $5 \\times 5 \\times 5$-ös tömör nagy kocka minden külső lapját zöldre festjük, majd $125$ darab $1 \\times 1 \\times 1$-es kiskockára darabolunk. Hány kiskockának lesz **legfeljebb $1$** zöld lapja (vagyis $0$ vagy $1$ zöld lapja)?`,
      options: ['$27$', '$54$', '$81$', '$98$'],
      correctAnswer: 2,
      explanation: `Számoljuk össze a $0$ és az $1$ zöld lapú kiskockákat ($n = 5$):
- $0$ festett lap (belső mag): $(5 - 2)^3 = 3^3 = 27$ db.
- $1$ festett lap (lapok belseje): $6 \\cdot (5 - 2)^2 = 6 \\cdot 9 = 54$ db.
Összesen $27 + 54 = \\mathbf{81}$ kiskocka. (Ellenőrzés: $8$ sarok + $36$ élközép + $54$ lapközép + $27$ belső = $125$.)`,
      questionTypeBadge: 'Festett kocka',
    },
    {
      id: 'test8-h-2',
      question: `Az alábbi három nézet egy $3 \\times 3$-as alapú kiskocka-építményhez tartozik (a felülnézeten $6$ mező foglalt). **Legfeljebb** hány kiskocka állhat az építményben?`,
      options: ['$11$', '$12$', '$13$', '$14$'],
      correctAnswer: 0,
      explanation: `Írjuk be minden a felülnézeten foglalt mezőbe a megfelelő elöl- és oldalnézeti magasság kisebbikét ($\\min$):
- $1.$ sor (hátul, oldalnézet max $3$): $\\min(3,3)=3$, $\\min(2,3)=2$, $\\min(1,3)=1$ $\\implies 3 + 2 + 1 = 6$.
- $2.$ sor (középen, oldalnézet max $2$, bal és középső mező foglalt): $\\min(3,2)=2$, $\\min(2,2)=2$ $\\implies 2 + 2 = 4$.
- $3.$ sor (elöl, oldalnézet max $1$, csak a bal mező foglalt): $\\min(3,1)=1$.
Összesen: $6 + 4 + 1 = \\mathbf{11}$ kiskocka.`,
      questionTypeBadge: 'Maximum nézetekből',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'Elölnézet',
              tone: 'indigo',
              grid: [
                [1, 0, 0],
                [1, 1, 0],
                [1, 1, 1],
              ],
            },
            {
              label: 'Oldalnézet (jobbról)',
              tone: 'purple',
              grid: [
                [1, 0, 0],
                [1, 1, 0],
                [1, 1, 1],
              ],
            },
            {
              label: 'Felülnézet',
              tone: 'emerald',
              grid: [
                [1, 1, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
            },
          ]}
          title="Legfeljebb hány kiskocka lehet a három nézet alapján?"
          footer="Csak a felülnézeten színezett 6 mezőn állhat kiskocka."
          maxWidth={500}
        />
      ),
    },
    {
      id: 'test8-h-3',
      question: `Egy gúla csúcsainak és lapjainak száma együtt **$20$**. Hány **éle** van ennek a gúlának?`,
      options: ['$14$', '$16$', '$18$', '$20$'],
      correctAnswer: 2,
      explanation: `Egy $n$-oldalú gúla esetén $Cs = n + 1$ és $L = n + 1$. Így $(n + 1) + (n + 1) = 20 \\implies 2n + 2 = 20 \\implies 2n = 18$. Mivel a gúla éleinek száma pontosan $2n$, ezért $\\text{É} = \\mathbf{18}$ éle van (kilencoldalú gúla).`,
      questionTypeBadge: 'Gúla egyenlete',
    },
    {
      id: 'test8-h-4',
      question: `Egy téglatestet $6$ téglalapból álló hálóként terítünk ki. Három egymás mellett lévő téglalap területe sorban $12\\text{ cm}^2$, $15\\text{ cm}^2$ és $12\\text{ cm}^2$, a két „szárny” (alaplap) egyike pedig $20\\text{ cm}^2$. Ha az élek egész centiméterek, mekkora a téglatest **leghosszabb** éle?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A téglatest lapjainak területei: $ab = 12$, $bc = 15$, $ac = 20$. Szorozzuk össze mindhármat vagy keressünk közös osztókat:
- $12$ és $15$ közös osztója $b = 3$ (hiszen $12$ és $20$ közös osztója $a = 4$, $15$ és $20$ közös osztója $c = 5$).
Ellenőrzés: $4 \\cdot 3 = 12$, $3 \\cdot 5 = 15$, $4 \\cdot 5 = 20$. Tehát az élek $3\\text{ cm}$, $4\\text{ cm}$ és **$5\\text{ cm}$**, így a leghosszabb él **$5\\text{ cm}$**.`,
      questionTypeBadge: 'Téglatestháló élei',
    },
    {
      id: 'test8-h-5',
      question: `Egy szabályos dobókockákból összeragasztott $2 \\times 1 \\times 1$-es hasáb (két kocka egy oldallapjuknál összeragasztva) külső felszínén összesen **$10$** külső lap látszik. Ha minden dobókockán a szemközti lapok összege $7$, **legfeljebb** mekkora lehet a külső $10$ lapon látható pöttyök összege?`,
      options: ['$35$', '$38$', '$40$', '$42$'],
      correctAnswer: 2,
      explanation: `Egy dobókocka összes pöttyeinek száma $1 + 2 + 3 + 4 + 5 + 6 = 21$. Két dobókockán összesen $2 \\cdot 21 = 42$ pötty van. Amikor két kockát egy-egy lapjuknál összeragasztunk, $2$ lap eltűnik belül. Hogy a külső összeg **legnagyobb** legyen, a két eltűnő (összeragasztott) lapon legyen a **legkevesebb** pötty ($1$ és $1$)! Így a külső $10$ lapon legfeljebb $42 - 1 - 1 = \\mathbf{40}$ pötty lehet.`,
      questionTypeBadge: 'Dobókockás logika',
    },
    {
      id: 'test8-h-6',
      question: `Egy $6 \\times 6 \\times 6$-os nagy kockából kiskockák vannak kirakva, majd az egészet befestjük kívülről, és darabjaira szedjük. Melyik típusból van **több**: a **pontosan $2$** lapon festettekből vagy a **pontosan $0$** lapon festettekből, és mennyivel?`,
      options: [
        'A $2$ lapon festettekből van $16$-tal több',
        'A $0$ lapon festettekből van $16$-tal több',
        'Pontosan ugyanannyi van ($48$ és $48$)',
        'A $0$ lapon festettekből van $24$-gyel több',
      ],
      correctAnswer: 1,
      explanation: `Számoljuk ki $n = 6$-ra mindkét darabszámot:
- $2$ lapon festett (élek belseje): $12 \\cdot (6 - 2) = 12 \\cdot 4 = 48$ db.
- $0$ lapon festett (belső mag): $(6 - 2)^3 = 4^3 = 64$ db.
Tehát a **$0$ lapon festettekből** van több, pontosan $64 - 48 = \\mathbf{16}$-tal.`,
      questionTypeBadge: 'Festett kocka',
    },
    {
      id: 'test8-h-7',
      question: `Egy háromszög alapú hasáb egyik oldallapjára (amely $5 \\times 5$-ös négyzet) pontosan ráillesztünk és ragasztunk egy $5$-ös élű szabályos kockát úgy, hogy a két $5 \\times 5$-ös lap teljesen fedje egymást. Hány **lapja** van az így kapott új testnek?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 0,
      explanation: `Mivel a hasáb magassága $5$, a kocka felső és alsó négyzete pontosan **egy síkba esik** a hasáb felső és alsó háromszög alaplapjával, így a felső és az alsó alaplap egy-egy közös **ötszög lappá** olvad össze! Az új test valójában egy ötszög alapú (konkáv vagy konvex, a hasáb háromszögétől függően) egyenes hasáb, amelynek $2$ alaplapja és $5$ oldallapja ($2$ a hasábból + $3$ a kockából) van — tehát összesen **$7$** lapja lesz.`,
      questionTypeBadge: 'Összeragasztott testek',
    },
    {
      id: 'test8-h-8',
      question: `Az alábbi kereszt alakú kockahálón válasszuk $B$-t alulra, így $E$ hátrafelé, $F$ előrefelé, $A$ balra, $C$ jobbra, $D$ pedig felülre (tetőnek) hajlik. Összehajtáskor az **$A$ lap külső (bal oldali) éle** a $D$ tetőlap melyik élével fog összeérni?`,
      options: [
        'A $D$ lap jobb oldali élével',
        'A $D$ lap bal oldali élével',
        'A $D$ lap felső élével',
        'A $D$ lap alsó élével',
      ],
      correctAnswer: 0,
      explanation: `Mivel $B$ az alap, $C$ felhajlik a jobb falra, és $D$ a $C$ jobb éléről fordul át a tetőre (balra). Így a $D$ lap **jobb oldali külső éle** átér a bal oldalra, és pontosan az **$A$ lap külső (bal oldali) éléhez** illeszkedik.`,
      questionTypeBadge: 'Élek illeszkedése',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 1, row: 0, label: 'E', tone: 'base' },
            { col: 0, row: 1, label: 'A', tone: 'rose' },
            { col: 1, row: 1, label: 'B', tone: 'base' },
            { col: 2, row: 1, label: 'C', tone: 'base' },
            { col: 3, row: 1, label: 'D', tone: 'emerald' },
            { col: 1, row: 2, label: 'F', tone: 'base' },
          ]}
          title="Melyik élhez illeszkedik az A lap bal oldali éle?"
          footer="Válasszuk B-t alulra, így A balra, E hátra, F előre, C jobbra, D pedig felülre kerül!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test8-h-9',
      question: `Egy $2 \\times 2$-es alapú kiskocka-építmény mind a $4$ mezőjén áll legalább $1$ kiskocka. Tudjuk, hogy az elölnézet bal oldalon $3$, jobb oldalon $2$ magas; az oldalnézet (jobbról nézve) hátul $3$, elöl $2$ magas. Hány **különböző** ilyen építmény létezik (azaz hányféleképpen oszthatók ki a $4$ mező magasságai)?`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 2,
      explanation: `Jelöljük a mezőket: bal-hátsó $a$, jobb-hátsó $b$, bal-első $c$, jobb-első $d$ ($a, b, c, d \\ge 1$).
Mivel $b \\le 2$ és $c \\le 2$, a $3$-as magasság csak $a = 3$ lehet. Marad $b, c, d \\in \\{1, 2\\}$ úgy, hogy $\\max(b, d) = 2$ és $\\max(c, d) = 2$:
1. Ha $d = 2$, akkor $b \\in \\{1, 2\\}$ és $c \\in \\{1, 2\\}$ ($2 \\cdot 2 = 4$ eset).
2. Ha $d = 1$, akkor kötelezően $b = 2$ és $c = 2$ ($1$ eset).
Összesen $4 + 1 = \\mathbf{5}$ különböző építmény létezik.`,
      questionTypeBadge: 'Kombinatorika nézetekkel',
    },
    {
      id: 'test8-h-10',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kocka **mind a hat lapjának közepéről** kiveszünk $1$-$1$ kiskockát (összesen $6$ darab lapközép-kiskockát, a belső $1$ középső kocka a helyén marad). Hány négyzetegység lesz a megmaradt test **külső felszíne** (ha egy kis kocka lapja $1$ négyzetegység)?`,
      options: ['$54$', '$66$', '$72$', '$78$'],
      correctAnswer: 3,
      explanation: `Az eredeti $3 \\times 3 \\times 3$-as kocka felszíne $6 \\cdot 9 = 54$ négyzetegység.
Minden egyes kivett lapközép-kiskocka helyén eltűnik $1$ külső négyzetlap ($-1$), de megjelenik a lyuk alja ($+1$) és $4$ oldalfala ($+4$), vagyis minden lyuk **$+4$** négyzetegységgel növeli a felszínt!
Mivel a $6$ lyuk nem ér össze egymással (a legbelső központi kocka érintetlen marad, a $4$ oldalfal pedig a belső szomszédokat határolja), összesen $54 + 6 \\cdot 4 = 54 + 24 = \\mathbf{78}$ négyzetegység lesz a felszín.`,
      questionTypeBadge: 'Fúrt kocka felszíne',
    },
  ],
  cheatSheets: [
    {
      title: 'Általános n-oldalú hasáb és gúla',
      items: [
        '**$n$-oldalú hasáb:** $L = n + 2$, $\\text{É} = 3n$, $Cs = 2n$.',
        '**$n$-oldalú gúla:** $L = n + 1$, $\\text{É} = 2n$, $Cs = n + 1$.',
        '**Euler-összefüggés:** minden konvex poliéderre $L + Cs - \\text{É} = 2$.',
      ],
    },
    {
      title: 'Befestett n × n × n-es nagy kocka',
      items: [
        '**$3$ festett lap** (sarok): mindig **$8$** db.',
        '**$2$ festett lap** (élközép): $12 \\cdot (n - 2)$ db.',
        '**$1$ festett lap** (lapközép): $6 \\cdot (n - 2)^2$ db.',
        '**$0$ festett lap** (belső mag): $(n - 2)^3$ db.',
      ],
    },
    {
      title: 'Nézetek és hálók',
      items: [
        '**Maximum kockaszám:** minden foglalt mezőbe $\\min(\\text{elölnézet}, \\text{oldalnézet})$.',
        '**Minimum kockaszám:** ha az első sor max. $k$ és az egyező oszlop max. $k$, egyetlen $k$-magas torony mindkettőt fedezi!',
        'Kockahálón a külső szélek egymásra hajlanak a tető és az oldalfalak mentén.',
      ],
    },
  ],
};
