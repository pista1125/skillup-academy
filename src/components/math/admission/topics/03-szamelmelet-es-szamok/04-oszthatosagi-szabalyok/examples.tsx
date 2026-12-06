import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeSplitCard,
  DigitSumDiagram,
  LastDigitsHighlight,
  MissingDigitPattern,
  ParityRulesGrid,
  SumDiffDivisibilityDiagram,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const oszthatosagExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén az oszthatósági szabályok szinte mindig **több feltétel együttes teljesítésével** jelennek meg: **két hiányzó számjegy** megkeresése (pl. $\\overline{3a7b}$ osztható 36-tal vagy 45-tel), **számkártyás** vagy **megszámolós** feladatok (hány olyan négyjegyű szám van, amely osztható 12-vel vagy 15-tel), illetve **paritási** érvelés. A kulcs a **relatív prím tényezőkre bontás** és az, hogy **mindig a végződést kötő szabállyal** induljunk.`,
    typicalTasks: [
      'Milyen számjegyek állhatnak az $a$ és a $b$ helyén, ha a $\\overline{5a3b}$ négyjegyű szám osztható 36-tal?',
      'Hány olyan háromjegyű szám alkotható az 1, 2, 3, 5, 6 jegyekből ismétlés nélkül, amely osztható 15-tel?',
      'Igaz-e, hogy minden 2-vel és 6-tal osztható szám osztható 12-vel? Indokold példával vagy ellenpéldával!',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a leggyakoribbak a **válogatós** feladatok (mely számok oszthatók 3-mal, 4-gyel, 9-cel, 25-tel), az **egy hiányzó számjegy** pótlása (összes megoldás, legkisebb/legnagyobb), valamint a **6-tal osztható** vagy több feltételnek megfelelő számok kikeresése adott számkártyákból.`,
    typicalTasks: [
      'Írj a $\\overline{7a42}$ számban az $a$ helyére olyan számjegyeket, hogy a szám osztható legyen 3-mal! Add meg az összeset!',
      'A 0, 2, 5, 7 számkártyákból rakd ki a legnagyobb négyjegyű számot, amely osztható 4-gyel!',
      'Melyik a legkisebb négyjegyű szám, amely osztható 9-cel és 25-tel is?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a **páros és páratlan** számok tulajdonságai, a **2-vel, 5-tel és 10-zel** való oszthatóság gyors felismerése, valamint a **számkártyás** és **hétköznapi szöveges** oszthatósági feladatok (pl. maradék nélküli szétosztás) szerepelnek.`,
    typicalTasks: [
      'Karikázd be az alábbiak közül a 2-vel, az 5-tel és a 10-zel osztható számokat!',
      'A 3, 0, 8, 5 számkártyákból rakd ki a legnagyobb és a legkisebb 5-tel osztható négyjegyű számot!',
      'Kiszámolás nélkül döntsd el, páros vagy páratlan lesz-e a $47 \\cdot 25 + 19 \\cdot 13$ eredménye!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Oszthatóság 2-vel, 5-tel és 10-zel',
    difficulty: 1,
    basedOn: 'Oszthatóság 2-vel, 5-tel és 10-zel',
    levels: NEGYEDIK,
    problem: `Vizsgáld meg az alábbi számokat: **234, 515, 1800, 709, 4050, 912**!
a) Melyek oszthatók **2-vel**?
b) Melyek oszthatók **5-tel**?
c) Melyek oszthatók **10-zel**?
d) Van-e olyan szám köztük, amelyik **sem 2-vel, sem 5-tel** nem osztható?`,
    steps: [
      {
        text: `Minden esetben csak az **utolsó (egyesek)** számjegyet figyeljük:
- **a) 2-vel oszthatók** (párosak, végük 0, 2, 4, 6, 8): **234, 1800, 4050, 912**.
- **b) 5-tel oszthatók** (végük 0 vagy 5): **515, 1800, 4050**.`,
        figure: (
          <LastDigitsHighlight
            digits={['4', '0', '5', '0']}
            highlightCount={1}
            divisorLabel="A 4050 utolsó jegye 0"
            ruleNote="0-ra végződik → 2-vel, 5-tel és 10-zel is osztható!"
          />
        ),
      },
      {
        text: `**c) 10-zel oszthatók** (végük 0): **1800, 4050**. (Figyeld meg: pontosan azok, amelyek a 2-vel és 5-tel oszthatók közé is bekerültek!)`,
      },
      {
        text: `**d)** A **709** utolsó jegye 9, tehát páratlan (nem osztható 2-vel), és nem 0-ra vagy 5-re végződik (nem osztható 5-tel).`,
      },
    ],
    answer: `a) 234, 1800, 4050, 912; b) 515, 1800, 4050; c) 1800, 4050; d) igen, a 709.`,
  },
  {
    type: 'example',
    title: 'Paritás megállapítása számolás nélkül',
    difficulty: 1,
    basedOn: 'Páros és páratlan számok, paritás',
    problem: `Kiszámolás **nélkül** döntsd el, **páros** vagy **páratlan** lesz-e a műveletek eredménye!
a) $347 + 819$
b) $524 - 187$
c) $15 \\cdot 27 \\cdot 42 \\cdot 91$
d) $13 \\cdot 15 + 21 \\cdot 19$`,
    steps: [
      {
        text: `**a)** Mindkét szám páratlan ($7$ és $9$ az utolsó jegy). Két páratlan szám összege mindig **páros**.`,
        figure: <ParityRulesGrid />,
      },
      {
        text: `**b)** Az $524$ páros, a $187$ páratlan. Páros és páratlan szám különbsége mindig **páratlan**.`,
      },
      {
        text: `**c)** A szorzatban szerepel a $42$, ami páros. Ha egy szorzatnak van legalább egy páros tényezője, az egész szorzat **páros**.`,
      },
      {
        text: `**d)** Az első szorzat ($13 \\cdot 15$) két páratlan szám szorzata → **páratlan**. A második szorzat ($21 \\cdot 19$) szintén **páratlan**. Két páratlan szám összege pedig **páros**!`,
      },
    ],
    answer: `a) páros; b) páratlan; c) páros; d) páros.`,
  },
  {
    type: 'example',
    title: 'Oszthatóság 4-gyel, 25-tel, 100-zal és 8-cal',
    difficulty: 1,
    basedOn: 'Oszthatóság 4-gyel, 25-tel, 100-zal és 8-cal',
    levels: FELSO,
    problem: `Vizsgáld meg az alábbi számokat: **3416, 7250, 5800, 9124, 4375**!
a) Melyek oszthatók **4-gyel**?
b) Melyek oszthatók **25-tel**?
c) Melyek oszthatók **100-zal**?
d) A 4-gyel oszthatók közül melyik osztható **8-cal** is?`,
    steps: [
      {
        text: `**a) 4-gyel** az utolsó két jegyből képzett szám alapján:
- $34\\mathbf{16}$: $16 : 4 = 4$ ✓
- $72\\mathbf{50}$: $50$ nem osztható 4-gyel
- $58\\mathbf{00}$: $00$ (azaz $0$) osztható 4-gyel ✓
- $91\\mathbf{24}$: $24 : 4 = 6$ ✓
- $43\\mathbf{75}$: páratlan, így 4-gyel sem osztható.
Tehát **3416, 5800, 9124**.`,
        figure: (
          <LastDigitsHighlight
            digits={['3', '4', '1', '6']}
            highlightCount={2}
            divisorLabel="3416 → utolsó két jegy: 16"
            ruleNote="16 osztható 4-gyel → 3416 is osztható 4-gyel!"
          />
        ),
      },
      {
        text: `**b) 25-tel** akkor osztható, ha az utolsó két jegy 00, 25, 50 vagy 75: **7250, 5800, 4375**.`,
      },
      {
        text: `**c) 100-zal** akkor osztható, ha az utolsó két jegy 00: csak az **5800**.`,
      },
      {
        text: `**d) 8-cal** az utolsó három jegy alapján:
- $3\\mathbf{416}$: $416 : 8 = 52$ ✓ (4 százas + 16, mindkettő osztható 8-cal!)
- $5\\mathbf{800}$: $800 : 8 = 100$ ✓
- $9\\mathbf{124}$: $124 : 8 = 15$, maradék $4$ ✗ (a 100-as jegy páratlan, de a 24 osztható 8-cal, így 4 maradékot ad).
Tehát **3416 és 5800**.`,
      },
    ],
    answer: `a) 3416, 5800, 9124; b) 7250, 5800, 4375; c) 5800; d) 3416 és 5800.`,
  },
  {
    type: 'example',
    title: 'Oszthatóság 3-mal, 9-cel és 6-tal',
    difficulty: 1,
    basedOn: 'Oszthatóság 3-mal és 9-cel',
    levels: FELSO,
    problem: `Döntsd el osztás nélkül a **4725**, a **6138** és a **5043** számokról, hogy oszthatók-e **3-mal**, **9-cel** és **6-tal**!`,
    steps: [
      {
        text: `Számoljuk ki mindhárom szám számjegyeinek összegét:
- **4725:** $4 + 7 + 2 + 5 = 18$. Mivel $18$ osztható $9$-cel (és így $3$-mal is), a **4725** osztható **3-mal és 9-cel** is. Páratlan ($5$-re végződik), ezért **6-tal nem** osztható.`,
        figure: (
          <DigitSumDiagram
            digits={['6', '1', '3', '8']}
            sum="18"
            note="6138: páros ÉS 18 osztható 9-cel → 3-mal, 6-tal, 9-cel is osztható!"
          />
        ),
      },
      {
        text: `- **6138:** $6 + 1 + 3 + 8 = 18$, tehát osztható **3-mal és 9-cel**. Ráadásul páros (8-ra végződik), tehát **2-vel és 3-mal is** osztható, így **6-tal is** osztható!`,
      },
      {
        text: `- **5043:** $5 + 0 + 4 + 3 = 12$. Osztható **3-mal**, de **9-cel nem** ($12$ nem osztható $9$-cel). Páratlan, ezért **6-tal sem** osztható.`,
      },
    ],
    answer: `4725: 3-mal és 9-cel; 6138: 3-mal, 6-tal és 9-cel; 5043: csak 3-mal.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Számkártyákból 5-tel és 10-zel osztható számok',
    difficulty: 2,
    basedOn: 'Számkártyás és szöveges oszthatósági feladatok',
    levels: NEGYEDIK,
    problem: `Négy számkártyád van: **6, 0, 5, 2**. Mindegyiket pontosan egyszer használva négyjegyű számokat raksz ki.
a) Melyik a **legnagyobb** 5-tel osztható szám?
b) Melyik a **legkisebb** 5-tel osztható szám?
c) Melyik a **legkisebb** 10-zel osztható szám?`,
    steps: [
      {
        text: `**a) Legnagyobb 5-tel osztható:** a végére 0 vagy 5 kerülhet. Ha a **0** kerül a végére, a nagyobb értékű **5-ös** elöl maradhat: a maradék 6, 5, 2 csökkenő sorrendben → **6520**. (Ha az 5 lenne hátul, csak 6205 lenne, ami kisebb!)`,
      },
      {
        text: `**b) Legkisebb 5-tel osztható:** 0-val nem kezdődhet! Ha az **5** kerül a végére, az elejére kerülhet a legkisebb nem nulla jegy (**2**), mellé a **0**, majd a **6**: **2065**. (Ha a 0 lenne a végén, a legkisebb 2560 lenne, ami nagyobb.)`,
        figure: (
          <MissingDigitPattern
            slots={[
              { value: '2', label: 'legkisebb ≠ 0', accent: 'indigo' },
              { value: '0', label: '0 a 2. helyre!', accent: 'fixed' },
              { value: '6', label: 'maradék', accent: 'fixed' },
              { value: '5', label: '5-tel osztható', accent: 'purple' },
            ]}
            footer="Legkisebb 5-tel osztható: 2065 < 2560"
          />
        ),
      },
      {
        text: `**c) Legkisebb 10-zel osztható:** a végére kötelező a **0**. A maradék 2, 5, 6 kártyákat növekvő sorrendbe tesszük → **2560**.`,
      },
    ],
    answer: `a) 6520; b) 2065; c) 2560.`,
  },
  {
    type: 'example',
    title: 'Szétosztás maradék nélkül',
    difficulty: 2,
    basedOn: 'Számkártyás és szöveges oszthatósági feladatok',
    levels: NEGYEDIK,
    problem: `Egy pékségben **135** kiflit sütöttek reggel, délután pedig még valamennyit, így összesen **210** kifli lett.
