import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CumulativeOgiveFigure,
  FrequencyBarChartFigure,
  GroupedDataIntervalsFigure,
  HistogramDensityFigure,
  PieChartAnglesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.1 Adatok rendezése és ábrázolása – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const adatokDiagramokExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák (közép + emelt) ────────────────────────
  {
    type: 'example',
    title: 'Gyakorisági, relatív és kumulált gyakorisági táblázat készítése',
    difficulty: 1,
    basedOn: 'Gyakorisági és relatív gyakorisági táblázat',
    problem: `Egy $25$ fős osztály matematika dolgozatának jegyei a következők:
$4, 3, 5, 2, 4, 3, 3, 4, 1, 5, 4, 3, 2, 4, 3, 4, 5, 2, 3, 4, 1, 3, 5, 2, 4$.
a) Készítsd el a gyakorisági, relatív gyakorisági, százalékos és kumulált gyakorisági táblázatot!
b) Az osztály hány százaléka kapott legalább négyest?`,
    figure: <FrequencyBarChartFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Számoljuk meg az egyes osztályzatok előfordulásait ($f_i$), majd osszuk el $n = 25$-tel a relatív gyakoriságokhoz ($g_i = f_i / 25$), és összegezzük sorban a kumulált gyakoriságokhoz ($F_i$):

| Osztályzat ($x_i$) | Gyakoriság ($f_i$) | Relatív gyak. ($g_i$) | Százalék ($p_i$) | Kumulált gyak. ($F_i$) |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $2$ | $0{,}08$ | $8\\%$ | $2$ |
| $2$ | $4$ | $0{,}16$ | $16\\%$ | $6$ |
| $3$ | $7$ | $0{,}28$ | $28\\%$ | $13$ |
| $4$ | $8$ | $0{,}32$ | $32\\%$ | $21$ |
| $5$ | $4$ | $0{,}16$ | $16\\%$ | $25$ |
| **Összesen** | **$25$** | **$1{,}00$** | **$100\\%$** | — |

Ellenőrzés: $2 + 4 + 7 + 8 + 4 = 25$ és $8\\% + 16\\% + 28\\% + 32\\% + 16\\% = 100\\%$.`,
      },
      {
        text: `**b)** Legalább négyest a $4$-es és $5$-ös dolgozatok jelentenek: $f_4 + f_5 = 8 + 4 = 12$ fő.
Százalékban: $32\\% + 16\\% = 48\\%$ (vagy $\\frac{12}{25} \\cdot 100\\% = 48\\%$).`,
      },
    ],
    answer: `a) Gyakoriságok: $2, 4, 7, 8, 4$; relatív gyakoriságok: $8\\%, 16\\%, 28\\%, 32\\%, 16\\%$. b) $48\\%$ ($12$ fő).`,
  },

  {
    type: 'example',
    title: 'Hiányos gyakorisági táblázat kiegészítése',
    difficulty: 2,
    basedOn: 'Gyakorisági és relatív gyakorisági táblázat',
    problem: `Egy iskolai könyvtárban felmérték, hány könyvet olvastak el a diákok a nyáron. Az alábbi hiányos táblázat ismert:
- $0$ könyv: $f_1 = 12$ fő, $p_1 = 15\\%$;
- $1$ könyv: $f_2 = ?$, $p_2 = 35\\%$;
- $2$ könyv: $f_3 = 24$ fő, $p_3 = ?$;
- $3$ vagy több könyv: $f_4 = ?$, $p_4 = ?$.
Határozd meg a megkérdezett diákok létszámát ($n$) és a hiányzó adatokat!`,
    steps: [
      {
        text: `Az első sorból $f_1 = 12$ fő felel meg $15\\%$-nak ($g_1 = 0{,}15$), innen a teljes létszám:
$$
n = \\frac{f_1}{g_1} = \\frac{12}{0{,}15} = 80\\text{ fő}.
$$`,
      },
      {
        text: `Most sorban kiszámítjuk a hiányzó értékeket:
- $1$ könyv: $f_2 = 80 \\cdot 0{,}35 = 28$ fő.
- $2$ könyv: $p_3 = \\frac{24}{80} \\cdot 100\\% = 30\\%$.
- $3$ vagy több könyv: $f_4 = 80 - (12 + 28 + 24) = 80 - 64 = 16$ fő, és $p_4 = 100\\% - (15\\% + 35\\% + 30\\%) = 20\\%$.`,
      },
      {
        text: `Ellenőrzés: $\\frac{16}{80} = 0{,}20 = 20\\%$, minden sor összhangban van!`,
      },
    ],
    answer: `$n = 80$ fő; $f_2 = 28$ fő, $p_3 = 30\\%$, $f_4 = 16$ fő, $p_4 = 20\\%$.`,
  },

  {
    type: 'example',
    title: 'Kördiagram középponti szögeinek kiszámítása és visszaszámítás',
    difficulty: 1,
    basedOn: 'Kördiagram és középponti szögek számítása',
    problem: `Egy $240$ fős középiskolában megkérdezték a tanulókat, hogyan járnak iskolába: $96$-an busszal, $60$-an gyalog, $48$-an kerékpárral, a többiek autóval.
