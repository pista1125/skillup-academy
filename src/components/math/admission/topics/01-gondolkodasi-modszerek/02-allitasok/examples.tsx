import type { ExamType, LessonBlock } from '../../../types';
import { IfThenArrow, NumberChips, RangeLines, ShapeSet, SpeechBubbles, StatementCards } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const ONE_TO_TWELVE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const EVENS_12 = [2, 4, 6, 8, 10, 12];
const MULT3_12 = [3, 6, 9, 12];

const SHAPES = [
  { kind: 'kör', color: 'piros' },
  { kind: 'kör', color: 'piros' },
  { kind: 'kör', color: 'kék' },
  { kind: 'háromszög', color: 'kék' },
  { kind: 'háromszög', color: 'zöld' },
  { kind: 'négyzet', color: 'piros' },
  { kind: 'négyzet', color: 'kék' },
] as const;

export const allitasokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A logika a 8. osztályosok felvételijén ritkán önálló feladat, inkább **beépül** a többibe: igaz-hamis döntések számokról, alakzatokról, halmazokról; egy állítás **tagadása**; egy „ha …, akkor …” állítás **megfordítása**. Időnként előfordul egy logikai **fejtörő** is („ki mond igazat?”). A pontokat a **pontos indoklásért** adják: hamis „minden”-es állításhoz ellenpéldát kell mutatni.`,
    typicalTasks: [
      'Döntsd el, igaz vagy hamis! Válaszodat indokold (hamis állításnál ellenpéldával)!',
      'Fogalmazd meg az állítás tagadását! Írd le a megfordítását! Igaz-e?',
      'Ki mondott igazat, ha pontosan egyikük hazudott?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén gyakran találkozol **igaz-hamis** döntésekkel: számokról (oszthatóság, páros-páratlan), alakzatokról vagy egy táblázat adatairól. Ilyenkor figyelj a **kis szavakra**: „minden”, „van olyan”, „és”, „vagy”, „nem”. Egy hamis „minden”-es állításhoz írj **ellenpéldát**.`,
    typicalTasks: [
      'Igaz vagy hamis? Írd a mondat mellé!',
      'Írj ellenpéldát az állításra!',
      'Fogalmazd meg az állítás tagadását!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén gyakran kérik, hogy döntsd el egy mondatról: **igaz vagy hamis**. A mondatok számokról, alakzatokról vagy egy rajzról szólnak. Olvasd el **lassan**, és figyelj a „minden”, „van olyan”, „egyik sem”, „és”, „vagy” szavakra!`,
    typicalTasks: [
      'Írd a mondat mellé: igaz (I) vagy hamis (H)!',
      'Melyik számra igaz a mondat?',
      'Mutass egy példát, amire nem igaz!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Igaz vagy hamis?',
    difficulty: 1,
    basedOn: 'Mi az állítás?',
    problem: `Döntsd el, igaz vagy hamis!
a) A 35 osztható 5-tel.
b) A 9 kisebb, mint a 6.
c) Egy négyzetnek 4 egyenlő oldala van.
d) Egy napban 20 óra van.`,
    steps: [
      { text: `**a)** $35 = 7 \\cdot 5$, tehát osztható 5-tel. (5-re végződik.) **Igaz.**` },
      { text: `**b)** A 9 nagyobb, mint a 6. **Hamis.**` },
      { text: `**c)** A négyzet minden oldala egyenlő hosszú. **Igaz.**` },
      { text: `**d)** Egy napban 24 óra van, nem 20. **Hamis.**` },
    ],
    answer: `a) I; b) H; c) I; d) H.`,
  },
  {
    type: 'example',
    title: 'Állítás-e?',
    difficulty: 1,
    basedOn: 'Mi az állítás?',
    levels: FELSO,
    problem: `Melyik mondat állítás? Az állításoknak add meg az igazságértékét is!`,
    figure: (
      <StatementCards
        items={[
          { text: 'a) Mennyi 12 és 8 összege?', tag: '?' },
          { text: 'b) A 21 prímszám.', tag: '?' },
          { text: 'c) Az idei matekdolgozat túl nehéz volt.', tag: '?' },
          { text: 'd) Írd fel a 30 osztóit!', tag: '?' },
          { text: 'e) A 100 négyzetszám.', tag: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Kérdés: nem lehet rá azt mondani, hogy igaz vagy hamis. **Nem állítás.**` },
      { text: `**b)** Állítás. $21 = 3 \\cdot 7$, tehát nem prím. Igazságértéke: **hamis**.` },
      { text: `**c)** Vélemény: az egyik tanulónak nehéz volt, a másiknak nem. **Nem állítás.**` },
      { text: `**d)** Felszólítás. **Nem állítás.**` },
      { text: `**e)** Állítás. $100 = 10 \\cdot 10$. Igazságértéke: **igaz**.` },
    ],
    answer: `Állítás: b) (hamis) és e) (igaz). Nem állítás: a), c), d).`,
  },
  {
    type: 'example',
    title: 'Tagadjuk!',
    difficulty: 1,
    basedOn: 'Az állítás tagadása',
    problem: `Fogalmazd meg az állítások tagadását! Melyik igaz: az állítás vagy a tagadása?
