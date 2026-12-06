import type { PracticeQuizSet } from '../../../../types';
import {
  CuboidDimensionsFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
} from '../figures';

/**
 * 10.8 Téglatest és kocka felszíne és térfogata – 8. osztályos kvíz ('9-osztaly').
 */
export const teglatestQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'teg8-e-1',
      question: `Ha két egybevágó, $3\\text{ cm}$ élű kockát egy-egy teljes lapjukkal összeragasztunk, hány négyzetlapból áll az így kapott test **felszíne**?`,
      options: ['$8$', '$10$', '$11$', '$12$'],
      correctAnswer: 1,
      explanation: `Két kockának külön-külön $6 + 6 = 12$ négyzetlapja van. Az egyetlen ragasztásnál $2$ lap tűnik el, így $12 - 2 = \\mathbf{10}$ négyzetlap marad kívül.`,
      questionTypeBadge: 'Ragasztott kockák',
    },
    {
      id: 'teg8-e-2',
      question: `Öt darab $2\\text{ cm}$ élű kiskockából ragasztottuk össze az alábbi saroktornyot. Mekkora a test **térfogata**?`,
      options: ['$10\\text{ cm}^3$', '$20\\text{ cm}^3$', '$40\\text{ cm}^3$', '$80\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Egy $2\\text{ cm}$ élű kiskocka térfogata $2^3 = 8\\text{ cm}^3$. Öt egybevágó kiskocka együttes térfogata $5 \\cdot 8 = \\mathbf{40\\text{ cm}^3}$.`,
      questionTypeBadge: 'Ragasztott test térfogata',
      figure: (
        <GluedCubeCompositeFigure
          heights={[
            [2, 1],
            [1, 1],
          ]}
          cubeEdgeLabel="2 cm"
          title="5 db 2 cm élű kiskockából ragasztott test"
          footer="A térfogat mindig a kiskockák térfogatának összege."
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg8-e-3',
      question: `Ha egy kocka minden élét a **$3$-szorosára** növeljük, hányszorosára nő a kocka **felszíne**?`,
      options: ['$3$-szorosára', '$6$-szorosára', '$9$-szeresére', '$27$-szeresére'],
      correctAnswer: 2,
      explanation: `A felszín a négyzetlapok területével arányos: ha $a \\to 3a$, akkor $A = 6a^2 \\to 6(3a)^2 = 9 \\cdot 6a^2$, vagyis a **$9$-szeresére** nő.`,
      questionTypeBadge: 'Skálázás',
    },
    {
      id: 'teg8-e-4',
      question: `Egy $3 \\times 3 \\times 3$-as tömör nagy kocka egyik **sarkából** eltávolítunk egy kiskockát. Hogyan változik meg a test **felszíne**?`,
      options: [
        'Csökken $3$ kis négyzetlappal',
        'Nő $3$ kis négyzetlappal',
        'Nem változik meg (ugyanakkora marad)',
        'Nő $6$ kis négyzetlappal',
      ],
      correctAnswer: 2,
      explanation: `A sarokkocka $3$ külső lapja eltűnik ($-3$), ugyanakkor a helyén pontosan $3$ új belső négyzetlap válik láthatóvá ($+3$), így a felszín **változatlan marad**.`,
      questionTypeBadge: 'Sarokkocka elvétele',
      figure: (
        <GluedCubeCompositeFigure
          heights={[
            [3, 3, 3],
            [3, 3, 3],
            [3, 3, 2],
          ]}
          cubeEdgeLabel="a"
          title="Sarokkocka hiányzik a 3 × 3 × 3-as kockából"
          footer="Hány külső lap tűnt el, és hány új belső lap látszik a helyén?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg8-e-5',
      question: `Egy $5\\text{ dm} \\times 4\\text{ dm}$ alapú téglatest alakú akváriumban $60\\text{ liter}$ víz van. Hány deciméter magasan áll benne a víz?`,
      options: ['$2\\text{ dm}$', '$3\\text{ dm}$', '$4\\text{ dm}$', '$5\\text{ dm}$'],
      correctAnswer: 1,
      explanation: `Az alapterület $5 \\cdot 4 = 20\\text{ dm}^2$. Mivel $60\\text{ liter} = 60\\text{ dm}^3$, a víz magassága $h = 60 : 20 = \\mathbf{3\\text{ dm}}$.`,
      questionTypeBadge: 'Vízszint',
    },
    {
      id: 'teg8-e-6',
      question: `Egy $4\\text{ cm}$ élű kocka térfogata hány százaléka egy $8\\text{ cm}$ élű kocka térfogatának?`,
      options: ['$12{,}5\\%$', '$25\\%$', '$50\\%$', '$75\\%$'],
      correctAnswer: 0,
      explanation: `A $4\\text{ cm}$-es kocka térfogata $4^3 = 64\\text{ cm}^3$, a $8\\text{ cm}$-esé $8^3 = 512\\text{ cm}^3$. Mivel $64 / 512 = \\frac{1}{8} = \\mathbf{12{,}5\\%}$.`,
      questionTypeBadge: 'Arány és százalék',
    },
    {
      id: 'teg8-e-7',
      question: `Egy téglatest egyik csúcsából induló három éle $1 : 2 : 3$ arányú, a legkisebb éle $2\\text{ cm}$. Mekkora a téglatest **térfogata**?`,
      options: ['$12\\text{ cm}^3$', '$24\\text{ cm}^3$', '$48\\text{ cm}^3$', '$64\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Az élek hossza $2\\text{ cm}$, $4\\text{ cm}$ és $6\\text{ cm}$. A térfogat: $V = 2 \\cdot 4 \\cdot 6 = \\mathbf{48\\text{ cm}^3}$.`,
      questionTypeBadge: 'Arányos élek',
      figure: (
        <CuboidDimensionsFigure
          mode="cuboid"
          aLabel="3x"
          bLabel="2x"
          cLabel="x = 2 cm"
          title="1 : 2 : 3 él-arányú téglatest"
          maxWidth={350}
        />
      ),
    },
    {
      id: 'teg8-e-8',
      question: `Négy darab $1\\text{ cm}$ élű kiskockából egy $2 \\times 2 \\times 1$-es lapos négyzetlapot ragasztottunk össze. Hány $\\text{cm}^2$ ennek a testnek a **felszíne**?`,
      options: ['$12\\text{ cm}^2$', '$14\\text{ cm}^2$', '$16\\text{ cm}^2$', '$20\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A kapott téglatest méretei $2\\text{ cm} \\times 2\\text{ cm} \\times 1\\text{ cm}$. Felszíne $A = 2 \\cdot (2\\cdot 2 + 2\\cdot 1 + 2\\cdot 1) = 2 \\cdot 8 = \\mathbf{16\\text{ cm}^2}$ (vagy $4\\cdot 6 - 2\\cdot 4 = 16$).`,
      questionTypeBadge: 'Ragasztott négyes',
    },
    {
      id: 'teg8-e-9',
      question: `Egy kocka összes élének összege $48\\text{ cm}$. Mekkora a kocka **térfogata**?`,
      options: ['$16\\text{ cm}^3$', '$32\\text{ cm}^3$', '$64\\text{ cm}^3$', '$96\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Egy él hossza $48 : 12 = 4\\text{ cm}$, így a térfogata $V = 4^3 = \\mathbf{64\\text{ cm}^3}$.`,
      questionTypeBadge: 'Térfogat élösszegből',
    },
    {
      id: 'teg8-e-10',
      question: `Ha egy $4 \\times 4 \\times 4$-es kocka egyik **lapjának közepéről** (nem az éléről és nem a sarkáról) kiveszünk egy $1 \\times 1 \\times 1$-es kiskockát, hány kis négyzetlappal **nő** a felszín?`,
      options: ['$2$-vel', '$3$-mal', '$4$-gyel', '$5$-tel'],
      correctAnswer: 2,
      explanation: `Eltűnik $1$ külső négyzetlap ($-1$), és a gödörben megjelenik $1$ fenéklap + $4$ oldalfal ($+5$), tehát a felszín $-1 + 5 = \\mathbf{+4}$ négyzetlappal nő.`,
      questionTypeBadge: 'Lapközép kivágása',
    },
  ],
  medium: [
    {
      id: 'teg8-m-1',
      question: `Az alábbi építményt hat darab $3\\text{ cm}$ élű egybevágó kiskockából ragasztottuk össze ($2 \\times 2$-es alapon a hátsó kettő $2$ magas, az első kettő $1$ magas). Mekkora a test **felszíne**?`,
      options: ['$162\\text{ cm}^2$', '$180\\text{ cm}^2$', '$198\\text{ cm}^2$', '$216\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Számoljuk a 6 irányú nézetet:
- Felül: $4$, alul: $4$.
- Elöl: $4$, hátul: $4$.
- Balra: $3$, jobbra: $3$.
Összesen $4 + 4 + 4 + 4 + 3 + 3 = 22$ kis négyzetlap. Egy kis négyzet területe $3^2 = 9\\text{ cm}^2$, ezért $A = 22 \\cdot 9 = \\mathbf{198\\text{ cm}^2}$.`,
      questionTypeBadge: 'Ragasztott test felszíne',
      figure: (
        <GluedCubeCompositeFigure
          heights={[
            [2, 2],
            [1, 1],
          ]}
          cubeEdgeLabel="3 cm"
          title="6 db 3 cm élű kockából ragasztott lépcső"
          footer="Számold össze a 6 irányból látható négyzetek számát!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg8-m-2',
      question: `Egy téglatest éleinek aránya $2 : 3 : 4$, a térfogata pedig $192\\text{ cm}^3$. Mekkora a téglatest **felszíne**?`,
      options: ['$104\\text{ cm}^2$', '$184\\text{ cm}^2$', '$208\\text{ cm}^2$', '$240\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Legyenek az élek $2x, 3x, 4x$. A térfogatból:
$$2x \\cdot 3x \\cdot 4x = 24x^3 = 192 \\implies x^3 = 8 \\implies x = 2\\text{ cm}.$$
Tehát az élek $4\\text{ cm}$, $6\\text{ cm}$ és $8\\text{ cm}$. A felszín:
$$A = 2 \\cdot (4\\cdot 6 + 4\\cdot 8 + 6\\cdot 8) = 2 \\cdot (24 + 32 + 48) = 2 \\cdot 104 = \\mathbf{208\\text{ cm}^2}.$$`,
      questionTypeBadge: 'Arányos téglatest',
    },
    {
      id: 'teg8-m-3',
      question: `Egy $20\\text{ cm} \\times 15\\text{ cm} \\times 30\\text{ cm}$-es téglatest alakú tartályban $12\\text{ cm}$ magasan áll a víz. A tartályt óvatosan **átfordítjuk** úgy, hogy a $30\\text{ cm} \\times 20\\text{ cm}$-es lapja kerüljön alulra (és a víz ne folyjon ki, hiszen zárt vagy elég magas). Milyen magasan fog állni most a víz?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A víz térfogata eredetileg: $V = 20 \\cdot 15 \\cdot 12 = 3600\\text{ cm}^3$. Az új alapterület $30 \\cdot 20 = 600\\text{ cm}^2$, ezért az új vízmagasság: $h' = 3600 : 600 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Tartály elfordítása',
    },
    {
      id: 'teg8-m-4',
      question: `Hét darab $1\\text{ cm}$ élű kiskockából egy „kereszt” alakú $3$D-s testet ragasztunk: egy középső kockának **mind a $6$ lapjára** ragasztunk $1$-$1$ kiskockát. Mekkora lesz ennek a $7$ kockás csillagnak a **felszíne**?`,
      options: ['$24\\text{ cm}^2$', '$30\\text{ cm}^2$', '$36\\text{ cm}^2$', '$42\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A középső kockának mind a $6$ lapja el van takarva ($0$ külső lap). A $6$ ráragasztott kockának pedig egy-egy lapja érintkezik a középsővel, így mindegyiknek $5$ külső lapja marad szabadon! Összesen $6 \\cdot 5 = \\mathbf{30}$ darab $1\\text{ cm}^2$-es lap van kívül, tehát $A = \\mathbf{30\\text{ cm}^2}$.`,
      questionTypeBadge: 'Ragasztott csillag',
    },
    {
      id: 'teg8-m-5',
      question: `Egy téglatest két-két lapjának területe $24\\text{ cm}^2$, $30\\text{ cm}^2$ és $20\\text{ cm}^2$. Mekkora a téglatest **térfogata**?`,
      options: ['$100\\text{ cm}^3$', '$120\\text{ cm}^3$', '$144\\text{ cm}^3$', '$150\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `Mivel $(ab) \\cdot (bc) \\cdot (ac) = (abc)^2 = V^2$, ezért $V^2 = 24 \\cdot 30 \\cdot 20 = 14\\,400$, ahonnan $V = \\sqrt{14\\,400} = \\mathbf{120\\text{ cm}^3}$. (Az élek $4\\text{ cm}$, $5\\text{ cm}$ és $6\\text{ cm}$.)`,
      questionTypeBadge: 'Lapterületekből térfogat',
    },
    {
      id: 'teg8-m-6',
      question: `Egy kocka minden élét $20\\%$-kal megnöveljük. Hány százalékkal nő meg a kocka **felszíne**?`,
      options: ['$20\\%$-kal', '$40\\%$-kal', '$44\\%$-kal', '$72{,}8\\%$-kal'],
      correctAnswer: 2,
      explanation: `Ha az él $1{,}2$-szeresére nő, akkor a felszín $1{,}2^2 = 1{,}44$-szeresére nő, ami pontosan **$44\\%$-os** növekedést jelent.`,
      questionTypeBadge: 'Százalékos növelés',
    },
    {
      id: 'teg8-m-7',
      question: `Egy téglatest alapja $6\\text{ cm} \\times 4\\text{ cm}$, és a teljes felszíne $148\\text{ cm}^2$. Hány **$\\text{cm}^3$** a téglatest térfogata?`,
      options: ['$96\\text{ cm}^3$', '$120\\text{ cm}^3$', '$144\\text{ cm}^3$', '$168\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A két alaplap területe $2 \\cdot (6 \\cdot 4) = 48\\text{ cm}^2$. A palást (4 oldallap) területe $148 - 48 = 100\\text{ cm}^2$. Mivel az alap kerülete $2(6 + 4) = 20\\text{ cm}$, a magasság $c = 100 : 20 = 5\\text{ cm}$. A térfogat: $V = 6 \\cdot 4 \\cdot 5 = \\mathbf{120\\text{ cm}^3}$.`,
      questionTypeBadge: 'Felszínből térfogat',
      figure: (
        <CuboidSurfacePairsFigure
          aLabel="a = 6 cm"
          bLabel="b = 4 cm"
          cLabel="c = ?"
          title="Ismeretlen magasságú téglatest"
          footer="A két alaplap területe 2 · 24 = 48 cm², a maradék 100 cm² a palást."
          maxWidth={420}
        />
      ),
    },
    {
      id: 'teg8-m-8',
      question: `Hét darab $2\\text{ cm}$ élű kockából egy „L” betűt ragasztottunk az asztalra (egy függőleges $4$-es oszlop és az alsó sorban jobbra még $3$ kocka egy sorban, így $4 + 3 = 7$ kocka). Mekkora a test **felszíne**?`,
      options: ['$112\\text{ cm}^2$', '$120\\text{ cm}^2$', '$128\\text{ cm}^2$', '$144\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A $7$ kockának külön-külön $7 \\cdot 6 = 42$ négyzetlapja lenne. A $4$-es oszlopban $3$ ragasztás van, a $4$ kockás alsó sorban $3$ ragasztás van ($1$ a sarokkal közös, összesen $6$ ragasztás!). Így $42 - 2 \\cdot 6 = 30$ négyzetlap marad kívül. Egy lap területe $2^2 = 4\\text{ cm}^2$, tehát $A = 30 \\cdot 4 = \\mathbf{120\\text{ cm}^2}$.`,
      questionTypeBadge: 'L-alakú test felszíne',
    },
    {
      id: 'teg8-m-9',
      question: `Egy $30\\text{ cm} \\times 20\\text{ cm}$ alapú akváriumban $15\\text{ cm}$ magasan áll a víz. Beleejtünk egy $10\\text{ cm}$ élű tömör vaskockát, amely teljesen elmerül a vízben. Hány centiméterrel **emelkedik** meg a vízszint?`,
      options: ['$1\\text{ cm}$-rel', '$1{,}5\\text{ cm}$-rel', '$1{,}67\\text{ cm}$-rel', '$2\\text{ cm}$-rel'],
      correctAnswer: 2,
      explanation: `A $10\\text{ cm}$-es kocka térfogata $10^3 = 1000\\text{ cm}^3$. Ennyivel nő meg a víz + kocka együttes térfogata az akváriumban. Mivel az akvárium alapterülete $30 \\cdot 20 = 600\\text{ cm}^2$, a vízszint emelkedése $\\Delta h = \\frac{1000}{600} = \\frac{5}{3} \\approx \\mathbf{1{,}67\\text{ cm}}$ (ellenőrzés: a $15 + 1{,}67 = 16{,}67\\text{ cm} > 10\\text{ cm}$, tehát a kocka valóban elmerült).`,
      questionTypeBadge: 'Bemártott kocka',
    },
    {
      id: 'teg8-m-10',
      question: `Egy téglatestet két kisebb, egyforma kockából ragasztottunk össze. Ha a téglatest teljes felszíne $160\\text{ cm}^2$, mekkora egy kiskocka éle?`,
      options: ['$2\\text{ cm}$', '$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Két összeragasztott kocka felszíne $10$ darab négyzetlapból áll ($12 - 2 = 10$). Így egy négyzetlap területe $160 : 10 = 16\\text{ cm}^2$, tehát a kocka éle $\\sqrt{16} = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Visszaszámolás ragasztottból',
    },
  ],
  hard: [
    {
      id: 'teg8-h-1',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kocka ($1\\text{ cm}$-es kiskockákból áll) mind a $4$ **felső sarkából** eltávolítunk $1$-$1$ darab kiskockát, továbbá a **felső lap középső** kiskockáját is kivesszük (összesen $5$ kiskockát távolítottunk el a $27$-ből). Hány $\\text{cm}^2$ lesz a megmaradt test **felszíne**?`,
      options: ['$54\\text{ cm}^2$', '$58\\text{ cm}^2$', '$62\\text{ cm}^2$', '$66\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Az eredeti $3 \\times 3 \\times 3$-as kocka felszíne $6 \\cdot 9 = 54\\text{ cm}^2$.
- A $4$ sarokkocka kivétele egyenként $0$-val változtatja a felszínt (és a $4$ sarok nem ér össze a középső lapközéppel!).
- A felső lapközép-kocka kivétele viszont $+4\\text{ cm}^2$-rel növeli a felszínt ($-1 + 5 = +4$).
Így az új felszín: $54 + 4 = \\mathbf{58\\text{ cm}^2}$.`,
      questionTypeBadge: 'Több kocka elvétele',
    },
    {
      id: 'teg8-h-2',
      question: `Nyolc darab $2\\text{ cm}$ élű egybevágó kiskockából egy $3 \\times 3$-as „lyukas” keretet ragasztunk az asztalra (a $3 \\times 3$-as négyzet külső $8$ mezője foglalt, a középső mező pedig teljesen üres, átlátszó függőleges lyuk!). Mekkora ennek a testnek a **felszíne**?`,
      options: ['$112\\text{ cm}^2$', '$120\\text{ cm}^2$', '$128\\text{ cm}^2$', '$144\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Számoljuk meg a kis négyzetlapok számát ragasztással vagy 6 irányból + belső lyukkal:
- Külső oldal: $4$ oldal $\\times$ $3$ négyzet $= 12$ négyzet.
- Belső lyuk $4$ belső fala: $+4$ négyzet!
- Felül és alul: $8 + 8 = 16$ négyzet.
Összesen $12 + 4 + 16 = 32$ négyzetlap! (Ellenőrzés ragasztással: $8 \\cdot 6 = 48$ lapból körben $8$ ragasztás van $\\implies 48 - 2 \\cdot 8 = 32$!)
Egy kis négyzet területe $2^2 = 4\\text{ cm}^2$, így $A = 32 \\cdot 4 = \\mathbf{128\\text{ cm}^2}$.`,
      questionTypeBadge: 'Lyukas keret felszíne',
    },
    {
      id: 'teg8-h-3',
      question: `Három egyforma, $2\\text{ cm} \\times 2\\text{ cm} \\times 6\\text{ cm}$-es négyzetes oszlopot (hasábot) ragasztunk össze: az alapon két oszlop párhuzamosan egymás mellett fekszik ($4 \\times 6 \\times 2$ alapot adva), a harmadik oszlop pedig merőlegesen rájuk van fektetve a tetejükre az egyik végüknél (egy $4 \\times 2$-es sávot lefedve). Mekkora az így kapott test **felszíne**?`,
      options: ['$128\\text{ cm}^2$', '$144\\text{ cm}^2$', '$152\\text{ cm}^2$', '$168\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Egy $2 \\times 2 \\times 6\\text{ cm}$-es oszlop felszíne $A_1 = 2 \\cdot (4 + 12 + 12) = 56\\text{ cm}^2$, háromé együtt $3 \\cdot 56 = 168\\text{ cm}^2$.
Vonjuk le az összeragasztott felületeket (mindkét oldalról):
- Az alsó két oszlop a $2 \\times 6 = 12\\text{ cm}^2$-es oldallapjánál ragadt össze: $-2 \\cdot 12 = -24\\text{ cm}^2$.
- A felső keresztbe tett oszlop egy $4 \\times 2 = 8\\text{ cm}^2$-es felülettel ragadt rá az alsókra: $-2 \\cdot 8 = -16\\text{ cm}^2$.
Így az új test felszíne: $168 - 24 - 16 = \\mathbf{128\\text{ cm}^2}$.`,
      questionTypeBadge: 'Hasábokból ragasztott test',
    },
    {
      id: 'teg8-h-4',
      question: `Egy téglatestet három, egy csúcsból kiinduló élének hosszával adtunk meg: $a, b, c$. Ha az $a$ élt $2$-szeresére, a $b$ élt $3$-szorosára növeljük, a $c$ élt pedig a felére csökkentjük, hányszorosára változik a téglatest **térfogata**?`,
      options: ['A $2$-szeresére', 'A $3$-szorosára', 'A $4$-szeresére', 'A $6$-szorosára'],
      correctAnswer: 1,
      explanation: `Az új térfogat: $V' = (2a) \\cdot (3b) \\cdot \\left(\\frac{1}{2}c\\right) = \\left(2 \\cdot 3 \\cdot \\frac{1}{2}\\right) \\cdot abc = 3 \\cdot V$, vagyis a **$3$-szorosára** változik.`,
      questionTypeBadge: 'Különböző skálázás',
    },
    {
      id: 'teg8-h-5',
      question: `Egy $20\\text{ cm} \\times 20\\text{ cm}$ alapú és $30\\text{ cm}$ magas tartályba egy másik, $10\\text{ cm} \\times 10\\text{ cm}$ alapú (szintén $30\\text{ cm}$ magas) vízzáró tömör hasáb van állítva függőlegesen az aljára ragasztva. Mennyi vizet kell a tartályba önteni, hogy a vízszint pontosan $15\\text{ cm}$ magasan álljon?`,
      options: ['$3\\text{ liter}$', '$4{,}5\\text{ liter}$', '$6\\text{ liter}$', '$7{,}5\\text{ liter}$'],
      correctAnswer: 1,
      explanation: `A $15\\text{ cm}$-es magasságig a külső tartály teljes térfogata $20 \\cdot 20 \\cdot 15 = 6000\\text{ cm}^3$. Ebből a középen álló tömör hasáb elfoglal $10 \\cdot 10 \\cdot 15 = 1500\\text{ cm}^3$-t. A víz számára maradó térfogat: $6000 - 1500 = 4500\\text{ cm}^3 = \\mathbf{4{,}5\\text{ liter}}$.`,
      questionTypeBadge: 'Hasábbal csökkentett tartály',
    },
    {
      id: 'teg8-h-6',
      question: `Egy $4 \\times 4 \\times 4$-es tömör nagy kockából, amely $1\\text{ cm}$-es kiskockákból áll, kivágunk egy $2 \\times 2 \\times 4$-es középső függőleges alagutat (átfúrjuk fentről lefelé a középső $2 \\times 2$-es négyzet mentén). Mekkora lesz a megmaradt átlyukasztott test **felszíne**?`,
      options: ['$96\\text{ cm}^2$', '$112\\text{ cm}^2$', '$120\\text{ cm}^2$', '$128\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Számoljuk meg az eredeti $4 \\times 4 \\times 4$-es kocka felszínéből kiindulva ($6 \\cdot 16 = 96\\text{ cm}^2$):
- A felső és alsó lapon eltűnik $2 \\cdot (2 \\cdot 2) = 8\\text{ cm}^2$ lyukfelület ($-8$).
- Belül az alagút $4$ függőleges oldalfala jelenik meg, mindegyik $2\\text{ cm}$ széles és $4\\text{ cm}$ magas: $4 \\cdot (2 \\cdot 4) = 32\\text{ cm}^2$ ($+32$).
Összesen: $96 - 8 + 32 = \\mathbf{120\\text{ cm}^2}$.`,
      questionTypeBadge: 'Átfúrt kocka felszíne',
    },
    {
      id: 'teg8-h-7',
      question: `Egy téglatest három éle olyan egész szám, hogy $a + b = 11\\text{ cm}$, $b + c = 13\\text{ cm}$ és $a + c = 14\\text{ cm}$. Mekkora a téglatest **térfogata**?`,
      options: ['$180\\text{ cm}^3$', '$210\\text{ cm}^3$', '$240\\text{ cm}^3$', '$280\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Adjuk össze a három egyenletet: $2(a + b + c) = 11 + 13 + 14 = 38 \\implies a + b + c = 19\\text{ cm}$.
Ebből $c = 19 - 11 = 8\\text{ cm}$, $a = 19 - 13 = 6\\text{ cm}$ és $b = 19 - 14 = 5\\text{ cm}$. A térfogat: $V = 6 \\cdot 5 \\cdot 8 = \\mathbf{240\\text{ cm}^3}$.`,
      questionTypeBadge: 'Élek rendszerből',
    },
    {
      id: 'teg8-h-8',
      question: `Egy $3 \\times 3 \\times 3$-as tömör nagy kockából ($1\\text{ cm}$-es kiskockákból áll) kiveszünk **egy** élközép-kiskockát az egyik élről, és **egy** lapközép-kiskockát egy másik, különálló lapról (a két lyuk nem érintkezik). Hány $\\text{cm}^2$ lesz a megmaradt test **felszíne**?`,
      options: ['$56\\text{ cm}^2$', '$58\\text{ cm}^2$', '$60\\text{ cm}^2$', '$62\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az eredeti $3 \\times 3 \\times 3$-as kocka felszíne $6 \\cdot 9 = 54\\text{ cm}^2$.
- Az **élközép-kiskocka** kivétele $+2\\text{ cm}^2$-rel növeli a felszínt ($-2 + 4 = +2$).
- A **lapközép-kiskocka** kivétele $+4\\text{ cm}^2$-rel növeli a felszínt ($-1 + 5 = +4$).
Mivel a két lyuk külön helyen van, az új felszín: $54 + 2 + 4 = \\mathbf{60\\text{ cm}^2}$.`,
      questionTypeBadge: 'Felszínváltozás',
    },
    {
      id: 'teg8-h-9',
      question: `Egy nyitott tetejű, téglatest alakú bádogtartály alja $4\\text{ dm} \\times 4\\text{ dm}$-es négyzet, magassága $3\\text{ dm}$. Hány százalékkal **kisebb** a tartály felszíne, mintha teteje is lenne?`,
      options: ['$12{,}5\\%$', '$16\\%$', '$20\\%$', '$25\\%$'],
      correctAnswer: 2,
      explanation: `Ha teteje is lenne, a felszín $A_{\\text{zárt}} = 2 \\cdot (4\\cdot 4 + 4\\cdot 3 + 4\\cdot 3) = 2 \\cdot 40 = 80\\text{ dm}^2$. A hiányzó felső lap területe $4 \\cdot 4 = 16\\text{ dm}^2$. A csökkenés aránya: $\\frac{16}{80} = \\frac{1}{5} = \\mathbf{20\\%}$.`,
      questionTypeBadge: 'Százalékos felszín',
    },
    {
      id: 'teg8-h-10',
      question: `Egy $3\\text{ cm}$ élű kiskockákból ragasztott építményben a $2 \\times 2$-es alapon a következő magasságok állnak: bal-hátsó $3$, jobb-hátsó $2$, bal-első $2$, jobb-első $1$ kiskocka (összesen $8$ kocka). Hány $\\text{cm}^2$ az építmény **felszíne**?`,
      options: ['$234\\text{ cm}^2$', '$252\\text{ cm}^2$', '$270\\text{ cm}^2$', '$288\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Használjuk a 6 irányú nézetet (nincs belső lyuk vagy átlátás, mert a magasságok fokozatosan csökkennek):
- Felülről: $4$ négyzet, alulról: $4$ négyzet.
- Elölről ($\\max(3,2)=3$ és $\\max(2,1)=2$): $3 + 2 = 5$ négyzet; hátulról is $5$ négyzet.
- Balról ($\\max(3,2)=3$ és $\\max(2,1)=2$): $3 + 2 = 5$ négyzet; jobbról is $5$ négyzet.
Összesen: $4 + 4 + 5 + 5 + 5 + 5 = 28$ külső négyzetlap! (Ellenőrzés ragasztással: $8 \\cdot 6 = 48$ lapból: függőlegesen $2+1+1 = 4$ ragasztás, az alsó rétegben $4$ ragasztás, a $2.$ rétegben $2$ ragasztás $\\implies 10$ ragasztás $\\implies 48 - 20 = 28$ lap!)
Egy négyzetlap területe $3^2 = 9\\text{ cm}^2$, így a felszín: $28 \\cdot 9 = \\mathbf{252\\text{ cm}^2}$.`,
      questionTypeBadge: 'Felvételi #9 minta',
      figure: (
        <GluedCubeCompositeFigure
          heights={[
            [3, 2],
            [2, 1],
          ]}
          cubeEdgeLabel="3 cm"
          title="8 db 3 cm élű kiskockából ragasztott saroklépcső"
          footer="Számold meg a 6 irányból látható négyzetek számát!"
          maxWidth={340}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Ragasztott testek (OH 9. feladat módszerei)',
      items: [
        '**Térfogat:** $V = n \\cdot V_{\\text{kiskocka}}$.',
        '**6 irányú nézet:** számold meg a kis négyzeteket elöl, hátul, balra, jobbra, felül, alul (és a belső lyukak falait, ha van)!',
        '**Ragasztásos kivonás:** $A = n \\cdot 6a^2 - 2 \\cdot r \\cdot a^2$ (minden érintkező lap $2$ négyzetet takar el).',
      ],
    },
    {
      title: 'Kockák elvétele és nagyítás',
      items: [
        '**Sarokkocka elvétele:** felszín **változatlan** ($-3 + 3 = 0$).',
        '**Élközép elvétele:** $+2$ négyzetlap; **lapközép elvétele:** $+4$ négyzetlap.',
        '**Élek $k$-szorosára növelése:** felszín $\\times k^2$, térfogat $\\times k^3$.',
      ],
    },
    {
      title: 'Tartályok és folyadékszint',
      items: [
        '**Átöntés / elforgatás:** $V_{\\text{víz}} = a \\cdot b \\cdot h$ állandó, így $h_{\\text{új}} = \\dfrac{V_{\\text{víz}}}{T_{\\text{új alap}}}$.',
        '**Szorzat-trükk:** ha $ab, bc, ac$ ismert, akkor $(abc)^2 = (ab)\\cdot(bc)\\cdot(ac) = V^2$.',
      ],
    },
  ],
};