a) Számítsd ki az egyes kategóriák százalékos arányát és a kördiagram középponti szögeit!
b) Ha egy másik iskolában a kerékpárral járók körcikke $54^\\circ$-os, és ez $45$ tanulót jelent, hány diák jár abba az iskolába?`,
    figure: <PieChartAnglesFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Az autóval járók száma: $240 - (96 + 60 + 48) = 36$ fő.
Használjuk a $p_i = \\frac{f_i}{240} \\cdot 100\\%$ és a $\\varphi_i = p_i \\cdot 3{,}6^\\circ$ képleteket:
- Busz: $\\frac{96}{240} = 40\\% \\implies \\varphi_1 = 40 \\cdot 3{,}6^\\circ = 144^\\circ$.
- Gyalog: $\\frac{60}{240} = 25\\% \\implies \\varphi_2 = 25 \\cdot 3{,}6^\\circ = 90^\\circ$.
- Kerékpár: $\\frac{48}{240} = 20\\% \\implies \\varphi_3 = 20 \\cdot 3{,}6^\\circ = 72^\\circ$.
- Autó: $\\frac{36}{240} = 15\\% \\implies \\varphi_4 = 15 \\cdot 3{,}6^\\circ = 54^\\circ$.
Ellenőrzés: $144^\\circ + 90^\\circ + 72^\\circ + 54^\\circ = 360^\\circ$.`,
      },
      {
        text: `**b)** A $54^\\circ$-os körcikk relatív gyakorisága:
$$
g = \\frac{54^\\circ}{360^\\circ} = \\frac{3}{20} = 0{,}15 = 15\\%.
$$
Mivel a $15\\%$ felel meg $45$ főnek, a teljes diáklétszám:
$$
n = \\frac{45}{0{,}15} = 300\\text{ fő}.
$$`,
      },
    ],
    answer: `a) Busz: $40\\%$ ($144^\\circ$), gyalog: $25\\%$ ($90^\\circ$), kerékpár: $20\\%$ ($72^\\circ$), autó: $15\\%$ ($54^\\circ$). b) $300$ fő.`,
  },

  {
    type: 'example',
    title: 'Idősoros vonaldiagram elemzése és százalékos változás',
    difficulty: 2,
    basedOn: 'Vonaldiagram (idősor) és pontdiagram',
    problem: `Egy kerékpárbolt féléves eladásait idősoros vonaldiagramon ábrázolták (darab):
január: $20$, február: $25$, március: $40$, április: $55$, május: $60$, június: $50$.
a) Melyik két egymást követő hónap között volt a legnagyobb a darabszámbeli, és melyik között a legnagyobb a százalékos növekedés?
b) Hány százalékkal csökkent az eladás májusról júniusra?`,
    steps: [
      {
        text: `**a)** Számítsuk ki a hónapról hónapra történő darabszámbeli változásokat:
- jan $\\to$ feb: $+5$ db ($\\frac{5}{20} = +25\\%$),
- feb $\\to$ már: $+15$ db ($\\frac{15}{25} = +60\\%$),
- már $\\to$ ápr: $+15$ db ($\\frac{15}{40} = +37{,}5\\%$),
- ápr $\\to$ máj: $+5$ db ($\\frac{5}{55} \\approx +9{,}1\\%$),
- máj $\\to$ jún: $-10$ db.

A legnagyobb darabszámbeli növekedés **holtversenyben** februárról márciusra és márciusról áprilisra volt ($+15$ db). A legnagyobb **százalékos** növekedés viszont **februárról márciusra** történt ($+60\\%$), mert itt kisebb volt a bázis ($25$ db).`,
      },
      {
        text: `**b)** Májusról júniusra $60$-ról $50$-re csökkent az eladás ($10$ db csökkenés). A bázis a májusi érték ($60$):
$$
\\frac{10}{60} \\cdot 100\\% = \\frac{1}{6} \\cdot 100\\% \\approx 16{,}7\\%.
$$`,
      },
    ],
    answer: `a) Darabszámban feb→már és már→ápr ($+15$ db); százalékosan feb→már ($+60\\%$). b) Kb. $16{,}7\\%$-kal csökkent.`,
  },

  {
    type: 'example',
    title: 'Adatok osztályba sorolása és átlag becslése osztályközéppel',
    difficulty: 2,
    basedOn: 'Osztályba sorolt adatok és osztályközép',
    problem: `Egy $30$ fős sportcsoport testmagasságát a $[150; 160)$, $[160; 170)$, $[170; 180)$, $[180; 190)$ cm-es osztályközökbe sorolták; a gyakoriságok rendre $4, 11, 10, 5$.
a) Add meg az egyes osztályok osztályközepét ($c_i$) és relatív gyakoriságát!
b) Becsüld meg a csoport átlagos testmagasságát az osztályközepek segítségével!`,
    figure: <GroupedDataIntervalsFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Az osztályközepek az alsó és felső határok számtani közepei ($c_i = \\frac{a_i + b_i}{2}$):
- $[150; 160)$: $c_1 = 155\\text{ cm}$, $g_1 = \\frac{4}{30} \\approx 13{,}3\\%$,
- $[160; 170)$: $c_2 = 165\\text{ cm}$, $g_2 = \\frac{11}{30} \\approx 36{,}7\\%$,
- $[170; 180)$: $c_3 = 175\\text{ cm}$, $g_3 = \\frac{10}{30} \\approx 33{,}3\\%$,
- $[180; 190)$: $c_4 = 185\\text{ cm}$, $g_4 = \\frac{5}{30} \\approx 16{,}7\\%$.`,
      },
      {
        text: `**b)** A becsült átlag a gyakoriságokkal súlyozott számtani közép:
$$
\\bar{x} \\approx \\frac{4 \\cdot 155 + 11 \\cdot 165 + 10 \\cdot 175 + 5 \\cdot 185}{30} = \\frac{620 + 1815 + 1750 + 925}{30} = \\frac{5110}{30} \\approx 170{,}3\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $c_i = 155, 165, 175, 185\\text{ cm}$; $g_i \\approx 13{,}3\\%, 36{,}7\\%, 33{,}3\\%, 16{,}7\\%$. b) $\\bar{x} \\approx 170{,}3\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Kontingenciatáblázat kitöltése és feltételes arányok olvasása',
    difficulty: 2,
    basedOn: 'Csoportosított és halmozott oszlopdiagramok, kontingenciatáblázat',
    problem: `Egy $120$ fős évfolyamon a tanulók angol vagy német nyelvet tanulnak fő nyelvként. A $64$ lány közül $44$-en angolt tanulnak. Az egész évfolyamon összesen $80$-an tanulnak angolt.
a) Töltsd ki a $2 \\times 2$-es kontingenciatáblázatot a peremösszegekkel együtt!
b) A fiúk hány százaléka tanul németet, és a németesek hány százaléka fiú?`,
    steps: [
      {
        text: `**a)** A peremösszegekből minden cella egyértelműen kiszámítható:
- Fiúk összesen: $120 - 64 = 56$ fő.
- Németesek összesen: $120 - 80 = 40$ fő.
- Németes lányok: $64 - 44 = 20$ fő.
- Angolos fiúk: $80 - 44 = 36$ fő; németes fiúk: $56 - 36 = 20$ fő.

| | Angol | Német | Összesen |
| :--- | :---: | :---: | :---: |
| **Lányok** | $44$ | $20$ | **$64$** |
| **Fiúk** | $36$ | $20$ | **$56$** |
| **Összesen** | **$80$** | **$40$** | **$120$** |`,
      },
      {
        text: `**b)** Figyelj az alapra (a nevezőre)!
- **A fiúk hány százaléka tanul németet?** Az alap a fiúk száma ($56$):
$$
\\frac{20}{56} \\cdot 100\\% = \\frac{5}{14} \\cdot 100\\% \\approx 35{,}7\\%.
$$
- **A németesek hány százaléka fiú?** Az alap a németesek száma ($40$):
$$
\\frac{20}{40} \\cdot 100\\% = 50\\%.
$$`,
      },
    ],
    answer: `a) Lányok: $44$ angol, $20$ német; fiúk: $36$ angol, $20$ német. b) A fiúk $35{,}7\\%$-a németes; a németesek $50\\%$-a fiú.`,
  },

  {
    type: 'example',
    title: 'Félrevezető oszlopdiagram elemzése és javítása',
    difficulty: 1,
    basedOn: 'Félrevezető diagramok és kritikus diagramolvasás',
    problem: `Egy reklám oszlopdiagramon hasonlítja össze két internetcsomag megbízhatóságát: az A szolgáltató $96\\%$, a B szolgáltató $98\\%$. A függőleges tengely $95\\%$-tól indul.
a) Hányszor magasabbnak látszik a B szolgáltató oszlopa az A oszlopánál a grafikonon?
b) Valójában hány százalékkal (és hány százalékponttal) nagyobb a B megbízhatósága az A-énál?`,
    steps: [
      {
        text: `**a)** Mivel a tengely $95\\%$-tól indul, a látható oszlopmagasságok:
- A szolgáltató: $96 - 95 = 1$ egység,
- B szolgáltató: $98 - 95 = 3$ egység.
Így a B oszlopa **háromszor magasabbnak** látszik az A oszlopánál!`,
      },
      {
        text: `**b)** A különbség **százalékpontban**: $98 - 96 = 2$ százalékpont.
**Százalékban** (az A-hoz viszonyítva):
$$
\\frac{98 - 96}{96} \\cdot 100\\% = \\frac{2}{96} \\cdot 100\\% \\approx 2{,}1\\%.
$$
A levágott tengely tehát a valós $2{,}1\\%$-os előnyt optikailag $+200\\%$-os (háromszoros) különbségként tünteti fel!`,
      },
    ],
    answer: `a) $3$-szor magasabbnak látszik. b) Valójában $2$ százalékponttal, azaz kb. $2{,}1\\%$-kal nagyobb.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Hisztogram készítése egyenlőtlen osztályszélességekkel',
    difficulty: 2,
    basedOn: 'Hisztogram egyenlő és egyenlőtlen osztályszélességekkel',
    problem: `Egy üzletben $50$ vásárló pénztári várakozási idejét (percben) mérték:
$[0; 2)$: $6$ fő, $[2; 4)$: $14$ fő, $[4; 8)$: $20$ fő, $[8; 16)$: $10$ fő.
a) Számítsd ki az egyes osztályok osztályszélességét ($h_i$) és gyakorisági sűrűségét ($s_i = f_i / h_i$)!
b) Melyik osztályban a legmagasabb a hisztogram téglalapja, és miért nem a legnagyobb gyakoriságú osztályban?`,
    figure: <HistogramDensityFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Számítsuk ki minden osztályra $h_i = b_i - a_i$ és $s_i = \\frac{f_i}{h_i}$ értékét:

| Osztályköz (perc) | Gyakoriság ($f_i$) | Szélesség ($h_i$) | Gyakorisági sűrűség ($s_i = f_i / h_i$) | Téglalap területe ($h_i \\cdot s_i$) |
| :---: | :---: | :---: | :---: | :---: |
| $[0; 2)$ | $6$ | $2$ | $3{,}0$ | $6$ |
| $[2; 4)$ | $14$ | $2$ | $7{,}0$ | $14$ |
| $[4; 8)$ | $20$ | $4$ | $5{,}0$ | $20$ |
| $[8; 16)$ | $10$ | $8$ | $1{,}25$ | $10$ |`,
      },
      {
        text: `**b)** A hisztogram legmagasabb téglalapja a **$[2; 4)$ osztályban** van ($s_2 = 7{,}0$ fő/perc), noha a $[4; 8)$ osztályban több a vásárló ($f_3 = 20 > 14$). Ennek oka, hogy a $[4; 8)$ intervallum **kétszer olyan széles** ($h_3 = 4$), így egy percre átlagosan csak $5{,}0$ vásárló jut, szemben a $[2; 4)$ osztály $7{,}0$ fő/perces sűrűségével.`,
      },
    ],
    answer: `a) $h_i = 2, 2, 4, 8$; $s_i = 3; 7; 5; 1{,}25$ fő/perc. b) A $[2; 4)$ osztályban a legmagasabb ($s_2 = 7$), mert ott a legnagyobb az egységnyi időre jutó sűrűség.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Hiányzó gyakoriságok és arányok leolvasása hisztogramról',
    difficulty: 3,
    basedOn: 'Hisztogram egyenlő és egyenlőtlen osztályszélességekkel',
    problem: `Egy futóverseny résztvevőinek célba érési idejét (percben) egyenlőtlen osztályszélességű hisztogram ábrázolja. A függőleges tengely skálája nincs feliratozva, de tudjuk, hogy a $[20; 25)$ osztály téglalapja $4\\text{ cm}$ magas és $30$ futót jelöl.
