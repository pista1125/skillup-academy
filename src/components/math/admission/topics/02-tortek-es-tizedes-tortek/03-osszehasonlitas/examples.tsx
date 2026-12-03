import type { ExamType, LessonBlock } from '../../../types';
import { FractionNumberLine, FractionPies } from '../figures';
import { CompareBars, CrossCompare } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/** 2.3 Törtek összehasonlítása és sorba rendezése – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const osszehasonlitasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az összehasonlítás gyakran **4–5 szám sorba rendezéseként** jelenik meg, vegyesen pozitív és negatív törtekkel, vegyes számokkal és tizedes törtekkel. Előfordulnak „melyik egész számok esnek két tört közé” és „melyik tört van közelebb az 1-hez” típusú feladatok is.`,
    typicalTasks: [
      'Rendezd növekvő sorrendbe: $-\\frac{5}{6}$, $-\\frac{3}{4}$, $0{,}6$, $\\frac{5}{8}$, $-0{,}8$!',
      'Írj fel olyan törtet, amely $\\frac{3}{5}$ és $\\frac{2}{3}$ közé esik!',
      'Melyik szám van közelebb a 0-hoz: $-\\frac{7}{10}$ vagy $\\frac{2}{3}$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a törtek összehasonlítása önálló feladatként és számegyeneses ábrával együtt is megjelenik. A gyors trükkök (félhez viszonyítás, kiegészítés az egészre, közös számláló) sok számolási időt spórolnak.`,
    typicalTasks: [
      'Tedd ki a megfelelő jelet ($<, >, =$): $\\frac{5}{6}$ és $\\frac{7}{9}$; $\\frac{4}{7}$ és $\\frac{4}{9}$!',
      'Rendezd növekvő sorrendbe: $\\frac{3}{4}$, $\\frac{2}{3}$, $\\frac{5}{6}$, $\\frac{1}{2}$!',
      'Melyik nagyobb: $\\frac{17}{5}$ vagy $3\\frac{1}{2}$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosoknál az összehasonlítás képekhez, pizzákhoz, csokikhoz és szalagokhoz kötődik: egyenlő nevezőjű és egyenlő számlálójú törtek, egységtörtek sorrendje, valamint a félhez való viszonyítás.`,
    typicalTasks: [
      'Ki evett többet: aki a csoki $\\frac{3}{8}$-át, vagy aki az $\\frac{5}{8}$-át ette meg?',
      'Melyik nagyobb szelet: $\\frac{1}{4}$ vagy $\\frac{1}{6}$ torta?',
      'Rendezd növekvő sorrendbe: $\\frac{1}{2}$, $\\frac{1}{6}$, $\\frac{1}{3}$, $\\frac{1}{4}$!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Két csokitábla: egyenlő nevezők',
    difficulty: 1,
    basedOn: 'Egyenlő nevezőjű törtek összehasonlítása',
    levels: NEGYEDIK,
    problem: `Két egyforma, 10 kockás csokitáblából Peti a tábla $\\frac{7}{10}$ részét, Anna pedig a $\\frac{4}{10}$ részét ette meg.
a) Ki evett több csokit?
b) Hány tizeddel evett többet?
c) Melyiküknek maradt több csokija?`,
    figure: (
      <CompareBars
        rows={[
          { parts: 10, filled: 7, label: { n: 7, d: 10 } },
          { parts: 10, filled: 4, label: { n: 4, d: 10 }, altColor: true },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Mindkét tört nevezője 10 (ugyanolyan méretű kockák). Mivel $7 > 4$, ezért $\\frac{7}{10} > \\frac{4}{10}$: **Peti** evett többet.` },
      { text: `**b)** $7 - 4 = 3$ kockával, vagyis **$\\frac{3}{10}$** résszel evett többet.` },
      { text: `**c)** Petinek $\\frac{3}{10}$, Annának $\\frac{6}{10}$ maradt. Mivel $\\frac{6}{10} > \\frac{3}{10}$, **Annának** maradt több.` },
    ],
    answer: `a) Peti; b) $\\frac{3}{10}$ résszel; c) Annának.`,
  },
  {
    type: 'example',
    title: 'Ki kapott nagyobb pizzaszeletet?',
    difficulty: 1,
    basedOn: 'Egyenlő számlálójú törtek és egységtörtek',
    levels: NEGYEDIK,
    problem: `Három egyforma pizzából az elsőt 3, a másodikat 6, a harmadikat 4 egyenlő szeletre vágták. Bence, Luca és Dani 1-1 szeletet kapott belőlük.
a) Írd fel törttel, mennyit kapott mindegyikük!
b) Rendezd a három törtet **növekvő** (legkisebbtől a legnagyobbig) sorrendbe!
c) Ha mindegyikük 2 szeletet kapna a saját pizzájából, ki kapná a legtöbbet?`,
    figure: (
      <FractionPies
        r={40}
        pies={[
          { parts: 3, filled: 1, label: 'Bence' },
          { parts: 6, filled: 1, label: 'Luca' },
          { parts: 4, filled: 1, label: 'Dani' },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Bence: $\\frac{1}{3}$, Luca: $\\frac{1}{6}$, Dani: $\\frac{1}{4}$.` },
      { text: `**b)** Egyenlő számlálónál a nagyobb nevező kisebb szeletet jelent: $\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{3}$.` },
      { text: `**c)** $\\frac{2}{3} > \\frac{2}{4} > \\frac{2}{6}$, tehát továbbra is **Bence** kapná a legtöbbet.` },
    ],
    answer: `a) $\\frac{1}{3}$, $\\frac{1}{6}$, $\\frac{1}{4}$; b) $\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{3}$; c) Bence.`,
  },
  {
    type: 'example',
    title: 'Kisebb vagy nagyobb a félnél?',
    difficulty: 1,
    basedOn: 'Viszonyítás a félhez és az egészhez',
    levels: NEGYEDIK,
    problem: `Válogasd szét a következő törteket aszerint, hogy **kisebbek**, **egyenlők** vagy **nagyobbak** a félnél ($\\frac{1}{2}$): $\\frac{2}{5}$, $\\frac{3}{6}$, $\\frac{5}{8}$, $\\frac{3}{8}$, $\\frac{4}{6}$.`,
    steps: [
      { text: `Nézzük meg minden törtben a nevező felét!` },
      { text: `$\\frac{2}{5}$: 5 fele 2 és fél, $2 < 2\\text{ és fél} \\Rightarrow$ **kisebb** a félnél. $\\frac{3}{8}$: 8 fele 4, $3 < 4 \\Rightarrow$ **kisebb**.` },
      { text: `$\\frac{3}{6}$: 6 fele pontosan 3 $\\Rightarrow$ **egyenlő** a féllel.` },
      { text: `$\\frac{5}{8}$: $5 > 4 \\Rightarrow$ **nagyobb**. $\\frac{4}{6}$: $4 > 3 \\Rightarrow$ **nagyobb**.` },
    ],
    answer: `Kisebb: $\\frac{2}{5}, \\frac{3}{8}$; egyenlő: $\\frac{3}{6}$; nagyobb: $\\frac{5}{8}, \\frac{4}{6}$.`,
  },
  {
    type: 'example',
    title: 'Összehasonlítás közös nevezővel és közös számlálóval',
    difficulty: 1,
    basedOn: 'Közös nevezőre és közös számlálóra hozás',
    levels: FELSO,
    problem: `Tedd ki a megfelelő relációjelet ($<$, $>$ vagy $=$)!
a) $\\frac{5}{6}$ és $\\frac{7}{9}$
b) $\\frac{3}{11}$ és $\\frac{6}{23}$
c) $\\frac{4}{7}$ és $\\frac{5}{9}$`,
    figure: <CrossCompare left={{ n: 4, d: 7 }} right={{ n: 5, d: 9 }} relation="?" />,
    steps: [
      { text: `**a)** Közös nevező a 18: $\\frac{5}{6} = \\frac{15}{18}$ és $\\frac{7}{9} = \\frac{14}{18}$. Mivel $15 > 14$, ezért **$\\frac{5}{6} > \\frac{7}{9}$**.` },
      { text: `**b)** Itt a számlálók kicsik, ezért közös számlálóra (6) bővítünk: $\\frac{3}{11} = \\frac{6}{22}$. Egyenlő számlálónál a kisebb nevező a nagyobb: $\\frac{6}{22} > \\frac{6}{23} \\Rightarrow$ **$\\frac{3}{11} > \\frac{6}{23}$**.` },
      { text: `**c)** Közös nevező 63 (vagy keresztbe szorzás: $4 \\cdot 9 = 36$ és $5 \\cdot 7 = 35$): $\\frac{36}{63} > \\frac{35}{63} \\Rightarrow$ **$\\frac{4}{7} > \\frac{5}{9}$**.` },
    ],
    answer: `a) $\\frac{5}{6} > \\frac{7}{9}$; b) $\\frac{3}{11} > \\frac{6}{23}$; c) $\\frac{4}{7} > \\frac{5}{9}$.`,
  },
  {
    type: 'example',
    title: 'Vegyes számok és áltörtek összevetése',
    difficulty: 1,
    basedOn: 'Vegyes számok és áltörtek összehasonlítása',
    levels: FELSO,
    problem: `Melyik szám nagyobb az egyes párokban?
a) $3\\frac{2}{9}$ vagy $2\\frac{8}{9}$
b) $\\frac{19}{6}$ vagy $3\\frac{1}{4}$
c) $\\frac{15}{4}$ vagy $3\\frac{6}{8}$`,
    steps: [
      { text: `**a)** Előbb az egészrészeket nézzük: $3 > 2$, tehát **$3\\frac{2}{9} > 2\\frac{8}{9}$** (a törtrészt meg sem kell nézni).` },
      { text: `**b)** Írjuk át az áltörtet vegyes számmá: $\\frac{19}{6} = 3\\frac{1}{6}$. Az egészrész mindkettőben 3, a törtrészeknél $\\frac{1}{6} < \\frac{1}{4}$, tehát **$3\\frac{1}{4}$** a nagyobb.` },
      { text: `**c)** $\\frac{15}{4} = 3\\frac{3}{4}$, és $3\\frac{6}{8} = 3\\frac{3}{4}$ (2-vel egyszerűsítve). A két szám **egyenlő**.` },
    ],
    answer: `a) $3\\frac{2}{9}$; b) $3\\frac{1}{4}$; c) egyenlők.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szalagok sorba rendezése a fél segítségével',
    difficulty: 2,
    basedOn: 'Viszonyítás a félhez és az egészhez',
    levels: NEGYEDIK,
    problem: `Négy gyerek szalagjából az alábbi részek színesek: Ádám $\\frac{1}{4}$, Bori $\\frac{3}{6}$, Csabi $\\frac{3}{4}$, Dóra $\\frac{7}{8}$.
a) Kinek a szalagja pontosan félig színes?
b) Rendezd a négy törtet növekvő sorrendbe!
c) Kinek a szalagja van a legközelebb az egészhez?`,
    figure: (
      <CompareBars
        rows={[
          { parts: 4, filled: 1, label: { n: 1, d: 4 } },
          { parts: 6, filled: 3, label: { n: 3, d: 6 }, altColor: true },
          { parts: 4, filled: 3, label: { n: 3, d: 4 } },
          { parts: 8, filled: 7, label: { n: 7, d: 8 }, altColor: true },
        ]}
        guideAt={0.5}
        guideLabel="1/2"
      />
    ),
    steps: [
      { text: `**a)** 6-nak a fele 3, tehát **Bori** szalagja ($\\frac{3}{6} = \\frac{1}{2}$) pontosan félig színes.` },
      { text: `**b)** $\\frac{1}{4}$ kisebb a félnél; $\\frac{3}{4} = \\frac{6}{8}$ nagyobb a félnél, és $\\frac{6}{8} < \\frac{7}{8}$. Sorrend: $\\frac{1}{4} < \\frac{3}{6} < \\frac{3}{4} < \\frac{7}{8}$.` },
      { text: `**c)** **Dóra** szalagjából ($\\frac{7}{8}$) csak $\\frac{1}{8}$ hiányzik az egészhez.` },
    ],
    answer: `a) Bori; b) $\\frac{1}{4} < \\frac{3}{6} < \\frac{3}{4} < \\frac{7}{8}$; c) Dóra.`,
  },
  {
    type: 'example',
    title: 'Kiegészítés az egészre – nagy számok nélkül',
    difficulty: 2,
    basedOn: 'Viszonyítás a félhez és az egészhez',
    levels: FELSO,
    problem: `Hasonlítsd össze a következő törteket közös nevező kiszámítása **nélkül**!
a) $\\frac{11}{12}$ és $\\frac{12}{13}$
b) $\\frac{17}{19}$ és $\\frac{23}{25}$
c) $\\frac{8}{7}$ és $\\frac{9}{8}$`,
    steps: [
      { text: `**a)** Mennyi hiányzik 1-hez? $\\frac{11}{12}$-ből $\\frac{1}{12}$, $\\frac{12}{13}$-ból $\\frac{1}{13}$. Mivel $\\frac{1}{13} < \\frac{1}{12}$, a $\\frac{12}{13}$-ból kevesebb hiányzik $\\Rightarrow$ **$\\frac{11}{12} < \\frac{12}{13}$**.` },
      { text: `**b)** $\\frac{17}{19}$-ből $\\frac{2}{19}$ hiányzik, $\\frac{23}{25}$-ből $\\frac{2}{25}$. Mivel $\\frac{2}{25} < \\frac{2}{19}$, ezért **$\\frac{17}{19} < \\frac{23}{25}$**.` },
      { text: `**c)** Mindkettő 1-nél nagyobb: $\\frac{8}{7} = 1\\frac{1}{7}$ és $\\frac{9}{8} = 1\\frac{1}{8}$. Mivel $\\frac{1}{7} > \\frac{1}{8}$, itt **$\\frac{8}{7} > \\frac{9}{8}$**! *(Vigyázat: 1 fölött a nagyobb többlet adja a nagyobb számot!)*` },
    ],
    answer: `a) $\\frac{11}{12} < \\frac{12}{13}$; b) $\\frac{17}{19} < \\frac{23}{25}$; c) $\\frac{8}{7} > \\frac{9}{8}$.`,
  },
  {
    type: 'example',
    title: 'Öt tört sorba rendezése sávokkal',
    difficulty: 2,
    basedOn: 'Törtek a számegyenesen és sorba rendezés',
    levels: FELSO,
    problem: `Rendezd **növekvő** sorrendbe az alábbi törteket: $\\frac{5}{6}$, $\\frac{3}{8}$, $\\frac{7}{6}$, $\\frac{2}{5}$, $\\frac{3}{4}$!`,
    steps: [
      { text: `Csoportosítsuk őket a $\\frac{1}{2}$ és az $1$ alapján:
- **$\\frac{1}{2}$-nél kisebbek:** $\\frac{3}{8}$ és $\\frac{2}{5}$
- **$\\frac{1}{2}$ és $1$ közöttiek:** $\\frac{5}{6}$ és $\\frac{3}{4}$
- **$1$-nél nagyobb:** $\\frac{7}{6}$` },
      { text: `Az első csoportban (közös nevező 40): $\\frac{3}{8} = \\frac{15}{40} < \\frac{16}{40} = \\frac{2}{5}$.` },
      { text: `A második csoportban (közös nevező 12): $\\frac{3}{4} = \\frac{9}{12} < \\frac{10}{12} = \\frac{5}{6}$.` },
      { text: `Így a teljes növekvő sorrend egyből kész: $\\frac{3}{8} < \\frac{2}{5} < \\frac{3}{4} < \\frac{5}{6} < \\frac{7}{6}$.` },
    ],
    answer: `$\\frac{3}{8} < \\frac{2}{5} < \\frac{3}{4} < \\frac{5}{6} < \\frac{7}{6}$.`,
  },
  {
    type: 'example',
    title: 'Melyik egész számlálók jók?',
    difficulty: 2,
    basedOn: 'Közös nevezőre és közös számlálóra hozás',
    levels: FELSO,
    problem: `Mely természetes $n$ számokra igaz az alábbi egyenlőtlenség: $\\frac{1}{3} < \\frac{n}{12} < \\frac{3}{4}$?`,
    steps: [
      { text: `Hozzuk mindkét szélső törtet 12-es nevezőre: $\\frac{1}{3} = \\frac{4}{12}$ és $\\frac{3}{4} = \\frac{9}{12}$.` },
      { text: `Így a feltétel: $\\frac{4}{12} < \\frac{n}{12} < \\frac{9}{12}$, vagyis $4 < n < 9$.` },
      { text: `A 4 és 9 közötti egész számok: $n \\in \\{5, 6, 7, 8\\}$ (4 darab megoldás).` },
    ],
    answer: `$n = 5, 6, 7, 8$ (4 darab).`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Köztes tört keresése bővítéssel',
    difficulty: 3,
    basedOn: 'Közös nevezőre és közös számlálóra hozás',
    levels: FELSO,
    problem: `a) Írj fel egy olyan törtet, amely $\\frac{3}{7}$ és $\\frac{4}{7}$ közé esik!
b) Írj fel legalább két olyan törtet, amely $\\frac{2}{5}$ és $\\frac{1}{2}$ közé esik!`,
    steps: [
      { text: `**a)** 7-es nevezővel nincs egész szám 3 és 4 között, ezért bővítsük mindkettőt 2-vel: $\\frac{6}{14}$ és $\\frac{8}{14}$. Köztük van például a **$\\frac{7}{14} = \\frac{1}{2}$**.` },
      { text: `**b)** Közös nevező a 10: $\\frac{4}{10}$ és $\\frac{5}{10}$. Hogy legalább két tört férjen közéjük, bővítsük 3-mal (30-as nevezőre): $\\frac{12}{30}$ és $\\frac{15}{30}$. Köztük van a **$\\frac{13}{30}$** és a **$\\frac{14}{30} = \\frac{7}{15}$**.` },
    ],
    answer: `a) pl. $\\frac{7}{14} = \\frac{1}{2}$; b) pl. $\\frac{13}{30}$ és $\\frac{7}{15}$.`,
  },
  {
    type: 'example',
    title: 'Negatív törtek és tizedes törtek sorba rendezése',
    difficulty: 3,
    basedOn: 'Negatív törtek összehasonlítása',
    levels: NYOLCADIK,
    problem: `Rendezd **növekvő** sorrendbe az alábbi öt számot: $-\\frac{5}{6}$, $-\\frac{3}{4}$, $-0{,}8$, $\\frac{5}{8}$, $0{,}6$!`,
    figure: (
      <FractionNumberLine
        from={-1}
        to={1}
        ticks={10}
        marks={[
          { value: -5 / 6, label: { n: 5, d: 6, neg: true } },
          { value: -0.8, label: '−0,8', below: true },
          { value: -0.75, label: { n: 3, d: 4, neg: true } },
          { value: 0.6, label: '0,6', below: true },
          { value: 5 / 8, label: { n: 5, d: 8 } },
        ]}
      />
    ),
    steps: [
      { text: `Válasszuk szét a negatív és a pozitív számokat: minden negatív szám kisebb minden pozitívnál.` },
      { text: `**Negatívak:** írjuk mindhármat tizedes alakba (vagy 60-as nevezőre): $-\\frac{5}{6} = -0{,}833\\dots$, $-0{,}8 = -0{,}800$, $-\\frac{3}{4} = -0{,}75$. A negatív oldalon a legnagyobb abszolút értékű a legkisebb: $-\\frac{5}{6} < -0{,}8 < -\\frac{3}{4}$.` },
      { text: `**Pozitívak:** $\\frac{5}{8} = 0{,}625$ és $0{,}6 = 0{,}600$, tehát $0{,}6 < \\frac{5}{8}$.` },
    ],
    answer: `$-\\frac{5}{6} < -0{,}8 < -\\frac{3}{4} < 0{,}6 < \\frac{5}{8}$.`,
  },
  {
    type: 'example',
    title: 'Melyik szám van közelebb az 1-hez és a 0-hoz?',
    difficulty: 3,
    basedOn: 'Két tört közé eső törtek és tizedes törtek',
    levels: NYOLCADIK,
    problem: `a) Melyik szám van közelebb a 0-hoz: $-\\frac{7}{10}$ vagy $\\frac{2}{3}$?
b) Melyik szám van közelebb az 1-hez: $\\frac{11}{12}$ vagy $1{,}08$?`,
    steps: [
      { text: `**a)** A 0-tól való távolság az abszolút érték: $\\frac{7}{10} = \\frac{21}{30}$ és $\\frac{2}{3} = \\frac{20}{30}$. Mivel $\\frac{20}{30} < \\frac{21}{30}$, a **$\\frac{2}{3}$** van közelebb a 0-hoz.` },
      { text: `**b)** Az 1-től való távolságok: $1 - \\frac{11}{12} = \\frac{1}{12} = 0{,}0833\\dots$, míg $1{,}08 - 1 = 0{,}08 = \\frac{8}{100} = \\frac{2}{25}$. Mivel $0{,}08 < 0{,}0833\\dots$, az **$1{,}08$** van közelebb az 1-hez.` },
    ],
    answer: `a) $\\frac{2}{3}$; b) $1{,}08$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Csak a nevezőt vagy csak a számlálót nézi',
    wrong: `„A $\\frac{2}{9}$ nagyobb, mint a $\\frac{2}{5}$, mert 9 nagyobb 5-nél.”`,
    why: `A nevező azt mutatja, hány darabra vágtuk az egészet: 9 darabra vágva sokkal kisebbek a szeletek, mint 5 darabra vágva.`,
    right: `Egyenlő számlálónál mindig a **kisebb nevezőjű** tört a nagyobb ($\\frac{2}{5} > \\frac{2}{9}$).`,
  },
  {
    type: 'mistake',
    title: 'Negatív törteknél elfelejti megfordítani a relációt',
    levels: NYOLCADIK,
    wrong: `„$-\\frac{7}{8} > -\\frac{3}{4}$, mert $\\frac{7}{8} > \\frac{3}{4}$.”`,
    why: `A negatív oldalon a 0-tól távolabbi szám van balrább, tehát az a **kisebb**.`,
    right: `Mindig képzeld el a számegyenest: $-\\frac{7}{8}$ közelebb van a $-1$-hez, ezért $-\\frac{7}{8} < -\\frac{3}{4}$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a növekvő és a csökkenő sorrendet',
    levels: FELSO,
    wrong: `Növekvő sorrend helyett a legnagyobbtól a legkisebbig írja le a számokat.`,
    why: `A felvételin egy rossz irányba írt sorba rendezésért legtöbbször **0 pont** jár, még ha minden számolás jó is volt.`,
    right: `Mindig írj ki relációjeleket is ($<$ növekvőnél, $>$ csökkenőnél), és a végén olvasd vissza a kérdésben a kulcsszót!`,
  },
  {
    type: 'tip',
    title: 'Háromlépéses gyors ellenőrzés',
    body: `Mielőtt közös nevezőt keresnél, nézd meg: 1) egyenlő-e a nevező vagy a számláló? 2) egyik kisebb, másik nagyobb-e $\\frac{1}{2}$-nél vagy $1$-nél? 3) egyszerűbb-e a hiányzó részt (1-hez kiegészítést) összehasonlítani? Az esetek felében ezzel 5 másodperc alatt kész vagy!`,
  },
  {
    type: 'tip',
    title: 'Negatív számoknál a mínuszjel a számlálóba!',
    levels: NYOLCADIK,
    body: `Ha keresztbe szorzással vagy közös nevezővel hasonlítasz össze negatív törteket, a mínuszjelet mindig a **számlálóban** hagyd (pozitív nevezőkkel): így $-\\frac{5}{6} = \\frac{-10}{12}$ és $-\\frac{3}{4} = \\frac{-9}{12}$, és $-10 < -9$ azonnal megadja a helyes sorrendet.`,
  },

  // ── Így jöhet a felvételin (exam-task, 3 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Sorba rendezés és köztes törtek',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Rendezd növekvő sorrendbe: $-\\frac{2}{3}$, $-0{,}75$, $\\frac{3}{5}$, $0{,}65$, $-\\frac{7}{10}$!
b) Melyik egész $x$ számokra teljesül, hogy $-\\frac{5}{3} < x < \\frac{7}{4}$?
c) Írj fel egy olyan törtet, amely $\\frac{4}{9}$ és $\\frac{5}{9}$ közé esik!
d) Melyik nagyobb: $-\\frac{11}{12}$ vagy $-\\frac{12}{13}$? Indokold!`,
    steps: [
      { text: `**a)** Tizedes alakban: $-0{,}75 < -0{,}7 = -\\frac{7}{10} < -0{,}666\\dots = -\\frac{2}{3} < 0{,}6 = \\frac{3}{5} < 0{,}65$.` },
      { text: `**b)** $-\\frac{5}{3} = -1\\frac{2}{3}$ és $\\frac{7}{4} = 1\\frac{3}{4}$. A köztük lévő egész számok: $-1, 0, 1$ (3 darab).` },
      { text: `**c)** 2-vel bővítve $\\frac{8}{18}$ és $\\frac{10}{18}$, köztük van a $\\frac{9}{18} = \\frac{1}{2}$.` },
      { text: `**d)** Pozitívként $\\frac{11}{12} < \\frac{12}{13}$ (mert $\\frac{1}{12} > \\frac{1}{13}$ hiányzik 1-hez), tehát a negatív oldalon megfordul: **$-\\frac{11}{12} > -\\frac{12}{13}$**.` },
    ],
    answer: `a) $-0{,}75 < -\\frac{7}{10} < -\\frac{2}{3} < \\frac{3}{5} < 0{,}65$; b) $-1, 0, 1$; c) pl. $\\frac{1}{2}$; d) $-\\frac{11}{12}$.`,
    scoring: [
      `a) 2 pont: a teljes sorrend helyes (1 pont, ha legfeljebb 1 szomszédos csere van).`,
      `b) 1 pont: mindhárom egész szám megadása.`,
      `c) 1 pont: bármely helyes köztes tört.`,
      `d) 1 pont: helyes válasz indoklással.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összehasonlítás és számegyenes',
    points: 4,
    levels: HATODIK,
    problem: `a) Tedd ki a megfelelő jelet ($<$, $>$ vagy $=$): $\\frac{5}{8} \\;\\square\\; \\frac{7}{12}$ és $\\frac{4}{9} \\;\\square\\; \\frac{4}{11}$!
b) Rendezd csökkenő sorrendbe: $\\frac{2}{3}$, $\\frac{5}{6}$, $\\frac{1}{2}$, $\\frac{7}{12}$!
c) Melyik nagyobb: $2\\frac{3}{5}$ vagy $\\frac{13}{5}$?
d) Mely természetes $n$ számokra igaz: $\\frac{1}{2} < \\frac{n}{10} < \\frac{4}{5}$?`,
    steps: [
      { text: `**a)** $\\frac{5}{8} = \\frac{15}{24} > \\frac{14}{24} = \\frac{7}{12}$; egyenlő számlálónál $\\frac{4}{9} > \\frac{4}{11}$.` },
      { text: `**b)** Közös nevező a 12: $\\frac{8}{12}$, $\\frac{10}{12}$, $\\frac{6}{12}$, $\\frac{7}{12}$. Csökkenő sorrend: $\\frac{5}{6} > \\frac{2}{3} > \\frac{7}{12} > \\frac{1}{2}$.` },
      { text: `**c)** $2\\frac{3}{5} = \\frac{13}{5}$, tehát a két szám **egyenlő**.` },
      { text: `**d)** $\\frac{5}{10} < \\frac{n}{10} < \\frac{8}{10} \\Rightarrow n = 6$ és $n = 7$.` },
    ],
    answer: `a) $>$, $>$; b) $\\frac{5}{6} > \\frac{2}{3} > \\frac{7}{12} > \\frac{1}{2}$; c) egyenlők; d) $n = 6, 7$.`,
    scoring: [`a) 1 pont: mindkét jel helyes.`, `b) 1 pont: csökkenő sorrend.`, `c) 1 pont.`, `d) 1 pont: mindkét szám.`],
  },
  {
    type: 'exam-task',
    title: 'Torta és verseny',
    points: 4,
    levels: NEGYEDIK,
    problem: `Négy barát ugyanakkorra sütiből kapott egy-egy részt: Marci $\\frac{3}{8}$-ot, Nóra $\\frac{5}{8}$-ot, Olivér $\\frac{1}{2}$-et, Panna $\\frac{1}{4}$-et.
a) Ki kapott többet: Marci vagy Nóra?
b) Ki kapott többet: Olivér vagy Panna?
c) Rendezd a négy gyerek adagját a legkisebbtől a legnagyobbig!
d) Igaz-e, hogy Marci kevesebbet kapott fél sütinél? Indokold!`,
    steps: [
      { text: `**a)** Egyenlő nevezők: $\\frac{5}{8} > \\frac{3}{8}$, tehát **Nóra** kapott többet.` },
      { text: `**b)** Egyenlő számlálók: $\\frac{1}{2} > \\frac{1}{4}$, tehát **Olivér** kapott többet.` },
      { text: `**c)** Nyolcadokban: $\\frac{1}{4} = \\frac{2}{8}$, $\\frac{3}{8}$, $\\frac{1}{2} = \\frac{4}{8}$, $\\frac{5}{8}$. Sorrend: Panna ($\\frac{1}{4}$) $<$ Marci ($\\frac{3}{8}$) $<$ Olivér ($\\frac{1}{2}$) $<$ Nóra ($\\frac{5}{8}$).` },
      { text: `**d)** Igen, mert egy fél süti $\\frac{4}{8}$, és a $\\frac{3}{8}$ kevesebb ennél.` },
    ],
    answer: `a) Nóra; b) Olivér; c) $\\frac{1}{4} < \\frac{3}{8} < \\frac{1}{2} < \\frac{5}{8}$; d) igen, mert $\\frac{1}{2} = \\frac{4}{8} > \\frac{3}{8}$.`,
    scoring: [`a) 1 pont.`, `b) 1 pont.`, `c) 1 pont.`, `d) 1 pont: helyes válasz indoklással.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik módszer nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
