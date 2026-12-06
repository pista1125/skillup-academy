import type { ExamType, LessonBlock } from '../../../types';
import {
  IntegerNumberLine,
  NestedBracketsDiagram,
  NumberPyramid,
  OperationTableGrid,
  OrderStepsLadder,
  SignRulesBox,
  ZeroOneTrapsCard,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const muveletekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok központi írásbelijén szinte minden feladatsor indul egy több lépéses **műveleti sorrendes** számítással (zárójelekkel, negatív egész számokkal, hatvánnyal, abszolút értékkel), és gyakran szerepel **ügyes számolás** (kiemelés) vagy hiányzó számok/műveleti jelek pótlása is.`,
    typicalTasks: [
      'Számítsd ki a $[(-12) : 3 + (-2)^3] \\cdot \\lvert -5 \\rvert - (-14)$ kifejezés értékét!',
      'Számold ki ügyesen: $37 \\cdot 48 + 37 \\cdot 52 - 700$!',
      'Pótold a hiányzó számokat vagy műveleti jeleket úgy, hogy az egyenlőség igaz legyen!',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a műveleti sorrend mellett kiemelt szerepe van a **kerek és szögletes zárójeleknek**, a **negatív egész számok** összeadásának és kivonásának (gyakran hőmérséklet-változás vagy számegyenes formájában), valamint az **ellentett** és az **abszolút érték** biztos ismeretének.`,
    typicalTasks: [
      'Számítsd ki: $40 - [18 - (12 - 7)] \\cdot 2$!',
      'Reggel $-6\\ ^\\circ\\text{C}$ volt, délután $+5\\ ^\\circ\\text{C}$. Hány fokot emelkedett a hőmérséklet?',
      'Pótold a hiányzó téglákat az egész számos számpiramisban!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén az alapműveletek biztos, hibátlan elvégzése, a **műveleti sorrend** (zárójel, majd szorzás/osztás balról jobbra, végül összeadás/kivonás), az **ügyes csoportosítás**, valamint a **számpiramis** és a **műveleti táblázat** adja a biztos pontokat.`,
    typicalTasks: [
      'Számítsd ki: $48 : 6 \\cdot 2 + (15 - 7) \\cdot 3$!',
      'Melyik számot rejti a $\\square$, ha $120 - \\square \\cdot 4 = 84$?',
      'Töltsd ki a számpiramist vagy a hiányzó oszlopú összeadótáblázatot!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Műveleti sorrend két lépésben',
    difficulty: 1,
    basedOn: 'Műveleti sorrend és zárójelek',
    levels: NEGYEDIK,
    problem: `Számítsd ki az alábbi kifejezések értékét!
a) $36 : 4 \\cdot 3$
b) $50 - 6 \\cdot 7 + 8$
c) $(24 + 16) : 5 - 3$`,
    figure: <OrderStepsLadder level="4" />,
    steps: [
      { text: `**a)** Az osztás és a szorzás azonos rangú, ezért **balról jobbra** haladunk: $36 : 4 = 9$, majd $9 \\cdot 3 = 27$.` },
      { text: `**b)** Előbb a szorzás: $6 \\cdot 7 = 42$. Ezután balról jobbra összeadás és kivonás: $50 - 42 = 8$, majd $8 + 8 = 16$.` },
      { text: `**c)** Először a zárójel: $24 + 16 = 40$. Utána az osztás: $40 : 5 = 8$. Végül a kivonás: $8 - 3 = 5$.` },
    ],
    answer: `a) $27$; b) $16$; c) $5$.`,
  },
  {
    type: 'example',
    title: 'Számolás ügyesen, fejben',
    difficulty: 1,
    basedOn: 'Ügyes számolás és a műveletek tulajdonságai',
    levels: NEGYEDIK,
    problem: `Használd a felcserélhetőséget és a csoportosítást, hogy fejben is gyorsan menjen:
a) $48 + 79 + 52$
b) $25 \\cdot 17 \\cdot 4$
c) $8 \\cdot 13 \\cdot 125$
d) $240 - 63 - 37$`,
    steps: [
      { text: `**a)** A $48$ és az $52$ kerek százast ad: $(48 + 52) + 79 = 100 + 79 = 179$.` },
      { text: `**b)** Tudjuk, hogy $25 \\cdot 4 = 100$: $(25 \\cdot 4) \\cdot 17 = 100 \\cdot 17 = 1700$.` },
      { text: `**c)** Tudjuk, hogy $8 \\cdot 125 = 1000$: $(8 \\cdot 125) \\cdot 13 = 1000 \\cdot 13 = 13\\,000$.` },
      { text: `**d)** A két kivonandót összevonjuk: $240 - (63 + 37) = 240 - 100 = 140$.` },
    ],
    answer: `a) $179$; b) $1700$; c) $13\\,000$; d) $140$.`,
  },
  {
    type: 'example',
    title: 'Ellentett, abszolút érték és összehasonlítás',
    difficulty: 1,
    basedOn: 'Negatív egész számok, ellentett és abszolút érték',
    levels: FELSO,
    problem: `a) Állítsd növekvő sorrendbe a következő számokat: $-5$; $3$; $-11$; $0$; $-1$; $\\lvert -7 \\rvert$!
b) Mennyi a $-9$ ellentettjének és a $-4$ abszolút értékének az összege?`,
    steps: [
      { text: `**a)** Először számoljuk ki az abszolút értéket: $\\lvert -7 \\rvert = 7$. A negatív számok közül az a kisebb, amelyik messzebb van a $0$-tól balra, így $-11 < -5 < -1 < 0 < 3 < \\lvert -7 \\rvert$.` },
      { text: `**b)** A $-9$ ellentettje $+9$ (vagyis $9$). A $-4$ abszolút értéke $\\lvert -4 \\rvert = 4$. Összegük: $9 + 4 = 13$.` },
    ],
    answer: `a) $-11 < -5 < -1 < 0 < 3 < \\lvert -7 \\rvert$; b) $13$.`,
  },
  {
    type: 'example',
    title: 'Összeadás és kivonás egész számokkal',
    difficulty: 1,
    basedOn: 'Egész számok összeadása és kivonása',
    levels: FELSO,
    problem: `Számítsd ki:
a) $(-8) + (-5)$
b) $(-14) + 9$
c) $6 - (-7)$
d) $-11 - (-4)$`,
    steps: [
      { text: `**a)** Két negatív szám összege negatív: $-(8 + 5) = -13$.` },
      { text: `**b)** Különböző előjelűek: $14 - 9 = 5$, a nagyobb abszolút értékű $-14$ előjele marad, tehát $-5$.` },
      {
        text: `**c)** A $-(-7)$ jelentése $+7$, így $6 + 7 = 13$.`,
        figure: <IntegerNumberLine from={-2} to={14} start={6} jump={7} step={2} caption="6 − (−7) = 6 + 7 = 13" />,
      },
      { text: `**d)** $-11 - (-4) = -11 + 4 = -7$.` },
    ],
    answer: `a) $-13$; b) $-5$; c) $13$; d) $-7$.`,
  },
  {
    type: 'example',
    title: 'Előjeles szorzás és osztás',
    difficulty: 1,
    basedOn: 'Egész számok szorzása és osztása',
    levels: NYOLCADIK,
    problem: `Végezd el a műveleteket!
a) $(-7) \\cdot 6$
b) $(-8) \\cdot (-5)$
c) $(-54) : (-9)$
d) $(-2) \\cdot (-3) \\cdot (-4) \\cdot 5$`,
    steps: [
      { text: `**a)** Különböző előjel $\\to$ negatív: $-(7 \\cdot 6) = -42$.` },
      { text: `**b)** Azonos (két negatív) előjel $\\to$ pozitív: $+(8 \\cdot 5) = 40$.` },
      { text: `**c)** Azonos előjelűek hányadosa pozitív: $54 : 9 = 6$.` },
      { text: `**d)** Három negatív tényező van (páratlan), ezért a szorzat negatív: $-(2 \\cdot 3 \\cdot 4 \\cdot 5) = -120$.` },
    ],
    answer: `a) $-42$; b) $40$; c) $6$; d) $-120$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hiányzó számok és számpiramis',
    difficulty: 2,
    basedOn: 'Hiányzó szám keresése és számpiramis',
    levels: NEGYEDIK,
    problem: `a) Töltsd ki a hiányzó helyeket a számpiramisban! (Minden tégla az alatta lévő két szám összege.)
b) Melyik számot rejti a $\\square$, ha $95 - \\square \\cdot 3 = 59$?`,
    figure: (
      <NumberPyramid
        rows={[
          ['70'],
          ['?', '38'],
          ['15', '?', '?'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    steps: [
      { text: `**a)** A csúcs $70$, jobb alatta $38$ van, így a második sor bal téglája $70 - 38 = 32$.` },
      { text: `Most a harmadik sor középső téglája a $32$ alól jön: $32 - 15 = 17$.` },
      { text: `Végül a jobb szélső tégla a $38$ alól: $38 - 17 = 21$. Ellenőrzés: $15 + 17 = 32$, $17 + 21 = 38$, $32 + 38 = 70$. ✓` },
      { text: `**b)** Gondoljunk a $\\square \\cdot 3$ szorzatra egyben: $95 - (\\square \\cdot 3) = 59 \\implies \\square \\cdot 3 = 95 - 59 = 36$. Innen $\\square = 36 : 3 = 12$. Ellenőrzés: $95 - 12 \\cdot 3 = 95 - 36 = 59$. ✓` },
    ],
    answer: `a) Második sor: $32$; harmadik sor: $17$ és $21$; b) $\\square = 12$.`,
  },
  {
    type: 'example',
    title: 'Szöveges feladat kifejezéssel',
    difficulty: 2,
    basedOn: 'A négy alapművelet és az ellenőrzés',
    levels: NEGYEDIK,
    problem: `Bence $5000$ Ft-tal ment el a könyvesboltba. Vett $3$ darab egyforma füzetet, darabját $380$ Ft-ért, és egy tolltartót $2450$ Ft-ért.
