import type { ExamType, LessonBlock } from '../../../types';
import {
  CubeAndCuboidNetFigure,
  CubeElevenNetsFigure,
  DiceOppositeFacesFigure,
  HeightMapViewsFigure,
  OrthogonalViewsFigure,
  PaintedCubeBreakdownFigure,
  SolidsGalleryFigure,
  UnitCubeStackFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const HAT_NYOLC: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – KIDOLGOZOTT FELADATOK.
 */
export const testekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a térbeli tájékozódás alapjait kérik: **mértani testek felismerését** (melyik gurul, hány lapja/éle/csúcsa van), a **kocka hálójában** a szemközti lapok (vagy dobókocka pöttyök!) megkeresését, valamint **kiskocka-építmények** darabszámának, elölnézetének és felülnézetének leolvasását.`,
    typicalTasks: [
      'Melyik betűs lap kerül szembe az adott lappal, ha összehajtjuk a kockahálót?',
      'Hány kiskockából áll az ábrán látható építmény (az eltakart kockákkal együtt)?',
      'Melyik elölnézet vagy felülnézet tartozik az építményhez?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin kiemelt szerepet kapnak a **hasábok és gúlák** adatai (lapok, élek, csúcsok száma), a hibás **kocka- és téglatesthálók** kiszűrése, a **dobókocka** szemközti lapjai és billentése, illetve a **három nézet** (elölnézet, oldalnézet, felülnézet) alapján felépíthető kiskocka-tornyok.`,
    typicalTasks: [
      'Hány lapja, éle és csúcsa van egy háromszög alapú hasábnak vagy négyoldalú gúlának?',
      'Melyik 6 négyzetből vagy téglalapból álló háló hajtható össze zárt testté?',
      'Legalább és legfeljebb hány kiskockából állhat az építmény a megadott nézetek alapján?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin gyakoriak az **$n$-oldalú hasábokra és gúlákra** vonatkozó összefüggések és az **Euler-összefüggés** ($Cs + L - \\text{É} = 2$), a **betűkkel/jelekkel ellátott hálók** éleinek és csúcsainak találkozása, a **dobókocka-forgatás**, valamint a **három nézetből történő min/max kockaszámítás** és a **kívülről befestett nagy kocka** feldarabolása.`,
    typicalTasks: [
      'Melyik alapú hasábnak vagy gúlának van pontosan adott számú éle vagy csúcsa?',
      'Melyik élhez illeszkedik a megjelölt él a háló összehajtásakor?',
      'Egy $n \\times n \\times n$-es befestett kockában hány kiskockának lesz $3, 2, 1$, illetve $0$ festett lapja?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 5 példa ───────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szemközti lapok keresése a kocka hálóján',
    difficulty: 1,
    basedOn: 'A kocka hálója és a szemközti lapok',
    levels: NEGYEDIK,
    problem: `Az alábbi ábrán látható T-alakú kockahálón a négyzeteket $1$-től $6$-ig számoztuk meg. Ha a hálót összehajtjuk kockává, melyik szám kerül az **$1$-essel**, a **$2$-essel** és a **$4$-essel** szemben?`,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 0, row: 0, label: '1', tone: 'base' },
          { col: 1, row: 0, label: '2', tone: 'emerald' },
          { col: 2, row: 0, label: '3', tone: 'base' },
          { col: 1, row: 1, label: '4', tone: 'amber' },
          { col: 1, row: 2, label: '5', tone: 'emerald' },
          { col: 1, row: 3, label: '6', tone: 'amber' },
        ]}
        title="Mely számok kerülnek egymással szembe?"
        footer="Használd a 'minden második négyzet egy sorban' szabályt!"
      />
    ),
    steps: [
      {
        text: `Nézzük először a vízszintes sort ($1, 2, 3$): ebben a sorban minden második négyzet kerül szembe egymással, tehát az **$1$-es a $3$-assal** szemben lesz.`,
      },
      {
        text: `Nézzük most a függőleges oszlopot ($2, 4, 5, 6$): ebben az oszlopban is minden második négyzet áll szemben:
- A **$2$-es az $5$-össel** szemben,
- a **$4$-es a $6$-ossal** szemben helyezkedik el.`,
      },
    ],
    answer: `Az $1$-essel a **$3$-as**, a $2$-essel az **$5$-ös**, a $4$-essel a **$6$-os** kerül szembe.`,
  },
  {
    type: 'example',
    title: 'Mértani testek szétválogatása (gurul-e, hány lapja van?)',
    difficulty: 1,
    basedOn: 'Mértani testek felismerése',
    levels: NEGYEDIK,
    problem: `Az asztalon hat tárgy áll: egy dobókocka, egy cipősdoboz, egy gúla alakú papírsúly, egy üdítősdoboz, egy tölcsér és egy teniszlabda.
a) Mely tárgyakat határolják **csak sík lapok**?
b) Mely tárgyaknak van **pontosan $2$ kör alakú** lapja?`,
    figure: <SolidsGalleryFigure variant="basic" title="Melyik testnek van csak sík lapja, és melyik gurul?" />,
    steps: [
      {
        text: `**a)** A **dobókocka** (kocka), a **cipősdoboz** (téglatest) és a **papírsúly** (gúla) csak sík lapokkal határolt testek.`,
      },
      {
        text: `**b)** A görbült felületű testek közül a **hengernek** (üdítősdoboz) van alul és felül pontosan $2$ kör alakú lapja (a kúpnak csak $1$ köre van, a gömbnek egy sem).`,
      },
    ],
    answer: `a) **Kocka, téglatest, gúla**; b) **henger** (üdítősdoboz).`,
  },
  {
    type: 'example',
    title: 'Hasáb és gúla adatainak összehasonlítása',
    difficulty: 1,
    basedOn: 'Testek tulajdonságai: lapok, élek, csúcsok',
    levels: HATODIK,
    problem: `Hasonlítsuk össze egy **háromszög alapú hasáb** és egy **négyoldalú gúla** adatait!
a) Melyik testnek van több **lapja**?
b) Melyik testnek van több **éle**, és mennyivel?
c) Melyik testnek van több **csúcsa**?`,
    figure: <SolidsGalleryFigure variant="prisms-pyramids" title="Háromszög alapú hasáb és négyoldalú gúla" />,
    steps: [
      {
        text: `Számoljuk össze a **háromszög alapú hasáb** adatait:
- $2$ háromszög alaplap + $3$ téglalap oldallap $\\implies L = \\mathbf{5}$ lap.
- $3$ alsó alapél + $3$ felső alapél + $3$ oldalél $\\implies \\text{É} = \\mathbf{9}$ él.
- $3$ alsó csúcs + $3$ felső csúcs $\\implies Cs = \\mathbf{6}$ csúcs.`,
      },
      {
        text: `Számoljuk össze a **négyoldalú gúla** adatait:
- $1$ négyszög alaplap + $4$ háromszög oldallap $\\implies L = \\mathbf{5}$ lap.
- $4$ alapél + $4$ oldalél $\\implies \\text{É} = \\mathbf{8}$ él.
- $4$ alapcsúcs + $1$ felső csúcs $\\implies Cs = \\mathbf{5}$ csúcs.`,
      },
    ],
    answer: `a) Mindkettőnek pontosan **$5$** lapja van; b) a hasábnak van több éle, **$1$-gyel** ($9 > 8$); c) a hasábnak van több csúcsa ($6 > 5$).`,
  },
  {
    type: 'example',
    title: 'Szabályos dobókocka pöttyösszege az asztalon',
    difficulty: 1,
    basedOn: 'Dobókocka és forgatott, kiterített kockák',
    levels: HAT_NYOLC,
    problem: `Három szabályos dobókockát egymásra teszünk egy $3$ kocka magas toronyba az asztalon. A legfelső kocka tetején a **$4$-es** pötty látható.
Mennyi a torony **összes látható** (azaz oldalról és felülről látszó, nem takart és nem az asztalra fekvő) lapján lévő pöttyök **összege**?`,
    figure: <DiceOppositeFacesFigure title="Szabályos dobókocka: minden szemközti pár összege 7" />,
    steps: [
      {
        text: `Egy dobókocka mind a $6$ lapján lévő pöttyök összege: $1 + 2 + 3 + 4 + 5 + 6 = 21$. Három dobókockán összesen $3 \\cdot 21 = 63$ pötty van.
Bármely kockán a $4$ **oldalsó** lap két szemközti párt alkot, ezért a $4$ oldalsó lap összege minden kockán pontosan $7 + 7 = \\mathbf{14}$!`,
      },
      {
        text: `A torony látható lapjai:
- A $3$ kocka $4$-$4$ oldalsó lapja: $3 \\cdot 14 = 42$.
- A legfelső kocka teteje: $+4$.
Összesen: $42 + 4 = \\mathbf{46}$. (Ugyanezt kapjuk, ha a $63$-ból kivonjuk a $2$ takart párt és az alsó lapot, de az oldallapos módszerhez nem is kell tudni a belső érintkező számokat!)`,
      },
    ],
    answer: `Az összes látható lapon lévő pöttyök összege **$46$**.`,
  },
  {
    type: 'example',
    title: 'Az alaplap oldalszámának meghatározása az élek számából',
    difficulty: 1,
    basedOn: 'Általános hasábok és gúlák (lapok, élek, csúcsok)',
    levels: NYOLCADIK,
    problem: `a) Egy egyenes hasábnak összesen **$24$ éle** van. Hány oldalú az alaplapja, és hány lapja van?
b) Egy gúlának összesen **$16$ éle** van. Hány csúcsa és hány lapja van ennek a gúlának?`,
    steps: [
      {
        text: `**a)** Egy $n$-oldalú hasábnak $3n$ éle van ($n$ alul, $n$ felül, $n$ függőlegesen):
$$3n = 24 \\implies n = \\mathbf{8}.$$
Tehát nyolcszög alapú hasábról van szó. Lapjainak száma: $L = n + 2 = 8 + 2 = \\mathbf{10}$.`,
      },
      {
        text: `**b)** Egy $n$-oldalú gúlának $2n$ éle van ($n$ alapél és $n$ oldalél):
$$2n = 16 \\implies n = \\mathbf{8}.$$
Tehát nyolcoldalú gúláról van szó. Csúcsai száma $Cs = n + 1 = \\mathbf{9}$, lapjai száma $L = n + 1 = \\mathbf{9}$.`,
      },
    ],
    answer: `a) **Nyolcszög** alapú hasáb, **$10$** lapja van; b) **$9$** csúcsa és **$9$** lapja van.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 5 példa ───────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Kiskockák megszámolása rejtett kockákkal és nézettel',
    difficulty: 2,
    basedOn: 'Kiskocka-építmények és nézetek (elölről, felülről)',
    levels: NEGYEDIK,
    problem: `Az alábbi építményt egyforma kiskockákból raktuk össze (nincs üres hely a tornyok belsejében).
a) Hány kiskockából áll az építmény?
b) Hány négyzetből áll az építmény **elölnézete**?`,
    figure: (
      <UnitCubeStackFigure
        heights={[
          [3, 2, 1],
          [1, 1, 0],
        ]}
        title="Hány kiskocka áll az építményben?"
        footer="Írd össze az egyes helyeken álló tornyok magasságát!"
      />
    ),
    steps: [
      {
        text: `**a)** Haladjunk hátulról előre és balról jobbra az alaprajz mezőin:
- Hátsó sor: bal oldalon $3$, középen $2$, jobb oldalon $1$ kiskocka ($3 + 2 + 1 = 6$).
- Első sor: bal oldalon $1$, középen $1$, jobb oldalon $0$ kiskocka ($1 + 1 + 0 = 2$).
Összesen: $6 + 2 = \\mathbf{8}$ kiskocka.`,
      },
      {
        text: `**b)** Elölről nézve a $3$ oszlop legmagasabb tornyait látjuk: balról jobbra $3$, $2$ és $1$ kocka magas oszlopokat. Ezek együtt $3 + 2 + 1 = \\mathbf{6}$ négyzetből álló lépcsős elölnézetet adnak.`,
      },
    ],
    answer: `a) **$8$ kiskockából** áll; b) az elölnézet **$6$ négyzetből** áll.`,
  },
  {
    type: 'example',
    title: 'Érvényes és hibás kockahálók felismerése',
    difficulty: 2,
    basedOn: 'A kocka 11 testhálója és a szemközti lapok',
    levels: HAT_NYOLC,
    problem: `Az alábbi ábrán látható $6$ hatnégyzetes síkidom közül:
a) Miért **nem** hajtható össze kockává a $2 \\times 2$-es tömböt tartalmazó ábra?
b) A $3$-$3$ típusú hálón (felső sorban $3$, alatta eggyel jobbra tolva $3$ négyzet) hogyan találjuk meg a szemközti lapokat?`,
    figure: <CubeElevenNetsFigure title="A kocka 4 hálócsaládja és 2 hibás példa" />,
    steps: [
      {
        text: `**a)** Egy kockán egyetlen csúcsnál mindig pontosan **$3$ négyzet** találkozik ($3 \\cdot 90^\\circ = 270^\\circ$). A $2 \\times 2$-es tömbben viszont **négy** négyzet találkozik egyetlen belső csúcsnál ($360^\\circ$), így azt a négyzetet nem lehet térszögbe felhajtani — ha mégis hajtjuk, lapok fedik át egymást.`,
      },
      {
        text: `**b)** A $3$-$3$ hálóban mindkét $3$-as sorban használhatjuk az **„1-et átugrunk”** szabályt:
- A felső $3$-as sor bal és jobb szélső négyzete egymással szemben áll.
- Az alsó $3$-as sor bal és jobb szélső négyzete egymással szemben áll.
- A megmaradó két középső négyzet (amelyek Z-alakban állnak egymáshoz képest) alkotja a harmadik szemközti párt!`,
      },
    ],
    answer: `a) A belső csúcsnál $4$ négyzet találkozik ($360^\\circ$), ezért nem hajtható fel kockává; b) a két $3$-as sor szélső lapjai páronként szemköztiek, a két középső pedig a harmadik pár.`,
  },
  {
    type: 'example',
    title: 'Legkisebb és legnagyobb kockaszám nézetekből',
    difficulty: 2,
    basedOn: 'Nézetek és kiskocka-építmények',
    levels: HATODIK,
    problem: `Egy kiskocka-építmény alaprajzát és két nézetét mutatja az alábbi ábra. A felülnézet mutatja, mely $4$ mezőn áll legalább $1$ kiskocka ($2 \\times 2$-es alap).
Mekkora lehet az építményben lévő kiskockák **legkisebb** és **legnagyobb** lehetséges száma?`,
    figure: (
      <OrthogonalViewsFigure
        panels={[
          {
            label: 'Elölnézet',
            tone: 'indigo',
            grid: [
              [1, 0],
              [1, 1],
            ],
          },
          {
            label: 'Oldalnézet (jobbról)',
            tone: 'purple',
            grid: [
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
        title="Mennyi a legkisebb és a legnagyobb kockaszám?"
        footer="Mind a 4 alapmezőn áll legalább 1 kiskocka."
      />
    ),
    steps: [
      {
        text: `**Legnagyobb szám:** az elölnézet alapján a bal oszlop max. $2$, a jobb oszlop max. $1$ magas. Az oldalnézet alapján a hátsó sor max. $2$, az első sor max. $1$ magas.