a) A 17 páros szám.
b) Lili idősebb Zsombornál. (Lili 11 éves, Zsombor is 11 éves.)
c) A 40 nagyobb, mint a 32.`,
    steps: [
      { text: `**a)** Tagadás: „A 17 **nem** páros szám.” A 17 páratlan, így az állítás hamis, a tagadása **igaz**.` },
      {
        text: `**b)** Tagadás: „Lili **nem** idősebb Zsombornál.” Mivel ugyanannyi idősek, az állítás hamis, a tagadás **igaz**. Figyeld meg: a „Lili fiatalabb Zsombornál” **nem** jó tagadás, hiszen az is hamis lenne!`,
      },
      { text: `**c)** Tagadás: „A 40 **nem** nagyobb, mint a 32.” Az állítás **igaz**, a tagadása hamis.` },
    ],
    answer: `a) A 17 nem páros (a tagadás igaz). b) Lili nem idősebb Zsombornál (a tagadás igaz). c) A 40 nem nagyobb a 32-nél (az állítás igaz).`,
  },
  {
    type: 'example',
    title: 'Páros és/vagy 3-mal osztható',
    difficulty: 2,
    basedOn: '„És” és „vagy”',
    problem: `Az 1, 2, 3, …, 12 számok közül melyekre igaz?
a) A szám páros **és** osztható 3-mal.
b) A szám páros **vagy** osztható 3-mal.`,
    figure: <NumberChips numbers={ONE_TO_TWELVE} perRow={12} />,
    steps: [
      {
        text: `Jelöljük meg a **páros** számokat (kitöltve), és karikázzuk be a **3-mal oszthatókat**.`,
        figure: (
          <NumberChips
            numbers={ONE_TO_TWELVE}
            perRow={12}
            fill={EVENS_12}
            ring={MULT3_12}
            fillLabel="páros"
            ringLabel="3-mal osztható"
          />
        ),
      },
      { text: `**a)** Az „és”-hez **mindkét** jel kell: kitöltött **és** bekarikázott. Ilyen a **6** és a **12**.` },
      {
        text: `**b)** A „vagy”-hoz **legalább az egyik** jel elég: 2, 3, 4, 6, 8, 9, 10, 12. Ez **8** szám. A 6 és a 12 is benne van, pedig mindkét feltételnek megfelel: a matematikai „vagy” ezt megengedi.`,
      },
      {
        text: `*Ellenőrzés:* 6 páros szám + 4 hárommal osztható szám = 10, de a 6-ot és a 12-t így kétszer számoltuk: $10 - 2 = 8$. ✓`,
      },
    ],
    answer: `a) 6 és 12; b) 2, 3, 4, 6, 8, 9, 10, 12 (8 szám).`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Alakzatok',
    difficulty: 2,
    basedOn: '„Minden”, „van olyan”, „egyik sem”',
    problem: `Nézd meg az alakzatokat! Igaz vagy hamis?
a) Minden kör piros.
b) Van olyan háromszög, amelyik kék.
c) Egyik négyzet sem zöld.
d) Minden zöld alakzat háromszög.`,
    figure: <ShapeSet shapes={[...SHAPES]} />,
    steps: [
      { text: `**a)** Van egy **kék** kör (a harmadik alakzat). Ez ellenpélda, tehát **hamis**.` },
      { text: `**b)** A negyedik alakzat kék háromszög. Egy példa elég: **igaz**.` },
      { text: `**c)** A négyzetek: egy piros és egy kék. Zöld nincs köztük: **igaz**.` },
      { text: `**d)** Egyetlen zöld alakzat van, és az háromszög. Nincs kivétel: **igaz**.` },
    ],
    answer: `a) H; b) I; c) I; d) I.`,
  },
  {
    type: 'example',
    title: 'Keress ellenpéldát!',
    difficulty: 2,
    basedOn: 'Ellenpélda: hogyan cáfolunk?',
    problem: `Igaz vagy hamis? Ha hamis, adj meg egy ellenpéldát!
