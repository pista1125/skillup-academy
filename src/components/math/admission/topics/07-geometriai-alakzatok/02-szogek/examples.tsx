import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleCalculationDiagramFigure,
  AnglePartsFigure,
  ClockAngleFigure,
  DegreeMinuteScaleFigure,
  IntersectingAnglesFigure,
  ParallelPerpArmsAnglesFigure,
  ParallelTransversalAnglesFigure,
  ProtractorFigure,
  ShapeAnglesFigure,
  SingleAngleFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const szogekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a szögekkel kapcsolatos feladatok **vizuális felismerésre és összehasonlításra** épülnek: meg kell állapítanod, hogy egy szög **hegyesszög, derékszög vagy tompaszög**, le kell olvasnod az **óramutatók** által bezárt szöget, és meg kell számolnod a **derékszögeket** különböző sokszögekben.`,
    typicalTasks: [
      'Milyen szöget zár be a két óramutató 2 órakor, 3 órakor és 4 órakor?',
      'Hány derékszög, hegyesszög és tompaszög van a megadott L-alakú síkidom belsejében?',
      'Melyik szög nagyobb a két ábrázolt szög közül, ha az egyik szárait rövidebbre rajzolták?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a **szögmérő pontos leolvasása** (akár úgy is, hogy egyik szár sem $0^\\circ$-on áll), a **fok és szögperc** átváltása ($1^\\circ = 60'$), az **óramutatók szögének kiszámítása** (egész és fél óráknál), valamint a **pótszögek ($90^\\circ$)**, **mellékszögek ($180^\\circ$)**, **csúcsszögek** és a **teljesszög ($360^\\circ$)** használata szerepel leggyakrabban.`,
    typicalTasks: [
      'Olvasd le a szögmérőről a két szár közötti szöget!',
      'Mennyi $90^\\circ - 34^\\circ 25\'$, illetve hány szögperc $2^\\circ 15\'$?',
      'Hány fokos a kisebbik szög az óramutatók között 3:30-kor?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szögpárok ismeretét (**csúcsszög, mellékszög, egyállású, váltó- és társszög**, valamint **párhuzamos és merőleges szárú szögek**) összekapcsolják **párhuzamos egyenesekkel**, **óramutatós** feladatokkal és **szögegyenletekkel** (arányokkal, különbségekkel). Mindig jelöld be az ábrán az ismert szögekkel egyenlő szögeket, és írd fel lépésről lépésre az indoklást!`,
    typicalTasks: [
      'Két párhuzamos egyenest metsz egy szelő. Az egyik szög $118^\\circ$. Határozd meg a jelölt szögeket!',
      'Egy $54^\\circ$-os szöggel merőleges szárú szög mekkora lehet?',
      'Két mellékszög aránya $2 : 7$. Hány fokos a két szög?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szögek fajtáinak felismerése óralapon',
    difficulty: 1,
    basedOn: 'Óramutatók által bezárt szögek',
    levels: NEGYEDIK,
    problem: `Az alábbi két ábrán látható óralapokon vizsgáld meg a kis- és a nagymutató közötti kisebbik szöget!
a) Milyen fajta szög látható az óralapon $2$ órakor?
b) Milyen fajta szög látható az óralapon $5$ órakor?`,
    figure: (
      <ClockAngleFigure
        hour={2}
        minute={0}
        arcLabel="?"
        ariaText="Óralap 2 órakor a mutatók közötti szög kérdőjellel"
      />
    ),
    steps: [
      {
        text: `**a)** Hasonlítsuk össze a $2$ órás állást a $3$ órás derékszöggel! $3$ órakor a kismutató a $3$-ason áll, $2$ órakor viszont csak a $2$-esig jutott el, tehát a két mutató nyílása **szűkebb (kisebb)** a derékszögnél.`,
      },
      {
        text: `Ezért $2$ órakor a két mutató **hegyesszöget** zár be.`,
      },
      {
        text: `**b)** $5$ órakor a nagymutató a $12$-esen, a kismutató az $5$-ösön áll — tovább nyílt, mint a $3$ órás derékszög, de még nem egyenes vonal (az $6$ órakor lenne). Ezért $5$ órakor **tompaszöget** zárnak be.`,
        figure: (
          <ClockAngleFigure
            hour={5}
            minute={0}
            arcLabel="?"
            ariaText="Óralap 5 órakor tompaszöggel"
          />
        ),
      },
    ],
    answer: `a) Hegyesszög; b) tompaszög.`,
  },
  {
    type: 'example',
    title: 'A szög részeinek és fajtájának megnevezése',
    difficulty: 1,
    basedOn: 'A szög fogalma, jelölése és részei',
    levels: NEGYEDIK,
    problem: `Nézd meg figyelmesen az alábbi rajzot!
a) Melyik pont a szög **csúcsa**, és melyik két félegyenes alkotja a szög **szárait**?
b) Kisebb vagy nagyobb ez a szög a derékszögnél, és mi a pontos neve?`,
    figure: <AnglePartsFigure showNotation={false} maxWidth={350} />,
    steps: [
      {
        text: `**a)** A két félegyenes közös kezdőpontja az **$O$ pont**, tehát ez a szög **csúcsa**. A szög két szára az **$OA$ félegyenes** és az **$OB$ félegyenes**.`,
      },
      {
        text: `**b)** A két szár közötti nyílás szűkebb, mint egy derékszög (egy függőleges vonalnál közelebb van a vízszintes szárhoz). Ezért ez egy **hegyesszög**.`,
      },
    ],
    answer: `a) Csúcsa $O$, szárai az $OA$ és $OB$ félegyenesek; b) kisebb a derékszögnél (**hegyesszög**).`,
  },
  {
    type: 'example',
    title: 'Szög leolvasása szögmérőről és besorolása',
    difficulty: 1,
    basedOn: 'Szögmérés szögmérővel és szögbecslés',
    levels: FELSO,
    problem: `Olvasd le az ábrán látható szögmérőről a piros szárak által bezárt szög nagyságát, és nevezd meg a szög fajtáját!`,
    figure: (
      <ProtractorFigure
        ray1Deg={0}
        ray2Deg={115}
        hideValue={true}
        ariaText="Szögmérőn ábrázolt ismeretlen szög piros szárakkal"
      />
    ),
    steps: [
      {
        text: `Nézzük meg, hol áll az első szár: pontosan a jobb oldali **$0^\\circ$-os** vonalon fekszik, tehát $0^\\circ$-tól indulunk az óramutató járásával ellentétes irányban.`,
      },
      {
        text: `A szög szemre **tompaszög** (túlnyúlik a $90^\\circ$-os függőleges vonalon). A második szár a $100^\\circ$ és a $120^\\circ$ közötti skálán a $110^\\circ$ és a $120^\\circ$ közötti felezőosztásnál, azaz **$115^\\circ$-nál** áll.`,
      },
      {
        text: `Mivel $90^\\circ < 115^\\circ < 180^\\circ$, a szög egy **tompaszög**.`,
      },
    ],
    answer: `$115^\\circ$, amely **tompaszög**.`,
  },
  {
    type: 'example',
    title: 'Fok és szögperc átváltása és összeadása',
    difficulty: 1,
    basedOn: 'Fok és szögperc: átváltás és műveletek',
    levels: FELSO,
    problem: `a) Váltsd át szögpercre: $3^\\circ 25'$!
b) Add össze a következő két szöget: $42^\\circ 40' + 28^\\circ 35'$!`,
    figure: <DegreeMinuteScaleFigure maxWidth={420} />,
    steps: [
      {
        text: `**a)** Mivel $1^\\circ = 60'$, a $3^\\circ$ pontosan $3 \\cdot 60' = 180'$. Ehhez hozzáadjuk a maradék $25'$-et:
$$3^\\circ 25' = 180' + 25' = \\mathbf{205'}.$$`,
      },
      {
        text: `**b)** Adjuk össze külön a fokokat és külön a szögperceket:
$$42^\\circ + 28^\\circ = 70^\\circ, \\qquad 40' + 35' = 75'.$$`,
      },
      {
        text: `Mivel $75' \\ge 60'$, váltsunk át $60'$-et $1^\\circ$-ká: $75' = 1^\\circ 15'$. Így az összeg:
$$70^\\circ + 1^\\circ 15' = \\mathbf{71^\\circ 15'}.$$`,
      },
    ],
    answer: `a) **$205'$**; b) **$71^\\circ 15'$**.`,
  },
  {
    type: 'example',
    title: 'Pótszög és mellékszög kiszámítása',
    difficulty: 1,
    basedOn: 'Mellékszögek, kiegészítő szögek és csúcsszögek',
    levels: HATODIK,
    problem: `Adott egy $\\alpha = 34^\\circ$-os hegyesszög.
a) Hány fokos az $\\alpha$ szög **pótszöge**?
b) Hány fokos az $\\alpha$ szög **mellékszöge**?
c) Mennyivel nagyobb a mellékszög a pótszögnél?`,
    steps: [
      {
        text: `**a)** Két pótszög összege $90^\\circ$, ezért az $\\alpha$ pótszöge:
$$90^\\circ - 34^\\circ = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Két mellékszög összege $180^\\circ$, ezért az $\\alpha$ mellékszöge:
$$180^\\circ - 34^\\circ = \\mathbf{146^\\circ}.$$`,
      },
      {
        text: `**c)** A különbségük: $146^\\circ - 56^\\circ = \\mathbf{90^\\circ}$. *(Érdekesség: bármely hegyesszög mellékszöge mindig pontosan $90^\\circ$-kal nagyobb a pótszögénél!)*`,
      },
    ],
    answer: `a) **$56^\\circ$**; b) **$146^\\circ$**; c) **$90^\\circ$-kal** nagyobb.`,
  },

  // ── Közepes feladatok (difficulty: 2) ─────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Két szög összehasonlítása eltérő szárhosszúság mellett',
    difficulty: 2,
    basedOn: 'A szög fogalma, jelölése és részei',
    levels: NEGYEDIK,
    problem: `Nézd meg figyelmesen az ábrán az $O$ csúcsú és a $P$ csúcsú szöget!
a) Milyen fajta szög az $O$ csúcsú szög?
b) Melyik szög **nagyobb** a kettő közül, ha az $O$ csúcsú szög szárait rajzolták hosszabbra?`,
    figure: (
      <SingleAngleFigure
        ray1Deg={0}
        ray2Deg={48}
        arcLabel="O"
        armLength={115}
        color="#059669"
        secondAngle={{
          ray1Deg: 0,
          ray2Deg: 112,
          label: 'P',
          color: '#e11d48',
          armLength: 62,
        }}
        ariaText="Két eltérő szárhosszúságú szög összehasonlítása (O és P)"
      />
    ),
    steps: [
      {
        text: `**a)** Az $O$ csúcsú szög egyik szára vízszintes, a másik ferdén felfelé halad, és jóval szűkebb egy függőleges derékszögnél. Tehát az $O$ csúcsú szög **hegyesszög**.`,
      },
      {
        text: `**b)** Bár az $O$ csúcsú szög szárai hosszabbak a rajzon, a szög nagyságát a **nyílás** dönti el! A $P$ csúcsú szög nyílása túlhalad a derékszögön, tehát **tompaszög**.`,
      },
      {
        text: `Mivel minden tompaszög nagyobb a derékszögnél, minden hegyesszög pedig kisebb nála, a **$P$ csúcsú szög a nagyobb**!`,
      },
    ],
    answer: `a) Hegyesszög; b) a $P$ csúcsú szög a nagyobb (mert tompaszög, míg a másik hegyesszög).`,
  },
  {
    type: 'example',
    title: 'Csúcsszögek és mellékszögek metsző egyeneseknél',
    difficulty: 2,
    basedOn: 'Mellékszögek, kiegészítő szögek és csúcsszögek',
    levels: HATODIK,
    problem: `Az ábrán az $e$ és $f$ egyenesek metszik egymást. A jobb oldali hegyesszög $48^\\circ$. Számítsd ki a másik három, $?$-lel jelölt szög nagyságát!`,
    figure: (
      <IntersectingAnglesFigure
        mode="cross"
        acuteDeg={48}
        labels={{ right: '48°', top: '?', left: '?', bottom: '?' }}
        ariaText="Két metsző egyenes, egy 48 fokos és három kérdőjeles szöggel"
      />
    ),
    steps: [
      {
        text: `A $48^\\circ$-os szöggel **szemben** fekvő bal oldali szög a **csúcsszöge**, ezért ugyanakkora: **$48^\\circ$**.`,
      },
      {
        text: `A felső szög a $48^\\circ$-os szög **mellékszöge**, mert együtt egy egyenesszöget alkotnak az $e$ egyenes fölött: $180^\\circ - 48^\\circ = \\mathbf{132^\\circ}$.`,
      },
      {
        text: `Az alsó szög a felső $132^\\circ$-os szög csúcsszöge (és egyben a $48^\\circ$ mellékszöge is), ezért az is **$132^\\circ$**. Ellenőrzés a teljesszögre: $48^\\circ + 132^\\circ + 48^\\circ + 132^\\circ = 360^\\circ$.`,
      },
    ],
    answer: `A két tompaszög $132^\\circ$-os, a szemközti hegyesszög $48^\\circ$-os.`,
  },
  {
    type: 'example',
    title: 'Kivonás fokokkal és szögpercekkel: kölcsönvétel',
    difficulty: 2,
    basedOn: 'Fok és szögperc: átváltás és műveletek',
    levels: FELSO,
    problem: `Egy szög nagysága $\\alpha = 57^\\circ 38'$.
a) Számítsd ki az $\\alpha$ szög pótszögét ($90^\\circ - \\alpha$)!
b) Számítsd ki az $\\alpha$ szög mellékszögét ($180^\\circ - \\alpha$)!`,
    steps: [
      {
        text: `**a)** Mivel a $90^\\circ$-ban $0'$ áll, „kölcsönveszünk” $1^\\circ$-ot és átváltjuk $60'$-re: $90^\\circ = 89^\\circ 60'$.
Most már külön vonhatjuk ki a fokokat és a szögperceket:
$$89^\\circ 60' - 57^\\circ 38' = (89 - 57)^\\circ\\,(60 - 38)' = \\mathbf{32^\\circ 22'}.$$`,
      },
      {
        text: `**b)** Hasonlóan $180^\\circ = 179^\\circ 60'$:
$$179^\\circ 60' - 57^\\circ 38' = (179 - 57)^\\circ\\,(60 - 38)' = \\mathbf{122^\\circ 22'}.$$
*(Ellenőrzés: $57^\\circ 38' + 122^\\circ 22' = 179^\\circ 60' = 180^\\circ$. ✓)*`,
      },
    ],
    answer: `a) Pótszöge **$32^\\circ 22'$**; b) mellékszöge **$122^\\circ 22'$**.`,
  },
  {
    type: 'example',
    title: 'Szögek kiszámítása párhuzamos egyeneseknél',
    difficulty: 2,
    basedOn: 'Párhuzamos egyenesek szelővel: egyállású, váltó- és társszögek',
    levels: NYOLCADIK,
    problem: `Az ábrán az $e$ és $f$ egyenesek **párhuzamosak** ($e \\parallel f$), és az $m$ egyenes metszi őket. Tudjuk, hogy a bal felső tompaszög $124^\\circ$. Határozd meg az $\\alpha$, $\\beta$ és $\\gamma$ szögeket!`,
    figure: (
      <ParallelTransversalAnglesFigure
        transversalDeg={56}
        topLabels={{ tl: '124°', tr: 'α' }}
        bottomLabels={{ br: 'β', bl: 'γ' }}
        ariaText="Két párhuzamos egyenest metsző szelő, 124 fokos szöggel és α, β, γ ismeretlenekkel"
      />
    ),
    steps: [
      {
        text: `Az $\\alpha$ szög az $e$ egyenes mentén a $124^\\circ$-os szög **mellékszöge**, ezért:
$$\\alpha = 180^\\circ - 124^\\circ = 56^\\circ.$$`,
      },
      {
        text: `A $\\beta$ szög az $f$ egyenesnél jobb alul helyezkedik el, ugyanúgy tompaszög: a $124^\\circ$-os szög **külső váltószöge** (vagy az $\\alpha = 56^\\circ$ jobb oldali **külső társszögének** párja). Mivel $e \\parallel f$, $\\beta = \\mathbf{124^\\circ}$.`,
      },
      {
        text: `A $\\gamma$ szög az $f$ egyenesnél a $\\beta$ **mellékszöge** (és az $\\alpha$ **külső váltószöge**), tehát $\\gamma = 180^\\circ - 124^\\circ = \\mathbf{56^\\circ}$.`,
      },
    ],
    answer: `$\\alpha = 56^\\circ$, $\\beta = 124^\\circ$, $\\gamma = 56^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Párhuzamos és merőleges szárú szögek meghatározása',
    difficulty: 2,
    basedOn: 'Párhuzamos és merőleges szárú szögek',
    levels: NYOLCADIK,
    problem: `a) Egy $\\alpha = 62^\\circ$-os hegyesszöggel **merőleges szárú** $\\beta$ szögről tudjuk, hogy **tompaszög**. Hány fokos a $\\beta$ szög?
