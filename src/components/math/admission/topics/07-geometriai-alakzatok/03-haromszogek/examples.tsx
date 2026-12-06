import type { ExamType, LessonBlock } from '../../../types';
import {
  TriangleCountingFigure,
  TriangleQuizDiagramFigure,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const haromszogekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a háromszögeknél az **alakzatok biztos felismerése** (derékszögű, egyenlő oldalú, egyenlő szárú) és az **összetett ábrán látható háromszögek pontos összeszámlálása** szerepel. Figyelj arra, hogy ne csak az egészen pici részeket számold meg, hanem az összeillesztett nagyobb háromszögeket is — közben pedig ügyelj rá, hogy a négyszögeket ne keverd közéjük!`,
    typicalTasks: [
      'Hány háromszög látható az ábrán? (vonalakkal felosztott háromszög vagy téglalap)',
      'Melyik háromszög derékszögű, és melyik egyenlő oldalú az oldalak hossza alapján?',
      'Hány egyenlő szárú háromszöget találsz az összerakott pálcikák között?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a háromszögek **oldalak és szögek szerinti osztályozása** mellett a **$180^\\circ$-os belső szögösszeg** használata a legfontosabb. Gyakran kell hiányzó szöget számolnod derékszögű vagy egyenlő szárú háromszögben, illetve megállapítanod, létezhet-e két adott szögű háromszög.`,
    typicalTasks: [
      'Egy egyenlő szárú háromszög egyik szöge 40° (vagy 110°). Mekkorák a másik két szögei?',
      'Egy derékszögű háromszög egyik hegyesszöge 38°. Hány fokos a másik hegyesszöge?',
      'Egy háromszög szögei 1 : 2 : 3 arányúak. Hány fokosak a szögei, és milyen fajta a háromszög?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a háromszögek elmélete már **többlépcsős szögszámításban** és **feltételvizsgálatban** tér vissza: a külsőszög-tételt ($\\gamma' = \\alpha + \\beta$), a háromszög-egyenlőtlenséget ($a + b > c$), valamint az egyenlő szárú és a $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszögek tulajdonságait kell magabiztosan alkalmaznod.`,
    typicalTasks: [
      'Külső szög és egyik nem mellette fekvő belső szög alapján számítsd ki a másik két belső szöget!',
      'Két oldal 5 cm és 9 cm. Hányféle egész cm hosszú lehet a harmadik oldal?',
      'Egyenlő szárú vagy szögarányos háromszög hiányzó szögeinek és oldalviszonyainak meghatározása.',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Háromszögek felismerése oldalhosszak és derékszög alapján',
    difficulty: 1,
    basedOn: 'Háromszögek fajtái és felismerése',
    levels: NEGYEDIK,
    problem: `Három pálcikákból kirakott háromszögről az alábbiakat tudjuk:
- Az **első** oldalai $5\\text{ cm}$, $5\\text{ cm}$ és $5\\text{ cm}$ hosszúak.
- A **második** oldalai $4\\text{ cm}$, $6\\text{ cm}$ és $4\\text{ cm}$ hosszúak.
- A **harmadik** háromszög egyik csúcsánál pontosan derékszög van, az oldalai $3\\text{ cm}$, $4\\text{ cm}$ és $5\\text{ cm}$ hosszúak.

Nevezd meg mindhárom háromszöget!`,
    steps: [
      {
        text: `**Első háromszög ($5\\text{ cm}, 5\\text{ cm}, 5\\text{ cm}$):**
Mind a három oldala pontosan egyforma hosszú, ezért ez egy **egyenlő oldalú háromszög**.`,
      },
      {
        text: `**Második háromszög ($4\\text{ cm}, 6\\text{ cm}, 4\\text{ cm}$):**
Két oldala egyforma hosszú ($4\\text{ cm}$ és $4\\text{ cm}$), a harmadik különböző ($6\\text{ cm}$), ezért ez **egyenlő szárú háromszög**.`,
      },
      {
        text: `**Harmadik háromszög ($3\\text{ cm}, 4\\text{ cm}, 5\\text{ cm}$, egy derékszöggel):**
Mivel van benne derékszög, a szögei alapján **derékszögű háromszög** (mivel a három oldala különböző, az oldalai alapján általános háromszög is).`,
      },
    ],
    answer: `Az első **egyenlő oldalú**, a második **egyenlő szárú**, a harmadik **derékszögű** (oldalai szerint általános) háromszög.`,
  },
  {
    type: 'example',
    title: 'Hiányzó belső szög kiszámítása és a háromszög besorolása',
    difficulty: 1,
    basedOn: 'A háromszög belső szögeinek összege',
    levels: HATODIK,
    problem: `Az ábrán látható $ABC$ háromszögben az $A$ csúcsnál lévő szög $38^\\circ$, a $B$ csúcsnál lévő szög $52^\\circ$.
a) Hány fokos a $C$ csúcsnál lévő szög?
b) Milyen fajta ez a háromszög a szögei szerint?`,
    figure: (
      <TriangleQuizDiagramFigure
        kind="general"
        angles={['38°', '52°', '?']}
        title="ABC háromszög adott két belső szöggel"
        maxWidth={320}
      />
    ),
    steps: [
      {
        text: `**a)** A háromszög három belső szögének összege mindig $180^\\circ$:
$$
\\gamma = 180^\\circ - (38^\\circ + 52^\\circ) = 180^\\circ - 90^\\circ = \\mathbf{90^\\circ}.
$$`,
      },
      {
        text: `**b)** Mivel a harmadik szög pontosan $90^\\circ$ (derékszög), ez egy **derékszögű háromszög**.`,
      },
    ],
    answer: `a) A harmadik szög **$90^\\circ$**; b) a háromszög **derékszögű**.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög hiányzó hegyesszöge',
    difficulty: 1,
    basedOn: 'Derékszögű háromszög speciális tulajdonságai',
    levels: HATODIK,
    problem: `Az ábrán látható $ABC$ derékszögű háromszög $A$ csúcsánál derékszög van, a $B$ csúcsnál lévő hegyesszög pedig $34^\\circ$.
a) Hány fokos a $C$ csúcsnál lévő hegyesszög?
b) Egy másik derékszögű háromszög **egyenlő szárú** is. Hány fokosak a hegyesszögei?`,
    figure: (
      <TriangleQuizDiagramFigure
        kind="right"
        angles={[undefined, '34°', '?']}
        showRightAngle={true}
        title="Derékszögű ABC háromszög 34°-os hegyesszöggel"
        maxWidth={320}
      />
    ),
    steps: [
      {
        text: `**a)** Derékszögű háromszögben a két hegyesszög összege mindig $90^\\circ$:
$$
\\gamma = 90^\\circ - 34^\\circ = \\mathbf{56^\\circ}.
$$`,
      },
      {
        text: `**b)** Derékszögű egyenlő szárú háromszögben a két hegyesszög egyenlő, és összegük $90^\\circ$:
$$
90^\\circ : 2 = \\mathbf{45^\\circ}.
$$`,
      },
    ],
    answer: `a) A hiányzó hegyesszög **$56^\\circ$**; b) mindkét hegyesszög **$45^\\circ$**.`,
  },
  {
    type: 'example',
    title: 'Külső szög segítségével történő gyors szögszámítás',
    difficulty: 1,
    basedOn: 'A háromszög külső szögei és a külsőszög-tétel',
    levels: NYOLCADIK,
    problem: `Az ábrán látható $ABC$ háromszög $B$ csúcsánál lévő külső szög $128^\\circ$-os, az $A$ csúcsnál lévő belső szög pedig $45^\\circ$-os. Számítsd ki a $C$ csúcsnál lévő belső szöget ($\\gamma$), valamint a $B$ csúcsnál lévő belső szöget ($\\beta$)!`,
    figure: (
      <TriangleQuizDiagramFigure
        kind="exterior"
        angles={['45°', 'β', '?']}
        exteriorLabel="128°"
        title="Külső szög a B csúcsnál (128°)"
        maxWidth={330}
      />
    ),
    steps: [
      {
        text: `Használjuk a **külsőszög-tételt**: a $B$-nél lévő $128^\\circ$-os külső szög egyenlő a két nem mellette fekvő belső szög ($45^\\circ$ és $\\gamma$) összegével:
$$
45^\\circ + \\gamma = 128^\\circ \\implies \\gamma = 128^\\circ - 45^\\circ = \\mathbf{83^\\circ}.
$$`,
      },
      {
        text: `A $B$ csúcsnál lévő belső szög ($\\beta$) a $128^\\circ$-os külső szög mellékszöge:
$$
\\beta = 180^\\circ - 128^\\circ = \\mathbf{52^\\circ}.
$$
*(Ellenőrzés: $45^\\circ + 52^\\circ + 83^\\circ = 180^\\circ$. ✓)*`,
      },
    ],
    answer: `$\\gamma = 83^\\circ$ és $\\beta = 52^\\circ$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Háromszögek számlálása átlósan felosztott téglalapban',
    difficulty: 2,
    basedOn: 'Különleges háromszögek a környezetünkben',
    levels: NEGYEDIK,
    problem: `Egy téglalapba berajzoltuk mindkét átlóját az ábra szerint. Összesen **hány háromszög** látható az ábrán?`,
    figure: (
      <TriangleCountingFigure
        variant="rect-diagonals"
        title="Téglalap mindkét átlójával"
        maxWidth={320}
      />
    ),
    steps: [
      {
        text: `**1. lépés — az $1$ részből álló kis háromszögek:**
A két átló négy kis részre vágja a téglalapot (bal, jobb, felső, alsó). Mind a négy darabnak $3$ egyenes oldala van, tehát van **$4$ darab** kis háromszög.`,
      },
      {
        text: `**2. lépés — a $2$ részből álló nagyobb háromszögek:**
Ha egy átló mentén összekapcsolunk két szomszédos kis részt:
- Az egyik átló kettévágja a téglalapot **bal alsó** és **jobb felső** derékszögű háromszögre ($2$ db).
- A másik átló kettévágja a téglalapot **bal felső** és **jobb alsó** derékszögű háromszögre ($2$ db).
Ez további **$4$ darab** nagyobb derékszögű háromszög!`,
      },
      {
        text: `**3. lépés — nagyobb összeállítások:**
Három kis rész együtt $5$-szöget (vagy homorú alakzatot), mind a négy rész együtt pedig a téglalapot (négyszöget) adja ki — ezek már nem háromszögek.
Összesen: $4 + 4 = \\mathbf{8}$ háromszög.`,
      },
    ],
    answer: `Összesen **$8$ háromszög** látható az ábrán ($4$ kicsi és $4$ nagyobb derékszögű).`,
  },
  {
    type: 'example',
    title: 'Négy részre osztott háromszög pontos megszámolása',
    difficulty: 2,
    basedOn: 'Háromszögek számolása összetett ábrákon',
    levels: NEGYEDIK,
    problem: `Egy nagy háromszög felső csúcsából $3$ egyenes szakaszt húztunk az alapjára, így az ábrán $4$ kis rész keletkezett. Összesen **hány háromszög** látható az ábrán?`,
    figure: (
      <TriangleCountingFigure
        variant="fan-4"
        showRegionNumbers={true}
        title="Négy kis részre osztott háromszög"
        maxWidth={330}
      />
    ),
    steps: [
      {
        text: `Számoljuk meg szisztematikusan, hány kis részből állnak a háromszögek:
- **$1$ részesek:** $(1), (2), (3), (4)$ → **$4$ db**.
- **$2$ részesek:** $(1+2), (2+3), (3+4)$ → **$3$ db**.`,
      },
      {
        text: `- **$3$ részesek:** $(1+2+3), (2+3+4)$ → **$2$ db**.
- **$4$ részes (a teljes nagy háromszög):** $(1+2+3+4)$ → **$1$ db**.`,
      },
      {
        text: `Adjuk össze a darabszámokat:
$$
4 + 3 + 2 + 1 = \\mathbf{10\\text{ háromszög}}.
$$`,
      },
    ],
    answer: `Összesen **$10$ háromszög** látható az ábrán.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög szögei — vizsgáld mindkét esetet!',
    difficulty: 2,
    basedOn: 'Egyenlő szárú, szabályos és derékszögű háromszögek szögei',
    levels: HATODIK,
    problem: `Egy egyenlő szárú háromszög egyik belső szöge **$40^\\circ$**. Hány fokos lehet a másik két belső szöge? Add meg az összes lehetséges megoldást!`,
    figure: (
      <TriangleQuizDiagramFigure
        kind="isosceles"
        angles={['?', '?', '?']}
        title="Egyenlő szárú háromszög egyik szöge 40°"
        maxWidth={310}
      />
    ),
    steps: [
      {
        text: `A feladat nem mondja meg, hogy a $40^\\circ$-os szög a **szárszög** vagy az egyik **alapszög**-e, ezért mindkét esetet meg kell vizsgálni!`,
      },
      {
        text: `**1. eset: a $40^\\circ$ a szárszög.**
Ekkor a két egyenlő alapszög összege $180^\\circ - 40^\\circ = 140^\\circ$.
Egy alapszög tehát: $140^\\circ : 2 = 70^\\circ$.
A másik két szög: **$70^\\circ$ és $70^\\circ$**.`,
      },
      {
        text: `**2. eset: a $40^\\circ$ az egyik alapszög.**
Mivel a két alapszög egyenlő, a másik alapszög is $40^\\circ$.
A szárszög ekkor: $180^\\circ - (40^\\circ + 40^\\circ) = 180^\\circ - 80^\\circ = 100^\\circ$.
A másik két szög: **$40^\\circ$ és $100^\\circ$**.`,
      },
    ],
    answer: `Két megoldás van: a másik két szög lehet **$70^\\circ$ és $70^\\circ$**, vagy **$40^\\circ$ és $100^\\circ$**.`,
  },
  {
    type: 'example',
    title: 'Szabályos és egyenlő szárú háromszög szögeinek összehasonlítása',
    difficulty: 2,
    basedOn: 'Egyenlő szárú, szabályos és derékszögű háromszögek szögei',
    levels: HATODIK,
    problem: `Egy egyenlő szárú háromszög alapon fekvő szöge $12^\\circ$-kal nagyobb, mint egy szabályos háromszög egyik belső szöge.
a) Hány fokos az egyenlő szárú háromszög egy alapszöge?
b) Hány fokos a szárszöge?
c) Milyen fajta ez a háromszög a szögei szerint?`,
    steps: [
      {
        text: `**a)** A szabályos háromszög minden belső szöge $60^\\circ$. Az egyenlő szárú háromszög alapszöge ennél $12^\\circ$-kal nagyobb:
$$
\\alpha = 60^\\circ + 12^\\circ = \\mathbf{72^\\circ}.
$$`,
      },
      {
        text: `**b)** Mivel mindkét alapszög $72^\\circ$, a szárszög:
$$
\\gamma = 180^\\circ - 2 \\cdot 72^\\circ = 180^\\circ - 144^\\circ = \\mathbf{36^\\circ}.
$$`,
      },
      {
        text: `**c)** Mindhárom belső szöge ($72^\\circ, 72^\\circ, 36^\\circ$) kisebb $90^\\circ$-nál, ezért a háromszög **hegyesszögű**.`,
      },
    ],
    answer: `a) Alapszöge **$72^\\circ$**; b) szárszöge **$36^\\circ$**; c) **hegyesszögű** háromszög.`,
  },
  {
    type: 'example',
    title: 'Harmadik oldal lehetséges egész hosszúságai',
    difficulty: 2,
    basedOn: 'Háromszög-egyenlőtlenség egész oldalhosszú feladatokban',
    levels: NYOLCADIK,
    problem: `Egy háromszög két oldalának hossza $6\\text{ cm}$ és $10\\text{ cm}$.
a) Legalább hány cm és legfeljebb hány cm lehet a harmadik oldal hossza, ha **egész centiméterben** mérjük?
b) Hányféle olyan **egyenlő szárú** háromszög készíthető, amelynek két oldala $6\\text{ cm}$ és $10\\text{ cm}$?`,
    steps: [
      {
        text: `**a)** A háromszög-egyenlőtlenség alapján a harmadik $c$ oldalra teljesülnie kell:
$$
10 - 6 < c < 10 + 6 \\implies 4 < c < 16.
$$
Mivel $c$ egész szám és szigorúan nagyobb $4$-nél, illetve szigorúan kisebb $16$-nál:
- A **legkisebb** egész érték: **$5\\text{ cm}$** (mert $5 + 6 = 11 > 10$, míg a $4$ esetén $4 + 6 = 10$ nem lenne nagyobb!).
- A **legnagyobb** egész érték: **$15\\text{ cm}$** (mert $6 + 10 = 16 > 15$).`,
      },
      {
        text: `**b)** Egyenlő szárú háromszögnél a harmadik oldal $6\\text{ cm}$ vagy $10\\text{ cm}$ lehet:
- $(6, 6, 10)$: $6 + 6 = 12 > 10$ → **igen**, szerkeszthető!
- $(6, 10, 10)$: $6 + 10 = 16 > 10$ → **igen**, szerkeszthető!
Mindkettő lehetséges ($2$-féle).`,
      },
    ],
    answer: `a) Legalább **$5\\text{ cm}$** és legfeljebb **$15\\text{ cm}$**; b) **$2$-féle** egyenlő szárú háromszög lehetséges ($(6,6,10)$ és $(6,10,10)$).`,
  },
  {
    type: 'example',
    title: 'Háromszög oldalainak sorbarendezése szögek alapján',
    difficulty: 2,
    basedOn: 'Oldal–szög összefüggés a háromszögben',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszögben a $B$ csúcsnál lévő belső szög $54^\\circ$, a $C$ csúcsnál lévő **külső szög** pedig $118^\\circ$.
a) Számítsd ki a háromszög mindhárom belső szögét!
b) Állítsd növekvő sorrendbe a háromszög $AB$, $BC$ és $AC$ oldalait a hosszuk alapján!`,
    steps: [
      {
        text: `**a)** A $C$ csúcsnál lévő belső szög a $118^\\circ$-os külső szög mellékszöge:
$$
\\gamma = 180^\\circ - 118^\\circ = \\mathbf{62^\\circ}.
$$
Az $A$ csúcsnál lévő belső szög:
$$
\\alpha = 180^\\circ - (54^\\circ + 62^\\circ) = 180^\\circ - 116^\\circ = \\mathbf{64^\\circ}.
$$`,
      },
      {
        text: `**b)** Rendezzük növekvő sorrendbe a szögeket:
$$
\\beta = 54^\\circ < \\gamma = 62^\\circ < \\alpha = 64^\\circ.
$$
Mivel nagyobb szöggel szemben nagyobb oldal fekszik, a szemközti oldalak sorrendje ugyanez:
- $\\beta$-val ($B$ csúcs) szemben az $AC$ oldal,
- $\\gamma$-val ($C$ csúcs) szemben az $AB$ oldal,
- $\\alpha$-val ($A$ csúcs) szemben a $BC$ oldal áll.
Tehát: **$AC < AB < BC$**.`,
      },
    ],
    answer: `a) $\\alpha = 64^\\circ,\\ \\beta = 54^\\circ,\\ \\gamma = 62^\\circ$; b) **$AC < AB < BC$**.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Kétszintes, két belső vonallal felosztott háromszög megszámolása',
    difficulty: 3,
    basedOn: 'Háromszögek számolása összetett ábrákon',
    levels: NEGYEDIK,
    problem: `Az ábrán egy nagy háromszög felső csúcsából két egyenes vonalat húztunk az aljára, majd középen keresztben egy vízszintes vonallal is elvágtuk. Hány háromszög van az ábrán **összesen**?`,
    figure: (
      <TriangleCountingFigure
        variant="two-tier-3"
        title="Hány háromszög van összesen ezen az ábrán?"
        maxWidth={320}
      />
    ),
    steps: [
      {
        text: `Bontsuk ketté a számolást a **vízszintes vonal** segítségével — minden háromszög legfelső csúcsa a nagy csúcs!
- **1. Csak a felső emeleten (a vízszintes vonalig):**
  Alul $3$ kis rész van egymás mellett. Ezekből:
  - $1$ részes: $3$ db
  - $2$ részes (bal+közép, közép+jobb): $2$ db
  - $3$ részes (a felső emelet együtt): $1$ db
  Fent összesen: $3 + 2 + 1 = \\mathbf{6}$ háromszög.`,
      },
      {
        text: `**2. A teljes magasságban (egészen a legalsó vonalig):**
Ugyanazok a csúcsból induló szakaszok futnak le a nagy háromszög aljáig:
- $1$ sávos magas háromszög: $3$ db
- $2$ sávos magas háromszög: $2$ db
- A teljes nagy háromszög: $1$ db
Teljes magasságban: $3 + 2 + 1 = \\mathbf{6}$ háromszög.`,
      },
      {
        text: `**3. Csak az alsó emeleten:**
Az alsó szinten lévő részeknek már $4$ oldaluk van (alul és felül is párhuzamos/ferde egyenes zárja le őket), így ott **egyik rész sem háromszög** ($0$ db).
Összesen: $6 + 6 = \\mathbf{12}$ háromszög!`,
      },
    ],
    answer: `Összesen **$12$ háromszög** látható az ábrán.`,
  },
  {
    type: 'example',
    title: 'Szögek aránya egy háromszögben (1 : 2 : 3)',
    difficulty: 3,
    basedOn: 'A háromszög belső szögeinek összege',
    levels: HATODIK,
    problem: `Egy háromszög három belső szögének aránya **$1 : 2 : 3$**.
a) Hány fokosak a háromszög szögei?
b) Milyen fajta ez a háromszög a szögei és az oldalai szerint?`,
    steps: [
      {
        text: `**a)** Az $1 : 2 : 3$ arány azt jelenti, hogy a legkisebb szög **$1$ egyenlő rész**, a középső **$2$ ugyanakkora rész**, a legnagyobb pedig **$3$ ilyen rész**.
Összesen tehát:
$$
1 + 2 + 3 = 6\\text{ egyenlő rész}
$$
teszi ki a teljes $180^\\circ$-ot!`,
      },
      {
        text: `Számítsuk ki $1$ rész nagyságát:
$$
180^\\circ : 6 = 30^\\circ.
$$
Tehát a három szög:
- Legkisebb: $1 \\cdot 30^\\circ = \\mathbf{30^\\circ}$
- Középső: $2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$
- Legnagyobb: $3 \\cdot 30^\\circ = \\mathbf{90^\\circ}$`,
      },
      {
        text: `**b)** Mivel van benne $90^\\circ$-os szög, a szögei szerint **derékszögű**, és mivel mindhárom szöge különböző ($30^\\circ, 60^\\circ, 90^\\circ$), az oldalai is különbözőek, tehát **általános** háromszög.`,
      },
    ],
    answer: `a) A szögek **$30^\\circ, 60^\\circ$ és $90^\\circ$**; b) **derékszögű** (és oldalai szerint általános) háromszög.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú és külső szöges feladat egyenlettel + oldalhossz-becslés',
    difficulty: 3,
    basedOn: 'A háromszög külső szögei és a külsőszög-tétel',
    levels: NYOLCADIK,
    problem: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) a $B$ csúcsnál lévő **külső szög** pontosan **kétszer akkora**, mint a $C$ csúcsnál lévő belső szög ($\\gamma$).
a) Hány fokosak a háromszög belső szögei?
b) Ha az $AB$ oldal hossza $7\\text{ cm}$, mekkorák a szárak?`,
    steps: [
      {
        text: `**a)** Jelöljük a szárszöget $\\gamma$-val! Ekkor a $B$-nél lévő külső szög $\\beta' = 2\\gamma$.
A külsőszög-tétel szerint $\\beta' = \\alpha + \\gamma$, és mivel a háromszög egyenlő szárú ($AC = BC$), a két alapszög egyenlő ($\\alpha = \\beta$).
Tehát:
$$
2\\gamma = \\alpha + \\gamma \\implies \\alpha = \\gamma!
$$`,
      },
      {
        text: `Mivel $\\alpha = \\beta$ és $\\alpha = \\gamma$, mindhárom belső szög egyenlő:
$$
\\alpha = \\beta = \\gamma = \\frac{180^\\circ}{3} = \\mathbf{60^\\circ}.
$$
*(Ellenőrzés: a $B$-nél lévő külső szög $180^\\circ - 60^\\circ = 120^\\circ$, ami valóban $2 \\cdot 60^\\circ$!)*`,
      },
      {
        text: `**b)** Mivel mindhárom szög $60^\\circ$, a háromszög **szabályos** (egyenlő oldalú), tehát mindkét szár ugyanakkora, mint az alap: **$7\\text{ cm}$**!`,
      },
    ],
    answer: `a) Mindhárom belső szög **$60^\\circ$**; b) a szárak **$7\\text{ cm}$** hosszúak.`,
  },
  {
    type: 'example',
    title: 'A 30°–60°–90°-os háromszög és külső szögek összekapcsolása',
    difficulty: 3,
    basedOn: 'Derékszögű háromszög speciális tulajdonságai',
    levels: NYOLCADIK,
    problem: `Az $ABC$ derékszögű háromszögben $A$-nál derékszög van, a $B$ csúcsnál lévő **külső szög** pedig $150^\\circ$.
a) Hány fokosak az $ABC$ háromszög hegyesszögei?
b) Ha a $BC$ átfogó hossza $16\\text{ cm}$, milyen hosszú az $AC$ befogó?`,
    steps: [
      {
        text: `**a)** A $B$ csúcsnál lévő belső szög a $150^\\circ$-os külső szög mellékszöge:
$$
\\beta = 180^\\circ - 150^\\circ = \\mathbf{30^\\circ}.
$$
Mivel a háromszög derékszögű ($\\alpha = 90^\\circ$), a $C$ csúcsnál lévő hegyesszög:
$$
\\gamma = 90^\\circ - 30^\\circ = \\mathbf{60^\\circ}.
$$`,
      },
      {
        text: `**b)** Az $ABC$ háromszög egy $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os (fél szabályos) háromszög. Az $AC$ befogó éppen a $B$ csúcsnál lévő **$30^\\circ$-os szöggel szemben** fekszik, ezért pontosan az átfogó fele:
$$
AC = \\frac{BC}{2} = \\frac{16\\text{ cm}}{2} = \\mathbf{8\\text{ cm}}.
$$`,
      },
    ],
    answer: `a) $\\beta = 30^\\circ$ és $\\gamma = 60^\\circ$; b) $AC = \\mathbf{8\\text{ cm}}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Összetett ábrán a négyszögeket is beleszámolja a háromszögek közé',
    levels: NEGYEDIK,
    wrong: `„A kétszintes háromszögben alul is van $2$ kis alakzat, azokat is hozzáadom a háromszögekhez!”`,
    why: `A vízszintes elválasztó vonal alatti kis daraboknak **$4$ oldala** van (alul, felül, balra és jobbra), tehát azok **négyszögek**, nem háromszögek!`,
    right: `Minden összeillesztett vagy kis darabnál számold meg a keretező egyenes oldalakat: csak az a háromszög, amelynek pontosan **$3$ oldala** van!`,
  },
  {
    type: 'mistake',
    title: 'Derékszögű háromszögben elfelejti levonni a 90°-os szöget',
    levels: HATODIK,
    wrong: `„Egy derékszögű háromszög egyik hegyesszöge $35^\\circ$, akkor a másik $180^\\circ - 35^\\circ = 145^\\circ$.”`,
    why: `A $180^\\circ$-ban benne van a **$90^\\circ$-os derékszög** is! Ha azt nem vonod le, tompaszöget kapsz — pedig derékszögű háromszögben a másik két szög mindig hegyesszög.`,
    right: `Derékszögű háromszögben a két hegyesszög összege **$90^\\circ$**, így a másik hegyesszög $90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a külső szöget a külső visszahajló szöggel (8. oszt.)',
    levels: NYOLCADIK,
    wrong: `„Ha a belső szög $60^\\circ$, akkor a külső szög $360^\\circ - 60^\\circ = 300^\\circ$.”`,
    why: `A sokszög külső szöge **NEM** a teljes szögre ($360^\\circ$-ra) kiegészítő homorú szög, hanem az oldal meghosszabbításával keletkező **mellékszög**!`,
    right: `A külső szög és a mellette lévő belső szög összege mindig **$180^\\circ$** (így $60^\\circ$ mellett a külső szög $180^\\circ - 60^\\circ = 120^\\circ$).`,
  },
  {
    type: 'mistake',
    title: 'Háromszög-egyenlőtlenségnél elégnek hiszi a „kisebb vagy egyenlő”-t',
    levels: NYOLCADIK,
    wrong: `„A $3\\text{ cm}$, $5\\text{ cm}$ és $8\\text{ cm}$ oldalakból lehet háromszög, mert $3 + 5 = 8$.”`,
    why: `Ha a két rövidebb oldal összege **pontosan egyenlő** a leghosszabbal, akkor a két rövid pálcika éppen ráfekszik a hosszúra, és lapos egyenessé lapul — **nincs belseje**, nem háromszög!`,
    right: `Mindig **szigorúan nagyobb** kell hogy legyen: $a + b > c$! Például $3, 5, 7$ már jó ($3 + 5 = 8 > 7$).`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a végén a három szöget összeadással!',
    levels: FELSO,
    body: `Bármilyen szögszámításos feladat végén adj össze gyorsan minden kiszámolt belső szöget! Ha pontosan **$180^\\circ$**-ot kapsz, biztos lehetsz benne, hogy a számolásod egybevág a háromszög alaptörvényével.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Háromszögek számlálása és fajtáik felismerése (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Az ábrán egy nagy háromszög belsejében az oldalak középpontjait összekötve egy fejjel lefelé álló kis háromszöget rajzoltunk be. A nagy háromszög mindhárom oldala egyforma hosszú, és a belső vonalak $4$ egyforma kis háromszögre osztják fel.
a) Összesen **hány háromszög** látható az ábrán?
b) Nevezd meg az oldalai alapján a nagy háromszöget! Ha a középső kis háromszög egyik sarkában sincs derékszög, hanem mindegyik kisebb annál, milyen háromszög a szögei szerint?`,
    figure: (
      <TriangleCountingFigure
        variant="mid-triangle"
        title="Négy kis háromszögre felosztott nagy háromszög"
        maxWidth={310}
      />
    ),
    steps: [
      {
        text: `**a)** Számoljuk meg méret szerint:
- **$1$ részes** kis háromszögek: $3$ a sarkokban + $1$ középen (fejjel lefelé) = **$4$ db**.
- **$2$ vagy $3$ részes:** bármely két vagy három szomszédos kis háromszög együtt négyszöget vagy ötszöget ad ki, **nem** háromszöget ($0$ db).
- **$4$ részes (a teljes nagy háromszög):** **$1$ db**.
Összesen: $4 + 1 = \\mathbf{5}$ háromszög.`,
      },
      {
        text: `**b)** A nagy háromszög mindhárom oldala egyforma hosszú, tehát **egyenlő oldalú háromszög**.
A kis háromszög mindhárom szöge kisebb a derékszögnél, tehát **hegyesszögű háromszög**.`,
      },
    ],
    answer: `a) **$5$ háromszög**; b) a nagy **egyenlő oldalú**, a kis háromszög **hegyesszögű**.`,
    scoring: [
      `a) 2 pont: 1 pont a 4 kis + 1 nagy háromszög felismeréséért, 1 pont a pontos összegért (5 háromszög).`,
      `b) 3 pont: 1 pont az egyenlő oldalú megnevezésért, 2 pont a hegyesszögű megnevezés helyes indoklásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Egyenlő szárú és derékszögű háromszög szögei (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `a) Egy egyenlő szárú háromszög szárszöge $116^\\circ$. Hány fokosak az alapon fekvő szögei?
b) Egy másik háromszög egyik szöge derékszög, a másik szöge pedig pontosan kétszerese a harmadik szögnek. Hány fokos a két hegyesszög?`,
    steps: [
      {
        text: `**a)** A két alapszög összege: $180^\\circ - 116^\\circ = 64^\\circ$.
