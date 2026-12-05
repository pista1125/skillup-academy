import type { ExamType, LessonBlock } from '../../../types';
import { LineGraphFigure, MappingDiagramFigure, TableCardFigure } from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';

/**
 * 6.4 Hozzárendelések, táblázatok, grafikonok – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` egy-egy látható szakaszcímére hivatkoznak.
 */
export const grafikonokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a **szabálygépek** (bemenet–kimenet), a **hiányos értéktáblázatok** és a **hétköznapi vonalgrafikonok** (hőmérséklet, tartály töltése–ürülése, egyszerű utazás) rendszeresen előfordulnak. Ügyelj arra, hogy mindig ellenőrizd a tengelyek beosztását (mennyit ér egy beosztás), és táblázatnál legalább két-három oszlopon próbáld ki a megtalált szabályt!`,
    typicalTasks: [
      'Számold ki a gép kimenetét adott bemenethez, vagy számolj visszafelé a kimenetből!',
      'Töltsd ki az értéktáblázat hiányzó mezőit, és írd le szavakkal vagy képlettel a szabályt!',
      'Olvasd le a grafikonról a legmagasabb/legalacsonyabb értéket, a vízszintes (változatlan) szakasz hosszát és két időpont közötti változást!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az **idő–út grafikon** (gyakran a 4. vagy 10. feladatként) szinte minden évben megjelenik! Nem elég leolvasni a pontokat: ki kell számolnod a **pihenőidők összegét**, a köztes időpontban megtett utat, egy-egy szakasz **sebességét**, valamint a **teljes túra átlagsebességét** (a visszaúttal és a pihenőkkel együtt). Emellett a **függvényérték-számítás** ($f(a)$) és a **találkozási grafikonok** is fontosak.`,
    typicalTasks: [
      'Adott $f(x)$ szabály esetén számold ki $f(-3)$-at, vagy oldd meg az $f(x) = 17$ egyenletet!',
      'Töltsd ki az értéktáblázatot, és döntsd el egy adott pontról, hogy rajta van-e a grafikonon!',
      'Számold ki egy szakaszos idő–út grafikonról az összes megtett utat, a pihenés idejét, egy szakasz sebességét és a teljes átlagsebességet!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szabálygép: előre és visszafelé számolás',
    difficulty: 1,
    basedOn: 'Hozzárendelés és a szabálygép',
    problem: `Egy szabálygép a bedobott $x$ számot megszorozza $4$-gyel, majd kivon belőle $3$-at ($y = 4x - 3$).
a) Milyen számot ad ki a gép, ha $x = 6$-ot dobunk be?
b) Milyen számot dobtunk be ($x$), ha a gép $29$-et adott ki?`,
    figure: (
      <MappingDiagramFigure
        title="Szabálygép: y = 4 · x − 3"
        ruleLabel={'4 · x − 3'}
        pairs={[
          { input: '2', output: '5' },
          { input: '6', output: '?' },
          { input: '?', output: '29' },
        ]}
      />
    ),
    steps: [
      { text: `**a) Előrefelé számolás ($x = 6$):** helyettesítsünk be a szabályba: $y = 4 \\cdot 6 - 3 = 24 - 3 = 21$.` },
      { text: `**b) Visszafelé számolás ($y = 29$):** fordítsuk meg a műveletek sorrendjét és irányát!` },
      { text: `Az utolsó lépés a „$-3$” volt $\\implies$ adjunk hozzá $3$-at: $29 + 3 = 32$.` },
      { text: `Az első lépés a „$\\cdot 4$” volt $\\implies$ osszuk el $4$-gyel: $32 : 4 = 8$. *(Ellenőrzés: $4 \\cdot 8 - 3 = 32 - 3 = 29$.)*` },
    ],
    answer: `a) $21$; b) $x = 8$.`,
  },
  {
    type: 'example',
    title: 'Értéktáblázat kitöltése és szabályfelismerés',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'Értéktáblázat kitöltése és a szabály felismerése',
    problem: `Az alábbi táblázat egy összefüggés néhány értékpárját mutatja.
a) Írd le a szabályt szavakkal és képlettel!
b) Határozd meg a két hiányzó értéket ($A$ és $B$)!`,
    figure: (
      <TableCardFigure
        title="Hiányos értéktáblázat"
        topLabel="x"
        bottomLabel="y"
        columns={[
          { top: '1', bottom: '5' },
          { top: '2', bottom: '8' },
          { top: '3', bottom: '11' },
          { top: '5', bottom: '?' },
          { top: '?', bottom: '26' },
        ]}
      />
    ),
    steps: [
      { text: `**a) A növekmény vizsgálata:** ha $x$ $1$-ről $2$-re, majd $2$-ről $3$-ra nő (mindig $+1$), akkor $y$ $5$-ről $8$-ra, majd $8$-ról $11$-re nő — tehát mindig **$3$-mal nő**.` },
      { text: `Próbáljuk ki a $3 \\cdot x$ szorzatot: $x = 1$ esetén $3 \\cdot 1 = 3$, de nekünk $5$ kell, vagyis még **$+2$**-t kell hozzáadni.` },
      { text: `Ellenőrzés a többi oszlopon: $3 \\cdot 2 + 2 = 8$ ✓, $3 \\cdot 3 + 2 = 11$ ✓. A szabály: **„Szorozd meg $3$-mal, és adj hozzá $2$-t!”**, azaz $y = 3x + 2$.` },
      { text: `**b) A hiányzó értékek:**
- Ha $x = 5$: $A = 3 \\cdot 5 + 2 = 17$.
- Ha $y = 26$: visszafelé számolva $(26 - 2) : 3 = 24 : 3 = 8$, tehát $B = 8$.` },
    ],
    answer: `a) $y = 3x + 2$ („szorozd meg $3$-mal, és adj hozzá $2$-t”); b) $A = 17$, $B = 8$.`,
  },
  {
    type: 'example',
    title: 'Függvényértékek számítása és egyenlet az f(x)-szel',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Függvényjelölés és helyettesítési érték',
    problem: `Adott két hozzárendelés szabálya: $f(x) = 3x - 5$ és $g(x) = x^2 - 2$.
a) Mennyi $f(4)$ és $g(-3)$ értéke?
b) Melyik $x$-re teljesül, hogy $f(x) = 16$?`,
    steps: [
      { text: `**a) Behelyettesítés:** $f(4) = 3 \\cdot 4 - 5 = 12 - 5 = 7$.` },
      { text: `A $g(-3)$ kiszámításánál tegyük zárójelbe a negatív számot: $g(-3) = (-3)^2 - 2 = 9 - 2 = 7$.` },
      { text: `**b) Egyenlet megoldása:** $f(x) = 16 \\implies 3x - 5 = 16$. Adjunk mindkét oldalhoz $5$-öt: $3x = 21 \\implies x = 7$.` },
    ],
    answer: `a) $f(4) = 7$ és $g(-3) = 7$; b) $x = 7$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hőmérsékleti vonalgrafikon leolvasása',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Pontgrafikon és vonalgrafikon olvasása',
    problem: `Az alábbi grafikon egy februári nap hőmérsékletét mutatja reggel $6:00$-tól este $18:00$-ig.
a) Hány fok volt reggel $8:00$-kor és délben ($12:00$-kor)?
b) Hány órakor volt a hőmérséklet pontosan $0\\,^\\circ\\text{C}$?
c) Hány fokkal emelkedett a hőmérséklet reggel $6:00$-tól a legmelegebb időpontig?`,
    figure: (
      <LineGraphFigure
        title="Februári napi hőmérséklet"
        xMin={6}
        xMax={18}
        xStep={2}
        xGridStep={1}
        yMin={-4}
        yMax={8}
        yStep={2}
        yGridStep={1}
        xTickLabels={{ 6: '6:00', 8: '8:00', 10: '10:00', 12: '12:00', 14: '14:00', 16: '16:00', 18: '18:00' }}
        xLabel="Időpont"
        yLabel="Hőmérséklet (°C)"
        series={[
          {
            label: 'Hőmérséklet',
            color: PURPLE,
            points: [
              { x: 6, y: -4 },
              { x: 8, y: -2 },
              { x: 10, y: 2 },
              { x: 12, y: 5 },
              { x: 14, y: 6 },
              { x: 16, y: 4 },
              { x: 18, y: 0 },
            ],
          },
        ]}
      />
    ),
    steps: [
      { text: `**a) Leolvasás időpontból:** $8:00$-hoz $-2\\,^\\circ\\text{C}$, $12:00$-hoz pedig $5\\,^\\circ\\text{C}$ tartozik.` },
      { text: `**b) Mikor volt $0\\,^\\circ\\text{C}$?** Keressük meg a függőleges tengelyen a $0$-t! A vonal kétszer metszi a $0$ vonalat:
- Délelőtt a $(8:00;\\ -2)$ és $(10:00;\\ +2)$ pontok közötti egyenes pontosan **félúton**, vagyis **$9:00$-kor** halad át a $0$-n.
- Este pedig pontosan **$18:00$-kor** süllyed $0\\,^\\circ\\text{C}$-ra.` },
      { text: `**c) A legnagyobb emelkedés:** reggel $6:00$-kor $-4\\,^\\circ\\text{C}$ volt, a csúcs pedig $14:00$-kor $+6\\,^\\circ\\text{C}$. A különbség: $6 - (-4) = 10\\,^\\circ\\text{C}$ (tehát $10$ fokkal emelkedett).` },
    ],
    answer: `a) $-2\\,^\\circ\\text{C}$ és $5\\,^\\circ\\text{C}$; b) $9:00$-kor és $18:00$-kor; c) $10\\,^\\circ\\text{C}$-kal.`,
  },
  {
    type: 'example',
    title: 'Szabály felismerése ugró x-értékű táblázatból és pont illeszkedése',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Értéktáblázat kitöltése és a szabály felismerése',
    problem: `Egy hozzárendelés néhány értékpárját az alábbi táblázat tartalmazza.
a) Add meg a hozzárendelési szabályt $f(x) = \\dots$ alakban!
b) Rajta van-e a $P(-4;\\ -11)$ pont ennek a hozzárendelésnek a grafikonján?`,
    figure: (
      <TableCardFigure
        title="Értéktáblázat (figyeld az x-lépésközt!)"
        topLabel="x"
        bottomLabel="f(x)"
        columns={[
          { top: '−1', bottom: '−5' },
          { top: '1', bottom: '−1' },
          { top: '3', bottom: '3' },
          { top: '5', bottom: '7' },
        ]}
      />
    ),
    steps: [
      { text: `**a) Lépésköz figyelése:** a táblázatban $x$ minden oszlopban **$2$-vel nő** ($-1 \\to 1 \\to 3 \\to 5$), eközben $f(x)$ mindig **$4$-gyel nő** ($-5 \\to -1 \\to 3 \\to 7$).` },
      { text: `Így $1$-es $x$-növekedésre $4 : 2 = 2$-es növekedés jut! Tehát a szabályban szerepel a $2x$.` },
      { text: `Nézzük az állandó tagot például $x = 3$ esetén: $2 \\cdot 3 = 6$, de a táblázatban $3$ szerepel, vagyis $3$-at kell kivonni: **$f(x) = 2x - 3$**. *(Ellenőrzés: $2(-1) - 3 = -5$ ✓, $2(1) - 3 = -1$ ✓, $2(5) - 3 = 7$ ✓.)*` },
      { text: `**b) Pont illeszkedése:** helyettesítsük be $x = -4$-et: $f(-4) = 2 \\cdot (-4) - 3 = -8 - 3 = -11$. Mivel éppen $-11$-et kaptunk, a $P(-4;\\ -11)$ pont **rajta van** a grafikonon.` },
    ],
    answer: `a) $f(x) = 2x - 3$; b) Igen, rajta van ($f(-4) = -11$).`,
  },
  {
    type: 'example',
    title: 'Szakaszos idő–út grafikon: megállás és szakaszonkénti sebesség',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Szakaszos idő–út grafikon, sebesség és találkozás',
    problem: `Dávid $9:00$-kor elindult otthonról biciklivel a nagymamájához, és délután hazatért. A grafikon az otthonától mért távolságát mutatja.
