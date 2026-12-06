import type { ExamType, LessonBlock } from '../../../types';
import {
  BarChartFigure,
  LineChartFigure,
  MisleadingChartPair,
  PictogramFigure,
  PieChartFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 11.2 Diagramok olvasása és készítése – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 */
export const diagramokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a diagramos feladatoknál (gyakran az 5. feladatként) **képdiagramot** és **oszlopdiagramot** kell leolvasni, összehasonlítani („mennyivel több?”, „összesen hány?”), vagy egy **hiányzó oszlopot** kiegészíteni táblázat alapján.`,
    typicalTasks: [
      'Képdiagram leolvasása jelmagyarázattal és fél ikonnal.',
      'Oszlopdiagramról az egyes kategóriák, az összeg és a különbség megállapítása.',
      'Hiányzó oszlop értékének kiszámítása az összlétszámból.',
      'Csoportosított oszlopdiagram leolvasása (pl. fiúk és lányok).',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok írásbelijén a 2. feladat gyakran tartalmaz **oszlop-**, **vonal-** vagy **kördiagramot** táblázattal összekapcsolva. Kiemelt figyelem: a **legnagyobb változás** (növekedés/csökkenés) felismerése és a kördiagram **egyszerű törtrészei** ($\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{5}$).`,
    typicalTasks: [
      'Vonaldiagramról a legnagyobb napi növekedés vagy csökkenés leolvasása.',
      'Halmozott és csoportosított oszlopdiagram értékeinek kiszámítása.',
      'Kördiagram körcikkeiből darabszámok kiszámítása egyszerű törtrészekkel.',
      'Hiányos táblázat és oszlopdiagram kölcsönös kiegészítése.',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a 4. feladat rendszeresen vizsgálja a **kördiagram középponti szögeit és százalékait** ($360^\\circ = 100\\%$), a **vonal- és halmozott oszlopdiagramok** értelmezését, két diagram összevetését, valamint a **csonkított tengelyű, félrevezető diagramok** leleplezését.`,
    typicalTasks: [
      'Középponti szög kiszámítása darabszámból vagy százalékból, és vissza ($1\\% = 3{,}6^\\circ$).',
      'Két különböző létszámú kördiagram vagy táblázat összevetése.',
      'Vonaldiagramon trendek, legnagyobb növekedés és átlag vizsgálata.',
      'Csonkított $y$-tengelyes oszlopdiagram állításainak igaz/hamis ellenőrzése.',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },

  {
    type: 'example',
    title: 'Képdiagram leolvasása fél ikonnal',
    difficulty: 1,
    basedOn: 'Képdiagram (piktogram): amikor egy jel több darabot ér',
    levels: NEGYEDIK,
    problem: `Az alábbi képdiagram azt mutatja, hány kg almát szedtek az osztályok a szüreten.
a) Hány kg almát szedett a 4.b osztály?
b) Mennyivel több almát szedett a 4.c, mint a 4.a?
c) Hány kg almát szedett a három osztály összesen?`,
    figure: (
      <PictogramFigure
        title="Almaszüret eredményei"
        icon="apple"
        rows={[
          { label: '4.a', count: 3 },
          { label: '4.b', count: 4.5 },
          { label: '4.c', count: 5 },
        ]}
        legendText="8 kg alma"
      />
    ),
    steps: [
      { text: `**Jelmagyarázat:** $1$ egész alma $= 8\\text{ kg}$, tehát $1$ fél alma $= 8 : 2 = 4\\text{ kg}$.` },
      { text: `**a) 4.b osztály:** $4$ egész és $1$ fél alma: $4 \\cdot 8 + 4 = 32 + 4 = 36\\text{ kg}$.` },
      { text: `**b) 4.c és 4.a különbsége:** a 4.c sorában $5$ alma ($5 \\cdot 8 = 40\\text{ kg}$), a 4.a sorában $3$ alma ($3 \\cdot 8 = 24\\text{ kg}$) van. A különbség: $40 - 24 = 16\\text{ kg}$ (vagy $2$ egész alma $= 2 \\cdot 8 = 16\\text{ kg}$).` },
      { text: `**c) Összesen:** $24 + 36 + 40 = 100\\text{ kg}$.` },
    ],
    answer: `a) $36\\text{ kg}$; b) $16\\text{ kg}$-mal több; c) $100\\text{ kg}$.`,
  },

  {
    type: 'example',
    title: 'Oszlopdiagram leolvasása köztes értékekkel',
    difficulty: 1,
    basedOn: 'Oszlop- és sávdiagram olvasása és készítése',
    levels: NEGYEDIK,
    problem: `Az oszlopdiagram egy állatmenhely kutyáinak számát mutatja négy hónapban.