Töltsünk fel minden mezőt a megengedett legmagasabbra:
- Hátsó sor: balra $2$, jobbra $1$ (a jobb oszlop miatt nem lehet $2$).
- Első sor: balra $1$ (az első sor max. $1$!), jobbra $1$.
Összesen: $2 + 1 + 1 + 1 = \\mathbf{5}$ kiskocka.`,
      },
      {
        text: `**Legkisebb szám:** mivel minden alapmezőn legalább $1$ kocka áll (lásd felülnézet), a $4$ mezőn eleve van $4$ kocka. A bal-hátsó sarokban egyetlen $2$-es magas torony egyszerre kielégíti a bal oszlop $2$-es elölnézetét és a hátsó sor $2$-es oldalnézetét is! Így a legkisebb lehetséges szám szintén $2 + 1 + 1 + 1 = \\mathbf{5}$ kiskocka (itt csak ez az egyetlen megoldás létezik!).`,
      },
    ],
    answer: `Mind a legkisebb, mind a legnagyobb lehetséges szám **$5$ kiskocka** (egyértelmű az építmény).`,
  },
  {
    type: 'example',
    title: 'Élek és csúcsok illeszkedése jelölt kockahálón',
    difficulty: 2,
    basedOn: 'Összetett hálók: élek és csúcsok illeszkedése',
    levels: NYOLCADIK,
    problem: `Nézd meg az alábbi jelölt kockahálót ($A, B, C, D, E, F$ lapokkal: $A$ és $B$ az $1.$ sorban, $C, D, E$ a $2.$ sorban $B$ alatt jobbra, $F$ pedig $E$ alatt).
a) Melyik lap kerül az **$F$** lappal szembe?
b) Összehajtás után az **$A$** lap **felső** éle melyik lap **felső** vagy **oldalsó** éléhez fog illeszkedni?`,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 0, row: 0, label: 'A', tone: 'base' },
          { col: 1, row: 0, label: 'B', tone: 'rose' },
          { col: 1, row: 1, label: 'C', tone: 'emerald' },
          { col: 2, row: 1, label: 'D', tone: 'base' },
          { col: 3, row: 1, label: 'E', tone: 'emerald' },
          { col: 3, row: 2, label: 'F', tone: 'rose' },
        ]}
        title="Háló összehajtása: szemközti lapok és élek"
        footer="Képzeld el C-t az alaplapon, és hajtsd fel mellé a többi lapot!"
      />
    ),
    steps: [
      {
        text: `**a)** Válasszuk a $C$ lapot a kocka **aljának**:
- $C, D, E$ egy egyenes sorban van, így $D$ a **jobb** oldalfal, $E$ pedig a kocka **teteje** (**$C$ és $E$** szemben állnak).
- $B$ hátrafelé hajlik fel (**hátsó** fal), a tőle balra lévő $A$ pedig előrefordul a **bal** oldalfalnak (**$A$ és $D$** szemben állnak).
- Az $F$ lap az $E$ (tető) alsó éléről hajlik lefelé az **első** falnak, így szemben lesz a hátuljával, vagyis a **$B$** lappal (**$B$ és $F$** szemben állnak).`,
      },
      {
        text: `**b)** Az $A$ lap (bal oldalfal) felső éle a hálóban a $B$ lap felső élével egy egyenesben fut. Összehajtáskor $A$ felső éle a kocka tetejének bal oldali szélére kerül — oda pedig a $D$-ről balra ráforduló **$E$ tetőlap jobb oldali külső éle** hajlik rá!`,
      },
    ],
    answer: `a) Az $F$ lappal a **$B$** lap kerül szembe; b) az $A$ lap felső éle az **$E$** lap jobb oldali éléhez illeszkedik.`,
  },
  {
    type: 'example',
    title: 'Konvex soklap vizsgálata az Euler-összefüggéssel',
    difficulty: 2,
    basedOn: 'Általános hasábok és gúlák (lapok, élek, csúcsok)',
    levels: NYOLCADIK,
    problem: `Egy tömör fakockának az egyik sarkát egy síkmetszéssel levágjuk úgy, hogy a levágott sarok helyén egy kis **háromszög** lap keletkezik (és a többi csúcs sértetlen marad).
Hány **lapja**, **csúcsa** és **éle** lesz az új, csonkolt testnek? Ellenőrizd az Euler-összefüggéssel!`,
    steps: [
      {
        text: `Az eredeti kockának $L = 6$ lapja, $Cs = 8$ csúcsa és $\\text{É} = 12$ éle van.