a) Írd fel **egyetlen kifejezéssel**, hány forintja maradt Bencének!
b) Számold ki a visszajárót, és ellenőrizd becsléssel!`,
    steps: [
      { text: `**a)** Az elköltött összeg a $3$ füzet és a tolltartó ára: $3 \\cdot 380 + 2450$. Ezt vonjuk ki az $5000$-ből: $5000 - (3 \\cdot 380 + 2450)$.` },
      { text: `**b)** Először a zárójelen belül szorzunk: $3 \\cdot 380 = 1140$. Összeadás: $1140 + 2450 = 3590$ Ft-ot költött. Visszajáró: $5000 - 3590 = 1410$ Ft.` },
      { text: `**Ellenőrzés becsléssel:** $3 \\cdot 400 + 2500 = 3700$ Ft, tehát kb. $5000 - 3700 = 1300$ Ft marad — az $1410$ Ft reális. Fordított összeadással: $3590 + 1410 = 5000$. ✓` },
    ],
    answer: `a) $5000 - (3 \\cdot 380 + 2450)$; b) $1410$ Ft.`,
  },
  {
    type: 'example',
    title: 'Maradékos osztás és 0-ás, 1-es csapdák',
    difficulty: 2,
    basedOn: 'Maradékos osztás és műveletek a 0-val és 1-gyel',
    problem: `a) Számítsd ki felesleges szorzások nélkül:
$$
36 : 1 - 0 : 19 + 0 \\cdot (478 - 19 \\cdot 23)
$$
b) Egy maradékos osztásban az osztó $7$, a hányados $14$, és a maradék a lehető legnagyobb. Mennyi az osztandó?
c) Miért nincs értelme a $18 : (9 - 3 \\cdot 3)$ kifejezésnek?`,
    figure: <ZeroOneTrapsCard />,
    steps: [
      { text: `**a)** Mivel $36 : 1 = 36$, $0 : 19 = 0$, és $0 \\cdot (478 - 19 \\cdot 23) = 0$ (mert bármit $0$-val szorozva $0$-t kapunk, és a zárójelben nincs $0$-val osztás), az érték: $36 - 0 + 0 = 36$.` },
      { text: `**b)** A maradék mindig kisebb az osztónál ($r < 7$), így a legnagyobb lehetséges maradék a $6$. Az osztandó ellenőrző képlete: $14 \\cdot 7 + 6 = 98 + 6 = 104$. (Ellenőrzés: $104 : 7 = 14$, maradék $6$. ✓)` },
      { text: `**c)** Előbb a zárójel belsejét számoljuk ki: $3 \\cdot 3 = 9$, majd $9 - 9 = 0$. Így a $18 : 0$ osztást kellene elvégeznünk, de **nullával osztani tilos és értelmetlen**!` },
    ],
    answer: `a) $36$; b) $104$; c) a zárójel értéke $0$, és $0$-val osztani értelmetlen.`,
  },
  {
    type: 'example',
    title: 'Zárójelbe zárt műveletek és előjelek',
    difficulty: 2,
    basedOn: 'Műveleti sorrend és zárójelek',
    levels: FELSO,
    problem: `Számítsd ki az alábbi kifejezések értékét!
