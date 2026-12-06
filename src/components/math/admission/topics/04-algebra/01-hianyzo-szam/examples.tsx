import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceScale,
  CrossGridPuzzle,
  InverseMachineChain,
  NumberPyramid,
  PartWholeBar,
  ShapePuzzleCard,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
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
      'Hány dkg egy golyó, ha a mérleg egyensúlyban van?',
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

  {
    type: 'example',
    title: 'Az egész vagy a rész hiányzik?',
    difficulty: 1,
    basedOn: 'A műveletek kapcsolata: miért fordul meg a művelet?',
    levels: NEGYEDIK,
    problem: `Melyik számot rejti a $\\square$? Előbb döntsd el, hogy az egészet vagy egy részt keresed!
a) $\\square - 47 = 26$
b) $90 - \\square = 54$
c) $\\square : 7 = 9$
d) $56 : \\square = 8$`,
    steps: [
      { text: `**a)** A $\\square$ a kisebbítendő, vagyis az **egész**: a két részből rakjuk össze. $\\square = 26 + 47 = 73$. Ellenőrzés: $73 - 47 = 26$. ✓` },
      {
        text: `**b)** Az egész a $90$, a $\\square$ az elvett **rész**, a $54$ a maradék. Az egészből a maradékot elvéve az elvett részt kapjuk: $\\square = 90 - 54 = 36$. Ellenőrzés: $90 - 36 = 54$. ✓`,
        figure: (
          <PartWholeBar
            whole="90"
            wholeNote="kisebbítendő"
            parts={[
              { label: '36', w: 36, note: 'elvett rész' },
              { label: '54', w: 54, note: 'maradék' },
            ]}
          />
        ),
      },
      { text: `**c)** A $\\square$ az osztandó, vagyis az **egész**: $9$-szer $7$. $\\square = 9 \\cdot 7 = 63$. Ellenőrzés: $63 : 7 = 9$. ✓` },
      { text: `**d)** A $\\square$ az osztó, egy **rész**: az $56$-ot osztjuk el a $8$-cal. $\\square = 56 : 8 = 7$. Ellenőrzés: $56 : 7 = 8$. ✓` },
    ],
    answer: `a) $73$; b) $36$; c) $63$; d) $7$.`,
  },
  {
    type: 'example',
    title: 'Mérleges rejtvény egyforma kockákkal',
    difficulty: 1,
    basedOn: 'Mérleges rejtvények',
    levels: NEGYEDIK,
    problem: `Bence mérlegének bal tányérján $4$ egyforma kocka és egy $7$ dkg-os súly van, a jobb tányéron egy $31$ dkg-os súly. A mérleg egyensúlyban van. Hány dkg egy kocka?`,
    figure: (
      <BalanceScale
        left={[{ kind: 'square' }, { kind: 'square' }, { kind: 'square' }, { kind: 'square' }, { weight: '7' }]}
        right={[{ weight: '31' }]}
      />
    ),
    steps: [
      {
        text: `**1. lépés:** Mindkét tányérról levesszük a $7$ dkg-ot. A jobb oldalon $31 - 7 = 24$ dkg marad, a bal oldalon a $4$ kocka.`,
        figure: (
          <BalanceScale
            left={[{ kind: 'square' }, { kind: 'square' }, { kind: 'square' }, { kind: 'square' }, { weight: '7', struck: true }]}
            right={[{ weight: '24' }, { weight: '7', struck: true }]}
          />
        ),
      },
      { text: `**2. lépés:** $4$ kocka $24$ dkg, ezért egy kocka $24 : 4 = 6$ dkg.` },
      { text: `**Ellenőrzés:** $4 \\cdot 6 + 7 = 24 + 7 = 31$. ✓` },
    ],
    answer: `Egy kocka $6$ dkg.`,
  },
  {
    type: 'example',
    title: 'Mérleg golyókkal mindkét tányéron',
    difficulty: 1,
    basedOn: 'Mérleges rejtvények',
    levels: FELSO,
    problem: `A mérleg bal tányérján $5$ egyforma golyó és egy $3$ dkg-os súly, a jobb tányéron $2$ ugyanilyen golyó és egy $18$ dkg-os súly van, és a mérleg egyensúlyban van. Hány dkg egy golyó? Írd fel betűvel is!`,
    figure: (
      <BalanceScale
        left={[{ kind: 'circle' }, { kind: 'circle' }, { kind: 'circle' }, { kind: 'circle' }, { kind: 'circle' }, { weight: '3' }]}
        right={[{ kind: 'circle' }, { kind: 'circle' }, { weight: '18' }]}
      />
    ),
    steps: [
      { text: `**Betűvel:** ha egy golyó $x$ dkg, akkor $5x + 3 = 2x + 18$.` },
      { text: `**1. lépés:** Mindkét tányérról levesszük a $2$ golyót: $3x + 3 = 18$.` },
      { text: `**2. lépés:** Mindkét tányérról levesszük a $3$ dkg-ot: $3x = 15$.` },
      { text: `**3. lépés:** Három egyenlő részre osztjuk mindkét oldalt: $x = 5$.` },
      { text: `**Ellenőrzés:** bal oldal $5 \\cdot 5 + 3 = 28$, jobb oldal $2 \\cdot 5 + 18 = 28$. ✓` },
    ],
    answer: `Egy golyó $5$ dkg.`,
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
    problem: `Töltsd ki a keresztrejtvény-tábla hiányzó mezőit úgy, hogy minden vízszintes és minden függőleges műveletsor igaz legyen! Mennyi kerül a **jobb alsó** kérdőjel helyére?`,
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

  {
    type: 'example',
    title: 'Képes rejtvény tiszta sor nélkül',
    difficulty: 2,
    basedOn: 'Többismeretlenes alakzatrendszerek és különbségmódszer',
    levels: NEGYEDIK,
    problem: `Azonos alakzat azonos számot jelent. Melyik szám kerül a kérdőjel helyére?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle', opAfter: '+' }, { kind: 'triangle' }], right: '29' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '18' },
          { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'triangle' }], right: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**1. lépés (összehasonlítás):** egyik sorban sincs csak egyféle alakzat. Az első sorban ott van a második sor teljes bal oldala ($\\bigcirc + \\triangle$), és még egy háromszög.` },
      { text: `**2. lépés:** A többlet egy háromszög, és ez okozza a különbséget: $\\triangle = 29 - 18 = 11$.` },
      { text: `**3. lépés:** A második sorból $\\bigcirc + 11 = 18$, így $\\bigcirc = 18 - 11 = 7$.` },
      { text: `**4. lépés:** A kérdés: $\\bigcirc \\cdot \\triangle = 7 \\cdot 11 = 77$.` },
      { text: `**Ellenőrzés:** $7 + 11 + 11 = 29$ és $7 + 11 = 18$. ✓` },
    ],
    answer: `A kérdőjel helyére $77$ kerül ($\\bigcirc = 7$, $\\triangle = 11$).`,
  },
  {
    type: 'example',
    title: 'Két mérleg, két alakzat',
    difficulty: 2,
    basedOn: 'Mérleges rejtvények',
    levels: NEGYEDIK,
    problem: `Az első mérleg szerint $2$ golyó ugyanannyit nyom, mint $1$ gúla. A második mérleg szerint egy gúla és egy golyó együtt $18$ dkg. Hány dkg egy golyó, és hány dkg egy gúla?`,
    figure: (
      <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
        <BalanceScale left={[{ kind: 'circle' }, { kind: 'circle' }]} right={[{ kind: 'triangle' }]} title="1. mérleg" />
        <BalanceScale left={[{ kind: 'triangle' }, { kind: 'circle' }]} right={[{ weight: '18' }]} title="2. mérleg" />
      </div>
    ),
    steps: [
      { text: `**1. lépés (csere):** az első mérleg szerint a gúla helyére tehetünk $2$ golyót, a mérleg egyensúlya nem változik.` },
      { text: `**2. lépés:** A második mérlegen így $2 + 1 = 3$ golyó lesz a bal tányéron, és ez $18$ dkg. Egy golyó: $18 : 3 = 6$ dkg.` },
      { text: `**3. lépés:** Egy gúla $2$ golyónyi: $2 \\cdot 6 = 12$ dkg.` },
      { text: `**Ellenőrzés:** $6 + 6 = 12$ (első mérleg), $12 + 6 = 18$ (második mérleg). ✓` },
    ],
    answer: `Egy golyó $6$ dkg, egy gúla $12$ dkg.`,
  },
  {
    type: 'example',
    title: 'Gondoltam egy számra: negatív végeredmény',
    difficulty: 2,
    basedOn: 'Műveletek megfordítása és a kivonás–osztás csapda',
    levels: FELSO,
    problem: `Gondoltam egy számra. Hozzáadtam $15$-öt, az összeget megszoroztam $(-2)$-vel, és $-14$-et kaptam. Melyik számra gondoltam?`,
    figure: (
      <InverseMachineChain
        startLabel="☐"
        forwardOps={['+ 15', '· (−2)']}
        reverseOps={['− 15', ': (−2)']}
        endValue="−14"
        hideUnknown={true}
      />
    ),
    steps: [
      { text: `**1. lépés (az utolsó művelet megfordítása):** a $(-2)$-vel szorzás után lett $-14$, tehát előtte $(-14) : (-2) = 7$ volt.` },
      { text: `**2. lépés:** a $15$ hozzáadása után lett $7$, tehát előtte $7 - 15 = -8$ volt.` },
      { text: `**Ellenőrzés elölről:** $-8 + 15 = 7$, $7 \\cdot (-2) = -14$. ✓` },
      { text: `**Betűvel:** $(x + 15) \\cdot (-2) = -14 \\implies x + 15 = 7 \\implies x = -8$.` },
    ],
    answer: `A gondolt szám a $-8$.`,
  },
  {
    type: 'example',
    title: 'Törtrészes nyitott mondatok',
    difficulty: 2,
    basedOn: 'Műveletek megfordítása és a kivonás–osztás csapda',
    levels: NYOLCADIK,
    problem: `Melyik számot rejti a $\\square$?
a) $\\frac{2}{3} \\cdot \\square - 5 = 19$
b) $(\\square : 4 + 7) \\cdot 3 = 45$
c) $5 - \\frac{3}{4} \\cdot \\square = -1$`,
    steps: [
      { text: `**a)** Az utolsó művelet a $-5$: $\\frac{2}{3} \\cdot \\square = 24$. A $\\frac{2}{3}$-dal szorzást a $\\frac{3}{2}$-del szorzás teszi jóvá: $\\square = 24 \\cdot \\frac{3}{2} = 36$. Ellenőrzés: $36$ harmada $12$, kétharmada $24$, és $24 - 5 = 19$. ✓` },
      { text: `**b)** A legkülső művelet a $\\cdot 3$: $\\square : 4 + 7 = 15$. Utána $-7$: $\\square : 4 = 8$, végül $\\cdot 4$: $\\square = 32$. Ellenőrzés: $(32 : 4 + 7) \\cdot 3 = 15 \\cdot 3 = 45$. ✓` },
      { text: `**c)** A $\\frac{3}{4} \\cdot \\square$ a kivonandó: $\\frac{3}{4} \\cdot \\square = 5 - (-1) = 6$. Innen $\\square = 6 \\cdot \\frac{4}{3} = 8$. Ellenőrzés: $5 - \\frac{3}{4} \\cdot 8 = 5 - 6 = -1$. ✓` },
    ],
    answer: `a) $36$; b) $32$; c) $8$.`,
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
    problem: `Az ábrán az azonos alakzatok azonos számot jelentenek. Mennyi külön-külön a kör ($\\bigcirc$), a háromszög ($\\triangle$) és a négyzet ($\\square$) értéke?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '25' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'square' }], right: '19' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '22' },
        ]}
        title="Egyik sorban sincs egyforma alakzat"
      />
    ),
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

  {
    type: 'example',
    title: 'Öt sor, négy alakzat',
    difficulty: 3,
    basedOn: 'Alakzatok értéke: felvételi képes egyenletek',
    levels: NEGYEDIK,
    problem: `Azonos alakzat azonos számot jelent. Mennyi a csillag és a háromszög összege, vagyis mi kerül a kérdőjel helyére?`,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '27' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '25' },
          { left: [{ kind: 'square', opAfter: '−' }, { kind: 'triangle' }], right: '6' },
          { left: [{ kind: 'square', opAfter: '+' }, { kind: 'star', opAfter: '+' }, { kind: 'circle' }], right: '30' },
          { left: [{ kind: 'star', opAfter: '+' }, { kind: 'triangle' }], right: '?' },
        ]}
      />
    ),
    steps: [
      { text: `**1. sor:** három egyforma kör $27$, tehát egy kör $27 : 3 = 9$.` },
      { text: `**2. sor:** két háromszög és egy kör $25$. A kör $9$, így a két háromszög együtt $25 - 9 = 16$, egy háromszög $16 : 2 = 8$. (Vigyázz, két háromszög van a sorban!)` },
      { text: `**3. sor:** a négyzetből elvéve $8$-at $6$ marad. A négyzet az **egész**: $6 + 8 = 14$.` },
      { text: `**4. sor:** $14 + \\text{csillag} + 9 = 30$, vagyis $23 + \\text{csillag} = 30$, a csillag $30 - 23 = 7$.` },
      { text: `**A kérdés:** csillag $+$ háromszög $= 7 + 8 = 15$.` },
      { text: `**Ellenőrzés:** $9 + 9 + 9 = 27$; $8 + 9 + 8 = 25$; $14 - 8 = 6$; $14 + 7 + 9 = 30$. ✓` },
    ],
    answer: `A kérdőjel helyére $15$ kerül (kör $9$, háromszög $8$, négyzet $14$, csillag $7$).`,
  },
  {
    type: 'example',
    title: 'Szorzós számpiramis',
    difficulty: 3,
    basedOn: 'Számpiramisok és keresztrejtvény-táblák',
    levels: NYOLCADIK,
    problem: `Az alábbi számpiramisban minden tégla az alatta lévő két szám **szorzata**, és minden szám pozitív egész. Határozd meg a hiányzó számokat!`,
    figure: (
      <NumberPyramid
        rows={[
          ['360'],
          ['?', '?'],
          ['2', '?', '5'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám szorzata"
      />
    ),
    steps: [
      { text: `**1. lépés:** Jelölje az alsó középső számot $x$. A középső sor: $2x$ és $5x$.` },
      { text: `**2. lépés:** A csúcs: $2x \\cdot 5x = 10 \\cdot x \\cdot x = 360$. Az $x$ itt is **kétszer** jut a csúcsba, csak most szorzóként, ezért a négyzete szerepel: $x \\cdot x = 36$.` },
      { text: `**3. lépés:** Melyik pozitív egész szám önmagával szorozva $36$? $x = 6$. (Ha negatív számot is megengednénk, a $-6$ is jó lenne, ezért kellett a feltétel.)` },
      { text: `**4. lépés:** A középső sor: $2 \\cdot 6 = 12$ és $6 \\cdot 5 = 30$. Ellenőrzés: $12 \\cdot 30 = 360$. ✓` },
    ],
    answer: `Alsó sor közepe: $6$; középső sor: $12$ és $30$.`,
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
    title: 'A piramis hiányzó középső számát nem felezi',
    wrong: `„A csúcs $38$, a két szélső alsó szám $9$ és $13$, tehát a középső $38 - 9 - 13 = 16$.”`,
    why: `Az alsó középső szám mindkét középső téglába beleszámít, ezért a csúcsba **kétszer** jut fel. Ellenőrzéskor kiderül: $9 + 16 = 25$ és $16 + 13 = 29$, de $25 + 29 = 54$, nem $38$.`,
    right: `A $16$ a középső szám **kétszerese**: a középső szám $16 : 2 = 8$. Ellenőrzés: $17 + 21 = 38$. ✓`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti, pontosan mit kérdez az alakzatrejtvény',
    levels: NEGYEDIK,
    wrong: `„Megkaptam, hogy $\\bigcirc = 7$ és $\\triangle = 12$, beírom a $12$-t válaszként”, miközben a feladat a $\\triangle - \\bigcirc$ értékét kérdezte.`,
    why: `A felvételi feladatok végén gyakran nem egyetlen alakzatot, hanem két alakzat összegét, különbségét vagy szorzatát kérik.`,
    right: `Mindig olvasd el újra az utolsó mondatot: $\\triangle - \\bigcirc = 12 - 7 = 5$.`,
  },
  {
    type: 'mistake',
    title: 'A visszafejtés sorrendjét felcseréli',
    levels: FELSO,
    wrong: `„A $3 \\cdot \\square - 5 = 22$ nyitott mondatban előbb osztok $3$-mal: $22 : 3$…”`,
    why: `A műveleti sorrendben a szorzás az első, a kivonás az utolsó, ezért **visszafejtéskor a kivonással kell kezdeni**!`,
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