a) Hány kutya volt a menhelyen februárban?
b) Melyik hónapban volt a legtöbb, és melyikben a legkevesebb kutya?
c) Mennyi a legtöbb és a legkevesebb havi létszám különbsége?`,
    figure: (
      <BarChartFigure
        title="Kutyák száma a menhelyen"
        yLabel="Darabszám (db)"
        categories={['Jan.', 'Febr.', 'Márc.', 'Ápr.']}
        series={[{ name: 'Kutyák', values: [16, 22, 18, 12] }]}
        yMax={24}
        yStep={4}
      />
    ),
    steps: [
      { text: `**Skála ellenőrzése:** a rácsvonalak $4$-esével haladnak ($0, 4, 8, 12, 16, 20, 24$), így egy fél rácsköz $2$-t ér.` },
      { text: `**a) Február:** az oszlop teteje pontosan a $20$ és $24$ félútján áll, tehát $20 + 2 = 22$ kutya volt.` },
      { text: `**b) Szélsőértékek:** a legmagasabb oszlop a **februári** ($22$), a legalacsonyabb az **áprilisi** ($12$).` },
      { text: `**c) Különbség:** $22 - 12 = 10$ kutya.` },
    ],
    answer: `a) $22$ kutya; b) legtöbb: február, legkevesebb: április; c) $10$ kutya.`,
  },

  {
    type: 'example',
    title: 'Vonaldiagram alapvető leolvasása és a legnagyobb ugrás',
    difficulty: 1,
    basedOn: 'Vonaldiagram: változások és trendek',
    levels: FELSO,
    problem: `Az alábbi vonaldiagram egy kiállítás napi látogatószámát mutatja hétfőtől szombatig (főben).
a) Hányan látogatták meg a kiállítást csütörtökön?
b) Melyik két egymást követő nap között volt a **legnagyobb növekedés**, és mekkora volt ez?
c) Melyik napok között csökkent a látogatószám?`,
    figure: (
      <LineChartFigure
        title="Kiállítás napi látogatószáma"
        yLabel="Látogatók (fő)"
        xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek', 'Szomb.']}
        series={[{ name: 'Látogatók', color: '#059669', values: [40, 55, 50, 75, 85, 95] }]}
        yMin={0}
        yMax={100}
        yStep={20}
      />
    ),
    steps: [
      { text: `**Értékek leolvasása:** a rácsköz $20$ fő, a negyed rácsköz $5$ fő. A napi értékek sorban: Hétfő $40$, Kedd $55$, Szerda $50$, Csütörtök $75$, Péntek $85$, Szombat $95$.` },
      { text: `**a)** Csütörtökön **$75$ fő** látogatta meg a kiállítást.` },
      { text: `**b) Napi változások:** H→K: $+15$; K→Sz: $-5$; Sz→Cs: **$+25$**; Cs→P: $+10$; P→Szo: $+10$. A legnagyobb növekedés **szerdáról csütörtökre** történt, **$25$ fővel**.` },
      { text: `**c)** Csak egyetlen lefelé tartó szakasz van: **keddről szerdára** csökkent ($55$-ről $50$-re, vagyis $5$ fővel).` },
    ],
    answer: `a) $75$ fő; b) szerdáról csütörtökre ($+25$ fő); c) keddről szerdára.`,
  },

  {
    type: 'example',
    title: 'Kördiagram egyszerű törtrészekkel',
    difficulty: 1,
    basedOn: 'Kördiagram törtrészekkel: fél, negyed, nyolcad, ötöd',
    levels: FELSO,
    problem: `Egy $40$ fős sporttáborban megkérdezték a gyerekeket, melyik a kedvenc gyümölcsük. A kördiagramon az eper fél kör, a málna negyed kör, a barack nyolcad kör, a többi a dinnye.
a) A kör mekkora törtrésze a dinnye?
b) Hány gyerek választotta az egyes gyümölcsöket?`,
    figure: (
      <PieChartFigure
        title="Kedvenc gyümölcsök (40 fő)"
        slices={[
          { label: 'Eper', value: 20, color: '#e11d48', displayText: '1/2' },
          { label: 'Málna', value: 10, color: '#7c3aed', displayText: '1/4' },
          { label: 'Barack', value: 5, color: '#d97706', displayText: '1/8' },
          { label: 'Dinnye', value: 5, color: '#059669', displayText: '?' },
        ]}
        totalNote="Összesen: 40 fő"
      />
    ),
    steps: [
      { text: `**a) A dinnye törtrésze:** az egész kör $1$. Vonjuk ki a többi részt közös nevezővel ($8$):
$$1 - \\frac{1}{2} - \\frac{1}{4} - \\frac{1}{8} = \\frac{8}{8} - \\frac{4}{8} - \\frac{2}{8} - \\frac{1}{8} = \\frac{1}{8}.$$` },
      { text: `**b) Létszámok ($40$ főből):**
