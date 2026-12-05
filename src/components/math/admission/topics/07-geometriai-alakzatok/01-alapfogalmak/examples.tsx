import type { ExamType, LessonBlock } from '../../../types';
import {
  CollinearPointsFigure,
  DistancePointLineFigure,
  LineRaySegmentFigure,
  LocusBandsFigure,
  ParallelPerpendicularGridFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const alapfogalmakExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin az alapfogalmaknál a legfontosabb a **biztos felismerés**: el kell tudnod dönteni egy rajzról, hogy az pont, egyenes, félegyenes vagy szakasz, illetve négyzethálón fel kell ismerned a **párhuzamos** és **merőleges** vonalakat.`,
    typicalTasks: [
      'Nevezd meg az ábrán látható alakzatot (egyenes, félegyenes vagy szakasz)!',
      'Keresd meg a négyzethálón az e egyenessel párhuzamos és a rá merőleges szakaszokat!',
      'Hány különböző szakasz olvasható le egy egyenesen jelölt 3 vagy 4 pont között?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin elvárás a **helyes geometriai jelölés** ($AB$, $OP$ félegyenes, $e \\parallel f$, $g \\perp h$, $P \\in e$), valamint a **pont és egyenes távolságának** biztos használata: mindig a merőleges szakasz hossza adja a távolságot, sosem egy ferde szakasz.`,
    typicalTasks: [
      'Írd fel a megfelelő jellel (∥ vagy ⊥), milyen viszonyban vannak a négyzethálón látható egyenesek!',
      'Egy pontból több szakaszt húztak egy egyeneshez: melyik adja meg a pont és az egyenes távolságát?',
      'Hány különböző szakasz és félegyenes határozható meg az ábra pontjaival?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az alapfogalmak gyakran kombinatorikus vagy szerkesztési-logikai feladatként jelennek meg: **egy egyenes pontjai által meghatározott szakaszok/félegyenesek számlálása**, **párhuzamos egyenesek távolságának** vizsgálata, illetve **egyszerű ponthalmazok** (kör és párhuzamos egyenespár) metszéspontjainak leszámolása.`,
    typicalTasks: [
      'Egy egyenesen adott 6 pont hány különböző szakaszt és hány félegyenest határoz meg?',
      'Két párhuzamos egyenes távolsága 4 cm, egy pont az egyik egyenestől 1,5 cm-re van — milyen messze lehet a másik egyenestől?',
      'Hány pont van egyszerre 3 cm-re egy adott e egyenestől és 5 cm-re az e-re illeszkedő O ponttól?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapfogalom felismerése egy rajzról',
    difficulty: 1,
    basedOn: 'Pont, egyenes, félegyenes és szakasz',
    levels: NEGYEDIK,
    problem: `Nézd meg figyelmesen az alábbi ábrát!
a) Mi az ábrán látható kék alakzat pontos neve (pont, egyenes, félegyenes vagy szakasz)?
b) Hogyan lehet még elnevezni az ábra betűivel, és megmérhető-e a hossza vonalzóval?`,
    figure: <LineRaySegmentFigure mode="single" singleKind="ray" pointLabels={['K', 'M']} maxWidth={360} />,
    steps: [
      {
        text: `**a)** Figyeljük meg a két végét: a bal oldalon egy jól látható **kezdőpont ($K$)** áll, a jobb oldalon viszont **nyíl** mutatja, hogy a vonal a végtelenbe folytatódik ($M$ ponton áthaladva).`,
      },
      {
        text: `Ezért ez egy **félegyenes**.`,
      },
      {
        text: `**b)** A kezdőpontjától az áthaladási pontja felé nevezzük el: **$KM$ félegyenes** (a kezdőpont betűje van elöl). Mivel egyik irányba végtelen, a hossza **nem mérhető meg** vonalzóval.`,
      },
    ],
    answer: `a) **Félegyenes**; b) **$KM$ félegyenes**, és a hossza **nem mérhető meg**.`,
  },
  {
    type: 'example',
    title: 'Illeszkedés és jelölések leolvasása',
    difficulty: 1,
    basedOn: 'Pont, egyenes, félegyenes és szakasz',
    levels: FELSO,
    problem: `Az $e$ egyenesen egymás után felvettük az $A$, $B$ és $C$ pontokat úgy, hogy $AB = 3{,}5\\text{ cm}$ és $BC = 4{,}5\\text{ cm}$. Egy $D$ pont nincs rajta az $e$ egyenesen.
a) Írd fel matematikai jelekkel, hogy $B$ rajta van $e$-n, $D$ pedig nincs rajta!
b) Mekkora az $AC$ szakasz hossza?`,
    steps: [
      {
        text: `**a)** Az illeszkedést a $\\in$, a nem illeszkedést a $\\notin$ jellel írjuk:
- **$B \\in e$**
- **$D \\notin e$**`,
      },
      {
        text: `**b)** Mivel a pontok $A, B, C$ sorrendben fekszenek az egyenesen, a $B$ pont az $A$ és $C$ között van, tehát a két szakasz hossza összeadódik:
$$AC = AB + BC = 3{,}5 + 4{,}5 = \\mathbf{8\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $B \\in e$ és $D \\notin e$; b) $AC = \\mathbf{8\\text{ cm}}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ─────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Párhuzamos és merőleges szakaszok keresése négyzethálón',
    difficulty: 2,
    basedOn: 'Párhuzamos és merőleges a négyzethálón és a mindennapokban',
    levels: NEGYEDIK,
    problem: `A négyzethálón berajzoltuk az $e$, $f$, $g$ és $h$ egyeneseket.
a) Melyik két egyenes **párhuzamos** egymással?
b) Melyik egyenes **merőleges** a $h$ egyenesre?`,
    figure: (
      <ParallelPerpendicularGridFigure
        cols={8}
        rows={5}
        lines={[
          { x1: 0.5, y1: 2, x2: 3.5, y2: 5, label: 'e', labelPos: 'end', labelDx: 10, labelDy: 2, tone: 'indigo', arrows: true },
          { x1: 1.5, y1: 1, x2: 4.5, y2: 4, label: 'f', labelPos: 'end', labelDx: 10, labelDy: 2, tone: 'indigo', arrows: true },
          { x1: 4.5, y1: 2, x2: 7.5, y2: 2, label: 'g', labelPos: 'end', labelDy: -8, tone: 'emerald', arrows: true },
          { x1: 6, y1: 0.5, x2: 6, y2: 4.5, label: 'h', labelPos: 'end', labelDx: 10, tone: 'rose', arrows: true },
        ]}
        rightAngles={[]}
        ariaLabel="Négy egyenes négyzethálón: e, f, g és h"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** Az **$e$** és az **$f$** egyenes pontosan ugyanazzal a lépéssel halad átlósan a rácskockákon (mindkettő $3$-at jobbra és $3$-at felfelé lép), ezért egymással **párhuzamosak**, és sosem metszik egymást.`,
      },
      {
        text: `**b)** A $h$ egyenes **függőleges**, a **$g$** egyenes pedig pontosan **vízszintes** rácsvonalon fut. Mivel a vízszintes és a függőleges rácsvonalak derékszögben találkoznak, a **$g$ egyenes merőleges a $h$ egyenesre**.`,
      },
    ],
    answer: `a) Az **$e$ és $f$** egyenes párhuzamos; b) a **$g$** egyenes merőleges a $h$ egyenesre.`,
  },
  {
    type: 'example',
    title: 'Pont és egyenes távolságának kiválasztása',
    difficulty: 2,
    basedOn: 'Pontok és egyenesek távolsága, szerkesztési elvek',
    levels: HATODIK,
    problem: `Az ábrán a $P$ pontból az $e$ egyenes három pontjába húztunk egy-egy szakaszt: $PA = 5{,}4\\text{ cm}$, $PT = 3{,}6\\text{ cm}$ és $PB = 6{,}0\\text{ cm}$. A $T$ pontban derékszöget jelöltünk.
a) Mekkora a $P$ pont és az $e$ egyenes távolsága?
b) Miért nem lehet $PA$ a távolság?`,
    figure: <DistancePointLineFigure showLengths={false} questionTarget="?" maxWidth={390} />,
    steps: [
      {
        text: `**a)** A pont és egyenes távolsága a pontból az egyenesre bocsátott **merőleges szakasz hossza**. Az ábrán a derékszög-jelölés (negyedkörív + pont) a $T$ talppontnál van, tehát $PT \\perp e$.`,
      },
      {
        text: `Így a keresett távolság a $PT$ szakasz hossza: **$3{,}6\\text{ cm}$**.`,
      },
      {
        text: `**b)** A $PA$ szakasz ferdén éri el az $e$ egyenest (nem merőleges rá), és hosszabb is, mint $PT$ ($5{,}4\\text{ cm} > 3{,}6\\text{ cm}$). Távolságnak mindig a legrövidebb utat tekintjük.`,
      },
    ],
    answer: `a) **$3{,}6\\text{ cm}$**; b) mert $PA$ ferde szakasz, nem merőleges az $e$ egyenesre.`,
  },
  {
    type: 'example',
    title: 'Szakaszok és félegyenesek számlálása egy egyenesen',
    difficulty: 2,
    basedOn: 'Pont, egyenes, félegyenes és szakasz',
    levels: NYOLCADIK,
    problem: `Az $e$ egyenesen kijelöltünk **$5$ különböző pontot**: $A, B, C, D, E$ sorrendben.
a) Hány különböző **szakasz** határozható meg e pontok segítségével?
b) Hány különböző **félegyenes** indul ki az $e$ egyenesen ezekből a pontokból?`,
    figure: <CollinearPointsFigure labels={['A', 'B', 'C', 'D', 'E']} title="Öt pont az e egyenesen" maxWidth={420} />,
    steps: [
      {
        text: `**a)** Számoljuk össze módszeresen a bal oldali kezdőpont szerint:
- $A$-ból indulva: $AB, AC, AD, AE$ ($4$ db)
- $B$-ből jobbra: $BC, BD, BE$ ($3$ db)
- $C$-ből jobbra: $CD, CE$ ($2$ db)
- $D$-ből jobbra: $DE$ ($1$ db)
Összesen: $4 + 3 + 2 + 1 = \\mathbf{10\\text{ szakasz}}$. (Képlettel: $\\frac{5 \\cdot 4}{2} = 10$.)`,
      },
      {
        text: `**b)** Minden egyes kijelölt pont két irányba indít félegyenest az $e$ egyenesen (egyet balra, egyet jobbra). Mivel $5$ pont van:
$$2 \\cdot 5 = \\mathbf{10\\text{ félegyenes}}.$$`,
      },
    ],
    answer: `a) **$10$ különböző szakasz**; b) **$10$ különböző félegyenes**.`,
  },

  // ── Haladó feladatok (difficulty: 3) ──────────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Szakaszok számolása és merőlegesek keresése rácson',
    difficulty: 3,
    basedOn: 'Párhuzamos és merőleges a négyzethálón és a mindennapokban',
    levels: NEGYEDIK,
    problem: `Egy egyenes vonalon négy megálló van egymás után: $A, B, C, D$.
a) Hány különböző **szakaszt** tudsz leolvasni a négy pont között? Sorold fel mindet!
b) Ha egy új, egyenes utat húzunk úgy, hogy merőleges legyen az $AD$ vonalra, akkor az új út az $AB$ szakaszra is merőleges lesz?`,
    figure: <CollinearPointsFigure labels={['A', 'B', 'C', 'D']} lineName="u" maxWidth={390} />,
    steps: [
      {
        text: `**a)** Haladjunk sorban balról jobbra, hogy egyetlen szakaszt se hagyjunk ki:
- $A$-val kezdődőek: $AB$, $AC$, $AD$ ($3$ db)
- $B$-vel kezdődőek (jobbra): $BC$, $BD$ ($2$ db)
- $C$-vel kezdődő (jobbra): $CD$ ($1$ db)
Összesen $3 + 2 + 1 = \\mathbf{6}$ különböző szakasz van.`,
      },
      {
        text: `**b)** Igen! Mivel az $AB$ szakasz ugyanazon a hosszú $u$ egyenes vonalon fekszik, mint az $AD$ szakasz, ha az új út merőleges a vonalra, akkor annak minden darabjára (**az $AB$ szakaszra is**) merőleges.`,
      },
    ],
    answer: `a) **$6$ szakasz** ($AB, AC, AD, BC, BD, CD$); b) **igen**, az $AB$ szakaszra is merőleges.`,
  },
  {
    type: 'example',
    title: 'Egyenesek kölcsönös helyzete egy összetett ábrán',
    difficulty: 3,
    basedOn: 'Párhuzamos és merőleges egyenesek',
    levels: HATODIK,
    problem: `Egy síkon adott négy egyenes: $e, f, g, h$. Tudjuk, hogy $e \\parallel f$, továbbá $g \\perp e$, és a $h$ egyenes metszi az $e$ egyenest, de **nem** merőleges rá.
a) Milyen viszonyban van a $g$ és az $f$ egyenes?
b) Milyen viszonyban van a $h$ és az $f$ egyenes?`,
    steps: [
      {
        text: `**a)** Mivel $e \\parallel f$ és $g \\perp e$, a $g$ egyenes ugyanolyan szögben (derékszögben) metszi az $e$-vel párhuzamos $f$ egyenest is! Tehát **$g \\perp f$** (merőlegesek).`,
      },
      {
        text: `**b)** Ha a $h$ egyenes metszi az $e$-t, akkor nem lehet párhuzamos vele. Mivel $e \\parallel f$, a $h$ az $f$-fel sem lehet párhuzamos — tehát a $h$ **metszi az $f$ egyenest is**, de **nem merőleges** rá.`,
      },
    ],
    answer: `a) **$g \\perp f$** (merőlegesek); b) **$h$ metszi $f$-et** (nem párhuzamosak és nem merőlegesek).`,
  },
  {
    type: 'example',
    title: 'Két ponthalmaz metszéspontjainak száma',
    difficulty: 3,
    basedOn: 'Párhuzamos egyenesek távolsága és egyszerű ponthalmazok',
    levels: NYOLCADIK,
    problem: `Adott egy $e$ egyenes és egy $O$ pont úgy, hogy az $O$ pont távolsága az $e$ egyenestől **$1\\text{ cm}$**.
Hány olyan $P$ pont van a síkon, amely egyszerre teljesíti mindkét feltételt:
1. $P$ távolsága az $e$ egyenestől pontosan **$3\\text{ cm}$**;
2. $P$ távolsága az $O$ ponttól pontosan **$3\\text{ cm}$**?`,
    figure: <LocusBandsFigure mode="intersection" dLabel="3 cm" rLabel="3 cm" showIntersections={false} maxWidth={420} />,
    steps: [
      {
        text: `Nézzük meg külön a két feltételhez tartozó ponthalmazt:
- Az **1. feltételt** ($e$-től $3\\text{ cm}$ távolságra) két, az $e$-vel párhuzamos egyenes alkotja: $f_1$ az $O$ pont oldalán ($e$-től $3\\text{ cm}$-re), és $f_2$ az $e$ túlsó oldalán ($e$-től $3\\text{ cm}$-re).
- A **2. feltételt** ($O$-tól $3\\text{ cm}$ távolságra) az $O$ középpontú, $r = 3\\text{ cm}$ sugarú körvonal alkotja.`,
      },
      {
        text: `Most számoljuk ki, milyen messze van az $O$ pont a két párhuzamos egyenestől ($f_1$-től és $f_2$-től):
- Mivel $O$ az $e$-től $1\\text{ cm}$-re van, ugyanazon az oldalon futó $f_1$ egyenestől csak $3 - 1 = \\mathbf{2\\text{ cm}}$ távolságra van! Mivel $2\\text{ cm} < r = 3\\text{ cm}$, a kör **$2$ pontban metszi** $f_1$-et.
- A túlsó oldalon futó $f_2$ egyenestől $O$ távolsága $3 + 1 = \\mathbf{4\\text{ cm}}$. Mivel $4\\text{ cm} > r = 3\\text{ cm}$, a kör **nem éri el** $f_2$-t ($0$ metszéspont).`,
      },
    ],
    answer: `Összesen **$2 + 0 = 2$** ilyen $P$ pont létezik a síkon.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Kihagyja a nem szomszédos pontok közti szakaszokat',
    levels: NEGYEDIK,
    wrong: `„Egy egyenesen $A, B, C$ pontok vannak egymás után. Csak az $AB$ és $BC$ szakasz van rajta, tehát $2$ szakasz.”`,
    why: `Az $A$ és a $C$ pontot összekötő **$AC$ szakasz** is a vonal egy darabja! Nem csak a szomszédos pontok között van szakasz.`,
    right: `Mindig párosíts minden pontot az összes tőle jobbra lévő ponttal: $AB, AC, BC \\implies \\mathbf{3}$ szakasz!`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti a párhuzamos ponthalmaz másik oldalát',
    levels: FELSO,
    wrong: `„Az $e$ egyenestől $2\\text{ cm}$ távolságra lévő pontok egyetlen $e$-vel párhuzamos egyenest alkotnak.”`,
    why: `Egy síkbeli egyenesnek **két oldala** van (például alatta és felette is mérhetünk $2\\text{ cm}$-t).`,
    right: `Az $e$ egyenestől $2\\text{ cm}$ távolságra lévő pontok **két** párhuzamos egyenest alkotnak, az $e$ mindkét oldalán egyet-egyet.`,
  },
  {
    type: 'tip',
    title: 'Átlós vonalak párhuzamossága négyzethálón',
    body: `Ha négyzethálón két ferde vonal párhuzamosságát kell ellenőrizned, számold meg a „lépcsőfokot”! Ha az egyik szakasz úgy halad egyik rácspontból a másikba, hogy **$2$-t jobbra és $1$-et fel** lép, akkor pontosan az a másik szakasz lesz vele párhuzamos, amelyik ugyanígy **$2$-t jobbra és $1$-et fel** (vagy ennek dupláját: $4$-et jobbra, $2$-t fel) lép!`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Alapfogalmak és párhuzamos–merőleges vonalak (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Az alábbi négyzethálón több pontot és vonalat látunk.
a) Írd le, milyen alakzat az $A$ és $B$ pont közötti kék vonal (egyenes, félegyenes vagy szakasz), és hány egység hosszú a rácson!
b) Melyik színes egyenes **párhuzamos** az $e$ egyenessel?
c) Melyik színes egyenes **merőleges** az $e$ egyenesre?`,
    figure: (
      <ParallelPerpendicularGridFigure
        cols={8}
        rows={5}
        lines={[
          { x1: 1, y1: 4, x2: 5, y2: 4, tone: 'indigo', endpoints: true },
          { x1: 6, y1: 0.5, x2: 6, y2: 4.5, label: 'e', labelPos: 'end', labelDx: 10, tone: 'slate', arrows: true },
          { x1: 7, y1: 0.5, x2: 7, y2: 4.5, label: 'p', labelPos: 'end', labelDx: 10, tone: 'emerald', arrows: true },
          { x1: 0.5, y1: 1.5, x2: 4.5, y2: 1.5, label: 'm', labelPos: 'end', labelDy: -8, tone: 'rose', arrows: true },
        ]}
        points={[
          { x: 1, y: 4, label: 'A', dx: -10, dy: -8, tone: 'indigo' },
          { x: 5, y: 4, label: 'B', dx: 8, dy: -8, tone: 'indigo' },
        ]}
        rightAngles={[]}
        ariaLabel="Négyzetháló az AB szakasszal és az e, p, m egyenesekkel"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** Az $A$ és $B$ pontok lezárják a vonal két végét, ezért ez egy **szakasz**. A rácson $A$-tól $B$-ig $5 - 1 = \\mathbf{4}$ egység hosszú.`,
      },
      {
        text: `**b)** Az $e$ egyenes függőleges, a zöld **$p$** egyenes szintén függőleges, így nem metszik egymást — tehát **$p$ párhuzamos $e$-vel**.`,
      },
      {
        text: `**c)** A piros **$m$** egyenes vízszintes rácsvonalon halad, ezért ha jobbra meghosszabbítjuk, derékszögben metszi a függőleges $e$ egyenest: **$m$ merőleges $e$-re**.`,
      },
    ],
    answer: `a) **$AB$ szakasz**, hossza **$4$ egység**; b) a **$p$** (zöld) egyenes; c) az **$m$** (piros) egyenes.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes megnevezésért (szakasz), 1 pont a pontos hosszért (4 egység).`,
      `b) 1 pont: a párhuzamos egyenes (p) helyes kiválasztásáért.`,
      `c) 2 pont: a merőleges egyenes (m) felismeréséért akkor is, ha a metszéspont a lerajzolt darabon kívül esik.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Jelölések, egyenesek és pont–egyenes távolság (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `Az $e$ egyenesen egymás után fekszik a $K$, $L$ és $M$ pont úgy, hogy $KL = 2{,}8\\text{ cm}$ és $KM = 7{,}3\\text{ cm}$. Egy külső $P$ pontból az $e$ egyenes pontjaiba húzott szakaszok közül a $PL$ merőleges az $e$ egyenesre, és $PK = 5{,}3\\text{ cm}$, $PL = 4{,}5\\text{ cm}$, $PM = 6{,}4\\text{ cm}$.
a) Számítsd ki az $LM$ szakasz hosszát!
b) Írd fel jellel, hogy $PL$ merőleges az $e$ egyenesre, és add meg a $P$ pont távolságát az $e$ egyenestől!
c) Ha húzunk egy $f$ egyenest $P$-n át úgy, hogy $f \\parallel e$, akkor milyen viszonyban lesz a $PL$ egyenes az $f$ egyenessel?`,
    steps: [
      {
        text: `**a)** Mivel $K, L, M$ ebben a sorrendben vannak az egyenesen, $KM = KL + LM$, tehát:
$$LM = KM - KL = 7{,}3 - 2{,}8 = \\mathbf{4{,}5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A merőlegesség jele $\\perp$, tehát **$PL \\perp e$**. A $P$ pont és az $e$ egyenes távolsága a merőleges szakasz hossza, vagyis $PL = \\mathbf{4{,}5\\text{ cm}}$.`,
      },
      {
        text: `**c)** Ha $f \\parallel e$ és $PL \\perp e$, akkor a $PL$ egyenes az $e$-vel párhuzamos $f$ egyenesre is **merőleges** (**$PL \\perp f$**).`,
      },
    ],
    answer: `a) $LM = 4{,}5\\text{ cm}$; b) $PL \\perp e$, távolság $4{,}5\\text{ cm}$; c) $PL \\perp f$ (merőlegesek).`,
    scoring: [
      `a) 2 pont: 1 pont a kivonás felírásáért (7,3 - 2,8), 1 pont a helyes eredményért (4,5 cm).`,
      `b) 2 pont: 1 pont a helyes jelölésért (PL ⊥ e), 1 pont a helyes távolságért (4,5 cm).`,
      `c) 1 pont: annak megállapításáért, hogy PL merőleges az f egyenesre is.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Szakaszok, párhuzamos távolság és ponthalmaz (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Az $e$ egyenesen $6$ különböző pontot jelöltünk ki. Hány különböző **szakasz** és hány különböző **félegyenes** határozható meg ezekkel a pontokkal?
b) Két párhuzamos egyenes ($e \\parallel f$) távolsága **$5\\text{ cm}$**. Hány olyan pont található az egyik vagy másik oldalon a síkon, amely az $e$ egyenestől **$2\\text{ cm}$**, az $f$ egyenestől pedig **$3\\text{ cm}$** távolságra van — egyetlen pontot, egy egyenest, vagy két egyenest alkotnak-e ezek a pontok? Indokold válaszodat!`,
    steps: [
      {
        text: `**a)** $n = 6$ pont egy egyenesen:
- **Szakaszok száma:** $\\dfrac{6 \\cdot 5}{2} = \\mathbf{15}$ szakasz.
- **Félegyenesek száma:** $2 \\cdot 6 = \\mathbf{12}$ félegyenes.`,
      },
      {
        text: `**b)** Vizsgáljuk külön a két ponthalmazt:
- Az $e$-től $2\\text{ cm}$-re lévő pontok két párhuzamos egyenest alkotnak: az egyik az $e$ és $f$ **között** fut ($f$-től $5 - 2 = 3\\text{ cm}$-re!), a másik az $e$ **külső** oldalán ($f$-től $5 + 2 = 7\\text{ cm}$-re).
- Az $f$-től $3\\text{ cm}$-re lévő pontok szintén két párhuzamos egyenest alkotnak: az egyik az $e$ és $f$ **között** ($e$-től $5 - 3 = 2\\text{ cm}$-re), a másik az $f$ **külső** oldalán ($e$-től $5 + 3 = 8\\text{ cm}$-re).`,
      },
      {
        text: `A két feltétel együttesen pontosan azon az **egyetlen egyenesen** teljesül, amely az $e$ és $f$ között fut, az $e$-től $2\\text{ cm}$-re (és így $f$-től $3\\text{ cm}$-re).`,
      },
    ],
    answer: `a) **$15$ szakasz** és **$12$ félegyenes**; b) a feltételeket **egyetlen egyenes** (végtelen sok pont, $e$ és $f$ között $e$-től $2\\text{ cm}$-re) teljesíti.`,
    scoring: [
      `a) 2 pont: 1 pont a szakaszok számára (15), 1 pont a félegyenesek számára (12).`,
      `b) 4 pont: 2 pont az e-től 2 cm-re és f-től 3 cm-re lévő párhuzamosok meghatározásáért, 1 pont a köztes helyzet (2 + 3 = 5 cm) felismeréséért, 1 pont a helyes végső válaszért (egyetlen egyenes).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a jelöléseket, a derékszög-jelölést vagy a ponthalmazok szabályait? Kattints vissza a Tananyag fülre!`,
  },
];
