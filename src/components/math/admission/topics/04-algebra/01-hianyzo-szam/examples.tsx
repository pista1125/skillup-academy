import type { ExamType, LessonBlock } from '../../../types';
import {
  CrossGridPuzzle,
  InverseMachineChain,
  NumberPyramid,
  ShapePuzzleCard,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const hianyzoSzamExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok központi írásbelijén a hiányzó számok és az **„alakzatok értéke”** rejtvények szinte mindig a feladatsor első felében szerepelnek (gyakran már a 2. feladatként). Biztos pontszerzők, ha figyelsz a kivonás és osztás irányára, és minden eredményt **visszahelyettesítéssel** ellenőrzöl.`,
    typicalTasks: [
      'Melyik számot rejti a $\\square$, ha $81 - \\square = 37$, illetve $(\\square \\cdot 3 + 11) : 2 = 19$?',
      'Határozd meg a $\\bigcirc$, $\\triangle$ és $\\square$ alakzatok értékét a képes egyenletekből!',
      'Töltsd ki a hiányzó számokat a számpiramisban vagy a számkeresztrejtvényben!',
    ],
  },
  {
    type: 'exam-focus',
    levels: FELSO,
    body: `A 6. és 8. osztályosok felvételijén már összetettebb, **többlépcsős nyitott mondatok** (gyakran zárójellel vagy kivonandóban álló szorzattal) és **többismeretlenes alakzatrendszerek** jelennek meg, amelyek a különbségmódszerrel vagy behelyettesítéssel gyorsan megoldhatók.`,
    typicalTasks: [
      'Melyik számot rejti a $\\square$, ha $85 - 3 \\cdot (\\square + 2) = 40$?',
      'Ha $2\\triangle + \\square = 34$ és $\\triangle + \\square = 21$, mennyi $\\triangle$ és $\\square$?',
      'Számítsd ki a negatív számokat is tartalmazó számpiramis hiányzó tégláit!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ─────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapvető nyitott mondatok négy művelettel',
    difficulty: 1,
    basedOn: 'Nyitott mondatok és a hiányzó szám helye',
    levels: NEGYEDIK,
    problem: `Melyik számot rejti a $\\square$ az alábbi nyitott mondatokban?
a) $\\square + 28 = 73$
b) $81 - \\square = 37$
c) $\\square \\cdot 6 = 78$
d) $96 : \\square = 8$`,
    steps: [
      { text: `**a)** Összeadásnál az egyik összeadandót kivonással kapjuk meg: $\\square = 73 - 28 = 45$. Ellenőrzés: $45 + 28 = 73$. ✓` },
      { text: `**b)** Itt a **kivonandó** hiányzik (a $-$ jel után áll): $\\square = 81 - 37 = 44$. Ellenőrzés: $81 - 44 = 37$. ✓` },
      { text: `**c)** Szorzásnál az egyik tényezőt osztással kapjuk meg: $\\square = 78 : 6 = 13$. Ellenőrzés: $13 \\cdot 6 = 78$. ✓` },
      { text: `**d)** Itt az **osztó** hiányzik (a $:$ jel után áll): $\\square = 96 : 8 = 12$. Ellenőrzés: $96 : 12 = 8$. ✓` },
    ],
    answer: `a) $45$; b) $44$; c) $13$; d) $12$.`,
  },
  {
    type: 'example',
    title: 'Egyszerű alakzat-egyenletek',
    difficulty: 1,
    basedOn: 'Alakzatok értéke: felvételi képes egyenletek',
    levels: NEGYEDIK,
    problem: `Az alábbi képes egyenletekben az azonos alakzatok azonos számot jelentenek. Mennyi a zöld négyzet értéke?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '24' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '19' },
          { left: [{ kind: 'triangle', opAfter: '−' }, { kind: 'square' }], right: '4' },
          { left: [{ kind: 'square' }], right: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**1. sor:** Három egyforma kék kör összege $24$, tehát egy kék kör: $24 : 3 = 8$.` },
      { text: `**2. sor:** Beírjuk a kör helyére a $8$-at: $8 + \\triangle = 19 \\implies \\triangle = 19 - 8 = 11$.` },
      { text: `**3. sor:** A háromszög helyére beírjuk a $11$-et: $11 - \\square = 4 \\implies \\square = 11 - 4 = 7$.` },
      { text: `**Ellenőrzés:** $8 + 8 + 8 = 24$, $8 + 11 = 19$, $11 - 7 = 4$. ✓` },
    ],
    answer: `A zöld négyzet értéke $7$ (a kör $8$, a háromszög $11$).`,
  },
  {
    type: 'example',
    title: 'Nyitott mondatok több művelettel és előjellel',
    difficulty: 1,
    basedOn: 'Műveletek megfordítása és a kivonás–osztás csapda',
    levels: FELSO,
    problem: `Határozd meg a $\\square$ értékét!
a) $5 \\cdot \\square - 12 = 48$
b) $64 - \\square : 3 = 52$
c) $(\\square + 9) \\cdot 4 = 20$`,
    steps: [
      { text: `**a)** Utolsó művelet a $-12$, ezért először hozzáadunk $12$-t: $5 \\cdot \\square = 48 + 12 = 60$. Ezután osztunk $5$-tel: $\\square = 60 : 5 = 12$.` },
      { text: `**b)** A műveleti sorrend miatt a $\\square : 3$ egyben a **kivonandó**: $\\square : 3 = 64 - 52 = 12$. Innen $\\square = 12 \\cdot 3 = 36$.` },
      { text: `**c)** A szorzás a legkülső művelet: $\\square + 9 = 20 : 4 = 5$. Innen $\\square = 5 - 9 = -4$. Ellenőrzés: $(-4 + 9) \\cdot 4 = 5 \\cdot 4 = 20$. ✓` },
    ],
    answer: `a) $12$; b) $36$; c) $-4$.`,
  },
  {
    type: 'example',
    title: 'Kétlépéses alakzat-lánc',
    difficulty: 1,
    basedOn: 'Alakzatok értéke: felvételi képes egyenletek',
    levels: FELSO,
    problem: `Azonos alakzat azonos számot jelent. Mennyi a zöld négyzet értéke?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '26' },
          { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'triangle' }], right: '52' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square', coeff: 2 }], right: '22' },
          { left: [{ kind: 'square' }], right: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**1. sor:** Két kék kör összege $26$, így $\\bigcirc = 26 : 2 = 13$.` },
      { text: `**2. sor:** $13 \\cdot \\triangle = 52 \\implies \\triangle = 52 : 13 = 4$.` },
      { text: `**3. sor:** $4 + 2 \\cdot \\square = 22 \\implies 2 \\cdot \\square = 22 - 4 = 18 \\implies \\square = 9$. Ellenőrzés: $4 + 2 \\cdot 9 = 22$. ✓` },
    ],
    answer: `A zöld négyzet értéke $9$ (a kör $13$, a háromszög $4$).`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Visszafelé számolós „gondoltam egy számra” feladat',
    difficulty: 2,
    basedOn: 'Műveletek megfordítása és a kivonás–osztás csapda',
    levels: NEGYEDIK,
    problem: `Gondoltam egy számra. Megszoroztam $3$-mal, az eredményhez hozzáadtam $11$-et, majd a kapott összeget elosztottam $2$-vel, és így $19$-et kaptam. Melyik számra gondoltam?`,
    figure: (
      <InverseMachineChain
        startLabel="☐"
        forwardOps={['· 3', '+ 11', ': 2']}
        reverseOps={[': 3', '− 11', '· 2']}
        endValue="19"
        hideUnknown={true}
      />
    ),
    steps: [
      { text: `**1. lépés (az utolsó művelet megfordítása):** a $2$-vel való osztás után lett $19$, tehát előtte $19 \\cdot 2 = 38$ volt.` },
      { text: `**2. lépés:** a $11$ hozzáadása után lett $38$, tehát előtte $38 - 11 = 27$ volt.` },
      { text: `**3. lépés:** a $3$-mal való szorzás előtt álló kiinduló szám: $27 : 3 = 9$.` },
      { text: `**Ellenőrzés elölről:** $9 \\cdot 3 = 27$, $27 + 11 = 38$, $38 : 2 = 19$. ✓` },
    ],
    answer: `A gondolt szám a $9$.`,
  },
  {
    type: 'example',
    title: 'Számkeresztrejtvény-tábla',
    difficulty: 2,
    basedOn: 'Számpiramisok és keresztrejtvény-táblák',
    levels: NEGYEDIK,
    problem: `Töltsd ki a keresztrejtvény-tábla hiányzó mezőit úgy, hogy mindkét vízszintes és mindkét függőleges műveletsor igaz legyen! Mennyi kerül a **jobb alsó** kérdőjel helyére?`,
    figure: (
      <CrossGridPuzzle
        grid={[
          ['24', '−', '?', '=', '15'],
          [':', '', '+', '', '+'],
          ['?', '·', '6', '=', '24'],
          ['=', '', '=', '', '='],
          ['6', '', '?', '', '?'],
        ]}
      />
    ),
    steps: [
      { text: `**1. sor:** $24 - ? = 15 \\implies ? = 24 - 15 = 9$ (ez kerül a felső sor közepére).` },
      { text: `**2. sor:** $? \\cdot 6 = 24 \\implies ? = 24 : 6 = 4$ (ez kerül a bal oszlop közepére). Ellenőrzés az 1. oszlopban: $24 : 4 = 6$. ✓` },
      { text: `**Középső oszlop alja:** $9 + 6 = 15$.` },
      { text: `**Jobb alsó mező (utolsó oszlop):** $15 + 24 = 39$.` },
    ],
    answer: `Felső sor közepén $9$, második sor elején $4$, alsó sor közepén $15$, jobb alsó sarokban $39$.`,
  },
  {
    type: 'example',
    title: 'Különbségmódszer két alakzattal',
    difficulty: 2,
    basedOn: 'Többismeretlenes alakzatrendszerek és különbségmódszer',
    levels: FELSO,
    problem: `Az alábbi két egyenletben ugyanaz a háromszög és négyzet ugyanazt a számot jelenti. Határozd meg a két alakzat értékét!`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'triangle', coeff: 2, opAfter: '+' }, { kind: 'square' }], right: '34' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '21' },
          { left: [{ kind: 'triangle' }], right: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**1. lépés (összehasonlítás):** a felső sor bal oldalán pontosan **eggyel több** lila háromszög van, mint az alsó sorban (mindkettőben van egy $\\triangle + \\square$ rész).` },
      { text: `**2. lépés:** A jobb oldali különbség tehát egyetlen háromszög értékét adja meg: $\\triangle = 34 - 21 = 13$.` },
      { text: `**3. lépés:** Behelyettesítünk a második sorba: $13 + \\square = 21 \\implies \\square = 21 - 13 = 8$.` },
      { text: `**Ellenőrzés az 1. sorban:** $2 \\cdot 13 + 8 = 26 + 8 = 34$. ✓` },
    ],
    answer: `$\\triangle = 13$ és $\\square = 8$.`,
  },
  {
    type: 'example',
    title: 'Zárójeles és kivonásos nyitott mondat',
    difficulty: 2,
    basedOn: 'Műveletek megfordítása és a kivonás–osztás csapda',
    levels: FELSO,
    problem: `Oldd meg az alábbi nyitott mondatokat!
a) $72 : (\\square - 5) = 8$
b) $85 - 3 \\cdot (\\square + 2) = 40$`,
    steps: [
      { text: `**a)** A $(\\square - 5)$ az osztó: $\\square - 5 = 72 : 8 = 9$. Innen $\\square = 9 + 5 = 14$. Ellenőrzés: $72 : (14 - 5) = 72 : 9 = 8$. ✓` },
      { text: `**b)** A $3 \\cdot (\\square + 2)$ szorzat egyben a **kivonandó**: $3 \\cdot (\\square + 2) = 85 - 40 = 45$.` },
      { text: `Ezután osztunk $3$-mal: $\\square + 2 = 45 : 3 = 15$, majd kivonunk $2$-t: $\\square = 13$. Ellenőrzés: $85 - 3 \\cdot (13 + 2) = 85 - 45 = 40$. ✓` },
    ],
    answer: `a) $\\square = 14$; b) $\\square = 13$.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Számpiramis rejtett középső téglával',
    difficulty: 3,
    basedOn: 'Számpiramisok és keresztrejtvény-táblák',
    levels: NEGYEDIK,
    problem: `Az alábbi számpiramisban minden tégla az alatta lévő két szám **összege**. Melyik szám kerül a középső sorokba és az alsó sor közepére?`,
    figure: (
      <NumberPyramid
        rows={[
          ['38'],
          ['?', '?'],
          ['9', '?', '13'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    steps: [
      { text: `**1. lépés (gondolkozzunk együtt a két középső tégláról):** a középső sor bal téglája $9 + ?$, a jobb téglája $? + 13$.` },
      { text: `**2. lépés:** A csúcs e kettő összege, tehát a $9$, a $13$, és a középső alsó szám **kétszer** adódik össze a $38$-ba! Előbb vonjuk ki a két szélső számot: $38 - (9 + 13) = 38 - 22 = 16$.` },
      { text: `**3. lépés:** Ez a $16$ az alsó középső szám **kétszerese**, tehát az alsó középső szám $16 : 2 = 8$.` },
      { text: `**4. lépés:** Most már kitölthető a középső sor: $9 + 8 = 17$ és $8 + 13 = 21$. Ellenőrzés: $17 + 21 = 38$. ✓` },
    ],
    answer: `Alsó sor közepe: $8$; középső sor: $17$ (bal) és $21$ (jobb).`,
  },
  {
    type: 'example',
    title: 'Három alakzatos páros egyenletek',
    difficulty: 3,
    basedOn: 'Alakzatok értéke: felvételi képes egyenletek',
    levels: NEGYEDIK,
    problem: `Tudjuk, hogy:
- $\\bigcirc + \\triangle = 25$
- $\\bigcirc + \\square = 19$
- $\\triangle + \\square = 22$

Mennyi külön-külön a $\\bigcirc$, a $\\triangle$ és a $\\square$ értéke?`,
    steps: [
      { text: `**1. lépés (összeadjuk mindhárom egyenletet):** ha összeadjuk a három bal oldalt, minden alakzat **kétszer** szerepel: $2 \\cdot (\\bigcirc + \\triangle + \\square) = 25 + 19 + 22 = 66$.` },
      { text: `**2. lépés:** Így a három különböző alakzat összege: $\\bigcirc + \\triangle + \\square = 66 : 2 = 33$.` },
      { text: `**3. lépés:** Kivonogatjuk az eredeti sorokat a $33$-ból:
- $\\square = 33 - (\\bigcirc + \\triangle) = 33 - 25 = 8$
- $\\triangle = 33 - (\\bigcirc + \\square) = 33 - 19 = 14$
- $\\bigcirc = 33 - (\\triangle + \\square) = 33 - 22 = 11$.` },
      { text: `**Ellenőrzés:** $11 + 14 = 25$, $11 + 8 = 19$, $14 + 8 = 22$. ✓` },
    ],
    answer: `$\\bigcirc = 11$, $\\triangle = 14$, $\\square = 8$.`,
  },
  {
    type: 'example',
    title: 'Három ismeretlenes alakzatrendszer szorzással',
    difficulty: 3,
    basedOn: 'Többismeretlenes alakzatrendszerek és különbségmódszer',
    levels: FELSO,
    problem: `Határozd meg mindhárom alakzat értékét az alábbi rendszerből!`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', coeff: 2, opAfter: '+' }, { kind: 'triangle' }], right: '29' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle', coeff: 2 }], right: '25' },
          { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'square' }], right: '55' },
        ]}
        title="Határozd meg a kör, a háromszög és a négyzet értékét!"
      />
    ),
    steps: [
      { text: `**1. lépés (első két sor összeadása):** ha összeadjuk az első két egyenletet, $(2\\bigcirc + \\triangle) + (\\bigcirc + 2\\triangle) = 3\\bigcirc + 3\\triangle = 29 + 25 = 54$.` },
      { text: `**2. lépés:** Elosztjuk $3$-mal: $\\bigcirc + \\triangle = 54 : 3 = 18$.` },
      { text: `**3. lépés:** Az 1. sort úgy is írhatjuk, hogy $\\bigcirc + (\\bigcirc + \\triangle) = 29$. Beírva a $18$-at: $\\bigcirc + 18 = 29 \\implies \\bigcirc = 11$.` },
      { text: `**4. lépés:** Innen $\\triangle = 18 - 11 = 7$, a 3. sorból pedig $11 \\cdot \\square = 55 \\implies \\square = 5$. Ellenőrzés: $2 \\cdot 11 + 7 = 29$ és $11 + 2 \\cdot 7 = 25$. ✓` },
    ],
    answer: `$\\bigcirc = 11$, $\\triangle = 7$, $\\square = 5$.`,
  },
  {
    type: 'example',
    title: 'Előjeles számpiramis rejtett középső téglával',
    difficulty: 3,
    basedOn: 'Számpiramisok és keresztrejtvény-táblák',
    levels: FELSO,
    problem: `Az alábbi számpiramisban minden tégla az alatta lévő két szám **összege**, és negatív számok is előfordulhatnak. Határozd meg a három hiányzó számot!`,
    figure: (
      <NumberPyramid
        rows={[
          ['10'],
          ['?', '?'],
          ['−3', '?', '7'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    steps: [
      { text: `**1. lépés:** Az alsó két szélső szám összege $-3 + 7 = 4$. A középső alsó szám kétszer adódik hozzá ehhez, hogy a csúcs $10$ legyen.` },
      { text: `**2. lépés:** Ezért az alsó középső szám kétszerese $10 - 4 = 6$, vagyis az alsó középső szám $6 : 2 = 3$.` },
      { text: `**3. lépés:** A középső sor két téglája: $-3 + 3 = 0$ (bal) és $3 + 7 = 10$ (jobb). Ellenőrzés: $0 + 10 = 10$. ✓` },
    ],
    answer: `Alsó sor közepe: $3$; középső sor: $0$ és $10$.`,
  },

  // ── Tipikus hibák ────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Kivonásnál és osztásnál fordítva számol',
    wrong: `„Ha $75 - \\square = 29$, akkor $\\square = 75 + 29 = 104$.”`,
    why: `A $75$-ből vettünk el $\\square$-et, tehát a $\\square$ nem lehet nagyobb $75$-nél! Összeadni csak akkor kell, ha $\\square - 29 = 75$.`,
    right: `$\\square = 75 - 29 = 46$. Ellenőrzés: $75 - 46 = 29$.`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti, pontosan mit kérdez az alakzatrejtvény',
    levels: NEGYEDIK,
    wrong: `„Megkaptam, hogy $\\bigcirc = 7$ és $\\triangle = 12$, beírom a $12$-t válaszként” — miközben a feladat a $\\triangle - \\bigcirc$ értékét kérdezte.`,
    why: `A felvételi feladatok végén gyakran nem egyetlen alakzatot, hanem két alakzat összegét, különbségét vagy szorzatát kérik.`,
    right: `Mindig olvasd el újra az utolsó mondatot: $\\triangle - \\bigcirc = 12 - 7 = 5$.`,
  },
  {
    type: 'mistake',
    title: 'A visszafejtés sorrendjét felcseréli',
    levels: FELSO,
    wrong: `„A $3 \\cdot \\square - 5 = 22$ nyitott mondatban előbb osztok $3$-mal: $22 : 3$…”`,
    why: `A műveleti sorrendben a szorzás az első, a kivonás az utolsó — ezért **visszafejtéskor a kivonással kell kezdeni**!`,
    right: `Először $+5$: $3 \\cdot \\square = 22 + 5 = 27$, majd $: 3$: $\\square = 27 : 3 = 9$.`,
  },
  {
    type: 'tip',
    title: 'Visszahelyettesítés = biztos pontmentés',
    body: `Mielőtt továbblépnél a következő feladatra, írd vissza a kiszámolt számot az eredeti nyitott mondatba, a piramis aljára vagy az alakzat-egyenletek **mindegyik** sorába! Ha mindegyik egyenlőség teljesül, biztosan jó a megoldás.`,
  },

  // ── Így jöhet a felvételin ───────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Hiányzó számok és alakzatok értéke (4. osztályos mintafeladat)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) Írd a $\\square$ helyére a hiányzó számokat úgy, hogy az egyenlőségek igazak legyenek!
- $100 - \\square = 37$
- $\\square \\cdot 4 - 6 = 26$

b) Az alábbi ábrán az azonos alakzatok azonos számot jelölnek. Mennyi a $\\triangle - \\bigcirc$ különbség?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '21' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '19' },
        ]}
        title="Alakzatok értéke"
      />
    ),
    steps: [
      { text: `**a) 1. egyenlőség:** $100 - \\square = 37 \\implies \\square = 100 - 37 = 63$.` },
      { text: `**a) 2. egyenlőség:** Először a $-6$-ot fordítjuk meg: $\\square \\cdot 4 = 26 + 6 = 32$, innen $\\square = 32 : 4 = 8$.` },
      { text: `**b)** Az 1. sorból három kör $21$, vagyis $\\bigcirc = 21 : 3 = 7$. A 2. sorból $7 + \\triangle = 19 \\implies \\triangle = 19 - 7 = 12$. A kért különbség: $\\triangle - \\bigcirc = 12 - 7 = 5$.` },
    ],
    answer: `a) $63$ és $8$; b) $\\triangle - \\bigcirc = 5$ ($\\bigcirc = 7$, $\\triangle = 12$).`,
    scoring: [
      `a) 2 pont: 1 pont az első helyes számért (63), 1 pont a második helyes számért (8).`,
      `b) 3 pont: 1 pont a kör értékéért (7), 1 pont a háromszög értékéért (12), 1 pont a különbségért (5).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett nyitott mondat és alakzatrendszer (6. és 8. osztályos mintafeladat)',
    points: 6,
    levels: FELSO,
    problem: `a) Melyik számot rejti a $\\square$, ha $90 - 4 \\cdot (\\square - 3) = 54$?

b) Az alábbi egyenletekben minden alakzat egy-egy számot jelöl. Mennyi a $\\bigcirc + \\square$ összege?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'triangle', coeff: 2, opAfter: '+' }, { kind: 'square' }], right: '41' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '26' },
          { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'triangle' }], right: '75' },
        ]}
        title="Határozd meg az alakzatok értékét!"
      />
    ),
    steps: [
      { text: `**a)** A $4 \\cdot (\\square - 3)$ a kivonandó: $4 \\cdot (\\square - 3) = 90 - 54 = 36$. Osztunk $4$-gyel: $\\square - 3 = 9$, így $\\square = 9 + 3 = 12$. Ellenőrzés: $90 - 4 \\cdot (12 - 3) = 90 - 36 = 54$. ✓` },
      { text: `**b) 1. lépés:** Az első két sor különbsége egy $\\triangle$: $\\triangle = 41 - 26 = 15$.` },
      { text: `**b) 2. lépés:** A második sorból $\\square = 26 - 15 = 11$.` },
      { text: `**b) 3. lépés:** A harmadik sorból $\\bigcirc \\cdot 15 = 75 \\implies \\bigcirc = 75 : 15 = 5$. A kért összeg: $\\bigcirc + \\square = 5 + 11 = 16$.` },
    ],
    answer: `a) $\\square = 12$; b) $\\bigcirc + \\square = 16$ ($\\triangle = 15$, $\\square = 11$, $\\bigcirc = 5$).`,
    scoring: [
      `a) 2 pont: 1 pont a $4 \\cdot (\\square - 3) = 36$ lépésért, 1 pont a $\\square = 12$ végeredményért.`,
      `b) 4 pont: 1 pont a háromszögért (15), 1 pont a négyzetért (11), 1 pont a körért (5), 1 pont a kért összegért (16).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha elakadnál valamelyik visszafejtésben vagy alakzat-egyenletben, nézd át újra a Tananyag fül összefoglalóját!`,
  },
];