- Eper: $40 \\cdot \\frac{1}{2} = 20$ fő
- Málna: $40 \\cdot \\frac{1}{4} = 10$ fő
- Barack: $40 \\cdot \\frac{1}{8} = 5$ fő
- Dinnye: $40 \\cdot \\frac{1}{8} = 5$ fő` },
      { text: `**Ellenőrzés:** $20 + 10 + 5 + 5 = 40$ fő. ✓` },
    ],
    answer: `a) $\\frac{1}{8}$; b) eper $20$, málna $10$, barack $5$, dinnye $5$ fő.`,
  },

  {
    type: 'example',
    title: 'Kördiagram: középponti szög kiszámítása százalékból és darabszámból',
    difficulty: 1,
    basedOn: 'Kördiagram középponti szögekkel és százalékokkal',
    levels: NYOLCADIK,
    problem: `Egy iskolai felmérésben $180$ diák szavazott kedvenc évszakára:
- Nyár: $72$ fő, Tavasz: $45$ fő, Ősz: $36$ fő, Tél: $27$ fő.
a) Hány fokos középponti szög tartozik az egyes évszakokhoz?
b) Hány százalék szavazott a nyárra?`,
    steps: [
      { text: `**1 fő hány fokot ér?** Összesen $180$ fő van, a teljes kör $360^\\circ$, ezért $1\\text{ fő} = 360^\\circ : 180 = 2^\\circ$!` },
      { text: `**a) Középponti szögek:**