a) El lehet-e csomagolni a reggeli **135** kiflit maradék nélkül **5-ösével**? És **2-esével**?
b) El lehet-e csomagolni a napi **210** kiflit maradék nélkül **10-esével**? Hány csomag lesz?
c) A délután sütött kiflik száma **páros** vagy **páratlan**? Számold is ki!`,
    steps: [
      {
        text: `**a)** A **135** utolsó jegye 5, így **5-ösével** elcsomagolható ($135 : 5 = 27$ csomag). Páratlan, ezért **2-esével nem** csomagolható el maradék nélkül.`,
      },
      {
        text: `**b)** A **210** utolsó jegye 0, ezért **10-esével** elcsomagolható: $210 : 10 = \\mathbf{21}$ csomag lesz.`,
      },
      {
        text: `**c)** A reggeli 135 **páratlan**, az összeg (210) **páros**. Páratlan + **páratlan** = páros, tehát a délután sütött kiflik száma biztosan **páratlan**! Valóban: $210 - 135 = 75$ (páratlan).`,
      },
    ],
    answer: `a) 5-ösével igen (27 csomag), 2-esével nem; b) igen, 21 csomag; c) páratlan (75 db).`,
  },
  {
    type: 'example',
    title: 'Egy hiányzó számjegy pótlása',
    difficulty: 2,
    basedOn: 'Hiányzó számjegyek és 11-gyel oszthatóság',
    levels: HATODIK,
    problem: `Milyen számjegyek írhatók az $a$ helyére, hogy a szám teljesítse a feltételt? Add meg az **összes** megoldást!