A sarok levágásakor:
- **Lapok:** a $6$ eredeti lap megmarad (háromnak lecsippentődik a sarka), és keletkezik **$+1$ új háromszöglap** $\\implies L' = 6 + 1 = \\mathbf{7}$.
- **Csúcsok:** eltűnik $1$ sarokcsúcs, de a $3$ ott találkozó élen megjelenik **$3$ új csúcs** $\\implies Cs' = 8 - 1 + 3 = \\mathbf{10}$.
- **Élek:** mind a $12$ eredeti él rövidülve megmarad, és az új háromszög **$+3$ új élt** hoz létre $\\implies \\text{É}' = 12 + 3 = \\mathbf{15}$.`,
      },
      {
        text: `Ellenőrzés az **Euler-összefüggéssel**:
$$Cs' + L' - \\text{É}' = 10 + 7 - 15 = \\mathbf{2}.$$
Az egyenlőség pontosan teljesül!`,
      },
    ],
    answer: `Az új testnek **$7$ lapja**, **$10$ csúcsa** és **$15$ éle** van ($10 + 7 - 15 = 2$).`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 4 példa ────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Kockák hiányoznak egy nagy 3 × 2 × 2-es tömbből',
    difficulty: 3,
    basedOn: 'Kiskocka-építmények és nézetek (elölről, felülről)',
    levels: NEGYEDIK,
    problem: `Peti egy $3$ kocka széles, $2$ kocka mély és $2$ kocka magas tömör téglatestet akart építeni kiskockákból, de elfogytak a kockái, és csak a képen látható építmény készült el.
a) Hány kiskockából állna a teljes, hiánytalan téglatest?
b) Hány kiskocka hiányzik még Peti építményéből?`,
    figure: (
      <UnitCubeStackFigure
        heights={[
          [2, 2, 1],
          [2, 1, 0],
        ]}
        title="Peti félkész építménye"
        footer="Egy 3 × 2-es alapra épített, 2 emelet magas téglatestet szeretne befejezni."
      />
    ),
    steps: [
      {
        text: `**a)** A teljes $3 \\times 2 \\times 2$-es téglatest egy rétegében $3 \\cdot 2 = 6$ kiskocka van, és $2$ réteg magas, így összesen:
$$6 \\cdot 2 = \\mathbf{12\\text{ kiskocka}}$$
lenne benne.`,
      },
      {
        text: `**b)** Számoljuk meg, hány kockát rakott már le Peti:
- Hátsó sor: $2 + 2 + 1 = 5$ kiskocka.
- Első sor: $2 + 1 + 0 = 3$ kiskocka.
Összesen $5 + 3 = 8$ kiskocka van az építményben, tehát még:
$$12 - 8 = \\mathbf{4\\text{ kiskocka}}$$
hiányzik.`,
      },
    ],
    answer: `a) A teljes téglatest **$12$** kiskockából állna; b) még **$4$ kiskocka** hiányzik.`,
  },
  {
    type: 'example',
    title: 'Hibás és helyes téglatestháló felismerése',
    difficulty: 3,
    basedOn: 'Kocka- és téglatesthálók',
    levels: HATODIK,
    problem: `Egy téglatest élei $a = 4\\text{ cm}$, $b = 2\\text{ cm}$ és $c = 2\\text{ cm}$ (két négyzet alapja és négy téglalap oldallapja van). Az alábbi hálón a téglatest $4$ oldallapját egymás mellé terítettük középre, a két négyzet alakú alaplapot pedig felülre és alulra rajzoltuk.
Helyes-e ez a téglatestháló? Ha az egyik alaplap téves méretű vagy rossz helyen lenne, mire kell mindig figyelni?`,
    figure: (
      <CubeAndCuboidNetFigure
        cells={[
          { col: 1, row: 0, label: '2×2', tone: 'emerald' },
          { col: 0, row: 1, label: '4×2', tone: 'base', hScale: 2 },
          { col: 1, row: 1, label: '4×2', tone: 'amber', hScale: 2 },
          { col: 2, row: 1, label: '4×2', tone: 'base', hScale: 2 },
          { col: 3, row: 1, label: '4×2', tone: 'amber', hScale: 2 },
          { col: 2, row: 3, label: '2×2', tone: 'emerald' },
        ]}
        cellSize={32}
        title="4 × 2 × 2 cm-es téglatest hálója"
        footer="Középen 4 db 4×2-es oldallap, felül és alul 1-1 db 2×2-es alaplap."
      />
    ),
    steps: [
      {
        text: `Ellenőrizzük a téglatestháló három feltételét:
1. **Lapok száma és alakja:** középen $4$ darab $4 \\times 2$-es téglalap van, felül és alul $2$ darab $2 \\times 2$-es négyzet. Ez pontosan megfelel a $4 \\times 2 \\times 2$-es téglatest $6$ lapjának.`,
      },
      {
        text: `2. **Élhosszak illeszkedése:** a $2 \\times 2$-es négyzetek vízszintes éle $2\\text{ cm}$, ami pontosan megegyezik a téglalapok $2\\text{ cm}$-es vízszintes felső/alsó élével. Ha a négy oldallapot körbehajtjuk, az egyik $2 \\times 2$-es alap felülről, a másik alulról zárja le a testet, átfedés nélkül!`,
      },
    ],
    answer: `**Igen, a háló helyes!** Téglatesthálónál mindig ellenőrizni kell, hogy az összehajtáskor összeérő élek hossza egyenlő legyen.`,
  },
  {
    type: 'example',
    title: 'Magasságtérképből minimum és maximum kiskockaszám',
    difficulty: 3,
    basedOn: 'Kiskocka-építmények, nézetek és festett kockák',
    levels: NYOLCADIK,
    problem: `Egy $2 \\times 3$-as alapú kiskocka-építmény felülnézetén a jobb-első mező üres ($0$), a másik $5$ mező foglalt. Az elölnézeti oszlopmaximumok balról jobbra: **$3, 2, 2$**; az oldalnézeti sormaximumok hátulról előre: **$3, 2$**.
Mennyi lehet az építményben lévő kiskockák **legnagyobb** és **legkisebb** száma?`,
    figure: (
      <HeightMapViewsFigure
        grid={[
          [3, 1, 2],
          [2, 2, 0],
        ]}
        title="Egy lehetséges 2 × 3-as építmény magasságtérképe (10 kocka)"
        footer="Az elölnézet (3, 2, 2) és az oldalnézet (3, 2) többféle kockaszámmal is megvalósítható!"
      />
    ),
    steps: [
      {
        text: `**Maximum:** minden foglalt mezőbe az adott sor és oszlop maximumának kisebbikét ($\\min$) írjuk:
- Hátsó sor (sormax $= 3$): $\\min(3,3)=3$, $\\min(3,2)=2$, $\\min(3,2)=2 \\implies 3 + 2 + 2 = 7$.
- Első sor (sormax $= 2$, jobb sarok üres): $\\min(2,3)=2$, $\\min(2,2)=2$, $0 \\implies 2 + 2 + 0 = 4$.
Összesen legfeljebb: $7 + 4 = \\mathbf{11}$ kiskocka.`,
      },
      {
        text: `**Minimum:** induljunk $1$-esekkel az $5$ foglalt mezőn!
- A $3$-as oszlop és a $3$-as sor metszéspontjába (bal-hátsó) teszünk **$3$**-at (mindkét $3$-as teljesül!).
- A jobb-hátsó mezőben kötelező **$2$**-nek állnia, mert a jobb oszlopban más foglalt mező nincs!
- A középső oszlop $2$-esét és az első sor $2$-esét egyetlen közös **$2$**-essel (középső-első mező) egyszerre teljesítjük!
- A maradék $2$ foglalt mezőn (középső-hátsó és bal-első) elég $1$-$1$ kocka.
Összesen legalább: $3 + 1 + 2 + 1 + 2 + 0 = \\mathbf{9}$ kiskocka.`,
      },
    ],
    answer: `Legfeljebb **$11$**, legalább **$9$ kiskockából** állhat az építmény.`,
  },
  {
    type: 'example',
    title: 'Befestett 5 × 5 × 4-es téglatest kiskockái',
    difficulty: 3,
    basedOn: 'Kiskocka-építmények, nézetek és festett kockák',
    levels: NYOLCADIK,
    problem: `Egy $5\\text{ cm} \\times 5\\text{ cm} \\times 4\\text{ cm}$-es tömör téglatest minden külső lapját pirosra festjük, majd $1\\text{ cm}$ élű kiskockákra vágjuk fel.
a) Hány kiskockának lesz pontosan **$3$** piros lapja?
b) Hány kiskockának lesz pontosan **$2$** piros lapja?
c) Hány kiskockának lesz **$0$** piros lapja (egyik lapja sem festett)?`,
    figure: <PaintedCubeBreakdownFigure title="Sarok (3), élközép (2), lapközép (1) és belső mag (0) típusok" />,
    steps: [
      {
        text: `**a)** Pontosan $3$ festett lapja csak a téglatest **sarkainál** lévő kiskockáknak van. Mivel a téglatestnek $8$ csúcsa van, összesen **$8$** ilyen kiskocka van.`,
      },
      {
        text: `**b)** Pontosan $2$ festett lapja az **élek belsejében** (a sarkok közötti részen) fekvő kiskockáknak van:
- Összesen $8$ darab $5\\text{ cm}$-es él van ($4$ az alsó, $4$ a felső $5 \\times 5$-ös négyzetlapon), és mindegyiken $5 - 2 = 3$ ilyen kiskocka található: $8 \\cdot 3 = 24$ db.
- A $4$ darab $4\\text{ cm}$-es függőleges élen: $4 \\cdot (4 - 2) = 4 \\cdot 2 = 8$ db.
Összesen: $24 + 8 = \\mathbf{32}$ kiskocka.`,
      },
      {
        text: `**c)** A festetlen belső mag méretei mindhárom irányból $2$-vel kisebbek (mert a két külső réteget lefejtjük):
$$(5 - 2) \\cdot (5 - 2) \\cdot (4 - 2) = 3 \\cdot 3 \\cdot 2 = \\mathbf{18\\text{ kiskocka}}.$$`,
      },
    ],
    answer: `a) **$8$** db; b) **$32$** db; c) **$18$** db.`,
  },

  // ── Tipikus hibák (4 mistake blokk) ───────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Csak a látható kiskockákat számolja meg',
    levels: NEGYEDIK,
    wrong: `„Csak azokat a kockákat számolom meg, amiknek látom a tetejét.”`,
    why: `A magasabb oszlopok alsó kockái gyakran részben vagy teljesen el vannak takarva a kép elülső kockái mögött.`,
    right: `Mindig **oszloponként** írd fel a magasságot a négyzetrácsra (pl. 3, 2, 1), és a rács számait add össze!`,
  },
  {
    type: 'mistake',
    title: 'Elfogadja a 2 × 2-es négyzetet tartalmazó 6 négyzetest kockahálónak',
    levels: HAT_NYOLC,
    wrong: `„Van benne $6$ négyzet összekötve, tehát összehajtható kockává.”`,
    why: `Bármely $2 \\times 2$-es négyzetblokk közepén $4$ négyzet találkozik egy csúcsban, de a kocka egy csúcsában csak $3$ négyzet lehet — ezért két lap egymásra csúszik!`,
    right: `Mindig ellenőrizd: nincs-e benne $2 \\times 2$-es blokk, $5$ négyzet egy sorban, vagy két azonos oldalra eső fedőlap!`,
  },
  {
    type: 'mistake',
    title: 'A dobókocka szomszédos lapjaira 7-et adó számokat tesz',
    levels: HAT_NYOLC,
    wrong: `„A kiterített dobókockán a $2$-es mellé írtam az $5$-öst.”`,
    why: `A szabályos dobókockán a $7$-et adó párok ($1$-$6$, $2$-$5$, $3$-$4$) mindig **szemben** állnak, tehát a hálón soha nem érintkezhetnek közös éllel!`,
    right: `Először keresd meg a $3$ szemközti párt az „1-et átugrunk” vagy Z-szabállyal, és minden párba $7$-et adó számokat írj!`,
  },
  {
    type: 'mistake',
    title: 'Befestett kockánál elfelejti kivonni a 2 sarokkockát az élekből',
    levels: NYOLCADIK,
    wrong: `„Egy $4 \\times 4 \\times 4$-es kockának $12$ éle van, mindegyiken $4$ kocka, tehát $12 \\cdot 4 = 48$ kétoldalasan festett kocka van.”`,
    why: `Minden él két végén **sarokkockák** állnak, amelyeknek **$3$** (nem $2$) lapjuk festett — ráadásul azokat $3$-szor is megszámolnád!`,
    right: `Egy élen mindig csak $(n - 2)$ darab $2$-lapos kiskocka van: $12 \\cdot (4 - 2) = \\mathbf{24}$ db!`,
  },
  {
    type: 'tip',
    title: 'Hogyan ellenőrizzük az Cs + L - É = 2 szabállyal a számolásunkat?',
    levels: NYOLCADIK,
    body: `Ha egy hasáb vagy gúla lapjainak, éleinek és csúcsainak számát összeszámolod, azonnal ellenőrizheted az Euler-összefüggéssel: $Cs + L - \\text{É}$ mindig pontosan **$2$**! Ha nem $2$-t kapsz, valamelyik adatot elszámoltad.`,
  },

  // ── Így jöhet a felvételin (érintetlenül megőrzött exam-task blokkok) ─────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Testek, kockaháló és kiskocka-építmény (4. osztályos felvételi)',
    points: 6,
    levels: NEGYEDIK,
    problem: `a) Írd le annak a két mértani testnek a nevét, amelyeknek $6$ lapjuk, $12$ élük és $8$ csúcsuk van!
b) Egy dobókockán a szemközti lapokon lévő pöttyök összege mindig $7$. A klasszikus kereszt alakú kockahálón (a középső $4$-es sorban sorban: $1$, $2$, $?, 5$, a $2$-es felett $3$, alatta $?$) pótold a két hiányzó számot!
c) Egy $2 \\times 2$-es alapú kiskocka-építményben a hátsó két helyen $2$-$2$, az első két helyen $1$-$1$ kiskocka áll. Hány kiskockából áll az építmény?`,
    steps: [
      {
        text: `**a)** A **kocka** és a **téglatest** rendelkezik $6$ lappal, $12$ éllel és $8$ csúccsal.`,
      },
      {
        text: `**b)** A középső $4$-es sorban az $1$-essel szemben álló lap a harmadik helyen van, ezért az $7 - 1 = \\mathbf{6}$. A $2$-essel szemben az $5$ áll ($2 + 5 = 7$). A $3$-assal szemben az alatta lévő lap áll, ezért az $7 - 3 = \\mathbf{4}$.`,
      },
      {
        text: `**c)** Összesen: $2 + 2 + 1 + 1 = \\mathbf{6}$ kiskocka.`,
      },
    ],
    answer: `a) **Kocka és téglatest**; b) a hiányzó két szám a **$6$** és a **$4$**; c) **$6$ kiskocka**.`,
    scoring: [
      `a) 2 pont: 1 pont a kockáért, 1 pont a téglatestért.`,
      `b) 2 pont: 1-1 pont mindkét hiányzó szemközti pöttyértékért ($6$ és $4$).`,
      `c) 2 pont: 1 pont az oszlopok helyes összeadásáért, 1 pont a $6$ kiskocka eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hasábok, hálók és három nézet (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `a) Egy egyenes hasábnak $7$ lapja van. Milyen sokszög az alaplapja, és hány éle van ennek a hasábnak?