- Nyár: $72 \\cdot 2^\\circ = 144^\\circ$
- Tavasz: $45 \\cdot 2^\\circ = 90^\\circ$
- Ősz: $36 \\cdot 2^\\circ = 72^\\circ$
- Tél: $27 \\cdot 2^\\circ = 54^\\circ$
Ellenőrzés: $144^\\circ + 90^\\circ + 72^\\circ + 54^\\circ = 360^\\circ$. ✓` },
      { text: `**b) Nyár százaléka:** $\\dfrac{72}{180} = \\dfrac{2}{5} = 0{,}4 = 40\\%$ (vagy a szögből: $144^\\circ : 3{,}6^\\circ = 40\\%$).` },
    ],
    answer: `a) Nyár $144^\\circ$, tavasz $90^\\circ$, ősz $72^\\circ$, tél $54^\\circ$; b) $40\\%$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ─────────────────────────
  { type: 'section', title: 'Közepes feladatok' },

  {
    type: 'example',
    title: 'Hiányzó oszlop pótlása táblázat és összesen adat alapján',
    difficulty: 2,
    basedOn: 'Diagram és táblázat oda-vissza átírása',
    levels: NEGYEDIK,
    problem: `Az osztálykirándulás előtt a gyerekek szavaztak, mit kérnek uzsonnára. Összesen **$36$ gyerek** szavazott (mindenki pontosan egyszer), de a sajtos pogácsa oszlopa lemaradt a diagramról!
a) Hányan választották a sajtos pogácsát?
b) Melyik uzsonna kapta a legtöbb szavazatot, és mennyivel többet, mint a legkevesebbet kapó?`,
    figure: (
      <BarChartFigure
        title="Uzsonna-szavazás (összesen 36 fő)"
        yLabel="Szavazatok (fő)"
        categories={['Szendvics', 'Kifli', 'Pogácsa', 'Kalács']}
        series={[{ name: 'Szavazatok', values: [12, 8, null, 6] }]}
        yMax={16}
        yStep={4}
      />
    ),
    steps: [
      { text: `**Ismert oszlopok leolvasása:** Szendvics $= 12$, Kifli $= 8$, Kalács $= 6$ (pontosan a $4$ és $8$ felénél).` },
      { text: `**a) Hiányzó oszlop (Pogácsa):** az ismert szavazatok összege $12 + 8 + 6 = 26$. A maradék: $36 - 26 = 10$ fő.` },
      { text: `**b) Legtöbb és legkevesebb:** a legtöbb a Szendvics ($12$), a legkevesebb a Kalács ($6$). A különbség: $12 - 6 = 6$ szavazat.` },
    ],
    answer: `a) $10$ fő választotta a pogácsát; b) a szendvics kapta a legtöbbet, $6$-tal többet, mint a kalács.`,
  },

  {
    type: 'example',
    title: 'Csoportosított oszlopdiagram: fiúk és lányok összehasonlítása',
    difficulty: 2,
    basedOn: 'Csoportosított és halmozott oszlopdiagram',
    levels: NEGYEDIK,
    problem: `A csoportosított oszlopdiagram azt mutatja, hány fiú és hány lány jár a 4. évfolyam három szakkörére.
a) Melyik szakkörre jár **összesen** a legtöbb tanuló?
b) Melyik szakkörön a legnagyobb a **különbség** a fiúk és a lányok száma között?
c) Hány lány jár összesen a három szakkörre?`,
    figure: (
      <BarChartFigure
        title="Szakköri létszámok a 4. évfolyamon"
        yLabel="Létszám (fő)"
        categories={['Kosár', 'Énekkar', 'Sakkszakkör']}
        series={[
          { name: 'Fiúk', color: '#4f46e5', values: [14, 6, 12] },
          { name: 'Lányok', color: '#e11d48', values: [10, 16, 8] },
        ]}
        mode="grouped"
        yMax={18}
        yStep={4}
      />
    ),
    steps: [
      { text: `**Értékek leolvasása:**
- Kosár: $14$ fiú, $10$ lány $\\implies$ összesen $24$ fő, különbség $4$ fő.
- Énekkar: $6$ fiú, $16$ lány $\\implies$ összesen $22$ fő, különbség $10$ fő.
- Sakkszakkör: $12$ fiú, $8$ lány $\\implies$ összesen $20$ fő, különbség $4$ fő.` },
      { text: `**a)** Összesen a **Kosár** szakkörre járnak a legtöbben ($24$ fő).` },
      { text: `**b)** A fiúk és lányok közötti különbség az **Énekkaron** a legnagyobb ($16 - 6 = 10$ fő).` },
      { text: `**c)** Összes lány: $10 + 16 + 8 = 34$ fő.` },
    ],
    answer: `a) Kosár ($24$ fő); b) Énekkar ($10$ fő különbség); c) $34$ lány.`,
  },

  {
    type: 'example',
    title: 'Halmozott oszlopdiagram olvasása (alsó és felső réteg)',
    difficulty: 2,
    basedOn: 'Csoportosított és halmozott oszlopdiagram',
    levels: FELSO,
    problem: `Az iskola büféjében három napon eladott szendvicseket (sonkás és sajtos) halmozott oszlopdiagram mutatja.
a) Hány **sajtos** szendvicset adtak el kedden?
b) Melyik napon adtak el a legtöbb **sajtos** szendvicset?
c) A három napon összesen hány szendvics fogyott?`,
    figure: (
      <BarChartFigure
        title="Eladott szendvicsek a büfében"
        yLabel="Darabszám (db)"
        categories={['Hétfő', 'Kedd', 'Szerda']}
        series={[
          { name: 'Sonkás', color: '#4f46e5', values: [20, 15, 25] },
          { name: 'Sajtos', color: '#d97706', values: [15, 25, 10] },
        ]}
        mode="stacked"
        yMax={45}
        yStep={5}
      />
    ),
    steps: [
      { text: `**Fontos szabály:** halmozott diagramon az alsó (kék) sáv $0$-ról indul, a felső (sárga) sáv értéke pedig a **teljes oszlop mínusz az alsó sáv**!` },
      { text: `**Napok lebontása:**
- Hétfő: sonkás $= 20$, összesen $= 35 \\implies$ sajtos $= 35 - 20 = 15$ db.
- Kedd: sonkás $= 15$, összesen $= 40 \\implies$ sajtos $= 40 - 15 = 25$ db.
- Szerda: sonkás $= 25$, összesen $= 35 \\implies$ sajtos $= 35 - 25 = 10$ db.` },
      { text: `**a)** Kedden **$25$ db** sajtos szendvics fogyott.` },
      { text: `**b)** A legtöbb sajtos szendvicset **kedden** adták el ($25$ db).` },
      { text: `**c)** Összesen: $35 + 40 + 35 = 110$ db szendvics.` },
    ],
    answer: `a) $25$ db; b) kedden; c) $110$ db.`,
  },

  {
    type: 'example',
    title: 'Képdiagram és táblázat: fordított feladat (ikon értékének megkeresése)',
    difficulty: 2,
    basedOn: 'Képdiagram (piktogram): amikor egy jel több darabot ér',
    levels: HATODIK,
    problem: `Egy erdészeti akcióban 4 osztály ültetett fákat. A képdiagram jelmagyarázata elmosódott, de a táblázatból tudjuk, hogy a 6.a osztály **$30$ fát** ültetett.
a) Hány fát jelent egy egész fa ikon?
b) Hány fát ültetett a 6.b és a 6.c osztály együtt?`,
    figure: (
      <PictogramFigure
        title="Faültetés (hiányos jelmagyarázattal)"
        icon="tree"
        rows={[
          { label: '6.a', count: 2.5 },
          { label: '6.b', count: 4 },
          { label: '6.c', count: 3.5 },
        ]}
        legendText="? db fa"
      />
    ),
    steps: [
      { text: `**a) Egy ikon értéke:** a 6.a sorában $2{,}5$ fa ikon látszik (kettő egész és egy fél, azaz $5$ fél ikon), és ez $30$ fát jelent.
$$1\\text{ fél ikon} = 30 : 5 = 6\\text{ fa} \\implies 1\\text{ egész ikon} = 2 \\cdot 6 = 12\\text{ fa}.$$
(Röviden: $30 : 2{,}5 = 12$.)` },
      { text: `**b) 6.b és 6.c együtt:** a 6.b sorában $4$, a 6.c sorában $3{,}5$ ikon van, vagyis együtt $4 + 3{,}5 = 7{,}5$ ikon.
$$7{,}5 \\cdot 12 = 7 \\cdot 12 + 6 = 84 + 6 = 90\\text{ fa}.$$` },
    ],
    answer: `a) $12$ fa; b) $90$ fa (6.b: $48$, 6.c: $42$).`,
  },

  {
    type: 'example',
    title: 'Kördiagram: középponti szögből létszám és hiányzó körcikk',
    difficulty: 2,
    basedOn: 'Kördiagram középponti szögekkel és százalékokkal',
    levels: NYOLCADIK,
    problem: `Egy $240$ fős táborban a programválasztást kördiagram mutatja. A túrázás körcikke $135^\\circ$, az úszásé $90^\\circ$, a kézműveskedésé $75^\\circ$, a maradék a társasjáték.
a) Hány fokos a társasjáték körcikke?
b) Hány diák választotta a túrázást és hányan a társasjátékot?`,
    figure: (
      <PieChartFigure
        title="Tábori programválasztás (240 fő)"
        slices={[
          { label: 'Túrázás', value: 135, color: '#059669', displayText: '135°' },
          { label: 'Úszás', value: 90, color: '#0284c7', displayText: '90°' },
          { label: 'Kézműves', value: 75, color: '#d97706', displayText: '75°' },
          { label: 'Társasjáték', value: 60, color: '#7c3aed', displayText: '?' },
        ]}
        totalNote="Összesen: 240 fő"
      />
    ),
    steps: [
      { text: `**a) Hiányzó középponti szög:** a teljes kör $360^\\circ$:
$$360^\\circ - (135^\\circ + 90^\\circ + 75^\\circ) = 360^\\circ - 300^\\circ = 60^\\circ.$$` },
      { text: `**b) Létszámok kiszámítása:** használjuk a $\\text{rész} = \\frac{\\alpha}{360^\\circ} \\cdot 240$ képletet (vagy egyszerűsítsünk: $\\frac{240}{360} = \\frac{2}{3}$ fő/fok!):
- Túrázás ($135^\\circ$): $135 \\cdot \\frac{2}{3} = 45 \\cdot 2 = 90$ fő.
- Társasjáték ($60^\\circ$): $\\frac{60^\\circ}{360^\\circ} \\cdot 240 = \\frac{1}{6} \\cdot 240 = 40$ fő.` },
      { text: `**Ellenőrzés:** Úszás $= 60$, Kézműves $= 50$; összesen $90 + 60 + 50 + 40 = 240$ fő. ✓` },
    ],
    answer: `a) $60^\\circ$; b) túrázás $90$ fő, társasjáték $40$ fő.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ───────────────────────────
  { type: 'section', title: 'Nehéz, összetett feladatok' },

  {
    type: 'example',
    title: 'Két sorozatos vonaldiagram összehasonlítása',
    difficulty: 3,
    basedOn: 'Vonaldiagram: változások és trendek',
    levels: FELSO,
    problem: `A vonaldiagram két fagylaltozó (Jeges és Édes) napi eladásait mutatja hétfőtől péntekig (gombócban).
a) Melyik napon volt a legnagyobb a különbség a két fagylaltozó eladásai között, és mekkora?
b) Melyik napon adott el **többet** az Édes, mint a Jeges?
c) Melyik fagylaltozó adott el többet az 5 nap alatt összesen, és mennyivel?`,
    figure: (
      <LineChartFigure
        title="Napi fagylalteladás (gombóc)"
        yLabel="Gombóc (db)"
        xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
        series={[
          { name: 'Jeges', color: '#4f46e5', values: [60, 80, 70, 90, 110] },
          { name: 'Édes', color: '#e11d48', values: [50, 65, 85, 80, 100], dashed: true },
        ]}
        yMin={40}
        yMax={120}
        yStep={20}
        showValues
      />
    ),
    steps: [
      { text: `**a) Napi különbségek (Jeges $-$ Édes):**