a) $\\overline{6a2}$ osztható legyen **4-gyel**.
b) $\\overline{5a74}$ osztható legyen **3-mal**.
c) $\\overline{27a8}$ osztható legyen **9-cel**.`,
    steps: [
      {
        text: `**a)** A 4-gyel oszthatóságnál az utolsó két jegy ($\\overline{a2}$) számít. Mely 2-re végződő kétjegyű számok oszthatók 4-gyel (a 02-től a 92-ig)?
$12, 32, 52, 72, 92$ (vagyis $a$ minden páratlan jegy lehet: **1, 3, 5, 7, 9**).`,
      },
      {
        text: `**b)** Az ismert jegyek összege: $5 + 7 + 4 = 16$. A 16-hoz $a$-t ($0 \\le a \\le 9$) adva 3-mal osztható számot kell kapni ($18, 21, 24$):
- $16 + a = 18 \\implies a = 2$
- $16 + a = 21 \\implies a = 5$
- $16 + a = 24 \\implies a = 8$
Tehát $a \\in \\{\\mathbf{2, 5, 8}\\}$.`,
      },
      {
        text: `**c)** Az ismert jegyek összege: $2 + 7 + 8 = 17$. A 17 és $17 + 9 = 26$ között egyetlen 9-cel osztható szám van: a **18**. Így $17 + a = 18 \\implies a = \\mathbf{1}$.`,
      },
    ],
    answer: `a) 1, 3, 5, 7, 9; b) 2, 5, 8; c) 1.`,
  },
  {
    type: 'example',
    title: 'Számkártyák és 4-gyel, 6-tal, 25-tel való oszthatóság',
    difficulty: 2,
    basedOn: 'Számkártyás és szöveges oszthatósági feladatok',
    levels: FELSO,
    problem: `A **0, 2, 5, 7** számkártyák mindegyikét pontosan egyszer felhasználva négyjegyű számokat alkotunk.
a) Melyik a **legnagyobb** **4-gyel** osztható szám?
b) Melyik a **legkisebb** **25-tel** osztható szám?
c) Alkotható-e belőlük **6-tal** osztható négyjegyű szám?`,
    steps: [
      {
        text: `**a) Legnagyobb 4-gyel osztható:** az utolsó két jegy párosra végződjön (0 vagy 2). A lehetséges 4-gyel osztható végződések a kártyákból: **20**, **52**, **72** (a 02, 50, 70 nem osztható 4-gyel).
Hogy a szám a **legnagyobb** legyen, a legnagyobb jegyek (7 és 5) kerüljenek előre: ha a végződés **20**, elöl marad a **75**, így **7520**! (A 7052 vagy 5072 kisebb.)`,
      },
      {
        text: `**b) Legkisebb 25-tel osztható:** az utolsó két jegy csak **25**, **50** vagy **75** lehet (00-hoz nincs két 0).