a) Hány futó tartozik a $[25; 35)$ osztályba, amelynek téglalapja $6\\text{ cm}$ magas?
b) Milyen magas a $[35; 50)$ osztály téglalapja, ha abba $45$ futó tartozik?`,
    steps: [
      {
        text: `**a)** A hisztogram területarányossága miatt minden téglalap területe (azaz $\\text{osztályszélesség} \\cdot \\text{rajzolt magasság}$) arányos a gyakorisággal!
A $[20; 25)$ osztály szélessége $h_1 = 5$ perc, rajzolt magassága $m_1 = 4\\text{ cm}$, így a $h_1 \\cdot m_1 = 5 \\cdot 4 = 20$ egységnyi „terület” felel meg $30$ futónak. Tehát $1$ egységnyi terület $\\frac{30}{20} = 1{,}5$ futót jelent.

A $[25; 35)$ osztály szélessége $h_2 = 10$ perc, magassága $m_2 = 6\\text{ cm}$, területe $10 \\cdot 6 = 60$ egység. Így a futók száma:
$$
f_2 = 60 \\cdot 1{,}5 = 90\\text{ futó}.
$$`,
      },
      {
        text: `**b)** A $[35; 50)$ osztály szélessége $h_3 = 15$ perc, gyakorisága $f_3 = 45$ futó. A szükséges terület $\\frac{45}{1{,}5} = 30$ egység, innen a téglalap magassága:
$$
m_3 = \\frac{30}{h_3} = \\frac{30}{15} = 2\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $90$ futó. b) $2\\text{ cm}$ magas.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Kumulált gyakorisági poligon (ogiva) és mediánbecslés',
    difficulty: 3,
    basedOn: 'Kumulált gyakorisági poligon (ogiva)',
    problem: `Egy $40$ fős csoport testmagasságának (cm) osztályba sorolt gyakoriságai:
$[150; 160)$: $6$, $[160; 170)$: $16$, $[170; 180)$: $12$, $[180; 190)$: $6$.
a) Add meg az ogiva töréspontjainak koordinátáit (felső határ; kumulált relatív gyakoriság %)!
b) Lineáris interpolációval becsüld meg a mediánt (az $50\\%$-hoz tartozó értéket)!`,
    figure: <CumulativeOgiveFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Számítsuk ki a kumulált gyakoriságokat ($F_i$) és kumulált relatív gyakoriságokat ($G_i = F_i / 40$):