- Hétfő: $|60 - 50| = 10$
- Kedd: $|80 - 65| = 15$
- Szerda: $|70 - 85| = 15$
- Csütörtök: $|90 - 80| = 10$
- Péntek: $|110 - 100| = 10$
A legnagyobb különbség **kedden és szerdán** volt ($15$ gombóc).` },
      { text: `**b)** A piros szaggatott vonal (Édes) csak **szerdán** van a kék vonal (Jeges) fölött ($85 > 70$).` },
      { text: `**c) Összes eladás:**
- Jeges: $60 + 80 + 70 + 90 + 110 = 410$ gombóc.
- Édes: $50 + 65 + 85 + 80 + 100 = 380$ gombóc.
A Jeges **$30$ gombóccal** többet adott el.` },
    ],
    answer: `a) Kedden és szerdán ($15$ gombóc); b) szerdán; c) a Jeges, $30$ gombóccal többet.`,
  },

  {
    type: 'example',
    title: 'Két hiányzó oszlop meghatározása összefüggéssel',
    difficulty: 3,
    basedOn: 'Diagram és táblázat oda-vissza átírása',
    levels: NEGYEDIK,
    problem: `Egy $48$ fős táborban négy színű csapat van: Piros, Kék, Zöld és Sárga. A diagramon a Piros ($14$ fő) és a Kék ($10$ fő) oszlopa látható, a Zöld és a Sárga hiányzik. Annyit tudunk még, hogy a **Zöld csapatban $6$-tal többen** vannak, mint a Sárgában. Hányan vannak a Zöld és hányan a Sárga csapatban?`,
    figure: (
      <BarChartFigure
        title="Csapatlétszámok (összesen 48 fő)"
        yLabel="Létszám (fő)"
        categories={['Piros', 'Kék', 'Zöld', 'Sárga']}
        series={[{ name: 'Létszám', values: [14, 10, null, null] }]}
        yMax={18}
        yStep={2}
      />
    ),
    steps: [
      { text: `**1. lépés (maradék létszám):** A Piros és a Kék csapat együtt $14 + 10 = 24$ fő. Így a Zöld és a Sárga csapatban együtt $48 - 24 = 24$ fő van.` },
      { text: `**2. lépés (összeg és különbség):** Két szám összege $24$, a különbsége $6$. Ha elvesszük a $6$ fős többletet, a két egyenlő rész együtt $24 - 6 = 18$ fő.` },
      { text: `**3. lépés:** A kisebb (Sárga) csapat: $18 : 2 = 9$ fő. A nagyobb (Zöld) csapat: $9 + 6 = 15$ fő.` },
      { text: `**Ellenőrzés:** $14 + 10 + 15 + 9 = 48$ fő, és $15 - 9 = 6$. ✓` },
    ],
    answer: `A Zöld csapatban $15$ fő, a Sárga csapatban $9$ fő van.`,
  },

  {
    type: 'example',
    title: 'Két eltérő létszámú kördiagram összevetése',
    difficulty: 3,
    basedOn: 'Kördiagram középponti szögekkel és százalékokkal',
    levels: NYOLCADIK,
    problem: `A Petőfi iskolában $300$ tanulóból a sportolók körcikke $144^\\circ$-os. A Kossuth iskolában $450$ tanulóból a sportolók körcikke $108^\\circ$-os.
