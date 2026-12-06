import type { PracticeQuizSet } from '../../../../types';
import {
  CubeAndCuboidNetFigure,
  OrthogonalViewsFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from '../figures';

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – 4. osztályos kvíz ('8-osztaly').
 */
export const testekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'test4-e-1',
      question: `Melyik mértani testnek van **minden lapja** egyforma négyzet?`,
      options: ['Téglatest', 'Kocka', 'Gúla', 'Henger'],
      correctAnswer: 1,
      explanation: `A **kocka** mind a $6$ lapja pontosan egyforma (egybevágó) négyzet.`,
      questionTypeBadge: 'Testek felismerése',
      figure: (
        <SolidsGalleryFigure
          variant="basic"
          showLabels={false}
          title="Melyik testnek van hat egyforma négyzet lapja?"
          footer="Figyeld meg a hat mértani test alakját!"
          maxWidth={460}
        />
      ),
    },
    {
      id: 'test4-e-2',
      question: `Hány **csúcspontja** van egy téglatestnek?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 1,
      explanation: `A téglatestnek $4$ alsó és $4$ felső sarka van, tehát összesen **$8$ csúcsa** van.`,
      questionTypeBadge: 'Testek adatai',
    },
    {
      id: 'test4-e-3',
      question: `Melyik test **tud elgurulni** az asztalon bármely irányba?`,
      options: ['Kocka', 'Gúla', 'Gömb', 'Téglatest'],
      correctAnswer: 2,
      explanation: `A **gömb** felülete minden irányban görbült, nincsenek sík lapjai vagy élei, ezért bármely irányba könnyen elgurul.`,
      questionTypeBadge: 'Sík és görbült felület',
    },
    {
      id: 'test4-e-4',
      question: `Hány négyzetből áll a **kocka kiterített testhálója**?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `A kockának $6$ lapja van, ezért a kiterített testhálója pontosan **$6$ egyforma négyzetből** áll.`,
      questionTypeBadge: 'Kockaháló',
    },
    {
      id: 'test4-e-5',
      question: `Az alábbi kereszt alakú kockahálón betűk láthatók. Ha összehajtjuk kockává, melyik betű kerül a **$C$ lappal szembe**?`,
      options: ['$A$', '$B$', '$E$', '$F$'],
      correctAnswer: 2,
      explanation: `A középső négyes sorban ($B, C, D, E$) minden második négyzet kerül szembe egymással: a $B$ a $D$-vel, a **$C$ pedig az $E$-vel** lesz szemben.`,
      questionTypeBadge: 'Szemközti lapok',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 1, row: 0, label: 'A', tone: 'base' },
            { col: 0, row: 1, label: 'B', tone: 'base' },
            { col: 1, row: 1, label: 'C', tone: 'base' },
            { col: 2, row: 1, label: 'D', tone: 'base' },
            { col: 3, row: 1, label: 'E', tone: 'base' },
            { col: 1, row: 2, label: 'F', tone: 'base' },
          ]}
          title="Melyik lap kerül a C-vel szembe?"
          footer="Hajtsd fel a négyzeteket gondolatban a C alaplap köré!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-e-6',
      question: `Hány **kiskockából** áll a képen látható építmény?`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation: `Az alsó rétegben $3$ kiskocka áll (a hátsó sorban $2$, az első sor bal oldalán $1$), a bal-hátsó sarok tetején pedig áll még $1$ kiskocka: összesen $3 + 1 = \\mathbf{4}$ kiskocka.`,
      questionTypeBadge: 'Kiskocka-számolás',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [2, 1],
            [1, 0],
          ]}
          title="Hány kiskocka alkotja ezt a lépcsős építményt?"
          footer="Ne felejtsd el a torony alatti kockát!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test4-e-7',
      question: `Melyik mindennapi tárgy alakja **henger**?`,
      options: ['Cipősdoboz', 'Üdítősdoboz', 'Fagylalttölcsér', 'Focilabda'],
      correctAnswer: 1,
      explanation: `A szabályos **üdítősdoboz** alul és felül kör alakú lappal, oldalt görbült palásttal rendelkezik, tehát **henger** alakú.`,
      questionTypeBadge: 'Hétköznapi testek',
    },
    {
      id: 'test4-e-8',
      question: `Hány **éle** van egy kockának összesen?`,
      options: ['$6$', '$8$', '$12$', '$16$'],
      correctAnswer: 2,
      explanation: `A kockának $4$ alsó, $4$ felső és $4$ függőleges éle van, vagyis összesen **$12$ éle**.`,
      questionTypeBadge: 'Testek adatai',
    },
    {
      id: 'test4-e-9',
      question: `Milyen alakú lapjai vannak egy **téglatestnek** (amely nem kocka)?`,
      options: ['Csak háromszögek', 'Körök és egy téglalap', 'Téglalapok (esetleg két négyzet)', 'Csak ötszögek'],
      correctAnswer: 2,
      explanation: `A téglatestet $6$ darab téglalap (négyzet alapú téglatest esetén $4$ téglalap és $2$ négyzet) határolja.`,
      questionTypeBadge: 'Lapok alakja',
    },
    {
      id: 'test4-e-10',
      question: `Melyik testnek van **alul egy kör lapja**, felül pedig egyetlen **csúcsa**?`,
      options: ['Henger', 'Kúp', 'Gömb', 'Gúla'],
      correctAnswer: 1,
      explanation: `A **kúp** alul egy körlappal, felül egy hegyes csúccsal rendelkezik (ilyen a parti csákó vagy a fagylalttölcsér).`,
      questionTypeBadge: 'Testek felismerése',
    },
  ],
  medium: [
    {
      id: 'test4-m-1',
      question: `Egy szabályos dobókockán a szemközti lapokon lévő pöttyök összege mindig **$7$**. A hálón a középső sorban $1, 3, ?, 4$ látható. Melyik szám kerül a **$?$** helyére?`,
      options: ['$2$', '$5$', '$6$', '$1$'],
      correctAnswer: 2,
      explanation: `A középső négyes sorban az $1$-es szemben lesz a harmadik négyzetben lévő számmal. Mivel $1 + ? = 7$, a hiányzó szám a **$6$**.`,
      questionTypeBadge: 'Dobókocka-háló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 1, row: 0, label: '2', tone: 'base' },
            { col: 0, row: 1, label: '1', tone: 'amber' },
            { col: 1, row: 1, label: '3', tone: 'base' },
            { col: 2, row: 1, label: '?', tone: 'rose' },
            { col: 3, row: 1, label: '4', tone: 'base' },
            { col: 1, row: 2, label: '5', tone: 'base' },
          ]}
          title="Dobókocka hálója: mi kerül a '?' helyére?"
          footer="A szemközti lapokon lévő számok összege 7."
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-m-2',
      question: `Az alábbi $6$ négyzetből álló ábra hajtható-e össze zárt kockává?`,
      options: [
        'Igen, ez egy szabályos kockaháló',
        'Nem, mert négy négyzet 2×2-es blokkot alkot',
        'Nem, mert csak 5 négyzet van rajta',
        'Nem, mert a kockának 8 lapja van',
      ],
      correctAnswer: 1,
      explanation: `Ha egy hálóban $4$ négyzet **$2 \\times 2$-es nagy négyzetet** alkot, akkor összehajtás közben a lapok egymásra ütköznek, ezért ebből **nem** hajtható kocka.`,
      questionTypeBadge: 'Hibás kockaháló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 0, row: 0, label: '1', tone: 'rose' },
            { col: 1, row: 0, label: '2', tone: 'rose' },
            { col: 0, row: 1, label: '3', tone: 'rose' },
            { col: 1, row: 1, label: '4', tone: 'rose' },
            { col: 2, row: 1, label: '5', tone: 'base' },
            { col: 2, row: 2, label: '6', tone: 'base' },
          ]}
          title="Összehajtható-e ez az ábra kockává?"
          footer="Figyeld meg az 1, 2, 3, 4 számú négyzetek elhelyezkedését!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test4-m-3',
      question: `Hány kiskockából áll az ábrán látható építmény (az eltakart alsó kockákat is beleszámolva)?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 1,
      explanation: `Számoljuk össze az egyes oszlopok magasságát:
- Hátsó sor: balra $2$, jobbra $2$ ($2 + 2 = 4$).
- Első sor: balra $2$, jobbra $1$ ($2 + 1 = 3$).
Összesen $4 + 3 = \\mathbf{7}$ kiskocka.`,
      questionTypeBadge: 'Kiskocka-építmény',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [2, 2],
            [2, 1],
          ]}
          title="Hány kiskockából áll az építmény?"
          footer="Minden magasabb oszlop alatt állnak alsó kockák is!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test4-m-4',
      question: `Nézd meg figyelmesen az alábbi kiskocka-építményt! Milyen lesz az építmény **elölnézete** balról jobbra haladva?`,
      options: [
        'Balról jobbra $1$, $3$, $2$ négyzet magas oszlopok',
        'Balról jobbra $2$, $3$, $1$ négyzet magas oszlopok',
        'Balról jobbra $3$, $2$, $1$ négyzet magas oszlopok',
        'Mindhárom oszlop $3$ négyzet magas',
      ],
      correctAnswer: 0,
      explanation: `Elölről nézve balról jobbra az egyes oszlopok legnagyobb magasságát látjuk: balra $1$, középen $3$, jobbra $2$ négyzetet.`,
      questionTypeBadge: 'Elölnézet',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [1, 3, 2],
            [1, 1, 0],
          ]}
          title="Milyen az építmény elölnézete?"
          footer="Olvasd le az oszlopok magasságát az Elölnézet iránya felől!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-m-5',
      question: `Egy kiskocka-építmény felülnézete egy $2 \\times 2$-es négyzet, amelynek mind a $4$ mezője foglalt. A hátsó sor egyik mezőjén $2$ kiskocka áll, a másik három foglalt mezőn pedig csak $1$-$1$ kiskocka található. Hány kiskockából áll az építmény?`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 1,
      explanation: `Ha a $4$ alapmező közül $1$ helyen áll $2$ magas torony, a többi $3$ helyen pedig $1$-$1$ kocka, akkor összesen $2 + 1 + 1 + 1 = \\mathbf{5}$ kiskocka van.`,
      questionTypeBadge: 'Nézetek összekapcsolása',
    },
    {
      id: 'test4-m-6',
      question: `Hány **lapja** van egy négyoldalú (négyzet alapú) gúlának összesen?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `A négyzet alapú gúlának $1$ négyzet alaplapja és $4$ háromszög oldallapja van, tehát összesen $1 + 4 = \\mathbf{5}$ lapja.`,
      questionTypeBadge: 'Gúla adatai',
    },
    {
      id: 'test4-m-7',
      question: `A lépcsős kockahálón ($1, 2$ az első sorban, $3, 4$ a második sorban $2$ alatt és jobbra, $5, 6$ a harmadik sorban $4$ alatt és jobbra) melyik szám kerül az **$1$-essel szembe**?`,
      options: ['$2$', '$4$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation: `Képzeljük el a $3$-ast alaplapon! A $2$-es hátrafelé hajlik fel (hátsó fal), és a tőle balra lévő $1$-es befordul a **bal** oldalfalnak. A $4$-es a $3$-astól jobbra felfelé hajlik (**jobb** oldalfal), így az **$1$-essel szemben a $4$-es** kerül. (Ellenőrzés: a $2$-essel az $5$-ös, a $3$-assal a $6$-os van szemben.)`,
      questionTypeBadge: 'Lépcsős kockaháló',
      figure: (
        <CubeAndCuboidNetFigure
          cells={[
            { col: 0, row: 0, label: '1', tone: 'base' },
            { col: 1, row: 0, label: '2', tone: 'base' },
            { col: 1, row: 1, label: '3', tone: 'base' },
            { col: 2, row: 1, label: '4', tone: 'base' },
            { col: 2, row: 2, label: '5', tone: 'base' },
            { col: 3, row: 2, label: '6', tone: 'base' },
          ]}
          title="Melyik szám kerül az 1-essel szembe?"
          footer="Képzeld el a 3-ast alaplapon, és hajtsd fel a falakat!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-m-8',
      question: `Az alábbi **felülnézet** egy kiskocka-építmény alaprajzát mutatja ($5$ foglalt négyzetmező). Ha minden foglalt mezőn pontosan $2$ kiskocka áll egymáson, hány kiskockából áll az építmény?`,
      options: ['$5$', '$8$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `A felülnézeten $5$ négyzetmező foglalt. Ha mindegyik mezőn $2$ kiskocka áll, akkor összesen $5 \\cdot 2 = \\mathbf{10}$ kiskocka van az építményben.`,
      questionTypeBadge: 'Alaprajz és szorzás',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'Felülnézet (alaprajz)',
              tone: 'emerald',
              grid: [
                [1, 1, 1],
                [1, 0, 1],
              ],
            },
          ]}
          title="5 foglalt mező az alaprajzon"
          footer="Mindegyik színezett négyzet helyén 2 kiskocka magas torony áll."
          maxWidth={340}
        />
      ),
    },
    {
      id: 'test4-m-9',
      question: `Egy $2 \\times 2 \\times 2$-es nagy kockát szeretnénk építeni kiskockákból. Már letettünk $5$ kiskockát. Hány kiskocka hiányzik még?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `A teljes $2 \\times 2 \\times 2$-es kockához $2 \\cdot 2 \\cdot 2 = 8$ kiskocka kell. Mivel $5$ már megvan, $8 - 5 = \\mathbf{3}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Kockakiegészítés',
    },
    {
      id: 'test4-m-10',
      question: `Melyik állítás **IGAZ** a hengerre?`,
      options: [
        'Csak sík lapok határolják.',
        'Van $2$ kör alakú lapja és $1$ görbült palástja.',
        'Pontosan $8$ csúcsa van.',
        'Egyetlen csúcsa van a tetején.',
      ],
      correctAnswer: 1,
      explanation: `A hengernek két egyforma, párhuzamos **körlapja** és egy **görbült** palástja van; csúcsa nincs.`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'test4-h-1',
      question: `Hány kiskockából áll a képen látható lépcsőzetes építmény?`,
      options: ['$9$', '$10$', '$11$', '$12$'],
      correctAnswer: 1,
      explanation: `Számoljuk össze soronként hátulról előre:
- Hátsó sor: $3 + 2 + 1 = 6$ kiskocka.
- Középső sor: $2 + 1 + 0 = 3$ kiskocka.
- Első sor: $1 + 0 + 0 = 1$ kiskocka.
Összesen: $6 + 3 + 1 = \\mathbf{10}$ kiskocka.`,
      questionTypeBadge: 'Rejtett kockák',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [3, 2, 1],
            [2, 1, 0],
            [1, 0, 0],
          ]}
          title="Hány kiskockából áll a saroklépcső?"
          footer="Számold meg a hátsó, a középső és az első sor magasságait!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-h-2',
      question: `Egy $3 \\times 2 \\times 2$-es (szélesség $3$, mélység $2$, magasság $2$) tömör téglatestből hiányzik néhány kiskocka a képen látható módon. Hány kiskocka hiányzik a teljes téglatestből?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `A teljes $3 \\times 2 \\times 2$-es téglatest $12$ kiskockából áll. A képen a hátsó sorban $2 + 2 + 2 = 6$, az első sorban $2 + 1 + 0 = 3$ kocka van, vagyis összesen $9$ kocka. Így $12 - 9 = \\mathbf{3}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Hiányzó kockák',
      figure: (
        <UnitCubeStackFigure
          heights={[
            [2, 2, 2],
            [2, 1, 0],
          ]}
          title="Hány kiskocka hiányzik a 3 × 2 × 2-es téglatestből?"
          footer="A hátsó sor mindhárom oszlopa 2 kocka magas."
          maxWidth={360}
        />
      ),
    },
    {
      id: 'test4-h-3',
      question: `Egy dobókocka kereszt alakú hálóján a középső függőleges oszlopban felülről lefelé a $2$, az $1$, az $5$ és a $?$ áll, az $1$-estől balra a $3$, jobbra pedig a $?$ áll. Ha a szemközti lapok összege $7$, mekkora a **két kérdőjeles** helyre kerülő számok **összege**?`,
      options: ['$8$', '$9$', '$10$', '$11$'],
      correctAnswer: 2,
      explanation: `A függőleges oszlopban a $2$-essel szemben az $5$ áll ($2 + 5 = 7$), az $1$-essel szemben pedig az első kérdőjel ($7 - 1 = 6$). A vízszintes sorban a $3$-assal szemben áll a második kérdőjel ($7 - 3 = 4$). A két hiányzó szám összege: $6 + 4 = \\mathbf{10}$.`,
      questionTypeBadge: 'Dobókocka-háló',
    },
    {
      id: 'test4-h-4',
      question: `Egy kocka hálóján az egymás melletti $4$ négyzetet $A, B, C, D$ betűkkel jelöltük. A $B$ felett van az $E$, a $D$ alatt pedig az $F$. Melyik két lap áll **egymással szemben** a következők közül?`,
      options: ['$A$ és $B$', '$B$ és $E$', '$E$ és $F$', '$C$ és $F$'],
      correctAnswer: 2,
      explanation: `A középső négyes sávban $A$ szemben van $C$-vel, $B$ szemben van $D$-vel. A felső $E$ fül és az alsó $F$ fül pedig a négyes sáv két ellentétes oldalán nyílik be, így **$E$ és $F$** kerül szembe egymással!`,
      questionTypeBadge: 'Hálók logikája',
    },
    {
      id: 'test4-h-5',
      question: `Egy kiskocka-építmény **elölnézete** balról jobbra $2$, $1$ és $3$ kocka magas oszlopokból áll. A **felülnézete** egy $3$ széles és $2$ mély téglalap minden mezőjében $1$-es jelöléssel ($6$ foglalt mező). **Legkevesebb** hány kiskocka kell egy ilyen építményhez?`,
      options: ['$6$', '$7$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: `Mivel mind a $6$ alapmezőn legalább $1$ kiskocka áll, $6$ kocka mindenképp kell. Hogy az elölnézet $2$, $1$ és $3$ magas legyen:
- az $1.$ oszlop egyik mezőjét emeljük $2$-re ($+1$ kocka),
- a $2.$ oszlop már $1$ magas ($+0$),
- a $3.$ oszlop egyik mezőjét emeljük $3$-ra ($+2$ kocka).
Összesen $6 + 1 + 2 = \\mathbf{9}$ kiskocka.`,
      questionTypeBadge: 'Minimum kockaszám',
    },
    {
      id: 'test4-h-6',
      question: `Egy egyenes úton egymás mellé raktunk egy **kockát**, egy **hengert** és egy **téglatestet**. Hány **sík lapjuk** van ezeknek a testeknek **összesen**?`,
      options: ['$12$', '$14$', '$16$', '$18$'],
      correctAnswer: 1,
      explanation: `A kockának $6$, a téglatestnek $6$, a hengernek pedig $2$ sík körlapja van (a palástja görbült). Összesen: $6 + 6 + 2 = \\mathbf{14}$ sík lap.`,
      questionTypeBadge: 'Lapok összeszámolása',
    },
    {
      id: 'test4-h-7',
      question: `Bence $6$ egyforma négyzetet rajzolt egy lapra úgy, hogy $5$ négyzet egy egyenes sorban van egymás mellett, a $6.$ négyzet pedig a középső felett helyezkedik el. Összehajtható-e ez a háló zárt kockává?`,
      options: [
        'Igen, mert pontosan 6 négyzetből áll',
        'Igen, és a középső lesz az alja',
        'Nem, mert az 5 egy sorban lévő négyzet közül a szélsők egymásra hajlanak',
        'Nem, mert a kockához 7 négyzet kell',
      ],
      correctAnswer: 2,
      explanation: `Egy kocka körül csak $4$ négyzet hajtható körbe egy egyenes sávból! Ha $5$ négyzet van egy sorban, az $5.$ négyzet **átfedi** az $1.$-t, a másik oldal pedig nyitva marad.`,
      questionTypeBadge: 'Kockaháló szabály',
    },
    {
      id: 'test4-h-8',
      question: `Az alábbi képek közül melyik mutatja annak a $3 \\times 2$-es alapú építménynek a **felülnézetét**, amelyben a hátsó sorban $3$ kocka áll egymás mellett, az első sorban pedig csak a bal oldalon és középen áll kocka (a jobb első sarok üres)?`,
      options: [
        'Az $A$ jelű felülnézet ($5$ foglalt mező, jobb alsó üres)',
        'A $B$ jelű felülnézet ($6$ foglalt mező)',
        'A $C$ jelű felülnézet ($5$ foglalt mező, bal felső üres)',
        'A $D$ jelű felülnézet ($4$ foglalt mező)',
      ],
      correctAnswer: 0,
      explanation: `Felülnézetben a hátsó sor mind a $3$ mezője foglalt, az első sorban pedig a bal és a középső mező foglalt, míg a jobb első (jobb alsó) sarok üres — ez az **$A$** jelű kép.`,
      questionTypeBadge: 'Felülnézet felismerése',
      figure: (
        <OrthogonalViewsFigure
          panels={[
            {
              label: 'A',
              tone: 'indigo',
              grid: [
                [1, 1, 1],
                [1, 1, 0],
              ],
            },
            {
              label: 'B',
              tone: 'emerald',
              grid: [
                [1, 1, 1],
                [1, 1, 1],
              ],
            },
            {
              label: 'C',
              tone: 'purple',
              grid: [
                [0, 1, 1],
                [1, 1, 1],
              ],
            },
            {
              label: 'D',
              tone: 'amber',
              grid: [
                [1, 1, 0],
                [1, 1, 0],
              ],
            },
          ]}
          cellSize={26}
          title="Melyik ábra mutatja a leírt építmény felülnézetét?"
          footer="A felső sor a hátsó sort, az alsó sor az első sort jelöli."
          maxWidth={500}
        />
      ),
    },
    {
      id: 'test4-h-9',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kocka egyik sarkából elvettünk $1$ darab kiskockát. Hány **lapja** van a megmaradt, sarok nélküli testnek?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 3,
      explanation: `A nagy kockának eredetileg $6$ lapja volt (egyik sem tűnt el teljesen, csak a sarkukból lett egy kicsi kivágva). A kivett sarokkocka helyén viszont **$3$ új belső négyzetlap** jelent meg! Így összesen $6 + 3 = \\mathbf{9}$ lapja lett a testnek.`,
      questionTypeBadge: 'Térbeli gondolkodás',
    },
    {
      id: 'test4-h-10',
      question: `Egy $2 \\times 2$-es alapú építményben minden oszlop különböző magasságú: a $4$ torony magassága $1, 2, 3$ és $4$ kiskocka. Hány kiskockából áll az egész építmény?`,
      options: ['$8$', '$9$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `Az építmény kiskockáinak száma a négy torony magasságának összege: $1 + 2 + 3 + 4 = \\mathbf{10}$ kiskocka.`,
      questionTypeBadge: 'Tornyok összege',
    },
  ],
  cheatSheets: [
    {
      title: 'Kocka, téglatest, gömb, henger, kúp',
      items: [
        '**Kocka:** $6$ egyforma négyzet lap, $12$ él, $8$ csúcs.',
        '**Téglatest:** $6$ téglalap lap, $12$ él, $8$ csúcs.',
        '**Henger:** $2$ sík körlap + $1$ görbült palást (gurul).',
        '**Kúp:** $1$ sík körlap + $1$ görbült palást + $1$ csúcs.',
        '**Gömb:** csak görbült felület, minden irányba gurul.',
      ],
    },
    {
      title: 'A kocka hálója',
      items: [
        'Mindig **$6$ egybevágó négyzetből** áll.',
        '**Tilos:** $2 \\times 2$-es négyzet vagy $5$ négyzet egy sorban!',
        '**Szemközti lapok:** egy egyenes sorban minden második négyzet szembe kerül.',
      ],
    },
    {
      title: 'Kiskocka-építmények és nézetek',
      items: [
        'Mindig **oszloponként** számold a magasságokat, az eltakart alsó kockákat is!',
        '**Elölnézet:** szemből látható oszlopmagasságok.',
        '**Felülnézet:** felülről látható alaprajz (mely mezőkön áll kocka).',
      ],
    },
  ],
};