- ha a végződés **25**: marad a 0 és a 7 → az eleje csak **70** lehet → **7025**;
- ha a végződés **50**: marad a 2 és a 7 → a kisebb kezdés **27** → **2750**;
- ha a végződés **75**: marad a 0 és a 2 → **2075**!
A legkisebb tehát a **2075**.`,
      },
      {
        text: `**c) Osztható-e 6-tal?** Akármilyen sorrendbe tesszük a 4 kártyát, a számjegyek összege mindig $0 + 2 + 5 + 7 = \\mathbf{14}$. Mivel $14$ **nem** osztható 3-mal, egyetlen kirakható szám sem osztható 3-mal, így **6-tal sem**!`,
      },
    ],
    answer: `a) 7520; b) 2075; c) nem, mert a jegyek összege mindig 14, ami nem osztható 3-mal.`,
  },
  {
    type: 'example',
    title: 'Összetett oszthatóság: 12, 15, 18, 45',
    difficulty: 2,
    basedOn: 'Összetett oszthatóság: 6, 12, 15, 18, 36, 45',
    levels: NYOLCADIK,
    problem: `Állapítsd meg osztás nélkül a **4320** és az **5175** számról, hogy az alábbiak közül melyekkel osztható: **12, 15, 18, 45**!`,
    steps: [
      {
        text: `Előbb bontsuk az osztókat **relatív prím** tényezőkre:
- $12 = 3 \\cdot 4$ | $15 = 3 \\cdot 5$ | $18 = 2 \\cdot 9$ | $45 = 5 \\cdot 9$.`,
        figure: <CompositeSplitCard />,
      },
      {
        text: `**4320:**
- Jegyösszege: $4 + 3 + 2 + 0 = 9$ → osztható **3-mal és 9-cel**.
- Utolsó jegye $0$ → osztható **2-vel és 5-tel**.
- Utolsó két jegye $20$ → osztható **4-gyel**.
Tehát mind a négy feltétel teljesül: a **4320** osztható **12-vel, 15-tel, 18-cal és 45-tel is**!`,
      },
      {
        text: `**5175:**