a) Minden 4-re végződő szám páros.
b) Minden páros szám osztható 4-gyel.
c) Minden téglalapnak 4 egyenlő hosszú oldala van.`,
    steps: [
      { text: `**a)** Egy szám akkor páros, ha az utolsó jegye páros. A 4 páros, ezért minden 4-re végződő szám páros. **Igaz**, ellenpélda nincs.` },
      { text: `**b)** Próbáljuk ki: a 2 páros, de nem osztható 4-gyel. **Hamis**, ellenpélda: **2** (vagy 6, 10, …).` },
      { text: `**c)** Egy 3 cm és 5 cm oldalú téglalap oldalai nem mind egyenlők. **Hamis**, ellenpélda: a **3 cm × 5 cm**-es téglalap.` },
    ],
    answer: `a) Igaz; b) hamis, pl. 2; c) hamis, pl. egy 3 cm × 5 cm-es téglalap.`,
  },
  {
    type: 'example',
    title: 'Egy példa nem bizonyít',
    difficulty: 2,
    basedOn: 'Ellenpélda: hogyan cáfolunk?',
    levels: FELSO,
    problem: `Dani azt mondja: „**Három egymást követő** pozitív egész szám összege mindig osztható 6-tal.” Kipróbálta: $1 + 2 + 3 = 6$, és a 6 osztható 6-tal. Igaza van?`,
    steps: [
      { text: `Egyetlen példa egy „mindig”-es (= „minden”-es) állítást **nem bizonyít**. Próbáljunk ki több esetet!` },
      { text: `$2 + 3 + 4 = 9$, és a 9 **nem** osztható 6-tal. Ez ellenpélda.` },
      { text: `Tehát Dani állítása **hamis**. (Ami igaz: a három szám összege mindig osztható **3**-mal, mert a középső szám háromszorosa: pl. $2 + 3 + 4 = 3 \\cdot 3$.)` },
    ],
    answer: `Nincs igaza; ellenpélda: $2 + 3 + 4 = 9$, ami nem osztható 6-tal.`,
  },
  {
    type: 'example',
    title: '„Minden” és „van olyan” tagadása',
    difficulty: 2,
    basedOn: '„Minden” és „van olyan” tagadása',
    levels: FELSO,
    problem: `Tagadd az állításokat! Melyik igaz: az állítás vagy a tagadása?
a) Van olyan prímszám, amelyik páros.
b) Egyik kétjegyű szám sem osztható 11-gyel.
c) Minden kétjegyű szám nagyobb 9-nél.`,
    steps: [
      { text: `**a)** „Van olyan” → „egyik sem”: „**Egyik** prímszám **sem** páros.” A 2 prím és páros, ezért az állítás **igaz**, a tagadás hamis.` },
      { text: `**b)** „Egyik sem” → „van olyan”: „**Van olyan** kétjegyű szám, amely osztható 11-gyel.” Ez **igaz** (pl. 22), tehát az eredeti állítás hamis.` },
      {
        text: `**c)** „Minden” → „van olyan, amelyik nem”: „**Van olyan** kétjegyű szám, amely **nem** nagyobb 9-nél.” A legkisebb kétjegyű szám a 10, ezért ilyen nincs: az eredeti állítás **igaz**.`,
      },
    ],
    answer: `a) Egyik prím sem páros (az állítás igaz). b) Van olyan kétjegyű szám, amely osztható 11-gyel (a tagadás igaz). c) Van olyan kétjegyű szám, amely nem nagyobb 9-nél (az állítás igaz).`,
  },

  // ── Felvételi szintű feladatok ─────────────────────────────
  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Ha…, akkor… és a megfordítása',
    difficulty: 2,
    basedOn: '„Ha …, akkor …” állítások',
    levels: NYOLCADIK,
    problem: `„**Ha** egy egész szám osztható 6-tal, **akkor** osztható 3-mal.”