a) $40 - [18 - (12 - 7)] \\cdot 2$
b) $-15 - (8 - 22) + (-3)$
c) $18 - [15 - (6 - 11)] + (-4)$`,
    steps: [
      { text: `**a)** Belülről kifelé haladunk: először a kerek zárójel $12 - 7 = 5$, majd a szögletes zárójel $[18 - 5] = 13$. Végül a szorzás után kivonás: $40 - 13 \\cdot 2 = 40 - 26 = 14$.` },
      { text: `**b)** A kerek zárójel értéke $8 - 22 = -14$. Beírva: $-15 - (-14) + (-3) = -15 + 14 - 3 = -1 - 3 = -4$. (Zárójelbontással ellenőrizve: $-15 - 8 + 22 - 3 = -4$. ✓)` },
      { text: `**c)** A legbelső zárójel: $6 - 11 = -5$. Ezután a szögletes zárójel: $15 - (-5) = 15 + 5 = 20$. Végül: $18 - 20 + (-4) = -2 - 4 = -6$.` },
    ],
    answer: `a) $14$; b) $-4$; c) $-6$.`,
  },
  {
    type: 'example',
    title: 'Hőmérséklet-változás és távolság a számegyenesen',
    difficulty: 2,
    basedOn: 'Egész számok összeadása és kivonása',
    levels: FELSO,
    problem: `a) Egy téli reggelen $-7\\ ^\\circ\\text{C}$-ot mértek. Délre $11\\ ^\\circ\\text{C}$-ot emelkedett a hőmérséklet, estére viszont $8\\ ^\\circ\\text{C}$-ot csökkent. Hány fok volt este?
b) Mennyi a $-9$ és a $+6$ számok távolsága a számegyenesen?`,
    steps: [
      {
        text: `**a)** Reggel $-7$, emelkedés $+11$: $(-7) + 11 = +4\\ ^\\circ\\text{C}$ délben. Estére $8$-at csökken: $4 - 8 = -4\\ ^\\circ\\text{C}$.`,
        figure: <IntegerNumberLine from={-8} to={6} start={-7} jump={11} step={2} caption="Reggeltől délig: −7 + 11 = +4 °C" />,
      },
      { text: `**b)** A számegyenesen a távolság a nagyobb és a kisebb különbsége: $6 - (-9) = 6 + 9 = 15$ egység. (Ellenőrzés: a $-9$-től a $0$-ig $9$, a $0$-tól a $6$-ig $6$ lépés, összesen $9 + 6 = 15$.)` },
    ],
    answer: `a) $-4\\ ^\\circ\\text{C}$; b) $15$ egység.`,
  },
  {
    type: 'example',
    title: 'Kiemelés és ügyes szorzás',
    difficulty: 2,
    basedOn: 'Ügyes számolás és a műveletek tulajdonságai',
    levels: NYOLCADIK,
    problem: `Számítsd ki minél kevesebb írásbeli számolással!