- $150\\text{ cm}$: $0$ fő ($0\\%$),
- $160\\text{ cm}$: $6$ fő ($15\\%$),
- $170\\text{ cm}$: $6 + 16 = 22$ fő ($55\\%$),
- $180\\text{ cm}$: $22 + 12 = 34$ fő ($85\\%$),
- $190\\text{ cm}$: $34 + 6 = 40$ fő ($100\\%$).
Az ogiva töréspontjai: $(150; 0\\%), (160; 15\\%), (170; 55\\%), (180; 85\\%), (190; 100\\%)$.`,
      },
      {
        text: `**b)** Az $50\\%$ a $15\\%$ és az $55\\%$ közé esik, tehát a medián a $[160; 170)$ osztályban van. Ebben az osztályban $10\\text{ cm}$-es szélességen $55\\% - 15\\% = 40$ százalékpontot emelkedik a görbe; nekünk $15\\%$-ról $50\\%$-ra ($35$ százalékpontot) kell emelkednünk:
$$
M_e \\approx 160 + \\frac{50 - 15}{55 - 15} \\cdot 10 = 160 + \\frac{35}{40} \\cdot 10 = 160 + 8{,}75 = 168{,}75\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $(150; 0\\%), (160; 15\\%), (170; 55\\%), (180; 85\\%), (190; 100\\%)$. b) $M_e \\approx 168{,}8\\text{ cm}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Megfelelő diagramtípus kiválasztása és szakmai indoklása',
    difficulty: 2,
    basedOn: 'A megfelelő diagramtípus kiválasztása és indoklása',
    problem: `Az alábbi négy kutatási helyzethez válaszd ki a legmegfelelőbb diagramtípust, és egy-egy mondatban indokold a választásodat!
a) Egy webáruház $2018$ és $2025$ közötti éves árbevételének alakulása.
b) $500$ autó féktávolságának (méterben mért) eloszlása $2\\text{ m}$-es osztályközökben.
c) $100$ diák napi képernyőideje és az alvásidő közötti kapcsolat vizsgálata.
d) Egy városi költségvetés $5$ fő kiadási kategóriájának megoszlása (összegük $100\\%$).`,
    steps: [
      {
        text: `**a) Vonaldiagram:** idősoros adatról van szó ($2018$–$2025$), a vonaldiagram emeli ki a legjobban a trendet és az éves növekedés/csökkenés ütemét.`,
      },
      {
        text: `**b) Hisztogram:** a féktávolság folytonos mennyiségi változó, amelyet osztályközökbe soroltak; a hézagmentesen csatlakozó téglalapok pontosan mutatják az eloszlás alakját.`,
      },
      {
        text: `**c) Pontdiagram (szórásdiagram):** két mennyiségi változó (képernyőidő és alvásidő) összefüggését vizsgáljuk egyedenként, amit a koordináta-rendszerben ábrázolt pontfelhő tesz láthatóvá.`,
      },
      {
        text: `**d) Kördiagram (vagy oszlopdiagram):** kevés ($5$) egymást kizáró kategória együttesen $100\\%$-ot ad ki, ezért a rész–egész arányok szemléltetésére a kördiagram kiváló.`,
      },
    ],
    answer: `a) Vonaldiagram; b) Hisztogram; c) Pontdiagram; d) Kördiagram.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'A százalék közvetlen foknak vétele kördiagramnál',
    wrong: `A $25\\%$-os kategória középponti szöge a kördiagramon $25^\\circ$.`,
    why: `A teljes kör nem $100^\\circ$, hanem **$360^\\circ$**! Minden egyes százalékhoz $\\frac{360^\\circ}{100} = 3{,}6^\\circ$ tartozik, ezért a százalékértéket mindig meg kell szorozni $3{,}6$-tal.`,
    right: `$\\varphi = 25 \\cdot 3{,}6^\\circ = 90^\\circ$ (negyedkör). Mindig ellenőrizd a végén, hogy a középponti szögek összege $360^\\circ$ legyen!`,
  },
  {
    type: 'mistake',
    title: 'A relatív gyakoriságok összegének ellenőrzése elmarad',
    wrong: `A négy kategória relatív gyakoriságai $0{,}25$, $0{,}30$, $0{,}15$ és $0{,}20$.`,
    why: `Összeadva: $0{,}25 + 0{,}30 + 0{,}15 + 0{,}20 = 0{,}90 \\ne 1{,}00$! Valahol számolási hiba történt, vagy kimaradt egy kategória (a hiányzó $10\\%$).`,
    right: `Mindig ellenőrizd a két alapösszeget: $\\sum f_i = n$ és $\\sum g_i = 1$ (azaz $\\sum p_i = 100\\%$).`,
  },
  {
    type: 'mistake',
    title: 'Egyenlőtlen osztályszélességű hisztogramban a gyakoriság felmérése magasságnak',
    wrong: `A $[0; 10)$ osztály gyakorisága $8$, a $[10; 30)$ osztályé $12$, ezért a második téglalapot $1{,}5$-szer magasabbra rajzoljuk az elsőnél.`,
    why: `A második osztály **kétszer olyan széles** ($h_2 = 20$, míg $h_1 = 10$)! Ha $1{,}5$-szer magasabbra rajzolod, a **területe $3$-szorosa** lesz az elsőnek, ami optikailag hamis eloszlást mutat.`,
    right: `Mindig a **gyakorisági sűrűséget** ($s_i = f_i / h_i$) mérd fel magasságnak: $s_1 = \\frac{8}{10} = 0{,}8$, míg $s_2 = \\frac{12}{20} = 0{,}6$, tehát a második téglalap valójában **alacsonyabb**!`,
  },
  {
    type: 'mistake',
    title: 'Osztályközép helyett osztályhatár használata vagy rossz határbesorolás',
    wrong: `A $[160; 170)$ osztály átlagbecslésénél a $160$-as alsó határral szorozzuk a gyakoriságot, és a $170$-es adatot is ebbe az osztályba soroljuk.`,
    why: `Az alsó határ szisztematikusan alulbecsüli az átlagot; a balról zárt, jobbról nyitott $[160; 170)$ konvenció szerint pedig a $170$ már a következő, $[170; 180)$ osztályba tartozik!`,
    right: `Az átlagbecsléshez mindig a $c_i = \\frac{160 + 170}{2} = 165$ **osztályközepet** használd, és a pontosan $170$-es adatot a $[170; 180)$ osztályba sorold!`,
  },
  {
    type: 'mistake',
    title: 'Vonaldiagram használata sorrend nélküli kategóriákra',
    wrong: `Az iskolai büfében eladott szendvicsek, gyümölcsök, üdítők és péksütemények darabszámát vonaldiagramon ábrázoljuk.`,
    why: `A kategóriák sorrendje önkényes, a pontokat összekötő ferde szakaszok értelmetlenek (nincs „félúton a szendvics és a gyümölcs között” érték, és nincs időbeli trend).`,
    right: `Sorrend nélküli kategóriákhoz mindig **oszlop- vagy sávdiagramot** (rész–egész aránynál **kördiagramot**) válassz; vonaldiagramot csak **idősorokhoz** használj!`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Iskolai sportfelmérés táblázata és kördiagramja',
    points: 12,
    problem: `Egy középiskola $180$ diákját megkérdezték, melyik a kedvenc csapatsportjuk (mindenki pontosan egyet jelölt meg). A válaszok eloszlása: labdarúgás $63$ fő, kosárlabda $45$ fő, röplabda $36$ fő, kézilabda $27$ fő, egyéb a fennmaradó tanulók.