a) Igaz-e az állítás?
b) Fogalmazd meg a megfordítását! Igaz-e?`,
    figure: <IfThenArrow premise="osztható 6-tal" conclusion="osztható 3-mal" converse="?" />,
    steps: [
      { text: `**a)** Ha egy szám osztható 6-tal, akkor felírható $6 \\cdot k$ alakban, és $6 \\cdot k = 3 \\cdot (2 \\cdot k)$, tehát osztható 3-mal. **Igaz.**` },
      { text: `**b)** A megfordítás: „Ha egy egész szám osztható 3-mal, akkor osztható 6-tal.”` },
      { text: `Keressünk ellenpéldát: a **9** osztható 3-mal, de nem osztható 6-tal. Tehát a megfordítás **hamis**.` },
    ],
    answer: `a) Igaz. b) „Ha osztható 3-mal, akkor 6-tal is” – hamis, ellenpélda: 9.`,
  },
  {
    type: 'example',
    title: 'Legalább, legfeljebb, pontosan',
    difficulty: 3,
    basedOn: 'További tagadások: „és”, „vagy”, „legalább”, „legfeljebb”',
    levels: NYOLCADIK,
    problem: `Fogalmazd meg az állítások tagadását úgy, hogy ne a „Nem igaz, hogy …” kezdést használd!