a) $37 \\cdot 48 + 37 \\cdot 52 - 700$
b) $(-18) \\cdot 64 + (-18) \\cdot 36$
c) $99 \\cdot 27 + 27$`,
    steps: [
      { text: `**a)** Emeljük ki a $37$-et az első két tagból: $37 \\cdot (48 + 52) - 700 = 37 \\cdot 100 - 700 = 3700 - 700 = 3000$.` },
      { text: `**b)** A közös tényező a $(-18)$: $(-18) \\cdot (64 + 36) = (-18) \\cdot 100 = -1800$.` },
      { text: `**c)** A végén álló $+27$ valójában $+27 \\cdot 1$: $27 \\cdot (99 + 1) = 27 \\cdot 100 = 2700$.` },
    ],
    answer: `a) $3000$; b) $-1800$; c) $2700$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ────────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Műveleti táblázat és fordított gondolkodás',
    difficulty: 3,
    basedOn: 'Hiányzó szám keresése és számpiramis',
    levels: NEGYEDIK,
    problem: `Az alábbi **összeadótáblázatban** néhány szám eltűnt (a belső mezőkben a sor és az oszlop fejlécének összege áll). Határozd meg a kérdőjelek helyére kerülő számokat!`,
    figure: (
      <OperationTableGrid
        opSymbol="+"
        headersTop={['18', '?', '45']}
        headersLeft={['12', '?']}
        cells={[
          ['30', '44', '?'],
          ['?', '61', '74'],
        ]}
      />
    ),
    steps: [
      { text: `**1. lépés (a jobb szélső oszlopból):** a második sorban a $45$ oszlopában $74$ áll, tehát a második sor fejléce $74 - 45 = 29$.` },
      { text: `**2. lépés (a középső oszlopból):** az első sorban $12 + ? = 44 \\implies$ a középső oszlop fejléce $44 - 12 = 32$. Ellenőrzés a második sorból: $29 + 32 = 61$. ✓` },
      { text: `**3. lépés (a két hiányzó belső mező):** az első sor jobb széle $12 + 45 = 57$; a második sor bal széle $29 + 18 = 47$.` },
    ],
    answer: `Felső hiányzó fejléc: $32$; bal oldali hiányzó fejléc: $29$; belső mezők: $57$ (1. sor vége) és $47$ (2. sor eleje).`,
  },
  {
    type: 'example',
    title: 'Hova kerüljön a zárójel?',
    difficulty: 3,
    basedOn: 'Műveleti sorrend és zárójelek',
    levels: NEGYEDIK,
    problem: `Tegyél ki egy zárójelpárt a $36 - 12 : 4 + 2$ kifejezésbe úgy, hogy az eredmény
a) $8$ legyen;
b) $34$ legyen;
c) $6$ legyen!`,
    steps: [
      { text: `**a)** Ha $36 - 12 = 24$-et tesszük zárójelbe: $(36 - 12) : 4 + 2 = 24 : 4 + 2 = 6 + 2 = 8$. ✓` },
      { text: `**b)** Ha a $4 + 2 = 6$-ot tesszük zárójelbe: $36 - 12 : (4 + 2) = 36 - 12 : 6 = 36 - 2 = 34$. ✓` },
      { text: `**c)** Próbáljuk zárójelbe tenni a $12 : 4 + 2$-t? Nem: $12 : 4 + 2 = 5$, $36 - 5 = 31$. Viszont ha az első kivonást és a $4$-gyel való osztást, vagyis $(36 - 12) : 4$? Az $6$, de $+2 = 8$. Akkor mi ad $6$-ot? A $36$-ot kell osztani? Ha $36 - (12 : 4 + 2)$: $31$. Nézzük még: mi lenne, ha a **két számot** fognánk át: $(36 - 12) : (4 + 2)$? Ez **két** zárójelpár lenne ($24 : 6 = 4$). Egyetlen zárójelpárral a három lehetőség: $(36 - 12) : 4 + 2 = 8$, $36 - (12 : 4) + 2 = 35$, $36 - 12 : (4 + 2) = 34$, $36 - (12 : 4 + 2) = 31$, $(36 - 12 : 4) + 2 = 35$. Tehát **egyetlen zárójelpárral nem kaphatunk 6-ot** — éppen ez a felvételi ellenőrző kérdés tanulsága: a lehetőségeket szisztematikusan végigpróbáljuk!` },
    ],
    answer: `a) $(36 - 12) : 4 + 2 = 8$; b) $36 - 12 : (4 + 2) = 34$; c) egyetlen zárójelpárral nem állítható elő $6$.`,
  },
  {
    type: 'example',
    title: 'Egész számos számpiramis',
    difficulty: 3,
    basedOn: 'Hiányzó szám keresése és számpiramis',
    levels: HATODIK,
    problem: `Az alábbi számpiramisban minden tégla az alatta lévő két szám **összege**. Határozd meg a kérdőjellel jelölt számokat!`,
    figure: (
      <NumberPyramid
        rows={[
          ['−2'],
          ['5', '?'],
          ['?', '−4', '?'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    steps: [
      { text: `**1. lépés (a csúcs alatti jobb tégla):** $5 + ? = -2 \\implies ? = -2 - 5 = -7$.` },
      { text: `**2. lépés (a harmadik sor bal téglája):** az $5$-ös alól jön, ahol a jobb oldal $-4$, tehát $? + (-4) = 5 \\implies ? = 5 - (-4) = 9$.` },
      { text: `**3. lépés (a harmadik sor jobb téglája):** a $-7$-es alól jön: $(-4) + ? = -7 \\implies ? = -7 - (-4) = -7 + 4 = -3$.` },
      { text: `**Ellenőrzés:** $9 + (-4) = 5$, $(-4) + (-3) = -7$, és $5 + (-7) = -2$. ✓` },
    ],
    answer: `Második sor jobb oldala: $-7$; harmadik sor: $9$ (bal) és $-3$ (jobb).`,
  },
  {
    type: 'example',
    title: 'Kifejezés értéke kerek és szögletes zárójellel',
    difficulty: 3,
    basedOn: 'Műveleti sorrend és zárójelek',
    levels: HATODIK,
    problem: `Számítsd ki az alábbi kifejezések értékét!
a) $25 - [14 - (9 - 16)] + \\lvert -12 + 5 \\rvert$
b) $30 - [-8 - (15 - 22)] - \\lvert 4 - 11 \\rvert$`,
    steps: [
      { text: `**a)** Először a belső kerek zárójelet és az abszolút értéken belüli részt számoljuk ki: $9 - 16 = -7$ és $-12 + 5 = -7$.` },
      { text: `A szögletes zárójel belseje: $14 - (-7) = 14 + 7 = 21$. Az abszolút érték: $\\lvert -7 \\rvert = 7$. Visszaírva: $25 - 21 + 7 = 4 + 7 = 11$.` },
      { text: `**b)** A kerek zárójel: $15 - 22 = -7$, az abszolút érték: $\\lvert 4 - 11 \\rvert = \\lvert -7 \\rvert = 7$.` },
      { text: `A szögletes zárójel belseje: $-8 - (-7) = -8 + 7 = -1$. Visszaírva: $30 - (-1) - 7 = 30 + 1 - 7 = 24$.` },
    ],
    answer: `a) $11$; b) $24$.`,
  },
  {
    type: 'example',
    title: 'Összetett kifejezés hatvánnyal és abszolút értékkel',
    difficulty: 3,
    basedOn: 'Egész számok szorzása és osztása',
    levels: NYOLCADIK,
    problem: `Számítsd ki pontosan:
a) $[(-18) : 3 + (-2)^3] \\cdot \\lvert -5 \\rvert - (-4)^2 : 2$
b) $(-1)^{2025} \\cdot (-3)^2 - (-3^2) \\cdot 2$`,
    figure: <SignRulesBox mode="mul" />,
    steps: [
      { text: `**a)** Először a hatványok és az abszolút érték: $(-2)^3 = -8$, $(-4)^2 = +16$, $\\lvert -5 \\rvert = 5$.` },
      { text: `A szögletes zárójel belseje: $(-18) : 3 = -6$, így $-6 + (-8) = -14$. Ezután szorzás és osztás: $(-14) \\cdot 5 = -70$ és $16 : 2 = 8$, végül $-70 - 8 = -78$.` },
      { text: `**b)** Vigyázz a zárójelre! $(-1)^{2025} = -1$ (páratlan kitevő), $(-3)^2 = +9$, viszont $-3^2 = -(3 \\cdot 3) = -9$.` },
      { text: `Beírva: $(-1) \\cdot 9 - (-9) \\cdot 2 = -9 - (-18) = -9 + 18 = 9$.` },
    ],
    answer: `a) $-78$; b) $9$.`,
  },
  {
    type: 'example',
    title: 'Egymásba ágyazott zárójelek és törtvonalas kifejezések',
    difficulty: 3,
    basedOn: 'Összetett, egymásba ágyazott zárójelek és törtvonal mint zárójel',
    levels: NYOLCADIK,
    problem: `Számítsd ki az alábbi kifejezések pontos értékét!
a) $20 - \\{ 12 - [ 5 - (8 - 13) ] \\} \\cdot (-2)$
b) $-\\frac{18 - (-3)^2}{1 - 4} + \\frac{(-2)^3 + 20}{-6}$`,
    figure: <NestedBracketsDiagram />,
    steps: [
      { text: `**a)** Haladjunk belülről kifelé: először a kerek zárójel $8 - 13 = -5$.` },
      { text: `A szögletes zárójel: $5 - (-5) = 5 + 5 = 10$. A kapcsos zárójel: $12 - 10 = 2$.` },
      { text: `Szorzás, majd kivonás: $20 - 2 \\cdot (-2) = 20 - (-4) = 20 + 4 = 24$.` },
      { text: `**b)** Számoljuk ki külön az első tört számlálóját és nevezőjét: $18 - (-3)^2 = 18 - 9 = 9$ és $1 - 4 = -3$, így a tört $\\frac{9}{-3} = -3$. Az előtte álló mínuszjellel: $-(-3) = +3$.` },
      { text: `A második tört számlálója: $(-2)^3 + 20 = -8 + 20 = 12$, nevezője $-6$, így $\\frac{12}{-6} = -2$. Összeadva: $3 + (-2) = 1$.` },
    ],
    answer: `a) $24$; b) $1$.`,
  },
  {
    type: 'example',
    title: 'Műveleti jelek és ügyes csoportosítás',
    difficulty: 3,
    basedOn: 'Ügyes számolás és a műveletek tulajdonságai',
    levels: NYOLCADIK,
    problem: `a) Számítsd ki az alábbi összeg értékét:
$$
1 - 2 + 3 - 4 + 5 - 6 + \\dots + 99 - 100
$$
b) Mennyi a $27 \\cdot (-14) + 27 \\cdot 24 - 17 \\cdot 10$ kifejezés értéke?`,
    steps: [
      { text: `**a)** Párosítsuk a szomszédos tagokat kettesével: $(1 - 2) + (3 - 4) + (5 - 6) + \\dots + (99 - 100)$.` },
      { text: `Minden pár értéke $-1$. Mivel $1$-től $100$-ig $100$ szám van, ez pontosan $100 : 2 = 50$ pár. Tehát az összeg $50 \\cdot (-1) = -50$.` },
      { text: `**b)** Emeljük ki a $27$-et az első két tagból: $27 \\cdot (-14 + 24) - 17 \\cdot 10 = 27 \\cdot 10 - 17 \\cdot 10 = (27 - 17) \\cdot 10 = 10 \\cdot 10 = 100$.` },
    ],
    answer: `a) $-50$; b) $100$.`,
  },

  // ── Tipikus hibák ────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Szorzás az osztás előtt',
    wrong: `$48 : 6 \\cdot 2 = 48 : 12 = 4$.`,
    why: `Az osztás és a szorzás azonos rangú műveletek; nem a szorzás az erősebb, hanem **balról jobbra** kell haladni.`,
    right: `$48 : 6 \\cdot 2 = 8 \\cdot 2 = 16$.`,
  },
  {
    type: 'mistake',
    title: 'Kivonandó keresésénél összead',
    levels: NEGYEDIK,
    wrong: `„Ha $70 - \\square = 28$, akkor $\\square = 70 + 28 = 98$.”`,
    why: `A $70$-ből vettünk el valamit, és $28$ maradt — tehát a kivonandó **kisebb** kell legyen $70$-nél! Összeadni csak akkor szabad, ha a kisebbítendőt keressük ($\\square - 28 = 70$).`,
    right: `$\\square = 70 - 28 = 42$. Ellenőrzés: $70 - 42 = 28$.`,
  },
  {
    type: 'mistake',
    title: 'Zárójel előtti mínusz elhagyása',
    levels: FELSO,
    wrong: `$20 - (12 - 5) = 20 - 12 - 5 = 3$.`,
    why: `A zárójel előtti mínuszjel a zárójel **egészére** vonatkozik: ha felbontjuk a zárójelet, a belső $-5$-ből $+5$ lesz! (Vagy számold ki előbb a zárójelet: $12 - 5 = 7$.)`,
    right: `$20 - (12 - 5) = 20 - 7 = 13$ (zárójelbontással: $20 - 12 + 5 = 13$).`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a (−3)²-et és a −3²-et',
    levels: NYOLCADIK,
    wrong: `„$-3^2 = +9$, mert mínusz szor mínusz az plusz.”`,
    why: `A hatványozás erősebb a mínuszjelnél, ha nincs zárójel! A $-3^2$ jelentése $-(3 \\cdot 3) = -9$.`,
    right: `$(-3)^2 = (-3) \\cdot (-3) = +9$, míg $-3^2 = -9$.`,
  },
  {
    type: 'mistake',
    title: 'Elhagyja a láthatatlan zárójelet a törtvonalnál',
    levels: NYOLCADIK,
    wrong: `$-\\frac{12 - 4}{2} = -6 - 4 = -10$, vagy $\\frac{12 - 4}{2} = 12 - 2 = 10$.`,
    why: `A törtvonal a teljes számlálót és a teljes nevezőt összefogja, és a tört előtti mínuszjel az **egész hányadosra** vonatkozik — külön tagot nem szabad elosztani a nevezővel.`,
    right: `$-\\frac{12 - 4}{2} = -\\frac{8}{2} = -4$.`,
  },
  {
    type: 'tip',
    title: 'Húzd alá a következő lépést!',
    body: `Hosszabb kifejezésnél ceruzával húzd alá azt az **egyetlen** műveletet, amit éppen elvégzel (belülről kifelé a zárójelet, vagy a következő szorzást/osztást), és a kifejezés többi részét pontosan másold le alá! Így nem marad le semmilyen előjel vagy tag.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz visszafelé vagy becsléssel!',
    body: `Ha hiányzó számot találtál egy számpiramisban vagy táblázatban, **helyettesítsd vissza** és számold végig alulról felfelé! Írásbeli műveleteknél pedig egy gyors kerekített becslés azonnal leleplezi a nagyságrendi hibát.`,
  },

  // ── Így jöhet a felvételin ───────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Műveleti sorrend, ügyes számolás és számpiramis',
    points: 4,
    levels: NEGYEDIK,
    problem: `a) Számítsd ki: $64 : 8 \\cdot 2 + (30 - 18) : 4$!
b) Számold ki ügyesen: $25 \\cdot 39 \\cdot 4$!
c) Töltsd ki a számpiramis hiányzó helyeit! (Minden tégla az alatta lévő két szám összege.)`,
    figure: (
      <NumberPyramid
        rows={[
          ['90'],
          ['42', '?'],
          ['?', '23', '?'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    steps: [
      { text: `**a)** Zárójel: $30 - 18 = 12$. Balról jobbra osztás és szorzás: $64 : 8 \\cdot 2 = 8 \\cdot 2 = 16$, és $12 : 4 = 3$. Összeadás: $16 + 3 = 19$.` },
      { text: `**b)** Csoportosítással: $(25 \\cdot 4) \\cdot 39 = 100 \\cdot 39 = 3900$.` },
      { text: `**c)** A második sor jobb téglája: $90 - 42 = 48$. A harmadik sor bal téglája: $42 - 23 = 19$. A harmadik sor jobb téglája: $48 - 23 = 25$. Ellenőrzés: $19 + 23 = 42$, $23 + 25 = 48$, $42 + 48 = 90$. ✓` },
    ],
    answer: `a) $19$; b) $3900$; c) második sor: $48$, harmadik sor: $19$ és $25$.`,
    scoring: [
      `a) 1 pont: helyes végeredmény (19).`,
      `b) 1 pont: helyes eredmény (3900).`,
      `c) 2 pont: 1 pont a 48-ért, 1 pont a 19-ért és 25-ért együtt.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Zárójelek, negatív számok és hőmérséklet',
    points: 5,
    levels: HATODIK,
    problem: `a) Számítsd ki: $52 - [24 - (17 - 9)] \\cdot 3$!
b) Számítsd ki: $(-14) - (-9) + \\lvert -6 \\rvert$!
c) Egy hegycsúcson hétfő reggel $-9\\ ^\\circ\\text{C}$ volt. Kedd reggelre $5\\ ^\\circ\\text{C}$-kal hidegebb lett, szerda reggelre viszont $8\\ ^\\circ\\text{C}$-ot melegedett. Hány fok volt szerda reggel, és hány fok a különbség a hétfői és a keddi hőmérséklet között?`,
    steps: [
      { text: `**a)** Kerek zárójel: $17 - 9 = 8$. Szögletes zárójel: $24 - 8 = 16$. Szorzás: $16 \\cdot 3 = 48$. Kivonás: $52 - 48 = 4$.` },
      { text: `**b)** $(-14) - (-9) = -14 + 9 = -5$, és $\\lvert -6 \\rvert = 6$, így $-5 + 6 = 1$.` },
      { text: `**c)** Kedd reggel: $-9 - 5 = -14\\ ^\\circ\\text{C}$. Szerda reggel: $-14 + 8 = -6\\ ^\\circ\\text{C}$. A hétfői ($-9$) és a keddi ($-14$) hőmérséklet különbsége $5\\ ^\\circ\\text{C}$.` },
    ],
    answer: `a) $4$; b) $1$; c) szerda reggel $-6\\ ^\\circ\\text{C}$, a különbség $5\\ ^\\circ\\text{C}$.`,
    scoring: [
      `a) 2 pont: 1 pont a szögletes zárójel ($16$) helyes értékéért, 1 pont a végeredményért ($4$).`,
      `b) 1 pont: helyes végeredmény ($1$).`,
      `c) 2 pont: 1 pont a szerdai hőmérsékletért ($-6\\ ^\\circ\\text{C}$), 1 pont a különbségért ($5\\ ^\\circ\\text{C}$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett kifejezések és ügyes számolás',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Számítsd ki a kifejezés értékét:
$$
[(-24) : (-6) - (-3)^2] \\cdot \\lvert -4 \\rvert - (-15)
$$
b) Számold ki ügyesen, kiemeléssel:
$$
43 \\cdot 78 + 43 \\cdot 22 - 43 \\cdot 10
$$
c) Pótold a hiányzó számot úgy, hogy az egyenlőség igaz legyen:
$$
(-18) - 4 \\cdot \\square = 14
$$`,
    steps: [
      { text: `**a)** $(-24) : (-6) = +4$ és $(-3)^2 = +9$, ezért a szögletes zárójel $4 - 9 = -5$. Szorzás: $(-5) \\cdot \\lvert -4 \\rvert = (-5) \\cdot 4 = -20$. Végül $-20 - (-15) = -20 + 15 = -5$.` },
      { text: `**b)** Kiemeljük a $43$-at: $43 \\cdot (78 + 22 - 10) = 43 \\cdot 90 = 3870$.` },
      { text: `**c)** $-18 - 4 \\cdot \\square = 14 \\implies -4 \\cdot \\square = 14 - (-18) = 32 \\implies \\square = 32 : (-4) = -8$. Ellenőrzés: $(-18) - 4 \\cdot (-8) = -18 + 32 = 14$. ✓` },
    ],
    answer: `a) $-5$; b) $3870$; c) $\\square = -8$.`,
    scoring: [
      `a) 2 pont: 1 pont a szögletes zárójel ($-5$) helyes értékéért, 1 pont a végeredményért ($-5$).`,
      `b) 2 pont: 1 pont a helyes kiemelésért, 1 pont a végeredményért ($3870$).`,
      `c) 2 pont: 1 pont a $-4 \\cdot \\square = 32$ felírásáért, 1 pont a $\\square = -8$ megoldásért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés vagy szabály nem világos, nézd át újra a Tananyag fülön!',
  },
];