b) Két **párhuzamos szárú** szög közül az egyik háromszorosa a másiknak, és nem egyenlők. Hány fokos a két szög?`,
    figure: <ParallelPerpArmsAnglesFigure maxWidth={440} />,
    steps: [
      {
        text: `**a)** Merőleges szárú szögek vagy egyenlők, vagy összegük $180^\\circ$. Mivel $\\alpha = 62^\\circ$ hegyesszög, $\\beta$ pedig **tompaszög**, nem lehetnek egyenlők — tehát kiegészítő szögek:
$$\\beta = 180^\\circ - 62^\\circ = \\mathbf{118^\\circ}.$$`,
      },
      {
        text: `**b)** Két párhuzamos szárú szög, ha **nem egyenlők**, akkor kiegészítő szögek (összegük $180^\\circ$). Jelölje $x$ a kisebbik szöget, akkor a nagyobbik $3x$:
$$x + 3x = 180^\\circ \\implies 4x = 180^\\circ \\implies x = \\mathbf{45^\\circ}.$$
A nagyobbik szög pedig $3 \\cdot 45^\\circ = \\mathbf{135^\\circ}$.`,
      },
    ],
    answer: `a) $\\beta = \\mathbf{118^\\circ}$; b) **$45^\\circ$** és **$135^\\circ$**.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ───────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Derékszögek, hegyes- és tompaszögek megszámolása síkidomban',
    difficulty: 3,
    basedOn: 'A szögek fajtái és a magyar derékszög-jelölés',
    levels: NEGYEDIK,
    problem: `Az ábrán egy öt csúcsú síkidom (egy házikóra emlékeztető alakzat) látható, amelynek az oldalfalai függőlegesek, az alapja pedig vízszintes. Számold meg, hány **derékszög**, hány **hegyesszög** és hány **tompaszög** van az alakzat belsejében!`,
    figure: (
      <ShapeAnglesFigure
        points={[
          [90, 168],
          [250, 168],
          [250, 92],
          [170, 32],
          [90, 92],
        ]}
        corners={[
          { vertexIdx: 0, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 1, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 2, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 3, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 4, kind: 'arc', label: '?', color: '#7c3aed' },
        ]}
        ariaText="Ötszög alakú házikó, amelynek minden csúcsában kérdőjel jelzi a belső szöget"
      />
    ),
    steps: [
      {
        text: `Vizsgáljuk meg először az alsó két sarkot! Az alap vízszintes, a két oldalfal pedig függőleges, így mindkét alsó csúcsnál pontosan **derékszög** van ($2$ darab derékszög).`,
      },
      {
        text: `Nézzük a két oldalsó „eresz” csúcsot! A függőleges fal felfelé megy, a tető viszont befelé tágulva ferdén halad tovább. Ha odatennénk a derékszögű papírsarkot, a két szár közti nyílás **nagyobb** lenne a derékszögnél — tehát ez a $2$ szög **tompaszög**.`,
      },
      {
        text: `Végül nézzük a legfelső tetőcsúcsot! A két tetőgerenda elég laposan találkozik: ha belepróbálunk egy derékszöget a csúcsba, az ábra szöge **tágabb** a derékszögnél (a két szár kívül esik a derékszögön). Tehát a tetőcsúcsnál lévő szög is **tompaszög**!`,
        figure: (
          <ShapeAnglesFigure
            points={[
              [90, 168],
              [250, 168],
              [250, 92],
              [170, 32],
              [90, 92],
            ]}
            corners={[
              { vertexIdx: 0, kind: 'right' },
              { vertexIdx: 1, kind: 'right' },
              { vertexIdx: 2, kind: 'obtuse', label: 'T' },
              { vertexIdx: 3, kind: 'obtuse', label: 'T' },
              { vertexIdx: 4, kind: 'obtuse', label: 'T' },
            ]}
            ariaText="A házikó két alsó derékszöge és három felső tompaszöge"
          />
        ),
      },
    ],
    answer: `$2$ derékszög, $0$ hegyesszög és $3$ tompaszög.`,
  },
  {
    type: 'example',
    title: 'Óramutatók szöge fél négykor és két nem-nullás szár a szögmérőn',
    difficulty: 3,
    basedOn: 'Óramutatók által bezárt szögek',
    levels: HATODIK,
    problem: `a) Hány fokos szöget zár be egymással a kis- és a nagymutató pontosan **fél négykor ($3:30$)**?
b) Egy szögmérőn egy szög egyik szára a $25^\\circ$-os, másik szára pedig a $110^\\circ$-os beosztáson áll (ugyanarról a skáláról leolvasva). Hány fokos ez a szög?`,
    figure: (
      <ClockAngleFigure
        hour={3}
        minute={30}
        arcLabel="?"
        ariaText="Óralap 3:30 állásban"
      />
    ),
    steps: [
      {
        text: `**a)** $3:30$-kor a nagymutató pontosan lefelé, a **$6$-osra** mutat.
Ha a kismutató még a $3$-ason állna, $3$ óraköz lenne köztük: $3 \\cdot 30^\\circ = 90^\\circ$.`,
      },
      {
        text: `De $30$ perc alatt a kismutató is elmozdult a $3$-as és a $4$-es közti út **feléig**, azaz $30 \\cdot 0{,}5^\\circ = 15^\\circ$-ot közeledett a $6$-oshoz!
Ezért a kisebbik bezárt szög: $90^\\circ - 15^\\circ = \\mathbf{75^\\circ}$.`,
      },
      {
        text: `**b)** Ha egyik szár sem $0^\\circ$-on áll, ugyanarról a skáláról leolvasva a két érték különbségét vesszük: $110^\\circ - 25^\\circ = \\mathbf{85^\\circ}$.`,
      },
    ],
    answer: `a) $75^\\circ$; b) $85^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Óramutatók által bezárt szög tetszőleges percben',
    difficulty: 3,
    basedOn: 'Óramutatók által bezárt szögek',
    levels: NYOLCADIK,
    problem: `Hány fokos **kisebbik** szöget zár be egymással a kis- és a nagymutató pontosan **$4$ óra $20$ perckor ($4:20$)**?`,
    figure: (
      <ClockAngleFigure
        hour={4}
        minute={20}
        arcLabel="?"
        ariaText="Óralap 4:20 állásban"
      />
    ),
    steps: [
      {
        text: `Számoljuk ki mindkét mutató szögét a $12$-estől mérve az óramutató járásával megegyező irányban!
- A **percmutató** $20$ perc alatt a $4$-esre ér: $20 \\cdot 6^\\circ = 120^\\circ$.`,
      },
      {
        text: `- Az **óramutató** $4$ órakor állt $4 \\cdot 30^\\circ = 120^\\circ$-nál, de a $20$ perc alatt továbbhaladt $20 \\cdot 0{,}5^\\circ = 10^\\circ$-ot, így pontosan $120^\\circ + 10^\\circ = 130^\\circ$-nál jár!`,
      },
      {
        text: `A két mutató közötti szög tehát a különbségük:
$$130^\\circ - 120^\\circ = \\mathbf{10^\\circ}.$$
*(Képlettel is ugyanez: $\\lvert 30 \\cdot 4 - 5{,}5 \\cdot 20 \\rvert = \\lvert 120 - 110 \\rvert = 10^\\circ$. ✓)*`,
      },
    ],
    answer: `Pontosan **$10^\\circ$** (tehát $4:20$-kor a két mutató **nem** fedi egymást!).`,
  },
  {
    type: 'example',
    title: 'Szögszámítás arányokkal és egyenlettel párhuzamosoknál',
    difficulty: 3,
    basedOn: 'Szögpáros feladatok egyenlettel és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Két párhuzamos egyenest ($e \\parallel f$) metsz egy szelő. Az ugyanazon oldalon keletkező két belső társszög (kiegészítő szög) közül a nagyobbik **$24^\\circ$-kal nagyobb**, mint a kisebbik háromszorosa. Hány fokosak a párhuzamosoknál keletkező hegyesszögek és tompaszögek?`,
    steps: [
      {
        text: `Jelöljük a kisebbik (hegyes) szöget $\\alpha$-val! A szöveg szerint a nagyobbik (tompa) szög $\\beta = 3\\alpha + 24^\\circ$.`,
      },
      {
        text: `Mivel $e \\parallel f$, a két belső társszög összege **$180^\\circ$**:
$$\\alpha + (3\\alpha + 24^\\circ) = 180^\\circ$$
$$4\\alpha + 24^\\circ = 180^\\circ$$`,
      },
      {
        text: `Vonjunk ki $24^\\circ$-ot mindkét oldalból, majd osszunk $4$-gyel:
$$4\\alpha = 156^\\circ \\implies \\alpha = 39^\\circ.$$
A tompaszög pedig: $\\beta = 180^\\circ - 39^\\circ = 141^\\circ$. *(Ellenőrzés: $3 \\cdot 39^\\circ + 24^\\circ = 117^\\circ + 24^\\circ = 141^\\circ$. ✓)*`,
      },
    ],
    answer: `A hegyesszögek $39^\\circ$-osak, a tompaszögek $141^\\circ$-osak.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A füzet sarkát nem megfelelően illesztjük a szöghöz',
    levels: NEGYEDIK,
    wrong: `„A szög egyik szára sem vízszintes, ezért ez biztosan nem lehet derékszög!”`,
    why: `Egy elforgatott (ferdén álló) szög is lehet **derékszög**! Attól, hogy egyik szára sem vízszintes vagy függőleges, a két szár még merőlegesen is találkozhat egymással.`,
    right: `Mindig forgasd el képzeletben (vagy valóban a kezeddel) a papírsarkot úgy, hogy az egyik éle illeszkedjen a szög egyik szárára, és így ellenőrizd a másik szárat!`,
  },
  {
    type: 'mistake',
    title: 'A szögmérő külső és belső skálájának összekeverése',
    levels: FELSO,
    wrong: `„A szög szemmel láthatóan hegyes, de a szögmérőn a $130$ áll a vonalnál, tehát a szög $130^\\circ$-os.”`,
    why: `A legtöbb szögmérőn **két skála** fut egymással ellentétes irányban (egy balról jobbra, egy jobbról balra). Ha rossz irányból olvasod le, a szög mellékszögét ($180^\\circ - \\alpha$) kapod meg!`,
    right: `Először szemre döntsd el, hogy a szög hegyes ($< 90^\\circ$) vagy tompa ($> 90^\\circ$). A $130^\\circ$ és $50^\\circ$ közül hegyesszögnél biztosan az **$50^\\circ$** a jó leolvasás!`,
  },
  {
    type: 'mistake',
    title: 'Tízes számrendszerben von ki fokból és szögpercből',
    levels: FELSO,
    wrong: `„$90^\\circ - 25^\\circ 40' = 64^\\circ 60'$ vagy $65^\\circ 60'$.”`,
    why: `A fok és a szögperc közötti váltószám **hatvanas ($1^\\circ = 60'$)**, nem százas! Emellett $60'$ már újabb egész fokot adna.`,
    right: `Mindig váltsd át $90^\\circ = 89^\\circ 60'$-re, és így vonj ki: $89^\\circ 60' - 25^\\circ 40' = \\mathbf{64^\\circ 20'}$!`,
  },
  {
    type: 'mistake',
    title: 'Egyállású és váltószögek egyenlőségének használata nem párhuzamos egyeneseknél',
    levels: NYOLCADIK,
    wrong: `„Bármely két egyenest metsz egy harmadik, a Z-alakban lévő szögek mindig egyenlők.”`,
    why: `Az egyállású, váltó- és társszögek közötti egyenlőségi / $180^\\circ$-os összefüggések **kizárólag párhuzamos egyenesek ($e \\parallel f$) esetén** teljesülnek!`,
    right: `Mindig ellenőrizd a feladat szövegében vagy az ábrán a párhuzamosság jelölését ($e \\parallel f$), mielőtt átvinnéd a szögértéket egyik metszéspontból a másikba!`,
  },
  {
    type: 'tip',
    title: 'Gyors kerekítés-ellenőrzés közös pont körül',
    levels: FELSO,
    body: `Ha egy feladatban több szöget kell kiszámítanod egy egyenes mentén vagy egy pont körül, a végén mindig add össze őket: egy egyenes egyik oldalán pontosan $180^\\circ$-ot, egy teljes pont körül pontosan $360^\\circ$-ot kell kapnod!`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Óralap és síkidom szögeinek vizsgálata (4. osztály)',
    points: 4,
    levels: NEGYEDIK,
    problem: `Vizsgáld meg az óralapot és a mellette lévő négyszöget!
a) Milyen fajta szöget zár be a két mutató az óralapon **9 órakor**?
b) Ha az óra **1 órakor** áll, nagyobb vagy kisebb a két mutató közötti kisebbik szög a derékszögnél, és mi a neve?
c) Egy négyzethálóba rajzolt négyoldalú jelzőtáblában (az ábrán látható négyszögben) két saroknál a vízszintes és függőleges oldal találkozik, egy harmadik sarok szűk, a negyedik pedig tág nyílású. Hány **derékszög**, hány **hegyesszög** és hány **tompaszög** van ebben az alakzatban?`,
    figure: (
      <ShapeAnglesFigure
        points={[
          [70, 160],
          [265, 160],
          [195, 50],
          [70, 50],
        ]}
        corners={[
          { vertexIdx: 0, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 1, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 2, kind: 'arc', label: '?', color: '#7c3aed' },
          { vertexIdx: 3, kind: 'arc', label: '?', color: '#7c3aed' },
        ]}
        ariaText="Négy csúcsú alakzat két függőleges-vízszintes sarokkal, egy szűk és egy tág sarokkal"
      />
    ),
    steps: [
      {
        text: `**a)** $9$ órakor a nagymutató felfelé ($12$-esre), a kismutató balra ($9$-esre) mutat — pontosan a számlap negyedét fogják közre, ezért **derékszöget** zárnak be.`,
      },
      {
        text: `**b)** $1$ órakor a két mutató sokkal közelebb van egymáshoz, mint $3$ órakor, tehát a szög **kisebb** a derékszögnél: ez egy **hegyesszög**.`,
      },
      {
        text: `**c)** A bal alsó és a bal felső csúcsnál vízszintes és függőleges él találkozik, ott **$2$ derékszög** van. A jobb alsó csúcs nyílása szűk ($1$ **hegyesszög**), a jobb felső csúcs nyílása tág ($1$ **tompaszög**).`,
      },
    ],
    answer: `a) Derékszög; b) kisebb, hegyesszög; c) $2$ derékszög, $1$ hegyesszög, $1$ tompaszög.`,
    scoring: [
      `a) 1 pont: a helyes válaszért (derékszög).`,
      `b) 1 pont: a „kisebb” és „hegyesszög” helyes megadásáért.`,
      `c) 2 pont: $1$ pont a $2$ derékszögért, $1$ pont az $1$ hegyesszög és $1$ tompaszög helyes megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Közös csúcs körüli szögek és óralap (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Az ábrán egy $O$ pontból négy félegyenes indul ki. Két félegyenes pontosan derékszöget zár be egymással, egy másik szög $115^\\circ$, egy harmadik pedig $75^\\circ$.
a) Hány fokos a kérdőjellel jelölt $\\alpha$ szög?
b) Mekkora a $75^\\circ$-os szögnél nagyobbik (kifelé néző, a többi szög által alkotott) szög, és mi a fajtája?
c) Hány fokos kisebbik szöget zár be a két mutató az óralapon **5 órakor**?`,
    figure: (
      <AngleCalculationDiagramFigure
        raysDeg={[0, 75, 165, 280]}
        sectors={[
          { startDeg: 0, endDeg: 75, label: '75°', color: '#059669' },
          { startDeg: 75, endDeg: 165, isRight: true, color: '#4f46e5' },
          { startDeg: 165, endDeg: 280, label: '115°', color: '#d97706' },
          { startDeg: 280, endDeg: 360, label: 'α = ?', color: '#e11d48', doubleArc: true },
        ]}
        ariaText="Közös O csúcs körüli négy szög: 75 fok, derékszög, 115 fok és α = ?"
      />
    ),
    steps: [
      {
        text: `**a)** Az $O$ pont körüli négy szög együtt egy teljesszöget alkot, azaz összegük $360^\\circ$. A derékszög $90^\\circ$-os, ezért:
$$\\alpha = 360^\\circ - (75^\\circ + 90^\\circ + 115^\\circ) = 360^\\circ - 280^\\circ = 80^\\circ.$$`,
      },
      {
        text: `**b)** A $75^\\circ$-os szögön kívüli rész a másik három szög összege: $90^\\circ + 115^\\circ + 80^\\circ = 285^\\circ$ (vagy $360^\\circ - 75^\\circ = 285^\\circ$). Mivel $180^\\circ < 285^\\circ < 360^\\circ$, ez **homorúszög**.`,
      },
      {
        text: `**c)** $5$ órakor a mutatók között $5$ óraköz van: $5 \\cdot 30^\\circ = 150^\\circ$.`,
      },
    ],
    answer: `a) $\\alpha = 80^\\circ$; b) $285^\\circ$, homorúszög; c) $150^\\circ$.`,
    scoring: [
      `a) 2 pont: $1$ pont a $360^\\circ$-os összefüggés és a $90^\\circ$ felismeréséért, $1$ pont a helyes $\\alpha = 80^\\circ$ eredményért.`,
      `b) 2 pont: $1$ pont a $285^\\circ$ kiszámításáért, $1$ pont a „homorúszög” megnevezéséért.`,
      `c) 1 pont: a helyes $150^\\circ$ eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Párhuzamos egyenesek szöglánca és arányos mellékszögek (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az ábrán az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$), és az $m$ egyenes metszi őket. Tudjuk, hogy az $e$ egyenesnél lévő $\\alpha$ és $\\beta$ mellékszögek aránya $\\alpha : \\beta = 2 : 7$.
a) Számítsd ki az $\\alpha$ és a $\\beta$ szög nagyságát!
b) Hány fokos az $f$ egyenesnél jobb alul látható $\\gamma$ szög (indoklással)?
c) Hány fokos az $\\alpha$ szög **pótszöge**, és mekkora különbség van $\\gamma$ és $\\alpha$ pótszöge között?`,
    figure: (
      <ParallelTransversalAnglesFigure
        transversalDeg={40}
        topLabels={{ tr: 'α', tl: 'β' }}
        bottomLabels={{ br: 'γ' }}
        ariaText="Párhuzamos egyenesek és szelő: α és β mellékszögek, valamint γ"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $\\alpha$ és $\\beta$ mellékszögek, összegük $180^\\circ$. Az arány $2 : 7$, így összesen $2 + 7 = 9$ egyenlő részből áll a $180^\\circ$:
$$1\\text{ rész} = \\frac{180^\\circ}{9} = 20^\\circ.$$
Tehát $\\alpha = 2 \\cdot 20^\\circ = \\mathbf{40^\\circ}$ és $\\beta = 7 \\cdot 20^\\circ = \\mathbf{140^\\circ}$.`,
      },
      {
        text: `**b)** A $\\gamma$ szög a $\\beta = 140^\\circ$-os szög **külső váltószöge** ($e \\parallel f$), ezért egyenlő vele: $\\gamma = \\mathbf{140^\\circ}$. *(Más indoklás: az $e$ egyenesnél az $\\alpha$ jobb alsó mellékszöge $140^\\circ$, és $\\gamma$ ennek egyállású szöge, így szintén $140^\\circ$.)*`,
      },
      {
        text: `**c)** A pótszögek összege $90^\\circ$, ezért az $\\alpha = 40^\\circ$-os szög pótszöge $90^\\circ - 40^\\circ = \\mathbf{50^\\circ}$. A $\\gamma$ és az $\\alpha$ pótszöge közötti különbség: $140^\\circ - 50^\\circ = \\mathbf{90^\\circ}$.`,
      },
    ],
    answer: `a) $\\alpha = 40^\\circ$, $\\beta = 140^\\circ$; b) $\\gamma = 140^\\circ$; c) az $\\alpha$ pótszöge $50^\\circ$, a különbség $90^\\circ$.`,
    scoring: [
      `a) 2 pont: $1$ pont az $180^\\circ : 9 = 20^\\circ$ felírásáért, $1$ pont a helyes $\\alpha = 40^\\circ$ és $\\beta = 140^\\circ$ értékekért.`,
      `b) 2 pont: $1$ pont a helyes szögpár-indoklásért (külső váltószög vagy egyállású), $1$ pont a $140^\\circ$-ért.`,
      `c) 2 pont: $1$ pont a $50^\\circ$-os pótszögért, $1$ pont a $90^\\circ$-os különbségért.`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Ha át szeretnéd ismételni a hegyesszög, a derékszög és a tompaszög jellemzőit, lépj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha a szögmérő használatát, a fok–szögperc átváltást, az óramutatók szögét vagy a csúcs- és mellékszögeket át szeretnéd nézni, térj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha a párhuzamos egyenesek egyállású, váltó- és társszögeit, vagy a merőleges szárú szögeket át szeretnéd ismételni, lépj vissza a Tananyag fülre!`,
  },
];