a) Melyik iskolában **nagyobb a sportolók aránya** (százaléka)?
b) Melyik iskolában **sportolnak többen** (főben), és mennyivel?`,
    steps: [
      { text: `**a) Százalékos arány ($1\\% = 3{,}6^\\circ$):**
- Petőfi: $144^\\circ : 3{,}6^\\circ = 40\\%$.
- Kossuth: $108^\\circ : 3{,}6^\\circ = 30\\%$.
Tehát a **Petőfi** iskolában nagyobb a sportolók aránya ($40\\% > 30\\%$).` },
      { text: `**b) Konkrét létszám:**
- Petőfi: $300$ fő $40\\%$-a $= 300 \\cdot 0{,}4 = 120$ fő.
- Kossuth: $450$ fő $30\\%$-a $= 450 \\cdot 0{,}3 = 135$ fő.
Hiába kisebb a körcikk szöge és százaléka a Kossuth iskolában, a nagyobb összlétszám miatt ott **$135 - 120 = 15$ fővel többen** sportolnak!` },
    ],
    answer: `a) Petőfi ($40\\%$ vs. $30\\%$); b) Kossuth ($135$ fő vs. $120$ fő, azaz $15$ fővel többen).`,
  },

  {
    type: 'example',
    title: 'Félrevezető, csonkított tengelyű diagram leleplezése',
    difficulty: 3,
    basedOn: 'Félrevezető és csonkított tengelyű diagramok',
    levels: NYOLCADIK,
    problem: `Egy üzletlánc reklámjában a bal oldali oszlopdiagram szerepel a havi vásárlói elégedettségről (pontban). Döntsd el az állításokról, hogy **igazak vagy hamisak**, és indokold!