Mivel a két alapszög egyenlő, egyenként: $64^\\circ : 2 = \\mathbf{32^\\circ}$.`,
      },
      {
        text: `**b)** A derékszögű háromszög két hegyesszögének összege $90^\\circ$.
Ha a kisebbik hegyesszög $1$ rész, akkor a kétszerese $2$ rész — együtt $1 + 2 = 3$ egyenlő rész ad ki $90^\\circ$-ot!
- Kisebb hegyesszög: $90^\\circ : 3 = \\mathbf{30^\\circ}$.
- Nagyobb hegyesszög: $2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$.`,
      },
    ],
    answer: `a) **$32^\\circ$ és $32^\\circ$**; b) **$30^\\circ$ és $60^\\circ$**.`,
    scoring: [
      `a) 2 pont: 1 pont az alapszögek összegének kiszámításáért (64°), 1 pont az alapszögért (32°).`,
      `b) 3 pont: 1 pont a két hegyesszög összegének felírásáért (90°), 1 pont a 3 egyenlő rész felismeréséért, 1 pont a két szög megadásáért (30° és 60°).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Külső szögek, oldalhosszak és fél szabályos háromszög (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Az $ABC$ háromszög $A$ csúcsánál lévő külső szög $135^\\circ$, a $B$ csúcsánál lévő belső szög pedig $65^\\circ$. Hány fokos a háromszög mindhárom belső szöge, és melyik oldala a leghosszabb?
b) Egy derékszögű háromszög két hegyesszöge $30^\\circ$ és $60^\\circ$. Ha a rövidebb befogója $7{,}5\\text{ cm}$, mekkora az átfogója?`,
    steps: [
      {
        text: `**a)** Az $A$ csúcsnál lévő belső szög a külső szög mellékszöge:
$$
\\alpha = 180^\\circ - 135^\\circ = \\mathbf{45^\\circ}.
$$
A $C$ csúcsnál lévő belső szög (akár külsőszög-tétellel: $135^\\circ - 65^\\circ$, akár $180^\\circ - 45^\\circ - 65^\\circ$):
$$
\\gamma = \\mathbf{70^\\circ}.
$$
Mivel a legnagyobb belső szög a $\\gamma = 70^\\circ$ (a $C$ csúcsnál), a leghosszabb oldal az ezzel szemközti **$AB$ oldal**.`,
      },
      {
        text: `**b)** A $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszögben a rövidebb befogó a $30^\\circ$-os szöggel szemben fekszik, és pontosan **fele** az átfogónak.
Így az átfogó:
$$
c = 2 \\cdot 7{,}5\\text{ cm} = \\mathbf{15\\text{ cm}}.
$$`,
      },
    ],
    answer: `a) $\\alpha = 45^\\circ,\\ \\beta = 65^\\circ,\\ \\gamma = 70^\\circ$, leghosszabb oldal az **$AB$**; b) az átfogó **$15\\text{ cm}$**.`,
    scoring: [
      `a) 4 pont: 1 pont α = 45°-ért, 1 pont γ = 70°-ért, 2 pont a leghosszabb oldal (AB) helyes indoklásáért (nagyobb szöggel szemben nagyobb oldal).`,
      `b) 2 pont: 1 pont a 30°–60°–90°-os tulajdonság felismeréséért, 1 pont az átfogó kiszámításáért (15 cm).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    levels: NEGYEDIK,
    body: `Ha szeretnéd átismételni a háromszögek felismerését, fajtáit vagy az összeszámlálás lépéseit, térj vissza a Tananyag fülre.`,
  },
  {
    type: 'link',
    target: 'theory',
    levels: HATODIK,
    body: `Ha szeretnéd átismételni a háromszögek osztályozását vagy a belső szögek $180^\\circ$-os összegét, térj vissza a Tananyag fülre.`,
  },
  {
    type: 'link',
    target: 'theory',
    levels: NYOLCADIK,
    body: `Ha szeretnéd átismételni a háromszögek osztályozását, a belső/külső szögeket vagy a háromszög-egyenlőtlenséget, térj vissza a Tananyag fülre.`,
  },
];