a) Hány percig volt Dávid a nagymamájánál? *(ahol a legtávolabb pihent)*
b) Mekkora volt Dávid sebessége $10:00$ és $11:00$ között?
c) Milyen messze volt otthonától $12:30$-kor?`,
    figure: (
      <LineGraphFigure
        title="Dávid biciklis útja"
        xMin={9}
        xMax={14}
        xStep={1}
        xGridStep={0.5}
        yMin={0}
        yMax={32}
        yStep={8}
        yGridStep={4}
        xTickLabels={{ 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00' }}
        xLabel="Idő (óra)"
        yLabel="Távolság otthontól (km)"
        series={[
          {
            label: 'Dávid',
            color: INDIGO,
            points: [
              { x: 9, y: 0 },
              { x: 10, y: 12 },
              { x: 11, y: 28 },
              { x: 12, y: 28 },
              { x: 14, y: 0 },
            ],
          },
        ]}
      />
    ),
    steps: [
      { text: `**a) Tartózkodás a nagymamánál:** a vízszintes szakasz $11:00$-tól $12:00$-ig tart a $28\\text{ km}$-es távolságon. Ez pontosan **$1$ óra $= 60\\text{ perc}$**.` },
      { text: `**b) Sebesség $10:00$ és $11:00$ között:** $10:00$-kor $12\\text{ km}$-re, $11:00$-kor $28\\text{ km}$-re volt. Az $1$ óra alatt megtett út $28 - 12 = 16\\text{ km}$, tehát $v = \\frac{16\\text{ km}}{1\\text{ óra}} = 16\\text{ km/h}$.` },
      { text: `**c) Távolság $12:30$-kor:** hazafelé $12:00$-tól $14:00$-ig ($2$ óra alatt) teszi meg a $28\\text{ km}$-t egyenletesen, vagyis $14\\text{ km/h}$ sebességgel közeledik haza. Fél óra ($0{,}5$ óra) alatt $7\\text{ km}$-t tesz meg hazafelé, így $12:30$-kor $28 - 7 = 21\\text{ km}$-re van otthonától.` },
    ],
    answer: `a) $60\\text{ perc}$; b) $16\\text{ km/h}$; c) $21\\text{ km}$-re.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Szabály keresése páros értékekből és egyenletes növekedésből (6. osztály)',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Értéktáblázat kitöltése és a szabály felismerése',
    problem: `Egy számolós játékban az $x$ bemenethez az alábbi táblázat szerint tartozik az $y$ kimenet:

| $x$ | $2$ | $4$ | $6$ | $10$ |
|---|---|---|---|---|
| $y$ | $9$ | $17$ | $25$ | $?$ |

a) Milyen szám kerül a $?$ helyére ($x = 10$ esetén)?
b) Melyik $x$ bemenethez tartozik az $y = 53$ kimenet?`,
    steps: [
      { text: `**a) Figyeljük a lépésközt:** amikor $x$ $2$-vel nő ($2 \\to 4 \\to 6$), $y$ mindig $8$-cal nő ($9 \\to 17 \\to 25$).` },
      { text: `Ha $2$-es $x$-ugrásnál $8$ a növekedés, akkor $1$-es $x$-lépésnél pontosan $8 : 2 = 4$-gyel nő $y$! Próbáljuk a $4 \\cdot x$-et:
- $x = 2 \\implies 4 \\cdot 2 = 8$, még $+1$ kell a $9$-hez!
- Ellenőrizzük a többin: $4 \\cdot 4 + 1 = 17$ ✓, $4 \\cdot 6 + 1 = 25$ ✓. A szabály: **$y = 4x + 1$**.` },
      { text: `Így $x = 10$ esetén: $y = 4 \\cdot 10 + 1 = 41$.` },
      { text: `**b) Visszaszámolás $y = 53$-ból:** először vonjunk ki $1$-et ($53 - 1 = 52$), majd osszuk el $4$-gyel ($52 : 4 = 13$).` },
    ],
    answer: `a) $41$; b) $x = 13$.`,
  },
  {
    type: 'example',
    title: 'Két utazó találkozása és megelőzése az idő–út grafikonon (8. osztály)',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Szakaszos idő–út grafikon, sebesség és találkozás',
    problem: `Panna és Gergő két $36\\text{ km}$-re lévő városból ($A$-ból és $B$-ből) indul el egymással szemben ugyanazon az úton. A grafikon az $A$ várostól mért távolságukat mutatja reggel $8:00$-tól.
a) Ki indult később, és mennyivel?
b) Hány órakor és az $A$ várostól hány km-re találkoztak?
c) Mekkora volt Gergő sebessége, és hány órára ért az $A$ városba?`,
    figure: (
      <LineGraphFigure
        title="Szembehaladás: Panna (A → B) és Gergő (B → A)"
        xMin={8}
        xMax={12}
        xStep={1}
        xGridStep={0.5}
        yMin={0}
        yMax={36}
        yStep={6}
        xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00' }}
        xLabel="Idő (óra)"
        yLabel="Távolság az A várostól (km)"
        series={[
          {
            label: 'Panna',
            color: PURPLE,
            points: [
              { x: 8, y: 0 },
              { x: 12, y: 36 },
            ],
          },
          {
            label: 'Gergő',
            color: EMERALD,
            points: [
              { x: 9, y: 36 },
              { x: 11, y: 0 },
            ],
          },
        ]}
      />
    ),
    steps: [
      { text: `**a) Indulási idők:** Panna $8:00$-kor indul $A$-ból ($0\\text{ km}$), Gergő pedig csak **$9:00$-kor** indul $B$-ből ($36\\text{ km}$), tehát Gergő $1$ órával később indult.` },
      { text: `**b) Találkozás leolvasása és ellenőrzése:** a két egyenes metszéspontja pontosan **$10:00$-nál** és **$18\\text{ km}$-nél** van.` },
      { text: `*Ellenőrzés számítással:* Panna $4$ óra alatt tesz meg $36\\text{ km}$-t ($9\\text{ km/h}$), így $10:00$-kor ($2$ óra alatt) $2 \\cdot 9 = 18\\text{ km}$-re van $A$-tól. Gergő $2$ óra alatt tesz meg $36\\text{ km}$-t ($18\\text{ km/h}$), így $10:00$-kor ($1$ óra alatt) $18\\text{ km}$-t jött $B$-ből, vagyis $36 - 18 = 18\\text{ km}$-re van $A$-tól. Pontosan találkoznak!` },
      { text: `**c) Gergő sebessége és érkezése:** $36\\text{ km}$-t $9:00$-tól $11:00$-ig ($2$ óra alatt) tesz meg, tehát sebessége **$18\\text{ km/h}$**, és **$11:00$-kor** ér $A$-ba.` },
    ],
    answer: `a) Gergő, $1$ órával később; b) $10:00$-kor, az $A$ várostól $18\\text{ km}$-re; c) $18\\text{ km/h}$, $11:00$-kor.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Megcseréli a vízszintes és a függőleges tengely adatait',
    wrong: `„A grafikonon a $10$-es számot láttam, így $10\\text{ km}$-t tett meg $2$ óra alatt” — miközben a $10$ a vízszintes időtengelyen állt.`,
    why: `Mindig előbb olvasd el a **tengelyek nevét és mértékegységét**! A vízszintes tengely az idő (óra, perc), a függőleges a távolság, hőmérséklet vagy mennyiség.`,
    right: `Először nézd meg a két tengely feliratát (pl. *Idő (óra)* és *Távolság (km)*), és csak utána keresd meg rajtuk a számokat.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A hazaút végén 0 km-t mond teljes megtett útnak',
    wrong: `„A túrázó $14:00$-kor ismét a $0\\text{ km}$-nél van a grafikonon, tehát összesen $0\\text{ km}$-t ment, vagy csak $42\\text{ km}$-t.”`,
    why: `A függőleges tengely az **otthontól mért távolságot** mutatja, nem a kilométeróra állását! Ha elment $42\\text{ km}$-re és hazajött, kétszer tette meg a távot.`,
    right: `Összes megtett út $=$ odaút $+$ visszaút $= 42 + 42 = 84\\text{ km}$.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a rácsközök értékét!',
    body: `Sok felvételi grafikonon két beosztás között fél óra ($30\\text{ perc}$) vagy $4\\text{ km}$, $6\\text{ km}$, $50\\text{ liter}$ van, nem pedig $1$! Mielőtt leolvasol egy köztes pontot, számold meg, hány egyforma részre osztották két feliratozott szám közét.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kerti esővízgyűjtő tartály – grafikonos feladat (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Az alábbi grafikon egy kerti esővízgyűjtő tartályban lévő víz mennyiségét mutatja reggel $8:00$-tól délután $16:00$-ig.

a) Hány liter víz volt a tartályban $8:00$-kor, illetve $11:00$-kor?
b) Mikor nem változott a víz mennyisége a tartályban, és mennyi ideig tartott ez az állapot?
c) Hány liter víz folyt bele $8:00$ és $10:00$ között?
d) Délután öntözésre használták a vizet. Hány liter vizet használtak el $14:00$ és $16:00$ között?`,
    figure: (
      <LineGraphFigure
        title="Esővízgyűjtő tartály vízmennyisége"
        xMin={8}
        xMax={16}
        xStep={1}
        xGridStep={1}
        yMin={0}
        yMax={160}
        yStep={20}
        xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00', 15: '15:00', 16: '16:00' }}
        xLabel="Időpont"
        yLabel="Vízmennyiség (liter)"
        series={[
          {
            label: 'Tartály',
            color: PURPLE,
            points: [
              { x: 8, y: 40 },
              { x: 10, y: 120 },
              { x: 12, y: 120 },
              { x: 14, y: 140 },
              { x: 16, y: 60 },
            ],
          },
        ]}
      />
    ),
    steps: [
      { text: `**a)** $8:00$-kor a grafikon $40\\text{ liter}$-ről indul. $11:00$-kor a vízszintes szakaszon van, amely a **$120\\text{ liter}$** magasságában fut.` },
      { text: `**b)** A vízszintes szakasz **$10:00$-tól $12:00$-ig** tart, vagyis pontosan **$2$ órán át** nem változott a vízszint.` },
      { text: `**c)** $8:00$-kor $40\\text{ liter}$, $10:00$-kor $120\\text{ liter}$ volt benne: $120 - 40 = 80\\text{ liter}$ víz gyűlt össze.` },
      { text: `**d)** $14:00$-kor $140\\text{ liter}$ volt a tartályban, $16:00$-ra $60\\text{ liter}$ maradt. Az elhasznált víz: $140 - 60 = 80\\text{ liter}$.` },
    ],
    answer: `a) $40\\text{ liter}$ és $120\\text{ liter}$; b) $10:00$–$12:00$ között, $2$ órán át; c) $80\\text{ liter}$; d) $80\\text{ liter}$.`,
    scoring: [
      `2 pont: az a) részben a $8:00$-as ($40\\text{ l}$) és a $11:00$-s ($120\\text{ l}$) érték helyes leolvasása (1-1 pont).`,
      `1 pont: a változatlan szakasz ($10:00$–$12:00$, azaz $2$ óra) helyes megadása.`,
      `1 pont: a $8:00$ és $10:00$ között befolyt vízmennyiség ($80\\text{ liter}$) kiszámítása.`,
      `1 pont: a délutáni öntözéskor elhasznált vízmennyiség ($80\\text{ liter}$) kiszámítása.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Szombati kerékpártúra – idő–út grafikon (OH mintafeladat, 8. osztály)',
    points: 5,
    levels: NYOLCADIK,
    problem: `Bori szombaton kerékpártúrán vett részt. Reggel $8:00$-kor indult otthonról, és délután $14:00$-kor ért haza ugyanazon az úton. A grafikon azt mutatja, milyen messze volt otthonától az egyes időpontokban.

a) Hány kilométert tett meg Bori **összesen** a túra során?
b) Összesen hány **percet** pihent útközben?
c) Milyen messze volt az otthonától $10:30$-kor?
d) Mekkora volt az átlagsebessége hazafelé ($12:00$ és $14:00$ között)?
e) Mekkora volt az átlagsebessége a **teljes túrán**, a pihenőket is beleszámítva?`,
    figure: (
      <LineGraphFigure
        title="Bori kerékpártúrája (8:00–14:00)"
        xMin={8}
        xMax={14}
        xStep={1}
        xGridStep={0.5}
        yMin={0}
        yMax={48}
        yStep={6}
        xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00' }}
        xLabel="Idő (óra)"
        yLabel="Távolság otthontól (km)"
        series={[
          {
            label: 'Bori',
            color: PURPLE,
            points: [
              { x: 8, y: 0 },
              { x: 9, y: 18 },
              { x: 9.5, y: 18 },
              { x: 11.5, y: 42 },
              { x: 12, y: 42 },
              { x: 14, y: 0 },
            ],
          },
        ]}
      />
    ),
    steps: [
      { text: `**a) Összes megtett út:** a legtávolabbi pont $42\\text{ km}$-re volt az otthonától, így oda és vissza összesen $2 \\cdot 42 = 84\\text{ km}$-t tekert.` },
      { text: `**b) Pihenőidő:** két vízszintes szakasz van: $9:00$–$9:30$ ($30\\text{ perc}$) és $11:30$–$12:00$ ($30\\text{ perc}$). Összesen $30 + 30 = 60\\text{ perc}$.` },
      { text: `**c) Távolság $10:30$-kor:** $9:30$-kor $18\\text{ km}$-re, $11:30$-kor $42\\text{ km}$-re volt. A $2$ órás szakaszon $42 - 18 = 24\\text{ km}$-t haladt egyenletesen, így $10:30$-kor (pont félidőben) $18 + 12 = 30\\text{ km}$-re volt.` },
      { text: `**d) Hazafelé sebesség:** $12:00$-tól $14:00$-ig ($2$ óra alatt) tett meg $42\\text{ km}$-t, tehát $v = \\frac{42}{2} = 21\\text{ km/h}$.` },
      { text: `**e) Teljes átlagsebesség:** a teljes idő $8:00$-tól $14:00$-ig $6\\text{ óra}$, a teljes út $84\\text{ km}$:
$$v_{\\text{átlag}} = \\frac{84\\text{ km}}{6\\text{ óra}} = 14\\text{ km/h}$$` },
    ],
    answer: `a) $84\\text{ km}$; b) $60\\text{ perc}$; c) $30\\text{ km}$; d) $21\\text{ km/h}$; e) $14\\text{ km/h}$.`,
    scoring: [
      `1 pont: az összes megtett út helyes meghatározása ($84\\text{ km}$).`,
      `1 pont: a két pihenőidő összeadása ($60\\text{ perc}$).`,
      `1 pont: a $10:30$-as köztes távolság kiszámítása ($30\\text{ km}$).`,
      `1 pont: a hazafelé mért átlagsebesség ($21\\text{ km/h}$).`,
      `1 pont: a teljes túra átlagsebessége a pihenőkkel együtt ($14\\text{ km/h}$).`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha szeretnéd átismételni a szabálygép visszafelé számolását vagy a grafikonok irányait, térj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha szeretnéd átismételni az $f(x)$ jelölést vagy a szakaszos idő–út grafikon szabályait, térj vissza a Tananyag fülre!`,
  },
];