b) Egy kiskocka-építmény három nézete: az elölnézete egy $2$ széles alapú lépcső ($2$ magas balra, $1$ magas jobbra); az oldalnézete szintén $2$ széles alapú lépcső ($2$ magas hátul, $1$ magas elöl); a felülnézete pedig egy teljes $2 \\times 2$-es négyzet, amelyből a jobb hátsó mező **hiányzik** (csak $3$ mező foglalt!). Hány kiskocka áll az építményben?`,
    steps: [
      {
        text: `**a)** A hasábnak $2$ alaplapja van, így oldallapból $7 - 2 = 5$ darab jut rá. Ezért az alaplapja **ötszög**, az élek száma pedig $3 \\cdot 5 = \\mathbf{15}$ él.`,
      },
      {
        text: `**b)** A felülnézet szerint csak $3$ mező foglalt (bal-hátsó, bal-első, jobb-első):
- Mivel a jobb-hátsó mező üres, a hátsó sor $2$-es magassága és a bal oszlop $2$-es magassága csak a **bal-hátsó** mezőben teljesülhet! Tehát ott $2$ kocka áll.
- Az első sor legfeljebb $1$ magas lehet (oldalnézet), és a jobb oszlop is legfeljebb $1$ magas lehet (elölnézet), így a bal-első és a jobb-első mezőn $1$-$1$ kocka áll.
Összesen: $2 + 1 + 1 = \\mathbf{4}$ kiskocka.`,
      },
    ],
    answer: `a) **Ötszög** alapú hasáb, **$15$ éle** van; b) pontosan **$4$ kiskockából** áll.`,
    scoring: [
      `a) 3 pont: 2 pont az ötszög alap felismeréséért, 1 pont a $15$ élért.`,
      `b) 3 pont: 2 pont az egyes mezők magasságának ($2, 1, 1$) levezetéséért, 1 pont a $4$ kiskocka válaszért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Három nézetből min/max és festett kockák (8. osztályos felvételi)',
    points: 7,
    levels: NYOLCADIK,
    problem: `a) Egy $2 \\times 2$-es alaprajzú kiskocka-építménynek mind a $4$ alapmezője foglalt. Az elölnézete: bal oszlop $3$, jobb oszlop $2$ magas. Az oldalnézete: hátsó sor $3$, első sor $2$ magas. Mennyi lehet a kiskockák **legkisebb** és **legnagyobb** száma?
b) Egy $4 \\times 4 \\times 4$-es tömör nagy kockát kívülről kékre festünk, majd $64$ darab egyforma kiskockára darabolunk. Hány kiskockának lesz **legalább $2$** kék lapja?`,
    steps: [
      {
        text: `**a)** Minden mezőn legalább $1$ kocka áll:
- **Maximum:** a bal-hátsó mező $\\min(3, 3) = 3$, a jobb-hátsó $\\min(2, 3) = 2$, a bal-első $\\min(3, 2) = 2$, a jobb-első $\\min(2, 2) = 2$. Maximum: $3 + 2 + 2 + 2 = \\mathbf{9}$ kiskocka.
- **Minimum:** a bal-hátsó mezőre tett $3$ kocka egyszerre adja a bal oszlop $3$-asát és a hátsó sor $3$-asát; a jobb-első mezőre tett $2$ kocka pedig egyszerre adja a jobb oszlop $2$-esét és az első sor $2$-esét! A másik két foglalt mezőbe elég $1$-$1$ kocka. Minimum: $3 + 2 + 1 + 1 = \\mathbf{7}$ kiskocka.`,
      },
      {
        text: `**b)** „Legalább $2$” festett lapja a **$3$ festett lapú** (sarok) és a **$2$ festett lapú** (élközép) kockáknak van:
- $3$ lapon festett sarokkocka: **$8$** db.
- $2$ lapon festett élközép: $12 \\cdot (4 - 2) = 12 \\cdot 2 = \\mathbf{24}$ db.
Összesen: $8 + 24 = \\mathbf{32}$ kiskocka.`,
      },
    ],
    answer: `a) Minimum **$7$**, maximum **$9$** kiskocka; b) **$32$ kiskockának** lesz legalább $2$ kék lapja.`,
    scoring: [
      `a) 4 pont: 2 pont a maximum ($9$) helyes meghatározásáért, 2 pont a minimum ($7$) helyes megadásáért.`,
      `b) 3 pont: 1 pont a $8$ sarokkockáért, 1 pont a $24$ élközépért, 1 pont az összegért ($32$).`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Szeretnéd átismételni a testek neveit, a kockahálók szabályait vagy a kiskocka-számolást? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a hasábok és gúlák adatait, a dobókocka szabályát, a téglatesthálók feltételeit vagy a három nézetet? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni az $n$-oldalú hasábok és gúlák képleteit, az Euler-összefüggést, a hálóillesztést vagy a festett kockák szabályait? Kattints vissza a Tananyag fülre!`,
  },
];