- Jegyösszege: $5 + 1 + 7 + 5 = 18$ → osztható **3-mal és 9-cel**.
- Utolsó jegye $5$ → osztható **5-tel**, de **nem páros** (tehát sem 2-vel, sem 4-gyel nem osztható).
Így az **5175** osztható **15-tel** ($3$ és $5$) és **45-tel** ($5$ és $9$), de **nem** osztható **12-vel** és **18-cal**.`,
      },
    ],
    answer: `4320: mind a néggyel (12, 15, 18, 45); 5175: csak 15-tel és 45-tel.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Összetett feltételek kártyákkal és paritással',
    difficulty: 3,
    basedOn: 'Számkártyás és szöveges oszthatósági feladatok',
    levels: NEGYEDIK,
    problem: `Az **1, 2, 5, 8** kártyák mindegyikét pontosan egyszer felhasználva négyjegyű számokat rakunk ki.
a) Hány olyan kirakható négyjegyű szám van, amely osztható **5-tel**?
b) Hány olyan kirakható négyjegyű szám van, amely **páratlan**?
c) Melyik a legnagyobb kirakható szám, amely **páros**, de **nem osztható 10-zel**?`,
    steps: [
      {
        text: `**a) 5-tel osztható:** mivel 0-ás kártya nincs, az utolsó jegy **csak az 5** lehet!
Az első három helyre a maradék 3 kártyát (**1, 2, 8**) tesszük minden lehetséges sorrendben:
- 1-gyel kezdődők: **1285, 1825** (2 db)
- 2-vel kezdődők: **2185, 2815** (2 db)
- 8-cal kezdődők: **8125, 8215** (2 db)
Összesen **6 darab** ilyen szám van.`,
      },
      {
        text: `**b) Páratlan számok:** az utolsó jegy **1 vagy 5** lehet.
- Ha a végén **5** van: az előbb láttuk, hogy **6** szám.
- Ha a végén **1** van: az első három jegy a 2, 5, 8 kártyákból szintén **6** sorrendben rakható ki.
Összesen $6 + 6 = \\mathbf{12}$ páratlan szám alkotható.`,
      },
      {
        text: `**c) Legnagyobb páros, nem osztható 10-zel:** a négyjegyűek közt nincs 0, ezért egyik sem osztható 10-zel! Páros végződéshez a kisebbik páros jegyet (**2**) tesszük a végére, hogy a 8 elöl maradhasson → **8512**.`,
      },
    ],
    answer: `a) 6 darab; b) 12 darab; c) 8512.`,
  },
  {
    type: 'example',
    title: 'Két feltétel egyszerre: legnagyobb és legkisebb szám',
    difficulty: 3,
    basedOn: 'Hiányzó számjegyek és 11-gyel oszthatóság',
    levels: HATODIK,
    problem: `a) Melyik a **legkisebb** négyjegyű szám, amely osztható **9-cel** és **25-tel** is?
b) A $\\overline{4a5b}$ négyjegyű szám osztható **6-tal** és **5-tel** is. Milyen számjegyek állhatnak az $a$ és a $b$ helyén? Add meg a **legnagyobb** ilyen számot!`,
    steps: [
      {
        text: `**a)** Ha egy szám osztható 25-tel, az utolsó két jegye **00, 25, 50 vagy 75**.
A legkisebb négyjegyű számhoz az első két jegy legyen a lehető legkisebb (10):
- $1000$: jegyösszeg $1$ (nem jó)
- $1025$: jegyösszeg $8$ (nem jó)
- $1050$: jegyösszeg $6$ (nem jó)
- $1075$: jegyösszeg $13$ (nem jó)
Lépjünk az **11** elejűekre: $1125$ → jegyösszeg $1 + 1 + 2 + 5 = 9$, osztható 9-cel! (Az $1100$ jegyösszege csak 2.) Tehát a legkisebb ilyen szám az **1125**.`,
      },
      {
        text: `**b)** Ha a $\\overline{4a5b}$ osztható **6-tal** (azaz $2$-vel és $3$-mal) és **5-tel** is, akkor osztható **2-vel és 5-tel**, vagyis **10-zel** is → tehát $b = \\mathbf{0}$!`,
        figure: (
          <MissingDigitPattern
            slots={[
              { value: '4', label: 'fix', accent: 'fixed' },
              { value: 'a', label: '2. lépés: 3-as szabály', accent: 'indigo' },
              { value: '5', label: 'fix', accent: 'fixed' },
              { value: 'b', label: '1. lépés: b = 0!', accent: 'purple' },
            ]}
            footer="Osztható 2-vel és 5-tel → utolsó jegye biztosan 0"
          />
        ),
      },
      {
        text: `Így a szám $\\overline{4a50}$. A 3-mal oszthatósághoz a jegyek összege ($4 + a + 5 + 0 = 9 + a$) legyen osztható 3-mal. Mivel 9 osztható 3-mal, $a \\in \\{\\mathbf{0, 3, 6, 9}\\}$. A **legnagyobb** ilyen szám $a = 9$ esetén a **4950**.`,
      },
    ],
    answer: `a) 1125; b) $b = 0$, $a \\in \\{0, 3, 6, 9\\}$, a legnagyobb szám a 4950.`,
  },
  {
    type: 'example',
    title: 'Két hiányzó számjegy: oszthatóság 36-tal és 45-tel',
    difficulty: 3,
    basedOn: 'Hiányzó számjegyek és 11-gyel oszthatóság',
    levels: NYOLCADIK,
    problem: `Keresd meg az **összes** olyan négyjegyű $\\overline{a72b}$ számot, amely osztható **36-tal**! (Ne feledd: $a \\neq 0$!)`,
    steps: [
      {
        text: `A $36 = 4 \\cdot 9$ ($4$ és $9$ relatív prímek!). Mindig a **végződéses feltétellel (4-gyel)** kezdünk:
A $\\overline{2b}$ kétjegyű szám akkor osztható 4-gyel, ha $b = 0$ ($20$), $b = 4$ ($24$) vagy $b = 8$ ($28$).`,
        figure: (
          <MissingDigitPattern
            slots={[
              { value: 'a', label: 'a ≠ 0, 9-es', accent: 'rose' },
              { value: '7', label: 'fix', accent: 'fixed' },
              { value: '2', label: 'fix', accent: 'fixed' },
              { value: 'b', label: '4-es: 0, 4, 8', accent: 'purple' },
            ]}
            footer="36 = 4 · 9 → előbb b, majd a 9-es jegyösszegből a!"
          />
        ),
      },
      {
        text: `Most mindhárom esetre megkeressük $a$-t ($1 \\le a \\le 9$) úgy, hogy a számjegyek összege ($a + 7 + 2 + b = a + 9 + b$) osztható legyen **9-cel** (vagyis $a + b$ legyen osztható 9-cel):
- **1. eset ($b = 0$):** $a + 0$ osztható 9-cel, és $a \\neq 0$ → $a = \\mathbf{9}$ → **9720**.
- **2. eset ($b = 4$):** $a + 4$ osztható 9-cel → $a = \\mathbf{5}$ → **5724**.
- **3. eset ($b = 8$):** $a + 8$ osztható 9-cel → $a = \\mathbf{1}$ → **1728**.`,
      },
      {
        text: `**Ellenőrzés:** $9720 : 36 = 270$ ✓; $5724 : 36 = 159$ ✓; $1728 : 36 = 48$ ✓.`,
      },
    ],
    answer: `Három megoldás van: 9720, 5724 és 1728.`,
  },
  {
    type: 'example',
    title: 'Hány ilyen szám van? (Megszámolás oszthatósággal)',
    difficulty: 3,
    basedOn: 'Összetett oszthatóság: 6, 12, 15, 18, 36, 45',
    levels: NYOLCADIK,
    problem: `Az **1, 2, 3, 4, 5** számjegyekből **háromjegyű** számokat alkotunk úgy, hogy egy számjegy **többször is** szerepelhet, és a szám osztható legyen **15-tel**. Hány ilyen háromjegyű szám van?`,
    steps: [
      {
        text: `A $15 = 3 \\cdot 5$ ($3$ és $5$ relatív prímek).
1. **5-tel oszthatóság:** a megadott jegyek közül csak az **5** végződhet így, tehát az utolsó jegy **kötelezően 5**: a szám $\\overline{ab5}$ alakú.`,
      },
      {
        text: `2. **3-mal oszthatóság:** a jegyek összege ($a + b + 5$) legyen osztható 3-mal. Mivel $a, b \\in \\{1, 2, 3, 4, 5\\}$, az $a + b$ összeg $2$ és $10$ közé esik, és $a + b + 5$ akkor osztható 3-mal, ha $a + b \\in \\{\\mathbf{4, 7, 10}\\}$:
- $a + b = 4$: $(1,3), (2,2), (3,1)$ → **3 db**
- $a + b = 7$: $(2,5), (3,4), (4,3), (5,2)$ → **4 db**
- $a + b = 10$: $(5,5)$ → **1 db**`,
      },
      {
        text: `Összesen $3 + 4 + 1 = \\mathbf{8}$ ilyen háromjegyű szám van (135, 225, 315, 255, 345, 435, 525, 555).`,
      },
    ],
    answer: `8 darab.`,
  },
  {
    type: 'example',
    title: 'Két hiányzó számjegy 45-tel és 36-tal, különböző jegyekkel',
    difficulty: 3,
    basedOn: 'Hiányzó számjegyek és 11-gyel oszthatóság',
    levels: NYOLCADIK,
    problem: `a) Keresd meg a **legnagyobb** és a **legkisebb** olyan négyjegyű $\\overline{4a8b}$ számot, amely osztható **45-tel**, és **minden számjegye különböző**!
b) Milyen számjegyek állhatnak az $a$ és $b$ helyén, ha a $\\overline{a53b}$ négyjegyű szám osztható **36-tal**, és **minden számjegye különböző**? ($a \\neq 0$)`,
    steps: [
      {
        text: `**a) 45-tel oszthatóság ($45 = 5 \\cdot 9$, relatív prímek):**
Először az **5-tel oszthatóság** miatt $b = 0$ vagy $b = 5$:
- **1. eset ($b = 0$):** $\\overline{4a80}$. A jegyek összege $4 + a + 8 + 0 = 12 + a$, ez akkor osztható $9$-cel, ha $12 + a = 18 \\implies a = \\mathbf{6}$ → **4680**. Minden jegye különböző ($4, 6, 8, 0$). ✓
- **2. eset ($b = 5$):** $\\overline{4a85}$. A jegyek összege $4 + a + 8 + 5 = 17 + a$, ez akkor osztható $9$-cel, ha $17 + a = 18 \\implies a = \\mathbf{1}$ → **4185**. Minden jegye különböző ($4, 1, 8, 5$). ✓
Tehát a legnagyobb a **4680**, a legkisebb a **4185**.`,
        figure: (
          <MissingDigitPattern
            slots={[
              { value: '4', label: 'fix', accent: 'fixed' },
              { value: 'a', label: '2. lépés: 9-es', accent: 'indigo' },
              { value: '8', label: 'fix', accent: 'fixed' },
              { value: 'b', label: '1. lépés: 0 vagy 5', accent: 'purple' },
            ]}
            footer="45 = 5 · 9 → előbb b ∈ {0, 5}, majd ellenőrizd a különböző jegyeket!"
          />
        ),
      },
      {
        text: `**b) 36-tal oszthatóság ($36 = 4 \\cdot 9$, relatív prímek):**
Először a **4-gyel oszthatóság** miatt a $\\overline{3b}$ kétjegyű számnak oszthatónak kell lennie $4$-gyel, tehát $b = 2$ ($32$) vagy $b = 6$ ($36$):
- **1. eset ($b = 2$):** a jegyösszeg $a + 5 + 3 + 2 = 10 + a$ osztható $9$-cel, és $1 \\le a \\le 9$, így $a = \\mathbf{8}$ → **8532**. A $8, 5, 3, 2$ mind különböző! ✓
- **2. eset ($b = 6$):** a jegyösszeg $a + 5 + 3 + 6 = 14 + a$ osztható $9$-cel, így $a = \\mathbf{4}$ → **4536**. A $4, 5, 3, 6$ mind különböző! ✓`,
      },
      {
        text: `**Ellenőrzés:** $4680 : 45 = 104$ ✓, $4185 : 45 = 93$ ✓; $8532 : 36 = 237$ ✓, $4536 : 36 = 126$ ✓.`,
      },
    ],
    answer: `a) legnagyobb: 4680, legkisebb: 4185; b) $a = 8, b = 2$ (8532) vagy $a = 4, b = 6$ (4536).`,
  },
  {
    type: 'example',
    title: 'Oszthatóság összegnél, különbségnél és szorzatnál',
    difficulty: 3,
    basedOn: 'Oszthatóság összegnél, különbségnél, szorzatnál',
    levels: FELSO,
    problem: `a) Kiszámolás **nélkül** döntsd el, osztható-e **9-cel** a $45\\,000 + 279 - 18$ kifejezés!
b) Osztható-e **7-tel** a $21 \\cdot 14 + 35$ és a $21 \\cdot 14 + 38$ kifejezés? Indokold!
c) Igaz-e az alábbi állítás? *„Ha sem az $a$, sem a $b$ nem osztható $6$-tal, akkor az $(a + b)$ összegük sem osztható $6$-tal.”* Ha igaz, indokold; ha hamis, adj ellenpéldát!`,
    steps: [
      {
        text: `**a)** Nézzük meg külön-külön a tagokat a $9$-es szabállyal:
- $45\\,000$: jegyösszege $4 + 5 = 9$ → osztható $9$-cel ✓
- $279$: jegyösszege $2 + 7 + 9 = 18$ → osztható $9$-cel ✓
- $18$: jegyösszege $1 + 8 = 9$ → osztható $9$-cel ✓
Mivel minden tag osztható $9$-cel, az összegük és különbségük is **osztható 9-cel**! *(Valóban: $45\\,261$ jegyösszege $18$.)*`,
      },
      {
        text: `**b)** A $21 \\cdot 14$ szorzat biztosan osztható $7$-tel, mert a $21 = 7 \\cdot 3$ (és a $14 = 7 \\cdot 2$) is osztható $7$-tel:
- A $35 = 7 \\cdot 5$ szintén osztható $7$-tel, így $21 \\cdot 14 + 35$ **osztható 7-tel**.
- A $38 = 7 \\cdot 5 + 3$ viszont **nem** osztható $7$-tel ($3$ a maradék), tehát ha egy $7$-tel osztható számhoz hozzáadjuk a $38$-at, az összeg **nem lesz osztható 7-tel**!`,
        figure: <SumDiffDivisibilityDiagram />,
      },
      {
        text: `**c)** Az állítás **hamis**! Ha egyik tag sem osztható $6$-tal, a két maradék összeadódva még kiadhat $6$-ot.
*Ellenpélda:* legyen $a = 2$ és $b = 4$. Sem a $2$, sem a $4$ nem osztható $6$-tal, mégis $a + b = 2 + 4 = \\mathbf{6}$, ami osztható $6$-tal! (Ugyanígy jó például $7 + 11 = 18$ is.)`,
      },
    ],
    answer: `a) igen, osztható 9-cel; b) az első igen, a második nem (3 a maradék); c) hamis, pl. $2 + 4 = 6$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A 0-t elfelejti az 5-tel vagy 2-vel oszthatóságnál',
    wrong: `„A 2, 0, 7, 5 kártyákból a legnagyobb 5-tel osztható szám a 7205.”`,
    why: `A 0-ra végződő számok is oszthatók 5-tel (és 2-vel is)! Ha a 0-t teszed a végére, a nagyobb jegyek (7, 5, 2) elöl maradhatnak.`,
    right: `A helyes legnagyobb 5-tel osztható szám a **7520**.`,
  },
  {
    type: 'mistake',
    title: 'Csak az utolsó jegyet nézi a 3-as vagy 4-es szabályhoz',
    levels: FELSO,
    wrong: `„A 423 osztható 3-mal, mert 3-ra végződik — tehát az 523 is osztható 3-mal.” (Vagy: „A 114 osztható 4-gyel, mert 4-re végződik.”)`,
    why: `A **3-as és 9-es** szabály a **számjegyek összegét** nézi ($5 + 2 + 3 = 10$, nem jó). A **4-es** szabály pedig az **utolsó két jegyet** együtt ($14$ nem osztható 4-gyel).`,
    right: `3 és 9: számjegyek összege. 4 és 25: utolsó 2 jegy. 8: utolsó 3 jegy.`,
  },
  {
    type: 'mistake',
    title: 'Nem relatív prím felbontás (12 = 2 · 6 vagy 24 = 4 · 6)',
    levels: NYOLCADIK,
    wrong: `„A 42 osztható 2-vel és 3-mal... várj, a 30 osztható 2-vel és 6-tal, tehát osztható 12-vel.”`,
    why: `A 2 és a 6 közös osztója a 2, ezért nem relatív prímek — ugyanazt a 2-es tényezőt kétszer számoltuk!`,
    right: `Mindig **relatív prím** párt válassz: $12 \\to 3$ és $4$; $18 \\to 2$ és $9$; $24 \\to 3$ és $8$; $36 \\to 4$ és $9$.`,
  },
  {
    type: 'mistake',
    title: 'Megengedi, hogy az első hiányzó jegy 0 legyen',
    levels: FELSO,
    wrong: `„A $\\overline{a35}$ háromjegyű szám osztható 5-tel és 9-cel? Akkor $a = 1$ vagy $a = 0$... jaj, $a = 1$, de ha $\\overline{a45}$: $a = 0$ vagy $a = 9$!”`,
    why: `Ha a számot **háromjegyűnek** (vagy négyjegyűnek) nevezik, az **első jegy soha nem lehet 0**! A $045 = 45$ csak kétjegyű szám.`,
    right: `Az első helyre csak $1$ és $9$ közötti jegy kerülhet ($a \\neq 0$).`,
  },
  {
    type: 'mistake',
    title: 'Azt hiszi, két nem osztható szám összege sem osztható',
    levels: FELSO,
    wrong: `„A 14 és a 16 sem osztható 5-tel, tehát $14 + 16$ sem osztható 5-tel.”`,
    why: `A két maradék összeadódva kiadhatja az osztó többszörösét: a $14$ maradéka $4$, a $16$ maradéka $1$ ($5$-tel osztva), és $4 + 1 = 5$. Valóban: $14 + 16 = 30 = 5 \\cdot 6$.`,
    right: `Csak akkor biztos, hogy $a + b$ **nem** osztható $d$-vel, ha az egyik tag osztható $d$-vel, a másik pedig nem.`,
  },
  {
    type: 'tip',
    title: 'Két ismeretlennél mindig a hátuljával kezdj!',
    levels: FELSO,
    body: `Ha egy feladatban két számjegy is hiányzik (pl. $\\overline{4a8b}$ osztható 12-vel vagy 45-tel), **soha ne a jegyösszeggel kezdj**, mert ott még túl sok pár jön szóba! Először mindig a **2, 4, 5, 8 vagy 25** szabályával szűkítsd le az utolsó 1–2 jegyet, és csak a megmaradt néhány esetre vizsgáld a 3-as vagy 9-es szabályt.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a végén egy gyors osztással vagy kiejtéssel!',
    body: `Ha megtaláltál egy számot (például a $36$-tal osztható $5724$-et), szánj rá 5 másodpercet fejben:
- **utolsó jegy / 2 jegy** rendben van-e ($24 : 4 = 6$ ✓);
- **jegyösszeg** rendben van-e ($5 + 7 + 2 + 4 = 18$ ✓);
- **első jegy nem 0**, és minden külön kikötés (legkisebb/legnagyobb, különböző jegyek) teljesül-e!`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Hiányzó jegyek és összetett oszthatóság',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Írj az $a$ és a $b$ helyére olyan számjegyeket, hogy az ötjegyű $\\overline{6a43b}$ szám osztható legyen **45-tel**! Add meg az **összes** lehetséges megoldást!
b) Hány olyan **háromjegyű**, **páros** szám van, amely osztható **5-tel** és **9-cel** is? Sorold fel a három legkisebbet!`,
    steps: [
      {
        text: `**a)** A $45 = 5 \\cdot 9$ (relatív prímek). Előbb az **5-tel oszthatóság** miatt $b = 0$ vagy $b = 5$:
- **1. eset ($b = 0$):** $\\overline{6a430}$. A jegyek összege $6 + a + 4 + 3 + 0 = 13 + a$, ez akkor osztható 9-cel, ha $13 + a = 18 \\implies a = \\mathbf{5}$. Megoldás: **65 430**.
- **2. eset ($b = 5$):** $\\overline{6a435}$. A jegyek összege $6 + a + 4 + 3 + 5 = 18 + a$, ez akkor osztható 9-cel, ha $a = \\mathbf{0}$ vagy $a = \\mathbf{9}$. Megoldások: **60 435** és **69 435**.`,
        figure: (
          <MissingDigitPattern
            slots={[
              { value: '6', label: 'fix', accent: 'fixed' },
              { value: 'a', label: '9-es szabály', accent: 'indigo' },
              { value: '4', label: 'fix', accent: 'fixed' },
              { value: '3', label: 'fix', accent: 'fixed' },
              { value: 'b', label: '5-ös: 0 vagy 5', accent: 'purple' },
            ]}
            footer="45 = 5 · 9 → előbb b ∈ {0, 5}"
          />
        ),
      },
      {
        text: `**b)** Ha egy szám páros (2-vel osztható) ÉS 5-tel is osztható, akkor osztható **10-zel** (0-ra végződik). Ha 9-cel is osztható, akkor a 10-zel és 9-cel (relatív prímek!) való együttes oszthatóság miatt pontosan a **90 többszöröseiről** van szó!`,
      },
      {
        text: `A háromjegyű ($100$ és $999$ közötti) 90-nel osztható számok:
$180, 270, 360, 450, 540, 630, 720, 810, 900, 990$ — összesen **10 darab** van (mert $180 = 90 \\cdot 2$-től $990 = 90 \\cdot 11$-ig $11 - 2 + 1 = 10$ db). A három legkisebb: **180, 270, 360**.`,
      },
    ],
    answer: `a) 65 430, 60 435, 69 435; b) 10 darab van, a három legkisebb: 180, 270, 360.`,
    scoring: [
      `a) 3 pont: 1 pont a $b \\in \\{0, 5\\}$ felismeréséért; 1 pont a 65 430-ért; 1 pont a 60 435 és 69 435 mindkettőjének megadásáért (ha a 0 kimaradt, ez az 1 pont nem jár).`,
      `b) 2 pont: 1 pont a helyes darabszámért (10); 1 pont a három legkisebb helyes felsorolásáért (180, 270, 360).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Oszthatóság 3-mal, 4-gyel, 9-cel és hiányzó számjegy',
    points: 4,
    levels: HATODIK,
    problem: `a) A **3144, 5208, 6129, 7350** számok közül válaszd ki azokat, amelyek oszthatók:
- **4-gyel**;
- **6-tal**;
- **9-cel**!
b) Írj a $\\overline{3a56}$ négyjegyű számban az $a$ helyére olyan számjegyet, hogy a szám osztható legyen **3-mal**, de **ne** legyen osztható **9-cel**! Add meg az **összes** lehetőséget!`,
    steps: [
      {
        text: `**a)** Nézzük meg mindegyiket:
- **3144:** utolsó két jegy $44$ (osztható 4-gyel ✓); páros, jegyösszeg $3+1+4+4=12$ (osztható 3-mal ✓ → **6-tal** ✓, 9-cel ✗).
- **5208:** utolsó két jegy $08$ (osztható 4-gyel ✓); páros, jegyösszeg $5+2+0+8=15$ (osztható 3-mal ✓ → **6-tal** ✓, 9-cel ✗).
- **6129:** páratlan (4-gyel és 6-tal ✗); jegyösszeg $6+1+2+9=18$ (**9-cel** ✓).
- **7350:** utolsó két jegy $50$ (4-gyel ✗); páros, jegyösszeg $7+3+5+0=15$ (osztható 3-mal ✓ → **6-tal** ✓, 9-cel ✗).`,
      },
      {
        text: `**b)** A $\\overline{3a56}$ ismert jegyeinek összege: $3 + 5 + 6 = 14$.
- Ahhoz, hogy **3-mal osztható** legyen, $14 + a$ legyen $15, 18$ vagy $21$, azaz $a \\in \\{1, 4, 7\\}$.
- Ekkor a jegyösszegek rendre $15, 18, 21$. Közülük a **$18$** osztható 9-cel ($a = 4$ esetén $3456$ osztható 9-cel), így a 4 kiesik!
Marad: $a = \\mathbf{1}$ (3156) és $a = \\mathbf{7}$ (3756).`,
      },
    ],
    answer: `a) 4-gyel: 3144, 5208; 6-tal: 3144, 5208, 7350; 9-cel: 6129; b) $a = 1$ vagy $a = 7$.`,
    scoring: [
      `a) 2 pont: 2 hibátlan csoport 1 pont, mindhárom csoport hibátlanul 2 pont.`,
      `b) 2 pont: 1 pont a 3-mal osztható esetek ({1, 4, 7}) megtalálásáért, 1 pont a 4-es kizárásáért és a végső {1, 7} válaszért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számkártyák és paritás',
    points: 4,
    levels: NEGYEDIK,
    problem: `Négy számkártyád van: **4, 0, 9, 5**. Mindegyiket pontosan egyszer felhasználva négyjegyű számokat raksz ki.
a) Melyik a **legnagyobb** 2-vel osztható szám?
b) Melyik a **legkisebb** 5-tel osztható szám?
c) Melyik a **legnagyobb** 10-zel osztható szám?
d) Igaz-e, hogy minden belőlük kirakható négyjegyű szám **jegyeinek összege páros**? Indokold!`,
    steps: [
      {
        text: `**a) Legnagyobb 2-vel osztható:** a végére a kisebbik páros jegy (**0**) kerül, hogy a 9, 5, 4 elöl maradhasson → **9540**.`,
      },
      {
        text: `**b) Legkisebb 5-tel osztható:** 0-val nem kezdődhet! Ha az **5** kerül a végére, az elejére kerülhet a **4**, mellé a **0**, majd a **9** → **4095**. (Ha a 0 lenne a végén, a legkisebb 4590 lenne, ami nagyobb.)`,
      },
      {
        text: `**c) Legnagyobb 10-zel osztható:** a végére kötelező a **0**, a többi csökkenő sorrendben → **9540**.`,
      },
      {
        text: `**d)** Mind a négy kártyát felhasználjuk, tehát a jegyek összege mindig $4 + 0 + 9 + 5 = \\mathbf{18}$. A 18 **páros** (utolsó jegye 8), tehát **igen, igaz**! (Vagy paritással: két páros — 4, 0 — összege páros, két páratlan — 9, 5 — összege is páros, és páros + páros = páros.)`,
      },
    ],
    answer: `a) 9540; b) 4095; c) 9540; d) igen, mert a jegyek összege mindig 18 (páros).`,
    scoring: [
      `a) 1 pont: 9540.`,
      `b) 1 pont: 4095.`,
      `c) 1 pont: 9540.`,
      `d) 1 pont: „igen” helyes indoklással (18 vagy paritás).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik szabály vagy lépés nem világos, nézd át újra a Tananyag fülön a hozzá tartozó részt.',
  },
];