a) A dobozban legalább 4 piros golyó van.
b) Pontosan 2 tanuló hiányzik.
c) A gondolt szám páros és nagyobb 10-nél.
d) Bence hétfőn vagy kedden edz.`,
    steps: [
      {
        text: `**a)** Ami nem „4 vagy több”, az „3 vagy kevesebb”: „A dobozban **legfeljebb 3** piros golyó van.”`,
        figure: (
          <RangeLines
            max={7}
            rows={[
              { label: 'legalább 4', values: [4, 5, 6, 7] },
              { label: 'tagadása', values: [0, 1, 2, 3], color: 'red' },
            ]}
          />
        ),
      },
      { text: `**b)** Ha nem pontosan 2, akkor kevesebb vagy több: „**Legfeljebb 1 vagy legalább 3** tanuló hiányzik.”` },
      { text: `**c)** Az „és” tagadása „vagy”: „A gondolt szám **páratlan vagy legfeljebb 10**.”` },
      { text: `**d)** A „vagy” tagadása: egyik sem. „Bence **sem** hétfőn, **sem** kedden nem edz.”` },
    ],
    answer: `a) Legfeljebb 3 piros golyó van. b) Legfeljebb 1 vagy legalább 3 tanuló hiányzik. c) A szám páratlan vagy legfeljebb 10. d) Bence sem hétfőn, sem kedden nem edz.`,
  },
  {
    type: 'example',
    title: 'Ki ette meg a sütit?',
    difficulty: 3,
    basedOn: 'Az állítás tagadása',
    levels: NYOLCADIK,
    problem: `Anna, Bori és Csaba közül valaki megette az utolsó sütit. Mindhárman mondanak egy mondatot, de tudjuk, hogy közülük **pontosan egy** mond igazat. Ki ette meg a sütit?`,
    figure: (
      <SpeechBubbles
        speakers={[
          { name: 'Anna', text: 'Nem én voltam.' },
          { name: 'Bori', text: 'Csaba volt.' },
          { name: 'Csaba', text: 'Bori nem mond igazat.' },
        ]}
      />
    ),
    steps: [
      { text: `Csaba mondata **Bori mondatának tagadása**. Egy állítás és a tagadása közül mindig **pontosan az egyik** igaz. Tehát Bori és Csaba közül pontosan egy mond igazat.` },
      { text: `Mivel összesen is csak egy igaz mondat van, és az Bori vagy Csaba mondata, **Anna mondata hamis**.` },
      { text: `Anna azt mondta: „Nem én voltam.” Ez hamis, tehát **Anna** ette meg a sütit.` },
      {
        text: `*Ellenőrzés:* ha Anna volt, akkor Anna mondata hamis, Bori mondata („Csaba volt”) hamis, Csaba mondata („Bori nem mond igazat”) igaz. Pontosan egy igaz mondat van. ✓ (Ha Bori vagy Csaba lett volna, Anna mondata is igaz lenne, és két igaz mondat lenne.)`,
      },
    ],
    answer: `**Anna** ette meg a sütit.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Ellentét a tagadás helyett',
    wrong: `„A 12 nagyobb, mint a 12.” tagadása: „A 12 kisebb, mint a 12.”`,
    why: `Mindkét mondat hamis, pedig egy állítás és a tagadása közül az egyiknek igaznak kell lennie. A két szám **egyenlő** is lehet!`,
    right: `„A 12 **nem nagyobb**, mint a 12.” (Ez igaz.)`,
  },
  {
    type: 'mistake',
    title: 'A „vagy” kizárónak olvasása',
    levels: FELSO,
    wrong: `„A 10 páros vagy osztható 5-tel.” hamis, mert mindkettő igaz rá.`,
    why: `A matematikában a „vagy” **megengedő**: akkor igaz, ha legalább az egyik rész igaz, tehát akkor is, ha mindkettő.`,
    right: `Az állítás **igaz**.`,
  },
  {
    type: 'mistake',
    title: 'Példa az ellenpélda helyett',
    levels: FELSO,
    wrong: `„Minden páratlan szám prím.” – Igaz, mert a 3, az 5 és a 7 is páratlan és prím.`,
    why: `Példákkal egy „minden”-es állítást nem lehet igazolni. Elég egyetlen kivétel, hogy hamis legyen.`,
    right: `**Hamis**, ellenpélda: a **9** páratlan, de $9 = 3 \\cdot 3$, tehát nem prím. (Az 1 is páratlan, és nem prím.)`,
  },
  {
    type: 'mistake',
    title: '„Van olyan”, pedig a rajzon nincs',
    levels: NEGYEDIK,
    wrong: `„Van olyan kör, amelyik zöld.” – Igaz, hiszen a körök között lehetne zöld is.`,
    why: `A „van olyan” csak akkor igaz, ha tényleg **találsz** egyet. Ha a rajzon nincs zöld kör, az állítás hamis.`,
    right: `Nézd végig a rajzot: ha egyetlen zöld kört sem látsz, akkor az állítás **hamis**.`,
  },
  {
    type: 'tip',
    title: '„Minden”: először keress kivételt!',
    body: `Ha egy „minden”-es állításról kell döntened, ne az igazoló példákat gyűjtsd, hanem próbálj **kivételt** találni. Gondolj a „gyanús” esetekre: a legkisebb számra (0, 1, 2), a négyzetre a téglalapok között, az egyenlő esetre („nagyobb” helyett „egyenlő”).`,
  },
  {
    type: 'tip',
    title: 'Írd a mondat mellé, mi a kulcsszó',
    levels: FELSO,
    body: `Bonyolult mondatnál húzd alá az „és”, „vagy”, „minden”, „van olyan”, „ha … akkor” szavakat, és bontsd a mondatot **részállításokra**. Döntsd el külön mindegyik rész igazságát, és csak utána az egészét.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Állítások és tagadásuk',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) „Ha egy természetes szám osztható 4-gyel, akkor páros.” Igaz-e az állítás? Fogalmazd meg a megfordítását, és döntsd el, hogy igaz-e!
b) Fogalmazd meg az alábbi állítás tagadását: „A 8.b minden tanulója legalább két idegen nyelvet beszél.”
c) Gondoltam egy egyjegyű pozitív egész számra. A következő három állításból **pontosan kettő** igaz: „A szám páros.” „A szám osztható 3-mal.” „A szám nagyobb 5-nél.” Melyik számokra gondolhattam?`,
    steps: [
      {
        text: `**a)** Igaz: ha egy szám 4-gyel osztható, akkor $4 \\cdot k = 2 \\cdot (2 \\cdot k)$, tehát páros. Megfordítás: „Ha egy természetes szám páros, akkor osztható 4-gyel.” Ez **hamis**, ellenpélda: 6.`,
      },
      {
        text: `**b)** A „minden” tagadása „van olyan, amelyik nem”, a „legalább kettő” tagadása „legfeljebb egy”: „A 8.b-ben **van olyan** tanuló, aki **legfeljebb egy** idegen nyelvet beszél.”`,
      },
      {
        text: `**c)** Nézzük végig az 1–9 számokat (I = igaz, H = hamis, sorrendben: páros, 3-mal osztható, nagyobb 5-nél):

| szám | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| páros | H | I | H | I | H | I | H | I | H |
| 3-mal oszth. | H | H | I | H | H | I | H | H | I |
| > 5 | H | H | H | H | H | I | I | I | I |
| igazak száma | 0 | 1 | 1 | 1 | 0 | 3 | 1 | **2** | **2** |

Pontosan két igaz állítás a **8**-nál és a **9**-nél van.`,
      },
    ],
    answer: `a) Igaz; a megfordítás („ha páros, akkor osztható 4-gyel”) hamis, pl. 6. b) Van olyan 8.b-s tanuló, aki legfeljebb egy idegen nyelvet beszél. c) 8 vagy 9.`,
    scoring: [
      `a) 2 pont: 1 pont az állítás igazságáért, 1 pont a helyes megfordításért és ellenpéldával indokolt „hamis” döntésért.`,
      `b) 1 pont: csak akkor jár, ha a „van olyan” és a „legfeljebb egy” is helyes.`,
      `c) 2 pont: 1 pont a rendszeres vizsgálatért (pl. táblázat), 1 pont a két jó számért (ha csak az egyiket találja meg, 0 pont).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számok a dobozban',
    points: 5,
    levels: HATODIK,
    problem: `Egy dobozban 20 golyó van, rajtuk az 1, 2, 3, …, 20 számok.
a) Igaz vagy hamis? „A dobozban minden 7-tel osztható szám páratlan.” Válaszodat indokold!
b) Igaz vagy hamis? „Van olyan golyó, amelyen lévő szám 3-mal és 5-tel is osztható.” Válaszodat indokold!
c) Fogalmazd meg a tagadását: „Minden golyón 20-nál kisebb szám áll.” Melyik igaz: az állítás vagy a tagadása?
d) Hány golyóra igaz: „A szám páros vagy osztható 5-tel”?`,
    steps: [
      { text: `**a)** A 7-tel osztható számok: 7, 14. A **14** páros, ez ellenpélda. **Hamis.**` },
      { text: `**b)** A **15** osztható 3-mal is ($15 = 3 \\cdot 5$) és 5-tel is. Egy példa elég: **igaz**.` },
      {
        text: `**c)** Tagadás: „**Van olyan** golyó, amelyen **nem** 20-nál kisebb szám áll.” A 20-as golyó ilyen, tehát a **tagadás igaz**, az állítás hamis.`,
      },
      {
        text: `**d)** Páros: 2, 4, …, 20, ez 10 szám. 5-tel osztható: 5, 10, 15, 20, ez 4 szám. Mindkét csoportban szerepel a 10 és a 20. Összesen: $10 + 4 - 2 = 12$. (A páratlanok közül csak az 5 és a 15 jön még a párosakhoz: $10 + 2 = 12$.)`,
      },
    ],
    answer: `a) Hamis (14). b) Igaz (15). c) „Van olyan golyó, amelyen nem 20-nál kisebb szám áll.” – a tagadás igaz. d) 12 golyóra.`,
    scoring: [
      `a) 1 pont: hamis, ellenpéldával.`,
      `b) 1 pont: igaz, példával.`,
      `c) 1 pont: helyes tagadás és döntés.`,
      `d) 2 pont: 1 pont, ha a közös elemeket (10, 20) csak egyszer számolja, 1 pont a helyes eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számkártyák',
    points: 4,
    levels: NEGYEDIK,
    problem: `Öt számkártyánk van: **3**, **8**, **12**, **15**, **20**.
a) Igaz (I) vagy hamis (H)?
– Minden kártyán 2-nél nagyobb szám áll.
– Van olyan kártya, amelyen páratlan szám áll.
– Egyik kártyán sem áll 4-gyel osztható szám.
b) Írd le a hamis állítás tagadását!
c) Valaki ezt mondja: „Minden kártyán, amelyen 5-tel osztható szám áll, páros szám van.” Mutass egy kártyát, amelyre ez nem igaz!`,
    figure: <NumberChips numbers={[3, 8, 12, 15, 20]} perRow={5} />,
    steps: [
      { text: `**a)** A legkisebb szám a 3, ez is nagyobb 2-nél: **I**. A 3 és a 15 páratlan: **I**. A 8, a 12 és a 20 osztható 4-gyel ($8 = 2 \\cdot 4$, $12 = 3 \\cdot 4$, $20 = 5 \\cdot 4$): **H**.` },
      { text: `**b)** „Egyik sem” tagadása: „**Van olyan** kártya, amelyen 4-gyel osztható szám áll.” (Például a 8-as.)` },
      { text: `**c)** 5-tel osztható: a 15 és a 20. A 20 páros, de a **15** páratlan. Ez a kártya az ellenpélda.` },
    ],
    answer: `a) I, I, H. b) Van olyan kártya, amelyen 4-gyel osztható szám áll. c) A 15-ös kártya.`,
    scoring: [
      `a) 2 pont: mindhárom jó válasz 2 pont, két jó válasz 1 pont.`,
      `b) 1 pont.`,
      `c) 1 pont.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