a) „Márciusban kétszer olyan magas volt az elégedettség, mint januárban.”
b) „Januárról márciusra $4$ ponttal nőtt az elégedettség.”
c) „A bal oldali diagramon a márciusi oszlop valóban kétszer olyan magas, mint a januári.”`,
    figure: (
      <MisleadingChartPair
        title="Vásárlói elégedettség (100 pontos skálán)"
        categories={['Jan.', 'Febr.', 'Márc.']}
        values={[92, 94, 96]}
        truncatedMin={88}
        yMax={98}
        yStepLeft={2}
        yStepRight={25}
        yLabel="Pont"
      />
    ),
    steps: [
      { text: `**Skála vizsgálata:** A bal oldali diagram $y$-tengelye **nem $0$-ról, hanem $88$-ról indul**! A valódi értékek: Január $= 92$, Február $= 94$, Március $= 96$.` },
      { text: `**a) HAMIS:** $96$ nem kétszerese a $92$-nek (a kétszerese $184$ lenne; $96$ alig $4{,}3\\%$-kal több $92$-nél).` },
      { text: `**b) IGAZ:** $96 - 92 = 4$ pont.` },
      { text: `**c) IGAZ:** a csonkított tengelyen a januári oszlop rajzolt magassága $92 - 88 = 4$ egység, a márciusié $96 - 88 = 8$ egység – pontosan kétszerese! Ezért **félrevezető** a bal oldali ábra.` },
    ],
    answer: `a) Hamis; b) Igaz; c) Igaz (ez okozza az optikai csalódást).`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák, amikre figyelj!' },

  {
    type: 'mistake',
    title: 'Képdiagramon a jelmagyarázat figyelmen kívül hagyása',
    wrong: `„A sorban $4$ egész és $1$ fél csillag van, tehát az eredmény $4{,}5$.”`,
    why: `A $4{,}5$ csak az **ikonok száma**, nem a valódi adat! Mindig meg kell szorozni azzal, amennyit $1$ ikon ér.`,
    right: `Ha $1$ csillag $= 10$ pont, akkor $4{,}5$ csillag $= 4 \\cdot 10 + 5 = 45$ pont.`,
  },
  {
    type: 'mistake',
    title: 'A tengelybeosztás (rácsköz) elnézése',
    wrong: `„Az oszlop teteje $1$ osztással van a $20$ fölött, tehát $21$.”`,
    why: `Ha a rácsvonalak $5$-ösével vagy $10$-esével mennek (pl. $0, 10, 20, 30$), akkor egy közbülső osztás nem $1$-et, hanem $5$-öt (vagy $2$-t) ér!`,
    right: `Először számold ki: két szomszédos feliratozott vonal különbségét oszd el a köztük lévő osztások számával.`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Vonaldiagramon a csúcspont és a legnagyobb növekedés összekeverése',
    wrong: `„Pénteken van a legmagasabban a görbe, tehát csütörtökről péntekre nőtt a legtöbbet.”`,
    why: `A csúcspont a **legnagyobb értéket** mutatja. A **legnagyobb növekedés** az a szakasz, ahol két szomszédos pont között a legnagyobb a felfelé ugrás (a legmeredekebb emelkedő).`,
    right: `Írd fel az összes szomszédos különbséget ($y_{\\text{köv}} - y_{\\text{előző}}$), és abból válaszd ki a legnagyobbat!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Kördiagramon a fok és a százalék felcserélése',
    wrong: `„A körcikk $30\\%$-os, tehát a középponti szöge $30^\\circ$.”`,
    why: `A teljes kör nem $100^\\circ$, hanem **$360^\\circ$**! Így $1\\%$ nem $1^\\circ$, hanem **$3{,}6^\\circ$**.`,
    right: `$30\\% = 30 \\cdot 3{,}6^\\circ = 108^\\circ$. Ellenőrzés: $25\\% = 90^\\circ$, a $30\\%$ ennél kicsit nagyobb – a $108^\\circ$ reális!`,
  },

  // ── Felvételi mintafeladatok (pontozással) ────────────────────
  { type: 'section', title: 'Így jöhet a felvételin (pontozott mintafeladatok)' },

  {
    type: 'exam-task',
    title: 'Osztálykönyvtár kölcsönzései – 4. osztályos felvételi mintafeladat',
    points: 5,
    levels: NEGYEDIK,
    problem: `Az alábbi képdiagram azt mutatja, hány mesekönyvet olvasott el négy barát a nyári szünetben. (Jelmagyarázat: $1$ egész könyv $= 4$ db mesekönyv.)
a) Hány mesekönyvet olvasott el **Bence** és hányat **Dóra**?
b) Mennyivel több mesekönyvet olvasott el **Csenge**, mint **Anna**?
c) Ha **Eszter** $10$ mesekönyvet olvasott, hány egész és hány fél könyvikont kellene az ő sorába rajzolni?`,
    figure: (
      <PictogramFigure
        title="Nyáron elolvasott mesekönyvek"
        icon="book"
        rows={[
          { label: 'Anna', count: 3 },
          { label: 'Bence', count: 2.5 },
          { label: 'Csenge', count: 4.5 },
          { label: 'Dóra', count: 4 },
        ]}
        legendText="4 mesekönyv"
      />
    ),
    steps: [
      { text: `**Jelmagyarázat:** $1$ egész ikon $= 4$ könyv, $1$ fél ikon $= 2$ könyv.` },
      { text: `**a)** Bence: $2 \\cdot 4 + 2 = 10$ könyv. Dóra: $4 \\cdot 4 = 16$ könyv.` },
      { text: `**b)** Csenge: $4 \\cdot 4 + 2 = 18$ könyv. Anna: $3 \\cdot 4 = 12$ könyv. Különbség: $18 - 12 = 6$ könyv.` },
      { text: `**c)** Eszter $10$ könyve: $10 = 2 \\cdot 4 + 2$, vagyis **$2$ egész és $1$ fél** könyvikon.` },
    ],
    answer: `a) Bence $10$, Dóra $16$ könyv; b) $6$-tal több; c) $2$ egész és $1$ fél ikon.`,
    scoring: [
      `a) 2 pont: 1 pont Bence ($10$), 1 pont Dóra ($16$) helyes értékéért.`,
      `b) 2 pont: 1 pont Csenge és Anna értékéért ($18$ és $12$), 1 pont a különbségért ($6$).`,
      `c) 1 pont: $2$ egész és $1$ fél ikon helyes megadásáért.`,
    ],
  },

  {
    type: 'exam-task',
    title: 'Heti lépésszám és sportválasztás – 6. osztályos felvételi mintafeladat',
    points: 6,
    levels: HATODIK,
    problem: `a) A vonaldiagram Marci napi lépésszámát mutatja (ezer lépésben) hétfőtől péntekig.
   1. Melyik két egymást követő nap között volt a **legnagyobb csökkenés**, és hány ezer lépéssel csökkent?
   2. Hány ezer lépést tett meg Marci az 5 nap alatt összesen?

b) Marci $32$ fős osztályának kedvenc tantárgyait kördiagramon ábrázolták: a testnevelés a kör **fele**, a matematika a kör **negyede**, a rajz a kör **nyolcada**, a többi a nyelv. Hány diák kedvence a **nyelv**?`,
    figure: (
      <LineChartFigure
        title="Marci napi lépésszáma (ezer lépés)"
        yLabel="Ezer lépés"
        xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
        series={[{ name: 'Lépésszám', color: '#4f46e5', values: [8, 12, 6, 10, 14] }]}
        yMin={0}
        yMax={16}
        yStep={2}
      />
    ),
    steps: [
      { text: `**a) 1. Legnagyobb csökkenés:** a napi értékek $8, 12, 6, 10, 14$ (ezer). Csak keddről szerdára csökkent, $12 - 6 = 6$ ezer lépéssel.` },
      { text: `**a) 2. Összesen:** $8 + 12 + 6 + 10 + 14 = 50$ ezer lépés.` },
      { text: `**b) Kördiagram:** A nyelv törtrésze: $1 - \\frac{1}{2} - \\frac{1}{4} - \\frac{1}{8} = \\frac{1}{8}$. A $32$ fő nyolcada: $32 : 8 = 4$ fő.` },
    ],
    answer: `a) 1. Keddről szerdára ($6$ ezer lépéssel); 2. $50$ ezer lépés. b) $4$ diák.`,
    scoring: [
      `a) 1.: 2 pont (1 pont a kedd–szerda párért, 1 pont a $6$ ezer lépésért).`,
      `a) 2.: 2 pont (1 pont az 5 helyes leolvasásért, 1 pont az $50$ összegért).`,
      `b) 2 pont (1 pont az $\\frac{1}{8}$ törtrészért, 1 pont a $4$ főért).`,
    ],
  },

  {
    type: 'exam-task',
    title: 'Könyvtári kölcsönzések kördiagramja – 8. osztályos felvételi mintafeladat',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy iskolai könyvtárban egy hónap alatt összesen **$360$ könyvet** kölcsönöztek ki, amelyeket műfaj szerint kördiagramon ábrázoltak:
- Regény: $162^\\circ$
- Kaland: $90^\\circ$
- Ismeretterjesztő: $20\\%$
- Képregény: a maradék.

a) Hány fokos középponti szög tartozik az **ismeretterjesztő** könyvekhez, és hány fokos a **képregényekhez**?
b) Hány darab **regényt** és hány darab **képregényt** kölcsönöztek ki?
c) A kölcsönzések hány **százalékát** tették ki a regények?`,
    figure: (
      <PieChartFigure
        title="Könyvkölcsönzések műfaj szerint (360 db)"
        slices={[
          { label: 'Regény', value: 162, color: '#4f46e5', displayText: '162°' },
          { label: 'Kaland', value: 90, color: '#059669', displayText: '90°' },
          { label: 'Ismerett.', value: 72, color: '#d97706', displayText: '20%' },
          { label: 'Képregény', value: 36, color: '#e11d48', displayText: '?' },
        ]}
        totalNote="Összesen: 360 db"
      />
    ),
    steps: [
      { text: `**a) Középponti szögek:**
