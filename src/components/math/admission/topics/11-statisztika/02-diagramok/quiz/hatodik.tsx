import type { PracticeQuizSet } from '../../../../types';
import {
  BarChartFigure,
  LineChartFigure,
  PictogramFigure,
  PieChartFigure,
} from '../figures';

/**
 * 11.2 Diagramok olvasása és készítése – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 */
export const diagramokQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'diag6-e-1',
      question: `Az alábbi képdiagramon $1$ egész könyv $= 6$ elolvasott könyv. Hány könyvet olvasott el a **6.b** osztály?`,
      options: ['$18$', '$21$', '$24$', '$27$'],
      correctAnswer: 1,
      explanation: `A 6.b sorában $3$ egész és $1$ fél könyv látható. $1$ fél könyv $= 3$ db, így $3 \\cdot 6 + 3 = 21$ könyv.`,
      questionTypeBadge: 'Képdiagram',
      figure: (
        <PictogramFigure
          title="Olvasási verseny"
          icon="book"
          rows={[
            { label: '6.a', count: 4 },
            { label: '6.b', count: 3.5 },
            { label: '6.c', count: 4.5 },
          ]}
          legendText="6 elolvasott könyv"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-e-2',
      question: `A vonaldiagram egy hét déli hőmérsékletét mutatja. Melyik napon volt a **legmagasabb** a hőmérséklet?`,
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
      correctAnswer: 2,
      explanation: `A legmagasabb pont **csütörtökön** van ($22\\,^\\circ\\text{C}$).`,
      questionTypeBadge: 'Vonaldiagram',
      figure: (
        <LineChartFigure
          title="Déli hőmérséklet (°C)"
          yLabel="°C"
          xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
          series={[{ name: 'Hőmérséklet', color: '#4f46e5', values: [14, 16, 18, 22, 18] }]}
          yMin={10}
          yMax={24}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag6-e-3',
      question: `A fenti vonaldiagram alapján hány fokkal változott a hőmérséklet **szerdáról csütörtökre**?`,
      options: ['$+2\\,^\\circ\\text{C}$', '$+4\\,^\\circ\\text{C}$', '$+6\\,^\\circ\\text{C}$', '$-4\\,^\\circ\\text{C}$'],
      correctAnswer: 1,
      explanation: `Szerdán $18\\,^\\circ\\text{C}$, csütörtökön $22\\,^\\circ\\text{C}$ volt, vagyis $22 - 18 = +4\\,^\\circ\\text{C}$-kal nőtt.`,
      questionTypeBadge: 'Vonaldiagram',
      figure: (
        <LineChartFigure
          title="Déli hőmérséklet (°C)"
          yLabel="°C"
          xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
          series={[{ name: 'Hőmérséklet', color: '#4f46e5', values: [14, 16, 18, 22, 18] }]}
          yMin={10}
          yMax={24}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag6-e-4',
      question: `Egy $32$ fős osztály kördiagramján a „foci” körcikk a kör **negyede** ($\\frac{1}{4}$). Hány tanuló kedvence a foci?`,
      options: ['$4$', '$6$', '$8$', '$16$'],
      correctAnswer: 2,
      explanation: `$32$ fő negyede: $32 : 4 = 8$ tanuló.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
    },
    {
      id: 'diag6-e-5',
      question: `Egy $40$ fős tábor kördiagramján az úszás a kör **fele** ($\\frac{1}{2}$), a túrázás a kör **negyede** ($\\frac{1}{4}$), a többi a kézműveskedés. A kör mekkora törtrésze a kézműveskedés?`,
      options: ['$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{5}$'],
      correctAnswer: 1,
      explanation: `$1 - \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
      figure: (
        <PieChartFigure
          title="Tábori programok (40 fő)"
          slices={[
            { label: 'Úszás', value: 20, color: '#0284c7', displayText: '1/2' },
            { label: 'Túrázás', value: 10, color: '#059669', displayText: '1/4' },
            { label: 'Kézműves', value: 10, color: '#d97706', displayText: '?' },
          ]}
          totalNote="Összesen: 40 fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-e-6',
      question: `A halmozott oszlopdiagramon a 6.a oszlopában a fiúk kék része $0$-tól $12$-ig tart, a teljes oszlop teteje $26$-nál van. Hány **lány** jár a 6.a osztályba?`,
      options: ['$12$', '$14$', '$16$', '$26$'],
      correctAnswer: 1,
      explanation: `Halmozott diagramon a felső réteg értéke a különbség: $26 - 12 = 14$ lány.`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Osztálylétszámok (halmozott)"
          yLabel="Létszám (fő)"
          categories={['6.a', '6.b', '6.c']}
          series={[
            { name: 'Fiúk', color: '#4f46e5', values: [12, 14, 10] },
            { name: 'Lányok', color: '#e11d48', values: [14, 10, 16] },
          ]}
          mode="stacked"
          yMax={30}
          yStep={5}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-e-7',
      question: `Egy vonaldiagramon mit jelent egy **vízszintes** szakasz két szomszédos nap között?`,
      options: [
        'Az érték nőtt',
        'Az érték csökkent',
        'Az érték nem változott',
        'Hiányzik az adat',
      ],
      correctAnswer: 2,
      explanation: `Ha a két szomszédos pont ugyanolyan magasan van, a köztük lévő szakasz vízszintes – az érték változatlan maradt.`,
      questionTypeBadge: 'Vonaldiagram',
    },
    {
      id: 'diag6-e-8',
      question: `Egy $30$ fős osztályban a diákok $\\frac{1}{5}$ része jár gitározni. Hány diák jár gitározni?`,
      options: ['$5$', '$6$', '$10$', '$15$'],
      correctAnswer: 1,
      explanation: `$30 : 5 = 6$ diák.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
    },
    {
      id: 'diag6-e-9',
      question: `Az oszlopdiagramon összesen **$80$ eladott jegy** szerepel négy napon, de a **Szerda** oszlopa hiányzik. Hány jegyet adtak el szerdán?`,
      options: ['$15$', '$20$', '$25$', '$30$'],
      correctAnswer: 1,
      explanation: `Hétfő $= 15$, Kedd $= 20$, Csütörtök $= 25$. Összegük $60$, így Szerda $= 80 - 60 = 20$ jegy.`,
      questionTypeBadge: 'Hiányzó oszlop',
      figure: (
        <BarChartFigure
          title="Eladott mozijegyek (összesen 80 db)"
          yLabel="Jegy (db)"
          categories={['Hétfő', 'Kedd', 'Szerda', 'Csüt.']}
          series={[{ name: 'Jegyek', values: [15, 20, null, 25] }]}
          yMax={30}
          yStep={5}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-e-10',
      question: `Egy oszlopdiagram függőleges tengelyén a felirat: „Bevétel (ezer Ft)”. Ha egy oszlop a $18$-as vonalig ér, mennyi a valódi bevétel?`,
      options: ['$18\\text{ Ft}$', '$180\\text{ Ft}$', '$1\\,800\\text{ Ft}$', '$18\\,000\\text{ Ft}$'],
      correctAnswer: 3,
      explanation: `A mértékegység ezer Ft, tehát $18 \\cdot 1\\,000 = 18\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Tengelyskála',
    },
  ],
  medium: [
    {
      id: 'diag6-m-1',
      question: `A vonaldiagram egy webshop napi rendeléseit mutatja. Melyik két egymást követő nap között volt a **legnagyobb növekedés**?`,
      options: [
        'Hétfőről keddre',
        'Keddről szerdára',
        'Szerdáról csütörtökre',
        'Csütörtökről péntekre',
      ],
      correctAnswer: 2,
      explanation: `A napi változások: H→K: $30-20=+10$; K→Sz: $25-30=-5$; Sz→Cs: $45-25=+20$; Cs→P: $50-45=+5$. A legnagyobb ugrás **szerdáról csütörtökre** volt ($+20$ rendelés).`,
      questionTypeBadge: 'Vonaldiagram',
      figure: (
        <LineChartFigure
          title="Napi rendelések száma"
          yLabel="Rendelések (db)"
          xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
          series={[{ name: 'Rendelések', color: '#059669', values: [20, 30, 25, 45, 50] }]}
          yMin={0}
          yMax={60}
          yStep={10}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag6-m-2',
      question: `A halmozott oszlopdiagramon a könyvtárban kölcsönzött könyvek (mese és regény) láthatók. Melyik hónapban kölcsönöztek a legtöbb **regényt**?`,
      options: ['Szeptember', 'Október', 'November', 'Mindháromban ugyanannyit'],
      correctAnswer: 1,
      explanation: `Szept.: $40 - 25 = 15$ regény; Okt.: $50 - 20 = 30$ regény; Nov.: $45 - 25 = 20$ regény. A legtöbb regényt **októberben** kölcsönözték ($30$ db).`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Kölcsönzött könyvek (halmozott)"
          yLabel="Darab (db)"
          categories={['Szept.', 'Okt.', 'Nov.']}
          series={[
            { name: 'Mese', color: '#4f46e5', values: [25, 20, 25] },
            { name: 'Regény', color: '#d97706', values: [15, 30, 20] },
          ]}
          mode="stacked"
          yMax={55}
          yStep={10}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-m-3',
      question: `Egy $48$ fős évfolyam kördiagramján a buszosok $\\frac{1}{2}$, a gyalogosok $\\frac{1}{4}$, a biciklisek $\\frac{1}{8}$, a többiek autóval járnak. Hányan járnak **autóval**?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `Az autósok törtrésze: $1 - \\frac{1}{2} - \\frac{1}{4} - \\frac{1}{8} = \\frac{1}{8}$. A $48$ fő nyolcada: $48 : 8 = 6$ fő.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
      figure: (
        <PieChartFigure
          title="Iskolába járás (48 fő)"
          slices={[
            { label: 'Busz', value: 24, color: '#4f46e5', displayText: '1/2' },
            { label: 'Gyalog', value: 12, color: '#059669', displayText: '1/4' },
            { label: 'Bicikli', value: 6, color: '#d97706', displayText: '1/8' },
            { label: 'Autó', value: 6, color: '#e11d48', displayText: '?' },
          ]}
          totalNote="Összesen: 48 fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-m-4',
      question: `Egy képdiagramon a 6.a sorában $3{,}5$ csillag látható, és tudjuk, hogy a 6.a osztály **$28$ pontot** szerzett. Hány pontot ér **egy egész csillag**?`,
      options: ['$4$', '$6$', '$8$', '$10$'],
      correctAnswer: 2,
      explanation: `$3{,}5$ csillag $= 7$ fél csillag $= 28$ pont $\\implies 1$ fél csillag $= 4$ pont $\\implies 1$ egész csillag $= 8$ pont.`,
      questionTypeBadge: 'Fordított képdiagram',
    },
    {
      id: 'diag6-m-5',
      question: `A csoportosított oszlopdiagram két üzlet (A és B) havi biciklieladását mutatja. Melyik hónapban volt a **legnagyobb különbség** a két üzlet között?`,
      options: ['Március', 'Április', 'Május', 'Áprilisban és májusban egyenlő'],
      correctAnswer: 2,
      explanation: `Március: $|12 - 16| = 4$; Április: $|24 - 18| = 6$; Május: $|30 - 20| = 10$. A legnagyobb különbség **májusban** volt ($10$ db).`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Kerékpár-eladások"
          yLabel="Darab (db)"
          categories={['Márc.', 'Ápr.', 'Május']}
          series={[
            { name: 'A üzlet', color: '#4f46e5', values: [12, 24, 30] },
            { name: 'B üzlet', color: '#059669', values: [16, 18, 20] },
          ]}
          mode="grouped"
          yMax={36}
          yStep={6}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-m-6',
      question: `Egy kördiagramon a kék szelet a kör $\\frac{1}{3}$ része, a piros a kör $\\frac{1}{6}$ része, a maradék sárga. A kör mekkora törtrésze a **sárga** szelet?`,
      options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{6}$'],
      correctAnswer: 1,
      explanation: `$1 - \\frac{1}{3} - \\frac{1}{6} = \\frac{6}{6} - \\frac{2}{6} - \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
    },
    {
      id: 'diag6-m-7',
      question: `A vonaldiagram egy patak vízszintjét mutatja 5 napon át (cm-ben). Melyik két nap között volt a **legnagyobb csökkenés**?`,
      options: [
        '1. és 2. nap között',
        '2. és 3. nap között',
        '3. és 4. nap között',
        '4. és 5. nap között',
      ],
      correctAnswer: 3,
      explanation: `A változások: 1→2: $+20$; 2→3: $-15$; 3→4: $+5$; 4→5: $-25$. A legnagyobb csökkenés a **4. és 5. nap között** volt ($-25\\text{ cm}$).`,
      questionTypeBadge: 'Vonaldiagram',
      figure: (
        <LineChartFigure
          title="Patak vízszintje (cm)"
          yLabel="Vízszint (cm)"
          xLabels={['1. nap', '2. nap', '3. nap', '4. nap', '5. nap']}
          series={[{ name: 'Vízszint', color: '#0284c7', values: [60, 80, 65, 70, 45] }]}
          yMin={30}
          yMax={90}
          yStep={15}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag6-m-8',
      question: `Egy $36$ fős osztályban $9$ tanuló németet, $18$ angolt, a többiek franciát tanulnak. Kördiagramon ábrázolva a kör mekkora része a **francia**?`,
      options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{1}{6}$'],
      correctAnswer: 2,
      explanation: `Franciát $36 - (9 + 18) = 9$ tanuló tanul. $\\frac{9}{36} = \\frac{1}{4}$.`,
      questionTypeBadge: 'Táblázat → kördiagram',
    },
    {
      id: 'diag6-m-9',
      question: `A fenti (könyvtári, halmozott) diagramon Szept.: $40$, Okt.: $50$, Nov.: $45$ könyv fogyott összesen. Hány könyvet kölcsönöztek a három hónap alatt **átlagosan** havonta?`,
      options: ['$40$', '$42$', '$45$', '$48$'],
      correctAnswer: 2,
      explanation: `Összesen $40 + 50 + 45 = 135$ könyv, az átlag $135 : 3 = 45$ könyv/hónap.`,
      questionTypeBadge: 'Diagram és átlag',
    },
    {
      id: 'diag6-m-10',
      question: `Egy képdiagramon $1$ fa $= 12$ facsemete. A 6.a sorában $2{,}5$ fa, a 6.b sorában $4{,}5$ fa van. Mennyivel több fát ültetett a 6.b, mint a 6.a?`,
      options: ['$18$-cal', '$24$-gyel', '$30$-cal', '$36$-tal'],
      correctAnswer: 1,
      explanation: `Az ikonok különbsége: $4{,}5 - 2{,}5 = 2$ egész fa. $2 \\cdot 12 = 24$ facsemete.`,
      questionTypeBadge: 'Képdiagram',
    },
  ],
  hard: [
    {
      id: 'diag6-h-1',
      question: `Egy kördiagramon a „foci” körcikk a kör $\\frac{1}{4}$ része, és tudjuk, hogy **$15$ diák** választotta a focit. A „tenisz” körcikk a kör $\\frac{1}{5}$ része. Hány diák választotta a **teniszt**?`,
      options: ['$10$', '$12$', '$15$', '$18$'],
      correctAnswer: 1,
      explanation: `Ha az összlétszám negyede $15$ fő, akkor az összlétszám $15 \\cdot 4 = 60$ fő. Ennek az ötöde a tenisz: $60 : 5 = 12$ fő.`,
      questionTypeBadge: 'Fordított kördiagram',
      figure: (
        <PieChartFigure
          title="Sportágválasztás"
          slices={[
            { label: 'Foci (15 fő)', value: 25, color: '#4f46e5', displayText: '1/4' },
            { label: 'Tenisz', value: 20, color: '#059669', displayText: '1/5' },
            { label: 'Egyéb', value: 55, color: '#94a3b8', displayText: 'egyéb' },
          ]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-h-2',
      question: `A két sorozatos vonaldiagram két város (A és B) havi átlaghőmérsékletét mutatja. Hány hónapban volt **A városban melegebb**, mint B-ben?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `A kék vonal (A) a piros szaggatott (B) fölött van: Január ($4 > 2$), Február ($8 > 6$), Április ($18 > 16$). Márciusban egyenlők ($12 = 12$), Májusban B a melegebb ($22 > 20$). Tehát **$3$ hónapban**.`,
      questionTypeBadge: 'Két sorozatos vonaldiagram',
      figure: (
        <LineChartFigure
          title="Havi átlaghőmérséklet (°C)"
          yLabel="°C"
          xLabels={['Jan.', 'Febr.', 'Márc.', 'Ápr.', 'Május']}
          series={[
            { name: 'A város', color: '#4f46e5', values: [4, 8, 12, 18, 20] },
            { name: 'B város', color: '#e11d48', values: [2, 6, 12, 16, 22], dashed: true },
          ]}
          yMin={0}
          yMax={24}
          yStep={4}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag6-h-3',
      question: `A halmozott oszlopdiagram három nap eladott jegyeit (felnőtt + gyerek) mutatja. Összesen hány **gyerekjegyet** adtak el a három nap alatt?`,
      options: ['$45$', '$50$', '$55$', '$60$'],
      correctAnswer: 2,
      explanation: `Péntek: $40 - 25 = 15$; Szombat: $60 - 35 = 25$; Vasárnap: $45 - 30 = 15$. Összes gyerekjegy: $15 + 25 + 15 = 55$ db.`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Eladott múzeumi jegyek"
          yLabel="Jegy (db)"
          categories={['Péntek', 'Szombat', 'Vasárnap']}
          series={[
            { name: 'Felnőtt', color: '#4f46e5', values: [25, 35, 30] },
            { name: 'Gyerek', color: '#059669', values: [15, 25, 15] },
          ]}
          mode="stacked"
          yMax={65}
          yStep={10}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag6-h-4',
      question: `Egy $60$ fős táborban a kördiagramon a piros szelet $\\frac{1}{3}$, a kék szelet $\\frac{1}{4}$, a zöld szelet $\\frac{1}{6}$, a maradék sárga. Hány fővel van **több** a pirosban, mint a sárgában?`,
      options: ['$5$ fővel', '$10$ fővel', '$15$ fővel', '$20$ fővel'],
      correctAnswer: 0,
      explanation: `Piros: $60 : 3 = 20$ fő; Kék: $60 : 4 = 15$ fő; Zöld: $60 : 6 = 10$ fő. Sárga: $60 - (20 + 15 + 10) = 15$ fő. Különbség: $20 - 15 = 5$ fő.`,
      questionTypeBadge: 'Kördiagram (törtrész)',
    },
    {
      id: 'diag6-h-5',
      question: `Egy oszlopdiagramon $4$ nap bevétele látható: Hétfő $24$, Kedd $36$, Szerda ismeretlen, Csütörtök $40$ (ezer Ft). Tudjuk, hogy a $4$ nap **átlagos bevétele $32$ ezer Ft** volt. Mekkora a **Szerda** oszlopa?`,
      options: ['$24$ ezer Ft', '$28$ ezer Ft', '$30$ ezer Ft', '$32$ ezer Ft'],
      correctAnswer: 1,
      explanation: `A $4$ nap összbevétele: $4 \\cdot 32 = 128$ ezer Ft. Az ismert $3$ nap összege: $24 + 36 + 40 = 100$ ezer Ft. Szerda: $128 - 100 = 28$ ezer Ft.`,
      questionTypeBadge: 'Hiányzó oszlop + átlag',
    },
    {
      id: 'diag6-h-6',
      question: `Egy vonaldiagramon a napi megtett távolságok: Hétfő $6\\text{ km}$, Kedd $10\\text{ km}$, Szerda $7\\text{ km}$, Csütörtök $15\\text{ km}$, Péntek $12\\text{ km}$. Mennyivel nagyobb a **legnagyobb napi növekedés**, mint a **legnagyobb napi csökkenés**?`,
      options: ['$3\\text{ km}$-rel', '$4\\text{ km}$-rel', '$5\\text{ km}$-rel', '$6\\text{ km}$-rel'],
      correctAnswer: 2,
      explanation: `Növekedések: $+4$ (H→K), $+8$ (Sz→Cs) $\\implies$ max növekedés $= 8\\text{ km}$. Csökkenések: $-3$ (K→Sz), $-3$ (Cs→P) $\\implies$ max csökkenés $= 3\\text{ km}$. Különbség: $8 - 3 = 5\\text{ km}$.`,
      questionTypeBadge: 'Vonaldiagram',
    },
    {
      id: 'diag6-h-7',
      question: `Egy képdiagramon $1$ ikon $= 8$ db. A 6.a és 6.b sorában összesen $11$ ikon van, és a 6.a sorában **$2{,}5$ ikonnal több** van, mint a 6.b sorában. Hány darabja van a **6.b** osztálynak?`,
      options: ['$32$', '$34$', '$36$', '$44$'],
      correctAnswer: 1,
      explanation: `Összesen $11 \\cdot 8 = 88$ db van a két osztálynak együtt, a különbségük pedig $2{,}5 \\cdot 8 = 20$ db. A kisebb (6.b) osztályé: $(88 - 20) : 2 = 68 : 2 = 34$ db (a 6.a-é $54$ db).`,
      questionTypeBadge: 'Képdiagram',
    },
    {
      id: 'diag6-h-8',
      question: `Egy kördiagramon a „kutya” szelet pontosan **kétszer akkora**, mint a „macska” szelet, a „nyúl” pedig a kör $\\frac{1}{4}$ része (más kategória nincs). A kör mekkora törtrésze a **macska**?`,
      options: ['$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$'],
      correctAnswer: 1,
      explanation: `A nyúl $\\frac{1}{4}$, így a kutya + macska együtt $1 - \\frac{1}{4} = \\frac{3}{4}$. Mivel a kutya kétszerese a macskának ($2 + 1 = 3$ egyenlő rész), a macska $\\frac{3}{4} : 3 = \\frac{1}{4}$ (a kutya pedig $\\frac{2}{4} = \\frac{1}{2}$).`,
      questionTypeBadge: 'Kördiagram (törtrész)',
    },
    {
      id: 'diag6-h-9',
      question: `Egy csoportosított oszlopdiagramon $3$ osztályban a fiúk száma $12, 15, 11$, a lányok száma $14, 13, 15$. **Hány fővel** több lány jár az évfolyamra összesen, mint fiú?`,
      options: ['$2$ fővel', '$4$ fővel', '$6$ fővel', '$8$ fővel'],
      correctAnswer: 1,
      explanation: `Fiúk: $12 + 15 + 11 = 38$ fő. Lányok: $14 + 13 + 15 = 42$ fő. A különbség: $42 - 38 = 4$ fő.`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
    },
    {
      id: 'diag6-h-10',
      question: `A táblázatból készült kördiagramon a „matematika” körcikk a kör $\\frac{1}{6}$ része, és $12$ diákot jelent. A „történelem” körcikk a kör $\\frac{1}{8}$ része. Hányan választották a **történelmet**?`,
      options: ['$6$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Ha az összlétszám hatoda $12$ fő, akkor az összlétszám $12 \\cdot 6 = 72$ fő. Ennek a nyolcada a történelem: $72 : 8 = 9$ fő.`,
      questionTypeBadge: 'Fordított kördiagram',
    },
  ],
  cheatSheets: [
    {
      title: 'Halmozott vs. csoportosított oszlopdiagram',
      items: [
        'Csoportosítottnál az oszlopok egymás mellett állnak: minden érték közvetlenül 0-tól leolvasható.',
        'Halmozottnál a teljes magasság az ÖSSZEG; a felső réteg értéke = felső határ − alsó határ!',
      ],
    },
    {
      title: 'Vonaldiagram csapdája',
      items: [
        'Legnagyobb érték = legmagasabb pont.',
        'Legnagyobb növekedés / csökkenés = legmeredekebb szakasz (szomszédos pontok különbsége!).',
        'Vízszintes szakasz = nincs változás.',
      ],
    },
    {
      title: 'Kördiagram törtrészekkel',
      items: [
        'Az egész kör = 1 (az összlétszám). Fél = 1/2, negyed = 1/4, nyolcad = 1/8.',
        'Hiányzó körcikk = 1 − (többi körcikk törtrésze közös nevezővel).',
        'Fordított irány: ha az 1/4 rész 15 fő, akkor az egész 15 · 4 = 60 fő!',
      ],
    },
  ],
};