a) Készíts gyakorisági és százalékos gyakorisági táblázatot az adatokból!
b) Számítsd ki a kördiagram egyes körcikkeinek középponti szögét!
c) Ha a következő évben a labdarúgást választók száma $9$-cel nő, a többi kategória nem változik, hány százalékos lesz a labdarúgás aránya egy tizedesjegyre kerekítve?`,
    steps: [
      {
        text: `**a)** Az „egyéb” kategória gyakorisága: $180 - (63 + 45 + 36 + 27) = 180 - 171 = 9$ fő.
A százalékos gyakoriságok ($p_i = \\frac{f_i}{180} \\cdot 100\\%$):
- Labdarúgás: $\\frac{63}{180} = 35\\%$,
- Kosárlabda: $\\frac{45}{180} = 25\\%$,
- Röplabda: $\\frac{36}{180} = 20\\%$,
- Kézilabda: $\\frac{27}{180} = 15\\%$,
- Egyéb: $\\frac{9}{180} = 5\\%$.
Ellenőrzés: $35 + 25 + 20 + 15 + 5 = 100\\%$.`,
      },
      {
        text: `**b)** Mivel $n = 180$ és a teljes kör $360^\\circ$, minden $1$ főhöz pontosan $\\frac{360^\\circ}{180} = 2^\\circ$ tartozik (vagy $\\varphi_i = p_i \\cdot 3{,}6^\\circ$):
- Labdarúgás: $63 \\cdot 2^\\circ = 126^\\circ$,
- Kosárlabda: $45 \\cdot 2^\\circ = 90^\\circ$,
- Röplabda: $36 \\cdot 2^\\circ = 72^\\circ$,
- Kézilabda: $27 \\cdot 2^\\circ = 54^\\circ$,
- Egyéb: $9 \\cdot 2^\\circ = 18^\\circ$.
Ellenőrzés: $126^\\circ + 90^\\circ + 72^\\circ + 54^\\circ + 18^\\circ = 360^\\circ$.`,
      },
      {
        text: `**c)** A labdarúgók új száma $63 + 9 = 72$ fő, az új összlétszám pedig $180 + 9 = 189$ fő!
$$
p_{\\text{új}} = \\frac{72}{189} \\cdot 100\\% = \\frac{8}{21} \\cdot 100\\% \\approx 38{,}1\\%.
$$`,
      },
    ],
    answer: `a) Egyéb: $9$ fő; százalékok: $35\\%, 25\\%, 20\\%, 15\\%, 5\\%$. b) $126^\\circ, 90^\\circ, 72^\\circ, 54^\\circ, 18^\\circ$. c) $38{,}1\\%$.`,
    scoring: [
      'a) Az „egyéb” kategória ($9$ fő) kiszámítása: **1 pont**; az 5 százalékos gyakoriság pontos megadása: **3 pont**.',
      'b) A középponti szögek kiszámítása ($126^\\circ, 90^\\circ, 72^\\circ, 54^\\circ, 18^\\circ$): **4 pont**.',
      'c) Az új létszám ($189$ fő) és új gyakoriság ($72$ fő) felismerése: **2 pont**; a $38{,}1\\%$ kiszámítása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Osztályba sorolt dolgozatpontszámok',
    points: 12,
    problem: `Egy $40$ fős évfolyam próbaérettségi pontszámait ($0$–$100$ pont) az alábbi osztályközökbe sorolták:
$[0; 25)$: $2$ fő, $[25; 50)$: $8$ fő, $[50; 75)$: $18$ fő, $[75; 100]$: $12$ fő.
a) Számítsd ki az egyes osztályok relatív gyakoriságát és kumulált gyakoriságát!
b) Becsüld meg az évfolyam átlagpontszámát az osztályközepek segítségével!
c) Ha $60$ ponttól adnak négyest, garantáltan hány diák kapott legalább négyest, és legfeljebb hányan kaphattak legalább négyest?`,
    steps: [
      {
        text: `**a)** Relatív és kumulált gyakoriságok ($n = 40$):
- $[0; 25)$: $g_1 = \\frac{2}{40} = 5\\%$, $F_1 = 2$;
- $[25; 50)$: $g_2 = \\frac{8}{40} = 20\\%$, $F_2 = 10$;
- $[50; 75)$: $g_3 = \\frac{18}{40} = 45\\%$, $F_3 = 28$;
- $[75; 100]$: $g_4 = \\frac{12}{40} = 30\\%$, $F_4 = 40$.`,
      },
      {
        text: `**b)** Az osztályközepek: $c_1 = 12{,}5$, $c_2 = 37{,}5$, $c_3 = 62{,}5$, $c_4 = 87{,}5$.
A becsült átlag:
$$
\\bar{x} \\approx \\frac{2 \\cdot 12{,}5 + 8 \\cdot 37{,}5 + 18 \\cdot 62{,}5 + 12 \\cdot 87{,}5}{40} = \\frac{25 + 300 + 1125 + 1050}{40} = \\frac{2500}{40} = 62{,}5\\text{ pont}.
$$`,
      },
      {
        text: `**c)** A $[75; 100]$ osztály mind a $12$ diákja biztosan elért legalább $60$ pontot, a $[0; 25)$ és $[25; 50)$ osztályokból pedig senki. A $[50; 75)$ osztály $18$ diákja közül akár $0$-an, akár mind a $18$-an elérhették a $60$ pontot.
Tehát **legalább $12$ fő**, és **legfeljebb $12 + 18 = 30$ fő** kaphatott négyest vagy ötöst.`,
      },
    ],
    answer: `a) $g_i = 5\\%, 20\\%, 45\\%, 30\\%$; $F_i = 2, 10, 28, 40$. b) $62{,}5$ pont. c) Legalább $12$ fő, legfeljebb $30$ fő.`,
    scoring: [
      'a) A 4 relatív gyakoriság: **2 pont**; a 4 kumulált gyakoriság: **2 pont**.',
      'b) Az osztályközepek ($12{,}5; 37{,}5; 62{,}5; 87{,}5$) felírása: **2 pont**; a súlyozott átlag ($62{,}5$) kiszámítása: **3 pont**.',
      'c) A minimum ($12$ fő) és maximum ($30$ fő) helyes indoklása és megadása: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Egyenlőtlen osztályszélességű hisztogram és ogiva',
    points: 14,
    problem: `Egy $100$ fős minta telefonos ügyfélszolgálati várakozási ideje (percben):
$[0; 2)$: $16$ fő, $[2; 4)$: $28$ fő, $[4; 8)$: $36$ fő, $[8; 16)$: $20$ fő.
a) Számítsd ki a hisztogram elkészítéséhez szükséges gyakorisági sűrűségeket ($s_i = f_i / h_i$), és indokold meg, miért nem szabad az $f_i$ gyakoriságokat közvetlenül magasságként felmérni!
b) Add meg a kumulált relatív gyakorisági poligon (ogiva) töréspontjait, és lineáris interpolációval becsüld meg a mediánt!
c) Becsüld meg (osztályon belüli egyenletes eloszlást feltételezve), hogy a hívások hány százalékában kellett $6$ percnél kevesebbet várni!`,
    steps: [
      {
        text: `**a)** Az osztályszélességek és gyakorisági sűrűségek:
- $[0; 2)$: $h_1 = 2$, $s_1 = \\frac{16}{2} = 8{,}0$ fő/perc,
- $[2; 4)$: $h_2 = 2$, $s_2 = \\frac{28}{2} = 14{,}0$ fő/perc,
- $[4; 8)$: $h_3 = 4$, $s_3 = \\frac{36}{4} = 9{,}0$ fő/perc,
- $[8; 16)$: $h_4 = 8$, $s_4 = \\frac{20}{8} = 2{,}5$ fő/perc.
Indoklás: az osztályok szélessége eltérő ($2, 2, 4, 8$), és a hisztogramban a téglalap **területe** arányos a gyakorisággal. Ha $f_i$-t mérnénk fel magasságnak, a szélesebb osztályok területe torzítva, aránytalanul nagynak tűnne.`,
      },
      {
        text: `**b)** A kumulált relatív gyakoriságok ($n = 100$):
$(0; 0\\%), (2; 16\\%), (4; 44\\%), (8; 80\\%), (16; 100\\%)$.
Az $50\\%$ a $[4; 8)$ osztályba esik ($44\\%$ és $80\\%$ között):
$$
M_e \\approx 4 + \\frac{50 - 44}{80 - 44} \\cdot (8 - 4) = 4 + \\frac{6}{36} \\cdot 4 = 4 + \\frac{2}{3} \\approx 4{,}67\\text{ perc}.
$$`,
      },
      {
        text: `**c)** A $6$ perc pontosan a $[4; 8)$ osztály fele, így az osztály gyakoriságának fele ($\\frac{36}{2} = 18$ fő, azaz $18\\%$) esik $[4; 6)$-ba.