- Ismeretterjesztő ($20\\%$): $20 \\cdot 3{,}6^\\circ = 72^\\circ$.
- Képregény (maradék): $360^\\circ - (162^\\circ + 90^\\circ + 72^\\circ) = 360^\\circ - 324^\\circ = 36^\\circ$.` },
      { text: `**b) Darabszámok:** Mivel az összes darabszám pontosan $360$ db, itt **$1^\\circ = 1\\text{ könyv}$**!
- Regény: **$162$ db**
- Képregény: **$36$ db**` },
      { text: `**c) Regények százaléka:** $\\dfrac{162}{360} \\cdot 100\\% = 162 : 3{,}6 = 45\\%$.` },
    ],
    answer: `a) Ismeretterjesztő $72^\\circ$, képregény $36^\\circ$; b) $162$ regény, $36$ képregény; c) $45\\%$.`,
    scoring: [
      `a) 2 pont: 1 pont a $72^\\circ$-ért, 1 pont a $36^\\circ$-ért.`,
      `b) 2 pont: 1 pont a $162$ db regényért, 1 pont a $36$ db képregényért.`,
      `c) 2 pont: 1 pont a helyes arány felírásáért, 1 pont a $45\\%$ végeredményért.`,
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: `Ha bármelyik diagramtípusnál (képdiagram, halmozott oszlop, vonaldiagram vagy kördiagram) elbizonytalanodnál, lapozz vissza a Tananyag fülre!`,
  },
];