A $6$ percnél rövidebb várakozások aránya: $44\\% + 18\\% = 62\\%$.`,
      },
    ],
    answer: `a) $s_i = 8; 14; 9; 2{,}5$ fő/perc. b) Töréspontok: $(0;0\\%), (2;16\\%), (4;44\\%), (8;80\\%), (16;100\\%)$; $M_e \\approx 4{,}67$ perc. c) $62\\%$.`,
    scoring: [
      'a) A 4 gyakorisági sűrűség kiszámítása: **3 pont**; a területarányosságra épülő indoklás: **2 pont**.',
      'b) Az ogiva 5 töréspontjának megadása: **3 pont**; a medián interpolációja ($4{,}67$ perc): **3 pont**.',
      'c) A $[4; 6)$ részintervallum gyakoriságának ($18$ fő) és a $62\\%$-os aránynak a kiszámítása: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kontingenciatáblázat, diagramválasztás és kritika',
    points: 14,
    problem: `Egy $200$ fős közvélemény-kutatásban a válaszadókat életkor szerint két csoportba sorolták ($30$ év alattiak: $80$ fő; $30$ év felettiek: $120$ fő), és megkérdezték, támogatják-e egy új kerékpárút építését. A $30$ év alattiak $75\\%$-a, a $30$ év felettiek $45\\%$-a támogatja a tervet (mindenki igennel vagy nemmel válaszolt).
a) Állítsd össze a $2 \\times 2$-es kontingenciatáblázatot, és határozd meg a teljes minta támogatottsági arányát!
b) Melyik diagramtípust javasolnád a két korcsoport támogatási arányának összehasonlítására? Indokold választásodat, és térj ki arra is, miért nem optimális a sima halmozott oszlopdiagram!
c) Egy újságcikk $40\\%$-tól induló oszlopdiagramon ábrázolta a $45\\%$ és $75\\%$ támogatottságot. Hányszorosára torzította a különbséget a két oszlop látható magasságának aránya a valós arányhoz képest?`,
    steps: [
      {
        text: `**a)** Számítsuk ki a cellákat:
- $30$ év alatti támogatók: $80 \\cdot 0{,}75 = 60$ fő; ellenzők: $80 - 60 = 20$ fő.
- $30$ év feletti támogatók: $120 \\cdot 0{,}45 = 54$ fő; ellenzők: $120 - 54 = 66$ fő.
- Összes támogató: $60 + 54 = 114$ fő ($\\frac{114}{200} = 57\\%$); összes ellenző: $86$ fő ($43\\%$).

| Korcsoport | Támogatja | Nem támogatja | Összesen |
| :--- | :---: | :---: | :---: |
| **$30$ év alatt** | $60$ | $20$ | **$80$** |
| **$30$ év felett** | $54$ | $66$ | **$120$** |
| **Összesen** | **$114$** | **$86$** | **$200$** |`,
      },
      {
        text: `**b)** A **100%-os halmozott oszlopdiagram** (vagy két, arányokat mutató csoportosított oszlopdiagram) a legmegfelelőbb, mert a két korcsoport létszáma eltérő ($80$ vs. $120$ fő). A sima (darabszámos) halmozott oszlopdiagramon a $30$ év felettiek oszlopa másfélszer magasabb lenne, így szemmel nehezebb lenne leolvasni, hogy a kisebb létszámú csoportban valójában jóval nagyobb a támogatók aránya ($75\\% > 45\\%$).`,
      },
      {
        text: `**c)** A valós támogatottsági arány: $\\frac{75\\%}{45\\%} = \\frac{5}{3} \\approx 1{,}67$-szeres.
A $40\\%$-tól induló tengelyen a látható oszlopmagasságok $75 - 40 = 35$ és $45 - 40 = 5$, ezek aránya:
$$
\\frac{35}{5} = 7\\text{-szeres}!
$$
A torzítás mértéke: $\\frac{7}{5/3} = \\frac{21}{5} = 4{,}2$-szeresére nagyította fel a valós arányt!`,
      },
    ],
    answer: `a) Támogatók: $60$ és $54$ fő (összesen $114$ fő, $57\\%$). b) 100%-os halmozott oszlopdiagram (eltérő csoportlétszámok miatt). c) Valós arány $1{,}67$-szeres, látható arány $7$-szeres ($4{,}2$-szeres torzítás).`,
    scoring: [
      'a) A kontingenciatáblázat helyes kitöltése: **3 pont**; a teljes támogatottság ($57\\%$) kiszámítása: **2 pont**.',
      'b) Megfelelő diagramtípus (100%-os halmozott / relatív csoportosított oszlopdiagram) megnevezése: **2 pont**; szakmai indoklás az eltérő létszámokra hivatkozva: **3 pont**.',
      'c) A valós arány ($5/3$) és a torzított látható arány ($7$) kiszámítása: **2 pont**; a torzítás arányának ($4{,}2$-szeres) megadása: **2 pont**.',
    ],
  },
];
